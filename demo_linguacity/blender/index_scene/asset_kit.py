# asset-kit: dựng scene "AssetKit" = bàn thử có người 1,8 m + lưới 1 m, chứa bộ tài sản thay khối xám của blockout.
# Đá kit Quaternius (CC0) được giảm tam giác, ghép bằng Python thành vách Hero / gờ Medium; màu "mảng vẽ tay nhẹ"
# nằm trong thuộc tính màu đỉnh (COLOR_0 khi xuất glb) -> một vật liệu dùng chung cho đá, gỗ, đất.
import bpy, bmesh, math, os, json
import numpy as np
from mathutils import Vector, Matrix, Euler
import lib
from lib import hexc, OUT, ROOT

CFG = json.load(open(os.path.join(ROOT, 'asset_kit_config.json'), encoding='utf-8'))
LCF = json.load(open(os.path.join(ROOT, 'lighting_config.json'), encoding='utf-8'))
KITD = os.path.join(os.path.dirname(ROOT), 'assets', 'quaternius_nature', 'glTF')
rng = np.random.default_rng(CFG['seed'])
win = lib.WIN()
COL = {k: np.array(hexc(v)[:3]) for k, v in CFG['colors'].items()}
PT = CFG['paint']
FU = CFG['fuse']

lib.SCENE = 'AssetKit'; sc = lib.fresh_scene(); lib.SCENE = 'LinguaIndex'
def coll(name, parent=None):
    old = bpy.data.collections.get(name)
    if old:
        for o in list(old.all_objects): bpy.data.objects.remove(o)
        bpy.data.collections.remove(old)
    c = bpy.data.collections.new(name); (parent or sc.collection).children.link(c); return c
C_SRC, C_HERO, C_MED, C_SMALL, C_TREE, C_VEG, C_BRIDGE, C_BENCH, C_SAMPLE, C_CONTACT = (coll(n) for n in
    ('KIT_SRC', 'KIT_Hero', 'KIT_Med', 'KIT_Small', 'KIT_Tree', 'KIT_Veg', 'KIT_Bridge', 'AK_Bench', 'AK_Samples', 'AK_Contact'))

