# GÓC THỬ 20x20 m theo phong cách video "Stylized Art Materials" (không nhà): đồi cỏ + đường đất, vách cột đá có thác,
# suối, rải kit Quaternius Stylized Nature MegaKit (CC0) + texture đá vẽ tay OGA (CC0). Scene "StylizedTest".
import bpy, bmesh, math, os, glob
import numpy as np
from mathutils import Vector, Matrix
import lib
from lib import hexc, OUT
A = os.path.join(os.path.dirname(lib.ROOT), 'assets')
KITD = os.path.join(A, 'quaternius_nature', 'glTF')
ROCKT = os.path.join(A, 'oga_hp_rocks', 'rock_03')
lib.SCENE = 'StylizedTest'; sc = lib.fresh_scene(); lib.SCENE = 'LinguaIndex'
win = lib.WIN(); win.scene = sc
rng = np.random.default_rng(7)
def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

# ---------- địa hình: đồi lượn, cao nguyên sau vách (y>6), suối từ chân thác ra trước ----------
S, n = 40.0, 201
xs = np.linspace(-S / 2, S / 2, n); X, Y = np.meshgrid(xs, xs)
def noise2(f, seed):
    r = np.random.default_rng(seed); g = r.random((12, 12))
    u = (X / S + .5) * f; v = (Y / S + .5) * f; i, j = u.astype(int), v.astype(int); fu, fv = u - i, v - j
    fu, fv = fu * fu * (3 - 2 * fu), fv * fv * (3 - 2 * fv)
    return (g[j, i] * (1 - fu) + g[j, i + 1] * fu) * (1 - fv) + (g[j + 1, i] * (1 - fu) + g[j + 1, i + 1] * fu) * fv
H = 1.1 * noise2(3, 1) + .45 * noise2(7, 2) + .3 * noise2(10, 3) + .25 * sstep(-12, 4, Y) + .5 * sstep(-4, -12, X)
H += 7.0 * sstep(6.7, 7.3, Y)                                          # cao nguyên sau vách
def seg_dist(P, pts):
    d = np.full(P[0].shape, 1e9)
    for a, b in zip(pts[:-1], pts[1:]):
        a, b = np.array(a), np.array(b); ab = b - a; t = np.clip(((P[0] - a[0]) * ab[0] + (P[1] - a[1]) * ab[1]) / ab.dot(ab), 0, 1)
        d = np.minimum(d, np.hypot(P[0] - a[0] - t * ab[0], P[1] - a[1] - t * ab[1]))
    return d
STREAM = [(4.2, 6.6), (4.6, 3.5), (3.2, 0.5), (4.8, -3.5), (6.5, -8), (7, -13), (5.5, -17), (6.5, -21)]
PATH = [(-13, -21), (-12, -16), (-9, -13), (-5.5, -7), (-4.5, -3), (-1.5, 0.5), (1.6, 3.2), (2.6, 5.5)]
ds = seg_dist((X, Y), STREAM); dp = seg_dist((X, Y), PATH)
BUMPS, SINKS = [], []
FEAT = np.zeros_like(H)
MASK = sstep(1.2, 3, ds) * ((1 - sstep(5.5, 6.5, Y)) + sstep(8.5, 9.5, Y)) * (1 - .7 * (1 - sstep(.6, 1.5, dp)))
NV = .75 + .5 * noise2(10, 9)
for k in range(14):                                                 # gò tròn
    cx, cy, r = rng.uniform(-18, 18), rng.choice([rng.uniform(-18, 4.5), rng.uniform(10, 18)]), rng.uniform(1.3, 3.0); a = rng.uniform(.5, 1.2)
    BUMPS.append((cx, cy, r, a)); FEAT += a * np.exp(-((X - cx) ** 2 + (Y - cy) ** 2) / (r * r)) * MASK
for k in range(14):                                                 # sống đất: dài, một sườn dốc hơn
    cx, cy, th = rng.uniform(-18, 18), rng.choice([rng.uniform(-18, 4), rng.uniform(10.5, 18)]), rng.uniform(0, 3.14); Lg, Wd, a = rng.uniform(3.5, 7), rng.uniform(1.0, 1.6), rng.uniform(.8, 1.5)
    u = (X - cx) * np.cos(th) + (Y - cy) * np.sin(th); v = -(X - cx) * np.sin(th) + (Y - cy) * np.cos(th)
    v = np.where(v > 0, v / .55, v)
    FEAT += a * np.exp(-(u / Lg) ** 2 - (v / Wd) ** 2) * NV * MASK; BUMPS.append((cx, cy, Wd, a))
