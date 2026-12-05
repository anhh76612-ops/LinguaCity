# MỐC 4 — HOÀN THIỆN: vật liệu mặt đất (cỏ loang/đất/cát/sỏi), thực vật theo cụm, nước + bọt, ánh sáng ấm + sương.
# Chạy sau m3 (tự gọi m3 → m2 → m1).
import os, math
import numpy as np
import bpy, bmesh
import lib
from lib import hexc, add_fog, ROOT

p3 = os.path.join(ROOT, 'm3_carve.py')
exec(compile(open(p3, encoding='utf-8').read(), p3, 'exec'), {'__name__': '__main__', '__file__': p3})

sc = bpy.data.scenes[lib.SCENE]
F = np.load(os.path.join(ROOT, 'data', 'm2_fields.npz'))
Hn, MOUNT, FRONT, HILL, DW, W, GX, GZ = (F[k] for k in ('h', 'mount', 'front', 'hill', 'dw', 'w', 'gx', 'gz'))
ST = float(GX[0, 1] - GX[0, 0]); X0, Z0 = float(GX[0, 0]), float(GZ[0, 0])
LAY = lib.load_layout()
WY = np.array(LAY['wy'], dtype=np.float32).reshape(Hn.shape)
rng = np.random.default_rng(77)

def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def fbm(scale, octaves=3, seed=0):
    r = np.random.default_rng(seed); n = np.zeros_like(GX); amp = 1.0; tot = 0
    for o in range(octaves):
        for _ in range(3):
            a, ph = r.uniform(0, 2 * math.pi, 2); f = (2 ** o) / scale * r.uniform(.8, 1.2)
            n += amp * np.sin((GX * math.cos(a) + GZ * math.sin(a)) * f * 2 * math.pi + ph); tot += amp
        amp *= .5
    return n / tot * 1.8

gy, gxx = np.gradient(Hn, ST); SLOPE = np.hypot(gxx, gy)
river = (W == 1) | (W == 2); sea = W == 3

def grow(mask, n):
    m = mask.copy()
    for _ in range(n):
        m = m | np.roll(m, 1, 0) | np.roll(m, -1, 0) | np.roll(m, 1, 1) | np.roll(m, -1, 1)
    return m

steep = SLOPE > 1.3
foot = grow(steep, 4) & ~steep

# ---------- các lớp mặt đất (trên lưới), rồi gán cho đỉnh terrain ----------
n1, n2 = fbm(18, 3, 1), fbm(7, 2, 2)
L_dirt = np.clip(sstep(.35, .75, n1) * sstep(.2, 1.0, SLOPE) * 1.2 + sstep(1.5, 0, np.abs(DW - 2.6)) * .55 * (n2 > -.2), 0, 1)
L_dirt *= (MOUNT < 3)
L_gravel = np.clip(foot * sstep(-.3, .4, n2) * .9 + (sstep(2.5, 0.8, DW) * (DW > .2)) * .5, 0, 1)
L_dry = sstep(-.1, .7, fbm(26, 3, 3))
L_flower = sstep(.45, .9, fbm(9, 2, 4)) * (SLOPE < .5) * (DW > 3)

ter = sc.objects['SM_Terrain_Index']; me = ter.data
co = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
ii = np.clip(np.round((co[:, 0] - X0) / ST).astype(int), 0, Hn.shape[1] - 1)
jj = np.clip(np.round((-co[:, 1] - Z0) / ST).astype(int), 0, Hn.shape[0] - 1)
for nm, arr in (('dirt', L_dirt), ('gravel', L_gravel), ('dry', L_dry)):
    a = me.attributes.get(nm) or me.attributes.new(nm, 'FLOAT', 'POINT')
    a.data.foreach_set('value', arr[jj, ii].astype(np.float32))

# ---------- vật liệu địa hình hoàn thiện ----------
m = bpy.data.materials.new('MAT_Terrain_Final'); m.use_nodes = True
N, L = m.node_tree.nodes, m.node_tree.links
bsdf = N['Principled BSDF']; bsdf.inputs['Roughness'].default_value = .92
def attr(n):
    a = N.new('ShaderNodeAttribute'); a.attribute_name = n; return a.outputs['Fac']
def mix(fac, a, b):
    x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'
    for s_, v in ((6, a), (7, b)):
        if isinstance(v, tuple): x.inputs[s_].default_value = v
        else: L.new(v, x.inputs[s_])
    if isinstance(fac, float): x.inputs[0].default_value = fac
    else: L.new(fac, x.inputs[0])
    return x.outputs[2]
