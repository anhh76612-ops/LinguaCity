# BẢN TỰ CHỌN: "diorama bậc thềm" — giữ bố cục index (sông, biển, núi), địa hình chia tầng phẳng + vách đứng gọn,
# thành bên lộ lớp đất như miếng bánh, màu pastel, cây tròn/thông theo cụm, nước phẳng xanh ngọc. Scene "LinguaSimple".
import bpy, bmesh, math, os
import numpy as np
from mathutils import Vector
import lib
from lib import hexc, OUT, load_layout, ROOT

D = load_layout()
nx, nz, st, x0, z0 = D['nx'], D['nz'], D['step'], D['x0'], D['z0']
H = np.array(D['h'], dtype=np.float64).reshape(nz, nx)
W = np.array(D['w'], dtype=np.int8).reshape(nz, nx)
SEA = D['seaLevel']
GX, GZ = np.meshgrid(x0 + np.arange(nx) * st, z0 + np.arange(nz) * st)
rng = np.random.default_rng(21)
def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def blur(a, n=1):
    for _ in range(n): a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 5
    return a
def terrace(h, step, riser):
    t = h / step; k = np.floor(t); f = t - k
    return (k + sstep(1 - riser, 1.0, f)) * step

# ---------- nặn: núi cao hơn, rồi chia tầng (đồi bậc thấp, núi bậc cao) ----------
wet = W > 0
dist = np.where(wet, 0, 99).astype(np.int16)
for _ in range(10):
    sh = np.full_like(dist, 99)
    sh[1:, :] = np.minimum(sh[1:, :], dist[:-1, :]); sh[:-1, :] = np.minimum(sh[:-1, :], dist[1:, :])
    sh[:, 1:] = np.minimum(sh[:, 1:], dist[:, :-1]); sh[:, :-1] = np.minimum(sh[:, :-1], dist[:, 1:])
    dist = np.minimum(dist, sh + 1)
protect = sstep(1.5, 4.0, dist * st)                 # giữ nguyên lòng sông, bờ
H2 = blur(H, 2)
H2 = H2 + sstep(3, 9, H2) * (H2 - 3) * .75           # núi cao thêm ~75%
lo = terrace(H2 - SEA, 1.5, .1) + SEA                 # đồi: bậc 1,5 m
hi = terrace(H2 - SEA, 3.2, .1) + SEA                 # núi: bậc 3,2 m
q = np.where(H2 < 7, lo, hi)
q = blur(q, 1) * .35 + q * .65                       # bo nhẹ mép bậc
Hn = np.where(H2 > SEA + .25, H * (1 - protect) + q * protect, H)
lib.H_OVERRIDE = Hn.astype(np.float32)
lib.SCENE = 'LinguaSimple'
p1 = os.path.join(ROOT, 'm1_block.py')
exec(compile(open(p1, encoding='utf-8').read(), p1, 'exec'), {'__name__': '__main__', '__file__': p1})
lib.H_OVERRIDE = None
sc = bpy.data.scenes['LinguaSimple']
def ob(prefix): return next(o for o in sc.objects if o.name.split('.')[0] == prefix)

# ---------- vật liệu địa hình: mặt bằng cỏ/cát, vách đá cát kẻ sọc tầng, dưới mực nước là đất ----------
ter = ob('SM_Terrain_Index'); me = ter.data
me.set_sharp_from_angle(angle=math.radians(40))
m = bpy.data.materials.new('MAT_DS_Terrain'); m.use_nodes = True
N, L = m.node_tree.nodes, m.node_tree.links
bs = next(n for n in N if n.type == 'BSDF_PRINCIPLED'); bs.inputs['Roughness'].default_value = .9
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
def op(o, a, b=None):
    n = N.new('ShaderNodeMath'); n.operation = o
    for i, v in enumerate((a, b)):
        if v is None: continue
        if isinstance(v, (int, float)): n.inputs[i].default_value = v
        else: L.new(v, n.inputs[i])
    return n.outputs[0]
