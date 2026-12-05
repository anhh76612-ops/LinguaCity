# outcrop_test: scene "OutcropTest" = nền phẳng (TO_Flat) + 1 khối đất đá nhô lên (TO_Outcrop), không phải cao nguyên.
# Chân khối là 1 vòng kín; mỗi hướng θ có độ dốc riêng: phía trước (-y) gần thẳng đứng, phía sau (+y) dốc thoải,
# hai bên chuyển dần. Lưới dạng vòng: các hàng mặt vách (chân -> mép đỉnh) rồi các hàng mặt đỉnh (mép -> tâm).
# Xuất out/<tag>_stats.json với edge_xy = vòng chân, đi NGƯỢC chiều kim đồng hồ (pháp tuyến phải = ra ngoài),
# bắt đầu và kết thúc ở giữa phía dốc thoải (chỗ không đặt vách) -> fit_walls dùng được như một đường chân mở.
import bpy, os, json, math
import numpy as np
from mathutils import Vector
import lib
from lib import hexc, OUT, ROOT

CFG = json.load(open(os.path.join(ROOT, globals().get('TO_CFG', 'outcrop_test_config.json')), encoding='utf-8'))
SCN, TAG = CFG['scene'], CFG['tag']
LCF = json.load(open(os.path.join(ROOT, 'lighting_config.json'), encoding='utf-8'))
win = lib.WIN(); G = CFG['grid_m']; FL, OC = CFG['flat'], CFG['outcrop']
COL = {k: np.array(hexc(v)[:3]) for k, v in CFG['colors'].items()}
LAT = np.random.default_rng(CFG['seed']).random((32, 32, 32))
def vn(P, s):
    q = P * s; i = np.floor(q).astype(int); f = q - i; f = f * f * (3 - 2 * f); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w_ = (f[:, 0] if dx else 1 - f[:, 0]) * (f[:, 1] if dy else 1 - f[:, 1]) * (f[:, 2] if dz else 1 - f[:, 2])
                r = r + w_ * LAT[(i[:, 0] + dx) % 32, (i[:, 1] + dy) % 32, (i[:, 2] + dz) % 32]
    return r
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mx(a, b, t): return a * (1 - t[:, None]) + b * t[:, None]

lib.SCENE = SCN; sc = lib.fresh_scene(); lib.SCENE = 'LinguaIndex'
col = bpy.data.collections.new('TO_Terrain'); sc.collection.children.link(col)
M = bpy.data.materials.get('TT_VCol') or bpy.data.materials.new('TT_VCol'); M.use_nodes = True
b_ = next(n for n in M.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); vc = next((n for n in M.node_tree.nodes if n.type == 'VERTEX_COLOR'), None) or M.node_tree.nodes.new('ShaderNodeVertexColor')
vc.layer_name = 'Col'; M.node_tree.links.new(vc.outputs['Color'], b_.inputs['Base Color']); b_.inputs['Roughness'].default_value = 1.0
def grass(P, N):
    t = vn(P + 1.3, .12); n = len(P)
    C = mx(np.tile(COL['grass_mid'], (n, 1)), np.tile(COL['grass_lit'], (n, 1)), ss(.42, .6, t))
    return mx(C, np.tile(COL['grass_pale'], (n, 1)), ss(.62, .75, vn(P + 8, .05)) * .5)
def make(name, V, F, paint):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V], [], F); me.validate(); me.update(); me.materials.append(M)
    o = bpy.data.objects.new(name, me); col.objects.link(o)
    n = len(me.vertices); P = np.empty(n * 3); N = np.empty(n * 3); me.vertices.foreach_get('co', P); me.vertices.foreach_get('normal', N)
    C = paint(P.reshape(-1, 3), N.reshape(-1, 3)); a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    a.data.foreach_set('color', np.hstack([C, np.ones((n, 1))]).ravel()); me.color_attributes.active_color = a; return o

# 1) nền phẳng
xs = np.arange(FL['x'][0], FL['x'][1] + G / 2, G); ys = np.arange(FL['y'][0], FL['y'][1] + G / 2, G); GX, GY = np.meshgrid(xs, ys)
P0 = np.c_[GX.ravel(), GY.ravel(), np.zeros(GX.size)]; P0[:, 2] = (vn(P0 * [1, 1, 0] + 4.4, .25) - .5) * 2 * FL['bump_m']
nu, nv_ = len(xs), len(ys)
flat = make('TO_Flat', P0, [(j * nu + i, j * nu + i + 1, (j + 1) * nu + i + 1, (j + 1) * nu + i) for j in range(nv_ - 1) for i in range(nu - 1)], grass)

# 2) khối nhô (outcrop_mesh.build_outcrop)
from outcrop_mesh import build_outcrop
cx, cy = OC['center']; h = OC['h']
def paint(P, N):
    C = grass(P, N); steep = ss(.75, .45, N[:, 2])
    return mx(C, np.tile(COL['face'], (len(P), 1)), steep)
out, edge = build_outcrop(OC, make, vn, paint, 'TO_Outcrop')

# 3) nắng + trời + camera (giống terrain_test)
P_ = LCF['presets'][CFG['light_preset']]; a_, e_ = math.radians(P_['sun_from_deg']), math.radians(P_['sun_elev_deg'])
sd = bpy.data.lights.new('TO_Sun', 'SUN'); sun = bpy.data.objects.new('TO_Sun', sd); sc.collection.objects.link(sun)
sun.rotation_euler = (-Vector((math.cos(e_) * math.cos(a_), -math.cos(e_) * math.sin(a_), math.sin(e_)))).to_track_quat('-Z', 'Y').to_euler()
sd.color = hexc(P_['sun_color'])[:3]; sd.energy = P_['sun_energy']; sd.angle = math.radians(P_['sun_angle_deg'])
w = bpy.data.worlds.new('WLD_TO'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = hexc(P_['sky_horizon']); bg.inputs['Strength'].default_value = P_['sky_strength']
for eng in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE'):
    try: sc.render.engine = eng; break
    except TypeError: pass
sc.eevee.taa_render_samples = CFG['render']['samples']; sc.render.resolution_x, sc.render.resolution_y = CFG['render']['res']; sc.view_settings.view_transform = 'AgX'
cd = bpy.data.cameras.new('TO_Cam'); cam = bpy.data.objects.new('TO_Cam', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.lens = 30
tgt = Vector((cx, cy, 2)); cam.location = tgt + Vector((-22, -40, 26)); cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = os.path.join(OUT, TAG + '_terrain.png')
with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)

# 4) số liệu: vòng chân (ngược chiều kim đồng hồ, bắt đầu ở giữa phía dốc thoải)
json.dump(dict(outcrop_h=h, closed_loop=True, outcrop_tris=len(out.data.polygons) * 2, edge_xy=edge),
          open(os.path.join(OUT, TAG + '_stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('TO done', len(edge))
