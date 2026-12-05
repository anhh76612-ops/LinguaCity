# fit_walls: gắn vách đá lên MẶT ĐỨNG của một cao nguyên bất kỳ (nhô ra, lõm vào, cao thấp, dốc thoải).
# 1) Đo mặt vách bằng tia: dọc đường chân, mỗi step_m bắn tia thẳng đứng theo pháp tuyến vào trong -> mặt cắt z(d)
#    (d = khoảng lùi vào trong tính từ chân). Từ đó có: độ cao đỉnh H(s), độ lùi mặt vách df(s, z), góc dốc.
# 2) Chia đường chân thành các đoạn DỐC ĐỨNG (>= steep_deg) và DỐC THOẢI; đoạn dài chia nhỏ <= piece_max_m.
# 3) Mỗi đoạn sinh vách mới bằng bộ dựng của rock_review (lay / fill / bake_wall: hạ đáy, nén đỉnh) cho vừa chiều dài,
#    tô bản màu `scheme`, rồi UỐN theo mép:
#    - chiều dài tính theo ĐƯỜNG MẶT TRƯỚC của vách (không theo chân) -> chỗ nhô ra mặt trước không bị kéo giãn hở khe,
#      chỗ lõm vào mặt trước bị nén (đá chồng nhau), mặt sau nằm khuất trong đất;
#    - chân trải xuống đất thật trước mặt vách, đỉnh kéo tới H(s) + lip_m;
#    - dốc đứng: vách ngả theo mặt vách đo được (df theo độ cao);
#    - dốc thoải: xếp k bậc vách thấp, lưng mỗi bậc chạm sườn đúng ở độ cao đỉnh bậc, giữa các bậc là gờ cỏ của sườn.
# 4) Đo khe từng kiểu đoạn bằng tia ngang, chụp ảnh, lưu .blend.
import bpy, lib, os, json, math, time
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from lib import OUT, ROOT
TK = [time.perf_counter()]
def tk(nm):                                                               # in thời gian từng phần (để biết chậm ở đâu)
    t_ = time.perf_counter(); print(f'[fw] {nm} {t_ - TK[0]:.1f}s', flush=True); TK[0] = t_
def mesh_np(me, off=0):                                                   # (đỉnh Nx3 cục bộ, danh sách mặt) lấy nhanh bằng foreach_get, không lặp Python theo đỉnh
    co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co)
    lv = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', lv); lv += off
    ls = np.empty(len(me.polygons), int); me.polygons.foreach_get('loop_start', ls)
    lt = np.empty(len(me.polygons), int); me.polygons.foreach_get('loop_total', lt)
    if len(lt) and (lt == lt[0]).all() and (ls == np.arange(len(ls)) * lt[0]).all(): fs_ = lv.reshape(-1, int(lt[0])).tolist()
    else: fs_ = [lv[a:a + b].tolist() for a, b in zip(ls.tolist(), lt.tolist())]
    return co.reshape(-1, 3), fs_

C = json.load(open(os.path.join(ROOT, globals().get('FW_CFG', 'fit_walls_config.json')), encoding='utf-8'))
win = lib.WIN()
def run_file(name, extra=None):
    p_ = os.path.join(ROOT, name); ns = {'__name__': '__main__', '__file__': p_}; ns.update(extra or {})
    exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), ns); return ns
if C['scene'] not in bpy.data.scenes: run_file(C.get('build', 'terrain_test2.py'))
RR = run_file('rock_review.py')                                           # bộ dựng vách + 9 tảng TALL (scene RockReview)
T = bpy.data.scenes[C['scene']]
old = bpy.data.collections.get(C.get('coll', 'FW_Walls'))
if old:
    for o in list(old.objects): me = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    bpy.data.collections.remove(old)
FW = bpy.data.collections.new(C.get('coll', 'FW_Walls')); T.collection.children.link(FW)
tk('0) dựng scene + rock_review')

