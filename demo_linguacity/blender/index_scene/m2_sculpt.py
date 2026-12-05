# MỐC 2 — NẶN: khối lớn. Núi chóp bè ghép nhiều khối, vách tầng hướng sông, thềm đồi, dãy núi xa.
# Làm trên lưới độ cao (toạ độ three.js: x, z), rồi dựng lại bằng m1_block (qua lib.H_OVERRIDE).
import os, math
import numpy as np
import bpy, bmesh
import lib
from lib import load_layout, hexc, add_fog, ROOT

D = load_layout()
nx, nz, st, x0, z0 = D['nx'], D['nz'], D['step'], D['x0'], D['z0']
H = np.array(D['h'], dtype=np.float64).reshape(nz, nx)
W = np.array(D['w'], dtype=np.int8).reshape(nz, nx)
GX, GZ = np.meshgrid(x0 + np.arange(nx) * st, z0 + np.arange(nz) * st)
rng = np.random.default_rng(11)

# Hệ số nặn (ghi lại theo kế hoạch)
K_MAIN, K_BACK, K_SHOULDER = 2.1, 1.7, 1.15     # phóng cao khối chính / khối sau / vai hướng sông
CLIFF_STEP, CLIFF_RISER, CLIFF_TOP = 5.6, 0.30, 13.0
HILL_STEP, HILL_RISER = 2.1, 0.30

def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def fbm(scale, octaves=3):
    n = np.zeros_like(GX); amp = 1.0; tot = 0
    for o in range(octaves):
        for _ in range(3):
            a, ph = rng.uniform(0, 2 * math.pi, 2)
            f = (2 ** o) / scale * rng.uniform(.8, 1.2)
            n += amp * np.sin((GX * math.cos(a) + GZ * math.sin(a)) * f * 2 * math.pi + ph)
            tot += amp
        amp *= .5
    return n / tot * 1.8

def terrace(h, step, riser):
    t = h / step; k = np.floor(t); f = t - k
    r = sstep(1 - riser, 1.0, f)
    return (k + r) * step

def vnoise(scale, seed):
    """Value noise mượt trên lưới (0..1)."""
    r = np.random.default_rng(seed)
    u, v = (GX - GX.min()) / scale, (GZ - GZ.min()) / scale
    lat = r.random((int(v.max()) + 3, int(u.max()) + 3))
    i0, j0 = np.floor(u).astype(int), np.floor(v).astype(int); fu, fv = u - i0, v - j0
    fu, fv = fu * fu * (3 - 2 * fu), fv * fv * (3 - 2 * fv)
    a = lat[j0, i0] * (1 - fu) + lat[j0, i0 + 1] * fu; b = lat[j0 + 1, i0] * (1 - fu) + lat[j0 + 1, i0 + 1] * fu
    return a * (1 - fv) + b * fv

def ridged(scale, octaves=4, seed=0):
    """Nhiễu sống núi: sống sắc, rãnh tròn (0..1)."""
    n = np.zeros_like(GX); amp, tot = 1.0, 0.0
    for o in range(octaves):
        n += amp * (1 - np.abs(2 * vnoise(scale / 2 ** o, seed + o) - 1)) ** 2; tot += amp; amp *= .5
    return n / tot

def smax(a, b, k=2.0):
    """Max mềm: nối hai khối không để lại nếp gãy."""
    h = np.clip(.5 + .5 * (a - b) / k, 0, 1)
    return a * h + b * (1 - h) + k * h * (1 - h) * sstep(0, 1.5, np.minimum(a, b))

WX = GX + (vnoise(18, 71) - .5) * 9 + (vnoise(7, 72) - .5) * 3      # bẻ cong toạ độ cho khối núi
WZ = GZ + (vnoise(18, 73) - .5) * 9 + (vnoise(7, 74) - .5) * 3