# ---------- vật liệu ----------
def mat_vcol():
    m = bpy.data.materials.new('AK_VCol'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links
    b = next(n for n in N if n.type == 'BSDF_PRINCIPLED'); ca = N.new('ShaderNodeVertexColor'); ca.layer_name = 'Col'
    L.new(ca.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 1.0
    b.inputs['Specular IOR Level'].default_value = .15; return m
M_VCOL = mat_vcol()
def mat_flat(name, key, rough=.9):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = hexc(key); b.inputs['Roughness'].default_value = rough; return m
M_BENCH, M_GRID, M_HUM, M_WATER = mat_flat('AK_Bench', 'ak_bench'), mat_flat('AK_Grid', 'ak_grid'), mat_flat('AK_Human', 'bo_human', .6), mat_flat('AK_Water', 'v2_water', .3)

# ---------- nhiễu giá trị 3D (tất định) ----------
LAT = np.random.default_rng(99).random((32, 32, 32))
def vnoise(P, s):
    q = P * s; i = np.floor(q).astype(int); f = q - i; f = f * f * (3 - 2 * f); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (f[:, 0] if dx else 1 - f[:, 0]) * (f[:, 1] if dy else 1 - f[:, 1]) * (f[:, 2] if dz else 1 - f[:, 2])
                r = r + w * LAT[(i[:, 0] + dx) % 32, (i[:, 1] + dy) % 32, (i[:, 2] + dz) % 32]
    return r
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t): return a * (1 - t[:, None]) + b * t[:, None]

# ---------- nguồn kit: nhập glTF -> mảng (đỉnh, tam giác), chuẩn hoá: tâm xy = 0, đáy z = 0 ----------
def import_kit(name):
    before = set(bpy.data.objects)
    with lib.ovr(win, scene=sc): bpy.ops.import_scene.gltf(filepath=os.path.join(KITD, name + '.gltf'))
    new = [o for o in bpy.data.objects if o not in before]
    for o in new:
        for c in list(o.users_collection): c.objects.unlink(o)
        C_SRC.objects.link(o)
    return [o for o in new if o.type == 'MESH']
def mesh_arrays(objs, target_tris=None):
    dg = bpy.context.evaluated_depsgraph_get(); Vs, Ts, off = [], [], 0
    for o in objs:
        if target_tris:
            n0 = sum(len(p.vertices) - 2 for p in o.data.polygons); md = o.modifiers.new('dec', 'DECIMATE'); md.ratio = min(1.0, target_tris / max(n0, 1))
            dg.update()
        oe = o.evaluated_get(dg); me = oe.to_mesh(); me.calc_loop_triangles()
        V = np.array([tuple(o.matrix_world @ v.co) for v in me.vertices]); T = np.array([tuple(t.vertices) for t in me.loop_triangles]) + off
        Vs.append(V); Ts.append(T); off += len(V); oe.to_mesh_clear()
    V = np.vstack(Vs); T = np.vstack(Ts)
    V[:, :2] -= (V[:, :2].min(0) + V[:, :2].max(0)) / 2; V[:, 2] -= V[:, 2].min()
    return V, T
SRC = {}
for nm in CFG['rock_src'] + CFG['scree_src'] + [n for n, _ in CFG['small']['items']]:
    if nm not in SRC: SRC[nm] = mesh_arrays(import_kit(nm), CFG['rock_src_tris'] if nm in CFG['rock_src'] else None)
sc.view_layers[0].layer_collection.children[C_SRC.name].exclude = True

# ---------- lắp tảng: (nguồn, kích thước đích, xoay, vị trí) -> mảng ----------
def rock(src, size, rot, loc):
    V, T = SRC[src]; dim = V.max(0) - V.min(0); V2 = (V - [0, 0, 0]) * (np.array(size) / np.maximum(dim, 1e-3))
    R = np.array(Euler(rot).to_matrix()); return V2 @ R.T + np.array(loc), T
def small_pct(me):                                                        # % mặt nhỏ (vết cắt vụn) theo ngưỡng diện tích
    A = np.empty(len(me.polygons)); me.polygons.foreach_get('area', A); return round(100 * float((A < FU['small_m2']).mean()), 1)
def fuse(o, budget):
    # hàn các tảng thành một khối (voxel) -> xoá mảnh giao nhau vụn; làm mềm bậc voxel; giảm về ngân sách;
    # gộp các mặt gần đồng phẳng thành mặt lớn; tam giác hoá. Kết quả: ít vết cắt nhỏ, mặt gãy to và rõ.
    dg = bpy.context.evaluated_depsgraph_get()
    rm = o.modifiers.new('fuse', 'REMESH'); rm.mode = 'VOXEL'; rm.voxel_size = FU['voxel_m']; rm.adaptivity = 0
    sm = o.modifiers.new('soft', 'SMOOTH'); sm.factor = FU['smooth'][0]; sm.iterations = FU['smooth'][1]
    dg.update(); n = len(o.evaluated_get(dg).data.polygons) * 2
    dc = o.modifiers.new('dec', 'DECIMATE'); dc.ratio = min(1.0, budget * FU['budget_share'] / max(n, 1))
    pl = o.modifiers.new('planar', 'DECIMATE'); pl.decimate_type = 'DISSOLVE'; pl.angle_limit = math.radians(FU['planar_deg'])
    o.modifiers.new('tri', 'TRIANGULATE'); dg.update()
    old = o.data; o.data = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.data.name = old.name; o.modifiers.clear(); bpy.data.meshes.remove(old)
    if not o.data.materials: o.data.materials.append(M_VCOL)
def build(parts, name, col, paint, budget, fused=False):
    Vs, Ts, off = [], [], 0
    for V, T in parts: Vs.append(V); Ts.append(T + off); off += len(V)
    V = np.vstack(Vs); T = np.vstack(Ts)
    me = bpy.data.meshes.new(name); me.from_pydata(V.tolist(), [], T.tolist()); me.validate(); me.update()
    o = bpy.data.objects.new(name, me); col.objects.link(o); me.materials.append(M_VCOL)
    o['small_pct_raw'] = small_pct(me)
    if fused and FU['enabled']: fuse(o, budget)
    paint(o.data); o['small_pct'] = small_pct(o.data); o['tris'] = len(o.data.polygons); o['budget'] = budget; return o

# ---------- tô "mảng vẽ tay nhẹ" vào màu đỉnh ----------
def vertex_data(me):
    n = len(me.vertices); P = np.empty(n * 3); N = np.empty(n * 3)
    me.vertices.foreach_get('co', P); me.vertices.foreach_get('normal', N); P = P.reshape(-1, 3); N = N.reshape(-1, 3)
    E = np.empty(len(me.edges) * 2, int); me.edges.foreach_get('vertices', E); E = E.reshape(-1, 2)
    conv = np.zeros(n); cnt = np.zeros(n)                                   # độ lồi đỉnh: >0 = cạnh lồi -> rìa sáng
    for a, b in ((0, 1), (1, 0)):
        d = P[E[:, a]] - P[E[:, b]]; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
        np.add.at(conv, E[:, a], (N[E[:, a]] * d).sum(1)); np.add.at(cnt, E[:, a], 1)
    return P, N, conv / np.maximum(cnt, 1)
def write_col(me, C):
    a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); C4 = np.hstack([C, np.ones((len(C), 1))])
    a.data.foreach_set('color', C4.ravel()); me.color_attributes.active_color = a
