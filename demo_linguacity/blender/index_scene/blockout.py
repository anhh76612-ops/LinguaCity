# BLOCKOUT — khối xám toàn bản đồ index (spec/SPEC-blockout.md). Scene "Blockout".
# Mọi số bố cục nằm trong blockout_config.json. Toạ độ tính theo three.js (x, z); Blender = (x, -z).
import bpy, bmesh, math, os, json
import numpy as np
from mathutils import Vector
import lib
from lib import hexc, OUT, ROOT

CFG = json.load(open(os.path.join(ROOT, 'blockout_config.json'), encoding='utf-8'))
D = lib.load_layout()
nx, nz, st, x0, z0 = D['nx'], D['nz'], D['step'], D['x0'], D['z0']
H0 = np.array(D['h'], dtype=np.float64).reshape(nz, nx)
W = np.array(D['w'], dtype=np.int8).reshape(nz, nx)
WY = np.array(D['wy'], dtype=np.float64).reshape(nz, nx)
SEA = D['seaLevel']
GX, GZ = np.meshgrid(x0 + np.arange(nx) * st, z0 + np.arange(nz) * st)
rng = np.random.default_rng(CFG['seed'])
wet = W > 0

def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def blur(a, n=1):
    for _ in range(n): a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 5
    return a
def chamfer(mask, iters):
    d = np.where(mask, 0, 9999).astype(np.int32)
    for _ in range(iters):
        s = d.copy()
        s[1:] = np.minimum(s[1:], d[:-1] + 1); s[:-1] = np.minimum(s[:-1], d[1:] + 1)
        s[:, 1:] = np.minimum(s[:, 1:], d[:, :-1] + 1); s[:, :-1] = np.minimum(s[:, :-1], d[:, 1:] + 1); d = s
    return d * st
def idx(x, z):
    return int(np.clip(round((z - z0) / st), 0, nz - 1)), int(np.clip(round((x - x0) / st), 0, nx - 1))

# ---------- 1) tầng địa hình ----------
A = CFG['amplify']; TC = CFG['tiers']
Hs = blur(H0, 2); Hs = Hs + sstep(A['from'], A['to'], Hs) * (Hs - A['from']) * A['k']
T = np.digitize(blur(Hs, TC['tier_blur']), TC['thresholds'])                         # 0 bờ, 1 đồng bằng, 2-3 thềm, 4 núi
lv, kv = TC['levels'], TC['keep_variation']
Hn = np.minimum(Hs, TC['thresholds'][0])
for t in (1, 2, 3):
    Hn = np.where(T == t, lv[t] + kv * (Hs - lv[t]), Hn)
Hn = np.where(T == 4, np.maximum(Hs, lv[4]), Hn)
HARD = chamfer(T >= TC['hard_from_tier'], 12) < TC['hard_reach_m']                 # vách đứng chỉ quanh thềm cao / núi
Hn = np.where(HARD, Hn, blur(Hn, TC['soft_blur']))                                 # tầng thấp: chuyển bằng sườn thoải
dwet = chamfer(wet, 24)
PR = sstep(TC['river_protect_m'][0], TC['river_protect_m'][1], dwet)        # sát nước giữ nguyên index
Hn = H0 * (1 - PR) + Hn * PR
tb = np.zeros_like(wet)
tb[1:] |= T[1:] != T[:-1]; tb[:-1] |= T[:-1] != T[1:]; tb[:, 1:] |= T[:, 1:] != T[:, :-1]; tb[:, :-1] |= T[:, :-1] != T[:, 1:]
dtb = chamfer(tb, 16)

# ---------- 2) đường đi: dốc lên xuống giữa tầng (giới hạn độ dốc), cầu qua nước ----------
PATHS = []
for p in CFG['paths']:
    pts = np.array(p['pts'], float); S = []
    for a, b in zip(pts[:-1], pts[1:]):
        n = max(2, int(np.linalg.norm(b - a) / .5))
        S += [a + (b - a) * k / n for k in range(n)]
    S.append(pts[-1]); S = np.array(S)
    PATHS.append(dict(name=p['name'], w=p['width'], S=S))
dpath = np.full(Hn.shape, 1e9); pidx = np.zeros(Hn.shape, int); pown = np.zeros(Hn.shape, int)
for k, P in enumerate(PATHS):
    for i, (sx, sz) in enumerate(P['S']):
        d = np.hypot(GX - sx, GZ - sz); m = d < dpath
        dpath[m] = d[m]; pidx[m] = i; pown[m] = k