for k in range(7):                                                  # chỗ sụt: đáy phẳng, mép dốc
    cx, cy, r = rng.uniform(-18, 17), rng.choice([rng.uniform(-18, 3), rng.uniform(11, 17)]), rng.uniform(1.4, 2.2); a = rng.uniform(.6, .9)
    if seg_dist((np.array([cx]), np.array([cy])), STREAM)[0] < 3.5 or seg_dist((np.array([cx]), np.array([cy])), PATH)[0] < 2.5: continue
    FEAT -= a * (1 - sstep(r * .65, r, np.hypot(X - cx, Y - cy))) * MASK; SINKS.append((cx, cy, r))
def green_frac(Hx):
    C_ = int(S); k_ = (n - 1) // C_; g = t_ = 0
    for j_ in range(C_):
        for i_ in range(C_):
            b_ = (slice(j_ * k_, (j_ + 1) * k_ + 1), slice(i_ * k_, (i_ + 1) * k_ + 1))
            if ds[b_].min() < 1.0 or (Y[b_].max() > 5.8 and Y[b_].min() < 8.0): continue
            t_ += 1; g += (Hx[b_].max() - Hx[b_].min()) < .2
    return g / t_
AMP = min((abs(green_frac(H + a_ * FEAT) - .37), a_) for a_ in (1.0, .85, .7, .6, .5, .4, .3))[1]
H = H + AMP * FEAT
H -= .9 * (1 - sstep(.6, 1.9, ds)) * (1 - sstep(6, 7, Y))          # lòng suối
pool = np.hypot(X - 4.3, Y - 5.2); H = np.where(pool < 1.8, np.minimum(H, H.min() + .05 + pool * .1), H)
PM = (1 - sstep(.55, 1.2, dp)) * (1 - sstep(5.5, 6.5, Y))           # mặt đường đất
bm = bmesh.new(); V = [[bm.verts.new((X[j, i], Y[j, i], H[j, i])) for i in range(n)] for j in range(n)]
for j in range(n - 1):
    for i in range(n - 1): bm.faces.new((V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]))
me = bpy.data.meshes.new('SM_ST_Ground'); bm.to_mesh(me); bm.free()
ca = me.color_attributes.new('path', 'FLOAT_COLOR', 'POINT')
pmf = PM.ravel()
for k, c in enumerate(ca.data): c.color = (pmf[k], pmf[k], pmf[k], 1)
for p in me.polygons: p.use_smooth = True
ground = bpy.data.objects.new('SM_ST_Ground', me); sc.collection.objects.link(ground)
def Hat(x, y):
    i = int(round((x + S / 2) / S * (n - 1))); j = int(round((y + S / 2) / S * (n - 1)))
    i, j = min(max(i, 0), n - 1), min(max(j, 0), n - 1); return float(H[j, i]), float(PM[j, i]), float(ds[j, i])