def paint_rock(me, shade_n=0):
    P, N, cv = vertex_data(me); t = vnoise(P + 3.1, PT['patch_scale']); t2 = vnoise(P + 11.7, PT['moss_scale'])
    band = ss(.38, .46, t) * .5 + ss(.56, .64, t) * .5                     # 3 mảng màu, chuyển mềm
    C = mix(COL['rock_mid'], COL['rock_lit'], band)
    C = mix(C, COL['rock_shade'], ss(-.2, -.75, N[:, 2]) * .85)            # mặt úp xuống: tối
    C = mix(C, COL['dirt'], ss(PT['toe_m'], 0, P[:, 2]) * .55)               # chân: ngả màu đất
    C = mix(C, COL['rock_edge'], ss(PT['rim'][0], PT['rim'][1], cv) * .75)   # rìa sáng mảnh
    moss = ss(PT['moss_up'][0], PT['moss_up'][1], N[:, 2]) * ss(.32, .5, t2)
    C = mix(C, mix(COL['moss'], COL['moss_lit'], ss(.4, .7, t)), moss)       # rêu trên mặt hướng lên
    if callable(shade_n): m_ = shade_n(P)                                     # tấm lưng: đá tối, khe hở đọc như kẽ bóng
    else: m_ = np.arange(len(P)) < shade_n
    if m_.any():
        k_ = int(m_.sum()); C[m_] = mix(np.tile(COL['rock_shade'], (k_, 1)), np.tile(COL['rock_mid'], (k_, 1)), ss(.3, .7, t[m_]) * HC['plate']['lift'])
    write_col(me, C)
def paint_wood(me):
    P, N, cv = vertex_data(me); g = vnoise(P * np.array([.4, 3.0, 3.0]) + 5, 1.0)
    C = mix(COL['wood_dark'], COL['wood'], ss(.3, .7, g)); C = mix(C, COL['wood_dark'], ss(-.2, -.8, N[:, 2]) * .6)
    write_col(me, mix(C, COL['rock_edge'], ss(.2, .6, cv) * .25))
def paint_ground(me):
    P, N, cv = vertex_data(me); t = vnoise(P + 1.3, .35)
    C = mix(COL['grass_mid'], COL['grass_lit'], ss(.42, .6, t)); C = mix(C, COL['grass_pale'], ss(.62, .75, vnoise(P + 8, .8)) * .6)
    C = mix(C, COL['dry'], ss(.9, .75, N[:, 2])); C = mix(C, COL['dirt'], ss(.72, .5, N[:, 2]))      # dốc: cỏ khô -> đất
    write_col(me, C)

# ---------- vách Hero: 2 mặt dùng được (lớp trước + lớp sau đối xứng quanh lõi) ----------
HC = CFG['hero']; td = math.radians(HC['tilt_deg'])
def tilt(): return (rng.uniform(-td, td), rng.uniform(-td, td))
def scree(n, D, W):
    out = []
    for _ in range(n):
        side = rng.choice([-1, 1]); s = rng.uniform(.4, .9); src = rng.choice(CFG['scree_src'] + CFG['rock_src'][1:2])
        out.append(rock(src, (s * rng.uniform(.9, 1.5), s, s * rng.uniform(.5, .8)), (*tilt(), rng.uniform(0, 6.28)),
                        (rng.uniform(-W / 2, W / 2), side * (D / 2 + rng.uniform(.5, 1.6)), -.15)))
    return out
