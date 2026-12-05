// Toán camera quay quanh tâm nhìn. Hàm thuần, không gọi THREE.
const RAD = Math.PI / 180;

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** Giữ góc ngẩng trong [minPitch, maxPitch]. maxPitch < 90 để camera không lật khi nhìn thẳng xuống. */
export function clampPitch(pitch, { minPitch, maxPitch }) {
  return clamp(pitch, minPitch, Math.min(maxPitch, 89.5));
}

/** Đưa góc xoay về [0, 360). */
export const wrapAzimuth = a => ((a % 360) + 360) % 360;

/** Vector từ tâm nhìn tới camera. azimuth 0 → camera nằm phía +z. */
export function orbitOffset(azimuth, pitch, distance) {
  const h = Math.cos(pitch * RAD) * distance;
  return [Math.sin(azimuth * RAD) * h, Math.sin(pitch * RAD) * distance, Math.cos(azimuth * RAD) * h];
}

/** Hướng "phải" và "lên phía trước" của màn hình chiếu xuống mặt đất (x, z). */
export function screenAxes(azimuth) {
  const s = Math.sin(azimuth * RAD), c = Math.cos(azimuth * RAD);
  return { right: [c, -s], forward: [-s, -c] };
}

/**
 * Kéo chuột (dx, dy pixel) → dịch tâm nhìn trên mặt đất, để đất đi theo con trỏ.
 * unitsPerPixel: số mét trên một pixel theo chiều ngang màn hình.
 */
export function panDelta(dx, dy, azimuth, pitch, unitsPerPixel) {
  const { right, forward } = screenAxes(azimuth);
  const along = dy * unitsPerPixel / Math.max(0.2, Math.sin(pitch * RAD));
  const across = -dx * unitsPerPixel;
  return [right[0] * across + forward[0] * along, right[1] * across + forward[1] * along];
}
