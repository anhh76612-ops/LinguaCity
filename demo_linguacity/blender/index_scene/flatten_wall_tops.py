# flatten_wall_tops: chạy SAU fit_walls (vd fit_walls_tt2_all). Kiểu "mesa": đỉnh vách đá vạt phẳng ngang mặt đất, cỏ phủ tới mép vực.
# 1) Cắt phẳng: mỗi đỉnh (vertex) của vách cao hơn mặt đỉnh địa hình gần nó (max z các điểm mặt-ngang trong bán kính radius_m)
#    bị hạ xuống bằng mặt đó (trừ offset_m). Toạ độ gốc lưu ở thuộc tính 'pre_flat_co' -> chạy lại không cắt chồng.
# 2) Shader theo độ dốc: chèn vào vật liệu vách nhánh node Geometry.Normal.z -> Map Range (smoothstep) -> trộn màu đá với màu top_a/top_b
#    (+ noise) -> mặt ngang (đỉnh vừa cắt, phần nắp cỏ không che) thành đất, mặt đứng giữ đá. Node đặt label 'FWT' để chạy lại thay thế.
import bpy, os, json, math
import numpy as np
from mathutils import Vector, kdtree
import lib
from lib import hexc, OUT, ROOT

C = json.load(open(os.path.join(ROOT, globals().get('FWT_CFG', 'flatten_wall_tops_config.json')), encoding='utf-8'))
T = bpy.data.scenes[C['scene']]; win = lib.WIN()

# ---------- 1) mặt đỉnh địa hình: điểm có pháp tuyến gần thẳng đứng ----------
pts = []; cols = []
for o in T.objects:
    if o.type != 'MESH' or not any(o.name.startswith(p) for p in C['terrain']): continue
    me = o.data; n = len(me.vertices); co = np.empty(n * 3); nr = np.empty(n * 3)
    me.vertices.foreach_get('co', co); me.vertices.foreach_get('normal', nr); M = np.array(o.matrix_world)
    co = co.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; nz = (nr.reshape(-1, 3) @ M[:3, :3].T)[:, 2]
    cl = np.empty(n * 4); me.color_attributes['Col'].data.foreach_get('color', cl)
    pts.append(co[nz > C['top_nz']]); cols.append(cl.reshape(-1, 4)[nz > C['top_nz']])
TOP = np.vstack(pts); TCOL = np.vstack(cols); kd = kdtree.KDTree(len(TOP))
for i, p in enumerate(TOP): kd.insert((p[0], p[1], 0.0), i)
kd.balance()