def ramp(src, c0, c1, p0=0., p1=1.):
    r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = hexc(c0); r.color_ramp.elements[1].color = hexc(c1)
    r.color_ramp.elements[0].position = p0; r.color_ramp.elements[1].position = p1; L.new(src, r.inputs[0]); return r.outputs[0]
geo = N.new('ShaderNodeNewGeometry'); sep = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sep.inputs[0])
tc = N.new('ShaderNodeTexCoord')
def noise(scale, detail=3):
    t = N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = detail
    L.new(tc.outputs['Object'], t.inputs['Vector']); return t.outputs['Fac']
grass = ramp(noise(.09), 'grass_lo', 'grass_hi', .3, .7)
grass = mix(attr('dry'), grass, hexc('grass_dry'))
fine = N.new('ShaderNodeMapRange'); L.new(noise(2.2, 5), fine.inputs[0]); fine.inputs[1].default_value = .35; fine.inputs[2].default_value = .65
fine.inputs[3].default_value = .85; fine.inputs[4].default_value = 1.1
g2 = N.new('ShaderNodeMix'); g2.data_type = 'RGBA'; g2.blend_type = 'MULTIPLY'; g2.inputs[0].default_value = 1.0
L.new(grass, g2.inputs[6]); g2.inputs[7].default_value = (1, 1, 1, 1)
gv = N.new('ShaderNodeCombineColor'); [L.new(fine.outputs[0], gv.inputs[k]) for k in range(3)]; L.new(gv.outputs[0], g2.inputs[7])
ground = mix(attr('dirt'), g2.outputs[2], hexc('dirt'))
gravel = ramp(noise(6.0, 2), 'gravel', 'stone', .3, .7)
ground = mix(attr('gravel'), ground, gravel)
ground = mix(attr('sand'), ground, hexc('sand'))
rock = mix(N.new('ShaderNodeMapRange').outputs[0], ramp(noise(.18, 2), 'rock_lo', 'rock_hi', .1, .95), hexc('rock_hi'))
rk_mr = [n for n in N if n.bl_idname == 'ShaderNodeMapRange'][-1]
L.new(sep.outputs['Z'], rk_mr.inputs[0]); rk_mr.inputs[1].default_value = .55; rk_mr.inputs[2].default_value = .9
slope = N.new('ShaderNodeMapRange'); slope.inputs[1].default_value = .80; slope.inputs[2].default_value = .87
L.new(sep.outputs['Z'], slope.inputs[0])
slope_n = N.new('ShaderNodeMath'); slope_n.operation = 'ADD'; L.new(slope.outputs[0], slope_n.inputs[0])
nb = N.new('ShaderNodeMapRange'); L.new(noise(.5), nb.inputs[0]); nb.inputs[3].default_value = -.05; nb.inputs[4].default_value = .05
L.new(nb.outputs[0], slope_n.inputs[1]); slope_n.use_clamp = True
final = mix(slope_n.outputs[0], rock, ground)
ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = 4.0; ao.samples = 8   # khe tối như tô tay
aom = N.new('ShaderNodeMapRange'); L.new(ao.outputs['AO'], aom.inputs[0]); aom.inputs[3].default_value = .72; aom.inputs[4].default_value = 1.0
aoc = N.new('ShaderNodeMix'); aoc.data_type = 'RGBA'; aoc.blend_type = 'MULTIPLY'; aoc.inputs[0].default_value = 1.0
L.new(final, aoc.inputs[6]); cc = N.new('ShaderNodeCombineColor'); [L.new(aom.outputs[0], cc.inputs[k]) for k in range(3)]; L.new(cc.outputs[0], aoc.inputs[7])
L.new(aoc.outputs[2], bsdf.inputs['Base Color'])
me.materials.clear(); me.materials.append(m); add_fog(m)
bd = sc.objects.get('SM_Backdrop_Mountains')

# ---------- nước: trong, nông/sâu, phản chiếu nhẹ ----------
def water_mat(name):
    w = bpy.data.materials.new(name); w.use_nodes = True
    N_, L_ = w.node_tree.nodes, w.node_tree.links
    b = N_['Principled BSDF']; b.inputs['Roughness'].default_value = .06; b.inputs['IOR'].default_value = 1.33
    lw = N_.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .35
    r = N_.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = hexc('water_shallow'); r.color_ramp.elements[1].color = hexc('water_deep')
    L_.new(lw.outputs['Facing'], r.inputs[0]); L_.new(r.outputs[0], b.inputs['Base Color'])
    b.inputs['Alpha'].default_value = .97
    add_fog(w)
    return w