# ---------- vật liệu ----------
def nodes(m): return m.node_tree.nodes, m.node_tree.links
def bsdf(m): return next(x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED')
def mixc(N, L, fac, a, b):
    x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'
    for s_, v in ((6, a), (7, b)):
        if isinstance(v, tuple): x.inputs[s_].default_value = v
        else: L.new(v, x.inputs[s_])
    L.new(fac, x.inputs[0]); return x.outputs[2]
def mrange(N, L, src, a, b):
    r = N.new('ShaderNodeMapRange'); L.new(src, r.inputs[0]); r.inputs[1].default_value, r.inputs[2].default_value = a, b; return r.outputs[0]
gm = bpy.data.materials.new('MAT_ST_Ground'); gm.use_nodes = True; N, L = nodes(gm); b = bsdf(gm)
b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = .1
tc = N.new('ShaderNodeTexCoord')
n1 = N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = .18; n1.inputs['Detail'].default_value = 1; L.new(tc.outputs['Object'], n1.inputs['Vector'])
n2 = N.new('ShaderNodeTexVoronoi'); n2.inputs['Scale'].default_value = 1.6; L.new(tc.outputs['Object'], n2.inputs['Vector'])
c = mixc(N, L, mrange(N, L, n1.outputs['Fac'], .35, .65), hexc('sz_grass_a'), hexc('sz_grass_b'))
c = mixc(N, L, mrange(N, L, n2.outputs['Distance'], .25, .6), c, hexc('sz_grass_c'))
at = N.new('ShaderNodeAttribute'); at.attribute_name = 'path'
pth = mixc(N, L, mrange(N, L, n2.outputs['Distance'], .1, .5), hexc('sz_path'), hexc('sz_path_dk'))
c = mixc(N, L, mrange(N, L, at.outputs['Fac'], .35, .6), c, pth)
gg = N.new('ShaderNodeNewGeometry'); gz = N.new('ShaderNodeSeparateXYZ'); L.new(gg.outputs['Normal'], gz.inputs[0])
c = mixc(N, L, mrange(N, L, gz.outputs['Z'], .8, .6), c, hexc('sz_rock_dk'))
sy = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sy.inputs[0])
nb = N.new('ShaderNodeTexNoise'); nb.inputs['Scale'].default_value = .5; L.new(tc.outputs['Object'], nb.inputs['Vector'])
band = N.new('ShaderNodeMath'); band.operation = 'ADD'; L.new(sy.outputs['Y'], band.inputs[0]); L.new(mrange(N, L, nb.outputs['Fac'], .3, .7), band.inputs[1])
bf = N.new('ShaderNodeMath'); bf.operation = 'MULTIPLY'; L.new(mrange(N, L, band.outputs[0], 4.6, 6.0), bf.inputs[0]); L.new(mrange(N, L, band.outputs[0], 7.2, 6.4), bf.inputs[1])
c = mixc(N, L, bf.outputs[0], c, hexc('sz_path_dk'))
L.new(c, b.inputs['Base Color']); me.materials.append(gm)

rm = bpy.data.materials.new('MAT_ST_Rock'); rm.use_nodes = True; N, L = nodes(rm); b = bsdf(rm)
b.inputs['Roughness'].default_value = .9; b.inputs['Specular IOR Level'].default_value = .2
tc = N.new('ShaderNodeTexCoord'); rn = N.new('ShaderNodeTexNoise'); rn.inputs['Scale'].default_value = .6; rn.inputs['Detail'].default_value = 1
L.new(tc.outputs['Object'], rn.inputs['Vector'])
class _T: pass
tint = _T(); tint.outputs = [None, None, mixc(N, L, mrange(N, L, rn.outputs['Fac'], .3, .7), hexc('sz_rock_dk'), hexc('sz_rock'))]
geo = N.new('ShaderNodeNewGeometry'); sz = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sz.inputs[0])
lit = N.new('ShaderNodeMix'); lit.data_type = 'RGBA'; lit.blend_type = 'SCREEN'; L.new(mrange(N, L, sz.outputs['Z'], .5, .95), lit.inputs[0])
L.new(tint.outputs[2], lit.inputs[6]); lit.inputs[7].default_value = (.35, .37, .36, 1)   # mặt trên sáng hơn (kiểu vẽ tay)
L.new(lit.outputs[2], b.inputs['Base Color'])

wm = bpy.data.materials.new('MAT_ST_Water'); wm.use_nodes = True; N, L = nodes(wm); b = bsdf(wm)
b.inputs['Roughness'].default_value = .08
lw = N.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .35
L.new(mixc(N, L, lw.outputs['Facing'], hexc('sz_water'), hexc('sz_foam')), b.inputs['Base Color'])
fm = bpy.data.materials.new('MAT_ST_Fall'); fm.use_nodes = True; N, L = nodes(fm); b = bsdf(fm)
tc = N.new('ShaderNodeTexCoord'); wv = N.new('ShaderNodeTexWave'); wv.wave_type = 'BANDS'; wv.bands_direction = 'X'
wv.inputs['Scale'].default_value = 3.5; wv.inputs['Distortion'].default_value = 6; L.new(tc.outputs['Object'], wv.inputs['Vector'])
L.new(mixc(N, L, mrange(N, L, wv.outputs['Fac'], .3, .8), hexc('sz_water'), hexc('sz_foam')), b.inputs['Base Color'])
b.inputs['Emission Strength'].default_value = .25; b.inputs['Emission Color'].default_value = hexc('sz_foam')

cm = bpy.data.materials.new('MAT_ST_Column'); cm.use_nodes = True; N, L = nodes(cm); b = bsdf(cm)
b.inputs['Roughness'].default_value = .85; b.inputs['Specular IOR Level'].default_value = .2
def mul(a, b_):
    n_ = N.new('ShaderNodeMath'); n_.operation = 'MULTIPLY'; n_.use_clamp = True
    for i_, v in enumerate((a, b_)):
        if isinstance(v, (int, float)): n_.inputs[i_].default_value = v
        else: L.new(v, n_.inputs[i_])
    return n_.outputs[0]
