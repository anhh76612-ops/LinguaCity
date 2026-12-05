// C4: khối đá lớn trên mặt tường đã ép. Hàm thuần, không gọi THREE.
//
// Mặt tường được chia thành các khối theo ô Voronoi 3 chiều (khối cao hơn rộng, như vách MegaKit).
// Mỗi khối là một MẶT PHẲNG riêng: lồi ra / lùi vào một đoạn ngẫu nhiên và nghiêng nhẹ. Giữa hai khối là
// một khe dọc lõm vào. Độ dịch chỉ theo phương ngang ra ngoài tường (hướng xuống dốc), nên mặt cắt vẫn đi
// xuống đơn điệu theo độ cao. Mọi thứ là hàm của vị trí thế giới → hai chunk kề nhau tính ra cùng một đỉnh.
//
// Luật góc nếp gấp (≥ foldMinAngle): độ chênh giữa hai khối kề nhau được trải trên bề rộng khe, nên chỗ gấp
// lệch tối đa atan(độ chênh / bề rộng khe); tham số mặc định giữ mức lệch dưới 50°. Có test đo góc thật.

function hash3(i, j, k, s) {
  let h = Math.imul(i * 374761393 + j * 668265263 + k * 1440662683 + s * 2147483647, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const smoothstep = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/**
 * Độ lồi ra (m, dương = ra phía không khí) của điểm (x, y, z) trên mặt tường.
 * cliff: { foldSpacing, foldHeight, foldDepth, foldJitter, creaseWidth, creaseDepth }
 */
export function blockOffset(x, y, z, cliff) {
  const s = Math.max(0.3, cliff.foldSpacing), sy = s * Math.max(0.3, cliff.foldHeight);
  const px = x / s, py = y / sy, pz = z / s;
  const bx = Math.floor(px), by = Math.floor(py), bz = Math.floor(pz);
  let d1 = Infinity, d2 = Infinity, c1x = 0, c1y = 0, c1z = 0, f1x = 0, f1y = 0, f1z = 0, c2x = 0, c2y = 0, c2z = 0;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
    const ix = bx + a, iy = by + b, iz = bz + c;
    const fx = ix + 0.15 + 0.7 * hash3(ix, iy, iz, 1), fy = iy + 0.15 + 0.7 * hash3(ix, iy, iz, 2), fz = iz + 0.15 + 0.7 * hash3(ix, iy, iz, 3);
    const d = (px - fx) ** 2 + (py - fy) ** 2 + (pz - fz) ** 2;
    if (d < d1) { d2 = d1; c2x = c1x; c2y = c1y; c2z = c1z; d1 = d; c1x = ix; c1y = iy; c1z = iz; f1x = fx; f1y = fy; f1z = fz; }
    else if (d < d2) { d2 = d; c2x = ix; c2y = iy; c2z = iz; }
  }
  // Mặt phẳng của một khối: lệch hằng + nghiêng tuyến tính (đo bằng mét quanh tâm khối)
  const plane = (ix, iy, iz, qx, qy, qz) => {
    const o = (hash3(ix, iy, iz, 4) - 0.5) * 2 * cliff.foldDepth;
    const gx = (hash3(ix, iy, iz, 5) - 0.5) * 2, gy = (hash3(ix, iy, iz, 6) - 0.5) * 2, gz = (hash3(ix, iy, iz, 7) - 0.5) * 2;
    return o + cliff.foldJitter * cliff.foldDepth * (gx * qx + gy * qy * 0.5 + gz * qz) / s;
  };
  const qx = x - f1x * s, qy = y - f1y * sy, qz = z - f1z * s;
  const o1 = plane(c1x, c1y, c1z, qx, qy, qz);
  const o2 = plane(c2x, c2y, c2z, qx, qy, qz);
  // Khoảng cách tới ranh giới hai ô (m, gần đúng): (d2 − d1) / (2·|f2 − f1|) theo đơn vị ô → nhân cỡ ô
  const gap = (Math.sqrt(d2) - Math.sqrt(d1)) * s * 0.5;
  const t = smoothstep(gap / Math.max(0.05, cliff.creaseWidth));
  return o1 * t + (o1 + o2) / 2 * (1 - t) - cliff.creaseDepth * (1 - t);
}

/** Độ khe 0..1 tại điểm (1 = giữa khe), dùng tô tối. */
export function creaseAmount(x, y, z, cliff) {
  const a = blockOffset(x, y, z, { ...cliff, creaseDepth: 0 });
  const b = blockOffset(x, y, z, cliff);
  return cliff.creaseDepth > 0 ? (a - b) / cliff.creaseDepth : 0;
}

/**
 * Vị trí cuối cùng của đỉnh lưới (i, j): lưới + ép ngang + khối đá. Ghi vào out [x, y, z].
 * Khối đá mạnh theo mức ép; vách đất chỉ có khối nông (dirtBlocks × độ sâu).
 */
export function wallPoint(hf, press, cliff, i, j, out) {
  const n = hf.n;
  i = i < 0 ? 0 : i >= n ? n - 1 : i;
  j = j < 0 ? 0 : j >= n ? n - 1 : j;
  const g = j * n + i;
  let x = hf.x(i) + press.dx[g], z = hf.z(j) + press.dz[g];
  const y = hf.data[g], p = press.press[g];
  if (p > 0 && cliff.foldDepth > 0) {
    const r = press.rock[g];
    const s = p * p * (r + (1 - r) * cliff.dirtBlocks);
    const gx = press.gradX[g], gz = press.gradZ[g], l = Math.hypot(gx, gz);
    if (s > 0 && l > 1e-6) {
      const o = blockOffset(x, y, z, cliff) * s;
      x -= gx / l * o; z -= gz / l * o; // ra phía không khí = hướng xuống dốc = −gradient
    }
  }
  out[0] = x; out[1] = y; out[2] = z;
  return out;
}
