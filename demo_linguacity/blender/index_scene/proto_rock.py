# THỬ NGHIỆM: một cụm đá "khối xếp tầng + rêu" theo ảnh mẫu 2 (Meshy). Scene riêng "RockProto".
# Hình: cụm 20+ khối lăng trụ vát cạnh, ăn vào nhau, lớp nghiêng. Màu: shader giả vẽ tay
# (rìa sáng, vết nứt, khe tối, mặt trên sáng, rêu trong khe hướng lên).
import bpy, bmesh, math, os
import numpy as np
from mathutils import Vector, Matrix, Euler
import lib
from lib import hexc, OUT

SC = 'RockProto'
old = bpy.data.scenes.get(SC)
if old:
    for o in list(old.collection.all_objects): bpy.data.objects.remove(o)
    bpy.data.scenes.remove(old)
sc = bpy.data.scenes.new(SC)
rng = np.random.default_rng(7)

# ---------------- khối lăng trụ vát cạnh ----------------
def block_mesh(name, sx, sy, sz, taper=.85, chamfer=.3, chops=8, jit=.08):
    pts = []
    for cx in (-1, 1):
        for cy in (-1, 1):
            for cz in (-1, 1):
                t = taper if cz > 0 else 1.0
                for ax in range(3):                       # 3 điểm / góc → góc bị vát
                    p = np.array([cx * t, cy * t, cz], float)
                    p[ax] -= np.sign(p[ax]) * chamfer * rng.uniform(.6, 1.6)
                    pts.append(p)
    pts = np.array(pts) * np.array([sx, sy, sz]) / 2
    pts += rng.normal(0, jit, pts.shape) * np.array([sx, sy, sz]) / 2
    for _ in range(chops):                                # cắt chéo ngẫu nhiên → mặt vỡ to
        n = rng.normal(size=3); n /= np.linalg.norm(n)
        d = np.max(pts @ n) * rng.uniform(.8, .95)
        over = pts @ n - d
        pts = pts - np.clip(over, 0, None)[:, None] * n[None]
    bm = bmesh.new()
    for p in pts: bm.verts.new(p.tolist())
    bmesh.ops.convex_hull(bm, input=bm.verts)
    bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(3), verts=bm.verts, edges=bm.edges)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    return me

MAT = None
col = sc.collection
def add_block(sx, sy, sz, loc, rot=(0, 0, 0), **kw):
    me = block_mesh('SM_RkBlock', sx, sy, sz, **kw); me.materials.append(MAT)
    ob = bpy.data.objects.new('RK_Block', me); col.objects.link(ob)
    ob.location = loc; ob.rotation_euler = [math.radians(a) for a in rot]
    bv = ob.modifiers.new('Bevel', 'BEVEL'); bv.width = min(sx, sy, sz) * .1; bv.segments = 3
    bv.limit_method = 'ANGLE'; bv.angle_limit = math.radians(30); bv.harden_normals = True
    wn = ob.modifiers.new('WN', 'WEIGHTED_NORMAL'); wn.keep_sharp = True
    return ob

