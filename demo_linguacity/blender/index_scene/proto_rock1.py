# THỬ NGHIỆM 2 (kiểu hoạ sĩ): nặn MỘT khối gò liền theo dáng ảnh 1, rồi ĐẬP VỠ thành ~20 mảnh theo vết nứt dọc.
# Các mảnh tách ra từ cùng một khối nên đường nối khít tự nhiên; mỗi mảnh vát/đẽo cạnh riêng. Scene "RockProto1".
import bpy, bmesh, math, os
import numpy as np
from mathutils import Vector, Matrix
import lib
from lib import hexc, OUT

SC = 'RockProto1'
old = bpy.data.scenes.get(SC)
if old:
    for o in list(old.collection.all_objects): bpy.data.objects.remove(o)
    bpy.data.scenes.remove(old)
sc = bpy.data.scenes.new(SC); col = sc.collection
rng = np.random.default_rng(3)

# ---------------- 1) NẶN khối gò (hàm ẩn: >0 là bên trong) ----------------
STEP = .07
xs = np.arange(-3.0, 3.0, STEP); ys = np.arange(-2.4, 2.4, STEP); zs = np.arange(0, 7.4, STEP)
X, Y, Z = np.meshgrid(xs, ys, zs, indexing='ij')
def pillar(cx, cy, h, rx, ry, top_r=.7, p=3.2):
    """Trụ tiết diện siêu-elip, thon dần lên, đỉnh bo tròn."""
    t = np.clip(Z / h, 0, 1.2)
    sx, sy = rx * (1 - (1 - top_r) * t), ry * (1 - (1 - top_r) * t)
    d = (np.abs((X - cx) / sx) ** p + np.abs((Y - cy) / sy) ** p) ** (1 / p)
    cap = 1 - np.clip((Z - h * .82) / (h * .18), 0, None) ** 2          # bo tròn đỉnh
    return np.where(Z <= h, np.minimum(1 - d, cap), -1.0)
F = np.maximum.reduce([
    pillar(.25, .15, 7.0, 1.2, 1.1, .62),       # trụ chính cao nhất (đỉnh anh hùng)
    pillar(-1.25, .1, 4.4, 1.0, 1.0, .8),        # vai trái
    pillar(1.35, .2, 3.4, 1.0, 1.0, .85),        # vai phải
    pillar(.0, -.9, 2.3, 2.1, .95, .9),          # bệ trước
    pillar(-.4, .9, 4.9, 1.3, 1.0, .8),          # khối sau
    pillar(-2.1, -.5, 1.6, .8, .8, .9),          # mỏm chân trái
    pillar(2.2, -.4, 1.9, .75, .8, .9),          # mỏm chân phải
])
# gồ ghề lớn (không tròn trịa đều)
ph = rng.uniform(0, 6, 6)
F += .06 * (np.sin(X * 1.7 + ph[0]) + np.sin(Y * 2.1 + ph[1]) + np.sin(Z * 1.3 + ph[2]))
inside = F > 0

# ---------------- 2) ĐẬP VỠ: Voronoi dị hướng (mảnh dài theo chiều đứng, hơi nghiêng) ----------------
NS = 30
P = np.stack([X[inside], Y[inside], Z[inside]], 1)
seeds = P[rng.choice(len(P), NS, replace=False)]
# rải hạt đều hơn: lặp Lloyd 2 lần
A = np.diag([1.0, 1.0, .5])                      # z đếm ít → mảnh cao (vết nứt dọc)
tilt = Matrix.Rotation(math.radians(8), 3, 'Y'); T = np.array(tilt) @ A
def assign(P, seeds):
    lab = np.empty(len(P), np.int32)
    Q = P @ T.T; S = seeds @ T.T
    for k0 in range(0, len(P), 50000):
        d = ((Q[k0:k0 + 50000, None, :] - S[None]) ** 2).sum(-1); lab[k0:k0 + 50000] = d.argmin(1)
    return lab
for _ in range(2):
    lab = assign(P, seeds)
    seeds = np.array([P[lab == k].mean(0) if (lab == k).any() else seeds[k] for k in range(NS)])
lab = assign(P, seeds)
L3 = np.full(X.shape, -1, np.int32); L3[inside] = lab
# chỉ giữ điểm vỏ mảnh (khác nhãn với hàng xóm) để bao lồi nhanh
shell = np.zeros(X.shape, bool)
for ax in range(3):
    for sh in (1, -1):
        shell |= (np.roll(L3, sh, ax) != L3)