# ---------- 3) cây (vị trí trước, để tính ô bị chiếm khi chỉnh độ gồ ghề) ----------
TR = CFG['trees']; TREES = []
cand = np.argwhere((~wet) & (PR > .8) & (dpath > 4) & (dtb > 2.5))
for _ in range(TR['clusters']):
    j, i = cand[rng.integers(len(cand))]
    if T[j, i] <= 2 and rng.random() < .55: continue                       # ưu tiên cụm trên thềm cao / núi
    cx, cz = GX[j, i], GZ[j, i]; mount = T[j, i] >= 3
    for _ in range(int(rng.integers(*TR['per_cluster']))):
        x, z = cx + rng.normal(0, 3), cz + rng.normal(0, 3); jj, ii = idx(x, z)
        if wet[jj, ii] or dpath[jj, ii] < 3: continue
        pine = rng.random() < (TR['pine_share_mountain'] if mount else TR['pine_share_low'])
        TREES.append((x, z, pine, rng.uniform(*(TR['pine_h'] if pine else TR['round_h']))))
TMASK = np.zeros(Hn.shape, bool)
for x, z, _, _ in TREES: TMASK |= np.hypot(GX - x, GZ - z) < 1.2

# ---------- 4) gò / sống đất / chỗ sụt, tự chỉnh biên độ cho ~30% ô xanh ----------
F = CFG['features']; FEAT = np.zeros_like(Hn)
FM = PR * (T <= 3) * (~wet) * sstep(2, 5, dtb * HARD + 9 * (~HARD)) * sstep(3, 6, dpath)
for sx, sz, sr in CFG['zones']['sites']:                                            # giữ mặt bằng cho các vùng xây đã định
    FM = FM * sstep(sr, sr + 6, np.hypot(GX - sx, GZ - sz))
fc = np.argwhere(FM > .5)
def pick():
    j, i = fc[rng.integers(len(fc))]; return GX[j, i], GZ[j, i]
for _ in range(F['bumps']):
    cx, cz = pick(); r, a = rng.uniform(*F['bump_r']), rng.uniform(*F['bump_a'])
    FEAT += a * np.exp(-((GX - cx) ** 2 + (GZ - cz) ** 2) / (r * r))
for _ in range(F['ridges']):
    cx, cz = pick(); th = rng.uniform(0, 3.14); Lg, Wd, a = rng.uniform(*F['ridge_len']), rng.uniform(*F['ridge_wid']), rng.uniform(*F['ridge_a'])
    u = (GX - cx) * np.cos(th) + (GZ - cz) * np.sin(th); v = -(GX - cx) * np.sin(th) + (GZ - cz) * np.cos(th); v = np.where(v > 0, v / .55, v)
    FEAT += a * np.exp(-(u / Lg) ** 2 - (v / Wd) ** 2)
for _ in range(F['sinks']):
    cx, cz = pick(); r, a = rng.uniform(*F['sink_r']), rng.uniform(*F['sink_a'])
    FEAT -= a * (1 - sstep(r * .65, r, np.hypot(GX - cx, GZ - cz)))
FEAT = blur(FEAT, F['feat_blur']) * FM                                              # sống đất mềm, không thành vệt thẳng
C1, C2 = (nz - 1) // 2, (nx - 1) // 2                                     # ô 1 m = 3x3 đỉnh lưới 0,5 m
def cellstack(A_):
    return np.stack([A_[dj:dj + 2 * C1:2, di:di + 2 * C2:2] for dj in range(3) for di in range(3)])
WETC = cellstack(wet).any(0)
def classify(Hx, extra_yellow, extra_red):
    s = cellstack(Hx); dh = s.max(0) - s.min(0)
    c = np.where(dh < .2, 0, np.where(dh < .65, 1, 2))
    c = np.where(cellstack(extra_yellow).any(0), np.maximum(c, 1), c)
    c = np.where(cellstack(extra_red).any(0) | WETC, 2, c)
    return c
LAND = ~WETC
def gfrac(Hx): c = classify(Hx, TMASK, np.zeros_like(wet)); return float(((c == 0) & LAND).sum() / LAND.sum())
AMP = min((abs(gfrac(Hn + a * FEAT) - F['target_green']), a) for a in F['amp_try'])[1]
Hn = Hn + AMP * FEAT

