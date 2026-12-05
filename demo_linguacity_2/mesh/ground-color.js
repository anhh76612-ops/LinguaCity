// C2 (bản đầu): màu cỏ và bờ nước, chép cách pha màu của bản cũ (trừ lớp đá xám trên núi —
// vách sẽ do C5 tô theo độ dốc). Đọc độ cao y từ heightfield, nên màu đổi theo khi cọ sửa đất.
import { PALETTE, GRASS } from '../style/tokens.js';
import { hexToLinear, lerpInto } from '../style/color.js';
import { riverOffset, inland, terraceWeight, hillWeight } from '../data/layout.js';

const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const C = Object.fromEntries(Object.entries(PALETTE).map(([k, v]) => [k, hexToLinear(v)]));

/** Màu đỉnh mặt đất tại (x, y, z), ghi vào out. */
export function groundColor(x, y, z, out = [0, 0, 0]) {
  const edge = riverOffset(x, z);
  const fromShore = inland(x, z);
  const waves = Math.sin(x * .38 + z * .27) * Math.cos(z * .23 - x * .12);
  out[0] = C.olive[0]; out[1] = C.olive[1]; out[2] = C.olive[2];
  lerpInto(out, C.warm, .24 + .18 * waves);
  lerpInto(out, C.green, smooth(y, .25, 4.3) * .78 * GRASS.toneByHeight / .4);
  lerpInto(out, C.shade, terraceWeight(x, z) * .25);
  lerpInto(out, C.warm, hillWeight(x, z) * (.20 + .08 * waves));
  lerpInto(out, C.shade, smooth(y, 1.4, 3.6) * (Math.sin(x * .46 - z * .34) * .18 + .20));
  lerpInto(out, C.green, (1 - smooth(edge, 1.05, 5.7)) * (.22 + .12 * waves));
  // Mảng màu lớn loang trên cỏ
  const patch = Math.sin(x / GRASS.patchScale * 3.1 + z / GRASS.patchScale * 1.7) * Math.sin(z / GRASS.patchScale * 2.6 - x / GRASS.patchScale * 1.4);
  lerpInto(out, C.warm, smooth(patch, .40, .85) * GRASS.patchStrength / .12 * .16);
  if (edge >= 0) {
    lerpInto(out, C.sand, (1 - smooth(edge, .28, 1.05)) * .86);
    lerpInto(out, C.wetShore, (1 - smooth(edge, 0, .38)) * .75);
  } else {
    out[0] = C.below[0]; out[1] = C.below[1]; out[2] = C.below[2];
  }
  if (fromShore < 4.4) {
    lerpInto(out, C.shore, (1 - smooth(fromShore, 1.15, 4.4)) * .92);
    lerpInto(out, C.wetShore, (1 - smooth(fromShore, -.1, .85)) * .68);
  }
  return out;
}
