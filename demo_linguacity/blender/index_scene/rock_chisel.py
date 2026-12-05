# rock_chisel: sinh đá khối kiểu "chẻ" (tham chiếu phong cách đá Stylized Nature MegaKit — chỉ học cách dựng, không chép mesh):
#   1) khối hộp kích thước dims;
#   2) cắt bằng nhiều MẶT PHẲNG (vòng quanh hơi nghiêng + vài mặt vát đỉnh) -> mỗi nhát cắt để lại một mặt phẳng lớn thật;
#   3) vài vết MẺ / BẬC: trừ (boolean) hộp nhỏ xoay ngẫu nhiên ở mép trên -> bậc gãy lõm như đá chẻ;
#   4) vát cạnh mỏng (bevel 2 đoạn, giới hạn góc) + weighted normal -> mặt phẳng nhìn phẳng, cạnh bắt sáng.
# chisel_rock(name, seed, dims, C, coll, scene) -> object (coll phải nằm trong scene) (đã áp modifier). Mọi thông số trong C (rock_chisel_config.json).
import bpy, bmesh, math
import numpy as np
from mathutils import Vector, Matrix

def _cut(bm, co, no):
    r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no, clear_outer=True)
    bmesh.ops.holes_fill(bm, edges=bm.edges[:], sides=0)

def chisel_rock(name, seed, dims, C, coll, scene):
    rng = np.random.default_rng(seed); dx, dy, dz = dims
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts: v.co = Vector((v.co.x * dx, v.co.y * dy, v.co.z * dz + dz / 2))
    ctr = Vector((0, 0, dz * C['center_h']))
    def support(n): return abs(n.x) * dx / 2 + abs(n.y) * dy / 2 + abs(n.z) * dz / 2
    planes = []
    ns = rng.integers(*C['side_cuts']); az0 = rng.random() * 2 * math.pi
    for k in range(ns):                                                   # vòng quanh, hơi nghiêng lên/xuống
        a = az0 + 2 * math.pi * (k + rng.uniform(-.3, .3)) / ns; t = math.radians(rng.uniform(*C['side_tilt_deg']))
        planes.append(Vector((math.cos(a) * math.cos(t), math.sin(a) * math.cos(t), math.sin(t))))
    for _ in range(rng.integers(*C['top_cuts'])):                         # vát đỉnh
        a = rng.random() * 2 * math.pi; t = math.radians(rng.uniform(*C['top_tilt_deg']))
        planes.append(Vector((math.cos(a) * math.cos(t), math.sin(a) * math.cos(t), math.sin(t))))
    rng.shuffle(planes)
    for n in planes:
        n = n.normalized(); _cut(bm, ctr + n * support(n) * rng.uniform(*C['cut_depth']), n)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); coll.objects.link(o)
    # vết mẻ / bậc gãy: hộp nhỏ trừ ở mép trên
    V = np.array([v.co[:] for v in me.vertices]); top = V[V[:, 2] > dz * C['chip_from_h']]
    for k in range(rng.integers(*C['chips'])):
        if not len(top): break
        p = top[rng.integers(len(top))]; s = np.array(dims) * rng.uniform(*C['chip_size'], 3)
        cb = bpy.data.meshes.new(f'{name}_chip{k}'); bc = bmesh.new(); bmesh.ops.create_cube(bc, size=1.0); bc.to_mesh(cb); bc.free()
        ch = bpy.data.objects.new(cb.name, cb); coll.objects.link(ch); ch.scale = s
        ch.rotation_euler = (math.radians(rng.uniform(-12, 12)), math.radians(rng.uniform(-12, 12)), rng.random() * math.pi)
        off = Vector((rng.uniform(-.2, .2), rng.uniform(-.2, .2), .3)) * Vector(s); ch.location = Vector(p) + off
        md = o.modifiers.new('chip', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = ch; md.solver = 'EXACT'
        ch.hide_render = True; ch.hide_viewport = True
    bv = o.modifiers.new('bevel', 'BEVEL'); bv.width = C['bevel_m']; bv.segments = C['bevel_seg']; bv.limit_method = 'ANGLE'
    bv.angle_limit = math.radians(C['bevel_angle_deg']); bv.harden_normals = True
    o.modifiers.new('wn', 'WEIGHTED_NORMAL').keep_sharp = True
    for p in me.polygons: p.use_smooth = True
    # áp modifier -> mesh cuối; xoá hộp mẻ
    with bpy.context.temp_override(scene=scene, view_layer=scene.view_layers[0]):   # chạy ngầm: scene không phải scene đang mở -> lấy depsgraph qua override
        dg = bpy.context.evaluated_depsgraph_get(); dg.update()
    new = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); old = o.data
    o.modifiers.clear(); o.data = new; bpy.data.meshes.remove(old)
    for ch in [x for x in coll.objects if x.name.startswith(name + '_chip')]: m_ = ch.data; bpy.data.objects.remove(ch); bpy.data.meshes.remove(m_)
    return o
