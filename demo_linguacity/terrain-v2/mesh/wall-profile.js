// Mặt cắt dọc của vách đá, dùng chung cho dựng mesh (terrain-mesh.js) và luật rải cây/đá (foliage.js):
//   mép trên khớp mặt đỉnh → vai bo tròn → mặt khối cột nghiêng ra ngoài (chân rộng hơn đỉnh), có u lồi lõm
//   → chân loe, cắm xuống đất. Mọi độ đo theo mét; "độ sâu" tính từ mép trên xuống, "độ nhô" theo hướng ra phía thấp.
import { createNoise2D } from '../data/noise.js';
import { smoothstep } from '../data/shapes2d.js';
import { WALL } from '../style/tokens.js';

/**
 * Kiểu vách đổi dần dọc mép (tất định theo seed, tần số thấp): có đoạn gần đứng, có đoạn sườn đá đổ;
 * vai bo tròn hay mép sắc; gờ ngang (bench) rộng hay không có.
 */
export function createWallStyle(seed) {
  const nb = createNoise2D(seed, 'wall-batter'), ns = createNoise2D(seed, 'wall-shoulder'), nw = createNoise2D(seed, 'wall-bench');
  const [b0, b1] = WALL.batterRange;
  return {
    /** Độ nghiêng (m nhô / m cao) tại (x, z). */
    batterAt: (x, z) => b0 + (b1 - b0) * smoothstep(nb(x * WALL.styleScale, z * WALL.styleScale), -0.15, 0.55),
    /** Hệ số bề rộng vai: nhỏ = mép sắc, lớn = vai bo tròn. */
    shoulderAt: (x, z) => 0.35 + 0.9 * smoothstep(ns(x * WALL.styleScale + 7, z * WALL.styleScale - 3), -0.4, 0.4),
    /** Bề rộng gờ ngang (m) trên vách cao `height` (0 = không có gờ). */
    benchAt: (x, z, height) => WALL.bench.width * smoothstep(nw(x * WALL.styleScale * 1.6, z * WALL.styleScale * 1.6), -0.05, 0.45)
      * smoothstep(height, WALL.bench.minHeight, WALL.bench.minHeight + 6),
  };
}

/** Bề rộng vai bo tròn ở mép trên của vách cao `height`. */
export const shoulderSize = height => Math.min(WALL.shoulder[1], WALL.shoulder[0] + WALL.shoulder[2] * height);

/** Độ nhô tối đa của khối cột ở vách cao `height` (vách thấp nhô ít). */
export const spurSize = height => WALL.bulge * Math.min(1, height / 4);

/** Chân vách nhô ra khỏi mép trên xa nhất bao nhiêu: trong khoảng này không đặt cây, đá. */
export const wallReach = (height, batter = WALL.batter, bench = 0) =>
  shoulderSize(height) * 1.25 + spurSize(height) * (1 + WALL.lump) + batter * height + bench + WALL.flare;

/**
 * Độ sâu các hàng đỉnh của mặt cắt (hàng 0 = mép trên, hàng cuối = chân vách).
 * Từ 3 hàng trở lên: hai hàng đầu dành cho vai bo tròn, các hàng còn lại chia đều phần mặt cột.
 * @param {(r:number)=>number} jitter  lệch ngẫu nhiên −1..1 của hàng r (tất định theo vị trí)
 */
export function rowDepths(rows, height, shoulder, jitter) {
  const d = [0];
  if (rows >= 3) {
    d.push(Math.min(0.3 * shoulder, 0.18 * height), Math.min(shoulder, 0.4 * height));
    const d0 = d[2], span = height - d0;
    for (let r = 3; r < rows; r++) d.push(d0 + span * ((r - 2) / (rows - 2) + jitter(r) * WALL.rowJitter / rows));
  } else {
    for (let r = 1; r < rows; r++) d.push(height * Math.pow(r / rows, 1.5));
  }
  d.push(height);
  return d;
}

/**
 * Độ nhô ra tại độ sâu d: vai bo tròn (rời mép gần như nằm ngang rồi dốc dần) + khối cột (hiện dần dưới vai,
 * phồng/thót theo `lump`) + độ nghiêng chân vách.
 */
export function profileOffset(d, shoulder, spur, lump, batter = WALL.batter, bench = null) {
  const round = shoulder * Math.sqrt(Math.min(1, d / Math.max(shoulder, 1e-6)));
  let off = round + spur * smoothstep(d, 0, 1.6 * shoulder) * lump + batter * d;
  // Gờ ngang: tại độ sâu bench.at mặt vách nhô ra thêm bench.width trên một đoạn tụt rất ngắn → dải gần phẳng.
  if (bench && bench.width > 0) off += bench.width * smoothstep(d, bench.at, bench.at + bench.drop);
  return off;
}

/** Thêm 2 độ sâu của gờ ngang vào danh sách hàng (giữ thứ tự tăng dần, không trùng). */
export function insertBench(depths, at, drop) {
  const out = depths.slice(0, -1).filter(d => d < at - 0.05 || d > at + drop + 0.05);
  out.push(at, at + drop);
  out.sort((p, q) => p - q);
  while (out.length < depths.length + 1) out.splice(out.length - 1, 0, (out[out.length - 2] + out[out.length - 1]) / 2);
  while (out.length > depths.length + 1) out.splice(out.findIndex(d => d > at + drop), 1);
  out.push(depths[depths.length - 1]);
  return out;
}
