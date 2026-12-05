# terrain_test: scene "TerrainTest" = 1 nền phẳng (TT_Flat, z = 0) + 1 cao nguyên (TT_Plateau) cao plateau_h.
# Mép cao nguyên lượn sóng nhẹ, mặt vách đất dốc gần đứng (lùi setback_m ở đỉnh), nhìn về -y: chỗ bước sau gắn KIT_Wall_*.
# Mặt vách tô tối (ak_rock_shade) để khe giữa các tảng đá (nếu còn) đọc như kẽ bóng. Lưu ra assets/terrain_test/terrain_test.blend.
import bpy, os, json, math
import numpy as np
from mathutils import Vector
import lib
from lib import hexc, OUT, ROOT

CFG = json.load(open(os.path.join(ROOT, globals().get('TT_CFG', 'terrain_test_config.json')), encoding='utf-8'))
SCN, TAG = CFG.get('scene', 'TerrainTest'), CFG.get('tag', 'tt')
LCF = json.load(open(os.path.join(ROOT, 'lighting_config.json'), encoding='utf-8'))
win = lib.WIN(); G = CFG['grid_m']; FL, PL = CFG['flat'], CFG['plateau']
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
col = bpy.data.collections.new('TT_Terrain'); sc.collection.children.link(col)
M = bpy.data.materials.get('TT_VCol') or bpy.data.materials.new('TT_VCol'); M.use_nodes = True
b_ = next(n for n in M.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); vc = next((n for n in M.node_tree.nodes if n.type == 'VERTEX_COLOR'), None) or M.node_tree.nodes.new('ShaderNodeVertexColor')
vc.layer_name = 'Col'; M.node_tree.links.new(vc.outputs['Color'], b_.inputs['Base Color']); b_.inputs['Roughness'].default_value = 1.0; b_.inputs['Specular IOR Level'].default_value = .1

def gs(x, x0, w): return math.exp(-((x - x0) / w) ** 2)
def edge_y(x):                                                            # mép chân cao nguyên: lượn sóng + chỗ nhô ra (amp < 0) / lõm vào (amp > 0)
    return sum(a * math.sin(2 * math.pi * x / L + ph) for a, L, ph in PL['edge_waves']) + sum(a * gs(x, x0, w) for x0, w, a in PL.get('bumps', []))
def h_at(x): return PL['h'] + sum(dh * gs(x, x0, w) for x0, w, dh in PL.get('h_var', []))   # độ cao đỉnh thay đổi theo x
def sm(a, b, v): u = min(max((v - a) / (b - a), 0), 1); return u * u * (3 - 2 * u)
def gentle_t(x):                                                          # (t, góc): 0 = vách gần đứng, 1 = dốc thoải / con dốc cắt (ramps)
    t, ang = 0.0, 35
    for x0, x1, ramp, a_ in PL.get('gentle', []) + PL.get('ramps', []):
        t_ = sm(x0 - ramp, x0, x) * (1 - sm(x1, x1 + ramp, x))
        if t_ > t: t, ang = t_, a_
    return t, ang
def setback(x):
    t, ang = gentle_t(x)
    return SB * (1 - t) + h_at(x) / math.tan(math.radians(ang)) * t, 1.5 * (1 - t) + 1.0 * t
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
def grid_faces(nu, nv):                                                   # lưới nu x nv đỉnh -> mặt tứ giác
    return [(j * nu + i, j * nu + i + 1, (j + 1) * nu + i + 1, (j + 1) * nu + i) for j in range(nv - 1) for i in range(nu - 1)]

# 1) nền phẳng
xs = np.arange(FL['x'][0], FL['x'][1] + G / 2, G); ys = np.arange(FL['y'][0], FL['y'][1] + G / 2, G); GX, GY = np.meshgrid(xs, ys)
P0 = np.c_[GX.ravel(), GY.ravel(), np.zeros(GX.size)]; P0[:, 2] = (vn(P0 * [1, 1, 0] + 4.4, .25) - .5) * 2 * FL['bump_m']
flat = make('TT_Flat', P0, grid_faces(len(xs), len(ys)), grass)

