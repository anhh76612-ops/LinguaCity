// Bố cục bản đồ thung lũng, chép công thức từ demo_linguacity/preview/terrain.js (bản không có quy hoạch đồi).
// Chỉ dùng MỘT LẦN để điền heightfield lúc khởi tạo. Đường suối và mặt nước giữ dạng hàm để dựng nước.
// Hàm thuần, không gọi THREE.

const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// [tâm x, tâm z, độ cao, rộng, sâu]
const hills = [
  [-36.5, -11.8, 4.2, 9.1, 13.4], [-36.7, 8.2, 3.6, 10.5, 10.0],
  [8.5, -24, 4.6, 10.4, 7.0], [18.6, -19.8, 6.2, 8.1, 8.2],
  [26, -10, 4.4, 9.2, 10.3], [23.6, 10.9, 3.6, 7.6, 9.1],
  [4.4, 22, 2.6, 12.8, 7.3], [-18.6, 22, 2.4, 8, 9.1],
];
const peaks = [
  [-40.0, 10.0, 7.7, 10.4, 11.2], [-38.2, 3.3, 7.9, 10.1, 10.0],
  [-38.0, -4.8, 7.1, 9.8, 10.2], [-34.4, -13.1, 6.5, 9.7, 10.2],
  [-30.2, -21.0, 5.6, 9.3, 9.4], [-24.0, -27.9, 5.3, 9.0, 8.7],
  [-17.2, -33.1, 4.4, 8.8, 7.5],
];
const hill = { x: 9, z: -13.2, height: 4.7 };

export const rapid = -8.25;
export const source = -43;
export const waterfall = { start: -36.45, end: -35.28, drop: 6.4 };
export const seaLevel = -1.54;

export const coastZ = x => 17.8 - .72 * x + 1.70 * Math.sin(x * .14 + .65) -
  3.10 * Math.exp(-(((x + 6.1) / 6.2) ** 2)) + 1.70 * Math.exp(-(((x - 9.0) / 8.0) ** 2));
/** > 0 trên đất liền, < 0 ngoài biển. */
export const inland = (x, z) => coastZ(x) - z;
const lowerRiverX = z => -12.4 + 1.9 * Math.sin(.205 * z + .74) + 1.10 * Math.sin(.094 * z - .40) +
  7.3 * smooth(z, 9, 24) + 10.3 * (1 - smooth(z, -19.1, -10.9));
export const riverX = z => mix(-.3 + .59 * (z - waterfall.start), lowerRiverX(z), smooth(z, -36.5, -20.0));
export const riverWidth = z => (1.25 + .20 * Math.sin(.23 * z - .40) + .12 * Math.sin(.57 * z) +
  .49 * Math.exp(-(((z - rapid - 3.0) / 2.8) ** 2)) + .68 * smooth(z, 15.0, 20.0) +
  .94 * Math.exp(-(((z - waterfall.start + 3.25) / 2.55) ** 2)) +
  .47 * Math.exp(-(((z - waterfall.end - .9) / 1.65) ** 2))) *
  mix(.25, 1, smooth(z, source, source + 1.5));
export const waterHeight = z => mix(
  -.51 - .006 * z - .65 * smooth(z, rapid - .65, rapid + .72) - .13 * smooth(z, 8.5, 10.4) +
  waterfall.drop * (1 - smooth(z, waterfall.start, waterfall.end)),
  seaLevel + .012, smooth(z, 14, 21.0),
);
/** Khoảng cách ngang tới mép suối: < 0 trong lòng suối. */
export const riverOffset = (x, z) => Math.max(Math.abs(x - riverX(z)) - riverWidth(z), source - z);

export const terraceWeight = (x, z) => smooth(x, -9.65, -7.2) * (1 - smooth(x, -4.6, -1.15)) *
  smooth(z, -15.1, -6.8) * (1 - smooth(z, 6.8, 11.7));
export const hillWeight = (x, z) => 1 - smooth(Math.hypot((x - hill.x) / 6.9, (z - hill.z) / 6.1), .62, 1.25);

export function ridgeHeight(x, z) {
  let ridge = 0;
  for (const [cx, cz, height, width, depth] of peaks) {
    const dx = (x - cx) / width, dz = (z - cz) / depth;
    const bearing = Math.atan2(dz, dx);
    const ribs = 1 + .13 * Math.cos(bearing * 5 + .43) + .09 * Math.sin(bearing * 3 - .27);
    const distance = Math.hypot(dx, dz) / ribs;
    ridge = Math.max(ridge, height * Math.max(0, 1 - distance) ** 1.37);
  }
  return ridge;
}

function upland(x, z) {
  let height = .11 + .12 * Math.sin(x * .24 + z * .18) + .10 * Math.cos(z * .32 - x * .18);
  for (const [cx, cz, rise, width, depth] of hills) {
    const distance = ((x - cx) / width) ** 2 + ((z - cz) / depth) ** 2;
    height += rise * Math.exp(-distance);
  }
  const farBank = riverX(z) - x - riverWidth(z);
  const foothillShelf = smooth(farBank, 2.45, 3.75) * (1 - smooth(farBank, 5.35, 7.45)) *
    smooth(z, -9.1, -5.4) * (1 - smooth(z, 7.4, 11.5));
  height = mix(height, 1.47 + .08 * Math.cos(z * .24), foothillShelf * .89);
  const headland = (waterfall.drop + 2.1) * Math.exp(-(((x - riverX(z)) / 7.5) ** 2)) *
    smooth(z, source - 7.2, source) * (1 - smooth(z, waterfall.start - .18, waterfall.end + 3.1));
  height += headland + 1.65 * terraceWeight(x, z) + ridgeHeight(x, z) +
    .13 * Math.sin(x * .43 + z * .37) * smooth(height, .45, 2.6);
  const meadow = 1 - smooth(Math.hypot((x + 17.8) / 9.2, (z + 17.9) / 7.2), .58, 1.18);
  height = mix(height, 2.05 + .21 * Math.sin(z * .24), meadow);
  return mix(height, hill.height, hillWeight(x, z));
}

/** Độ cao ban đầu của bản đồ tại (x, z). */
export function layoutHeight(x, z) {
  const edge = riverOffset(x, z);
  const fromShore = inland(x, z);
  if (fromShore < 0) return seaLevel - .10 - 1.36 * smooth(-fromShore, 0, 7.8);
  const beach = seaLevel - .10 + fromShore * .27;
  if (edge < 0) return Math.min(waterHeight(z) - .04 - .66 * smooth(-edge, 0, 1.2),
    mix(beach, upland(x, z), smooth(fromShore, .55, 5.2)));
  const valley = mix(waterHeight(z) - .04, upland(x, z), smooth(edge, 0, 3.35));
  return mix(beach, valley, smooth(fromShore, .55, 5.2));
}

/** Mặt nước tại (x, z): { kind: 'sea' | 'river' | 'falls', y } hoặc null. */
export function waterAt(x, z) {
  if (inland(x, z) <= 0) return { kind: 'sea', y: seaLevel - .012 };
  if (z < source || z > 25.5 || Math.abs(x - riverX(z)) > riverWidth(z)) return null;
  const kind = z >= waterfall.start - .16 && z <= waterfall.end + .33 ? 'falls' : 'river';
  return { kind, y: waterHeight(z) };
}
