// Sinh địa hình tất định từ bố cục (LAYOUT) + seed.
//
// Độ cao = nền thung lũng (bám mực sông, gợn đồi, gồ ghề nhỏ)
//        + ruộng bậc thang (trường F_tây, lượng tử hoá thành bậc)
//        + khối núi đông (trường F_đông gãy mặt, 3 tầng vách + chóp đá ridged)
//        + khối đá lẻ (núi bàn nhỏ)
//        + núi xa ngoài bản đồ
//        → khoét lòng sông.
//
// Mỗi "đặc trưng bậc" (feature) có một trường liên tục F và các ngưỡng; mặt đất giữa hai ngưỡng là một "dải"
// (band) phẳng/nghiêng nhẹ, tại ngưỡng là vách đứng. Mesh cắt tam giác đúng theo đường đồng mức F = ngưỡng
// (marching triangles) nên vách luôn sắc và khớp với heightmap gameplay.
// heightAt(x, z, force) cho phép ép dải của từng feature (để tính độ cao hai bên chân/đỉnh vách).
import { FACET, FAR, WORLD } from '../style/tokens.js';
import { createFacetLattice } from './facets.js';
import { Heightmap } from './heightmap.js';
import { LAYOUT } from './layout-valley.js';
import { createNoise2D, fbm, ridged } from './noise.js';
import { lerp, nearestOnPolyline, smoothstep } from './shapes2d.js';

/** Nội suy bảng [[k, v], ...] (k tăng dần), kẹp hai đầu. */
export function interpTable(table, k) {
  if (k <= table[0][0]) return table[0][1];
  for (let i = 0; i < table.length - 1; i++) {
    const [k0, v0] = table[i], [k1, v1] = table[i + 1];
    if (k <= k1) return v0 + (v1 - v0) * ((k - k0) / (k1 - k0));
  }
  return table[table.length - 1][1];
}

export const WATER_REACH = 2.6; // điểm cách mép nước < mức này có mực nước (để dựng mặt nước, bọt)

/**
 * @param {number} seed
 * @param {object} layout  mặc định LAYOUT thung lũng
 */
