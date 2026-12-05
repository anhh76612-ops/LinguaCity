// C1 + C4: ép dải dốc thành tường. Hàm thuần, không gọi THREE.
//
// Một "dải dốc" là đoạn liền dốc hơn bandSlope, đi theo hướng xuống dốc từ mép trên (hTop) tới chân (hBottom).
// Dải đủ dốc (trung bình ≥ pressMin) và đủ cao (≥ minWallHeight) thì bị ép: mỗi đỉnh trong dải GIỮ NGUYÊN độ cao,
// chỉ dịch ngang theo hướng dốc về một đường tường đặt ở độ cao giữa dải hm:
//   vị trí đích (đo dọc hướng xuống dốc) = u_m − (h − hm)·tan(lean)
// lean > 0: nghiêng sau (đỉnh lùi vào), 0: đứng, < 0: ngả ra trước. Mặt cắt luôn đi xuống đơn điệu theo độ cao,
// nên tường không tự cắt. Heightfield không đổi; đây chỉ là cách dựng mesh hiển thị.
//
// Mọi giá trị của một đỉnh chỉ phụ thuộc heightfield toàn cục, nên hai chunk kề nhau ra cùng một đỉnh.

const DEG = Math.PI / 180;
const smoothstep = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

function hash2(i, j) {
  let h = Math.imul(i * 374761393 + j * 668265263, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Nhiễu giá trị mượt, trả −1..1. */
export function valueNoise(x, z) {
  const i = Math.floor(x), j = Math.floor(z);
  const fx = x - i, fz = z - j;
  const sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j), b = hash2(i + 1, j), c = hash2(i, j + 1), d = hash2(i + 1, j + 1);
  return (a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz) * 2 - 1;
}

/**
 * Đường chéo của ô (i, j): true = nối (i, j)–(i+1, j+1), false = nối (i+1, j)–(i, j+1).
 * Chọn đường chéo nối hai góc có độ cao gần nhau hơn, tức bám theo đường đồng mức: mép trên / chân của tường
 * chạy chéo lưới không thành bậc răng cưa. Hoà thì theo chẵn lẻ (i + j). Chỉ phụ thuộc 4 góc → mọi chunk giống nhau.
 */
export function cellDiagonal(hf, i, j) {
  const a = Math.abs(hf.get(i, j) - hf.get(i + 1, j + 1)), b = Math.abs(hf.get(i + 1, j) - hf.get(i, j + 1));
  if (Math.abs(a - b) < 1e-4) return (i + j) % 2 === 0;
  return a < b;
}

/** Hướng nghiêng (độ) của đoạn tường có điểm giữa tại (x, z). */
export function leanAt(x, z, { lean, leanVariation, leanScale }) {
  return lean + leanVariation * valueNoise(x / leanScale + 17.3, z / leanScale - 4.1);
}

/** Đoạn tường đủ cao ở (x, z) có là vách đá không (theo "địa chất" nhiễu vị trí). */
function rockyAt(x, z, chance) {
  return (valueNoise(x / 30 - 51.7, z / 30 + 23.9) + 1) / 2 < chance;
}

/**
 * Trường ép cho cả bản đồ.
 * Mỗi đỉnh (chỉ số hf.index(i, j)) có:
 *   dx, dz: độ dịch ngang (m); press: mức ép 0..1; rock: 0..1 (vách đá); bandH: chiều cao dải (m).
 * slope: { grassMax, slopeSmoothRadius, bandSlope, pressMin, pressSoft, minWallHeight, maxBandWidth, rockMinHeight, rockChance }
 * wall:  { lean, leanVariation, leanScale }
 */
export function createPressField(hf, slope, wall) {
  const n = hf.n, N = n * n;
  const gx = new Float32Array(N), gz = new Float32Array(N), sdeg = new Float32Array(N);
  const dx = new Float32Array(N), dz = new Float32Array(N), press = new Float32Array(N), rock = new Float32Array(N);
  const bandH = new Float32Array(N);
  // Kết quả thô của từng đỉnh, trước khi làm mượt dọc đường đồng mức
  const rawW = new Float32Array(N), rawX = new Float32Array(N), rawZ = new Float32Array(N), rawRock = new Float32Array(N);
  const inBand = new Uint8Array(N);
  const sX = new Float32Array(N), sZ = new Float32Array(N); // độ dịch sau làm mượt, trước lưới an toàn
  const clampI = v => (v < 0 ? 0 : v >= n ? n - 1 : v);

  const R = () => Math.max(0, Math.round(slope.slopeSmoothRadius / hf.step));
  const M = () => Math.max(1, Math.ceil(slope.maxBandWidth / hf.step));

  /** Gradient mượt (trung bình trượt bán kính R) cho i0..i1 × j0..j1. */
  function updateGradient(i0, i1, j0, j1) {
    const r = R(), s2 = 2 * hf.step;
    const ew = i1 - i0 + 1 + 2 * r, eh = j1 - j0 + 1;
    // Lượt dọc: trung bình theo j của gradient thô, cho các cột i0−r..i1+r
    const tx = new Float32Array(ew * eh), tz = new Float32Array(ew * eh);
    for (let y = 0; y < eh; y++) for (let x = 0; x < ew; x++) {
      const i = clampI(i0 - r + x);
      let ax = 0, az = 0;
      for (let k = -r; k <= r; k++) {
        const j = clampI(j0 + y + k);
        ax += (hf.get(i + 1, j) - hf.get(i - 1, j)) / s2;
        az += (hf.get(i, j + 1) - hf.get(i, j - 1)) / s2;
      }
      tx[y * ew + x] = ax; tz[y * ew + x] = az;
    }
    const div = (2 * r + 1) * (2 * r + 1);
    for (let y = 0; y < eh; y++) for (let x = 0; x <= i1 - i0; x++) {
      let ax = 0, az = 0;
      for (let k = 0; k <= 2 * r; k++) { ax += tx[y * ew + x + k]; az += tz[y * ew + x + k]; }
      const id = hf.index(i0 + x, j0 + y);
      gx[id] = ax / div; gz[id] = az / div;
      sdeg[id] = Math.atan(Math.hypot(gx[id], gz[id])) / DEG;
    }
  }

  // Độ dốc mượt tại vị trí bất kỳ: lấy mẫu gần nhất (đủ cho việc dò mép dải).
  function slopeAt(x, z) {
    const i = clampI(Math.round((x - hf.origin) / hf.step)), j = clampI(Math.round((z - hf.origin) / hf.step));
    return sdeg[j * n + i];
  }

  const us = new Float32Array(512), hs = new Float32Array(512);

  /** Tính ép thô cho một đỉnh (chưa làm mượt). */
  function pressVertex(i, j) {
    const id = j * n + i;
    rawW[id] = rawX[id] = rawZ[id] = rawRock[id] = bandH[id] = 0;
    inBand[id] = sdeg[id] >= slope.bandSlope ? 1 : 0;
    if (!inBand[id]) return;
    const g = Math.hypot(gx[id], gz[id]);
    if (g < 1e-6) return;
    const ux = -gx[id] / g, uz = -gz[id] / g; // hướng xuống dốc
    const x0 = hf.x(i), z0 = hf.z(j), h0 = hf.get(i, j);
    const step = hf.step, K = M();

    // Dò lên dốc rồi xuống dốc tới khi hết dải (độ dốc < bandSlope) hoặc chạm maxBandWidth.
    let top = 0;
    for (let k = 1; k <= K; k++) {
      const x = x0 - ux * step * k, z = z0 - uz * step * k;
      top = k;
      if (slopeAt(x, z) < slope.bandSlope) break;
    }
    let bot = 0;
    for (let k = 1; k <= K; k++) {
      const x = x0 + ux * step * k, z = z0 + uz * step * k;
      bot = k;
      if (slopeAt(x, z) < slope.bandSlope) break;
    }
    // Mẫu dọc mặt cắt, từ mép trên xuống chân: u tăng dần.
    let m = 0;
    for (let k = -top; k <= bot; k++) {
      us[m] = k * step;
      hs[m] = k === 0 ? h0 : hf.sample(x0 + ux * step * k, z0 + uz * step * k);
      m++;
    }
    const hTop = hs[0], hBot = hs[m - 1];
    const H = hTop - hBot;
    if (H <= 0) return;
    const width = us[m - 1] - us[0];
    const avgSlope = Math.atan(H / width) / DEG;
    const soft = Math.max(0.01, slope.pressSoft);
    const minH = Math.max(0.01, slope.minWallHeight);
    const w = smoothstep((avgSlope - slope.pressMin + soft) / (2 * soft)) * smoothstep((H - 0.5 * minH) / (0.5 * minH));
    bandH[id] = H;
    if (w <= 0) return;

    // Vị trí u_m nơi mặt cắt cắt độ cao giữa dải hm (lần cắt đầu tiên tính từ trên).
    const hm = (hTop + hBot) / 2;
    let um = 0;
    for (let k = 1; k < m; k++) {
      if (hs[k] <= hm) {
        const t = (hs[k - 1] - hm) / Math.max(1e-6, hs[k - 1] - hs[k]);
        um = us[k - 1] + (us[k] - us[k - 1]) * t;
        break;
      }
    }
    const mx = x0 + ux * um, mz = z0 + uz * um;
    const leanDeg = Math.max(-30, Math.min(30, leanAt(mx, mz, wall)));
    let target = um - (h0 - hm) * Math.tan(leanDeg * DEG);
    target = Math.max(us[0], Math.min(us[m - 1], target));
    rawX[id] = ux * target; rawZ[id] = uz * target;
    rawW[id] = w;
    rawRock[id] = smoothstep((H - slope.rockMinHeight + 0.5) / 1) * (rockyAt(mx, mz, slope.rockChance) ? 1 : 0);
  }

  // Làm mượt dọc đường đồng mức: mỗi đỉnh (kể cả đỉnh ngay ngoài dải) lấy trung bình độ dịch của các đỉnh trong dải
  // ở gần (bán kính SR mẫu) có độ cao gần bằng. Đỉnh khác độ cao (hàng trên / dưới của tường) gần như không góp,
  // nên dáng tường theo mặt cắt giữ nguyên. Hệ số "phủ" = phần trọng số thuộc dải: trong lòng dải ≈ 1, ở mép ≈ 0,5,
  // ra mặt phẳng giảm dần về 0 → độ dịch liên tục, mép trên / chân tường không thành răng cưa,
  // và đỉnh dốc lẻ loi gần như không bị ép.
  const SR = 3, SIGMA = 0.35, COVER = 0.6;
  function smoothVertex(i, j) {
    const id = j * n + i;
    sX[id] = sZ[id] = press[id] = rock[id] = 0;
    const h0 = hf.get(i, j);
    const ja = Math.max(0, j - SR), jb = Math.min(n - 1, j + SR), ia = Math.max(0, i - SR), ib = Math.min(n - 1, i + SR);
    let sw = 0, swAll = 0, sp = 0, sx = 0, sz = 0, sr = 0;
    // Lượt 1: chỉ các đỉnh trong dải (phần lớn bản đồ không có → thoát sớm, khỏi tính exp)
    for (let jj = ja; jj <= jb; jj++) for (let ii = ia; ii <= ib; ii++) {
      const k = jj * n + ii;
      if (!inBand[k]) continue;
      const t = (hf.data[k] - h0) / SIGMA, a = ii - i, b = jj - j;
      const wt = Math.exp(-t * t - (a * a + b * b) / (SR * SR));
      sw += wt; sp += wt * rawW[k]; sx += wt * rawW[k] * rawX[k]; sz += wt * rawW[k] * rawZ[k]; sr += wt * rawRock[k];
    }
    if (sw <= 0) return;
    swAll = sw;
    for (let jj = ja; jj <= jb; jj++) for (let ii = ia; ii <= ib; ii++) {
      const k = jj * n + ii;
      if (inBand[k]) continue;
      const t = (hf.data[k] - h0) / SIGMA, a = ii - i, b = jj - j;
      swAll += Math.exp(-t * t - (a * a + b * b) / (SR * SR));
    }
    if (sw <= 0) return;
    const cover = smoothstep(sw / swAll / COVER);
    press[id] = cover * sp / sw;
    sX[id] = cover * sx / sw; sZ[id] = cover * sz / sw;
    rock[id] = press[id] > 0 ? sr / sw : 0;
  }

  // Lưới an toàn: mặt nào sau khi ép còn úp xuống quá 20° (gai lẻ, góc lõm của tường) thì giảm một nửa độ dịch
  // của ba đỉnh, lặp FOLD_PASSES lượt. Gợn nhẹ của tường gần đứng được giữ.
  // Mỗi lượt chỉ đọc kết quả lượt trước trong vòng 1 ô, nên khi tính lại cục bộ ta chạy lại từ giá trị đã làm mượt
  // (sX, sZ, lưu cho cả bản đồ) trên vùng nới thêm FOLD_PASSES + 1 ô và chỉ ghi lại phần lõi → khớp tính toàn bộ.
  const FOLD_MAX = Math.sin(20 * DEG), FOLD_PASSES = 6;
  // Loang độ dịch ra mặt phẳng quanh tường: đỉnh ngoài dải lấy DAMP × trung bình 4 đỉnh kề, lặp SPREAD lượt
  // (đỉnh trong dải giữ nguyên). Mặt phẳng trên / dưới giãn dần về phía tường thay vì một tam giác bị kéo dài
  // → không thành gai ở mép trên, chân và hai đầu tường.
  const SPREAD = 8, DAMP = 0.85;
  // Ràng buộc dọc đường đồng mức: hai đỉnh kề nhau (cả chéo) chênh cao < LEVEL_DH thì độ dịch không được lệch
  // nhau quá LEVEL_MAX; lệch hơn thì kéo cả hai về phía nhau. Nhờ vậy cả một hàng đỉnh cùng độ cao trên tường
  // nằm thẳng hàng, răng cưa sẵn có của lưới không bị ép phóng to thành gai.
  const LEVEL_DH = 0.3, LEVEL_MAX = 0.35, LEVEL_PASSES = 6;
  function fixFolds(a0, a1, b0, b1) {
    const E = SPREAD + LEVEL_PASSES + FOLD_PASSES + 1;
    const e0 = clampI(a0 - E), e1 = clampI(a1 + E), f0 = clampI(b0 - E), f1 = clampI(b1 + E);
    const W = e1 - e0 + 1, Hh = f1 - f0 + 1;
    const tx = new Float32Array(W * Hh), tz = new Float32Array(W * Hh), flag = new Uint8Array(W * Hh);
    for (let j = f0; j <= f1; j++) for (let i = e0; i <= e1; i++) {
      const q = (j - f0) * W + (i - e0), id = j * n + i;
      tx[q] = sX[id]; tz[q] = sZ[id];
    }
    const q = (i, j) => (j - f0) * W + (i - e0);
    const hh = new Float32Array(W * Hh); // độ cao của vùng, khỏi gọi hf.get (kẹp mép) trong vòng lặp nóng
    for (let j = f0; j <= f1; j++) hh.set(hf.data.subarray(j * n + e0, j * n + e1 + 1), (j - f0) * W);
    const nx = new Float32Array(W * Hh), nz = new Float32Array(W * Hh);
    for (let pass = 0; pass < SPREAD; pass++) {
      for (let j = f0; j <= f1; j++) for (let i = e0; i <= e1; i++) {
        const k = q(i, j);
        if (inBand[j * n + i]) { nx[k] = tx[k]; nz[k] = tz[k]; continue; }
        let ax = 0, az = 0, c = 0;
        if (i > e0) { ax += tx[k - 1]; az += tz[k - 1]; c++; }
        if (i < e1) { ax += tx[k + 1]; az += tz[k + 1]; c++; }
        if (j > f0) { ax += tx[k - W]; az += tz[k - W]; c++; }
        if (j < f1) { ax += tx[k + W]; az += tz[k + W]; c++; }
        const sx = DAMP * ax / c, sz = DAMP * az / c;
        // giữ độ dịch lớn hơn (đã có từ bước làm mượt) để không kéo đỉnh mép dải lùi lại
        nx[k] = Math.abs(sx) + Math.abs(sz) > Math.abs(tx[k]) + Math.abs(tz[k]) ? sx : tx[k];
        nz[k] = nx[k] === sx ? sz : tz[k];
      }
      tx.set(nx); tz.set(nz);
    }
    const level = (k, k2) => {
      if (Math.abs(hh[k2] - hh[k]) >= LEVEL_DH) return;
      const ex = tx[k2] - tx[k], ez = tz[k2] - tz[k];
      if (ex * ex + ez * ez <= LEVEL_MAX * LEVEL_MAX) return;
      const d = Math.sqrt(ex * ex + ez * ez), t = (1 - LEVEL_MAX / d) / 2;
      tx[k] += ex * t; tz[k] += ez * t; tx[k2] -= ex * t; tz[k2] -= ez * t;
    };
    for (let pass = 0; pass < LEVEL_PASSES; pass++) {
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
        const k = y * W + x;
        if (x + 1 < W) level(k, k + 1);
        if (y + 1 < Hh) { level(k, k + W); if (x + 1 < W) level(k, k + W + 1); }
        if (y > 0 && x + 1 < W) level(k, k - W + 1);
      }
    }
    function check(ia, ja, ib, jb, ic, jc) {
      const A = q(ia, ja), B = q(ib, jb), C = q(ic, jc);
      // tam giác không có đỉnh nào bị dịch thì là mặt đất gốc, không thể úp
      if (tx[A] === 0 && tz[A] === 0 && tx[B] === 0 && tz[B] === 0 && tx[C] === 0 && tz[C] === 0) return false;
      const ax = hf.x(ia) + tx[A], ay = hh[A], az = hf.z(ja) + tz[A];
      const ux = hf.x(ib) + tx[B] - ax, uy = hh[B] - ay, uz = hf.z(jb) + tz[B] - az;
      const vx = hf.x(ic) + tx[C] - ax, vy = hh[C] - ay, vz = hf.z(jc) + tz[C] - az;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz);
      if (l > 1e-9 && ny / l < -FOLD_MAX) { flag[A] = flag[B] = flag[C] = 1; return true; }
      return false;
    }
    for (let pass = 0; pass < FOLD_PASSES; pass++) {
      flag.fill(0);
      let any = false;
      for (let j = f0; j < f1; j++) for (let i = e0; i < e1; i++) {
        if (cellDiagonal(hf, i, j)) { any = check(i, j, i, j + 1, i + 1, j + 1) || any; any = check(i, j, i + 1, j + 1, i + 1, j) || any; }
        else { any = check(i, j, i, j + 1, i + 1, j) || any; any = check(i + 1, j, i, j + 1, i + 1, j + 1) || any; }
      }
      if (!any) break;
      for (let k = 0; k < flag.length; k++) if (flag[k]) { tx[k] *= 0.5; tz[k] *= 0.5; }
    }
    for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) {
      const id = j * n + i;
      dx[id] = tx[q(i, j)]; dz[id] = tz[q(i, j)];
    }
  }

  /**
   * Tính lại vùng ảnh hưởng của các mẫu i0..i1 × j0..j1 vừa đổi độ cao.
   * Trả [i0, i1, j0, j1] bao các đỉnh có độ dịch / mức ép / đá thật sự đổi, hoặc null nếu không đỉnh nào đổi.
   */
  function update(i0 = 0, i1 = n - 1, j0 = 0, j1 = n - 1) {
    const r = R() + 1, e = r + M() + 1;
    updateGradient(clampI(i0 - r), clampI(i1 + r), clampI(j0 - r), clampI(j1 + r));
    for (let j = clampI(j0 - e - SR); j <= clampI(j1 + e + SR); j++)
      for (let i = clampI(i0 - e - SR); i <= clampI(i1 + e + SR); i++) pressVertex(i, j);
    const a0 = clampI(i0 - e - 2 * SR), a1 = clampI(i1 + e + 2 * SR), b0 = clampI(j0 - e - 2 * SR), b1 = clampI(j1 + e + 2 * SR);
    const rw = a1 - a0 + 1, old = new Float32Array(rw * (b1 - b0 + 1) * 4);
    for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) {
      const id = j * n + i, q = ((j - b0) * rw + (i - a0)) * 4;
      old[q] = dx[id]; old[q + 1] = dz[id]; old[q + 2] = press[id]; old[q + 3] = rock[id];
      smoothVertex(i, j);
    }
    fixFolds(a0, a1, b0, b1);
    let c0 = Infinity, c1 = -1, d0 = Infinity, d1 = -1;
    for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) {
      const id = j * n + i, q = ((j - b0) * rw + (i - a0)) * 4;
      if (dx[id] !== old[q] || dz[id] !== old[q + 1] || press[id] !== old[q + 2] || rock[id] !== old[q + 3]) {
        if (i < c0) c0 = i; if (i > c1) c1 = i; if (j < d0) d0 = j; if (j > d1) d1 = j;
      }
    }
    return c1 < 0 ? null : [c0, c1, d0, d1];
  }

  update();
  return { dx, dz, press, rock, bandH, slopeDeg: sdeg, gradX: gx, gradZ: gz, update, params: { slope, wall } };
}
