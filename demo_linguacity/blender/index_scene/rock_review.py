# rock_review: scene "RockReview" bày MỌI tài sản đá / vách / núi hiện có trong dự án, mỗi hàng một nguồn, có nhãn tên.
# Chỉ bày để duyệt, không sửa tài sản gốc. Ẩn cây / thực vật / cầu trong scene AssetKit (không xoá code).
import bpy, bmesh, os, math
from mathutils import Vector, Matrix, Euler
import lib
from lib import OUT, ROOT

BL = os.path.dirname(ROOT); win = lib.WIN()
KITD = os.path.join(BL, 'assets', 'quaternius_nature', 'glTF')
OGA = os.path.join(BL, 'assets', 'oga_hp_rocks')

def run_step(name):                                                    # dựng scene nguồn nếu Blender chưa có
    p_ = os.path.join(ROOT, name + '.py'); prev = win.scene
    exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_})
    win.scene = prev
for scn, step in (('AssetKit', 'asset_kit'), ('Blockout', 'blockout'), ('RockProto', 'proto_rock'), ('RockProto1', 'proto_rock1')):
    if scn not in bpy.data.scenes: run_step(step)
ak = bpy.data.scenes['AssetKit']
for lc in ak.view_layers[0].layer_collection.children:                   # tập trung vào đá: tắt cây, thực vật, cầu
    if lc.name in ('KIT_Tree', 'KIT_Veg', 'KIT_Bridge'): lc.exclude = True

lib.SCENE = 'RockReview'; sc = lib.fresh_scene(); lib.SCENE = 'LinguaIndex'
ROWS = []                                                               # (tên hàng, [obj])
def group(title):
    c = bpy.data.collections.new('RR_' + title.split(' ')[0]); sc.collection.children.link(c); return c
def dup(o, c):                                                          # bản sao dùng chung mesh (không nhân dữ liệu)
    d = o.copy(); d.parent = None; c.objects.link(d); d.matrix_world = o.matrix_world.copy(); return d

# 1) kit Quaternius gốc: mọi mô hình đá
c = group('1 Kit Quaternius goc (CC0)'); objs = []
names = sorted(f[:-5] for f in os.listdir(KITD) if f.endswith('.gltf') and f.startswith(('Rock', 'Pebble')))
for nm in names:
    before = set(bpy.data.objects)
    with lib.ovr(win, scene=sc): bpy.ops.import_scene.gltf(filepath=os.path.join(KITD, nm + '.gltf'))
    new = [o for o in bpy.data.objects if o not in before]
    for o in new:
        for u in list(o.users_collection): u.objects.unlink(o)
        c.objects.link(o)
    ms = [o for o in new if o.type == 'MESH']
    for o in ms: o.name = 'SRC_' + nm
    objs.append(ms)
ROWS.append(('1. Kit Quaternius gốc (CC0): Rock_Medium, Pebble, RockPath', objs))

# 1b) Rock_Medium kéo cao + nghiêng 3 hướng (bản sao dùng chung mesh, đá gốc giữ nguyên)
STRETCH = 2.5                                                           # hệ số kéo cao theo trục z thế giới
TILTS = [('nghieng_X', (15, 0, 0)), ('nghieng_Y', (0, -15, 0)), ('nghieng_cheo', (10, 10, 40))]   # độ: quanh x, y, xoay z
c = group('1b Rock tall'); tall = []
for ms in objs:
    if not ms or not ms[0].name.startswith('SRC_Rock_Medium'): continue
    for tag, (rx, ry, rz) in TILTS:
        S = Matrix.Diagonal((1, 1, STRETCH, 1)); R = Euler((math.radians(rx), math.radians(ry), math.radians(rz))).to_matrix().to_4x4()
        ds = []
        for o in ms:
            d = dup(o, c); d.matrix_world = R @ S @ o.matrix_world; d.name = ms[0].name.replace('SRC_', 'TALL_') + '_' + tag; ds.append(d)
        tall.append(ds)