def blob(cx, cz, h, w, d, ang=0.0, p=1.6, expo=1.15, seed=0.0, tw=0.0):
    dx, dz = WX - cx, WZ - cz
    ca, sa = math.cos(ang), math.sin(ang)
    u, v = (dx * ca + dz * sa) / w, (-dx * sa + dz * ca) / d
    b = np.arctan2(v, u)
    ribs = 1 + .16 * np.cos(5 * b + seed) + .10 * np.sin(3 * b - seed) + .05 * np.cos(9 * b + 2 * seed)
    dist = (np.abs(u) ** p + np.abs(v) ** p) ** (1 / p) / ribs
    t = np.clip(1 - dist, 0, None)
    return h * (t ** expo * (1 - tw) + sstep(0, .55, t) * (.92 + .08 * t) * tw)   # tw>0: sườn dựng, đỉnh bằng bo tròn

# ---------- khoảng cách tới nước (m) ----------
wet = W > 0
dist = np.where(wet, 0, 99).astype(np.int16)
for _ in range(24):
    sh = np.full_like(dist, 99)
    sh[1:, :] = np.minimum(sh[1:, :], dist[:-1, :]); sh[:-1, :] = np.minimum(sh[:-1, :], dist[1:, :])
    sh[:, 1:] = np.minimum(sh[:, 1:], dist[:, :-1]); sh[:, :-1] = np.minimum(sh[:, :-1], dist[:, 1:])
    dist = np.minimum(dist, sh + 1)
dw = dist * st
protect = sstep(2.5, 7.0, dw)

# ---------- núi: dãy cũ (để trừ) và dãy mới ----------
old = np.zeros_like(GX)
for cx, cz, h, w, d in D['peaks']:
    dx, dz = (GX - cx) / w, (GZ - cz) / d
    b = np.arctan2(dz, dx)
    ribs = 1 + .13 * np.cos(b * 5 + .43) + .09 * np.sin(b * 3 - .27)
    old = np.maximum(old, h * np.clip(1 - np.hypot(dx, dz) / ribs, 0, None) ** 1.37)

front = np.zeros_like(GX)   # phần nhìn ra sông: sẽ cắt tầng vách
back = np.zeros_like(GX)    # khối phía sau: chóp bè nhiều khối
HERO = [.72, .9, 1.08, 1.42, 1.0, .82, .7]       # 1 đỉnh chính (giữa dãy), đỉnh phụ thấp dần, không cao bằng nhau
for i, (cx, cz, h, w, d) in enumerate(D['peaks']):
    s = rng.uniform(0, 6); j = rng.uniform(-1, 1, 6)
    kh, kw = HERO[i] * rng.uniform(.95, 1.05), rng.uniform(.85, 1.3)
    back = smax(back, blob(cx - 1.5, cz, h * K_MAIN * kh, w * 1.35 * kw, d * 1.25, ang=.35 * j[0], p=1.35, expo=rng.uniform(.8, 1.2), seed=s, tw=rng.uniform(.35, .8)), 3.0)
    back = smax(back, blob(cx - 6 + 2 * j[1], cz + 3 * j[2], h * K_BACK * rng.uniform(.7, 1.2), w * 1.3, d * 1.2 * kw, ang=.5 * j[3], p=1.3, expo=.95, seed=s + 1, tw=rng.uniform(.2, .7)), 3.0)
    front = smax(front, blob(cx + w * .55, cz + 2 * j[4], h * K_SHOULDER, w * .75, d * .75, ang=.3 * j[5], p=2.2, expo=.55, seed=s + 2))
# dãy sau (lớp 2), xa sông, cao hơn
for k in range(7):
    cz = -46 + k * 11 + rng.uniform(-2, 2)
    back = smax(back, blob(-60 + rng.uniform(-5, 5), cz, rng.uniform(20, 27), rng.uniform(14, 18), rng.uniform(12, 15),
                                 ang=rng.uniform(-.6, .6), p=1.5, expo=rng.uniform(.9, 1.3), seed=rng.uniform(0, 6)), 4.0)

RID = ridged(16, 4, 31)
back = back * (.78 + .38 * RID * sstep(3, 14, back)) + (RID - .5) * 1.2 * sstep(2, 8, back)
front = front * (.9 + .16 * RID)