geo = N.new('ShaderNodeNewGeometry')
sn = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sn.inputs[0])
sp = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'], sp.inputs[0]); z = sp.outputs['Z']
nn = N.new('ShaderNodeTexNoise'); nn.inputs['Scale'].default_value = .05; nn.inputs['Detail'].default_value = 2
L.new(geo.outputs['Position'], nn.inputs['Vector'])
grass = mix(mr(nn.outputs['Fac'], .4, .62), hexc('ds_grass_lo'), hexc('ds_grass_hi'))
grass = mix(mr(z, 9, 20), grass, hexc('ds_grass_top'))
sa = N.new('ShaderNodeAttribute'); sa.attribute_name = 'sand'
top = mix(mr(sa.outputs['Fac'], .3, .7), grass, hexc('ds_sand'))
stripe = op('GREATER_THAN', op('FRACT', op('DIVIDE', z, 1.6)), .5)
cliff = mix(stripe, hexc('ds_cliff_a'), hexc('ds_cliff_b'))
cliff = mix(mr(z, SEA + .2, SEA - .6), cliff, hexc('ds_soil'))
cliff = mix(mr(z, -4, -9), cliff, hexc('ds_soil_dk'))
col_ = mix(mr(sn.outputs['Z'], .55, .72), cliff, top)
ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = 2.5; ao.samples = 8
aom = mr(ao.outputs['AO'], 0, 1, .68, 1.0)
cc = N.new('ShaderNodeCombineColor'); [L.new(aom, cc.inputs[k]) for k in range(3)]
mul = N.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1
L.new(col_, mul.inputs[6]); L.new(cc.outputs[0], mul.inputs[7]); L.new(mul.outputs[2], bs.inputs['Base Color'])
me.materials.clear(); me.materials.append(m)

# ---------- nước: phẳng, xanh ngọc, nhạt ở rìa; biển cắt gọn theo khối diorama ----------
def water_mat(name):
    w = bpy.data.materials.new(name); w.use_nodes = True
    Nw, Lw = w.node_tree.nodes, w.node_tree.links
    b = next(n for n in Nw if n.type == 'BSDF_PRINCIPLED'); b.inputs['Roughness'].default_value = .12
    lw = Nw.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .3
    r = Nw.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = hexc('ds_water'); r.color_ramp.elements[1].color = hexc('ds_water_sh')
    Lw.new(lw.outputs['Facing'], r.inputs[0]); Lw.new(r.outputs[0], b.inputs['Base Color'])
    return w
X1, Z1 = x0 + (nx - 1) * st, z0 + (nz - 1) * st
sea = ob('SM_Water_Sea')
bm = bmesh.new()
c = [(x0, -z0), (X1, -z0), (X1, -Z1), (x0, -Z1)]
top_v = [bm.verts.new((a, b_, SEA - .02)) for a, b_ in c]; bot_v = [bm.verts.new((a, b_, -10.0)) for a, b_ in c]
bm.faces.new(top_v)
for i in range(4):
    bm.faces.new([top_v[i], bot_v[i], bot_v[(i + 1) % 4], top_v[(i + 1) % 4]])
bm.to_mesh(sea.data); bm.free()
for on in ('SM_Water_River', 'SM_Water_Sea'):
    o = ob(on); o.data.materials.clear(); o.data.materials.append(water_mat('MAT_DS_' + on[9:]))
next(n for n in sea.data.materials[0].node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Alpha'].default_value = .88

# ---------- cây: tròn (lá rộng) + thông, theo cụm ----------
KIT = bpy.data.collections.new('DS_Kit'); sc.collection.children.link(KIT)
VEG = bpy.data.collections.new('DS_Trees'); sc.collection.children.link(VEG)
def mat(name, key):
    mm = bpy.data.materials.get(name) or lib.mat_simple(name, key, .8); return mm
def tree_round(name, leaf):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=.14, radius2=.1, depth=1.2, matrix=__import__('mathutils').Matrix.Translation((0, 0, .6)))
    t = len(bm.faces)
    r = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.0)
    for v in r['verts']: v.co = Vector((v.co.x, v.co.y, v.co.z * 1.1 + 1.85))
    me_ = bpy.data.meshes.new(name); bm.to_mesh(me_); bm.free()
    me_.materials.append(mat('MAT_DS_Trunk', 'ds_trunk')); me_.materials.append(mat('MAT_DS_' + leaf, leaf))
    for i, p in enumerate(me_.polygons): p.material_index = 0 if i < t else 1; p.use_smooth = i >= t
    return me_