geo = N.new('ShaderNodeNewGeometry'); nz_ = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], nz_.inputs[0])
oi = N.new('ShaderNodeObjectInfo')
mpv = N.new('ShaderNodeMapping'); mpv.inputs['Scale'].default_value = (1.4, 1.4, .45); L.new(geo.outputs['Position'], mpv.inputs['Vector'])
vc = N.new('ShaderNodeTexVoronoi'); vc.inputs['Scale'].default_value = 1.1; L.new(mpv.outputs[0], vc.inputs['Vector'])
ve = N.new('ShaderNodeTexVoronoi'); ve.feature = 'DISTANCE_TO_EDGE'; ve.inputs['Scale'].default_value = 1.1; L.new(mpv.outputs[0], ve.inputs['Vector'])
bwc = N.new('ShaderNodeRGBToBW'); L.new(vc.outputs['Color'], bwc.inputs[0])
c = mixc(N, L, mrange(N, L, bwc.outputs[0], .1, .9), hexc('sz_col_a'), hexc('sz_col_b'))              # mảng ô sáng tối
c = mixc(N, L, mrange(N, L, oi.outputs['Random'], 0, 1), c, hexc('sz_col_a'))
c = mixc(N, L, mul(mrange(N, L, ve.outputs['Distance'], .03, .008), .35), c, hexc('sz_col_edge'))       # vân sáng theo mép ô
ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .8; ao.samples = 8
c = mixc(N, L, mrange(N, L, ao.outputs['AO'], .9, .45), c, hexc('sz_col_dk'))                          # khe tối
bvn = N.new('ShaderNodeBevel'); bvn.inputs['Radius'].default_value = .08; bvn.samples = 6
dpn = N.new('ShaderNodeVectorMath'); dpn.operation = 'DOT_PRODUCT'; L.new(bvn.outputs['Normal'], dpn.inputs[0]); L.new(geo.outputs['Normal'], dpn.inputs[1])
c = mixc(N, L, mul(mrange(N, L, dpn.outputs['Value'], .99, .92), .9), c, hexc('sz_col_edge'))          # rìa sáng
mzn = N.new('ShaderNodeTexNoise'); mzn.inputs['Scale'].default_value = 2.2; mzn.inputs['Detail'].default_value = 4; L.new(geo.outputs['Position'], mzn.inputs['Vector'])
moss = mul(mrange(N, L, nz_.outputs['Z'], .35, .75), mrange(N, L, mzn.outputs['Fac'], .42, .55))
c = mixc(N, L, moss, c, mixc(N, L, mrange(N, L, mzn.outputs['Fac'], .45, .7), hexc('moss_dk'), hexc('moss')))   # rêu mặt trên
L.new(c, b.inputs['Base Color'])
# ---------- vách cột: lăng trụ 5–7 cạnh, cao lệch nhau, mặt trên vát ----------
cliff = bpy.data.collections.new('ST_Cliff'); sc.collection.children.link(cliff)
COLS = []
def column(x, y, r, h, rot, sides):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=sides, radius1=r, radius2=r * rng.uniform(.82, .95), depth=h,
                                             matrix=Matrix.Translation((0, 0, h / 2)))
    top = [v for v in bm.verts if v.co.z > h - .01]
    tilt = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), 0)) * .25
    for v in top: v.co.z += tilt.dot(v.co)
    bmesh.ops.bevel(bm, geom=[e for e in bm.edges], offset=.06, segments=1, affect='EDGES')
    me_ = bpy.data.meshes.new('SM_ST_Col'); bm.to_mesh(me_); bm.free(); me_.materials.append(cm)
    o = bpy.data.objects.new('SM_ST_Col', me_); cliff.objects.link(o)
    o.location = (x, y, -1.5); o.rotation_euler = (rng.uniform(-.04, .04), rng.uniform(-.04, .04), rot); COLS.append((x, y, r)); return o
