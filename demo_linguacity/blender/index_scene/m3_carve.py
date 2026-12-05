# MỐC 3 — CẮT GỌT: đá "mềm mà cứng".
#  1) Địa hình: Voronoi kéo dài theo chiều đứng chỉ trên mặt dốc (cột + khe dọc) → Decimate Planar (mặt lớn)
#     → Bevel theo góc + Weighted Normal (cạnh vát bắt sáng).
#  2) Bộ đá mẫu (cột vách, tảng tròn, khối hộp, phiến) cùng công thức; rải: chân vách, mép thềm, bờ sông, ghềnh, bờ biển.
# Chạy sau m2 (tự gọi m2 → m1 để dựng lại từ đầu).
import os, math
import numpy as np
import bpy, bmesh
from mathutils import Vector, Matrix
import lib
from lib import hexc, add_fog, ROOT

p2 = os.path.join(ROOT, 'm2_sculpt.py')
exec(compile(open(p2, encoding='utf-8').read(), p2, 'exec'), {'__name__': '__main__', '__file__': p2})

sc = bpy.data.scenes[lib.SCENE]
F = np.load(os.path.join(ROOT, 'data', 'm2_fields.npz'))
Hn, MOUNT, FRONT, HILL, DW, W, GX, GZ = (F[k] for k in ('h', 'mount', 'front', 'hill', 'dw', 'w', 'gx', 'gz'))
ST = float(GX[0, 1] - GX[0, 0])
rng = np.random.default_rng(23)

def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def bake(ob):
    """Áp toàn bộ modifier vào mesh (giữ thuộc tính)."""
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    old = ob.data; ob.modifiers.clear(); ob.data = me
    if old.users == 0: bpy.data.meshes.remove(old)
    return me

def col_tex(name, size, stretch=14, rot=(0, 0, 0)):
    tx = bpy.data.textures.get(name) or bpy.data.textures.new(name, 'VORONOI')
    tx.distance_metric = 'DISTANCE'; tx.color_mode = 'INTENSITY'; tx.noise_scale = 1.0
    tx.noise_intensity = 1.0
    emp = bpy.data.objects.get('EMP_' + name)
    if emp is None:
        emp = bpy.data.objects.new('EMP_' + name, None); sc.collection.objects.link(emp)
    emp.scale = (size, size, size * stretch); emp.rotation_euler = rot   # stretch lớn → cột đứng; nhỏ + nghiêng → mặt vỡ chéo
    return tx, emp

# ---------- vật liệu đá ----------
def mat_rock():
    m = bpy.data.materials.get('MAT_Rock')
    if m: return m
    m = bpy.data.materials.new('MAT_Rock'); m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    bsdf = N['Principled BSDF']; bsdf.inputs['Roughness'].default_value = .88
    geo = N.new('ShaderNodeNewGeometry'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sp.inputs[0])
    top = N.new('ShaderNodeMapRange'); top.inputs[1].default_value = .6; top.inputs[2].default_value = 1.0
    L.new(sp.outputs['Z'], top.inputs[0])
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .35
    tc = N.new('ShaderNodeTexCoord'); L.new(tc.outputs['Object'], nz.inputs['Vector'])
    side = N.new('ShaderNodeValToRGB')
    side.color_ramp.elements[0].color = hexc('rock_lo'); side.color_ramp.elements[1].color = hexc('rock_hi')
    side.color_ramp.elements[0].position = .35; side.color_ramp.elements[1].position = .65
    L.new(nz.outputs['Fac'], side.inputs[0])
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[7].default_value = hexc('rock_hi')
    L.new(top.outputs[0], mx.inputs[0]); L.new(side.outputs[0], mx.inputs[6])
    L.new(mx.outputs[2], bsdf.inputs['Base Color'])
    add_fog(m)
    return m

# =====================================================================
# 1) ĐỊA HÌNH
# =====================================================================
ter = sc.objects['SM_Terrain_Index']; me = ter.data
nv = me.vertices
nrm = np.zeros(len(nv) * 3); nv.foreach_get('normal', nrm); nrm = nrm.reshape(-1, 3)
co = np.zeros(len(nv) * 3); nv.foreach_get('co', co); co = co.reshape(-1, 3)
steep = sstep(.92, .66, nrm[:, 2]) * (co[:, 2] > -2.5) * (.7 + .3 * sstep(4, 14, co[:, 2]))   # mọi chỗ dốc; mạnh hơn trên núi
vg = ter.vertex_groups.new(name='steep');
for i in np.nonzero(steep > .02)[0]: vg.add([int(i)], float(steep[i]), 'REPLACE')