# hồ sơ độ cao theo đường: giới hạn dốc, ghi vào địa hình (trừ ô nước = cầu)
SL = CFG['ramp_max_slope']; BRIDGES = []; RAMPS = 0
for P in PATHS:
    S = P['S']; ij = [idx(x, z) for x, z in S]
    h = np.array([Hn[j, i] for j, i in ij]); w_ = np.array([wet[j, i] for j, i in ij]); t_ = np.array([T[j, i] for j, i in ij])
    land = ~w_
    if land.any():                                                          # cầu: nội suy độ cao hai bờ
        h[w_] = np.interp(np.flatnonzero(w_), np.flatnonzero(land), h[land]) + .4
    for _ in range(3):
        for k in range(1, len(h)): h[k] = np.clip(h[k], h[k - 1] - SL * .5, h[k - 1] + SL * .5)
        for k in range(len(h) - 2, -1, -1): h[k] = np.clip(h[k], h[k + 1] - SL * .5, h[k + 1] + SL * .5)
    P['h'] = h
    tl = t_[land]; RAMPS += int((tl[1:] != tl[:-1]).sum())
    k = 0
    while k < len(w_):                                                      # đoạn qua nước liên tục -> cầu
        if w_[k]:
            e = k
            while e + 1 < len(w_) and w_[e + 1]: e += 1
            a, b = max(k - 2, 0), min(e + 2, len(S) - 1); BRIDGES.append((S[a], S[b], float(max(h[a], h[b]) + .1))); k = e + 1
        else: k += 1
for k, P in enumerate(PATHS):
    m = (pown == k) & (~wet)
    wgt = (1 - sstep(P['w'] / 2, P['w'] / 2 + 2.0, dpath)) * m
    Hn = Hn * (1 - wgt) + P['h'][np.minimum(pidx, len(P['h']) - 1)] * wgt
PATHMASK = dpath < max(P['w'] for P in PATHS) / 2

