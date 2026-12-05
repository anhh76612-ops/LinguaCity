// Chuyển màu hex (sRGB) sang tuyến tính để làm vertex color, và trộn màu. Thuần JS, không THREE.

const toLinear = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** '#RRGGBB' → [r, g, b] tuyến tính (0..1), đúng không gian màu làm việc của three.js. */
export function linear(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [toLinear(((v >> 16) & 255) / 255), toLinear(((v >> 8) & 255) / 255), toLinear((v & 255) / 255)];
}

export function mixColor(a, b, t, out = [0, 0, 0]) {
  out[0] = a[0] + (b[0] - a[0]) * t;
  out[1] = a[1] + (b[1] - a[1]) * t;
  out[2] = a[2] + (b[2] - a[2]) * t;
  return out;
}

export function scaleColor(c, k, out = [0, 0, 0]) {
  out[0] = c[0] * k; out[1] = c[1] * k; out[2] = c[2] * k;
  return out;
}

/** Bảng màu tuyến tính dựng sẵn từ một object hex. */
export function linearPalette(hexes) {
  return Object.fromEntries(Object.entries(hexes).map(([k, v]) => [k, linear(v)]));
}