ROWS.append((f'1b. Rock_Medium kéo cao x{STRETCH} + nghiêng 3 hướng (X 15°, Y -15°, chéo 10°/10° xoay 40°)', tall))

# 1c) vách đá 1 lớp ghép từ 9 bản TALL, ĐỈNH CÙNG MỘT MẶT PHẲNG (cả 3 vách cao TOP_H):
#     - mỗi tảng chính được kéo tới đúng TOP_H (+- TOP_JIT): một nửa bằng phóng đều, một nửa bằng kéo dọc -> giữ mặt gãy tự nhiên;
#     - chồng vừa phải (giữ mặt đá lộ ra), khe còn lại được lót bằng TẢNG LÓT: bản TALL kéo mỏng, đặt lùi sau lớp chính, thấp hơn đỉnh;
#     - chân phẳng: cắm sâu SINK rồi cắt cả vách tại z = 0.
import random
from mathutils.bvhtree import BVHTree
TOP_H, TOP_JIT, SINK = 9.0, .25, .6                                     # mặt phẳng đỉnh chung (m), dao động đỉnh, cắm sâu
WALLS = [dict(n=4), dict(n=6), dict(n=7)]                               # số tảng chính mỗi vách
WIDEN, LEAN_DEG, OV = 2.0, 6, .35                                       # kéo bè x, nghiêng nhẹ về tâm, độ chồng tảng chính
FILL = dict(max=14, thin_y=.7, back_y=.7, h_frac=(.3, .45), pad_m=1.0)   # tảng lót: số tối đa, mỏng theo y, lùi sau, cao (tỉ lệ TOP_H), nới rộng
GAP_MAX = 0.5
SCAN_TOP = .85                                                          # dải đo khe: tới tỉ lệ này của TOP_H
shapes = []                                                             # mỗi bản TALL: [(mesh, ma trận chuẩn hoá: tâm xy=0, đáy z=0)]
for ms in tall:
    Ms = [o.matrix_world.copy() for o in ms]
    for M in Ms: M.translation = (0, 0, 0)
    P = [M @ v.co for o, M in zip(ms, Ms) for v in o.data.vertices]
    lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)])
    off = Matrix.Translation((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z))
    shapes.append([(o.data, off @ M) for o, M in zip(ms, Ms)])
def ext(parts):
    P = [M @ v.co for me, M in parts for v in me.vertices]
    return Vector([min(p[i] for p in P) for i in range(3)]), Vector([max(p[i] for p in P) for i in range(3)])
def sized(vi, rnd, height, width=None, thin_y=1.0, lean=0.0, yaw=True):
    # dựng 1 tảng cao đúng `height` (tính cả phần cắm), nửa phóng đều / nửa kéo dọc; nếu có `width` thì ép bề ngang theo đó
    B = Matrix.Rotation(math.radians(rnd.uniform(-15, 15) if yaw else 0), 4, 'Z') @ Matrix.Diagonal((-1 if rnd.random() < .5 else 1, 1, 1, 1)) @ Matrix.Diagonal((WIDEN, 1, 1, 1))
    parts = [(me, B @ M) for me, M in shapes[vi]]; lo, hi = ext(parts); r = height / (hi.z - lo.z); su = r ** .5
    sx = (width / (hi.x - lo.x)) if width else su
    A = Matrix.Rotation(math.radians(lean), 4, 'Y') @ Matrix.Diagonal((sx, su * thin_y, r, 1))
    return [(me, A @ M) for me, M in parts]
def put(parts, x_left=None, x_center=None, y=0.0):
    lo, hi = ext(parts); tx = (x_left - lo.x) if x_center is None else (x_center - (lo.x + hi.x) / 2)
    T = Matrix.Translation((tx, y - (lo.y + hi.y) / 2, -lo.z - SINK)); parts = [(me, T @ M) for me, M in parts]; lo, hi = ext(parts)
    return parts, lo, hi