# ---------- 5) khối vách Hero / Medium dọc ranh giới tầng ----------
CL = CFG['cliffs']
gz_, gx_ = np.gradient(blur(Hn, 2), st)
bpts = np.argwhere(tb & HARD & (PR > .6) & (dpath > CL['path_clear_m']) & (~wet)); rng.shuffle(bpts)
CLIFFS = []
k_ = max(1, int(CL['gap_scale_m'] / st)); GAPN = blur(np.kron(rng.standard_normal((nz // k_ + 2, nx // k_ + 2)), np.ones((k_, k_)))[:nz, :nx], 2 * k_)                       # nhiễu thấp tần: chỗ có vách / chỗ để sườn trống
GAPN = (GAPN - GAPN.min()) / (np.ptp(GAPN) + 1e-9)
def hat(x, z): j, i = idx(x, z); return float(Hn[j, i])
for j, i in bpts:
    g = np.array([gx_[j, i], gz_[j, i]]); gn = np.linalg.norm(g)
    if gn < 1e-3: continue
    n = g / gn; x, z = GX[j, i], GZ[j, i]
    hu = max(hat(x + n[0] * r, z + n[1] * r) for r in (1.5, 2.5, 3.5)); hd = min(hat(x - n[0] * r, z - n[1] * r) for r in (1.5, 2.5, 3.5))
    dh = hu - hd
    if dh < CL['med_min_step'] or GAPN[j, i] < CL['gap_frac']: continue
    hero = dh >= CL['hero_min_step']; w = rng.uniform(*(CL['hero_width'] if hero else CL['med_width']))
    if not hero and dh > CL['med_max_step']: continue                                 # bậc lưng chừng: để sườn dốc, không đặt khối
    sb = rng.uniform(*CL['setback_m']); x, z = x + n[0] * sb, z + n[1] * sb             # lùi / nhô so với ranh, phá hàng thẳng
    if any(math.hypot(x - c['x'], z - c['z']) < CL['spacing'] * (w + c['w']) / 2 for c in CLIFFS): continue
    CLIFFS.append(dict(x=float(x), z=float(z), n=n.tolist(), w=w, d=rng.uniform(*CL['depth']), hd=hd, hu=hu, dh=float(dh), hero=bool(hero)))

# gờ Medium trên ranh tầng mềm (sườn thoải): đo chênh cao trên đoạn dài hơn
ML = CL['soft_ledge']; spts = np.argwhere(tb & (~HARD) & (PR > .6) & (dpath > CL['path_clear_m']) & (~wet)); rng.shuffle(spts)
for j, i in spts:
    g = np.array([gx_[j, i], gz_[j, i]]); gn = np.linalg.norm(g)
    if gn < 1e-3 or GAPN[j, i] < ML['gap_frac']: continue
    n = g / gn; x, z = GX[j, i], GZ[j, i]
    hu = max(hat(x + n[0] * r, z + n[1] * r) for r in ML['probe_m']); hd = min(hat(x - n[0] * r, z - n[1] * r) for r in ML['probe_m'])
    dh = hu - hd
    if not (CL['med_min_step'] <= dh <= CL['med_max_step']): continue
    w = rng.uniform(*CL['med_width'])
    if any(math.hypot(x - c['x'], z - c['z']) < ML['spacing'] * (w + c['w']) / 2 for c in CLIFFS): continue
    CLIFFS.append(dict(x=float(x), z=float(z), n=n.tolist(), w=w, d=rng.uniform(*CL['depth']), hd=hd, hu=hu, dh=float(dh), hero=False))

# ---------- 6) phân loại ô, vùng xây ----------
CMASK = np.zeros_like(wet)
for c in CLIFFS: CMASK |= np.hypot(GX - c['x'], GZ - c['z']) < c['w'] * .5
CLS = classify(Hn, TMASK, CMASK)
G = (CLS == 0) & LAND
lab = -np.ones(G.shape, int); comps = []
for s0 in map(tuple, np.argwhere(G)):
    if lab[s0] >= 0: continue
    q = [s0]; lab[s0] = len(comps); cells = []
    while q:
        a, b = q.pop(); cells.append((a, b))
        for da, db in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            u, v = a + da, b + db
            if 0 <= u < G.shape[0] and 0 <= v < G.shape[1] and G[u, v] and lab[u, v] < 0: lab[u, v] = len(comps); q.append((u, v))
    comps.append(cells)
ZC = CFG['zones']; PCELL = cellstack(dpath < ZC['access_m']).any(0)
acc = [bool(PCELL[tuple(np.array(c).T)].any()) for c in comps]
order = sorted(range(len(comps)), key=lambda k: (not acc[k], -len(comps[k])))           # ưu tiên vùng có đường vào
ZONES = []
ncz, ncx = PCELL.shape; edge = ZC['edge_m']                                          # 1 ô = 1 m
def far_edge(k):
    cz_, cx_ = np.array(comps[k]).mean(0); return min(cz_, cx_, ncz - 1 - cz_, ncx - 1 - cx_) >= edge
for k in [k for k in order if far_edge(k)][:ZC['max_count']]:
    if len(comps[k]) < ZC['min_area_m2']: break
    cc = np.array(comps[k]); cz_, cx_ = cc.mean(0)
    ZONES.append(dict(id=k, area=len(comps[k]), x=float(x0 + (cx_ * 2 + 1) * st), z=float(z0 + (cz_ * 2 + 1) * st),
                      access=bool(PCELL[cc[:, 0], cc[:, 1]].any()), tier=int(T[min(int(cz_ * 2 + 1), nz - 1), min(int(cx_ * 2 + 1), nx - 1)])))
ZCAND = [dict(area=len(comps[k]), x=round(float(x0 + (np.array(comps[k])[:, 1].mean() * 2 + 1) * st), 1), z=round(float(z0 + (np.array(comps[k])[:, 0].mean() * 2 + 1) * st), 1),
              access=bool(acc[k]), far=bool(far_edge(k))) for k in sorted(range(len(comps)), key=lambda k: -len(comps[k]))[:8]]
ZMASK = np.isin(lab, [z['id'] for z in ZONES])

# ---------- 7) dựng scene ----------
lib.SCENE = 'Blockout'; sc = lib.fresh_scene(); lib.SCENE = 'LinguaIndex'
win = lib.WIN(); win.scene = sc
def link(o, col=None): (col or sc.collection).objects.link(o); return o
def colr(key): return hexc(key)
bm = bmesh.new()
V = [bm.verts.new((GX[j, i], -GZ[j, i], Hn[j, i])) for j in range(nz) for i in range(nx)]
for j in range(nz - 1):
    for i in range(nx - 1):
        bm.faces.new((V[j * nx + i], V[j * nx + i + 1], V[(j + 1) * nx + i + 1], V[(j + 1) * nx + i]))
me = bpy.data.meshes.new('BO_Terrain'); bm.to_mesh(me); bm.free()
ter = link(bpy.data.objects.new('BO_Terrain', me)); ter.color = colr('bo_ground')
CJ = np.minimum(np.arange(nz) // 2, C1 - 1); CI = np.minimum(np.arange(nx) // 2, C2 - 1)
CLSV = CLS[CJ][:, CI]; ZV = ZMASK[CJ][:, CI]
cols = [hexc('sz_ok'), hexc('sz_warn'), hexc('sz_block')]
ab = me.color_attributes.new('build', 'FLOAT_COLOR', 'POINT'); ap = me.color_attributes.new('plan', 'FLOAT_COLOR', 'POINT')
fb = np.array([cols[c] for c in CLSV.ravel()], np.float32); ab.data.foreach_set('color', fb.ravel())
tg = [(.55, .55, .55, 1), (.68, .68, .68, 1), (.76, .76, .76, 1), (.84, .84, .84, 1), (.93, .93, .93, 1)]
fp = np.array([tg[t] for t in T.ravel()], np.float32); fp[ZV.ravel()] = hexc('bo_zone'); fp[(dpath < 1.5).ravel() & ~wet.ravel()] = hexc('bo_path')
ap.data.foreach_set('color', fp.ravel())
for p in me.polygons: p.use_smooth = False
# nước: biển phẳng + mặt sông theo WY
X1, Z1 = x0 + (nx - 1) * st, z0 + (nz - 1) * st
sea = bpy.data.meshes.new('BO_Sea'); sea.from_pydata([(x0, -z0, SEA), (X1, -z0, SEA), (X1, -Z1, SEA), (x0, -Z1, SEA)], [], [[0, 1, 2, 3]])
link(bpy.data.objects.new('BO_Sea', sea)).color = colr('bo_water')
bm = bmesh.new(); vm = {}
def wv(j, i):
    if (j, i) not in vm: vm[(j, i)] = bm.verts.new((GX[j, i], -GZ[j, i], WY[j, i] + .03))
    return vm[(j, i)]
for j in range(nz - 1):
    for i in range(nx - 1):
        if wet[j, i] and wet[j, i + 1] and wet[j + 1, i] and wet[j + 1, i + 1] and WY[j, i] > SEA + .05:
            bm.faces.new((wv(j, i), wv(j, i + 1), wv(j + 1, i + 1), wv(j + 1, i)))
rv = bpy.data.meshes.new('BO_River'); bm.to_mesh(rv); bm.free(); link(bpy.data.objects.new('BO_River', rv)).color = colr('bo_water')
# vách
cc_ = bpy.data.collections.new('BO_Cliffs'); sc.collection.children.link(cc_)
cube = bpy.data.meshes.new('BO_Box'); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.to_mesh(cube); bm.free()
for k, c in enumerate(CLIFFS):
    n = c['n']; h = c['dh'] + rng.uniform(*CL['top_extra']) + .5
    o = link(bpy.data.objects.new(f"BO_{'Hero' if c['hero'] else 'Med'}_{k:03d}", cube), cc_)
    o.color = colr('bo_hero' if c['hero'] else 'bo_med')
    cx, cz = c['x'] - n[0] * c['d'] * .3, c['z'] - n[1] * c['d'] * .3
    o.location = (cx, -cz, c['hd'] - .5 + h / 2); o.scale = (c['w'], c['d'], h)
    o.rotation_euler = (rng.uniform(-.08, .08), rng.uniform(-.08, .08), math.atan2(-n[1], n[0]) + math.pi / 2)
# đường (dải) + cầu
pc = bpy.data.collections.new('BO_Paths'); sc.collection.children.link(pc)
for P in PATHS:
    bm = bmesh.new(); prev = None; S, h = P['S'], P['h']
    for k in range(len(S)):
        a = S[max(k - 1, 0)]; b = S[min(k + 1, len(S) - 1)]; t = (b - a) / (np.linalg.norm(b - a) + 1e-9); nn_ = np.array([-t[1], t[0]]) * P['w'] / 2
        row = [bm.verts.new((S[k][0] + s * nn_[0], -(S[k][1] + s * nn_[1]), h[k] + .06)) for s in (-1, 1)]
        if prev: bm.faces.new((prev[0], prev[1], row[1], row[0]))
        prev = row
    m_ = bpy.data.meshes.new('BO_Path_' + P['name']); bm.to_mesh(m_); bm.free(); link(bpy.data.objects.new(m_.name, m_), pc).color = colr('bo_path')
for k, (a, b, hz) in enumerate(BRIDGES):
    o = link(bpy.data.objects.new(f'BO_Bridge_{k}', cube), pc); o.color = colr('bo_bridge')
    L_ = float(np.linalg.norm(b - a)); o.location = ((a[0] + b[0]) / 2, -(a[1] + b[1]) / 2, hz); o.scale = (L_, 3.0, .4)
    o.rotation_euler = (0, 0, math.atan2(-(b[1] - a[1]), b[0] - a[0]))
# cây: nón (thông) / cầu (tán tròn)
tc_ = bpy.data.collections.new('BO_Trees'); sc.collection.children.link(tc_)
bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=.32, radius2=0, depth=1.0); bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, .5))
cone = bpy.data.meshes.new('BO_Cone'); bm.to_mesh(cone); bm.free()
bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=.5); bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, .6))
ball = bpy.data.meshes.new('BO_Ball'); bm.to_mesh(ball); bm.free()
for x, z, pine, hh in TREES:
    o = link(bpy.data.objects.new('BO_Tree', cone if pine else ball), tc_); o.color = colr('bo_tree')
    o.location = (x, -z, hat(x, z) - .1); o.scale = (hh, hh, hh) if pine else (hh * .8, hh * .8, hh * .8)