def tree_pine(name):
    bm = bmesh.new(); M = __import__('mathutils').Matrix
    bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=.12, radius2=.1, depth=.6, matrix=M.Translation((0, 0, .3)))
    t = len(bm.faces)
    for zc, rr, hh in ((1.2, 1.0, 1.8), (2.1, .72, 1.5)):
        bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=rr, radius2=0, depth=hh, matrix=M.Translation((0, 0, zc)))
    me_ = bpy.data.meshes.new(name); bm.to_mesh(me_); bm.free()
    me_.materials.append(mat('MAT_DS_Trunk', 'ds_trunk')); me_.materials.append(mat('MAT_DS_Pine', 'ds_pine'))
    for i, p in enumerate(me_.polygons): p.material_index = 0 if i < t else 1
    return me_
kits = [tree_round('SM_DS_TreeA', 'ds_leaf_a'), tree_round('SM_DS_TreeB', 'ds_leaf_b'), tree_round('SM_DS_TreeC', 'ds_leaf_c'), tree_pine('SM_DS_Pine')]
for k in kits:
    o = bpy.data.objects.new(k.name, k); KIT.objects.link(o)
gy, gx = np.gradient(Hn, st); SL = np.hypot(gx, gy)
def vnoise(scale, seed):
    r = np.random.default_rng(seed); u, v = (GX - GX.min()) / scale, (GZ - GZ.min()) / scale
    lat = r.random((int(v.max()) + 3, int(u.max()) + 3)); i0, j0 = np.floor(u).astype(int), np.floor(v).astype(int)
    fu, fv = u - i0, v - j0; fu, fv = fu * fu * (3 - 2 * fu), fv * fv * (3 - 2 * fv)
    a = lat[j0, i0] * (1 - fu) + lat[j0, i0 + 1] * fu; b = lat[j0 + 1, i0] * (1 - fu) + lat[j0 + 1, i0 + 1] * fu
    return a * (1 - fv) + b * (1 - fv) * 0 + b * fv
grove = sstep(.5, .7, vnoise(14, 5))
ok = (W == 0) & (Hn > SEA + .7) & (SL < .25) & (dist * st > 2.5)
k = int(round(2.6 / st)); n_ = 0
for j in range(0, nz - k, k):
    for i in range(0, nx - k, k):
        jj, ii = j + int(rng.integers(k)), i + int(rng.integers(k))
        if not ok[jj, ii] or rng.random() > .75 * grove[jj, ii]: continue
        hi_ = Hn[jj, ii] > 8
        src = kits[3] if (hi_ or rng.random() < .25) else kits[int(rng.integers(3))]
        o = bpy.data.objects.new('DS_Tree', src); VEG.objects.link(o)
        s = rng.uniform(.75, 1.25)
        o.location = (float(GX[jj, ii]), float(-GZ[jj, ii]), float(Hn[jj, ii]) - .05)
        o.rotation_euler = (0, 0, rng.uniform(0, 6.28)); o.scale = (s, s, s * rng.uniform(.9, 1.15)); n_ += 1
sc.view_layers[0].layer_collection.children[KIT.name].exclude = True

# ---------- ánh sáng, trời, máy ảnh ----------
for o in sc.objects:
    if o.type == 'LIGHT':
        o.data.energy = 4.6; o.data.color = hexc('ds_sun')[:3]; o.data.angle = math.radians(4)
        o.rotation_euler = (math.radians(52), 0, math.radians(30))
wn = sc.world.node_tree.nodes
rp = next(n for n in wn if n.type == 'VALTORGB')
rp.color_ramp.elements[0].color = hexc('ds_sky_low'); rp.color_ramp.elements[1].color = hexc('ds_sky_top')
next(n for n in wn if n.type == 'BACKGROUND').inputs['Strength'].default_value = .7
sc.view_settings.view_transform = 'Standard'
try: sc.view_settings.look = 'None'
except Exception: pass
cd = bpy.data.cameras.new('CAM_DS'); cd.clip_end = 2000
cam = bpy.data.objects.new('CAM_DS', cd); sc.collection.objects.link(cam); sc.camera = cam
sc.render.engine = 'CYCLES'; sc.cycles.samples = 32; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1280, 800; sc.render.resolution_percentage = 70
win = lib.WIN()
for tag, loc, tgt, lens in (('diorama', (78, -92, 70), (-8, 6, 0), 32), ('close', (22, -40, 26), (-18, 4, 4), 30)):
    cd.lens = lens; cam.location = loc
    cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(OUT, f'ds_{tag}.png')
    with lib.ovr(win, scene=sc):
        bpy.ops.render.render(write_still=True, scene=sc.name)
lib.SCENE = 'LinguaIndex'
print('DS trees', n_, 'h', round(float(Hn.min()), 2), round(float(Hn.max()), 2))