x = -S / 2 - .5
while x < S / 2 + .5:
    r = rng.uniform(.7, 1.2); y = rng.uniform(6.3, 6.95)
    if abs(x - 4.3) < 1.0: x += .8; continue                   # khe cho thác
    top = Hat(x, 8.6)[0] - rng.uniform(.35, 1.7)
    o = column(x, y, r, top + 1.5, rng.uniform(0, 6.28), int(rng.integers(5, 8)))
    o.rotation_euler.x += rng.uniform(-.06, .06); o.rotation_euler.y += rng.uniform(-.06, .06)
    if rng.random() < .6: column(x + rng.uniform(-.3, .3), y - r * .9, r * .7, (top + 1.5) * rng.uniform(.4, .75), rng.uniform(0, 6.28), 6)
    x += r * 1.15
for k in range(10):                                              # khối đổ dưới chân vách
    xx = rng.uniform(-3, 11); 
    if abs(xx - 4.3) < 1.3: continue
    column(xx, rng.uniform(5.2, 5.9), rng.uniform(.4, .8), rng.uniform(1.2, 2.6), rng.uniform(0, 6.28), 6)

# ---------- nước: thác + suối + vũng ----------
def quad(name, pts, mat):
    me_ = bpy.data.meshes.new(name); me_.from_pydata(pts, [], [list(range(len(pts)))]); me_.materials.append(mat)
    o = bpy.data.objects.new(name, me_); sc.collection.objects.link(o); return o
zt, zb = Hat(4.3, 8.6)[0], float(H.min()) + .1; z1 = zb + (zt - zb) * .62; z2 = zb + (zt - zb) * .3
column(4.3, 7.0, .8, z1 + 1.5, .3, 6); column(4.25, 5.4, .8, z2 + 1.5, 1.1, 6)
prof = [(7.35, zt + .05), (7.15, zt - .25), (7.1, z1 + .15), (6.95, z1 + .02), (6.3, z1 + .02), (6.12, z1 - .2), (6.08, z2 + .15),
        (5.9, z2 + .02), (4.75, z2 + .02), (4.55, z2 - .2), (4.5, zb + .1), (4.1, zb + .05)]
bm = bmesh.new(); prev = None
for yv, zv in prof:
    row = [bm.verts.new((xv, yv, zv)) for xv in (3.7, 4.3, 4.9)]
    if prev: bm.faces.new((prev[0], prev[1], row[1], row[0])); bm.faces.new((prev[1], prev[2], row[2], row[1]))
    prev = row
fme = bpy.data.meshes.new('SM_ST_Fall'); bm.to_mesh(fme); bm.free(); fme.materials.append(fm)
for p_ in fme.polygons: p_.use_smooth = True
fo = bpy.data.objects.new('SM_ST_Fall', fme); sc.collection.objects.link(fo)
foam = lib.mat_simple('MAT_ST_Foam', 'sz_foam', .6)
for yv, zv in ((6.95, z1), (5.9, z2), (4.3, zb)):                 # bọt ở chân mỗi bậc
    for _ in range(7):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=rng.uniform(.18, .32))
        m_ = bpy.data.meshes.new('SM_ST_Foam'); bm.to_mesh(m_); bm.free(); m_.materials.append(foam)
        for p_ in m_.polygons: p_.use_smooth = True
        o = bpy.data.objects.new('SM_ST_Foam', m_); sc.collection.objects.link(o)
        o.location = (rng.uniform(3.75, 4.85), yv - rng.uniform(0, .35), zv + .03); o.scale = (1, 1, .45)
wl = float(H.min()) + .35
bpy.ops.mesh.primitive_plane_add(size=1)
st = bpy.context.active_object; st.name = 'SM_ST_Stream'; st.data.materials.append(wm)
st.scale = (S, S, 1); st.location = (0, 0, wl)
md = st.modifiers.new('cut', 'BOOLEAN')                          # nước chỉ hiện chỗ thấp; mặt đất che phần còn lại
st.modifiers.remove(md)

# ---------- kit Quaternius ----------
KIT = bpy.data.collections.new('ST_Kit'); sc.collection.children.link(KIT)
def load(name):
    before = set(bpy.data.objects)
    with lib.ovr(win, scene=sc):
        bpy.ops.import_scene.gltf(filepath=os.path.join(KITD, name + '.gltf'))
    new = [o for o in bpy.data.objects if o not in before and o.type == 'MESH']
    for o in [o for o in bpy.data.objects if o not in before]:
        for cl in list(o.users_collection): cl.objects.unlink(o)
    if len(new) > 1:
        with lib.ovr(win, scene=sc, active_object=new[0], selected_editable_objects=new):
            KIT.objects.link(new[0]); [KIT.objects.link(o) for o in new[1:]]
            bpy.ops.object.join()
    else: KIT.objects.link(new[0])
    o = new[0]; o.name = 'KIT_' + name
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]
    return o, max(v.z for v in bb) - min(v.z for v in bb)