# hình nhân 1,8 m
bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=.25, radius2=.25, depth=1.3); bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, .9))
r = bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=.25); bmesh.ops.translate(bm, verts=r['verts'], vec=(0, 0, 1.55))
man = bpy.data.meshes.new('BO_Human'); bm.to_mesh(man); bm.free()
HUM = []
heroes = sorted([c for c in CLIFFS if c['hero']], key=lambda c: -c['dh'])[:3]
for c in heroes: HUM.append((c['x'] - c['n'][0] * (c['d'] + 1.2), c['z'] - c['n'][1] * (c['d'] + 1.2)))
for a, b, hz in BRIDGES[:1]: HUM.append(((a[0] + b[0]) / 2, (a[1] + b[1]) / 2))
for zn in ZONES[:2]: HUM.append((zn['x'], zn['z']))
for P in PATHS[:1]:
    k = int(np.argmax(np.abs(np.diff(P['h'])))); HUM.append(tuple(P['S'][k]))
ws = np.argwhere((dwet > 1) & (dwet < 1.6) & (GZ > -15) & (GZ < 0) & (GX < 0))
if len(ws): j, i = ws[len(ws) // 2]; HUM.append((GX[j, i], GZ[j, i]))
def clear_view(c, hm):                                                               # góc người: đường nhìn không xuyên vách khác, cây, đất
    px, pz = c['x'] - c['n'][0] * hm['dist'], c['z'] - c['n'][1] * hm['dist']; ey = hat(px, pz) + hm['eye']
    for t in np.linspace(0, .8, 12):
        x, z = px + (c['x'] - px) * t, pz + (c['z'] - pz) * t
        if hat(x, z) > ey + (c['hd'] + 1 - ey) * t - .3: return None
        if any(o is not c and math.hypot(o['x'] - x, o['z'] - z) < o['w'] * .6 + .5 for o in CLIFFS): return None
        if any(math.hypot(tx - x, tz_ - z) < 2.0 for tx, tz_, _, _ in TREES): return None
    return px, pz
hm = CFG['cameras']['human']; cand = [(c, clear_view(c, hm)) for c in sorted([c for c in CLIFFS if c['hero']], key=lambda c: -c['dh'])]
cand = [(c, v) for c, v in cand if v]
HCAM = cand[0] if cand else None
if HCAM and not any(math.hypot(h[0] - HCAM[0]['x'], h[1] - HCAM[0]['z']) < 5 for h in HUM):
    c = HCAM[0]; HUM.append((c['x'] - c['n'][0] * (c['d'] + 1.2), c['z'] - c['n'][1] * (c['d'] + 1.2)))
for k, (x, z) in enumerate(HUM):
    hz = hat(x, z)
    for a, b, bz in BRIDGES:
        if np.hypot(x - (a[0] + b[0]) / 2, z - (a[1] + b[1]) / 2) < 1: hz = bz + .2
    o = link(bpy.data.objects.new(f'BO_Human_{k}', man)); o.color = colr('bo_human'); o.location = (x, -z, hz)

# ---------- 8) render ----------
try: sc.render.engine = 'BLENDER_WORKBENCH'
except TypeError as e: print('ENGINE', e)
sh = sc.display.shading; sh.light = 'STUDIO'; sh.color_type = 'OBJECT'; sh.show_shadows = True; sh.show_cavity = False
sc.display.shadow_focus = .5
R = CFG['render']; sc.render.resolution_x, sc.render.resolution_y = R['res']; sc.render.resolution_percentage = R['pct']
cd = bpy.data.cameras.new('CAM_BO'); cd.clip_end = 3000; cam = link(bpy.data.objects.new('CAM_BO', cd)); sc.camera = cam
def shoot(tag, loc, tgt, lens=30, ortho=None):
    cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    if ortho: cd.type = 'ORTHO'; cd.ortho_scale = ortho; cam.rotation_euler = (0, 0, 0)
    else: cd.type = 'PERSP'; cd.lens = lens
    sc.render.filepath = os.path.join(OUT, f'bo_{tag}.png')
    with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)
