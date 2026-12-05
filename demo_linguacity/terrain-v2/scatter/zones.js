// Vùng sinh thái: mật độ rừng và loại cây theo dạng địa hình (dùng chung cho rải cây và tô màu cỏ dưới tán).
import { createNoise2D, fbm } from '../data/noise.js';
import { smoothstep } from '../data/shapes2d.js';

/**
 * @returns {{ at(x:number, z:number): {forest:number, pine:number, zone:string} }}
 */
export function createZones(gen) {
  const n = createNoise2D(gen.seed, 'forest');
  const ledges = gen.features[0].thresholds;
  const f = new Float64Array(3);

  function at(x, z) {
    gen.fieldsAt(x, z, f);
    const clump = 0.5 + 0.5 * fbm(n, x / 22, z / 22, 3);          // 0..1, rừng thành mảng
    const river = gen.riverInfo(x, z);
    const massif = gen.features[1].bandOf(f[1]);
    let forest, pine, zone;
    if (f[2] >= 0) { zone = 'rock'; forest = 0.35 * clump; pine = 0.9; }
    else if (massif >= 0) {
      zone = 'massif';
      forest = smoothstep(clump, 0.38, 0.68) * (massif === 0 ? 0.6 : 0.75);
      pine = 0.92;
    } else if (f[0] >= ledges[0]) {
      // Đồi thoải phía tây: phần lớn là đồng cỏ trống, thông mọc thành cụm; lên cao (xa sông) rừng dày dần.
      zone = 'hill';
      const high = smoothstep(f[0], ledges[ledges.length - 2], ledges[ledges.length - 1] + 6);
      forest = smoothstep(clump, 0.55 - 0.2 * high, 0.78 - 0.15 * high) * (0.4 + 0.4 * high);
      pine = 0.82;
    } else {
      zone = 'valley';
      const south = smoothstep(z, 30, 70);                        // rừng tiền cảnh phía nam
      const bank = smoothstep(river.edge, 3, 7) * (1 - smoothstep(river.edge, 7, 18));
      forest = Math.max(south * smoothstep(clump, 0.42, 0.66) * 0.7, bank * smoothstep(clump, 0.45, 0.7) * 0.35, smoothstep(clump, 0.72, 0.88) * 0.35);
      pine = 0.45 + 0.4 * south;
    }
    return { forest, pine, zone };
  }
  return { at };
}