tx, emp = col_tex('TX_Columns', 6.5, 1.8, (.45, 0, .5))
tx = tx.copy(); tx.name = 'TX_Crack'; tx.weight_1, tx.weight_2 = -1.0, 1.0   # F2-F1: ô phẳng, cạnh là vết nứt
d = ter.modifiers.new('Columns', 'DISPLACE'); d.texture = tx; d.texture_coords = 'OBJECT'; d.texture_coords_object = emp
d.direction = 'NORMAL'; d.strength = 2.2; d.mid_level = .3; d.vertex_group = 'steep'
tx2, emp2 = col_tex('TX_ColumnsFine', 1.4, 1.4, (.45, 0, .5))
d2 = ter.modifiers.new('ColumnsFine', 'DISPLACE'); d2.texture = tx2; d2.texture_coords = 'OBJECT'; d2.texture_coords_object = emp2
d2.direction = 'NORMAL'; d2.strength = .25; d2.mid_level = .5; d2.vertex_group = 'steep'
dc = ter.modifiers.new('Planar', 'DECIMATE'); dc.decimate_type = 'DISSOLVE'; dc.angle_limit = math.radians(7.0)
dc.delimit = {'NORMAL'}
bake(ter)
me = ter.data
bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
me.set_sharp_from_angle(angle=math.radians(55))   # chỉ giữ sắc nếp gãy lớn
for p in me.polygons: p.use_smooth = True
bv = ter.modifiers.new('Bevel', 'BEVEL'); bv.limit_method = 'ANGLE'; bv.angle_limit = math.radians(32)
bv.width = .35; bv.segments = 3
# bóng mềm: chuyển pháp tuyến từ bản sao đã làm mượt → viền vẫn góc cạnh, ánh sáng trôi như được tô
px_me = me.copy(); px_me.name = 'SM_Terrain_NormalProxy'
proxy = bpy.data.objects.new('SM_Terrain_NormalProxy', px_me); sc.collection.objects.link(proxy)
sm = proxy.modifiers.new('Smooth', 'SMOOTH'); sm.factor = 1.0; sm.iterations = 14
bake(proxy); proxy.hide_render = True; proxy.hide_viewport = True
for p in proxy.data.polygons: p.use_smooth = True
dt = ter.modifiers.new('SoftNormals', 'DATA_TRANSFER'); dt.object = proxy
dt.use_loop_data = True; dt.data_types_loops = {'CUSTOM_NORMAL'}; dt.loop_mapping = 'POLYINTERP_NEAREST'; dt.mix_factor = .45
ter_tris = sum(len(p.vertices) - 2 for p in me.polygons)

# =====================================================================
# 2) BỘ ĐÁ MẪU
# =====================================================================
for cn in ('KIT_Rocks', 'Rocks'):
    c = bpy.data.collections.get(cn)
    if c: bpy.data.collections.remove(c)
KIT = bpy.data.collections.new('KIT_Rocks'); sc.collection.children.link(KIT)
RK = bpy.data.collections.new('Rocks'); sc.collection.children.link(RK)
mrock = mat_rock()
krng = np.random.default_rng(3)

def hull(points, name):
    bm = bmesh.new()
    for p in points: bm.verts.new(p)
    bmesh.ops.convex_hull(bm, input=bm.verts)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); KIT.objects.link(ob)
    return ob

def finish_rock(ob, sub=2, disp=.12, planar=7.0, bevel=.06, colsize=None):
    """Công thức đá mềm–cứng: chia → đẩy Voronoi → Decimate Planar → Bevel + Weighted Normal."""
    s = ob.modifiers.new('Sub', 'SUBSURF'); s.levels = sub; s.render_levels = sub; s.subdivision_type = 'SIMPLE'
    tx = bpy.data.textures.get('TX_RockKit') or bpy.data.textures.new('TX_RockKit', 'VORONOI')
    tx.noise_scale = .45
    dd = ob.modifiers.new('Disp', 'DISPLACE'); dd.texture = tx; dd.strength = disp; dd.mid_level = .5
    if colsize:
        t2, e2 = col_tex('TX_KitCol', colsize); dd.texture = t2; dd.texture_coords = 'OBJECT'; dd.texture_coords_object = e2
    dc = ob.modifiers.new('Planar', 'DECIMATE'); dc.decimate_type = 'DISSOLVE'; dc.angle_limit = math.radians(planar)
    bake(ob)
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free()
    b = ob.modifiers.new('Bevel', 'BEVEL'); b.limit_method = 'ANGLE'; b.angle_limit = math.radians(30)
    b.width = bevel; b.segments = 2; b.harden_normals = True
    w = ob.modifiers.new('WN', 'WEIGHTED_NORMAL'); w.keep_sharp = True
    bake(ob)
    nt = sum(len(p.vertices) - 2 for p in ob.data.polygons)
    if nt > 1450:                                    # ngân sách web ≤ 1.5k tam giác / mẫu
        c = ob.modifiers.new('Budget', 'DECIMATE'); c.ratio = 1400 / nt; bake(ob)
    ob.data.set_sharp_from_angle(angle=math.radians(40))
    for p in ob.data.polygons: p.use_smooth = True
    ob.data.materials.append(mrock)
    return ob