# ---------------- vật liệu giả vẽ tay ----------------
def rock_material():
    m = bpy.data.materials.get('MAT_RockPaint')
    if m: bpy.data.materials.remove(m)
    m = bpy.data.materials.new('MAT_RockPaint'); m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    bs = next(n for n in N if n.type == 'BSDF_PRINCIPLED'); bs.inputs['Roughness'].default_value = .82
    def node(t, **p):
        n = N.new(t)
        for k, v in p.items(): setattr(n, k, v)
        return n
    def mr(src, a, b, c=0., d=1.):
        n = node('ShaderNodeMapRange'); L.new(src, n.inputs[0])
        n.inputs[1].default_value, n.inputs[2].default_value = a, b
        n.inputs[3].default_value, n.inputs[4].default_value = c, d
        return n.outputs[0]
    def mix(fac, a, b, blend='MIX'):
        x = node('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = blend
        for s_, v in ((6, a), (7, b)):
            if isinstance(v, tuple): x.inputs[s_].default_value = v
            else: L.new(v, x.inputs[s_])
        if isinstance(fac, (int, float)): x.inputs[0].default_value = fac
        else: L.new(fac, x.inputs[0])
        return x.outputs[2]
    def math_(op, a, b=None):
        n = node('ShaderNodeMath'); n.operation = op; n.use_clamp = True
        (L.new(a, n.inputs[0]) if not isinstance(a, (int, float)) else setattr(n.inputs[0], 'default_value', a))
        if b is not None:
            (L.new(b, n.inputs[1]) if not isinstance(b, (int, float)) else setattr(n.inputs[1], 'default_value', b))
        return n.outputs[0]
    tc = node('ShaderNodeTexCoord'); geo = node('ShaderNodeNewGeometry')
    sep = node('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sep.inputs[0]); nz = sep.outputs['Z']
    # nhiễu nền (vết loang màu vẽ tay)
    nz1 = node('ShaderNodeTexNoise'); nz1.inputs['Scale'].default_value = 1.3; nz1.inputs['Detail'].default_value = 3
    L.new(tc.outputs['Object'], nz1.inputs['Vector'])
    base = mix(mr(nz1.outputs['Fac'], .35, .65), hexc('rk_base'), hexc('rk_top'))
    base = mix(mr(nz1.outputs['Fac'], .5, .75, 0, .25), base, hexc('rk_cool'))
    # mặt trên sáng hơn
    top = mr(nz, .45, .85)
    col_ = mix(top, base, hexc('rk_top'))
    # khe tối (AO) ngả xám lạnh
    ao = node('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .8; ao.samples = 12
    col_ = mix(mr(ao.outputs['AO'], .5, 1.0, 1.0, 0.), col_, hexc('rk_cool'))
    # rìa sáng: chênh lệch pháp tuyến vát cạnh (Bevel) với pháp tuyến thật, chỉ ở cạnh lồi (AO cao)
    bvn = node('ShaderNodeBevel'); bvn.inputs['Radius'].default_value = .09; bvn.samples = 8
    dp = node('ShaderNodeVectorMath'); dp.operation = 'DOT_PRODUCT'
    L.new(bvn.outputs['Normal'], dp.inputs[0]); L.new(geo.outputs['Normal'], dp.inputs[1])
    edge = mr(dp.outputs['Value'], .985, .9)
    edge = math_('MULTIPLY', edge, mr(ao.outputs['AO'], .7, .95))
    col_ = mix(math_('MULTIPLY', edge, .85), col_, hexc('rk_edge'))
    # vết nứt mảnh: cạnh Voronoi bị bẻ cong, chỉ hiện từng đoạn
    wn_ = node('ShaderNodeTexNoise'); wn_.inputs['Scale'].default_value = 2.0
    L.new(tc.outputs['Object'], wn_.inputs['Vector'])
    warp = node('ShaderNodeVectorMath'); warp.operation = 'MULTIPLY_ADD'
    L.new(wn_.outputs['Color'], warp.inputs[0]); warp.inputs[1].default_value = (.35, .35, .35); L.new(tc.outputs['Object'], warp.inputs[2])
    vor = node('ShaderNodeTexVoronoi'); vor.feature = 'DISTANCE_TO_EDGE'; vor.inputs['Scale'].default_value = .55
    L.new(warp.outputs[0], vor.inputs['Vector'])
    crack = mr(vor.outputs['Distance'], .014, .004)
    gate = node('ShaderNodeTexNoise'); gate.inputs['Scale'].default_value = .9; L.new(tc.outputs['Object'], gate.inputs['Vector'])
    crack = math_('MULTIPLY', crack, mr(gate.outputs['Fac'], .5, .6))
    col_ = mix(math_('MULTIPLY', crack, .75), col_, hexc('rk_crack'))
    # rêu: mặt hướng lên + gần khe (AO thấp) + nhiễu mảng
    mz = node('ShaderNodeTexNoise'); mz.inputs['Scale'].default_value = 2.4; mz.inputs['Detail'].default_value = 4
    L.new(tc.outputs['Object'], mz.inputs['Vector'])
    up = mr(nz, .35, .75)
    crev = mr(ao.outputs['AO'], .85, .45)
    moss = math_('MULTIPLY', up, math_('ADD', crev, mr(mz.outputs['Fac'], .55, .75, 0, .6)))
    moss = mr(moss, .38, .52)
    moss = math_('MULTIPLY', moss, mr(mz.outputs['Fac'], .38, .5))     # rêu thành mảng, không viền đều
    mcol = mix(mr(mz.outputs['Fac'], .35, .7), hexc('moss_dk'), hexc('moss'))
    col_ = mix(moss, col_, mcol)
    L.new(col_, bs.inputs['Base Color'])
    return m

MAT = rock_material()

# ---------------- bố cục theo ảnh 2: lớp nghiêng lên phải-sau, khối lớn giữa, hàng chân trước ----------------
TILT = 24
# lõi (lấp kín, không lộ)
add_block(7.0, 3.2, 2.6, (0, .6, 1.1), (0, -6, 0), chops=1)
# khối lớn mặt trước giữa
add_block(2.9, 2.2, 2.6, (.4, -.9, 1.3), (0, -4, 4))
add_block(2.0, 2.0, 2.2, (-1.9, -.7, 1.1), (0, 8, -6))
add_block(1.8, 2.0, 3.2, (2.6, -.4, 1.6), (0, -3, 8), taper=.92)            # trụ cao phải
# hàng chân trước
for i, x in enumerate((-3.4, -1.6, .2, 1.9, 3.5)):
    add_block(rng.uniform(1.3, 1.8), rng.uniform(1.2, 1.6), rng.uniform(.8, 1.3), (x, -2.0 + rng.uniform(-.2, .2), .45),
              (rng.uniform(-6, 6), rng.uniform(-6, 6), rng.uniform(-15, 15)))
add_block(1.0, .9, .6, (4.4, -2.3, .25), (0, 0, 20))
add_block(.9, .8, .7, (-4.4, -1.6, .3), (0, 0, -10))
# phiến nghiêng phía trên (lớp đá) leo lên về phải-sau
for k, (x, y, z, l) in enumerate(((-2.6, .2, 2.4, 2.4), (-.9, .5, 3.0, 2.8), (.9, .8, 3.7, 2.6), (2.2, 1.0, 4.3, 2.0))):
    add_block(l * 1.3, 2.0, 1.0, (x, y - .3, z), (rng.uniform(-4, 4), -TILT + rng.uniform(-5, 5), rng.uniform(-8, 8)), taper=.95, chops=2)
    add_block(l * 1.05, 1.6, .9, (x - .3, y - 1.1, z - .6), (rng.uniform(-4, 4), -TILT + rng.uniform(-5, 5), rng.uniform(-8, 8)), taper=.95, chops=2)
# khối đỉnh lớn
add_block(2.6, 2.2, 1.8, (1.4, .9, 4.6), (0, -14, -6), taper=.8)
# khối sau lấp silhouette
add_block(2.4, 2.0, 2.8, (-1.5, 1.6, 2.2), (0, -10, 10))
add_block(2.0, 2.0, 2.4, (3.4, 1.4, 2.6), (0, 6, -8))

# ---------------- gộp thành một khối liền: voxel remesh → gom mặt phẳng → vát cạnh ----------------
V, F = [], []
blocks = [o for o in col.objects if o.type == 'MESH']
for o in blocks:                                          # ma trận tự tính (scene này chưa được depsgraph đánh giá)
    mw = Matrix.LocRotScale(o.location, o.rotation_euler, o.scale); em = o.data
    base = len(V); V += [tuple(mw @ v.co) for v in em.vertices]
    F += [[base + i for i in p_.vertices] for p_ in em.polygons]
for o in blocks: bpy.data.objects.remove(o)
cm = bpy.data.meshes.new('SM_RockCluster'); cm.from_pydata(V, [], F); cm.validate()
cl = bpy.data.objects.new('RK_Cluster', cm); col.objects.link(cl); cm.materials.append(MAT)
rm = cl.modifiers.new('Fuse', 'REMESH'); rm.mode = 'VOXEL'; rm.voxel_size = .07; rm.adaptivity = 0
smo = cl.modifiers.new('Soften', 'SMOOTH'); smo.factor = .6; smo.iterations = 4   # xoá răng cưa voxel
dc = cl.modifiers.new('Planes', 'DECIMATE'); dc.decimate_type = 'DISSOLVE'; dc.angle_limit = math.radians(7); dc.delimit = {'NORMAL'}
tr = cl.modifiers.new('Tri', 'TRIANGULATE')
bv = cl.modifiers.new('Bevel', 'BEVEL'); bv.width = .06; bv.segments = 2; bv.limit_method = 'ANGLE'; bv.angle_limit = math.radians(28); bv.harden_normals = True
wn = cl.modifiers.new('WN', 'WEIGHTED_NORMAL'); wn.keep_sharp = True
for p_ in cm.polygons: p_.use_smooth = True

# ---------------- ánh sáng, nền, camera ----------------
w = bpy.data.worlds.new('WLD_RockProto'); sc.world = w; w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = hexc('proto_bg'); bg.inputs['Strength'].default_value = 1.0
sd = bpy.data.lights.new('ProtoSun', 'SUN'); sd.energy = 3.0; sd.angle = math.radians(6); sd.color = (1.0, .97, .9)
sun = bpy.data.objects.new('ProtoSun', sd); col.objects.link(sun); sun.rotation_euler = (math.radians(48), 0, math.radians(-62))   # nắng chéo phải → mặt trái/trước vào bóng
fd = bpy.data.lights.new('ProtoFill', 'AREA'); fd.energy = 260; fd.size = 12; fd.color = (.78, .86, 1.0)
fill = bpy.data.objects.new('ProtoFill', fd); col.objects.link(fill); fill.location = (-10, -9, 7)
fill.rotation_euler = (Vector((0, 0, 2)) - fill.location).to_track_quat('-Z', 'Y').to_euler()
cd = bpy.data.cameras.new('ProtoCam'); cd.lens = 50
cam = bpy.data.objects.new('ProtoCam', cd); col.objects.link(cam); cam.location = (-6.5, -15.5, 7.5)
cam.rotation_euler = (Vector((.4, 0, 2.1)) - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = cam
sc.view_settings.view_transform = 'Standard'
try: sc.view_settings.look = 'None'
except Exception: pass
sc.render.engine = 'CYCLES'; sc.cycles.samples = 64; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1100, 850; sc.render.resolution_percentage = 100
sc.render.filepath = os.path.join(OUT, 'proto_rock2.png')
with lib.ovr(lib.WIN(), scene=sc):
    bpy.ops.render.render(write_still=True, scene=sc.name)
tris = -1
print('proto blocks', len([o for o in col.objects if o.type == 'MESH']), 'tris', tris, sc.render.filepath)