# vách tầng: lượng tử hoá có mép uốn (nhiễu) ở phần thấp hướng sông
wig = fbm(14.0) * 1.6 + fbm(5.0, 2) * .5
fq = terrace(front + wig * sstep(.3, 2.0, front), CLIFF_STEP, CLIFF_RISER)
fq = np.where(front > .2, np.maximum(fq, 0), 0)
fq = fq * .55 + front * .45                     # hạn chế bậc: vách vai núi liền mạch hơn
front_t = fq * (1 - sstep(CLIFF_TOP - 2, CLIFF_TOP + 3, front)) + front * sstep(CLIFF_TOP - 2, CLIFF_TOP + 3, front)
# chân núi phía sau cũng có 1–2 bậc thấp
bq = terrace(back + wig, CLIFF_STEP * 1.3, CLIFF_RISER)
back_t = np.where(back < 9, bq, back) * sstep(-1, .5, back)
back_t = back_t * (1 - sstep(7, 11, back)) + back * sstep(7, 11, back)
mount = smax(back_t, front_t, 2.0)

# khe sâu tách khối núi thành từng trụ: dọc theo đường đồng mức 0.5 của nhiễu → dải hẹp hình chữ V
c1 = np.abs(2 * vnoise(15, 101) - 1); c2 = np.abs(2 * vnoise(23, 102) - 1)
CLEFT = np.maximum(sstep(.16, 0, c1), sstep(.10, 0, c2) * .8)
for _ in range(3):                               # làm tròn mép khe → bỏ mũi nhọn
    CLEFT = (CLEFT + np.roll(CLEFT, 1, 0) + np.roll(CLEFT, -1, 0) + np.roll(CLEFT, 1, 1) + np.roll(CLEFT, -1, 1)) / 5
mount = mount - CLEFT * mount * .48 * sstep(4, 10, mount)

# lớp đá nằm nghiêng (như ảnh tham khảo): thềm phẳng phủ cỏ, vách dựng giữa các tầng, mặt lớp hơi dốc
T = .15 * GX + .08 * GZ + (vnoise(22, 81) - .5) * 3.0 + (vnoise(8, 82) - .5) * .8
STRATA_STEP = 3.3
sq = terrace(mount + T, STRATA_STEP, .2) - T
smask = sstep(2.5, 5.0, mount) * .12
mount = mount * (1 - smask) + np.maximum(sq, 0) * smask

Hn = H + (mount - old) * protect

def erode(h, mask, iters=30, K=.0016, cap=.25):
    """Xói mòn kiểu 'stream power': nước gom theo hướng dốc nhất, khoét khe rãnh từ đỉnh xuống."""
    ny_, nx_ = h.shape; n = h.size
    offs = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
    dist_ = np.array([math.hypot(a, b) * st for a, b in offs])
    tot = np.zeros_like(h)
    for it in range(iters):
        P = np.pad(h, 1, mode='edge')
        drops = np.stack([(h - P[1 + a:1 + a + ny_, 1 + b:1 + b + nx_]) / dist_[k] for k, (a, b) in enumerate(offs)])
        kbest = drops.argmax(0); S = np.clip(drops.max(0), 0, None)
        jj_, ii_ = np.indices(h.shape)
        rj = np.clip(jj_ + np.array([o[0] for o in offs])[kbest], 0, ny_ - 1)
        ri = np.clip(ii_ + np.array([o[1] for o in offs])[kbest], 0, nx_ - 1)
        rec = (rj * nx_ + ri).ravel(); rec[(S.ravel() <= 0)] = -1
        A = np.ones(n); order = np.argsort(-h.ravel())
        for q in order:
            r_ = rec[q]
            if r_ >= 0: A[r_] += A[q]
        A = A.reshape(h.shape)
        E = np.minimum(K * np.sqrt(A) * S, cap) * mask
        h = h - E; tot += E
        # trượt lở nhẹ: làm tròn sống quá sắc
        P = np.pad(h, 1, mode='edge')
        avg = (P[:-2, 1:-1] + P[2:, 1:-1] + P[1:-1, :-2] + P[1:-1, 2:]) * .25
        h = h + (avg - h) * .05 * mask
    print('M2 erosion max', round(float(tot.max()), 2), 'mean(mask)', round(float((tot * (mask > .5)).sum() / max(1, (mask > .5).sum())), 3))
    return h

