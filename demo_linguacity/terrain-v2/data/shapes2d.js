// Hình học 2D trên mặt phẳng xz (thuần, dùng cho sinh địa hình).

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export function smoothstep(x, a, b) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Điểm gần nhất trên đường gấp khúc pts = [[x, z, ...extra], ...].
 * Trả về {distance, segment, t, extra:[...]} với extra nội suy tuyến tính giữa hai đầu đoạn.
 */
export function nearestOnPolyline(pts, x, z) {
  let best = { distance: Infinity, segment: 0, t: 0 };
  for (let s = 0; s < pts.length - 1; s++) {
    const [ax, az] = pts[s], [bx, bz] = pts[s + 1];
    const dx = bx - ax, dz = bz - az;
    const len2 = dx * dx + dz * dz || 1e-9;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / len2, 0, 1);
    const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t));
    if (d < best.distance) best = { distance: d, segment: s, t };
  }
  const a = pts[best.segment], b = pts[best.segment + 1];
  best.extra = a.slice(2).map((v, k) => lerp(v, b[k + 2], best.t));
  return best;
}

/**
 * Khoảng cách có dấu gần đúng tới ellipse (âm bên trong), đơn vị mét:
 * đo dọc tia từ tâm, d = (k − 1)·r(θ) với r(θ) là bán kính ellipse theo hướng đó.
 * Đủ chính xác để làm profile vách (sai số nhỏ khi ellipse không quá dẹt).
 */
export function sdEllipse(x, z, cx, cz, rx, rz) {
  const dx = x - cx, dz = z - cz;
  const k = Math.hypot(dx / rx, dz / rz);
  const radius = k > 1e-9 ? Math.hypot(dx, dz) / k : Math.min(rx, rz);
  return (k - 1) * radius;
}

/** Khoảng cách có dấu tới hình chữ nhật [x0, z0, x1, z1] (âm bên trong). */
export function sdRect(x, z, [x0, z0, x1, z1]) {
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hx = (x1 - x0) / 2, hz = (z1 - z0) / 2;
  const qx = Math.abs(x - cx) - hx, qz = Math.abs(z - cz) - hz;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0);
}

/** Toạ độ z của đường bờ tại x (nội suy tuyến tính, kẹp hai đầu). */
export function polylineZAt(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let k = 0; k < points.length - 1; k++) {
    const [x0, z0] = points[k], [x1, z1] = points[k + 1];
    if (x <= x1) return lerp(z0, z1, (x - x0) / (x1 - x0));
  }
  return points[points.length - 1][1];
}
