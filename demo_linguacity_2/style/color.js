// Màu dạng số tuyến tính (linear sRGB) cho thuộc tính màu đỉnh. Hàm thuần, không gọi THREE.
const toLinear = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** '#rrggbb' → [r, g, b] tuyến tính 0..1 (khớp THREE.Color khi bật quản lý màu). */
export function hexToLinear(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [toLinear(((v >> 16) & 255) / 255), toLinear(((v >> 8) & 255) / 255), toLinear((v & 255) / 255)];
}

/** Trộn màu tại chỗ: out = out + (b − out)·t. */
export function lerpInto(out, b, t) {
  out[0] += (b[0] - out[0]) * t; out[1] += (b[1] - out[1]) * t; out[2] += (b[2] - out[2]) * t;
  return out;
}