for on in ('SM_Water_River', 'SM_Water_Sea'):
    o = sc.objects[on]; o.data.materials.clear(); o.data.materials.append(water_mat('MAT_' + on[3:] + '_Final'))

# =====================================================================
# THỰC VẬT (mẫu thấp đa giác, dùng chung mesh)
# =====================================================================
for cn in ('KIT_Veg', 'Vegetation', 'Foam'):
    c = bpy.data.collections.get(cn)
    if c: bpy.data.collections.remove(c)
KV = bpy.data.collections.new('KIT_Veg'); sc.collection.children.link(KV)
VG = bpy.data.collections.new('Vegetation'); sc.collection.children.link(VG)
FM = bpy.data.collections.new('Foam'); sc.collection.children.link(FM)
vr = np.random.default_rng(9)

def mat_c(name, color, rough=.9):
    mm = bpy.data.materials.get(name) or lib.mat_simple(name, color, rough)
    if not mm.get('fog'): add_fog(mm); mm['fog'] = 1
    return mm

def to_obj(bm, name, mats):
    me_ = bpy.data.meshes.new(name); bm.to_mesh(me_); bm.free()
    for mm in mats: me_.materials.append(mm)
    ob = bpy.data.objects.new(name, me_); KV.objects.link(ob)
    return ob

def jitter(bm, amt, seed):
    r = np.random.default_rng(seed)
    for v in bm.verts: v.co += __import__('mathutils').Vector(r.uniform(-amt, amt, 3))

def pine(name, tiers, slim, seed):
    bm = bmesh.new(); r = np.random.default_rng(seed)
    # thân
    t = bmesh.ops.create_cone(bm, cap_ends=True, segments=5, radius1=.12, radius2=.08, depth=1.0)
    for v in t['verts']: v.co.z += .5
    for f in bm.faces: f.material_index = 0
    z = .55; rad = .95 * slim
    nf = len(bm.faces)
    for k in range(tiers):
        h = 1.25 - k * .12
        c = bmesh.ops.create_cone(bm, cap_ends=True, segments=int(r.integers(6, 8)), radius1=rad, radius2=rad * .12, depth=h)
        for v in c['verts']:
            v.co.z += z + h / 2; v.co.x += r.uniform(-.05, .05); v.co.y += r.uniform(-.05, .05)
        z += h * .52; rad *= .74
    for f in bm.faces: f.material_index = 0 if f.calc_center_median().z < .5 else 1
    return to_obj(bm, name, [mat_c('MAT_Trunk', 'trunk'), mat_c(f'MAT_Pine_{seed % 3}', ('pine_a', 'pine_b', 'pine_c')[seed % 3], .85)])

def blob_tree(name, seed, color, lobes=4, squash=.85, trunk_h=1.0):
    from mathutils import Vector
    bm = bmesh.new(); r = np.random.default_rng(seed)
    t = bmesh.ops.create_cone(bm, cap_ends=True, segments=5, radius1=.14, radius2=.09, depth=trunk_h + .4)
    for v in t['verts']: v.co.z += (trunk_h + .4) / 2
    nf = len(bm.faces)
    for k in range(lobes):
        s = r.uniform(.55, .85) if k else .95
        c = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=s)
        off = Vector((r.uniform(-.5, .5), r.uniform(-.5, .5), trunk_h + .55 + r.uniform(0, .5))) if k else Vector((0, 0, trunk_h + .7))
        for v in c['verts']:
            v.co.z *= squash; v.co += off + Vector(r.uniform(-.06, .06, 3))
    for f in list(bm.faces)[nf:]: f.material_index = 1
    for f in bm.faces: f.smooth = True
    return to_obj(bm, name, [mat_c('MAT_Trunk', 'trunk'), mat_c(f'MAT_Leaf_{color}', color, .8)])

def bush(name, seed, color):
    from mathutils import Vector
    bm = bmesh.new(); r = np.random.default_rng(seed)
    for k in range(3):
        c = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r.uniform(.35, .55))
        off = Vector((r.uniform(-.35, .35), r.uniform(-.35, .35), .25))
        for v in c['verts']: v.co.z *= .75; v.co += off
    for f in bm.faces: f.smooth = True
    return to_obj(bm, name, [mat_c(f'MAT_Bush_{color}', color, .85)])

