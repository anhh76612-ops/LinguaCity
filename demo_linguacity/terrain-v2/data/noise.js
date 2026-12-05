// Nhiễu thủ tục tất định theo seed (simplex 2D, fbm, ridged). Không dùng thư viện ngoài, không ảnh noise.
import { seededRandom, subSeed } from './random.js';

const F2 = 0.5 * (Math.sqrt(3) - 1);
const G2 = (3 - Math.sqrt(3)) / 6;
const GRAD = [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];

/** Simplex 2D theo seed: (x, y) → khoảng [-1, 1]. */
export function createNoise2D(seed, name = 'noise') {
  const rnd = seededRandom(subSeed(seed, `noise:${name}`));
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = p[i]; p[i] = p[j]; p[j] = t;
  }
  const perm = new Uint16Array(512), gx = new Float32Array(512), gy = new Float32Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
    const g = GRAD[perm[i] % 8];
    gx[i] = g[0]; gy[i] = g[1];
  }
  return (x, y) => {
    const s = (x + y) * F2;
    const i = Math.floor(x + s), j = Math.floor(y + s);
    const t = (i + j) * G2;
    const x0 = x - (i - t), y0 = y - (j - t);
    const i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
    const ii = i & 255, jj = j & 255;
    let n = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 > 0) { const g = perm[ii + perm[jj]]; t0 *= t0; n += t0 * t0 * (gx[g] * x0 + gy[g] * y0); }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 > 0) { const g = perm[ii + i1 + perm[jj + j1]]; t1 *= t1; n += t1 * t1 * (gx[g] * x1 + gy[g] * y1); }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 > 0) { const g = perm[ii + 1 + perm[jj + 1]]; t2 *= t2; n += t2 * t2 * (gx[g] * x2 + gy[g] * y2); }
    return Math.max(-1, Math.min(1, 70 * n));
  };
}

/** Tổng nhiều tầng nhiễu (fractal Brownian motion), chuẩn hoá về khoảng [-1, 1]. */
export function fbm(noise, x, y, octaves = 4, lacunarity = 2, gain = 0.5) {
  let sum = 0, amp = 1, norm = 0, f = 1;
  for (let o = 0; o < octaves; o++) {
    sum += amp * noise(x * f + o * 17.31, y * f - o * 9.13);
    norm += amp; amp *= gain; f *= lacunarity;
  }
  return sum / norm;
}

/** Nhiễu sống núi (ridged multifractal): 0..1, sống sắc, thung lũng rộng (kiểu dãy núi xói mòn). */
export function ridged(noise, x, y, octaves = 4, lacunarity = 2.1, gain = 0.5) {
  let sum = 0, amp = 0.5, f = 1, weight = 1, norm = 0;
  for (let o = 0; o < octaves; o++) {
    let n = 1 - Math.abs(noise(x * f + o * 31.7, y * f + o * 11.3));
    n *= n * weight;
    weight = Math.min(1, Math.max(0, n * 2));
    sum += n * amp; norm += amp; amp *= gain; f *= lacunarity;
  }
  return sum / norm;
}

/** Băm toạ độ (hoặc số bất kỳ) thành số trong [0, 1). Dùng cho lệch tông từng mặt. */
export function hash2(x, z, salt = 0) {
  let h = Math.imul(Math.round(x * 997) ^ 0x27d4eb2d, 0x165667b1) ^ Math.imul(Math.round(z * 991) + salt, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