def slab(w, h, D, tiers):
    # (A) tấm lưng liền khối ở giữa vách: hộp lưới nx x nz, mặt trước/sau lồi lõm nhẹ -> khe giữa các cột lộ đá tối, không lộ đất
    PL = HC['plate']; nx, nz = PL['nx'], max(3, tiers * 2); t = D * PL['thick']; z0, z1 = -HC['sink_m'], h - PL['top_drop']
    xs = np.linspace(-w * PL['width'] / 2, w * PL['width'] / 2, nx + 1); zs = np.linspace(z0, z1, nz + 1); V = []
    for s in (-1, 1):
        for z in zs:
            for x in xs: V.append((x * (1 - PL['taper'] * (z - z0) / (z1 - z0)), s * (t / 2 + rng.uniform(-PL['jitter'], PL['jitter'])), z))   # hẹp dần lên đỉnh, không lộ góc hộp
    V = np.array(V); n1 = nx + 1; off = (nz + 1) * n1; T = []
    for j in range(nz):
        for i in range(nx):
            a = j * n1 + i; T += [(a, a + 1, a + n1 + 1), (a, a + n1 + 1, a + n1)]
            b = off + a; T += [(b, b + n1 + 1, b + 1), (b, b + n1, b + n1 + 1)]
    ring = [i for i in range(nx)] + [j * n1 + nx for j in range(nz)] + [nz * n1 + i for i in range(nx, 0, -1)] + [j * n1 for j in range(nz, 0, -1)]
    for k in range(len(ring)):
        a, b = ring[k], ring[(k + 1) % len(ring)]; T += [(a, b, off + b), (a, off + b, off + a)]
    return V, np.array(T)
def hero(h, w, idx_):
    D = HC['depth']; tiers = max(2, round(h / HC['tier_h'])); th = h / tiers; nw = HC['cols_by_tiers'][str(min(tiers, 3))]
    parts = [slab(w, h, D, tiers)]; n_plate = len(parts[0][0])                     # tấm lưng đứng đầu -> đỉnh 0..n_plate-1
    for t in range(tiers):
        z0 = t * th - (HC['sink_m'] if t == 0 else .25)
        top = (h + rng.uniform(*HC['top_extra'])) if t == tiers - 1 else (t + 1) * th + .3
        hh = top - z0
        parts.append(rock(rng.choice(CFG['rock_src']), (w * rng.uniform(.85, 1.0), D * .9, hh * 1.02), (*[a * .5 for a in tilt()], rng.choice([0, math.pi]) + rng.uniform(-.1, .1)),
                          (rng.uniform(-.2, .2), 0, z0)))                                   # lõi
        for side in (-1, 1):
            for k in range(nw):
                cx = -w / 2 + (k + .5) * w / nw + rng.uniform(-HC['col_jitter_m'], HC['col_jitter_m'])
                pr = rng.uniform(*HC['protrude_m']) if rng.random() < HC['protrude_share'] else rng.uniform(0, .35)
                if t == tiers - 1: pr = min(pr, .8)                                          # đỉnh không chìa quá xa
                rw, rd = w / nw * (1 + rng.uniform(*HC['col_overlap'])), D * rng.uniform(.45, .7)   # (B) cột chồng lên nhau
                parts.append(rock(rng.choice(CFG['rock_src']), (rw, rd, hh * rng.uniform(*HC['col_h'])), (*tilt(), rng.uniform(-.25, .25) + (math.pi if side > 0 else 0)),
                                  (cx, side * (D * .3 + pr * .6), z0 + rng.uniform(-hh * .1, hh * .2))))
    parts += scree(int(rng.integers(HC['scree'][0], HC['scree'][1] + 1)), D, w)
    yin = D * HC['plate']['thick'] / 2 + FU['plate_band_m']                        # sau khi hàn: đỉnh nằm sát mặt tấm lưng = kẽ tối
    sh_ = (lambda P: np.abs(P[:, 1]) < yin) if FU['enabled'] else n_plate
    return build(parts, f'KIT_Hero_{idx_}_{int(h)}m', C_HERO, lambda me: paint_rock(me, sh_), HC['budget_tris'], fused=True)
MC = CFG['medium']
def medium(h, w, idx_):
    D = MC['depth']; parts = []; n = int(rng.integers(MC['rocks'][0], MC['rocks'][1] + 1)); tdm = math.radians(MC['tilt_deg'])
    for k in range(n):
        cx = -w / 2 + (k + .5) * w / n + rng.uniform(-.25, .25)
        parts.append(rock(rng.choice(CFG['rock_src']), (w / n * rng.uniform(1.15, 1.45), D * rng.uniform(.8, 1.1), h * rng.uniform(.8, 1.05) + MC['sink_m']),
                          (rng.uniform(-tdm, tdm), rng.uniform(-tdm, tdm), rng.choice([0, math.pi]) + rng.uniform(-.3, .3)), (cx, rng.uniform(-.25, .25), -MC['sink_m'])))
    parts += scree(int(rng.integers(MC['scree'][0], MC['scree'][1] + 1)), D, w)
    return build(parts, f'KIT_Med_{idx_}_{h:.1f}m', C_MED, paint_rock, MC['budget_tris'], fused=True)