def flowers(name, seed, color):
    from mathutils import Vector
    bm = bmesh.new(); r = np.random.default_rng(seed)
    c = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=.32)
    for v in c['verts']: v.co.z = v.co.z * .5 + .12
    nf = len(bm.faces)
    for k in range(7):
        c = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=.07)
        off = Vector((r.uniform(-.3, .3), r.uniform(-.3, .3), r.uniform(.25, .38)))
        for v in c['verts']: v.co += off
    for f in list(bm.faces)[nf:]: f.material_index = 1
    for f in bm.faces: f.smooth = True
    return to_obj(bm, name, [mat_c('MAT_Bush_bush_b', 'bush_b'), mat_c(f'MAT_Flower_{color}', color, .6)])

def reeds(name, seed):
    from mathutils import Vector
    bm = bmesh.new(); r = np.random.default_rng(seed)
    for k in range(9):
        c = bmesh.ops.create_cone(bm, cap_ends=False, segments=3, radius1=.04, radius2=0, depth=r.uniform(.6, 1.1))
        off = Vector((r.uniform(-.25, .25), r.uniform(-.25, .25), 0))
        for v in c['verts']: v.co.z += .4; v.co += off + Vector((v.co.z * r.uniform(-.15, .15), 0, 0))
    return to_obj(bm, name, [mat_c('MAT_Reed', 'grass_dry', .9)])

VEG = {
    'pine': [pine(f'KIT_Pine_{k}', t, s, k) for k, (t, s) in enumerate(((4, 1.0), (5, .85), (3, 1.15), (6, .75), (4, .9)))],
    'broad': [blob_tree(f'KIT_Broad_{k}', 30 + k, c) for k, c in enumerate(('leaf_a', 'leaf_b', 'leaf_a'))],
    'willow': [blob_tree(f'KIT_Willow_{k}', 40 + k, 'leaf_b', lobes=6, squash=1.15, trunk_h=.7) for k in range(2)],
    'bush': [bush(f'KIT_Bush_{k}', 50 + k, c) for k, c in enumerate(('bush_a', 'bush_b', 'bush_a'))],
    'flower': [flowers(f'KIT_Flower_{c}', 60 + k, c) for k, c in enumerate(('flower_w', 'flower_p', 'flower_y'))],
    'reed': [reeds(f'KIT_Reed_{k}', 70 + k) for k in range(2)],
}

def put(kind, j, i, s, sink=.05, coll=None):
    src = VEG[kind][int(vr.integers(len(VEG[kind])))]
    ob = bpy.data.objects.new(f'VG_{kind}', src.data); (coll or VG).objects.link(ob)
    ob.location = (float(GX[j, i] + vr.uniform(-.2, .2)), float(-GZ[j, i] + vr.uniform(-.2, .2)), float(Hn[j, i]) - sink * s)
    ob.rotation_euler = (vr.uniform(-.05, .05), vr.uniform(-.05, .05), vr.uniform(0, 6.28))
    ob.scale = (s, s, s * vr.uniform(.9, 1.15))

def scatter(mask, density, size):
    """Rải theo ô size m với xác suất density·mask (mask 0..1)."""
    k = max(1, int(round(size / ST))); out = []
    for j in range(0, Hn.shape[0] - k, k):
        for i in range(0, Hn.shape[1] - k, k):
            jj_, ii_ = j + int(vr.integers(k)), i + int(vr.integers(k))
            if vr.random() < density * mask[jj_, ii_]: out.append((jj_, ii_))
    return out

land = (W == 0) & (Hn > -1.0) & ~steep
groves = sstep(.25, .55, fbm(22, 3, 11))                        # vùng rừng theo cụm, chừa bãi trống
nearfoot = grow(steep, 8).astype(float)
VEG_K = 0.0                                                        # giảm cây để lộ địa hình
cnt = {}
def c_(k): cnt[k] = cnt.get(k, 0) + 1

# thông: dày ở chân vách, sườn núi, mép thềm
m_pine = land * (SLOPE < 1.0) * np.clip(groves + nearfoot * .3 + (MOUNT > 2) * .2, 0, 1) * (DW > 2.5) * (1 - sstep(16, 22, Hn))
for j, i in scatter(m_pine, .7 * VEG_K, 1.7):
    s = vr.uniform(.7, 1.4) * (1.2 if MOUNT[j, i] > 2 else 1); put('pine', j, i, s); c_('pine')
# lá rộng: đồi và đồng cỏ (cụm)
m_broad = land * (SLOPE < .6) * groves * (MOUNT < 1) * (DW > 3)
for j, i in scatter(m_broad, .5 * VEG_K, 2.6):
    put('broad', j, i, vr.uniform(.9, 1.5)); c_('broad')