# 2) cao nguyên: mỗi cột x = [hàng mặt vách (z 0 -> h, lùi setback)] + [hàng mặt đỉnh (tới y_back)]; thêm vách hông và vách sau xuống z = 0
H, SB = PL['h'], PL['setback_m']; px = np.arange(PL['x'][0], PL['x'][1] + G / 2, G); cols = []
NYT = min(max(2, int(round((PL['y_back'] - edge_y(x) - setback(x)[0]) / G))) for x in px)   # cùng số hàng mặt đỉnh mọi cột, rải đều từ mép
for x in px:
    y0 = edge_y(x); sb, ex = setback(x); hx = h_at(x)
    pts = [(x, y0 + sb * (k / PL['face_rows']) ** ex, hx * k / PL['face_rows']) for k in range(PL['face_rows'] + 1)]
    yt = y0 + sb; pts += [(x, yt + (PL['y_back'] - yt) * j / NYT, hx) for j in range(1, NYT + 1)]; cols.append(pts)
nrow = len(cols[0])
V = []; F = []; nu = len(cols)
for j in range(nrow):
    for i in range(nu): V.append(cols[i][j])
F += grid_faces(nu, nrow)                                                 # pháp tuyến: mặt đỉnh hướng lên, mặt vách hướng -y
V = np.array(V, float); top = np.zeros(len(V), bool)                                     # hàng mặt đỉnh (sau các hàng mặt vách)
for j in range(PL['face_rows'] + 1, nrow): top[j * nu:(j + 1) * nu] = True
V[top, 2] += (vn(V[top] * [1, 1, 0] + 9.1, .25) - .5) * 2 * PL['top_bump_m']
def skirt(idx, flip):                                                     # dải tường từ các đỉnh idx thẳng xuống z = 0
    global V
    b0 = len(V); V = np.vstack([V, V[idx] * [1, 1, 0]])
    for k in range(len(idx) - 1):
        a, b, c, d = idx[k], idx[k + 1], b0 + k + 1, b0 + k
        F.append((a, d, c, b) if flip else (a, b, c, d))
skirt([j * nu for j in range(nrow)], False)                               # hông trái
skirt([j * nu + nu - 1 for j in range(nrow)], True)                       # hông phải
skirt([(nrow - 1) * nu + i for i in range(nu)], False)                    # vách sau
def plateau_paint(P, N):
    C = grass(P, N); steep = ss(.75, .45, N[:, 2])                         # dốc -> màu vách tối, chân ngả đất
    face = mx(np.tile(COL['face'], (len(P), 1)), np.tile(COL['face_toe'], (len(P), 1)), ss(2.0, 0, P[:, 2]) * .6)
    return mx(C, face, steep)
plat = make('TT_Plateau', V, F, plateau_paint)
outc, otoe = None, None
if 'outcrop' in CFG:                                                      # khối đất đá nhô trên nền phẳng (vòng chân kín)
    from outcrop_mesh import build_outcrop
    outc, otoe = build_outcrop(CFG['outcrop'], make, vn, plateau_paint, 'TT_Outcrop')