kit = {}
for nm_ in ('Pine_1', 'Pine_2', 'Pine_3', 'Pine_4', 'Pine_5', 'CommonTree_1', 'CommonTree_3', 'Bush_Common', 'Bush_Common_Flowers',
            'Grass_Common_Short', 'Grass_Common_Tall', 'Grass_Wispy_Tall', 'Flower_3_Group', 'Flower_4_Group', 'Fern_1', 'Clover_1',
            'Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3', 'Pebble_Round_2', 'Pebble_Square_3', 'Plant_1'):
    try: kit[nm_] = load(nm_)
    except Exception as e: print('KIT fail', nm_, e)
for o, _ in kit.values():
    for m in o.data.materials:
        if m and m.use_nodes:
            bb_ = bsdf(m); bb_.inputs['Roughness'].default_value = 1; bb_.inputs['Specular IOR Level'].default_value = .15
            key = next((t for k, t in (('Pine', 'sz_pine'), ('Leaves', 'sz_leaf'), ('Bush', 'sz_leaf'), ('Grass', 'sz_grass_b')) if k in m.name), None)
            lk = bb_.inputs['Base Color'].links
            if key and lk and m.get('tinted') is None:
                Nm, Lm = m.node_tree.nodes, m.node_tree.links; src = lk[0].from_socket
                bw = Nm.new('ShaderNodeRGBToBW'); Lm.new(src, bw.inputs[0])
                gm_ = Nm.new('ShaderNodeMath'); gm_.operation = 'MULTIPLY_ADD'; gm_.inputs[1].default_value = .45; gm_.inputs[2].default_value = .6; Lm.new(bw.outputs[0], gm_.inputs[0])
                mu = Nm.new('ShaderNodeMix'); mu.data_type = 'RGBA'; mu.blend_type = 'MULTIPLY'; mu.inputs[0].default_value = 1
                Lm.new(gm_.outputs[0], mu.inputs[6]); mu.inputs[7].default_value = hexc(key); Lm.new(mu.outputs[2], bb_.inputs['Base Color']); m['tinted'] = 1
sc.view_layers[0].layer_collection.children[KIT.name].exclude = True
print('MATS', sorted({m.name for o, _ in kit.values() for m in o.data.materials if m}))
print('KIT heights', {k: round(v[1], 2) for k, v in kit.items()})
SC = bpy.data.collections.new('ST_Scatter'); sc.collection.children.link(SC)
OBST = []
def put(name, x, y, height=None, s=1.0, zoff=0.0, cnt=[0]):
    if name not in kit: return
    src, h0 = kit[name]; o = src.copy(); SC.objects.link(o)
    k = (height / h0 if height else s) * rng.uniform(.85, 1.15)
    z, _, _ = Hat(x, y); o.location = (x, y, z + zoff); o.rotation_euler = (0, 0, rng.uniform(0, 6.28)); o.scale = (k, k, k); cnt[0] += 1; OBST.append((x, y, name, k * h0))
# thông: rừng trên cao nguyên + hai bên, cây lớn gần máy ảnh bên trái
for _ in range(70):
    x, y = rng.uniform(-19.5, 19.5), rng.uniform(8.6, 19.5)
    put(f'Pine_{rng.integers(1, 6)}', x, y, rng.uniform(7, 11))
for x, y, h in ((-9, 2, 9), (-11, -2, 8), (-7.5, 5, 10), (10.5, 2.5, 9.5), (12, -1, 8), (9, 4.8, 8.5), (-12, 6, 9), (11.5, -6, 7)):
    put(f'Pine_{rng.integers(1, 6)}', x, y, h)
for x, y in ((-6, 3.5), (8, 0.5), (-10, -6)): put(f'CommonTree_{rng.choice([1, 3])}', x, y, 6)
# đá vừa: cụm ở chân vách, mép suối, ven đường
for x, y, h in ((1.2, 4.4, 1.5), (6.4, 4.6, 1.7), (2.5, 1.2, .9), (5.9, -1.8, 1.0), (-2.2, -4.6, .8), (7.6, 3.2, 1.2), (-6.5, -1.5, 1.3), (3.0, -6.5, .7)):
    put(f'Rock_Medium_{rng.integers(1, 4)}', x, y, h, zoff=-.15)