# liễu ven sông
m_willow = land * sstep(5, 2.5, DW) * (DW > 1.6) * (SLOPE < .6) * (grow(river, 12)) * groves
for j, i in scatter(m_willow, .5 * VEG_K, 4.0):
    put('willow', j, i, vr.uniform(1.0, 1.5)); c_('willow')
# bụi: mép thềm, quanh đá, ven rừng
m_bush = land * np.clip(nearfoot * .8 + groves * .5 + HILL * .5, 0, 1) * (DW > 1.2)
for j, i in scatter(m_bush, .5 * VEG_K, 1.5):
    put('bush', j, i, vr.uniform(.6, 1.2), sink=.15); c_('bush')
# hoa theo khoảnh
for j, i in scatter(land * L_flower, .7 * VEG_K, 1.2):
    put('flower', j, i, vr.uniform(.8, 1.4), sink=.05); c_('flower')
# lau sậy sát nước
m_reed = (W == 0) * sstep(2.2, .5, DW) * (SLOPE < .8) * grow(river, 6)
for j, i in scatter(m_reed, .5, 1.4):
    put('reed', j, i, vr.uniform(.8, 1.3), sink=.1); c_('reed')
sc.view_layers[0].layer_collection.children['KIT_Veg'].exclude = True

# =====================================================================
# BỌT NƯỚC: đốm bọt đứt quãng theo bờ, dày ở ghềnh và chân thác
# =====================================================================
fm = lib.mat_simple('MAT_Foam', 'foam', .5); add_fog(fm)
bmf = bmesh.new()
c = bmesh.ops.create_icosphere(bmf, subdivisions=1, radius=1.0)
for v in c['verts']: v.co.z *= .12
foam_me = bpy.data.meshes.new('SM_FoamBlob'); bmf.to_mesh(foam_me); bmf.free(); foam_me.materials.append(fm)
for p in foam_me.polygons: p.use_smooth = True
def foam(j, i, s, y):
    o = bpy.data.objects.new('FX_Foam', foam_me); FM.objects.link(o)
    o.location = (float(GX[j, i] + vr.uniform(-.25, .25)), float(-GZ[j, i] + vr.uniform(-.25, .25)), float(y) + .02)
    o.rotation_euler = (0, 0, vr.uniform(0, 6.28)); o.scale = (s * vr.uniform(1, 2.2), s, s)
edge_r = river & grow(W == 0, 1)
n_f = 0
for j, i in zip(*np.nonzero(edge_r)):
    if vr.random() < .28: foam(j, i, vr.uniform(.12, .3), WY[j, i]); n_f += 1
for zc, n, sz in ((-8.25, 60, (.15, .4)), (-35.0, 70, (.2, .5)), (-6.9, 25, (.12, .3))):
    rows = np.nonzero(np.abs(GZ[:, 0] - zc) < 1.6)[0]
    cells = [(j, i) for j in rows for i in np.nonzero(river[j])[0]]
    for k in vr.choice(len(cells), size=min(n, len(cells)), replace=False):
        j, i = cells[int(k)]; foam(j, i, vr.uniform(*sz), WY[j, i]); n_f += 1
coast_w = sea & grow(W == 0, 1)
for j, i in zip(*np.nonzero(coast_w)):
    if vr.random() < .12: foam(j, i, vr.uniform(.2, .45), LAY['seaLevel']); n_f += 1

# =====================================================================
# ÁNH SÁNG: nắng ấm chiếu thấp (rọi mặt vách hướng sông), trời ấm, sương xa
# =====================================================================
for o in [o for o in sc.objects if o.type == 'LIGHT']:
    o.data.energy = 3.6; o.data.angle = math.radians(3)
    o.rotation_euler = (math.radians(58), 0, math.radians(35))   # nắng chéo từ trước-phải, rọi mặt vách hướng camera
w = sc.world; Nw = w.node_tree.nodes
Nw['Background'].inputs['Strength'].default_value = 1.0
sc.view_settings.view_transform = 'Standard'                  # màu nguyên bản kiểu tranh game (AgX làm xỉn)
try: sc.view_settings.look = 'None'
except Exception as e: print('look', e)
sc.view_settings.exposure = 0.0

tris = lambda o: sum(len(p.vertices) - 2 for p in o.data.polygons)
kv = {o.name: tris(o) for o in KV.objects}
print('M4 veg', cnt, 'foam', n_f, 'kit tris max', max(kv.values()), 'terrain tris', tris(ter))