def lay(n, seed):
    rnd = random.Random(seed); out = []; prev = None; xr = None
    for i in range(n):
        vi = rnd.choice([j for j in range(len(shapes)) if j != prev]); prev = vi; rel = (i + .5) / n * 2 - 1
        p_ = sized(vi, rnd, TOP_H + SINK + rnd.uniform(-TOP_JIT, TOP_JIT), lean=-LEAN_DEG * rel)
        lo, hi = ext(p_); w = hi.x - lo.x
        parts, lo, hi = put(p_, x_left=0 if xr is None else xr - OV * w, y=rnd.uniform(-.2, .2))
        out.append(dict(v=vi, top=hi.z, fill=False, parts=parts)); xr = hi.x
    return out, xr, rnd
def scan(items, xr, nx=240, nz=70):
    # bắn tia từ trước ra sau; trả % khe và danh sách cột hở (x, z cao nhất bị hở)
    V, F = [], []
    for it in items:
        for me, M in it['parts']:
            b = len(V); V += [M @ v.co for v in me.vertices]; F += [[b + i for i in p.vertices] for p in me.polygons]
    bvh = BVHTree.FromPolygons(V, F); xa, xb = .6, xr - .6; za, zb = .15, SCAN_TOP * TOP_H; miss = 0; cols = []
    for i in range(nx):
        x = xa + (xb - xa) * (i + .5) / nx; zt = None
        for j in range(nz):
            z = za + (zb - za) * (j + .5) / nz
            if bvh.ray_cast(Vector((x, -50, z)), Vector((0, 1, 0)))[0] is None: miss += 1; zt = z
        if zt is not None: cols.append((x, zt))
    return 100 * miss / (nx * nz), cols, (xb - xa) / nx
def fill(items, xr, rnd):
    # lót khe: gom các cột hở liền nhau thành cụm, đặt 1 tảng mỏng lùi phía sau che cụm lớn nhất; lặp đến khi kín
    n = 0
    for _ in range(FILL['max']):
        g, cols, dx = scan(items, xr)
        if g <= GAP_MAX or not cols: break
        groups, cur = [], [cols[0]]
        for c_ in cols[1:]:
            if c_[0] - cur[-1][0] <= dx * 1.5: cur.append(c_)
            else: groups.append(cur); cur = [c_]
        groups.append(cur); gp = max(groups, key=len)
        x0, x1 = gp[0][0], gp[-1][0]; zt = max(z for _, z in gp)
        h = max(zt + 1.0, TOP_H * rnd.uniform(*FILL['h_frac'])) + SINK
        p_ = sized(rnd.randrange(len(shapes)), rnd, min(h, TOP_H - .4 + SINK), width=(x1 - x0) + 2 * FILL['pad_m'], thin_y=FILL['thin_y'], yaw=False)   # tảng lót không xoay: không lộ cạnh mỏng
        parts, lo, hi = put(p_, x_center=(x0 + x1) / 2, y=FILL['back_y'])
        items.append(dict(v=-1, top=hi.z, fill=True, parts=parts)); n += 1
    g, _, _ = scan(items, xr); return g, n