for v in ('overview', 'river', 'cliffs'):
    V_ = lib.VIEWS[v]; shoot(v, V_['loc'], V_['target'], V_['lens'])
CG = CFG['cameras']
zt = ZONES[0] if ZONES else dict(x=10.0, z=0.0)
g = CG['game']; e, az = math.radians(g['elev_deg']), math.radians(g['azim_deg']); tz = hat(zt['x'], zt['z'])
shoot('game', (zt['x'] + g['dist'] * math.cos(e) * math.cos(az), -zt['z'] + g['dist'] * math.cos(e) * math.sin(az), tz + g['dist'] * math.sin(e)), (zt['x'], -zt['z'], tz), g['lens'])
if HCAM:
    c, (px, pz) = HCAM
    shoot('human', (px, -pz, hat(px, pz) + hm['eye']), (c['x'], -c['z'], c['hd'] + c['dh'] * .45), hm['lens'])
sh.color_type = 'VERTEX'
me.color_attributes.active_color = me.color_attributes['build']; shoot('build', lib.VIEWS['overview']['loc'], lib.VIEWS['overview']['target'], lib.VIEWS['overview']['lens'])
me.color_attributes.active_color = me.color_attributes['plan']; sh.show_shadows = False
shoot('plan', ((x0 + X1) / 2, -(z0 + Z1) / 2, 150), ((x0 + X1) / 2, -(z0 + Z1) / 2, 0), ortho=CFG['cameras']['plan']['ortho_scale'])
sh.color_type = 'OBJECT'; sh.show_shadows = True