shell &= inside

# ---------------- 3) MỖI MẢNH: bao lồi → đẽo góc → co nhẹ (đường nối) → vát cạnh ----------------
def make_mat():
    m = bpy.data.materials.get('MAT_RockPaint1')
    if m: bpy.data.materials.remove(m)
    m = bpy.data.materials.new('MAT_RockPaint1'); m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    bs = next(n for n in N if n.type == 'BSDF_PRINCIPLED'); bs.inputs['Roughness'].default_value = .8
    def mr(src, a, b, c=0., d=1.):
        n = N.new('ShaderNodeMapRange'); L.new(src, n.inputs[0])
        n.inputs[1].default_value, n.inputs[2].default_value, n.inputs[3].default_value, n.inputs[4].default_value = a, b, c, d
        return n.outputs[0]
    def mix(fac, a, b):
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'
        for s_, v in ((6, a), (7, b)):
            if isinstance(v, tuple): x.inputs[s_].default_value = v
            else: L.new(v, x.inputs[s_])
        if isinstance(fac, (int, float)): x.inputs[0].default_value = fac
        else: L.new(fac, x.inputs[0])
        return x.outputs[2]
    def mul(a, b):
        n = N.new('ShaderNodeMath'); n.operation = 'MULTIPLY'; n.use_clamp = True
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L.new(v, n.inputs[i])
        return n.outputs[0]
    geo = N.new('ShaderNodeNewGeometry'); sep = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sep.inputs[0])
    ps = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'], ps.inputs[0])
    nz1 = N.new('ShaderNodeTexNoise'); nz1.inputs['Scale'].default_value = .9; nz1.inputs['Detail'].default_value = 3
    L.new(geo.outputs['Position'], nz1.inputs['Vector'])
    # chân hồng → giữa xám → đỉnh xám trắng (có loang)
    hz = N.new('ShaderNodeMath'); hz.operation = 'ADD'; L.new(ps.outputs['Z'], hz.inputs[0]); L.new(mr(nz1.outputs['Fac'], .3, .7, -1.2, 1.2), hz.inputs[1])
    c = mix(mr(hz.outputs[0], .4, 3.2), hexc('rk1_pink'), hexc('rk1_mid'))
    c = mix(mr(hz.outputs[0], 3.0, 5.8), c, hexc('rk1_top'))
    c = mix(mr(sep.outputs['Z'], .4, .85, 0, .6), c, hexc('rk1_top'))                 # mặt hướng lên sáng
    ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .6; ao.samples = 12
    c = mix(mr(ao.outputs['AO'], .45, 1.0, 1.0, 0.), c, hexc('rk1_cool'))               # khe xám lạnh
    bvn = N.new('ShaderNodeBevel'); bvn.inputs['Radius'].default_value = .07; bvn.samples = 8
    dp = N.new('ShaderNodeVectorMath'); dp.operation = 'DOT_PRODUCT'
    L.new(bvn.outputs['Normal'], dp.inputs[0]); L.new(geo.outputs['Normal'], dp.inputs[1])
    edge = mul(mr(dp.outputs['Value'], .99, .93), mr(ao.outputs['AO'], .75, .97))
    c = mix(mul(edge, .9), c, hexc('rk1_edge'))                                        # rìa sáng
    vor = N.new('ShaderNodeTexVoronoi'); vor.feature = 'DISTANCE_TO_EDGE'; vor.inputs['Scale'].default_value = 1.4
    L.new(geo.outputs['Position'], vor.inputs['Vector'])
    gate = N.new('ShaderNodeTexNoise'); gate.inputs['Scale'].default_value = 1.2; L.new(geo.outputs['Position'], gate.inputs['Vector'])
    crack = mul(mr(vor.outputs['Distance'], .012, .003), mr(gate.outputs['Fac'], .52, .6))
    c = mix(mul(crack, .55), c, hexc('rk1_cool'))                                      # vết nứt mảnh, thưa
    # rêu: mặt hướng lên + sát khe, thành mảng
    mz = N.new('ShaderNodeTexNoise'); mz.inputs['Scale'].default_value = 3.0; mz.inputs['Detail'].default_value = 5
    L.new(geo.outputs['Position'], mz.inputs['Vector'])
    moss = mul(mul(mr(sep.outputs['Z'], .3, .7), mr(ao.outputs['AO'], .8, .4)), mr(mz.outputs['Fac'], .4, .55))
    mc = mix(mr(mz.outputs['Fac'], .4, .7), hexc('moss_dk'), hexc('moss'))
    c = mix(mr(moss, .08, .22), c, mc)
    L.new(c, bs.inputs['Base Color'])
    return m