EMASK = sstep(2.0, 6.0, mount) * protect
Hn = erode(Hn, EMASK)
# cắt lớp sau xói mòn để bậc còn sắc: mặt lớp phẳng (cỏ), vách giữa các lớp dựng đứng
sq2 = terrace(Hn + T, 6.0, .24) - T                 # ít tầng, mỗi tầng dày
SMASK2 = sstep(2.5, 6.0, mount) * protect * (1 - sstep(12, 18, Hn) * .7) * .4 * (.4 + .6 * sstep(.35, .65, vnoise(14, 91)))   # núi liền mạch, bậc chỉ xuất hiện từng vùng
Hn = Hn * (1 - SMASK2) + np.maximum(sq2, Hn - 2.5) * SMASK2

# ---------- thềm đồi ----------
hw = np.zeros_like(GX)
for cx, cz, rise, w, d in D['hills'][:6]:
    hw = np.maximum(hw, np.exp(-(((GX - cx) / w) ** 2 + ((GZ - cz) / d) ** 2)))
hq = terrace(Hn + T * .5 + fbm(16.0, 2) * .3, HILL_STEP, HILL_RISER) - T * .5
hmix = sstep(.15, .45, hw) * protect * sstep(.6, 1.4, Hn) * (1 - sstep(4, 9, mount))
Hn = Hn * (1 - hmix) + hq * hmix

# ---------- hẻm thác: hai vách đứng ôm thác ----------
gorge = np.exp(-((GZ + 37.5) / 6.5) ** 2) * sstep(1.5, 4.5, dw) * (1 - sstep(12, 22, dw))
gq = terrace(Hn + 1.5 + wig * .6, 3.4, .22)
Hn = Hn * (1 - gorge) + np.maximum(Hn, gq) * gorge

# mặt vỡ lớn: chia vách đá thành ô Voronoi ~5 m, mỗi ô thay bằng mặt phẳng khớp nhất → mặt phẳng to, cạnh gãy rõ
def facets(h, mask, spacing=5.0, amt=.7, seed=121, flat=1.0):
    r = np.random.default_rng(seed)
    ys, xs = np.nonzero(mask > .05)
    if len(xs) == 0: return h
    x_lo, x_hi, z_lo, z_hi = GX[ys, xs].min(), GX[ys, xs].max(), GZ[ys, xs].min(), GZ[ys, xs].max()
    nsd = int((x_hi - x_lo) * (z_hi - z_lo) / spacing ** 2) + 1
    sx, sz = r.uniform(x_lo - 2, x_hi + 2, nsd), r.uniform(z_lo - 2, z_hi + 2, nsd)
    px, pz = GX[ys, xs], GZ[ys, xs]
    cid = np.empty(len(px), dtype=np.int64)
    for k0 in range(0, len(px), 4000):
        d2 = (px[k0:k0 + 4000, None] - sx[None]) ** 2 + ((pz[k0:k0 + 4000, None] - sz[None]) * .8) ** 2
        cid[k0:k0 + 4000] = d2.argmin(1)
    hv = h[ys, xs]; bc = lambda w: np.bincount(cid, w, minlength=nsd)
    n_ = bc(np.ones_like(hv)); X1, Z1 = bc(px), bc(pz); XX, ZZ, XZ = bc(px * px), bc(pz * pz), bc(px * pz)
    Y1, XY, ZY = bc(hv), bc(px * hv), bc(pz * hv)
    M = np.stack([np.stack([XX, XZ, X1], -1), np.stack([XZ, ZZ, Z1], -1), np.stack([X1, Z1, n_], -1)], -2)
    M += np.eye(3)[None] * 1e-3
    rhs = np.stack([XY, ZY, Y1], -1)
    ok = n_ >= 6
    coef = np.zeros((nsd, 3)); coef[ok] = np.linalg.solve(M[ok], rhs[ok][..., None])[..., 0]
    mx_ = bc(px) / np.maximum(n_, 1); mz_ = bc(pz) / np.maximum(n_, 1); my_ = Y1 / np.maximum(n_, 1)
    cx_, cz_ = mx_[cid], mz_[cid]
    lift = r.uniform(-.6, .9, nsd)[cid] * (1 - flat)          # khối cao thấp so le
    plane = my_[cid] + lift + (coef[cid, 0] * (px - cx_) + coef[cid, 1] * (pz - cz_)) * flat   # flat<1: mặt trên thoải → cạnh bên dựng = khối lăng trụ
    good = ok[cid]
    out = h.copy()
    w = mask[ys, xs] * amt * good
    plane = np.minimum(plane, hv + .35)          # không để mặt phẳng nhô thành mũi nhọn
    out[ys, xs] = hv * (1 - w) + plane * w
    return out