TOP_SQ = dict(from_m=1.2, k=.3)                                          # nén đỉnh: dải trên cùng 1,2 m (+ dao động) còn ~0,4 m
GROUND = dict(base_frac=.12, band_m=2.0, snap_m=.6, hold_m=1.8)                                # hạ đáy: dải đáy cục bộ (tỉ lệ cao), độ dày vùng uốn (m)
def ground(m2, me):
    # tảng nghiêng chỉ chạm đất ở góc thấp nhất, cạnh đáy vểnh lên thành vòm hở. Lấy mặt đáy gốc của tảng (đỉnh cục bộ
    # thấp nhất), khớp mặt phẳng z = a x + b y + c sau biến đổi, rồi kéo dải đáy xuống sao cho mặt đáy nằm trên z = 0.
    # Đỉnh cao hơn mặt đáy band_m trở lên giữ nguyên -> mặt cắt đá phía trên không đổi.
    import numpy as np
    n = len(me.vertices); L = np.empty(n * 3); me.vertices.foreach_get('co', L); L = L.reshape(-1, 3)
    P = np.empty(n * 3); m2.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    lz = L[:, 2]; base = lz <= lz.min() + GROUND['base_frac'] * (lz.max() - lz.min())
    A = np.c_[P[base, 0], P[base, 1], np.ones(base.sum())]
    if base.sum() >= 3 and np.linalg.matrix_rank(A) == 3: k = np.linalg.lstsq(A, P[base, 2], rcond=None)[0]
    else: k = np.array([0, 0, P[base, 2].min()])
    b = np.maximum(P[:, 0] * k[0] + P[:, 1] * k[1] + k[2], 0)               # độ cao mặt đáy tại (x, y); đáy đã dưới đất thì thôi
    w = np.clip(1 - (P[:, 2] - b) / GROUND['band_m'], 0, 1)
    P[:, 2] -= b * w
    # cạnh đáy bo tròn còn cao hơn mặt đáy khớp vài tấc -> nén dải [0, snap_m] về đất, giãn dần tới hold_m (phía trên giữ nguyên)
    s1, s2 = GROUND['snap_m'], GROUND['hold_m']; z = P[:, 2]; lo_ = z < s2
    P[lo_, 2] = (z[lo_] - s1) * s2 / (s2 - s1)                           # dưới snap_m xuống âm, phép cắt z = 0 bỏ đi sạch (không ép phẳng sinh mặt vụn)
    m2.vertices.foreach_set('co', P.ravel()); m2.update()
def bake_wall(items, name, col):
    # gộp mọi tảng thành 1 mesh (giữ UV, vật liệu), hạ đáy từng tảng chạm đất, rồi cắt bỏ phần dưới z = 0 -> chân vách phẳng liền
    objs = []
    for it in items:
        for me, M in it['parts']:
            m2 = me.copy(); m2.transform(M); ground(m2, me)
            if M.determinant() < 0: m2.flip_normals()                       # lật gương: đảo pháp tuyến cho đúng mặt ngoài
            o = bpy.data.objects.new(name, m2); col.objects.link(o); objs.append(o)
    with lib.ovr(win, scene=sc, view_layer=sc.view_layers[0], active_object=objs[0], object=objs[0],
                                   selected_objects=objs, selected_editable_objects=objs):
        bpy.ops.object.join()
    o = objs[0]; o.name = name
    # bớt nhọn: nén dải đỉnh (trên TOP_H - from_m) theo hệ số k -> mũi nhọn thấp và tù đi, mặt đỉnh gần ngang (sẽ được tô rêu/cỏ)
    import numpy as np
    me_ = o.data; P = np.empty(len(me_.vertices) * 3); me_.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    c0 = TOP_H - TOP_SQ['from_m']; up = P[:, 2] > c0; P[up, 2] = c0 + (P[up, 2] - c0) * TOP_SQ['k']
    me_.vertices.foreach_set('co', P.ravel()); me_.update()
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(0, 0, 1), clear_inner=True)
    bm.to_mesh(o.data); bm.free(); o.data.update(); return o
c = group('1c Walls'); walls = []; WST = []
for wi, W in enumerate(WALLS):
    items, xr, rnd = lay(W['n'], 200 + wi); g0, _, _ = scan(items, xr); g, nf = fill(items, xr, rnd)
    wo = bake_wall(items, f'WALL{wi + 1}_{W["n"]}tang', c); walls.append([wo])
    tops = [it['top'] for it in items if not it['fill']]
    WST.append(dict(wall=wi + 1, rocks=W['n'], fillers=nf, overlap=OV, gap_before_fill_pct=round(g0, 2), gap_pct=round(g, 2), length_m=round(xr, 1),
                    top_min_m=round(min(tops), 2), top_max_m=round(max(tops), 2), tris=sum(len(p.vertices) - 2 for p in wo.data.polygons)))