# ---------- 2) cắt phẳng đỉnh vách ----------
R = C['radius_m']; off = C['offset_m']; st = {}
walls = [o for cn in C['walls'] if cn in bpy.data.collections for o in bpy.data.collections[cn].objects if o.type == 'MESH']
for o in walls:
    me = o.data; n = len(me.vertices); co = np.empty(n * 3)
    if 'pre_flat_co' in me.attributes: me.attributes['pre_flat_co'].data.foreach_get('vector', co)
    else: me.vertices.foreach_get('co', co); me.attributes.new('pre_flat_co', 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', co)
    M = np.array(o.matrix_world); Mi = np.linalg.inv(M); W = co.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
    zt = np.full(n, np.nan)
    for i, (x, y, _) in enumerate(W):
        hits = kd.find_range((x, y, 0.0), R)
        if hits: zt[i] = TOP[[h[1] for h in hits], 2].max()
    cut = ~np.isnan(zt) & (W[:, 2] > zt - off); W[cut, 2] = zt[cut] - off
    L = W @ Mi[:3, :3].T + Mi[:3, 3]; me.vertices.foreach_set('co', L.ravel()); me.update()
    st[o.name] = int(cut.sum())

# ---------- 2b) nắp mép vực 2 lớp: CỎ (màu lấy đúng từ địa hình) phủ tới cover_frac của dải đỉnh đá (tính từ phía sau, không chìa ra),
#      mép ngoài gập xuống thành dải ĐẤT dày soil_m (2 tông, dày mỏng theo noise), đáy dải giấu vào đá.
#      Mỗi mẫu s trên đường chân: lấy các đỉnh vách sát đỉnh (crest) -> độ vươn xa nhất ra trước f_out và độ cao nắp z_cap.
SK = C.get('skirt', {}); RNG = np.random.default_rng(SK.get('seed', 5))
def nsm(a, k):                                                            # trung bình trượt (giữ mép)
    k = max(1, int(k)); q = np.pad(a, k, mode='edge'); c = np.cumsum(np.r_[0, q]); return (c[2 * k + 1:] - c[:-2 * k - 1]) / (2 * k + 1)
def nmx(a, k):                                                            # lọc max trượt
    k = max(1, int(k)); q = np.pad(a, k, mode='edge'); return np.max(np.lib.stride_tricks.sliding_window_view(q, 2 * k + 1), axis=1)
TM = bpy.data.materials.get('TT_VCol'); tcol = next(o for o in T.objects if o.name.startswith(C['terrain'][0])).users_collection[0]   # collection thật của địa hình (tên có thể bị đánh số .001)
for job in SK.get('jobs', []):
    old_ = bpy.data.objects.get(job['name'])
    if old_: me_ = old_.data; bpy.data.objects.remove(old_); bpy.data.meshes.remove(me_)
    TS = json.load(open(os.path.join(OUT, job['stats']), encoding='utf-8')); E0 = np.array(TS[job['toe_key']], float)
    S0 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(E0, axis=0), axis=1))]; ds = SK['step_m']; SG = np.arange(0, S0[-1], ds); NS = len(SG)
    E = np.c_[np.interp(SG, S0, E0[:, 0]), np.interp(SG, S0, E0[:, 1])]; TG = np.gradient(E, SG, axis=0); TG /= np.linalg.norm(TG, axis=1, keepdims=True)
    NO = np.c_[TG[:, 1], -TG[:, 0]]
    ke = kdtree.KDTree(NS)
    for i, p in enumerate(E): ke.insert((p[0], p[1], 0.0), i)
    ke.balance()
    ZC = np.full(NS, -1e9); FO = np.full(NS, -1e9); WW = []
    for o in bpy.data.collections[job['walls']].objects:
        me = o.data; co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co); M = np.array(o.matrix_world)
        WW.append(co.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3])
    WW = np.vstack(WW); bi = np.array([ke.find((x, y, 0.0))[1] for x, y, _ in WW])
    np.maximum.at(ZC, bi, WW[:, 2]); zc_ = nmx(ZC, SK['win_m'] / ds)
    crest = WW[:, 2] >= zc_[bi] - SK['crest_band_m']; f_ = np.einsum('ij,ij->i', WW[:, :2] - E[bi], NO[bi])
    np.maximum.at(FO, bi[crest], f_[crest]); FB = np.full(NS, 1e9); np.minimum.at(FB, bi[crest], f_[crest])   # mép trước / mép sau dải đỉnh đá
    ok = (ZC > -1e8) & (FO > -1e8); idx = np.arange(NS)
    if ok.sum() < 4: continue
    FO = np.interp(idx, idx[ok], FO[ok]); ZC = np.interp(idx, idx[ok], ZC[ok]); FB = np.interp(idx, idx[ok], FB[ok])
    run_ok = ok.copy(); g = int(SK['gap_fill_m'] / ds); a = None
    for i in range(NS + 1):
        if i < NS and not ok[i]: a = i if a is None else a; continue
        if a is not None and (i - a) <= g and a > 0 and i < NS: run_ok[a:i] = True
        a = None
    FO = nsm(nmx(FO, SK['win_m'] / ds), SK['smooth_m'] / ds); FB = nsm(FB, SK['smooth_m'] / ds)
    FE = FB + SK['cover_frac'] * (FO - FB)                                  # mép nắp: chỉ che cover_frac đỉnh đá tính từ phía sau -> nửa trước lộ đá
    ZT = np.full(NS, np.nan)                                                # độ cao NẮP = mặt đất phía sau mép (không theo đỉnh đá -> liền cỏ, ngang đều; đá thấp thì dải đất che)
    for i in range(NS):
        q = E[i] - NO[i] * SK['ground_back_m']; h_ = kd.find_range((q[0], q[1], 0.0), SK['ground_r_m'])
        if h_: ZT[i] = TOP[[x[1] for x in h_], 2].max()
    zok = ~np.isnan(ZT); ZT = np.interp(idx, idx[zok], ZT[zok]) if zok.any() else ZC
    ZR = nsm(ZC, SK['smooth_m'] / ds)                                       # độ cao đỉnh đá (sau khi cắt phẳng)
    ZC = nsm(ZT, SK['smooth_m'] / ds) + SK['lift_m']
    # chỗ đá thấp hơn nắp > notch_drop_m: gọt mép nắp lùi vào hình chữ V, lấp bằng CHÓP TAM GIÁC NGƯỢC 3 mặt (đáy = lỗ trên nắp, đỉnh = đỉnh đá thấp)
    ZE = np.full(NS, -1e9); me_ = np.abs(f_ - FE[bi] - SK['edge_probe_m'][0]) < SK['edge_probe_m'][1]   # đỉnh đá NGAY TẠI mép nắp (không lấy tảng cao phía sau)
    np.maximum.at(ZE, bi[me_], WW[me_, 2]); ZE = np.where(ZE > -1e8, ZE, ZC - 1.0); ZR = np.minimum(ZR, ZE)   # không có đá ở mép = khe -> thấp
    low = run_ok & (ZR < ZC - SK['notch_drop_m']); RET = np.zeros(NS); NOTCH = []
    a = None
    for i in range(NS + 1):
        if i < NS and low[i]: a = i if a is None else a; continue
        if a is not None and i - a >= 3:
            n_ = max(1, math.ceil((i - a) * ds / SK['notch_max_w_m'])); cuts = np.linspace(a, i - 1, n_ + 1).astype(int)
            for q in range(n_):
                a_, b_ = int(cuts[q]), int(cuts[q + 1]); c_ = (a_ + b_) // 2; hf = max(c_ - a_, b_ - c_, 1)
                dp = min(SK['notch_depth_k'] * (b_ - a_) * ds, SK['notch_depth_max_m'], FE[c_] + SK['inner_m'] - 1.0)
                for j in range(a_, b_ + 1): RET[j] = max(RET[j], dp * (1 - abs(j - c_) / hf))
                NOTCH.append((a_, b_, c_, dp))
        a = None
    FE = FE - RET
    dz_ = ZC - ZR; print(f"[fwt] {job['name']}: chóp {len(NOTCH)}, chênh nắp-đá (m) p50 {np.percentile(dz_[run_ok], 50):.2f} p90 {np.percentile(dz_[run_ok], 90):.2f} max {dz_[run_ok].max():.2f}", [(round(float(E[c_][0]), 1), round(float(E[c_][1]), 1), round(float(ZC[c_] - ZR[c_]), 1)) for _, _, c_, _ in NOTCH], flush=True)
    nz = np.interp(SG, np.linspace(0, SG[-1], 12), RNG.random(12)); TH = SK['soil_m'][0] + (SK['soil_m'][1] - SK['soil_m'][0]) * nsm(nz, 4 / ds)
    # các hàng (khoảng ra trước f, hạ z, kiểu tô): trong -> mặt cỏ -> mép nắp (hạ nhẹ, bo) -> đất thụt vào dưới mép -> chìm vào đá
    rows = [(lambda i: -SK['inner_m'], 0, 'g'), (lambda i: FE[i] - .8, 0, 'g'), (lambda i: FE[i] - .15, -.03, 'g'),
            (lambda i: FE[i], -.1, 'g'), (lambda i: FE[i] - .05, -.2, 's1'),
            (lambda i: FE[i] - .25, -1.0, 's2'), (lambda i: FE[i] - .7, -1.4, 's2')]
    V = []; K = []
    for i in range(NS):
        for fx, dz, kd_ in rows:
            dz_ = dz if dz > -.5 else dz * TH[i]                             # hàng đất: hạ theo độ dày dải đất
            p = E[i] + NO[i] * fx(i); V.append((p[0], p[1], ZC[i] + dz_)); K.append(kd_)
    V = np.array(V); nr = len(rows); F = []
    for i in range(NS - 1):
        if not (run_ok[i] and run_ok[i + 1]): continue
        for r in range(nr - 1):
            a0 = i * nr + r; F.append((a0, a0 + 1, a0 + nr + 1, a0 + nr))
    if not F: continue
    v0, v1, v3 = V[F[0][0]], V[F[0][1]], V[F[0][3]]
    if np.cross(v1 - v0, v3 - v0)[2] < 0: F = [f[::-1] for f in F]           # mặt trên quay lên
    for a_, b_, c_, dp in NOTCH:                                            # chóp ngược: quạt từ đỉnh A tới mép chữ V (2 mặt sau) + mặt trước A-mép a-mép b
        A = E[c_] + NO[c_] * (FE[c_] + RET[c_] - .15 * dp); A = np.array((A[0], A[1], min(max(ZR[c_] + .02, ZC[c_] - SK['notch_max_drop_m']), ZC[c_] - .15)))
        ed = [V[j * nr + 3] for j in range(a_, b_ + 1)]                      # hàng mép nắp (hàng 3) dọc chữ V
        Ref = (ed[0] + ed[-1] + V[c_ * nr + 3]) / 3 + np.r_[NO[c_] * 1.0, 1.0]
        tris = [(A, ed[k], ed[k + 1]) for k in range(len(ed) - 1)] + [(A, ed[-1], ed[0])]
        for t in tris:
            b0 = len(V); V = np.vstack([V, np.array(t)]); K += ['s1', 's1', 's1']
            nrm = np.cross(t[1] - t[0], t[2] - t[0]); F.append((b0, b0 + 1, b0 + 2) if nrm @ (Ref - t[0]) > 0 else (b0, b0 + 2, b0 + 1))
    me = bpy.data.meshes.new(job['name']); me.from_pydata(V.tolist(), [], F); me.validate(); me.update(); me.materials.append(TM)
    ob = bpy.data.objects.new(job['name'], me); tcol.objects.link(ob)
    # tô: cỏ = màu địa hình gần nhất (mặt đỉnh); đất 2 tông
    CC = np.empty((len(V), 4)); CC[:, 3] = 1
    for j, (x, y, _) in enumerate(V): CC[j, :3] = TCOL[kd.find((x, y, 0.0))[1], :3]
    K = np.array(K); s1 = np.array(hexc(SK['soil_top'])[:3]); s2 = np.array(hexc(SK['soil_bot'])[:3])
    CC[K == 's1', :3] = s1; CC[K == 's2', :3] = s2
    at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', CC.ravel()); me.color_attributes.active_color = at
    st[job['name']] = len(F)