export function generateTerrain(seed = 1, layout = LAYOUT) {
  const half = WORLD.size / 2;
  const N = Object.fromEntries(['warp', 'jag', 'roll', 'bump', 'und', 'peak', 'terr', 'rock', 'far', 'ledge', 'lipJag', 'tower']
    .map(name => [name, createNoise2D(seed, name)]));
  const lattice = createFacetLattice(seed, { size: FACET.size, jitter: FACET.jitter, half });
  const M = layout.massif, W = layout.hills, F0 = layout.floor;

  // ---- Sông ----
  const channels = layout.rivers.map(r => ({ id: r.id, points: r.points, falls: new Set() }));
  const waterfalls = [];
  for (const ch of channels) {
    for (let s = 0; s < ch.points.length - 1; s++) {
      const a = ch.points[s], b = ch.points[s + 1];
      // Thác = tụt đủ sâu trên một đoạn ngắn (đoạn dài thoai thoải ngoài bản đồ không phải thác).
      if (a[3] - b[3] >= layout.fallsMinDrop && Math.hypot(b[0] - a[0], b[1] - a[1]) <= layout.fallsMaxLength) {
        ch.falls.add(s);
        waterfalls.push({ channel: ch.id, x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, top: a[3], bottom: b[3],
          halfWidth: Math.max(a[2], b[2]), from: [a[0], a[1]], to: [b[0], b[1]] });
      }
    }
  }

  /** Kênh sông gần nhất: khoảng cách tới tâm, tới mép nước (âm = trong nước), mực nước, có phải thác. */
  function riverInfo(x, z) {
    let best = null;
    for (const ch of channels) {
      const near = nearestOnPolyline(ch.points, x, z);
      const [halfWidth, level] = near.extra;
      const edge = near.distance - halfWidth;
      if (!best || edge < best.edge) {
        best = { distance: near.distance, edge, halfWidth, level, falls: ch.falls.has(near.segment), channel: ch.id };
      }
    }
    return best;
  }

  // ---- Trường gãy mặt (dò lưới một lần cho cả 4 trường) ----
  const outcrops = layout.outcrops;
  /** out = [F_đông, chópĐá, gợnMặtTầng, F_khốiĐá] (chưa gãy mặt). */
  function rawFields(x, z, out) {
    let F = (x - interpTable(M.front, z)) + fbm(N.warp, x / M.warpScale, z / M.warpScale, 3) * M.warpAmp
      + N.jag(x / M.jagScale, z / M.jagScale) * M.jagAmp;
    // Sâu trong khối núi F tăng chậm lại → mặt trên không tự leo hết các tầng cao…
    if (F > M.soften.at) F = M.soften.at + (F - M.soften.at) * M.soften.rate;
    // …chỉ các "đốm tháp" mới vượt lên tầng cao → từng tháp đá khối đứng riêng, vách cột (như ảnh chuẩn).
    const tw = M.towers;
    F += tw.amp * smoothstep(fbm(N.tower, x / tw.scale, z / tw.scale, 2), tw.on[0], tw.on[1]) * smoothstep(F, tw.from[0], tw.from[1]);
    out[0] = F;
    // Đỉnh trên mặt tầng: gò tròn lớn (fbm) pha ít sống ridged → khối mềm, chỉ vài chỗ sắc (không thành rừng gai).
    const pu = x / M.peakScale, pv = z / M.peakScale;
    const mound = 0.5 + 0.5 * fbm(N.peak, pu * 0.6 + 13, pv * 0.6 - 7, 3);
    out[1] = M.peakHeight * Math.pow(M.peakRidge * ridged(N.peak, pu, pv, 3) + (1 - M.peakRidge) * mound, M.peakPow);
    out[2] = fbm(N.und, x / 14, z / 14, 2) * M.undulation;
    let best = -Infinity;
    for (const [ox, oz, r] of outcrops) best = Math.max(best, r - Math.hypot(x - ox, z - oz));
    out[3] = best + N.rock(x / 5, z / 5) * layout.outcropJag;
    let sp = 0;
    for (const [sx, sz, sh, sr, shape] of M.spires ?? []) {
      const d = Math.hypot(x - sx, z - sz) / sr;
      if (d >= 1) continue;
      sp = Math.max(sp, shape === 'dome' ? sh * Math.sqrt(1 - d * d) : sh * Math.pow(1 - d, 1.15));
    }
    out[4] = sp;
    return out;
  }
  const faceted = lattice.facetizeVector(rawFields, 5);

  /** Độ dâng trơn của sườn tây (đơn vị F, chưa uốn): dùng cho độ cao mặt sườn → sườn thoải đều. */
  function hillBase(x, z) {
    const zone = 1 - smoothstep(z, W.zoneEnd[0], W.zoneEnd[1]);
    if (zone <= 0) return 0;
    return Math.max(0, (interpTable(W.foot, z) - x) * W.gradient) * zone;
  }

  /** Trường đồi tây đã uốn (trơn, không gãy mặt): chỉ quyết định vị trí gờ → mép gờ lượn mềm, gồ ghề nhẹ. */
  function hillField(x, z) {
    const zone = 1 - smoothstep(z, W.zoneEnd[0], W.zoneEnd[1]);
    if (zone <= 0) return 0;
    const rise = (interpTable(W.foot, z) - x) * W.gradient + fbm(N.terr, x / W.warpScale, z / W.warpScale, 2) * W.warpAmp
      + N.lipJag(x / W.jagScale, z / W.jagScale) * W.jagAmp;
    return Math.max(0, rise) * zone;
  }

  // ---- Dải (band) của từng feature ----
  const hillBand = F => { let k = -1; for (let i = 0; i < W.ledges.length; i++) if (F >= W.ledges[i]) k = i; return k; };
  const massifBand = F => { let k = -1; for (let i = 0; i < M.tiers.length; i++) if (F >= M.tiers[i].at) k = i; return k; };
  const outcropBand = F => (F >= 0 ? 0 : -1);

  /** Độ cao gờ thứ i tại (x, z): đổi dần dọc theo gờ, có đoạn tắt hẳn (sườn liền một mạch). */
  const ledgeDrop = (i, x, z) => W.drop[i]
    * smoothstep(N.ledge(x / W.dropScale + 17.3 * i, z / W.dropScale - 11.1 * i), W.dropFade[0], W.dropFade[1]);

  /**
   * Sườn đồi thoải: dốc nhẹ đều (slope × F) cộng độ cao đủ của các gờ đã vượt qua. Ngay trên gờ k chỉ "nhảy"
   * đúng độ cao gờ tại chỗ đó; phần còn thiếu (chỗ gờ thấp/tắt) trải thành dốc thoải trong `ramp` đơn vị F
   * → mặt sườn xa gờ không gợn theo nhiễu độ cao gờ. Mép trên gờ bo nhẹ.
   */
  function hillSurface(F, k, x, z) {
    let h = W.slope * hillBase(x, z);
    for (let i = 0; i < k; i++) h += W.drop[i];
    if (k >= 0) {
      const d = ledgeDrop(k, x, z);
      h += d + (W.drop[k] - d) * smoothstep(F - W.ledges[k], 0, W.ramp);
      const strength = Math.min(1, 2 * d / W.drop[k]);
      h -= W.lipBevel * strength * (1 - smoothstep(F - W.ledges[k], 0, W.lipWidth));
    }
    return h;
  }

  function massifSurface(F, k, fv) {
    if (k < 0) return 0;
    const t = M.tiers[k];
    let h = t.h + t.slope * (F - t.at) + fv[2] - t.bevel * (1 - smoothstep(F - t.at, 0, t.bevelWidth));
    const next = M.tiers[k + 1];
    if (next?.apron) h += next.apron.height * smoothstep(F - (next.at - next.apron.width), 0, next.apron.width);
    if (t.peaks) {
      // Chóp mọc giữa mặt tầng, thấp dần về 0 trước mép tầng kế tiếp (tầng dưới không cao hơn chân tầng trên).
      const fade = next ? 1 - smoothstep(F, next.at - M.peakFrom[1] * 0.7, next.at - 0.5) : 1;
      h += fv[1] * smoothstep(F - t.at, M.peakFrom[0], M.peakFrom[1]) * fade;
    }
    if (k >= 1) h += fv[4] * smoothstep(F - t.at, 1, 6);   // đỉnh riêng: mọc lên từ mặt tầng, không sát mép
    return h;
  }

  /** Khối đá lẻ gần nhất (chỉ số trong outcrops). */
  function nearestOutcrop(x, z) {
    let best = -Infinity, idx = 0;
    for (let i = 0; i < outcrops.length; i++) {
      const [ox, oz, r] = outcrops[i];
      const f = r - Math.hypot(x - ox, z - oz);
      if (f > best) { best = f; idx = i; }
    }
    return idx;
  }

  /** below: độ cao đất tại (x, z) chưa tính khối đá (để cao nguyên có mặt trên phẳng tuyệt đối). */
  function outcropSurface(F, k, x, z, fv, below) {
    if (k < 0) return 0;
    const i = nearestOutcrop(x, z);
    const [, , , height, kind] = outcrops[i];
    if (kind === 'earth' && plateauTop[i] !== undefined) {
      return Math.max(layout.plateauMinRise, plateauTop[i] - below) - 0.3 * (1 - smoothstep(F, 0, 1.2));
    }
    return height + 0.05 * F + fv[2] * 0.5 - 0.5 * (1 - smoothstep(F, 0, 1.4));
  }

  // ---- Khe rãnh ----
  const gullies = (layout.gullies ?? []).map(g => {
    let len = 0;
    for (let i = 1; i < g.points.length; i++) len += Math.hypot(g.points[i][0] - g.points[i - 1][0], g.points[i][1] - g.points[i - 1][1]);
    return { ...g, len };
  });
  /** Độ sâu khe rãnh tại (x, z): chữ V nông, sâu nhất giữa khe, nông dần hai đầu và khi tới gần sông. */
  function gullyDepth(x, z, r) {
    let d = 0;
    for (const g of gullies) {
      const near = nearestOnPolyline(g.points, x, z);
      if (near.distance >= g.width) continue;
      // Vị trí dọc khe (0..1) ước lượng từ đoạn gần nhất.
      let along = 0;
      for (let i = 0; i < near.segment; i++) along += Math.hypot(g.points[i + 1][0] - g.points[i][0], g.points[i + 1][1] - g.points[i][1]);
      const a = g.points[near.segment], b = g.points[near.segment + 1];
      along = (along + Math.hypot(b[0] - a[0], b[1] - a[1]) * near.t) / g.len;
      const ends = smoothstep(along, 0, 0.25) * (1 - smoothstep(along, 0.8, 1));
      const v = 1 - smoothstep(near.distance, 0, g.width);
      d = Math.max(d, g.depth * v * ends);
    }
    return d * smoothstep(r.edge, layout.gullyRiverFade[0], layout.gullyRiverFade[1]);
  }

  // ---- Nền ----
  const valleyLevel = z => interpTable(layout.valleyLevel, z);
  function baseHeight(x, z, r) {
    const d = Math.max(0, r.edge);
    let h = valleyLevel(z) + F0.above + F0.rise * Math.min(d, F0.riseCap);
    // Gồ ghề theo vùng: tắt sát bờ và trên đường (nền nhà được san sau), đồi tây gợn lớn hơn.
    const relief = smoothstep(r.edge, F0.reliefRiver[0], F0.reliefRiver[1])
      * smoothstep(pathEdge(x, z), F0.reliefPath[0], F0.reliefPath[1]);
    const hilly = 1 + F0.hillRolling * smoothstep(hillBase(x, z), 1, 8);
    h += fbm(N.roll, x / F0.rollingScale, z / F0.rollingScale, 3) * F0.rolling * hilly * smoothstep(d, 4, 22);
    h += N.bump(x / F0.bumpScale, z / F0.bumpScale) * F0.bump * relief;
    return h;
  }

  /**
   * Núi xa: chỉ ngoài bản đồ, chừa hành lang thung lũng dọc sông. Nhiều dải ở khoảng cách khác nhau
   * (dải gần thấp, gãy nhọn; dải xa cao, khối lớn) → các lớp núi chồng lên nhau, sương làm nhạt dần.
   */
  function farMountains(x, z, r) {
    const out = Math.max(Math.abs(x), Math.abs(z)) - half;
    if (out <= FAR.from) return 0;
    const corridor = smoothstep(r.edge, FAR.corridor[0], FAR.corridor[1]);
    let h = 0;
    FAR.layers.forEach((L, i) => {
      const m = smoothstep(out, L.from, L.full);
      if (m <= 0) return;
      const fade = L.until ? 1 - smoothstep(out, L.until[0], L.until[1]) : 1;
      // Khối núi tròn mềm: trộn sống ridged với gò fbm, lấy trung bình 5 mẫu quanh điểm (làm tròn đỉnh, bớt gai).
      const u = x / L.scale + 31 * i, v = z / L.scale - 17 * i, e = L.soft;
      let s = 0;
      for (const [du, dv] of [[0, 0], [e, 0], [-e, 0], [0, e], [0, -e]]) {
        s += L.ridge * ridged(N.far, u + du, v + dv, 3) + (1 - L.ridge) * (0.5 + 0.5 * fbm(N.far, u + du + 9, v + dv - 4, 3));
      }
      h = Math.max(h, m * fade * (L.height * Math.pow(s / 5, L.pow) + L.lift * m));
    });
    return corridor * h;
  }

  function carveRiver(h, r) {
    const { edge, halfWidth, level, distance } = r;
    if (edge < 0) return Math.min(h, level - layout.riverDepth * (1 - (distance / halfWidth) ** 2));
    if (edge < layout.bankRaise) h = Math.max(h, level + 0.07 + 0.16 * edge);
    const wall = level + 0.1 + edge * layout.bankSlope;
    return lerp(Math.min(h, wall), h, smoothstep(edge, layout.carve[0], layout.carve[1]));
  }

  const fv = new Float64Array(5);
  /**
   * Độ cao tại (x, z). force: [dảiĐồiTây, dảiKhốiĐông, dảiKhốiĐá] (undefined = dải tự nhiên của điểm).
   */
  function heightAt(x, z, force) {
    const h = naturalHeight(x, z, force);
    // Nền nhà: san phẳng về độ cao tâm nền, chuyển mềm trong `siteBlend` m quanh mép nền.
    for (const site of sites) {
      const d = Math.hypot(x - site.x, z - site.z);
      if (d >= site.r + layout.siteBlend) continue;
      const w = 1 - smoothstep(d, site.r, site.r + layout.siteBlend);
      return h + (site.h - h) * w;
    }
    return h;
  }

  function naturalHeight(x, z, force) {
    const r = riverInfo(x, z);
    faceted(x, z, fv);
    const fw = hillField(x, z);
    let h = baseHeight(x, z, r);
    h += hillSurface(fw, force?.[0] ?? hillBand(fw), x, z);
    h += massifSurface(fv[0], force?.[1] ?? massifBand(fv[0]), fv);
    h -= gullyDepth(x, z, r);
    h += outcropSurface(fv[3], force?.[2] ?? outcropBand(fv[3]), x, z, fv, h);
    h += farMountains(x, z, r);
    return carveRiver(h, r);
  }

  // Cao nguyên: mặt trên = đất tại tâm (chưa tính khối) + độ cao.
  const plateauTop = [];
  // Phía dốc lên: mặt phẳng chìm vào sườn, chỉ còn gờ thấp plateauMinRise (bậc cắt vào đồi).
  outcrops.forEach(([ox, oz, , oh, kind], i) => {
    if (kind === 'earth') plateauTop[i] = naturalHeight(ox, oz, [undefined, undefined, -1]) + oh;
  });

  // Nền nhà (độ cao tâm tính một lần trên địa hình tự nhiên).
  const sites = (layout.buildingSites ?? []).map(([id, sx, sz, sr]) => ({ id, x: sx, z: sz, r: sr, h: naturalHeight(sx, sz) }));

  /** Giá trị 3 trường bậc tại (x, z): [F_tây, F_đông, F_khốiĐá] (đúng trường dùng để cắt vách). */
  const fv2 = new Float64Array(5);
  function fieldsAt(x, z, out = new Float64Array(3)) {
    faceted(x, z, fv2);
    out[0] = hillField(x, z); out[1] = fv2[0]; out[2] = fv2[3];
    return out;
  }

  const raw = new Float64Array(4);
  const rawField = [
    (x, z) => hillField(x, z),
    (x, z) => rawFields(x, z, raw)[0],
    (x, z) => rawFields(x, z, raw)[3],
  ];
  /** Hướng (đơn vị, trên mặt xz) đi xuống dải thấp hơn của feature fi, tính trên trường trơn (liên tục). */
  function downhill(fi, x, z) {
    const f = rawField[fi], e = 0.6;
    const gx = f(x + e, z) - f(x - e, z), gz = f(x, z + e) - f(x, z - e);
    const len = Math.hypot(gx, gz) || 1;
    return [-gx / len, -gz / len];
  }

  /** Các đặc trưng bậc: ngưỡng (vị trí vách), loại vách, hàm dải. */
  const features = [
    { id: 'hills', kind: 'ledge', thresholds: W.ledges.slice(), bandOf: hillBand },
    { id: 'massif', kind: 'cliff', thresholds: M.tiers.map(t => t.at), bandOf: massifBand },
    { id: 'outcrops', kind: 'cliff', thresholds: [0], bandOf: outcropBand },
  ];

  /** Khoảng cách tới đường đất gần nhất trừ nửa bề rộng (âm = trên đường). */
  function pathEdge(x, z) {
    let best = Infinity;
    for (const p of layout.paths) best = Math.min(best, nearestOnPolyline(p.points, x, z).distance - p.width / 2);
    return best;
  }

  /** Mực nước gần (x, z) hoặc null nếu xa sông. */
  function waterLevelAt(x, z, r = riverInfo(x, z)) {
    return r.edge < WATER_REACH ? r.level : null;
  }

  /** Nước tại (x, z): {kind: 'river' | 'falls', level} hoặc null. */
  function waterAt(x, z) {
    const r = riverInfo(x, z);
    if (r.edge >= 0) return null;
    return { kind: r.falls ? 'falls' : 'river', level: r.level };
  }

  const heightmap = new Heightmap().fill((x, z) => heightAt(x, z));

  return {
    seed,
    layout,
    lattice,
    heightmap,
    heightAt,
    fieldsAt,
    hillField,
    features,
    downhill,
    riverInfo,
    /** Kiểu khối đá lẻ gần (x, z): 'earth' (cao nguyên đất) hoặc 'rock'. */
    outcropKindAt: (x, z) => outcrops[nearestOutcrop(x, z)][4] ?? 'rock',
    waterAt,
    waterLevelAt,
    waterfalls,
    pathEdge,
    valleyLevel,
  };
}