# 3) nắng golden + trời + camera, render kiểm tra
P_ = LCF['presets'][CFG['light_preset']]; a_, e_ = math.radians(P_['sun_from_deg']), math.radians(P_['sun_elev_deg'])
sd = bpy.data.lights.new('TT_Sun', 'SUN'); sun = bpy.data.objects.new('TT_Sun', sd); sc.collection.objects.link(sun)
sun.rotation_euler = (-Vector((math.cos(e_) * math.cos(a_), -math.cos(e_) * math.sin(a_), math.sin(e_)))).to_track_quat('-Z', 'Y').to_euler()
sd.color = hexc(P_['sun_color'])[:3]; sd.energy = P_['sun_energy']; sd.angle = math.radians(P_['sun_angle_deg'])
w = bpy.data.worlds.new('WLD_TT'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs['Color'].default_value = hexc(P_['sky_horizon']); bg.inputs['Strength'].default_value = P_['sky_strength']
for eng in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE'):
    try: sc.render.engine = eng; break
    except TypeError: pass
sc.eevee.taa_render_samples = CFG['render']['samples']; sc.render.resolution_x, sc.render.resolution_y = CFG['render']['res']; sc.view_settings.view_transform = 'AgX'
cd = bpy.data.cameras.new('TT_Cam'); cam = bpy.data.objects.new('TT_Cam', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.lens = 32
tgt = Vector((0, 0, 3)); cam.location = tgt + Vector((-28, -62, 34)); cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = os.path.join(OUT, TAG + '_terrain.png')
with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)

# 4) lưu địa hình ra thư viện + số liệu (đường mép chân để bước sau đặt vách)
DST = os.path.join(os.path.dirname(ROOT), 'assets', 'terrain_test'); os.makedirs(DST, exist_ok=True)
for o in (flat, plat): o.asset_mark()
bpy.data.libraries.write(os.path.join(DST, CFG.get('blend', 'terrain_test.blend')), {flat, plat, col, sc} | ({outc} if outc else set()), path_remap='RELATIVE_ALL', fake_user=True, compress=True)
edge = [[round(float(x), 2), round(edge_y(float(x)), 3)] for x in px]
# đường chân vòng qua con dốc cắt: mặt trước -> rẽ vào dọc thành trái (chân trên mặt dốc) -> ngang đỉnh dốc -> ra dọc thành phải -> mặt trước
toe = []; done_ = set()
rp = PL.get('ramps', [])
for x in px:
    r_ = next((q for q in rp if q[0] - q[2] - .01 < x < q[1] + q[2] + .01), None)
    if r_ is None: toe.append([round(float(x), 2), round(edge_y(float(x)), 3)]); continue
    if id(r_) in done_: continue
    done_.add(id(r_))
    x0, x1, rmp, ang = r_; L = h_at(x0) / math.tan(math.radians(ang)); y0 = edge_y(x0); ys_ = np.arange(y0, y0 + L * CFG.get('ramp_toe_frac', .92), G)
    toe += [[round(float(x0), 2), round(float(y), 3)] for y in ys_]
    toe += [[round(float(xx), 2), round(float(ys_[-1]), 3)] for xx in np.arange(x0 + G, x1, G)]
    toe += [[round(float(x1), 2), round(float(y), 3)] for y in ys_[::-1]]
# bo tròn góc chân vách quanh con dốc (miệng dốc rẽ 90°): lấy mẫu lại đều G rồi làm mượt (3 lần trung bình trượt bán kính R) chỉ gần dốc
if rp and CFG.get('ramp_corner_r_m', 0):
    R_ = CFG['ramp_corner_r_m']; T_ = np.array(toe, float); S_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(T_, axis=0), axis=1))]
    SS = np.arange(0, S_[-1], G); T_ = np.c_[np.interp(SS, S_, T_[:, 0]), np.interp(SS, S_, T_[:, 1])]
    wm = np.zeros(len(T_))
    for x0, x1, rmp, ang in rp: wm = np.maximum(wm, np.clip(1 - np.maximum(x0 - rmp - 2 * R_ - T_[:, 0], T_[:, 0] - x1 - rmp - 2 * R_) / R_, 0, 1))
    k_ = max(1, int(R_ / G)); P_ = T_.copy()
    for _ in range(3):
        Q_ = np.pad(P_, ((k_, k_), (0, 0)), mode='edge'); cs = np.cumsum(np.vstack([np.zeros((1, 2)), Q_]), axis=0)
        P_ = (cs[2 * k_ + 1:] - cs[:-2 * k_ - 1]) / (2 * k_ + 1)
    T_ = T_ * (1 - wm[:, None]) + P_ * wm[:, None]; toe = [[round(float(a), 3), round(float(b), 3)] for a, b in T_]
json.dump(dict(plateau_h=H, setback_m=SB, face_faces_minus_y=True, flat_tris=len(flat.data.polygons) * 2, plateau_tris=len(plat.data.polygons) * 2,
               edge_length_m=round(sum(math.dist(edge[i], edge[i + 1]) for i in range(len(edge) - 1)), 1), edge_xy=edge, toe_xy=toe, outcrop_xy=otoe),
          open(os.path.join(OUT, TAG + '_stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('TT done')