# ---------- 1) đường chân + mặt cắt địa hình ----------
st = C['step_m']; TS = json.load(open(os.path.join(OUT, C['stats']), encoding='utf-8'))
E0 = np.array(TS[C.get('toe_key', 'edge_xy')], float); S0 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(E0, axis=0), axis=1))]
SG = np.arange(0, S0[-1], st); NS = len(SG)
E = np.c_[np.interp(SG, S0, E0[:, 0]), np.interp(SG, S0, E0[:, 1])]
TG = np.gradient(E, SG, axis=0); TG /= np.linalg.norm(TG, axis=1, keepdims=True); NO = np.c_[TG[:, 1], -TG[:, 0]]   # pháp tuyến ra phía nền phẳng
pr = C['probe']; D = np.arange(pr['d_from'], pr['d_to'] + 1e-6, pr['dd'])
PLAT = next(o for o in T.objects if o.name.startswith(C['plateau']))   # tên có thể bị đánh số .001 khi nhiều scene thử
PM = PLAT.data; NV = len(PM.vertices)                                    # giữ bản gốc của địa hình: mỗi lần chạy khôi phục rồi mới đo / sửa
if 'orig_co' not in PM.attributes:
    a_ = np.empty(NV * 3); PM.vertices.foreach_get('co', a_); PM.attributes.new('orig_co', 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', a_)
    c_ = np.empty(NV * 4); PM.color_attributes['Col'].data.foreach_get('color', c_); PM.color_attributes.new('orig_col', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', c_)
a_ = np.empty(NV * 3); PM.attributes['orig_co'].data.foreach_get('vector', a_); PM.vertices.foreach_set('co', a_)
c_ = np.empty(NV * 4); PM.color_attributes['orig_col'].data.foreach_get('color', c_); PM.color_attributes['Col'].data.foreach_set('color', c_); PM.update()
MW = PLAT.matrix_world; V_, F_ = mesh_np(PM); M_ = np.array(MW)
bvh = BVHTree.FromPolygons((V_ @ M_[:3, :3].T + M_[:3, 3]).tolist(), F_)
# bắn tia thẳng đứng: gộp NS x len(D) điểm thành 1 vòng duy nhất (toạ độ tính sẵn bằng numpy)
PP_ = (E[:, None, :] - NO[:, None, :] * D[None, :, None]).reshape(-1, 2).tolist(); dn_ = Vector((0, 0, -1)); rc_ = bvh.ray_cast; Z = []
for x_, y_ in PP_:
    h = rc_(Vector((x_, y_, 100.0)), dn_)[0]; Z.append(h.z if h is not None else 0.0)
Z = np.array(Z, float).reshape(NS, len(D))
kp = D >= 0; H = Z.max(1)                                                 # độ cao đỉnh CỤC BỘ: chỗ mặt cắt hết dốc lần đầu (không lấy chỗ cao nhất cả 30 m)
for i in range(NS):
    zr = Z[i, kp]; sl = np.r_[np.abs(np.diff(zr)) / pr['dd'], 0]; w8 = 8
    for j in range(len(zr) - w8):
        if zr[j] > .5 * zr.max() and sl[j:j + w8].mean() < .2: H[i] = zr[j:j + w8].max(); break
ZG = np.arange(0, 20, .1); DF = np.zeros((NS, len(ZG))); kp = D >= 0
for i in range(NS):
    zp = np.maximum.accumulate(Z[i, kp]); DF[i] = np.interp(np.minimum(ZG, H[i]), zp + 1e-6 * np.arange(len(zp)), D[kp])
def bil(tab, u, v):                                                       # nội suy song tuyến trên bảng (chỉ số phân số u, v)
    u = np.clip(u, 0, tab.shape[0] - 1.0001); v = np.clip(v, 0, tab.shape[1] - 1.0001); i, j = u.astype(int), v.astype(int); a, b = u - i, v - j
    return tab[i, j] * (1 - a) * (1 - b) + tab[i + 1, j] * a * (1 - b) + tab[i, j + 1] * (1 - a) * b + tab[i + 1, j + 1] * a * b
def at_s(arr, s):                                                         # giá trị theo độ dài cung s (mảng 1D hoặc 2D theo hàng)
    u = np.clip(s / st, 0, NS - 1.0001); i = u.astype(int); a = u - i
    return arr[i] * (1 - a) + arr[i + 1] * a if arr.ndim == 1 else arr[i] * (1 - a)[:, None] + arr[i + 1] * a[:, None]
def df_at(s, z): return bil(DF, s / st, z / .1)                            # độ lùi mặt vách ở độ cao z
def ground_at(s, d): return bil(Z, s / st, (d - D[0]) / pr['dd'])          # độ cao địa hình tại khoảng lùi d (âm = phía ngoài)
idx = np.arange(NS)
ANG = np.degrees(np.arctan2(.8 * H, DF[idx, np.clip((.9 * H / .1).astype(int), 0, len(ZG) - 1)] - DF[idx, np.clip((.1 * H / .1).astype(int), 0, len(ZG) - 1)] + 1e-3))
tk(f'1) mặt cắt địa hình ({NS}x{len(D)} tia)')

# ---------- 2) chia đoạn dốc đứng / thoải ----------
# lớp theo góc: 2 = dốc đứng (vách), 1 = dốc vừa (vách nghiêng / bậc), 0 = dốc thoải hẳn (< wall_min_deg: không đặt vách, cỏ chạy xuống đất)
cls = np.where(ANG >= C['steep_deg'], 2, np.where(ANG >= C.get('wall_min_deg', 0), 1, 0)); mn = int(C['min_run_m'] / st)
REL = H - ground_at(SG, np.zeros(NS)); cls[REL < C.get('wall_min_rel_m', 0)] = 0   # chênh cao chân -> đỉnh quá thấp (đầu con dốc cắt): không đặt vách
def runs_of(l):
    r = []; a = 0
    for i in range(1, len(l) + 1):
        if i == len(l) or l[i] != l[a]: r.append([a, i - 1, int(l[a])]); a = i
    return r
R = runs_of(cls)
while len(R) > 1 and min(b - a + 1 for a, b, _ in R) < mn:               # gộp đoạn quá ngắn vào đoạn bên cạnh
    k = min(range(len(R)), key=lambda q: R[q][1] - R[q][0]); a, b, v = R[k]; cls[a:b + 1] = R[k - 1][2] if k > 0 else R[k + 1][2]; R = runs_of(cls)
pieces = []                                                               # (i0, i1, dốc đứng?) mỗi mảnh <= piece_max_m; bỏ đoạn lớp 0
tn = int(C.get('taper_m', 0) / st)
for a, b, v in R:
    if v == 0: continue
    segs = []; lo, hi = a, b
    if tn and a > 0 and cls[a - 1] == 0 and hi - lo + 1 > 3 * tn: segs.append((lo, lo + tn - 1)); lo += tn     # mảnh đầu thấp dần riêng
    tail = tn and b < NS - 1 and cls[b + 1] == 0 and hi - lo + 1 > 2 * tn
    if tail: hi -= tn
    n = max(1, math.ceil((hi - lo + 1) * st / C['piece_max_m'])); cuts = np.linspace(lo, hi + 1, n + 1).astype(int)
    segs += [(cuts[q], cuts[q + 1] - 1) for q in range(n)]
    if tail: segs.append((hi + 1, b))
    for a_, b_ in segs: pieces.append((a_, b_, v == 2))
# cắt mảnh tại góc rẽ của đường chân (vd miệng con dốc): mỗi mảnh không phải uốn gập quá corner_deg
cdeg = C.get('corner_deg', 0)
if cdeg:
    th_ = np.unwrap(np.arctan2(TG[:, 1], TG[:, 0])); kw = max(1, int(C.get('corner_win_m', 3) / st))
    ii_ = np.arange(NS); dth = np.degrees(np.abs(th_[np.minimum(ii_ + kw, NS - 1)] - th_[np.maximum(ii_ - kw, 0)]))
    cand = [i for i in range(1, NS - 1) if dth[i] >= cdeg and dth[i] >= dth[max(0, i - kw):i + kw + 1].max()]
    mnp = max(2, int(C.get('corner_min_piece_m', 2) / st)); out_ = []
    for a_, b_, sp_ in pieces:
        cuts_ = [a_] + [c_ for c_ in cand if a_ + mnp <= c_ <= b_ - mnp] + [b_ + 1]
        out_ += [(cuts_[q], cuts_[q + 1] - 1, sp_) for q in range(len(cuts_) - 1)]
    pieces = out_; print('[fw] góc cắt mảnh:', [round(float(E[c_, 0]), 1) for c_ in cand], flush=True)
lab = cls == 2
# vách thấp dần khi tới gần đoạn không có vách (dn = khoảng cách tới đoạn lớp 0)
z0i = np.flatnonzero(cls == 0)
if len(z0i) and C.get('taper_m', 0):
    dn = np.min(np.abs(np.arange(NS)[:, None] - z0i[None, :]), axis=1) * st
    HW = H * (C['taper_min'] + (1 - C['taper_min']) * np.clip(dn / C['taper_m'], 0, 1) ** .7)
else: HW = H.copy()
tk('2) chia đoạn')

# ---------- 3) sinh vách cho từng mảnh / bậc, uốn theo mép ----------
S_ = dict(RR['SCHEMES'][C['scheme']], cap_amt=C.get('cap_amt', RR['SCHEMES'][C['scheme']]['cap_amt'])); MT = RR['tint_mat'](C['scheme'], S_)
tmp = bpy.data.collections.new('FW_tmp'); RR['sc'].collection.children.link(tmp)
ovn = int(C['run_overlap_m'] / st); kx_lo, kx_hi = C['kx']; info = []; TIERS = []
def gen_wall(L_need, hgen, seed, name):
    k_ = hgen / 9.0; RR['TOP_H'] = hgen; RR['SCAN_TOP'] = C['scan_top']; RR['SINK'] = .6 * k_
    RR['GROUND'] = dict(base_frac=.12, band_m=2.0 * k_, snap_m=.6 * k_, hold_m=1.8 * k_); RR['TOP_SQ'] = dict(from_m=1.2 * k_, k=.3)
    _, x4, _ = RR['lay'](4, seed); n = max(1, round(L_need / (x4 / 4))); tried = {}
    for _ in range(6):                                                    # chỉnh số tảng tới khi bề dài vừa (co giãn kx trong khoảng cho phép)
        if n in tried: break
        _, xr, _ = RR['lay'](n, seed); tried[n] = xr; kx = L_need / xr
        if kx < kx_lo: n -= 1
        elif kx > kx_hi: n += 1
        else: break
        n = max(1, n)
    n = min(tried, key=lambda q: abs(math.log(L_need / tried[q])))
    items, xr, rnd = RR['lay'](n, seed); RR['fill'](items, xr, rnd)
    o = RR['bake_wall'](items, name, tmp)
    for c_ in list(o.users_collection): c_.objects.unlink(o)
    FW.objects.link(o); me = o.data; nt = sum(len(p_.vertices) - 2 for p_ in me.polygons)
    if C.get('tri_target', 0) and nt > C['tri_target']:                   # giảm tam giác (collapse), rồi mới tô màu
        md = o.modifiers.new('dec', 'DECIMATE'); md.ratio = C['tri_target'] / nt
        dg_ = T.view_layers[0].depsgraph; dg_.update(); nm_ = bpy.data.meshes.new_from_object(o.evaluated_get(dg_))
        o.modifiers.remove(md); old_ = o.data; o.data = nm_; bpy.data.meshes.remove(old_); nm_.name = name; me = nm_
    me.materials.clear(); me.materials.append(MT); me.polygons.foreach_set('material_index', [0] * len(me.polygons)); RR['paint_wall'](me, S_)
    return o, n
def smooth(a, w):                                                         # trung bình trượt (tránh độ lùi nhiễu làm vách gấp khúc)
    k = np.ones(w) / w; return np.convolve(np.pad(a, w // 2, mode='edge'), k, 'valid')[:len(a)]
def place(o, r, z0, z1, steep, out, over=0.0, lean_g=False):
    # uốn vách (toạ độ cục bộ: x dọc, -y phía trước, z lên) vào đoạn chỉ số r của đường chân
    # dốc đứng: chân bậc ở chân vách, ngả theo mặt vách; bậc (dốc thoải): kéo sâu bậc cho kín khoảng cách giữa 2 bậc,
    # lưng bậc chạm sườn ở độ cao đỉnh bậc -> mặt trên bậc thành gờ (được tô cỏ)
    me = o.data; n = len(me.vertices); P = np.empty(n * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); ky = 1.0
    zq = np.minimum(z1, C['face_top_frac'] * H)
    if steep: f = np.zeros(NS)
    else:
        sp = float(np.mean(df_at(SG[r], zq[r]) - df_at(SG[r], np.minimum(z0, C['face_top_frac'] * H)[r])))
        ky = float(np.clip(sp * C['tier_fill'] / (P[:, 1].max() - P[:, 1].min()), 1, C['tier_ky_max'])); P[:, 1] *= ky
        f = np.maximum(smooth(df_at(SG, zq), int(C['smooth_m'] / st)) - P[:, 1].max(), 0)
    x0 = P[:, 0].min(); xl = P[:, 0].max() - x0; fe = -P[:, 1].min()
    cur = E[r] + NO[r] * (fe + out - f[r])[:, None]; Sc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(cur, axis=0), axis=1))]
    kx = Sc[-1] / xl; s = np.interp((P[:, 0] - x0) * kx, Sc, SG[r])         # độ dài theo mặt trước -> s trên đường chân
    fv = np.interp(s, SG, f); gf = ground_at(s, fv - fe - out)             # đất thật trước chân bậc
    hb = P[:, 2].max(); top = np.interp(s, SG, z1) + C['lip_m'] + over      # bậc dưới cao hơn đỉnh bậc 1 đoạn `over` -> chồng lên bậc trên, bớt rời rạc
    ratio = (top - gf + C['sink_m']) / hb; clamp = float(np.mean((ratio < C['ratio'][0]) | (ratio > C['ratio'][1])))
    zw = gf - C['sink_m'] + np.maximum(P[:, 2], 0) * np.clip(ratio, *C['ratio'])
    if steep:                                                             # ngả theo mặt vách đo được (chặn ở face_top_frac * H, tránh nhiễu sát đỉnh)
        hv = np.interp(s, SG, H); ln = df_at(s, np.minimum(zw, C['face_top_frac'] * hv)) - df_at(s, np.zeros_like(s))
        if lean_g and C.get('lean_rigid', 0) > 0:                         # vách nghiêng: mỗi tảng dịch gần như cứng theo độ cao tâm tảng -> bớt kéo dài
            eg = np.empty(len(me.edges) * 2, int); me.edges.foreach_get('vertices', eg); eg = eg.reshape(-1, 2); lab_ = np.arange(n)
            for _ in range(200):
                m_ = np.minimum(lab_[eg[:, 0]], lab_[eg[:, 1]]); old_ = lab_.copy(); np.minimum.at(lab_, eg[:, 0], m_); np.minimum.at(lab_, eg[:, 1], m_)
                lab_ = lab_[lab_]
                if (lab_ == old_).all(): break
            u_, inv_ = np.unique(lab_, return_inverse=True); lm = np.bincount(inv_, ln) / np.bincount(inv_)
            ln = C['lean_rigid'] * lm[inv_] + (1 - C['lean_rigid']) * ln
        if C.get('lean_max_deg'):                                         # chặn độ xô lệch: tối đa lean_max_deg so với phương đứng (góc dốc / độ lùi đo sai -> không thành tấm phẳng)
            ln = np.clip(ln, 0, np.maximum(zw - gf, 0) * math.tan(math.radians(C['lean_max_deg'])))
    else:                                                                 # bậc: ngả nhẹ vào sườn (một phần độ lùi của sườn)
        hv = np.interp(s, SG, H); zb0 = np.interp(s, SG, z0)
        ln = C['tier_lean_frac'] * np.maximum(df_at(s, np.minimum(zw, C['face_top_frac'] * hv)) - df_at(s, np.minimum(zb0, C['face_top_frac'] * hv)), 0)
    nv = at_s(NO, s); nv /= np.linalg.norm(nv, axis=1, keepdims=True)
    xy = at_s(E, s) + nv * (-P[:, 1] + out - fv - ln)[:, None]
    me.vertices.foreach_set('co', np.c_[xy, zw].ravel()); me.update()
    return dict(kx=round(kx, 3), ky=round(ky, 2), ratio_clamped_pct=round(100 * clamp, 1), fe=fe, f=f)
seed = C['seed']
for pi, (a, b, steep) in enumerate(pieces):
    r = np.arange(max(0, a - ovn), min(NS - 1, b + ovn) + 1); Hm = float(H[r].mean())
    lean_g = (not steep) and C.get('gentle_mode', 'tiers') == 'lean'           # dốc thoải -> 1 vách nghiêng theo sườn (không xếp bậc)
    nm_ = 'dung' if steep else ('nghieng' if lean_g else 'bac'); steep = steep or lean_g
    if steep: tiers = [(np.zeros(NS), HW.copy())]
    else:
        k = int(np.clip(round(Hm / C['tier_h_m']), 2, C['tiers_max'])); tiers = [(H * t / k, H * (t + 1) / k) for t in range(k)]
    for ti, (z0, z1) in enumerate(tiers):
        out = C['out_m'] if steep else C['tier_out_m']; over = 0.0 if steep or ti == len(tiers) - 1 else C['tier_overlap_m']
        hgen = float((z1[r] - z0[r]).mean()) + C['lip_m'] + over
        L_need = float(np.linalg.norm(np.diff(E[r], axis=0), axis=1).sum())
        o, nr = gen_wall(L_need, hgen, seed, f"{C.get('name_prefix', 'FW')}_{pi:02d}_{nm_}{ti}"); seed += 7
        q = place(o, r, z0, z1, steep, out, over, lean_g)
        info.append(dict(name=o.name, steep=steep, s=[round(SG[r[0]], 1), round(SG[r[-1]], 1)], rocks=nr, h_gen=round(hgen, 2),
                         tris=sum(len(p_.vertices) - 2 for p_ in o.data.polygons), **{k_: v_ for k_, v_ in q.items() if k_ not in ('fe', 'f')}))
        TIERS.append(dict(r=r, f=q['f'], z1=z1, out=out, fe=q['fe'], steep=steep))
bpy.data.collections.remove(tmp)
tk(f'3) sinh + uốn vách ({len(info)} vách)')

# ---------- 3b) địa hình bám đỉnh vách + khía chữ V chỗ khe giữa các đỉnh ----------
# Đỉnh vách (crest) theo s: độ cao cao nhất của đá và vị trí lưng đỉnh dc. Mép cao nguyên:
#  - kéo ra ngoài tới ngay sau đỉnh đá (dc - tuck) -> cỏ bám vào đỉnh, không lộ mặt đất bên trong;
#  - hạ xuống theo đường đỉnh: z <= crest - drop + (d - dc) * k_in -> chỗ có đỉnh giữ nguyên, chỗ khe thành hố chóp ngược (xói mòn).
from lib import hexc
LP = C['lip']; EX_, EY_ = np.ascontiguousarray(E[:, 0]), np.ascontiguousarray(E[:, 1])
def near_toe(xy, ch=2048):                                                # chỉ số điểm chân gần nhất: dò thẳng bằng numpy theo từng khối (thay KDTree.find từng điểm)
    xy = np.asarray(xy, float).reshape(-1, 2); ii = np.empty(len(xy), int)
    for a in range(0, len(xy), ch):
        q = xy[a:a + ch]; ii[a:a + ch] = ((q[:, 0:1] - EX_) ** 2 + (q[:, 1:2] - EY_) ** 2).argmin(1)
    return ii
def sd_of(xy):                                                            # (s, d) của điểm: d dương = vào trong cao nguyên
    xy = np.asarray(xy, float).reshape(-1, 2); ii = near_toe(xy); rel = xy - E[ii]
    return np.clip(SG[ii] + (rel * TG[ii]).sum(1), 0, SG[-1]), -(rel * NO[ii]).sum(1)
WV, WFACES, b0_ = [], [], 0
for o in FW.objects:
    v_, f_ = mesh_np(o.data, b0_); WV.append(v_); WFACES += f_; b0_ += len(v_)
WV = np.vstack(WV)
ws, wd = sd_of(WV[:, :2]); wb = np.clip(np.round(ws / st).astype(int), 0, NS - 1)
nzb = int(np.ceil(H.max() + 3)); zb_ = np.clip(WV[:, 2].astype(int), 0, nzb - 1)
WF = np.full((NS, nzb), 1e9); np.minimum.at(WF, (wb, zb_), wd)              # mặt trước đá: d nhỏ nhất theo (s, tầng cao 1 m)
WF[WF > 1e8] = np.nan; we = max(3, int(LP['env_m'] / st)) | 1; ENV = np.full_like(WF, np.nan)
from numpy.lib.stride_tricks import sliding_window_view as swv
for k in range(nzb):
    col = WF[:, k]; ok = ~np.isnan(col)
    if ok.sum() < 2: continue
    col = np.interp(np.arange(NS), np.flatnonzero(ok), col[ok]); WF[:, k] = np.where(ok, WF[:, k], 1e9)
    ENV[:, k] = smooth(swv(np.pad(col, we // 2, mode='edge'), we).min(1), we)  # đường bao mặt trước (lấp qua các rãnh)
TGT = np.fmin(WF, ENV + LP['slot_depth_m']) + LP['inset_m']               # mặt đất lùi sau mặt đá inset; ở rãnh: sau đường bao slot_depth + inset
for k in range(nzb):
    bad = np.isnan(TGT[:, k])
    if bad.all(): TGT[:, k] = 1e9
    elif bad.any(): TGT[bad, k] = np.interp(np.flatnonzero(bad), np.flatnonzero(~bad), TGT[~bad, k])
def tgt_at(s_, z_): return bil(TGT, s_ / st, np.clip(z_, 0, nzb - 1))
ttop = tgt_at(SG, H - .5)                                                 # mặt trước ở dải đỉnh
front = wd < tgt_at(ws, WV[:, 2]) - .05                                    # chỉ đá NẰM TRƯỚC mặt đất (tảng lót bị chôn không tính là đỉnh)
crest = np.full(NS, -1e9); np.maximum.at(crest, wb[front], WV[front, 2]); has = crest > 0
if has.any(): crest[~has] = np.interp(np.flatnonzero(~has), np.flatnonzero(has), crest[has])
cw = LP['crest_min_bins'] | 1; crest = smooth(swv(np.pad(crest, cw // 2, mode='edge'), cw).min(1), 3)   # lấy đỉnh THẤP nhất lân cận -> đất không nhô quá đỉnh đá
dtop = df_at(SG, .98 * H)
P = np.empty(NV * 3); PM.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
vs, vd = sd_of(P[:, :2]); Hv, cv, dtv, ttv = (np.interp(vs, SG, a_) for a_ in (H, crest, dtop, ttop))
dd = vd - dtv; stp = np.interp(vs, SG, lab.astype(float)) > .5
stp = stp | (P[:, 2] > np.interp(vs, SG, H) - LP['gentle_band_m'])          # đoạn bậc: chỉ sửa dải đỉnh (bậc trên cùng), giữ gờ cỏ các bậc dưới
wmv = np.interp(vs, SG, (cls > 0).astype(float)) > .5                       # chỉ sửa mép ở chỗ có vách
inb = (P[:, 2] > .3) & (vd > LP['min_d_m'] - 1) & (dd < LP['band_m']) & stp & wmv
def ss_(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
face = inb & (dd < .3) & (P[:, 2] < Hv - .3)                              # mặt vách đất: kéo ra tới ngay sau mặt đá cùng độ cao
tz = tgt_at(vs, P[:, 2]); newd = np.where(face, np.minimum(vd, np.maximum(tz, LP['min_d_m'])), vd)
# bám đỉnh theo MẶT NGANG: dải trên cùng của mặt đất (mép đỉnh + phần mặt vách sát đỉnh) giữ nguyên độ cao, kéo ngang ra ngoài
# tới khi chạm mặt đá thì dừng (tia ngang trên các vách). Không chạm đá trong ext_max_m -> là rãnh -> khía chữ V.
wbvh = BVHTree.FromPolygons(WV.tolist(), WFACES)
nv_ = at_s(NO, vs); nv_ /= np.linalg.norm(nv_, axis=1, keepdims=True)
hugv = inb & (P[:, 2] > Hv - LP['hug_depth_m']) & (dd < LP['hug_back_m'])
hit_d = np.full(NV, np.nan); tk(f'3b) sd_of địa hình + mép ({NV} đỉnh)')
hi_ = np.flatnonzero(hugv); zc_ = np.minimum(P[hi_, 2], Hv[hi_] - .05); dl_ = LP['ext_max_m'] + np.maximum(dd[hi_], 0)   # tính sẵn, vòng lặp chỉ còn bắn tia
rcw_ = wbvh.ray_cast
for i, x_, y_, z_, nx_, ny_, dl in zip(hi_.tolist(), P[hi_, 0].tolist(), P[hi_, 1].tolist(), zc_.tolist(), nv_[hi_, 0].tolist(), nv_[hi_, 1].tolist(), dl_.tolist()):
    h = rcw_(Vector((x_, y_, z_)), Vector((nx_, ny_, 0)), dl)
    if h[0] is not None: hit_d[i] = h[3]
tk(f'3b) tia ngang bám đỉnh ({len(hi_)} tia)')
ok = ~np.isnan(hit_d); newd = np.where(ok, vd - np.maximum(np.nan_to_num(hit_d) - LP['touch_m'], 0), newd)   # dừng ngay khi chạm đá
# làm mượt lượng kéo ngang giữa các đỉnh kề nhau (cạnh lưới) -> hết tam giác dài nhọn; chỉ được giảm, không đẩy sâu vào đá
sh0 = vd - newd; sh = sh0.copy(); eg = np.empty(len(PM.edges) * 2, int); PM.edges.foreach_get('vertices', eg); eg = eg.reshape(-1, 2)
cnt = np.bincount(eg.ravel(), minlength=NV) + 1.0
for _ in range(LP['shift_smooth_it']):
    acc = sh + np.bincount(eg[:, 0], weights=sh[eg[:, 1]], minlength=NV) + np.bincount(eg[:, 1], weights=sh[eg[:, 0]], minlength=NV)   # = np.add.at nhưng nhanh hơn
    sh = np.minimum(acc / cnt, sh0)
newd = vd - sh
P2 = P.copy(); P2[:, :2] += nv_ * (vd - newd)[:, None]
gap = inb & ~ok & (cv < Hv - LP['notch_min_m'])                             # rãnh (không có đỉnh chặn): khía chữ V hẹp, vào trong cao dần
zt = cv - LP['drop_m'] + np.maximum(newd - ttv, 0) * LP['k_in']
cut = gap & (P[:, 2] > Hv - LP['notch_max_m']); P2[cut, 2] = np.minimum(P2[cut, 2], np.maximum(zt[cut], Hv[cut] - LP['notch_max_m']))
# nâng mặt cỏ lên nối vào đỉnh CAO NHẤT của vách tại vị trí đó, rồi dốc mượt (smoothstep) trở về độ cao H vào trong ramp_m
pk = np.full(NS, -1e9); np.maximum.at(pk, wb[front], WV[front, 2]); hp = pk > 0
if hp.any(): pk[~hp] = np.interp(np.flatnonzero(~hp), np.flatnonzero(hp), pk[hp])
pw = max(3, int(LP['peak_win_m'] / st)) | 1; pk = smooth(swv(np.pad(pk, pw // 2, mode='edge'), pw).max(1), pw)
gb = np.zeros(NS); gb[np.clip(np.round(vs[cut] / st).astype(int), 0, NS - 1)] = 1   # chỗ có khía chữ V
gf = max(3, int(LP['gap_fade_m'] / st)) | 1; gb = smooth(swv(np.pad(gb, gf // 2, mode='edge'), gf).max(1), gf)
rise = np.clip(np.interp(vs, SG, pk) - LP['sink_below_m'] - Hv, -LP['sink_below_m'], LP['rise_max_m'])   # cỏ thấp hơn đỉnh đá sink_below_m -> đá trồi lên xuyên qua cỏ * (1 - np.clip(np.interp(vs, SG, gb), 0, 1))   # nâng mờ dần về 0 quanh khía -> không răng cưa
din = np.maximum(newd - dtv, 0); wr = ss_(LP['ramp_m'], 0, din)             # 1 ở mép đỉnh -> 0 sau ramp_m
zw = ss_(Hv - LP['hug_depth_m'], Hv - .05, P2[:, 2])                        # mặt trên nâng đủ, dải mặt vách sát đỉnh nâng dần
up = (vd > LP['min_d_m'] - 1) & ~cut & (din < LP['ramp_m']) & wmv
P2[up, 2] += (rise * wr * zw)[up]
cap_ = np.maximum(P[:, 2], np.interp(vs, SG, pk) - LP['sink_below_m']); P2[up, 2] = np.minimum(P2[up, 2], cap_[up])   # không bao giờ cao hơn đỉnh đá gần nhất (H đo thấp ở góc dốc -> từng nâng vọt)
shd = LP['shoulder_h_m'] * (1 - np.clip(din / LP['shoulder_m'], 0, 1)) ** 2   # vai bo tròn: mép cỏ cong dần xuống, không gãy góc
P2[up, 2] -= (shd * zw)[up]
PM.vertices.foreach_set('co', P2.ravel()); PM.update()
moved = np.linalg.norm(P2 - P, axis=1) > .02
Nn = np.empty(NV * 3); PM.vertices.foreach_get('normal', Nn); Nz = Nn.reshape(-1, 3)[:, 2]
c_ = np.empty(NV * 4); PM.color_attributes['Col'].data.foreach_get('color', c_); c_ = c_.reshape(-1, 4)
fn = np.empty(len(PM.polygons) * 3); PM.polygons.foreach_get('normal', fn); fz = fn.reshape(-1, 3)[:, 2]
lt = np.empty(len(PM.loops), int); PM.loops.foreach_get('vertex_index', lt); lp_ = np.empty(len(PM.polygons), int); PM.polygons.foreach_get('loop_total', lp_)
fzv = np.ones(NV); np.minimum.at(fzv, lt, np.repeat(fz, lp_))               # Nz nhỏ nhất của các mặt kề đỉnh -> sườn dốc tô đất trọn mặt
near = (P2[:, 2] > .3) & (dd < 2 * LP['band_m'])                         # cả mặt dốc gần mép (kể cả góc vách) -> đất
k_ = ss_(.8, .55, np.minimum(Nz, fzv)) * (moved | inb | near)
k_ = np.maximum(k_, ss_(LP['soil_m'], 0, din) * LP['soil_amt'] * up)      # cỏ chuyển dần sang đất ở sát mép
nc = np.array(hexc(LP['notch_color'])[:3]); nl = np.array(hexc(LP['shade_color'])[:3])
sun = next((o_ for o_ in T.objects if o_.type == 'LIGHT' and o_.data.type == 'SUN'), None)   # mặt quay lưng mặt trời -> đất sáng hơn, đỡ tối
if sun is not None:
    Ld = -np.array(sun.matrix_world.to_quaternion() @ Vector((0, 0, -1))); sh_ = ss_(.1, -.3, Nn.reshape(-1, 3) @ Ld) * LP['shade_lift']
    nc = nc[None, :] * (1 - sh_[:, None]) + nl[None, :] * sh_[:, None]
c_[:, :3] = c_[:, :3] * (1 - k_[:, None]) + nc * k_[:, None]; PM.color_attributes['Col'].data.foreach_set('color', c_.ravel())
LIPST = dict(verts_moved=int(moved.sum()), max_shift_m=round(float((vd - newd).max()), 2), max_cut_m=round(float((P[:, 2] - P2[:, 2]).max()), 2))
tk('3b) sửa mép + tô màu địa hình')

# ---------- 4) đo khe theo kiểu đoạn: tia ngang từ ngoài vào trong dải chiều cao của từng bậc; chạm mặt đất cao nguyên = khe ----------
dg = T.view_layers[0].depsgraph; dg.update(); hitw = np.zeros(NS); hitp = np.zeros(NS); hitf = np.zeros(NS)
ENVF = np.where(np.isnan(ENV), 1e9, ENV)
for t in TIERS:
    for i in t['r'][::2]:
        foot = t['f'][i] - t['fe'] - t['out']; z0 = ground_at(np.array([SG[i]]), np.array([foot]))[0]
        for z in np.linspace(z0 + .15, t['z1'][i] - .3, 8 if t['steep'] else 4):
            o_ = E[i] + NO[i] * (8 - foot); h, loc, nrm, ix, ob, _ = T.ray_cast(dg, Vector((o_[0], o_[1], z)), Vector((-NO[i][0], -NO[i][1], 0)))
            if h and ob.name.startswith(C.get('name_prefix', 'FW') + '_'): hitw[i] += 1
            elif h and ob.name.startswith(C['plateau']):
                hs_, hd_ = sd_of(np.array([[loc.x, loc.y]]))
                if hd_[0] > bil(ENVF, hs_ / st, np.array([loc.z]))[0] + C['deep_m']: hitp[i] += 1     # hố sâu: đất lộ sâu sau mặt đá
                else: hitf[i] += 1                                                                   # đất lấp sát mặt đá (chủ ý)
GAPS = {}
for nm, x0, x1 in C.get('features', []):
    m = (E[:, 0] >= x0) & (E[:, 0] <= x1); GAPS[nm] = round(100 * hitp[m].sum() / max(hitw[m].sum() + hitp[m].sum() + hitf[m].sum(), 1), 2)
for nm, cv_ in (('lop_dung', 2), ('lop_nghieng', 1)):
    m = cls == cv_; GAPS[nm] = round(100 * hitp[m].sum() / max(hitw[m].sum() + hitp[m].sum() + hitf[m].sum(), 1), 2)
GAPS['toan_bo'] = round(100 * hitp.sum() / max(hitw.sum() + hitp.sum() + hitf.sum(), 1), 2)
GAPS['holes_x'] = sorted(set(round(float(x_)) for x_ in E[hitp > 0, 0]))
GAPS['dat_lap_sat_pct'] = round(100 * hitf.sum() / max(hitw.sum() + hitp.sum() + hitf.sum(), 1), 2)
tk('4) đo khe')

# ---------- 4b) rải cỏ (mô hình kit Quaternius CC0) trên mặt phẳng đỉnh cao nguyên; tránh dải mép và đỉnh vách ----------
GR = C['grass']; GST = dict(clumps=0, tris=0)
og = bpy.data.collections.get(C.get('grass_coll', 'FW_Grass'))
if og:
    for o in list(og.objects): bpy.data.objects.remove(o)
    bpy.data.collections.remove(og)
if GR['density_per_m2'] > 0:
    GC = bpy.data.collections.new(C.get('grass_coll', 'FW_Grass')); T.collection.children.link(GC)
    KIT = os.path.join(os.path.dirname(ROOT), 'assets', 'quaternius_nature', 'glTF'); MESHES = []
    for nm in GR['models']:
        me_ = bpy.data.meshes.get('FWG_' + nm)
        if me_ is None:
            before = set(bpy.data.objects)
            with lib.ovr(win, scene=T): bpy.ops.import_scene.gltf(filepath=os.path.join(KIT, nm + '.gltf'))
            new = [o for o in bpy.data.objects if o not in before]; src = next(o for o in new if o.type == 'MESH')
            me_ = src.data; me_.name = 'FWG_' + nm; me_.use_fake_user = True
            for o in new: bpy.data.objects.remove(o)
        MESHES.append(me_)
    MTRI = [sum(len(p_.vertices) - 2 for p_ in m_.polygons) for m_ in MESHES]   # số tam giác mỗi mẫu cỏ: đếm 1 lần, không đếm lại mỗi cụm
    rng = np.random.default_rng(GR['seed']); Hmin = float(H.min())
    fn = np.empty(len(PM.polygons) * 3); PM.polygons.foreach_get('normal', fn); fn = fn.reshape(-1, 3)
    fc = np.empty(len(PM.polygons) * 3); PM.polygons.foreach_get('center', fc); fc = fc.reshape(-1, 3)
    fa = np.empty(len(PM.polygons)); PM.polygons.foreach_get('area', fa)
    fs, fd = sd_of(fc[:, :2]); top_ = (fn[:, 2] > .9) & (fc[:, 2] > .7 * Hmin) & (fd - np.interp(fs, SG, dtop) > GR['edge_exclude_m'])
    ids = np.flatnonzero(top_); cnt_ = rng.poisson(fa[ids] * GR['density_per_m2'])
    pts = np.repeat(fc[ids], cnt_, axis=0); pts[:, :2] += rng.uniform(-.35, .35, (len(pts), 2))   # rải trong ô (lưới 0.5 m)
    x_, y_ = pts[:, 0], pts[:, 1]; nz_ = np.sin(x_ * .21 + 1.3) * np.sin(y_ * .17 + .4) + .6 * np.sin((x_ + y_) * .09)   # cụm, chừa khoảng trống
    pts = pts[nz_ > GR['cluster_cut']]
    keep = []; fnr_ = wbvh.find_nearest; wcl_ = GR['wall_clear_m']
    for p in pts.tolist():
        loc_, _, _, dist_ = fnr_(Vector(p))
        if loc_ is None or dist_ > wcl_: keep.append(p)
    tk(f'4b) lọc cỏ gần vách ({len(pts)} điểm)')
    dz_ = Vector((0, 0, -1)); pl_ = C['plateau']
    for k, p in enumerate(keep):
        hz = T.ray_cast(dg, Vector((p[0], p[1], p[2] + 3)), dz_)
        if not hz[0] or not hz[4].name.startswith(pl_): continue
        mi_ = int(rng.integers(len(MESHES))); me_ = MESHES[mi_]; o = bpy.data.objects.new(f'FWG_{k:05d}', me_); GC.objects.link(o)
        o.location = hz[1]; o.rotation_euler = (0, 0, float(rng.uniform(0, 6.283))); o.scale = (float(rng.uniform(*GR['scale'])),) * 3
        GST['clumps'] += 1; GST['tris'] += MTRI[mi_]
tk('4b) rải cỏ')

# ---------- 5) ảnh + lưu ----------
win.scene = T; cam = T.camera; cd = cam.data
def shoot(tag, loc, tgt, lens):
    cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens
    T.render.filepath = os.path.join(OUT, f'{C["tag"]}_{tag}.png')
    with lib.ovr(win, scene=T): bpy.ops.render.render(write_still=True, scene=T.name)
for tag, loc_, tgt_, lens in C.get('shots_xyz', []): shoot(tag, loc_, tgt_, lens)
for tag, x, dist, hz, lens in C.get('shots', []):
    i = int(np.argmin(np.abs(E[:, 0] - x))); p = E[i] + NO[i] * dist; q = E[i] - NO[i] * 2
    shoot(tag, (p[0], p[1], hz), (q[0], q[1], H[i] * .45), lens)
shoot('game', *C.get('game_shot', [(0, -80, 70), (0, 4, 2), 30]))
DST = os.path.join(os.path.dirname(ROOT), 'assets', 'terrain_test')
bpy.data.libraries.write(os.path.join(DST, C.get('save_blend', 'terrain2_with_walls.blend')), set(T.collection.all_objects) - {cam} | {FW, bpy.data.collections[C.get('terrain_coll', 'TT_Terrain')], T},
                         path_remap='RELATIVE_ALL', fake_user=True, compress=True)
json.dump(dict(lip=LIPST, grass=GST, pieces=len(pieces), steep_runs=sum(1 for p_ in pieces if p_[2]), gap_pct=GAPS, walls=info,
               angle_deg=[round(float(a_), 1) for a_ in ANG[::10]]),
          open(os.path.join(OUT, C.get('json', 'fw_walls.json')), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
tk('5) ảnh + lưu')
print('FW done', GAPS)