def ellip(n, rx, ry, rz, flat_bottom=True):
    pts = []
    for _ in range(n):
        v = krng.normal(size=3); v /= np.linalg.norm(v)
        r = krng.uniform(.82, 1.0)
        p = (v[0] * rx * r, v[1] * ry * r, v[2] * rz * r)
        if flat_bottom: p = (p[0], p[1], max(p[2], -rz * .35))
        pts.append(p)
    return pts

def column_pts(h, r, sides):
    pts = []; a0 = krng.uniform(0, 6.3); tw = krng.uniform(-.15, .15)
    for k in range(sides):
        a = a0 + k * 2 * math.pi / sides + krng.uniform(-.2, .2); rr = r * krng.uniform(.8, 1.1)
        pts.append((rr * math.cos(a), rr * math.sin(a), 0))
        rt = rr * krng.uniform(.82, .95); at = a + tw
        pts.append((rt * math.cos(at), rt * math.sin(at), h * krng.uniform(.92, 1.0)))
    # đầu cột bo: vài điểm hơi lùi
    for k in range(sides):
        a = a0 + (k + .5) * 2 * math.pi / sides
        pts.append((r * .78 * math.cos(a), r * .78 * math.sin(a), h + r * .04))
    return pts

kits = {'boulder': [], 'block': [], 'slab': [], 'column': []}
for i in range(4):
    kits['boulder'].append(finish_rock(hull(ellip(26, 1, krng.uniform(.8, 1), krng.uniform(.65, .85)), f'KIT_Boulder_{i}'), disp=.14))
for i in range(3):
    pts = [(sx * krng.uniform(.8, 1.0), sy * krng.uniform(.6, .8), sz * krng.uniform(.5, .7)) for sx in (-1, 1) for sy in (-1, 1) for sz in (-.4, 1)]
    pts += ellip(10, .9, .7, .6)
    kits['block'].append(finish_rock(hull(pts, f'KIT_Block_{i}'), disp=.1, planar=9))
for i in range(2):
    kits['slab'].append(finish_rock(hull(ellip(22, 1.2, 1, .28), f'KIT_Slab_{i}'), disp=.06, bevel=.04))
for i in range(4):
    kits['column'].append(finish_rock(hull(column_pts(1.0, .32, int(krng.integers(5, 8))), f'KIT_Column_{i}'),
                                      sub=1, disp=.05, planar=10, bevel=.025))

def place(kind, x3, z3, y_up, scale, rot=None, tilt=.12):
    src = kits[kind][int(rng.integers(len(kits[kind])))]
    ob = bpy.data.objects.new(f'RK_{kind}', src.data); RK.objects.link(ob)
    ob.location = (float(x3), float(-z3), float(y_up))
    ob.rotation_euler = (rng.uniform(-tilt, tilt), rng.uniform(-tilt, tilt), rng.uniform(0, 6.28) if rot is None else rot)
    ob.scale = scale
    return ob

# ---------- trường phục vụ rải ----------
gy, gxx = np.gradient(Hn, ST)
slope = np.hypot(gxx, gy)
steepc = slope > 1.3
near_steep = np.zeros_like(steepc)
for sh in range(1, 5):
    for a, b in ((sh, 0), (-sh, 0), (0, sh), (0, -sh)):
        near_steep |= np.roll(np.roll(steepc, a, 0), b, 1)

def bins(mask, size, score=None):
    """Chọn tối đa 1 ô / khối size m (ô có điểm cao nhất, có rung)."""
    k = max(1, int(round(size / ST)))
    sc_ = (score if score is not None else np.ones_like(Hn)) * mask
    sc_ = sc_ + rng.uniform(0, .3, Hn.shape) * mask
    out = []
    nz_, nx_ = Hn.shape
    for j in range(0, nz_ - k, k):
        for i in range(0, nx_ - k, k):
            blk = sc_[j:j + k, i:i + k]
            if blk.max() <= 0: continue
            a = np.unravel_index(int(blk.argmax()), blk.shape)
            out.append((j + a[0], i + a[1]))
    return out

def local_minmax(j, i, r):
    blk = Hn[max(0, j - r):j + r + 1, max(0, i - r):i + r + 1]
    return float(blk.min()), float(blk.max())