HEROES = [hero(v['h'], v['w'], i) for i, v in enumerate(HC['variants'])]
MEDS = [medium(v['h'], v['w'], i) for i, v in enumerate(MC['variants'])]
SMALLS = []
for i, (nm, s) in enumerate(CFG['small']['items']):
    V, T = SRC[nm]; k = s / max(V.max(0) - V.min(0))
    SMALLS.append(build([rock(nm, (V.max(0) - V.min(0)) * k, (0, 0, rng.uniform(0, 6.28)), (0, 0, -.05 * s))], f'KIT_Small_{i}_{nm}', C_SMALL, paint_rock, CFG['small']['budget_tris']))

# ---------- cầu gỗ ----------
BC = CFG['bridge']
def box(sx, sy, sz, loc, rot=(0, 0, 0)):
    V = np.array([[x, y, z] for x in (-.5, .5) for y in (-.5, .5) for z in (0, 1)]) * [sx, sy, sz]
    T = np.array([[0, 1, 3], [0, 3, 2], [4, 6, 7], [4, 7, 5], [0, 4, 5], [0, 5, 1], [2, 3, 7], [2, 7, 6], [0, 2, 6], [0, 6, 4], [1, 5, 7], [1, 7, 3]])
    R = np.array(Euler(rot).to_matrix()); return V @ R.T + loc, T
BRIDGES = []
for L_ in BC['lengths']:
    W, parts = BC['width'], []
    for y in (-W / 2 + .2, W / 2 - .2): parts.append(box(L_ + .6, .22, .32, (0, y, -.32)))                           # dầm dọc
    n = int(L_ / BC['plank'])
    for k in range(n):
        x = -L_ / 2 + (k + .5) * L_ / n
        parts.append(box(L_ / n * .9, W * rng.uniform(.97, 1.03), .09, (x, rng.uniform(-.04, .04), rng.uniform(-.015, .015)), (0, 0, rng.uniform(-.03, .03))))
    npost = int(L_ / BC['post_every']) + 1
    for y in (-W / 2, W / 2):
        for k in range(npost): parts.append(box(.16, .16, BC['rail_h'] + .3, (-L_ / 2 + k * L_ / (npost - 1), y, -.3)))
        parts.append(box(L_, .1, .1, (0, y, BC['rail_h'] - .05)))
    BRIDGES.append(build(parts, f'KIT_Bridge_{L_}m', C_BRIDGE, paint_wood, 1500))