gyy, gxx = np.gradient(Hn, st)
ROCKFACE = sstep(.7, 1.3, np.hypot(gxx, gyy)) * sstep(2.5, 5.0, mount) * protect
ROCKFACE = np.maximum(ROCKFACE, np.roll(ROCKFACE, 1, 0) * .7)  # nới nhẹ để ô phủ cả mép
Hn = facets(Hn, ROCKFACE, 4.5, .8, 121, flat=.4)          # khối lăng trụ xếp chồng (như mẫu Meshy)
Hn = facets(Hn, ROCKFACE * .5, 2.4, .45, 122, flat=.8)    # mặt vỡ nhỏ bên trong

lib.H_OVERRIDE = Hn.astype(np.float32)
np.savez_compressed(os.path.join(ROOT, 'data', 'm2_fields.npz'), h=Hn, mount=mount, front=front_t, hill=hw, dw=dw, w=W, gx=GX, gz=GZ)
print('M2 h', round(float(Hn.min()), 2), round(float(Hn.max()), 2))

# ---------- dựng lại địa hình qua m1 ----------
p1 = os.path.join(ROOT, 'm1_block.py')
exec(compile(open(p1, encoding='utf-8').read(), p1, 'exec'), {'__name__': '__main__', '__file__': p1})
lib.H_OVERRIDE = None

# ---------- dãy núi xa (ngoài bản đồ, phía bắc và tây) ----------
sc = bpy.data.scenes[lib.SCENE]
B = 4.0
bx = np.arange(-240, 150 + B, B); by = np.arange(-40, 260 + B, B)   # toạ độ Blender
BX, BY = np.meshgrid(bx, by)
out_n = np.clip(BY - 60, 0, None); out_w = np.clip(-78 - BX, 0, None)
outside = np.maximum(out_n, out_w)
r2 = np.random.default_rng(5); R = np.zeros_like(BX)
for _ in range(46):
    cx, cy = r2.uniform(-240, 150), r2.uniform(-40, 260)
    dd = np.hypot(BX - cx, BY - cy) / r2.uniform(18, 34)
    R = np.maximum(R, r2.uniform(18, 46) * np.clip(1 - dd, 0, None) ** 1.2)
Hb = (R + 2) * sstep(15, 60, outside) - 3 + 2 * sstep(0, 6, outside)
mb = bpy.data.meshes.new('SM_Backdrop_Mountains')
ny, nxb = Hb.shape
verts = np.stack([BX.ravel(), BY.ravel(), Hb.ravel()], 1).tolist()
idx = np.arange(nxb * ny).reshape(ny, nxb)
faces = np.stack([idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, 1:].ravel(), idx[1:, :-1].ravel()], 1)
keep = (outside[:-1, :-1] > 0).ravel() | (outside[1:, 1:] > 0).ravel()
mb.from_pydata(verts, [], faces[keep].tolist()); mb.validate()
ob = bpy.data.objects.new('SM_Backdrop_Mountains', mb); sc.collection.objects.link(ob)
mat = lib.mat_simple('MAT_Backdrop', 'rock_lo', .95)
add_fog(mat, d0=70, d1=260, amt=.8)
mb.materials.append(mat)
for p in mb.polygons: p.use_smooth = True
print('M2 backdrop faces', len(mb.polygons))