ROWS.append((f'1c. Vách 1 lớp từ 9 bản TALL (4 / 6 / 7 tảng, kéo ngang x2), đỉnh chung mặt phẳng {TOP_H:g} m, khe lót bằng tảng mỏng phía sau', walls))

# 1d/1e) tô màu 3 vách 1c thành 2 bản: màu ĐÁ và màu ĐẤT. Màu đỉnh "Col" (mảng loang theo nhiễu 3D + hướng mặt), không texture,
#     một vật liệu chung RR_VCol. Màu chỉ lấy từ PALETTE (lib.py).
import numpy as np
from lib import hexc
LAT_ = np.random.default_rng(99).random((32, 32, 32))
def vn(P, s):
    q = P * s; i = np.floor(q).astype(int); f = q - i; f = f * f * (3 - 2 * f); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w_ = (f[:, 0] if dx else 1 - f[:, 0]) * (f[:, 1] if dy else 1 - f[:, 1]) * (f[:, 2] if dz else 1 - f[:, 2])
                r = r + w_ * LAT_[(i[:, 0] + dx) % 32, (i[:, 1] + dy) % 32, (i[:, 2] + dz) % 32]
    return r
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mx(a, b, t): return a * (1 - t[:, None]) + b * t[:, None]
def K(k): return np.array(hexc(k)[:3])
SCHEMES = {
    'da':  dict(lit='ak_rock_lit', mid='ak_rock_mid', shade='ak_rock_shade', edge='ak_rock_edge', toe='ak_dirt', accent='v2_rock_mid',
                cap='ak_moss', cap_lit='ak_moss_lit', cap_amt=.9),
    'dat': dict(lit='wc_earth_lit', mid='wc_earth_mid', shade='wc_earth_shade', edge='wc_earth_edge', toe='wc_earth_shade', accent='wc_earth_red',
                cap='v2_grass_mid', cap_lit='v2_grass_lit', cap_amt=1.0),
}
def paint_wall(me, S):
    n = len(me.vertices); P = np.empty(n * 3); N = np.empty(n * 3); me.vertices.foreach_get('co', P); me.vertices.foreach_get('normal', N)
    P = P.reshape(-1, 3); N = N.reshape(-1, 3); E = np.empty(len(me.edges) * 2, int); me.edges.foreach_get('vertices', E); E = E.reshape(-1, 2)
    cv = np.zeros(n); cnt = np.zeros(n)                                     # độ lồi đỉnh -> rìa sáng
    for a_, b_ in ((0, 1), (1, 0)):
        d = P[E[:, a_]] - P[E[:, b_]]; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
        np.add.at(cv, E[:, a_], (N[E[:, a_]] * d).sum(1)); np.add.at(cnt, E[:, a_], 1)
    cv /= np.maximum(cnt, 1); t = vn(P + 3.1, .22); t2 = vn(P + 11.7, .6); zt = P[:, 2] / TOP_H
    C = mx(np.tile(K(S['mid']), (n, 1)), np.tile(K(S['lit']), (n, 1)), ss(.36, .44, t) * .55 + ss(.58, .66, t) * .45)   # 3 mảng màu loang
    C = mx(C, np.tile(K(S['accent']), (n, 1)), ss(.6, .7, vn(P + 21.0, .12)) * .7)                             # mảng màu phụ lớn
    C = mx(C, np.tile(K(S['shade']), (n, 1)), np.maximum(ss(-.1, -.6, N[:, 2]) * .95, ss(.4, 0, zt) * .6))         # mặt úp xuống + chân: tối
    C = mx(C, np.tile(K(S['toe']), (n, 1)), ss(.9, 0, P[:, 2]) * .5)                                              # sát đất
    C = mx(C, np.tile(K(S['edge']), (n, 1)), ss(.12, .45, cv) * .7)                                              # rìa sáng mảnh
    cap = ss(.45, .75, N[:, 2]) * ss(.3, .5, t2) * np.maximum(ss(.75, .95, zt), ss(.55, .8, N[:, 2]))            # rêu/cỏ: mặt hướng lên, nhiều ở đỉnh
    C = mx(C, mx(np.tile(K(S['cap']), (n, 1)), np.tile(K(S['cap_lit']), (n, 1)), ss(.4, .7, t)), cap * S['cap_amt'])
    ca = me.attributes.get('Cap') or me.attributes.new('Cap', 'FLOAT', 'POINT'); ca.data.foreach_set('value', np.clip(cap * S['cap_amt'], 0, 1))
    a = me.color_attributes.get('Col') or me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    a.data.foreach_set('color', np.hstack([C, np.ones((n, 1))]).ravel()); me.color_attributes.active_color = a