for cx_, cy_, cr in COLS:                                         # đá vụn + cỏ ở chân vách
    if cy_ < 5.0 or abs(cx_ - 4.3) < 1.2: continue
    for _ in range(int(rng.integers(1, 4))):
        put(rng.choice(['Pebble_Round_2', 'Pebble_Square_3', 'Rock_Medium_1', 'Rock_Medium_3']), cx_ + rng.uniform(-.8, .8), cy_ - cr - rng.uniform(.1, 1.4), rng.uniform(.25, .7), zoff=-.12)
    for _ in range(3):
        put(rng.choice(['Grass_Wispy_Tall', 'Grass_Common_Tall', 'Fern_1']), cx_ + rng.uniform(-.9, .9), cy_ - cr - rng.uniform(.2, 1.8), rng.uniform(.5, .9))
OUTC = []
for cx, cy, r, a in BUMPS:
    if a < .8: continue
    x, y = cx + rng.uniform(-.6, .6), cy + rng.uniform(-.6, .6); z, pm, d = Hat(x, y)
    if pm > .2 or d < 2: continue
    h = rng.uniform(1.6, 3.0); put(f'Rock_Medium_{rng.integers(1, 4)}', x, y, h, zoff=-.45 * h); OUTC.append((x, y, h * .75))
# cỏ, hoa, bụi, dương xỉ: rải dày ngoài đường và suối, dày hơn gần máy ảnh
grass = ['Grass_Common_Short', 'Grass_Common_Tall', 'Grass_Wispy_Tall']
for _ in range(1150):
    x, y = rng.uniform(-19.5, 19.5), rng.uniform(-19.5, 5.0)
    z, pm, d = Hat(x, y)
    if pm > .3 or d < 1.1: continue
    r = rng.random()
    if r < .78: put(grass[int(rng.integers(3))], x, y, rng.uniform(.45, .9))
    elif r < .88: put(f'Flower_{rng.choice([3, 4])}_Group', x, y, rng.uniform(.35, .6))
    elif r < .95: put(rng.choice(['Bush_Common', 'Bush_Common_Flowers']), x, y, rng.uniform(.8, 1.4))
    else: put('Fern_1', x, y, rng.uniform(.6, 1.0))
for _ in range(60):                                              # sỏi ven đường
    t = rng.integers(len(PATH) - 1); a, b_ = np.array(PATH[t]), np.array(PATH[t + 1]); p = a + (b_ - a) * rng.random() + rng.normal(0, .8, 2)
    put(rng.choice(['Pebble_Round_2', 'Pebble_Square_3']), float(p[0]), float(p[1]), rng.uniform(.12, .25), zoff=-.03)

# ---------- ánh sáng, trời, máy ảnh ----------
w = bpy.data.worlds.new('W_ST'); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links
bg = next(x for x in N if x.type == 'BACKGROUND'); bg.inputs['Strength'].default_value = 1.35
tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0])
rp = N.new('ShaderNodeValToRGB'); L.new(sp.outputs['Z'], rp.inputs[0])
rp.color_ramp.elements[0].position = .5; rp.color_ramp.elements[0].color = hexc('sz_sky_low')
rp.color_ramp.elements[1].position = .75; rp.color_ramp.elements[1].color = hexc('sz_sky_top'); L.new(rp.outputs[0], bg.inputs['Color'])
sd = bpy.data.lights.new('SUN_ST', 'SUN'); sd.energy = 3.3; sd.color = hexc('sz_sun')[:3]; sd.angle = math.radians(9)
sun = bpy.data.objects.new('SUN_ST', sd); sc.collection.objects.link(sun); sun.rotation_euler = (math.radians(50), 0, math.radians(-35))
sc.view_settings.view_transform = 'Standard'
try: sc.view_settings.look = 'None'
except Exception: pass
cd = bpy.data.cameras.new('CAM_ST'); cd.lens = 24; cam = bpy.data.objects.new('CAM_ST', cd); sc.collection.objects.link(cam); sc.camera = cam
sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1280, 640; sc.render.resolution_percentage = 75
for tag, loc, tgt in (('front', (-1.5, -12.5, 2.4), (2.5, 4, 3.6)), ('high', (-19, -24, 17), (1, 2, 1))):
    loc = (loc[0], loc[1], max(loc[2], max(Hat(loc[0] + dx, loc[1] + dy)[0] for dx in (-2, 0, 2) for dy in (0, 2, 4)) + 1.6))
    cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(OUT, f'st_{tag}.png')
    with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)