# ---------- cây và thực vật kit (giữ texture kit, nhuộm theo bảng màu như st_patch) ----------
def tint(o):
    for m in o.data.materials:
        if not (m and m.use_nodes) or m.get('tinted'): continue
        b = next((x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'), None)
        if not b: continue
        b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = .15
        key = next((t for k, t in (('Pine', 'sz_pine'), ('Leaves', 'sz_leaf'), ('Bush', 'sz_leaf'), ('Grass', 'sz_grass_b')) if k in m.name), None)
        lk = b.inputs['Base Color'].links
        if key and lk:
            Nm, Lm = m.node_tree.nodes, m.node_tree.links; src = lk[0].from_socket
            bw = Nm.new('ShaderNodeRGBToBW'); Lm.new(src, bw.inputs[0])
            g = Nm.new('ShaderNodeMath'); g.operation = 'MULTIPLY_ADD'; g.inputs[1].default_value = .45; g.inputs[2].default_value = .6; Lm.new(bw.outputs[0], g.inputs[0])
            mu = Nm.new('ShaderNodeMix'); mu.data_type = 'RGBA'; mu.blend_type = 'MULTIPLY'; mu.inputs[0].default_value = 1
            Lm.new(g.outputs[0], mu.inputs[6]); mu.inputs[7].default_value = hexc(key); Lm.new(mu.outputs[2], b.inputs['Base Color'])
        m['tinted'] = 1
def kit_obj(name, height, col, newname):
    objs = import_kit(name)
    for o in objs: C_SRC.objects.unlink(o); col.objects.link(o)
    if len(objs) > 1:
        with lib.ovr(win, scene=sc, active_object=objs[0], selected_editable_objects=objs): bpy.ops.object.join()
    o = objs[0]; o.name = newname; tint(o)
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]; h0 = max(v.z for v in bb) - min(v.z for v in bb)
    k = height / h0 if height else 1.0; o.scale = tuple(s * k for s in o.scale); o['tris'] = sum(len(p.vertices) - 2 for p in o.data.polygons)
    o['budget'] = CFG['trees']['budget_tris'] if col is C_TREE else 0; return o
TC = CFG['trees']
TREES = [kit_obj(n, h, C_TREE, f'KIT_Tree_Pine_{h:.0f}m') for n, h in TC['pine']] + [kit_obj(n, h, C_TREE, f'KIT_Tree_Round_{h:.0f}m') for n, h in TC['round']]
VEG = [kit_obj(n, hgt, C_VEG, f'KIT_Veg_{n}') for n, hgt in TC['veg']]

# ---------- bàn thử: nền, lưới 1 m, người 1,8 m; mẫu vật liệu ----------
def flat_obj(name, V, T, mat, col=C_BENCH):
    me = bpy.data.meshes.new(name); me.from_pydata(np.asarray(V).tolist(), [], np.asarray(T).tolist()); me.materials.append(mat)
    o = bpy.data.objects.new(name, me); col.objects.link(o); return o
BW, BD = 80, 60
flat_obj('AK_Ground', [(-BW / 2, -BD / 2, 0), (BW / 2, -BD / 2, 0), (BW / 2, BD / 2, 0), (-BW / 2, BD / 2, 0)], [(0, 1, 2), (0, 2, 3)], M_BENCH)
gl = []
for i in range(-BW // 2, BW // 2 + 1): gl.append(box(.03 if i % 5 else .07, BD, .006, (i, 0, 0)))
for j in range(-BD // 2, BD // 2 + 1): gl.append(box(BW, .03 if j % 5 else .07, .006, (0, j, 0)))
Vg = np.vstack([v for v, _ in gl]); Tg = np.vstack([t + 8 * k for k, (_, t) in enumerate(gl)]); flat_obj('AK_Grid', Vg, Tg, M_GRID)
def human(x, y, z=0.0, col=None):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=.22, radius2=.22, depth=1.8, matrix=Matrix.Translation((0, 0, .9)))
    me = bpy.data.meshes.new('AK_Human'); bm.to_mesh(me); bm.free(); me.materials.append(M_HUM)
    o = bpy.data.objects.new('AK_Human', me); (col or C_BENCH).objects.link(o); o.location = (x, y, z); return o
def place(objs, y, gap, x0=None):
    widths = [o.dimensions.x for o in objs]; tot = sum(widths) + gap * (len(objs) - 1); x = x0 if x0 is not None else -tot / 2
    for o, wd in zip(objs, widths): o.location = (x + wd / 2, y, 0); x += wd + gap
    return (-tot / 2 if x0 is None else x0), x
dg = bpy.context.evaluated_depsgraph_get(); dg.update()
ROWS = dict(hero=(HEROES, 0, 3.0, C_HERO), medium=(MEDS, 0, 2.5, C_MED), small=(SMALLS, 0, 1.2, C_SMALL), trees=(TREES, 0, 3.5, C_TREE), bridge=(BRIDGES, 0, 3.0, C_BRIDGE), veg=(VEG, 0, 1.0, C_VEG))
EXT = {}
for k, (objs, y, gap, cl) in ROWS.items():                                   # mỗi nhóm một hàng tại y = 0; render từng nhóm riêng
    a, b = place(objs, y, gap); EXT[k] = (a, b, y); human(a - 1.2, y, col=cl)
# mẫu vật liệu: quả cầu đá, dốc đất, tấm nước, khúc gỗ
sph = bpy.data.meshes.new('tmp'); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.2); bm.to_mesh(sph); bm.free()
Vs = np.array([tuple(v.co) for v in sph.vertices]); Ts = np.array([tuple(p.vertices) for p in sph.polygons]); bpy.data.meshes.remove(sph)
ms_ = build([(Vs + [0, 0, 1.2], Ts)], 'AK_Sample_Rock', C_SAMPLE, paint_rock, 0)
gx, gy = np.meshgrid(np.linspace(-3, 3, 31), np.linspace(-3, 3, 31)); gz = 2.2 * np.exp(-(gx ** 2 + gy ** 2) / 3.0) + vnoise(np.c_[gx.ravel(), gy.ravel(), gx.ravel() * 0], .8).reshape(gx.shape) * .6
Vt = np.c_[gx.ravel(), gy.ravel(), gz.ravel()]; Tt = []
for j in range(30):
    for i in range(30): a = j * 31 + i; Tt += [(a, a + 1, a + 32), (a, a + 32, a + 31)]
mg_ = build([(Vt, np.array(Tt))], 'AK_Sample_Ground', C_SAMPLE, paint_ground, 0)
mw_ = flat_obj('AK_Sample_Water', [(-2, -2, .05), (2, -2, .05), (2, 2, .05), (-2, 2, .05)], [(0, 1, 2), (0, 2, 3)], M_WATER, C_SAMPLE)
for o, x in ((ms_, -7), (mg_, 0), (mw_, 7)): o.location = (x, 0, 0)
human(-10, 0, col=C_SAMPLE)
# vách cắm vào thềm đất (kiểm tra tiếp xúc): thềm cao bằng vách, đặt ở góc bàn
CX, CY, CH = 0, 0, HEROES[2].dimensions.z
gx, gy = np.meshgrid(np.linspace(-2.2, 7.6, 41), np.linspace(-6, 6, 31)); up = ss(-.4, 1.2, -gy)                                   # thềm phía -y, mặt vách nhìn về phía nắng (+y)
gz = up * (CH - .6) + vnoise(np.c_[gx.ravel(), gy.ravel(), gx.ravel() * 0], .5).reshape(gx.shape) * .35
Vt = np.c_[gx.ravel(), gy.ravel(), gz.ravel()]; Tt = []
for j in range(30):
    for i in range(40): a = j * 41 + i; Tt += [(a, a + 1, a + 42), (a, a + 42, a + 41)]
ct_ = build([(Vt, np.array(Tt))], 'AK_Contact_Terrace', C_CONTACT, paint_ground, 0); ct_.location = (CX, CY, 0)
hc = HEROES[2].copy(); hc.data = HEROES[2].data; C_CONTACT.objects.link(hc); hc.name = 'AK_Contact_Hero'; hc.location = (CX, CY, 0)
HW = HC['variants'][2]['w']; DX = HW * (1 - CFG['contact']['overlap'])                 # 2 vách chồng nhau theo cấu hình (quy tắc cho set-dressing)
hm2 = HEROES[2].copy(); C_CONTACT.objects.link(hm2); hm2.name = 'AK_Contact_Hero_mirror'; hm2.location = (CX + DX, CY + .2, 0); hm2.scale = (-1, 1, 1); hm2.rotation_euler = (0, 0, math.radians(8))   # lật gương
human(CX + DX / 2, CY - 3.4, col=C_CONTACT)

# ---------- ánh sáng (preset golden của lighting-pass) và render ----------
P = LCF['presets'][CFG['light_preset']]
sd = bpy.data.lights.new('AK_Sun', 'SUN'); sun = bpy.data.objects.new('AK_Sun', sd); sc.collection.objects.link(sun)
a_, e_ = math.radians(P['sun_from_deg']), math.radians(P['sun_elev_deg'])
sun.rotation_euler = (-Vector((math.cos(e_) * math.cos(a_), -math.cos(e_) * math.sin(a_), math.sin(e_)))).to_track_quat('-Z', 'Y').to_euler()
sd.color = hexc(P['sun_color'])[:3]; sd.energy = P['sun_energy']; sd.angle = math.radians(P['sun_angle_deg'])
w = bpy.data.worlds.new('WLD_AK'); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links
bg = next(n for n in N if n.type == 'BACKGROUND'); tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0])
rp = N.new('ShaderNodeValToRGB'); L.new(sp.outputs['Z'], rp.inputs[0]); L.new(rp.outputs[0], bg.inputs['Color']); rp.color_ramp.elements[1].position = .45
rp.color_ramp.elements[0].color = hexc(P['sky_horizon']); rp.color_ramp.elements[1].color = hexc(P['sky_top']); bg.inputs['Strength'].default_value = P['sky_strength']
for eng in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE'):
    try: sc.render.engine = eng; break
    except TypeError: pass