# ---------- 3) shader theo độ dốc: mặt ngang -> cỏ ----------
SH = C['shader']; done = set()
for o in walls:
    for m in o.data.materials:
        if not m or m.name in done or not m.use_nodes: continue
        done.add(m.name); N_, L_ = m.node_tree.nodes, m.node_tree.links
        bs = next(nd for nd in N_ if nd.type == 'BSDF_PRINCIPLED'); sk = bs.inputs['Base Color']
        src = sk.links[0].from_socket if sk.is_linked else None
        if src is not None and src.node.label == 'FWT':                    # lần chạy trước: lấy lại màu đá gốc (đầu vào A của Mix cũ)
            a_ = src.node.inputs[6]; src = a_.links[0].from_socket if a_.is_linked else None
        for nd in [nd for nd in N_ if nd.label == 'FWT']: N_.remove(nd)
        def nn(t):
            x = N_.new(t); x.label = 'FWT'; return x
        geo = nn('ShaderNodeNewGeometry'); sep = nn('ShaderNodeSeparateXYZ'); L_.new(geo.outputs['Normal'], sep.inputs[0])
        mr = nn('ShaderNodeMapRange'); mr.interpolation_type = 'SMOOTHSTEP'; mr.inputs['From Min'].default_value, mr.inputs['From Max'].default_value = SH['nz_lo'], SH['nz_hi']
        L_.new(sep.outputs['Z'], mr.inputs['Value'])
        nz_ = nn('ShaderNodeTexNoise'); nz_.inputs['Scale'].default_value = SH['noise_scale']; L_.new(geo.outputs['Position'], nz_.inputs['Vector'])   # toạ độ thế giới như noise màu cỏ địa hình
        rp = nn('ShaderNodeValToRGB'); L_.new(nz_.outputs['Fac'], rp.inputs[0]); el = rp.color_ramp.elements
        el[0].position, el[1].position = .42, .6; el[0].color = hexc(SH['top_a']); el[1].color = hexc(SH['top_b'])   # màu mặt phẳng đỉnh đá (phần nắp cỏ không che): đất
        mx = nn('ShaderNodeMix'); mx.data_type = 'RGBA'; L_.new(mr.outputs['Result'], mx.inputs['Factor'])
        if src: L_.new(src, mx.inputs[6])
        else: mx.inputs[6].default_value = sk.default_value
        L_.new(rp.outputs['Color'], mx.inputs[7]); L_.new(mx.outputs[2], sk)

# ---------- 4) ảnh + lưu ----------
win.scene = T; cam = T.camera; cd = cam.data
for tag, loc, tgt, lens in C.get('shots_xyz', []):
    cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens
    T.render.filepath = os.path.join(OUT, f'{C["tag"]}_{tag}.png')
    with lib.ovr(win, scene=T): bpy.ops.render.render(write_still=True, scene=T.name)
if C.get('save_blend'):
    DST = os.path.join(os.path.dirname(ROOT), 'assets', 'terrain_test')
    cols = {bpy.data.collections[c] for c in C['walls'] + C.get('save_colls', []) if c in bpy.data.collections} | {tcol}
    bpy.data.libraries.write(os.path.join(DST, C['save_blend']), set(T.collection.all_objects) - {cam} | cols | {T}, path_remap='RELATIVE_ALL', fake_user=True, compress=True)
print('[fwt] đỉnh bị cắt:', st, 'vật liệu:', sorted(done), flush=True)
