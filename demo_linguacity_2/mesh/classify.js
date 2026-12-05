// C1. Phân loại bề mặt theo độ dốc: mỗi mẫu heightfield nhận trọng số "độ vách" 0 (cỏ) … 1 (vách).
// Hàm thuần, không gọi THREE. Mọi phép tính dùng chỉ số lưới toàn cục, nên hai chunk kề nhau
// luôn ra cùng trọng số ở mép chung.

const smoothstep = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** Trọng số vách theo độ dốc (độ). Dưới grassMax = 0, trên cliffMin = 1, ở giữa chuyển mềm. */
export function cliffWeight(slopeDeg, { grassMax, cliffMin }) {
  const hi = Math.max(cliffMin, grassMax + 0.5);
  return smoothstep((slopeDeg - grassMax) / (hi - grassMax));
}

/** Thông số cho lưới trọng số "sườn đất" từ nhóm SLOPE: đất tăng dần từ grassMax tới pressMin. */
export const dirtParams = s => ({
  grassMax: s.grassMax, cliffMin: s.pressMin, slopeSmoothRadius: s.slopeSmoothRadius, minCliffHeight: s.minWallHeight / 2,
});

/** 'grass' | 'blend' | 'cliff' theo trọng số. */
export const surfaceKind = w => (w <= 0.001 ? 'grass' : w >= 0.999 ? 'cliff' : 'blend');

/**
 * Lưới trọng số vách cho các mẫu i0..i1 × j0..j1 (gồm hai đầu), trả Float32Array (w × w, hàng theo j).
 * 1. Độ dốc được làm mượt bằng trung bình trong ô vuông bán kính slopeSmoothRadius, để vùng vách liền mảng.
 * 2. Sườn có chênh cao cục bộ (trong bán kính tối thiểu 2 m) thấp hơn minCliffHeight thì giảm về cỏ.
 */
export function weightGrid(hf, i0, i1, j0, j1, params) {
  const { slopeSmoothRadius, minCliffHeight } = params;
  const R = Math.max(0, Math.round(slopeSmoothRadius / hf.step));
  const H = Math.max(R, Math.round(2 / hf.step));
  const w = i1 - i0 + 1, h = j1 - j0 + 1;

  // Độ dốc của vùng mở rộng thêm R mẫu mỗi phía (chỉ số ngoài lưới được kẹp về mép).
  const ew = w + 2 * R, eh = h + 2 * R;
  const slope = new Float32Array(ew * eh);
  const clampI = v => Math.min(hf.n - 1, Math.max(0, v));
  for (let y = 0; y < eh; y++) for (let x = 0; x < ew; x++)
    slope[y * ew + x] = hf.slopeDeg(clampI(i0 - R + x), clampI(j0 - R + y));

  // Làm mượt hai lượt (ngang rồi dọc) bằng trung bình trượt.
  const rowAvg = new Float32Array(ew * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < ew; x++) {
    let s = 0;
    for (let k = -R; k <= R; k++) s += slope[(y + R + k) * ew + x];
    rowAvg[y * ew + x] = s / (2 * R + 1);
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let s = 0;
    for (let k = -R; k <= R; k++) s += rowAvg[y * ew + x + R + k];
    const slopeDeg = s / (2 * R + 1);
    let weight = cliffWeight(slopeDeg, params);
    if (weight > 0 && minCliffHeight > 0) {
      let lo = Infinity, hi = -Infinity;
      const i = i0 + x, j = j0 + y;
      for (let b = -H; b <= H; b++) for (let a = -H; a <= H; a++) {
        const v = hf.get(i + a, j + b);
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
      weight *= smoothstep((hi - lo - 0.5 * minCliffHeight) / (0.5 * minCliffHeight));
    }
    out[y * w + x] = weight;
  }
  return out;
}