R = CFG['render']; sc.render.resolution_x, sc.render.resolution_y = R['res']; sc.render.resolution_percentage = R['pct']
if hasattr(sc.eevee, 'taa_render_samples'): sc.eevee.taa_render_samples = R['samples']
sc.view_settings.view_transform = 'AgX'
for cand in (P['look'], 'AgX - ' + P['look']):
    try: sc.view_settings.look = cand; break
    except TypeError: pass
sc.view_settings.exposure = P['exposure']
cd = bpy.data.cameras.new('CAM_AK'); cam = bpy.data.objects.new('CAM_AK', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.lens = 35
def shoot(tag, tgt, dist, az=-62, el=24, lens=35):
    t = Vector(tgt); a, e = math.radians(az), math.radians(el)
    cam.location = t + Vector((math.cos(e) * math.cos(a), math.cos(e) * math.sin(a), math.sin(e))) * dist
    cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens
    sc.render.filepath = os.path.join(OUT, f'ak_{tag}.png')
    with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)
GROUPS = [C_HERO, C_MED, C_SMALL, C_TREE, C_VEG, C_BRIDGE, C_SAMPLE, C_CONTACT]
def only(*cols):
    for c in GROUPS: c.hide_render = c not in cols
def row_shot(tag, k, zc, extra=1.15, az=68, el=20, cols=None):
    only(*(cols or [ROWS[k][3]])); a, b, y = EXT[k]; wd = b - a + 3; shoot(tag, ((a + b) / 2 - .6, y, zc), max(wd * extra, 6.0), az, el)