MAT = make_mat()

pieces = 0
for k in range(NS):
    m = shell & (L3 == k)
    pts = np.stack([X[m], Y[m], Z[m]], 1)
    if len(pts) < 30: continue
    ctr = pts.mean(0)
    ext = pts.max(0) - pts.min(0)
    for _ in range(int(rng.integers(4, 8))):                 # đẽo 4–7 góc → nhiều mặt vỡ phụ
        n = rng.normal(size=3); n /= np.linalg.norm(n)
        q = (pts - ctr) @ n; d = q.max() * rng.uniform(.82, .95)
        pts = pts - np.clip(q - d, 0, None)[:, None] * n[None]
    pts = ctr + (pts - ctr) * (1 - .05 / max(.4, ext.min()))  # co nhẹ → đường nối mảnh ~3–5 cm
    bm = bmesh.new()
    for p_ in pts[::2] if len(pts) > 4000 else pts: bm.verts.new(p_.tolist())
    bmesh.ops.convex_hull(bm, input=bm.verts)
    bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(6), verts=bm.verts, edges=bm.edges)
    me = bpy.data.meshes.new('SM_RockPiece'); bm.to_mesh(me); bm.free(); me.materials.append(MAT)
    for p_ in me.polygons: p_.use_smooth = True
    ob = bpy.data.objects.new('RK_Piece', me); col.objects.link(ob)
    # vài mảnh hơi lệch (sụt/nghiêng) cho tự nhiên
    if rng.random() < .3:
        ob.rotation_euler = tuple(math.radians(a) for a in rng.uniform(-2.5, 2.5, 3))
    bv = ob.modifiers.new('Bevel', 'BEVEL'); bv.width = min(.2, ext.min() * .1); bv.segments = 4
    bv.limit_method = 'ANGLE'; bv.angle_limit = math.radians(25); bv.harden_normals = True
    wn = ob.modifiers.new('WN', 'WEIGHTED_NORMAL'); wn.keep_sharp = True
    pieces += 1

# ---------------- ánh sáng, nền, camera ----------------
w = bpy.data.worlds.new('WLD_RockProto1'); sc.world = w; w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs['Color'].default_value = hexc('proto_bg'); bg.inputs['Strength'].default_value = 1.0
sd = bpy.data.lights.new('P1Sun', 'SUN'); sd.energy = 3.0; sd.angle = math.radians(8); sd.color = (1, .98, .94)
sun = bpy.data.objects.new('P1Sun', sd); col.objects.link(sun); sun.rotation_euler = (math.radians(45), 0, math.radians(-40))
fd = bpy.data.lights.new('P1Fill', 'AREA'); fd.energy = 300; fd.size = 10; fd.color = (.8, .87, 1.0)
fl = bpy.data.objects.new('P1Fill', fd); col.objects.link(fl); fl.location = (-9, -7, 6)
fl.rotation_euler = (Vector((0, 0, 3)) - fl.location).to_track_quat('-Z', 'Y').to_euler()
cd = bpy.data.cameras.new('P1Cam'); cd.lens = 55
cam = bpy.data.objects.new('P1Cam', cd); col.objects.link(cam); cam.location = (-3.2, -15, 5.2)
cam.rotation_euler = (Vector((.1, 0, 2.9)) - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = cam
sc.view_settings.view_transform = 'Standard'
try: sc.view_settings.look = 'None'
except Exception: pass
sc.render.engine = 'CYCLES'; sc.cycles.samples = 64; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 900, 1000; sc.render.resolution_percentage = 100
sc.render.filepath = os.path.join(OUT, 'proto_rock1.png')
win = lib.WIN(); prev = win.scene; win.scene = sc
dg = bpy.context.evaluated_depsgraph_get(); tris = 0
for o in col.objects:
    if o.type == 'MESH':
        em = o.evaluated_get(dg).to_mesh(); em.calc_loop_triangles(); tris += len(em.loop_triangles); o.evaluated_get(dg).to_mesh_clear()
with lib.ovr(win, scene=sc):
    bpy.ops.render.render(write_still=True, scene=sc.name)
win.scene = prev
print('pieces', pieces, 'tris', tris, 'inside pts', int(inside.sum()))