MVC = bpy.data.materials.get('RR_VCol') or bpy.data.materials.new('RR_VCol'); MVC.use_nodes = True
bsd = next(n_ for n_ in MVC.node_tree.nodes if n_.type == 'BSDF_PRINCIPLED'); vcn = next((n_ for n_ in MVC.node_tree.nodes if n_.type == 'VERTEX_COLOR'), None) or MVC.node_tree.nodes.new('ShaderNodeVertexColor')
vcn.layer_name = 'Col'; MVC.node_tree.links.new(vcn.outputs['Color'], bsd.inputs['Base Color']); bsd.inputs['Roughness'].default_value = 1.0; bsd.inputs['Specular IOR Level'].default_value = .15
TEX_KIT = next(n_.image for m_ in walls[0][0].data.materials if m_ for n_ in m_.node_tree.nodes if n_.type == 'TEX_IMAGE' and n_.image)
px_ = np.array(TEX_KIT.pixels[:]).reshape(-1, 4)[::7, :3]; px_ = np.where(px_ <= .04045, px_ / 12.92, ((px_ + .055) / 1.055) ** 2.4)   # sRGB -> tuyến tính (như shader thấy)
LUM_ = px_ @ np.array([.2126, .7152, .0722]); STOPS = [float(np.percentile(LUM_, q)) for q in (8, 45, 88, 98)]       # vị trí 4 nấc: tối / giữa / sáng / rìa
VC_MIX, CAP_MIX = .3, .85                                                # tỉ lệ trộn mảng màu đỉnh; tỉ lệ rêu/cỏ ở chỗ Cap = 1
def tint_mat(key, S):
    m = bpy.data.materials.get('RR_Tint_' + key)                         # dựng lại cây node TẠI CHỖ: vách đã gắn từ lần chạy trước vẫn giữ vật liệu
    if not m: m = bpy.data.materials.new('RR_Tint_' + key)
    m.use_nodes = True; N_, L_ = m.node_tree.nodes, m.node_tree.links; N_.clear()
    bs = N_.new('ShaderNodeBsdfPrincipled'); L_.new(bs.outputs[0], N_.new('ShaderNodeOutputMaterial').inputs['Surface']); bs.inputs['Roughness'].default_value = 1.0; bs.inputs['Specular IOR Level'].default_value = .15
    tx = N_.new('ShaderNodeTexImage'); tx.image = TEX_KIT; bw = N_.new('ShaderNodeRGBToBW'); L_.new(tx.outputs['Color'], bw.inputs[0])
    rp = N_.new('ShaderNodeValToRGB'); L_.new(bw.outputs[0], rp.inputs[0]); el = rp.color_ramp.elements
    while len(el) < 4: el.new(.5)
    for e_, pos, k_ in zip(el, STOPS, ('shade', 'mid', 'lit', 'edge')): e_.position = pos; e_.color = hexc(S[k_])
    vc = N_.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; at = N_.new('ShaderNodeAttribute'); at.attribute_name = 'Cap'
    fm = N_.new('ShaderNodeMath'); fm.operation = 'MULTIPLY_ADD'; L_.new(at.outputs['Fac'], fm.inputs[0]); fm.inputs[1].default_value = CAP_MIX - VC_MIX; fm.inputs[2].default_value = VC_MIX
    mxn = N_.new('ShaderNodeMix'); mxn.data_type = 'RGBA'; L_.new(fm.outputs[0], mxn.inputs['Factor']); L_.new(rp.outputs['Color'], mxn.inputs[6]); L_.new(vc.outputs['Color'], mxn.inputs[7])
    L_.new(mxn.outputs[2], bs.inputs['Base Color']); return m