row_shot('hero', 'hero', 5.5, .98, az=84, el=16)
row_shot('hero_back', 'hero', 5.5, .98, az=-96, el=16)                    # mặt sau (phía khuất nắng): kiểm tra dùng được 2 mặt
row_shot('medium', 'medium', 1.2, 1.0, az=80, el=22)
row_shot('small', 'small', .3, 1.05, az=80, el=30)
row_shot('trees', 'trees', 3.8, 1.0, az=84, el=12)
row_shot('veg', 'veg', .5, 1.0, az=80, el=26)
row_shot('bridge', 'bridge', .5, 1.0, az=80, el=32)
only(C_SAMPLE); shoot('materials', (0, 0, 1.0), 15, 80, 24)
only(C_CONTACT); shoot('contact', (CX + DX / 2, CY + 1, CH * .45), 21, 80, 26)
def gap_metric(nx=200, ny=125):
    # (E) bắn tia qua từng điểm ảnh của camera contact; trong vùng mặt vách (x giữa 2 mép vách, z 0,5 m .. đỉnh-1 m):
    # tia chạm thềm đất phía sau = khe hở; chạm đá = kín. Trả về % khe.
    dg = bpy.context.evaluated_depsgraph_get(); o_ = cam.matrix_world.translation
    tr, br, bl, tl = [cam.matrix_world @ v for v in cd.view_frame(scene=sc)]
    xa, xb, za, zb = CX - HW / 2 + .3, CX + DX + HW / 2 - .3, .5, CH - 1.0; rock_n = gap_n = 0
    for j in range(ny):
        for i in range(nx):
            p = tl + (tr - tl) * ((i + .5) / nx) + (bl - tl) * ((j + .5) / ny)
            hit, loc, _, _, ob, _ = sc.ray_cast(dg, o_, (p - o_).normalized())
            if not hit or not (xa < loc.x < xb and za < loc.z < zb): continue
            if ob.name.startswith('AK_Contact_Hero'): rock_n += 1
            elif ob.name.startswith('AK_Contact_Terrace'): gap_n += 1
    return round(100 * gap_n / max(rock_n + gap_n, 1), 2), rock_n + gap_n
GAP_PCT, GAP_N = gap_metric()

# ---------- số liệu ----------
def info(o): return dict(name=o.name, tris=int(o.get('tris', 0)), small_pct_raw=o.get('small_pct_raw'), small_pct=o.get('small_pct'), budget=int(o.get('budget', 0)), over=bool(o.get('budget', 0) and o.get('tris', 0) > o.get('budget', 0)),
                         mats=len([m for m in o.data.materials if m]), dims=[round(d, 2) for d in o.dimensions])
stat = dict(hero=[info(o) for o in HEROES], medium=[info(o) for o in MEDS], small=[info(o) for o in SMALLS], trees=[info(o) for o in TREES],
            veg=[info(o) for o in VEG], bridge=[info(o) for o in BRIDGES],
            contact=dict(overlap=CFG['contact']['overlap'], gap_pct=GAP_PCT, rays_in_face=GAP_N, target_pct=CFG['contact']['gap_target_pct'],
                         ok=GAP_PCT <= CFG['contact']['gap_target_pct']),
            rock_src_tris={k: int(len(v[1])) for k, v in SRC.items()}, shared_material='AK_VCol (màu đỉnh "Col")', source='Quaternius Stylized Nature MegaKit, CC0 (assets/LICENSES.md)')
json.dump(stat, open(os.path.join(OUT, 'ak_stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('AK done')