# ---------- 9) số liệu ----------
hs = [c['dh'] for c in CLIFFS if c['hero']]; ms = [c['dh'] for c in CLIFFS if not c['hero']]
tiers_on_path = sorted({int(T[idx(x, z)]) for P in PATHS for x, z in P['S'] if not wet[idx(x, z)]})
stat = dict(amp=AMP, land_cells=int(LAND.sum()),
            pct={k: round(float(((CLS == v) & LAND).sum() / LAND.sum()), 4) for k, v in (('green', 0), ('yellow', 1), ('red', 2))},
            hero=len(hs), medium=len(ms),
            hero_h=dict(min=round(min(hs), 2), max=round(max(hs), 2), median=round(float(np.median(hs)), 2)) if hs else None,
            med_h=dict(min=round(min(ms), 2), max=round(max(ms), 2), median=round(float(np.median(ms)), 2)) if ms else None,
            ramps=RAMPS, bridges=len(BRIDGES), tiers_present=sorted({int(t) for t in np.unique(T[~wet])}), tiers_on_path=tiers_on_path,
            trees=len(TREES), humans=len(HUM), zones=[{k: z[k] for k in ('area', 'x', 'z', 'access', 'tier')} for z in ZONES],
            zone_cands=ZCAND, h_range=[round(float(Hn.min()), 2), round(float(Hn.max()), 2)])
json.dump(stat, open(os.path.join(OUT, 'bo_stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('BO done')
