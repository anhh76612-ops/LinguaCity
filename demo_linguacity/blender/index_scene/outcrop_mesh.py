# outcrop_mesh: dựng 1 khối đất đá nhô lên (vòng kín) — dùng chung cho outcrop_test.py và terrain_test.py.
# build_outcrop(OC, make, vn, paint) -> (object, toe): mép đỉnh elip lượn sóng; theo hướng θ: phía gentle_dir_deg dốc thoải
# (góc gentle_deg), phía còn lại gần đứng (lùi setback_m). toe = vòng chân ngược chiều kim đồng hồ (pháp tuyến phải = ra ngoài),
# bắt đầu và kết thúc ở giữa phía dốc thoải (chỗ không đặt vách) -> fit_walls dùng như đường chân mở.
import math
import numpy as np

def _ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def build_outcrop(OC, make, vn, paint, name):
    cx, cy = OC['center']; A, B = OC['top_ab']; h = OC['h']
    NA = int(OC['n_ang']); TH = np.linspace(0, 2 * np.pi, NA, endpoint=False); U = np.c_[np.cos(TH), np.sin(TH)]
    RT = A * B / np.sqrt((B * np.cos(TH)) ** 2 + (A * np.sin(TH)) ** 2)
    RT = RT * (1 + sum(a * np.sin(k * TH + p) for a, k, p in OC['waves']))
    d = np.degrees(np.abs((TH - math.radians(OC['gentle_dir_deg']) + np.pi) % (2 * np.pi) - np.pi))
    GT = _ss(OC['gentle_half_deg'] + OC['gentle_ramp_deg'], OC['gentle_half_deg'], d)   # 0 = vách đứng, 1 = dốc thoải
    SBK = OC['setback_m'] * (1 - GT) + h / math.tan(math.radians(OC['gentle_deg'])) * GT
    EXP = 1.5 * (1 - GT) + 1.0 * GT; FR, NT = OC['face_rows'], OC['top_rows']; rings = []
    for k in range(FR + 1):                                               # mặt vách: chân -> mép đỉnh
        f = k / FR; r = RT + SBK * (1 - f ** EXP); rings.append(np.c_[cx + U[:, 0] * r, cy + U[:, 1] * r, np.full(NA, h * f)])
    for j in range(1, NT + 1):                                            # mặt đỉnh: mép -> gần tâm, hơi vồng
        f = 1 - j / (NT + 1); r = RT * f; rings.append(np.c_[cx + U[:, 0] * r, cy + U[:, 1] * r, np.full(NA, h + OC['dome_m'] * (1 - f * f))])
    V = np.vstack(rings); nr = len(rings); F = []
    for j in range(nr - 1):
        for i in range(NA): a = j * NA + i; b = j * NA + (i + 1) % NA; F.append((a, b, b + NA, a + NA))
    ctr = len(V); V = np.vstack([V, [[cx, cy, h + OC['dome_m']]]])
    for i in range(NA): F.append(((nr - 1) * NA + i, (nr - 1) * NA + (i + 1) % NA, ctr))
    top = np.zeros(len(V), bool); top[(FR + 1) * NA:] = True
    V[top, 2] += (vn(V[top] * [1, 1, 0] + 9.1, .25) - .5) * 2 * OC['top_bump_m']
    o = make(name, V, F, paint)
    R0 = RT + SBK; th0 = math.radians(OC['gentle_dir_deg']); i0 = int(np.argmin(np.abs((TH - th0 + np.pi) % (2 * np.pi) - np.pi)))
    toe = [[round(float(cx + U[i, 0] * R0[i]), 3), round(float(cy + U[i, 1] * R0[i]), 3)] for i in [(i0 + k) % NA for k in range(NA + 1)]]
    return o, toe