# ---------- lớp phủ xây dựng (lưới ẩn ô 1 m): xanh xây được, vàng phải san nền, đỏ bị chặn ----------
C = int(S); cs = S / C; cls = np.zeros((C, C), int)
for j in range(C):
    for i in range(C):
        blk = (slice(j * (n - 1) // C, (j + 1) * (n - 1) // C + 1), slice(i * (n - 1) // C, (i + 1) * (n - 1) // C + 1))
        dh = H[blk].max() - H[blk].min(); c_ = 0 if dh < .2 else (1 if dh < .65 else 2)
        if ds[blk].min() < 1.0 or pool[blk].min() < 1.8: c_ = 2
        cx_, cy_ = -S / 2 + (i + .5) * cs, -S / 2 + (j + .5) * cs
        if any(np.hypot(cx_ - ox, cy_ - oy) < orr for ox, oy, orr in OUTC): c_ = 2
        if any(np.hypot(cx_ - sx, cy_ - sy) < sr * .8 for sx, sy, sr in SINKS): c_ = max(c_, 1)
        for ox, oy, nm_o, hh in OBST:
            if nm_o.startswith(('Pine', 'CommonTree')): rr, v_ = .9, 1
            elif nm_o.startswith('Rock_Medium'): rr, v_ = hh * .45 + .3, 2
            elif nm_o.startswith('Bush'): rr, v_ = .6, 1
            else: continue
            if abs(cx_ - ox) < rr + .5 and abs(cy_ - oy) < rr + .5 and np.hypot(cx_ - ox, cy_ - oy) < rr + .35: c_ = max(c_, v_)
        cls[j, i] = c_
cols = [hexc('sz_ok'), hexc('sz_warn'), hexc('sz_block')]
ba = me.color_attributes.new('build', 'FLOAT_COLOR', 'POINT')
CI = np.minimum(((X + S / 2) / cs).astype(int), C - 1).ravel(); CJ = np.minimum(((Y + S / 2) / cs).astype(int), C - 1).ravel()
for k, c in enumerate(ba.data): c.color = cols[cls[CJ[k], CI[k]]]
om = bpy.data.materials.new('MAT_ST_Build'); om.use_nodes = True; N, L = nodes(om); b = bsdf(om); b.inputs['Roughness'].default_value = 1
at = N.new('ShaderNodeAttribute'); at.attribute_name = 'build'; tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0])
def line(sock):
    m1 = N.new('ShaderNodeMath'); m1.operation = 'FRACT'; mm = N.new('ShaderNodeMath'); mm.operation = 'DIVIDE'; L.new(sock, mm.inputs[0]); mm.inputs[1].default_value = cs
    L.new(mm.outputs[0], m1.inputs[0]); lt = N.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'; L.new(m1.outputs[0], lt.inputs[0]); lt.inputs[1].default_value = .06; return lt.outputs[0]
mx = N.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'; L.new(line(sp.outputs['X']), mx.inputs[0]); L.new(line(sp.outputs['Y']), mx.inputs[1])
gg = N.new('ShaderNodeNewGeometry'); gz = N.new('ShaderNodeSeparateXYZ'); L.new(gg.outputs['Normal'], gz.inputs[0])
up = N.new('ShaderNodeMath'); up.operation = 'GREATER_THAN'; L.new(gz.outputs['Z'], up.inputs[0]); up.inputs[1].default_value = .55
ln = N.new('ShaderNodeMath'); ln.operation = 'MULTIPLY'; L.new(mx.outputs[0], ln.inputs[0]); L.new(up.outputs[0], ln.inputs[1])
L.new(mixc(N, L, ln.outputs[0], at.outputs['Color'], (.12, .14, .12, 1)), b.inputs['Base Color'])
ground.data.materials[0] = om; SC.hide_render = True
cam.location = (-15, -30, 30); cam.rotation_euler = (Vector((1.5, 1, 1)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = os.path.join(OUT, 'st_build.png')
with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)
ground.data.materials[0] = gm; SC.hide_render = False
import json
json.dump({'amp': AMP, 'cells': {k: int((cls == k).sum()) for k in range(3)}, 'green_after_obst': float((cls == 0).sum() / cls.size)}, open(os.path.join(OUT, 'st_stats.json'), 'w'))
print('ST scatter', len(SC.objects), 'cliff', len(cliff.objects))