for key, title in (('da', '1d. 3 vách 1c MÀU ĐÁ: texture vẽ tay của kit đổi sang dải ak_rock_* + mảng loang, rêu'), ('dat', '1e. 3 vách 1c MÀU ĐẤT: texture vẽ tay của kit đổi sang dải wc_earth_* + mảng loang, cỏ')):
    c = group(title); items = []; MT_ = tint_mat(key, SCHEMES[key])
    for wl in walls:
        o = wl[0].copy(); o.data = wl[0].data.copy(); o.name = wl[0].name + '_' + key; c.objects.link(o)
        o.data.materials.clear(); o.data.materials.append(MT_); o.data.polygons.foreach_set('material_index', [0] * len(o.data.polygons)); paint_wall(o.data, SCHEMES[key]); items.append([o])
    ROWS.append((title, items))

# 2) bộ asset-kit đã ghép
for col_name, title in (('KIT_Hero', '2. KIT_Hero: vách ghép 6 / 9 / 12 m'), ('KIT_Med', '3. KIT_Med: gờ 1,5-2,8 m'), ('KIT_Small', '4. KIT_Small: đá vụn, sỏi')):
    c = group(title); ROWS.append((title, [[dup(o, c)] for o in sorted(bpy.data.collections[col_name].objects, key=lambda o: o.name) if o.name.startswith('KIT_')]))

# 3) khối xám blockout (chỗ cần thay)
bo = bpy.data.scenes['Blockout']
for pre, title in (('BO_Hero', '5. BO_Hero: khối xám vách (blockout)'), ('BO_Med', '6. BO_Med: khối xám gờ (blockout)')):
    c = group(title); ROWS.append((title, [[dup(o, c)] for o in sorted((o for o in bo.objects if o.name.startswith(pre)), key=lambda o: o.name)]))

# 4) thử nghiệm đá trước đây
c = group('7 Proto'); pr = []
for scn in ('RockProto', 'RockProto1'):
    ms = [dup(o, c) for o in bpy.data.scenes[scn].objects if o.type == 'MESH']
    if ms: pr.append(ms)
ROWS.append(('7. Thử nghiệm cũ: proto_rock (cụm khối xếp tầng), proto_rock1 (khối đập vỡ)', pr))

# 5) file .blend cũ: cliffs.blend chứa cả cảnh (nghìn cây) -> chỉ lấy mẫu đá KIT_Slab/Column/Boulder/Block;
#    mountain.blend -> khối núi Massif (rất lớn, thu nhỏ để vừa hàng, nhãn ghi tỉ lệ)
c = group('8 Blend'); bl = []; SCALE_NOTE = {}
for fn, keep in (('cliffs.blend', ('KIT_Slab', 'KIT_Column', 'KIT_Boulder', 'KIT_Block')), ('mountain.blend', ('Massif',))):
    fp = os.path.join(OUT, fn)
    if not os.path.exists(fp): continue
    with bpy.data.libraries.load(fp, link=False) as (src, dst):
        dst.objects = sorted(n for n in src.objects if n.startswith(keep))
    for o in dst.objects:
        if o is None or o.type != 'MESH': continue
        c.objects.link(o); o.parent = None; o.location = (0, 0, 0); o.name = 'OLD_' + o.name
        big = max(o.dimensions)
        if big > 40: k = 40 / big; o.scale = [v * k for v in o.scale]; SCALE_NOTE[o.name] = round(1 / k)
        bl.append([o])
