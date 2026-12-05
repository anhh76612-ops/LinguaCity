// Style-check: đo độ gần của ảnh render với ảnh chuẩn old_2/old_4 bằng hai số:
//  1. hsSimilarity: hệ số Bhattacharyya giữa histogram Hue–Saturation của render và của ảnh chuẩn (0..1).
//  2. paletteCoverage: tỉ lệ pixel có sắc độ (a*, b*) gần một màu trong bảng màu khoá (bỏ qua độ sáng,
//     vì ánh sáng/bóng làm đổi độ sáng nhưng không được làm lệch sắc).
// Thuần JS trên mảng RGBA, chạy được trong trình duyệt và trong node test.
import { FOG, LIGHT, PALETTE, SKY, STYLE_CHECK } from '../style/tokens.js';

const srgbToLinear = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** sRGB 0..255 → CIE Lab (D65). */
export function rgbToLab(r, g, b) {
  const R = srgbToLinear(r / 255), G = srgbToLinear(g / 255), B = srgbToLinear(b / 255);
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047;
  const Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
  const Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883;
  const f = t => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const fx = f(X), fy = f(Y), fz = f(Z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

/** sRGB 0..255 → [hue 0..1, saturation 0..1, value 0..1]. */
export function rgbToHsv(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6; if (h < 0) h += 1;
  }
  return [h, max === 0 ? 0 : d / max, max / 255];
}

/** Histogram Hue–Saturation đã chuẩn hoá (tổng = 1). */
export function hsHistogram(rgba, { hueBins = STYLE_CHECK.hueBins, satBins = STYLE_CHECK.satBins } = {}) {
  const hist = new Float64Array(hueBins * satBins);
  let total = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    const [h, s] = rgbToHsv(rgba[i], rgba[i + 1], rgba[i + 2]);
    const hb = Math.min(hueBins - 1, Math.floor(h * hueBins)), sb = Math.min(satBins - 1, Math.floor(s * satBins));
    hist[sb * hueBins + hb]++; total++;
  }
  for (let k = 0; k < hist.length; k++) hist[k] /= total || 1;
  return hist;
}

export function bhattacharyya(p, q) {
  let s = 0;
  for (let k = 0; k < p.length; k++) s += Math.sqrt(p[k] * q[k]);
  return s;
}

export function averageHistogram(list) {
  const out = new Float64Array(list[0].length);
  for (const h of list) for (let k = 0; k < out.length; k++) out[k] += h[k] / list.length;
  return out;
}

/** Danh sách màu khoá dùng để đo (bảng màu địa hình + trời/sương/nắng). */
export function paletteLab() {
  const hexes = [...Object.values(PALETTE), FOG.color, SKY.horizon, SKY.middle, SKY.zenith, LIGHT.sunColor];
  return hexes.map(hex => {
    const v = parseInt(hex.slice(1), 16);
    return rgbToLab((v >> 16) & 255, (v >> 8) & 255, v & 255);
  });
}

/** Tỉ lệ pixel có (a*, b*) cách một màu khoá < deltaE. Pixel gần xám (chroma thấp) so với cả L để tránh đếm bừa. */
export function paletteCoverage(rgba, palette = paletteLab(), deltaE = STYLE_CHECK.deltaE) {
  let inside = 0, total = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    const [, a, b] = rgbToLab(rgba[i], rgba[i + 1], rgba[i + 2]);
    total++;
    for (const p of palette) {
      if (Math.hypot(a - p[1], b - p[2]) < deltaE) { inside++; break; }
    }
  }
  return inside / (total || 1);
}

/** Đo một ảnh render so với histogram tham chiếu. */
export function measure(rgba, referenceHistogram) {
  const hsSimilarity = bhattacharyya(hsHistogram(rgba), referenceHistogram);
  const coverage = paletteCoverage(rgba);
  return {
    hsSimilarity: +hsSimilarity.toFixed(3),
    paletteCoverage: +coverage.toFixed(3),
    pass: hsSimilarity >= STYLE_CHECK.hsSimilarity && coverage >= STYLE_CHECK.paletteCoverage,
  };
}

/** Đọc pixel của một ảnh/canvas, thu nhỏ về bề rộng sampleWidth (trình duyệt). */
export function readPixels(source, width = STYLE_CHECK.sampleWidth) {
  const sw = source.naturalWidth || source.width, sh = source.naturalHeight || source.height;
  const height = Math.max(1, Math.round((width * sh) / sw));
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, width, height);
  return ctx.getImageData(0, 0, width, height).data;
}