counts = {}
def cnt(k): counts[k] = counts.get(k, 0) + 1

# a) cột vách: cạnh dốc vùng núi trước (hướng sông) và hẻm thác
LOOSE = False                                   # cột/khối thềm: tắt, để địa hình tự gánh vách
cliffm = LOOSE & steepc & (FRONT > 1.0) & (FRONT >= MOUNT - .3) & (Hn < 15) & (DW > 2.0)
for (j, i) in bins(cliffm, 3.4, slope):
    if rng.random() > .7: continue
    lo, hi = local_minmax(j, i, 3)
    hgt = hi - lo
    if hgt < 2.0: continue
    r = rng.uniform(1.6, 2.8)
    out = -np.array([gxx[j, i], gy[j, i]]); out /= (np.linalg.norm(out) + 1e-6)
    x3 = GX[j, i] + out[0] * r * .35; z3 = GZ[j, i] + out[1] * r * .35
    place('column', x3 - out[0] * r * .5, z3 - out[1] * r * .5, lo - .8, (r * 3, r * 2.2, hgt * rng.uniform(.75, .95) + .8),
          rot=math.atan2(-out[1], out[0]) + rng.uniform(-.3, .3), tilt=.04); cnt('column')

# b) tảng tròn chân vách
footm = (~steepc) & near_steep & (slope < .6) & (DW > 1.5) & (Hn > -1.2) & (Hn < 10)
for (j, i) in bins(footm, 3.2, None):
    if rng.random() > .12: continue
    s = rng.uniform(.9, 2.2) * (1.4 if MOUNT[j, i] > 1 else 1)
    place('boulder', GX[j, i], GZ[j, i], Hn[j, i] - s * .25, (s, s * rng.uniform(.8, 1.1), s * rng.uniform(.7, 1))); cnt('boulder')

# c) mép thềm đồi: khối thấp + phiến
term = LOOSE & steepc & (HILL > .2) & (MOUNT < 1) & (DW > 2.5)
for (j, i) in bins(term, 2.4, slope):
    lo, hi = local_minmax(j, i, 3)
    s = rng.uniform(.6, 1.3)
    kind = 'block' if rng.random() < .7 else 'slab'
    place(kind, GX[j, i], GZ[j, i], lo + (hi - lo) * .35, (s, s, max(.5, (hi - lo) * .6))); cnt('terrace')

# d) bờ sông + bờ biển
river = (W == 1) | (W == 2)
nearr = np.zeros_like(river)
for sh in (1, 2, 3):
    for a, b in ((sh, 0), (-sh, 0), (0, sh), (0, -sh)):
        nearr |= np.roll(np.roll(river, a, 0), b, 1)
bank = nearr & ~river & (W == 0)
for (j, i) in bins(bank, 2.2, None):
    if rng.random() > .12: continue
    s = rng.uniform(.35, .9)
    place('boulder', GX[j, i], GZ[j, i], Hn[j, i] - s * .3, (s, s, s * .8)); cnt('bank')
sea = W == 3
coast = (~sea) & (np.roll(sea, 2, 0) | np.roll(sea, -2, 0) | np.roll(sea, 2, 1) | np.roll(sea, -2, 1))
for (j, i) in bins(coast, 4.5, None):
    if rng.random() > .3: continue
    s = rng.uniform(.4, 1.2)
    place('boulder', GX[j, i], GZ[j, i], Hn[j, i] - s * .35, (s, s, s * .75)); cnt('coast')

# e) ghềnh: đá chắn dòng ở z = -8.25 (three), và chân thác z ≈ -35
WY = np.array(lib.load_layout()['wy'], dtype=np.float32).reshape(Hn.shape)
for zc, n, sz in ((-8.25, 9, (.35, .75)), (-34.6, 7, (.5, 1.0)), (-6.9, 4, (.3, .5))):
    rows = np.nonzero(np.abs(GZ[:, 0] - zc) < 1.2)[0]
    cells = [(j, i) for j in rows for i in np.nonzero(river[j])[0]]
    for k in rng.choice(len(cells), size=min(n, len(cells)), replace=False):
        j, i = cells[int(k)]; s = rng.uniform(*sz)
        place('boulder', GX[j, i], GZ[j, i], WY[j, i] - s * .45, (s, s * rng.uniform(.8, 1.2), s * .8)); cnt('rapid')

KIT.hide_render = True
sc.view_layers[0].layer_collection.children['KIT_Rocks'].exclude = True
kit_tris = {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for c in kits.values() for o in c}
print('M3 terrain tris', ter_tris, 'max kit tris', max(kit_tris.values()), 'placed', counts, 'total', len(RK.objects))