ROWS.append(('8. File cũ: cliffs.blend (mẫu đá thủ tục) + mountain.blend (khối núi Massif, đã thu nhỏ)', bl))

# 6) vật liệu texture đá vẽ tay (OpenGameArt, CC0): quả cầu
c = group('9 Tex'); tx = []
for d in sorted(os.listdir(OGA)):
    m = bpy.data.materials.new('RR_' + d); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links
    b = next(n for n in N if n.type == 'BSDF_PRINCIPLED'); t = N.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(os.path.join(OGA, d, d + '.png'), check_existing=True); L.new(t.outputs['Color'], b.inputs['Base Color'])
    me = bpy.data.meshes.new('RR_Sphere'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=16, radius=1.0, calc_uvs=True)
    bm.to_mesh(me); bm.free(); s = bpy.data.objects.new('RR_Tex_' + d, me)
    c.objects.link(s); s.data.materials.append(m); s.location = (0, 0, 1); tx.append([s])
ROWS.append(('9. Texture đá vẽ tay oga_hp_rocks (CC0), dùng ở terrain-v2/mesh/rock-material.js', tx))

# ---------- xếp hàng: mỗi nhóm đặt đáy z=0, cách nhau theo bề rộng; hàng sau lùi theo chiều sâu lớn nhất ----------
def bbox(ms):
    P = [o.matrix_world @ Vector(v) for o in ms for v in o.bound_box]
    return Vector((min(p.x for p in P), min(p.y for p in P), min(p.z for p in P))), Vector((max(p.x for p in P), max(p.y for p in P), max(p.z for p in P)))
def label(txt, loc, size):
    cu = bpy.data.curves.new('RR_lbl', 'FONT'); cu.body = txt; cu.size = size; cu.align_x = 'CENTER'; t = bpy.data.objects.new('RR_Label', cu)
    sc.collection.objects.link(t); t.location = loc; t.rotation_euler = (math.radians(70), 0, 0); return t
sc.view_layers[0].update()                                               # cập nhật matrix_world sau khi đổi scale / vị trí
y = 0.0; STATS = []
for title, items in ROWS:
    x = 0.0; dep = max([(lambda b_: (b_[1] - b_[0]).y)(bbox(ms)) for ms in items] + [1.0]); hmax = 0.0; y -= dep / 2   # tâm hàng lùi nửa chiều sâu
    for ms in items:
        lo, hi = bbox(ms); sz = hi - lo; sh = Vector((x - lo.x, y - (lo.y + hi.y) / 2, -lo.z))
        for o in ms: o.location += sh
        label(ms[0].name.replace('SRC_', '').replace('TALL_Rock_Medium', 'TALL_RM')[:28] + (f' (x1/{SCALE_NOTE[ms[0].name]})' if ms[0].name in SCALE_NOTE else ''), (x + sz.x / 2, y - sz.y / 2 - .6, 0), max(.25, min(sz.x / 9, .8)))
        x += sz.x + max(1.0, sz.x * .25); hmax = max(hmax, sz.z)
    t_ = label(title, (0, y + dep / 2 + 1.2, .05), 1.6); t_.rotation_euler = (0, 0, 0); t_.data.align_x = 'LEFT'          # nhãn hàng nằm phẳng sau hàng
    STATS.append(dict(row=title, count=len(items), width_m=round(x, 1)))
    y -= dep / 2 + 12

sd = bpy.data.lights.new('RR_Sun', 'SUN'); sd.energy = 4; sun = bpy.data.objects.new('RR_Sun', sd); sc.collection.objects.link(sun); sun.rotation_euler = (math.radians(50), 0, math.radians(30))
w = bpy.data.worlds.new('WLD_RR'); sc.world = w; w.use_nodes = True; next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs['Strength'].default_value = .8
win.scene = sc
import json; json.dump(WST, open(os.path.join(OUT, 'rr_walls.json'), 'w', encoding='utf-8'), indent=1); json.dump(STATS, open(os.path.join(OUT, 'rr_stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('RR done', STATS)
