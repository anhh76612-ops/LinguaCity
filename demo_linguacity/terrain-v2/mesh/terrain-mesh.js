// Mesh địa hình (flat shading, low-poly):
// - Bản đồ: mỗi tam giác lưới mặt gãy (FACET.size) chia s×s tam giác nhỏ → núi gãy mặt lớn khớp cạnh lưới.
// - Nền xa: lưới ô to dần ra chân trời, nối khít vào mép bản đồ, cùng hàm độ cao.
// - Vách: mỗi tam giác bị cắt theo đường đồng mức F = ngưỡng của từng feature (marching triangles);
//   hai bên đường cắt là hai dải độ cao khác nhau, giữa chúng dựng một tấm vách đứng chia hàng, hàng giữa phồng/lõm.
// - Màu: theo từng mặt (độ dốc, vùng, cát ven sông, đường đất, cỏ dưới rừng), không nội suy giữa các mặt.
// - Nước: tam giác của chính lưới này ở mực nước; bọt theo đúng đường bờ của mesh đất.
// Hàm buildTerrainData thuần JS (test được); makeTerrain dùng THREE.
import * as THREE from 'three';
import { WATER_REACH } from '../data/generate.js';
import { createNoise2D, hash2 } from '../data/noise.js';
import { createZones } from '../scatter/zones.js';
import { linearPalette, mixColor } from '../style/color.js';
import { BACKDROP, FACET, LIGHT, PALETTE, SHADING, SLOPE, TERRAIN, WALL, WATER, WORLD } from '../style/tokens.js';
import { makeRockMaterial } from './rock-material.js';
import { createWallStyle, insertBench, profileOffset, rowDepths, shoulderSize, spurSize } from './wall-profile.js';

const P = linearPalette(PALETTE);
const DEG = Math.PI / 180;
const clamp01 = v => Math.min(1, Math.max(0, v));
const smooth = (x, a, b) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const SUN = (() => {
  const el = LIGHT.sunElevationDeg * DEG, az = LIGHT.sunAzimuthDeg * DEG;
  return [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)];
})();
const FEATURE_ROWS = [WALL.rows.hills, WALL.rows.massif, WALL.rows.outcrops];

function newSink() { return { pos: [], nrm: [], col: [], tris: 0, walls: 0 }; }

/** Kho đỉnh dùng chung (khoá theo toạ độ): độ cao tự nhiên, trường bậc, mực nước. */
function createStore(gen) {
  const map = new Map();
  const x = [], z = [], h = [], lvl = [], f = [];
  function at(px, pz) {
    const key = `${Math.round(px * 1024)}|${Math.round(pz * 1024)}`;
    let i = map.get(key);
    if (i !== undefined) return i;
    i = x.length;
    map.set(key, i);
    x.push(px); z.push(pz);
    f.push(gen.fieldsAt(px, pz, new Float64Array(3)));
    h.push(gen.heightAt(px, pz));
    const r = gen.riverInfo(px, pz);
    lvl.push(r.edge < WATER_REACH ? r.level : NaN);
    return i;
  }
  return { at, x, z, h, lvl, f, get size() { return x.length; } };
}

/**
 * Dựng toàn bộ dữ liệu mesh.
 * @param {object} gen  kết quả generateTerrain
 * @param {{subdiv?:number, backdrop?:boolean, growth?:number}} opt
 */
export function buildTerrainData(gen, opt = {}) {
  const subdiv = opt.subdiv ?? FACET.subdiv.desktop;
  const half = WORLD.size / 2;
  const store = createStore(gen);
  const zones = createZones(gen);
  const wallNoise = createNoise2D(gen.seed, 'wall-bulge');
  const wallStyle = createWallStyle(gen.seed);
  const patchNoise = createNoise2D(gen.seed, 'grass-patch');
  const features = gen.features;
  const perSide = WORLD.size / WORLD.chunkSize;
  const chunks = Array.from({ length: perSide * perSide }, newSink);
  const backdrop = newSink();
  const wallSink = { ...newSink(), mask: [] };   // mọi vách gom một mesh riêng (vật liệu đá có texture)
  const water = { pos: [], col: [], tris: 0, steep: 0 };
  const foam = [];
  const stats = { cuts: 0, walls: 0, maxWall: 0 };

  // Mật độ rừng (cho màu cỏ dưới tán) đổi chậm: nhớ theo ô 2 m.
  const forestCache = new Map();
  const forestAt = (x, z) => {
    const key = Math.round(x / 2) * 100003 + Math.round(z / 2);
    let v = forestCache.get(key);
    if (v === undefined) { v = zones.at(Math.round(x / 2) * 2, Math.round(z / 2) * 2).forest; forestCache.set(key, v); }
    return v;
  };

  // ---------- Màu ----------
  const tmp = [0, 0, 0], tmp2 = [0, 0, 0];
  function rockColor(n, salt, out, stone = false) {
    const facing = clamp01(0.5 + (n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]) * 0.85);
    if (stone) mixColor(P.rockMid, P.rockLit, 0.3 + 0.55 * facing, out);   // gờ đá đồi tây: sáng, ít phụ thuộc hướng
    else if (facing < 0.5) mixColor(P.rockShade, P.rockMid, facing * 2, out);
    else mixColor(P.rockMid, P.rockLit, (facing - 0.5) * 2, out);
    const k = 0.92 + 0.15 * salt;
    out[0] *= k; out[1] *= k; out[2] *= k;
    return out;
  }

  /** Vách đất (cao nguyên nhỏ đồi tây): nâu đất, sáng dần về phía nắng. */
  function earthColor(n, salt, out) {
    const facing = clamp01(0.5 + (n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]) * 0.85);
    mixColor(P.soil, P.path, 0.2 + 0.6 * facing, out);
    const k = 0.9 + 0.16 * salt;
    out[0] *= k; out[1] *= k; out[2] *= k;
    return out;
  }

  const hillAt = gen.hillField;
  function grassColor(x, z, y, bands, out) {
    const patch = 0.5 + 0.5 * patchNoise(x / TERRAIN.patchScale, z / TERRAIN.patchScale);
    const sunny = smooth(patch, 0.3, 0.75);
    mixColor(P.grassMid, P.grassSun, 0.15 + 0.6 * sunny, out);
    const hill = hillAt(x, z);
    if (hill > 0) {
      // Đồi thoải phía tây: cỏ vàng loang thành mảng lớn, vàng hơn khi lên cao (như ảnh chuẩn), không theo dải.
      const golden = smooth(0.5 + 0.5 * patchNoise(x / 52 + 40, z / 52 - 13), 0.35, 0.7) * (0.35 + 0.5 * smooth(hill, 1, 14));
      mixColor(out, P.dryGrassLight, golden * 0.85, out);
    } else if (bands[1] >= 1 || y > 20) mixColor(out, P.dryGrass, 0.12, out);
    const forest = forestAt(x, z);
    if (forest > 0.35) mixColor(out, P.grassShade, TERRAIN.forestShade * smooth(forest, 0.35, 0.75), out);
    return out;
  }

  /** Màu một mặt đất. n: pháp tuyến mặt; c: tâm mặt. */
  function groundColor(n, cx, cy, cz, bands, salt, r, out) {
    const slope = Math.acos(Math.min(1, n[1])) / DEG;
    if (r.edge < WATER_REACH && cy < r.level - 0.03) {
      // Đáy sông: cát → đá sẫm theo độ sâu.
      mixColor(P.sand, P.rockShade, smooth(r.level - cy, 0.15, 1.6) * 0.55, out);
    } else if (slope > SLOPE.cliffMin || (slope > SLOPE.lipMin && salt < (slope - SLOPE.lipMin) / (SLOPE.cliffMin - SLOPE.lipMin))) {
      rockColor(n, salt, out);
    } else if (slope > SLOPE.lipMin) {
      mixColor(P.grassLip, P.grassMid, 0.25, out);
    } else if (r.edge < TERRAIN.sandEdge && cy < r.level + TERRAIN.sandAbove) {
      mixColor(P.sand, P.path, 0.15 * salt, out);
    } else if (gen.pathEdge(cx, cz) < 0) {
      mixColor(P.path, P.sand, 0.2 * salt, out);
    } else {
      grassColor(cx, cz, cy, bands, out);
    }
    const k = 1 - TERRAIN.tone / 2 + TERRAIN.tone * salt;
    out[0] *= k; out[1] *= k; out[2] *= k;
    return out;
  }

  // ---------- Hình học ----------
  function pushTri(sink, a, b, c, color, wantUp = null) {
    let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    let vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz);
    if (len < 1e-9) return null;
    nx /= len; ny /= len; nz /= len;
    if (wantUp && nx * wantUp[0] + ny * wantUp[1] + nz * wantUp[2] < 0) {
      [b, c] = [c, b]; nx = -nx; ny = -ny; nz = -nz;
    }
    sink.pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    for (let k = 0; k < 3; k++) { sink.nrm.push(nx, ny, nz); sink.col.push(color[0], color[1], color[2]); }
    sink.tris++;
    return [nx, ny, nz];
  }

  const bandsOf = poly => {
    const b = [0, 0, 0];
    for (let fi = 0; fi < 3; fi++) {
      let s = 0;
      for (const p of poly) s += p.f[fi];
      b[fi] = features[fi].bandOf(s / poly.length);
    }
    return b;
  };

  const heightOfPoint = (p, bands) => {
    if (p.vi >= 0) return store.h[p.vi];
    const force = [undefined, undefined, undefined];
    for (let fi = 0; fi < 3; fi++) if (p.mask & (1 << fi)) force[fi] = bands[fi];
    return gen.heightAt(p.x, p.z, force);
  };

  const levelOfPoint = p => {
    if (p.vi >= 0) return store.lvl[p.vi];
    const r = gen.riverInfo(p.x, p.z);
    return r.edge < WATER_REACH ? r.level : NaN;
  };

  function splitPoly(poly, fi, t) {
    let pos = false, neg = false;
    const d = poly.map(p => { const v = p.f[fi] - t || 1e-9; if (v > 0) pos = true; else neg = true; return v; });
    if (!pos || !neg) return null;
    const below = [], above = [], cut = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], dp = d[i], dq = d[(i + 1) % poly.length];
      (dp < 0 ? below : above).push(p);
      if ((dp < 0) !== (dq < 0)) {
        // Thứ tự cố định (theo x rồi z) → tam giác kề bên tính ra đúng cùng một điểm, từng bit.
        const swap = p.x > q.x || (p.x === q.x && p.z > q.z);
        const [u, w, du, dw] = swap ? [q, p, dq, dp] : [p, q, dp, dq];
        const s = du / (du - dw);
        const f = new Float64Array(3);
        for (let k = 0; k < 3; k++) f[k] = u.f[k] + (w.f[k] - u.f[k]) * s;
        f[fi] = t;
        const m = { x: u.x + (w.x - u.x) * s, z: u.z + (w.z - u.z) * s, f, vi: -1, mask: (p.mask & q.mask) | (1 << fi) };
        below.push(m); above.push(m); cut.push(m);
      }
    }
    return cut.length === 2 ? { below, above, cut } : null;
  }

  function emitFoam(pts, ys) {
    const L = pts.map(levelOfPoint);
    if (L.some(Number.isNaN)) return;
    if (Math.max(...L) - Math.min(...L) > 0.3) return;               // cạnh thác: không vẽ bọt
    const v = L.map((l, k) => l - ys[k]);                            // > 0: dưới nước
    if (v.every(a => a > 0) || v.every(a => a <= 0)) return;
    const cross = [];
    for (let e = 0; e < 3; e++) {
      const a = e, b = (e + 1) % 3;
      if ((v[a] > 0) === (v[b] > 0)) continue;
      const s = v[a] / (v[a] - v[b]);
      cross.push([pts[a].x + (pts[b].x - pts[a].x) * s, pts[a].z + (pts[b].z - pts[a].z) * s, L[a] + (L[b] - L[a]) * s]);
    }
    if (cross.length !== 2) return;
    // Hướng ra nước: gradient của v trên tam giác.
    const [p0, p1, p2] = pts;
    const ex1 = p1.x - p0.x, ez1 = p1.z - p0.z, ex2 = p2.x - p0.x, ez2 = p2.z - p0.z;
    const det = ex1 * ez2 - ex2 * ez1 || 1e-9;
    const dv1 = v[1] - v[0], dv2 = v[2] - v[0];
    let gx = (dv1 * ez2 - dv2 * ez1) / det, gz = (ex1 * dv2 - ex2 * dv1) / det;
    const gl = Math.hypot(gx, gz) || 1; gx /= gl; gz /= gl;
    foam.push({ x0: cross[0][0], z0: cross[0][1], x1: cross[1][0], z1: cross[1][1], y: (cross[0][2] + cross[1][2]) / 2, nx: gx, nz: gz });
  }

  function emitPolygon(poly, sink) {
    const bands = bandsOf(poly);
    const ys = poly.map(p => heightOfPoint(p, bands));
    for (let k = 1; k + 1 < poly.length; k++) {
      const ids = [0, k, k + 1];
      const v = ids.map(i => [poly[i].x, ys[i], poly[i].z]);
      const cx = (v[0][0] + v[1][0] + v[2][0]) / 3, cy = (v[0][1] + v[1][1] + v[2][1]) / 3, cz = (v[0][2] + v[1][2] + v[2][2]) / 3;
      // Pháp tuyến để tô màu (pushTri tính lại để ghi).
      const ux = v[1][0] - v[0][0], uy = v[1][1] - v[0][1], uz = v[1][2] - v[0][2];
      const wx = v[2][0] - v[0][0], wy = v[2][1] - v[0][1], wz = v[2][2] - v[0][2];
      let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      const len = Math.hypot(nx, ny, nz);
      if (len < 1e-9) continue;
      nx /= len; ny /= len; nz /= len;
      if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const salt = hash2(cx, cz, 7);
      const r = gen.riverInfo(cx, cz);
      groundColor([nx, ny, nz], cx, cy, cz, bands, salt, r, tmp);
      pushTri(sink, v[0], v[1], v[2], tmp, [0, 1, 0]);
      if (r.edge < WATER_REACH) emitFoam(ids.map(i => poly[i]), ids.map(i => ys[i]));
    }
  }

  // Đoạn vách được gom lại rồi mới dựng: mỗi đầu mút dùng chung giữa hai đoạn kề nhau → cột ở đó
  // phình theo phân giác pháp tuyến ngoài của chính hai đoạn ấy (luôn hướng ra phía thấp, hai đoạn khớp nhau).
  const pendingWalls = [];
  const columnDir = new Map();
  const columnNbr = new Map();
  const colKey = (c, p) => `${c.fi}:${c.ti}:${Math.round(p.x * 1e5)}:${Math.round(p.z * 1e5)}`;

  function queueWall(c, sink) {
    const { a, b } = c;
    let nx = b.z - a.z, nz = -(b.x - a.x);
    const len = Math.hypot(nx, nz);
    if (len < 1e-9) return;
    nx /= len; nz /= len;
    let lx = 0, lz = 0;
    for (const p of c.low) { lx += p.x; lz += p.z; }
    lx = lx / c.low.length - (a.x + b.x) / 2; lz = lz / c.low.length - (a.z + b.z) / 2;
    if (lx * nx + lz * nz < 0) { nx = -nx; nz = -nz; }
    c.nx = nx; c.nz = nz; c.sink = sink;
    const ka = colKey(c, a), kb = colKey(c, b);
    for (const [k, other] of [[ka, kb], [kb, ka]]) {
      const acc = columnDir.get(k);
      if (acc) { acc[0] += nx * len; acc[1] += nz * len; } else columnDir.set(k, [nx * len, nz * len]);
      const nb = columnNbr.get(k);
      if (nb) nb.push(other); else columnNbr.set(k, [other]);
    }
    pendingWalls.push(c);
  }

  function emitWall(c) {
    const { fi, ti, a, b, nx, nz, sink } = c;
    const H = (p, band) => {
      const force = [undefined, undefined, undefined];
      force[fi] = band;
      return gen.heightAt(p.x, p.z, force);
    };
    const loA = H(a, ti - 1), loB = H(b, ti - 1);
    const hiA = Math.max(loA, H(a, ti)), hiB = Math.max(loB, H(b, ti));
    if (hiA - loA < 0.04 && hiB - loB < 0.04) return;
    stats.maxWall = Math.max(stats.maxWall, hiA - loA, hiB - loB);
    const dirAt = p => {
      const acc = columnDir.get(colKey(c, p));
      const l = Math.hypot(acc[0], acc[1]);
      return l > 1e-9 ? [acc[0] / l, acc[1] / l] : [nx, nz];
    };
    const rowsDef = FEATURE_ROWS[fi];
    const rows = Array.isArray(rowsDef) ? rowsDef[ti] : rowsDef;
    const stone = features[fi].kind === 'ledge';   // gờ đá đồi tây: màu đá sáng, cột phình nhẹ theo độ cao gờ
    const earth = fi === 2 && gen.outcropKindAt((a.x + b.x) / 2, (a.z + b.z) / 2) === 'earth';  // vách đất cao nguyên
    // Mặt cắt dọc tại một điểm (mesh/wall-profile.js): vai bo tròn → khối cột nghiêng, lồi lõm → chân loe bám đất.
    // Độ nhô khối cột có rãnh chữ V sắc giữa các cột (|nhiễu|) → các mỏm đá tròn đứng sát nhau.
    // Vách đá cao của khối núi (không phải vách đất, gờ đồi): đổi kiểu dọc mép + có hàng cho gờ ngang.
    const styled = !earth && fi !== 0;
    const benchRows = styled && fi === 1 && ti >= 1;
    const column = (p, lo, hi) => {
      const dir = dirAt(p);
      const height = hi - lo;
      const k = WALL.noiseScale, w = WALL.grooveWarp / k;
      // Rãnh cột: toạ độ được uốn → khối to nhỏ xen kẽ; độ sâu rãnh đổi dọc mép.
      const gx = p.x * k + wallNoise(p.x * 0.04, p.z * 0.04 + 50) * w * k, gz = p.z * k + wallNoise(p.x * 0.04 - 50, p.z * 0.04) * w * k;
      const depthMix = 0.45 + 0.55 * smooth(0.5 + 0.5 * wallNoise(p.x * 0.05 + 21, p.z * 0.05 - 8), 0.2, 0.8);
      const spur = (earth ? 0.45 : depthMix) * spurSize(height) * smooth(Math.abs(wallNoise(gx, gz)) * 1.9, 0, 1);
      const sharp = styled ? wallStyle.shoulderAt(p.x, p.z) : 1;
      const shoulder = sharp * shoulderSize(height) * (0.75 + 0.25 * (1 + wallNoise(p.x * 0.21 + 9, p.z * 0.21)));
      const batter = styled ? wallStyle.batterAt(p.x, p.z) : WALL.batter;
      let depths = rowDepths(rows, height, shoulder, r => wallNoise(p.x * 0.5 + 31 * r, p.z * 0.5 - 17 * r));
      let bench = null;
      if (benchRows) {
        const [f0, f1] = WALL.bench.at;
        const at = height * (f0 + (f1 - f0) * (0.5 + 0.5 * wallNoise(p.x * 0.03 + 3, p.z * 0.03 + 77)));
        bench = { at, drop: WALL.bench.drop, width: wallStyle.benchAt(p.x, p.z, height) };
        depths = insertBench(depths, at, WALL.bench.drop);
      }
      const n = depths.length - 1;
      const pts = [];
      for (let r = 0; r <= n; r++) {
        const d = depths[r];
        const lump = 1 + WALL.lump * wallNoise(p.x * 0.3 + d * 0.23 + r * 3.1, p.z * 0.3 - d * 0.19);
        let off = r === 0 ? 0 : profileOffset(d, shoulder, spur, lump, batter, bench);
        let y = hi - d;
        if (r === n) {
          // Chân loe bám xuống mặt đất thật ở chỗ nó chạm (đất phía thấp có thể dốc xuống), không lơ lửng.
          off += WALL.flare;
          const ground = gen.heightAt(p.x + dir[0] * off, p.z + dir[1] * off);
          y = Math.max(lo - 3, Math.min(lo, ground)) - WALL.sink;
        }
        pts.push([p.x + dir[0] * off, y, p.z + dir[1] * off]);
      }
      return pts;
    };
    const A = column(a, loA, hiA), B = column(b, loB, hiB);
    const out = [nx, 0, nz];
    const quads = A.length - 1;
    for (let r = 0; r < quads; r++) {
      const mx = (A[r][0] + B[r + 1][0]) / 2, mz = (A[r][2] + B[r + 1][2]) / 2, my = (A[r][1] + B[r + 1][1]) / 2;
      const salt = hash2(mx * 0.37, mz * 0.37 + my * 0.11, 3);
      // Pháp tuyến quad (ước lượng) để chọn sáng/tối.
      const e1 = [B[r][0] - A[r][0], B[r][1] - A[r][1], B[r][2] - A[r][2]];
      const e2 = [A[r + 1][0] - A[r][0], A[r + 1][1] - A[r][1], A[r + 1][2] - A[r][2]];
      let qx = e1[1] * e2[2] - e1[2] * e2[1], qy = e1[2] * e2[0] - e1[0] * e2[2], qz = e1[0] * e2[1] - e1[1] * e2[0];
      const ql = Math.hypot(qx, qy, qz) || 1; qx /= ql; qy /= ql; qz /= ql;
      if (qx * nx + qz * nz < 0) { qx = -qx; qy = -qy; qz = -qz; }
      if (earth) earthColor([qx, qy, qz], salt, tmp2); else rockColor([qx, qy, qz], salt, tmp2, stone);
      let rock = earth ? 0.35 : 1;
      // Gờ ngang và sườn đá đổ thoải: phủ cỏ / đất (cây cỏ bám được trên tầng đá).
      if (styled && qy > WALL.benchGrass) {
        const g = smooth(qy, WALL.benchGrass, 0.85) * 0.85;
        mixColor(tmp2, P.grassLip, g, tmp2); rock *= 1 - g;
      }
      // Vai bo tròn ở mép trên: thảm cỏ tràn qua mép (như video tham chiếu), hàng kế tiếp lẫn cỏ và đá.
      if (!earth && quads >= 3 && r <= 1) {
        const g = r === 0 ? 1 : 0.45;
        mixColor(tmp2, r === 0 ? P.grassMid : P.grassLip, g, tmp2); rock *= 1 - g;
      }
      // Bóng khe (bake): xuống thấp tối dần, chân vách tối nhất.
      const ao = 1 - WALL.depthShade * (r / quads) - (r === quads - 1 ? TERRAIN.footShade : 0);
      tmp2[0] *= ao; tmp2[1] *= ao; tmp2[2] *= ao;
      if (pushTri(wallSink, A[r], B[r], B[r + 1], tmp2, out)) wallSink.mask.push(rock, rock, rock);
      if (pushTri(wallSink, A[r], B[r + 1], A[r + 1], tmp2, out)) wallSink.mask.push(rock, rock, rock);
    }
    sink.walls++;
    stats.walls++;
  }

  function emitWater(tri) {
    const L = tri.map(vi => store.lvl[vi]);
    const defined = L.filter(l => !Number.isNaN(l));
    if (!defined.length) return;
    const top = Math.max(...defined);
    const Ls = L.map(l => (Number.isNaN(l) ? top : l));
    if (!tri.some((vi, k) => store.h[vi] < Ls[k] - 0.002)) return;
    const steep = Math.max(...Ls) - Math.min(...Ls) > 0.35;
    if (steep) water.steep++;
    tri.forEach((vi, k) => {
      const depth = Ls[k] - store.h[vi];
      const t = smooth(depth, WATER.shallowDepth, WATER.deepDepth);
      mixColor(P.waterShallow, P.waterDeep, t, tmp);
      let alpha = WATER.alphaShallow + (WATER.alphaDeep - WATER.alphaShallow) * t;
      if (steep) { mixColor(tmp, P.foam, 0.62, tmp); alpha = Math.max(alpha, 0.92); }
      water.pos.push(store.x[vi], Ls[k], store.z[vi]);
      water.col.push(tmp[0], tmp[1], tmp[2], alpha);
    });
    water.tris++;
  }

  /** Một tam giác (3 chỉ số kho đỉnh, CCW nhìn từ trên): nước, cắt vách, phát mặt đất và tấm vách. */
  function emitTriangle(tri, sink) {
    emitWater(tri);
    let polys = [tri.map(vi => ({ x: store.x[vi], z: store.z[vi], f: store.f[vi], vi, mask: 0 }))];
    const cuts = [];
    for (let fi = 0; fi < 3; fi++) {
      let lo = Infinity, hi = -Infinity;
      for (const vi of tri) { const v = store.f[vi][fi]; if (v < lo) lo = v; if (v > hi) hi = v; }
      const th = features[fi].thresholds;
      for (let ti = 0; ti < th.length; ti++) {
        if (!(th[ti] > lo && th[ti] < hi)) continue;
        const next = [];
        for (const poly of polys) {
          const s = splitPoly(poly, fi, th[ti]);
          if (!s) { next.push(poly); continue; }
          next.push(s.below, s.above);
          cuts.push({ fi, ti, a: s.cut[0], b: s.cut[1], low: s.below });
        }
        polys = next;
      }
    }
    for (const poly of polys) emitPolygon(poly, sink);
    stats.cuts += cuts.length;
    if (opt.debugCuts) for (const c of cuts) opt.debugCuts.push(c);
    for (const c of cuts) queueWall(c, sink);
  }

  // ---------- Bản đồ: lưới mặt gãy chia s×s ----------
  const { px, pz } = gen.lattice;
  for (const { ids: [a, b, c] } of gen.lattice.allTriangles()) {
    const ax = px[a], az = pz[a];
    const bx = px[b] - ax, bz = pz[b] - az, cx = px[c] - ax, cz = pz[c] - az;
    const grid = [];
    for (let j = 0; j <= subdiv; j++) {
      for (let i = 0; i + j <= subdiv; i++) {
        grid[j * (subdiv + 1) + i] = store.at(ax + (bx * i + cx * j) / subdiv, az + (bz * i + cz * j) / subdiv);
      }
    }
    const mx = ax + (bx + cx) / 3, mz = az + (bz + cz) / 3;
    const ci = Math.min(perSide - 1, Math.floor((mx + half) / WORLD.chunkSize));
    const cj = Math.min(perSide - 1, Math.floor((mz + half) / WORLD.chunkSize));
    const sink = chunks[cj * perSide + ci];
    const g = (i, j) => grid[j * (subdiv + 1) + i];
    for (let j = 0; j < subdiv; j++) {
      for (let i = 0; i + j < subdiv; i++) {
        emitTriangle([g(i, j), g(i + 1, j), g(i, j + 1)], sink);
        if (i + j < subdiv - 1) emitTriangle([g(i + 1, j), g(i + 1, j + 1), g(i, j + 1)], sink);
      }
    }
  }

  // ---------- Nền xa ----------
  if (opt.backdrop !== false) {
    const growth = opt.growth ?? BACKDROP.growth.desktop;
    const C = FACET.size;
    const inner = [];
    for (let k = 0; k <= Math.round(WORLD.size / C); k++) inner.push(-half + k * C);
    const outer = [];
    for (let s = C, v = half; v < BACKDROP.reach; s *= growth) { v += s; outer.push(v); }
    const axis = [...outer.map(v => -v).reverse(), ...inner, ...outer];
    const n = axis.length;
    const ids = new Int32Array(n * n).fill(-1);
    const id = (i, j) => {
      const k = j * n + i;
      if (ids[k] < 0) ids[k] = store.at(axis[i], axis[j]);
      return ids[k];
    };
    for (let j = 0; j < n - 1; j++) {
      for (let i = 0; i < n - 1; i++) {
        const mx = (axis[i] + axis[i + 1]) / 2, mz = (axis[j] + axis[j + 1]) / 2;
        if (Math.abs(mx) < half && Math.abs(mz) < half) continue;
        const a = id(i, j), b = id(i + 1, j), c = id(i, j + 1), d = id(i + 1, j + 1);
        const x0 = axis[i], x1 = axis[i + 1], z0 = axis[j], z1 = axis[j + 1];
        const onBorderX = x => Math.abs(Math.abs(x) - half) < 1e-6;
        const inSpan = (u, v) => Math.max(u, v) <= half + 1e-6 && Math.min(u, v) >= -half - 1e-6;
        // Cạnh trùng mép bản đồ: chia đúng như mép lưới bản đồ (subdiv đoạn).
        const edgeSplit = [
          onBorderX(x0) && inSpan(z0, z1),   // a → c (x = x0)
          onBorderX(z1) && inSpan(x0, x1),   // c → d (z = z1)
          onBorderX(x1) && inSpan(z0, z1),   // d → b (x = x1)
          onBorderX(z0) && inSpan(x0, x1),   // b → a (z = z0)
        ];
        if (!edgeSplit.some(Boolean)) {
          // Đường chéo hướng về tâm bản đồ cho dải ô dài đỡ méo.
          if ((mx > 0) === (mz > 0)) { emitTriangle([a, c, d], backdrop); emitTriangle([a, d, b], backdrop); }
          else { emitTriangle([a, c, b], backdrop); emitTriangle([b, c, d], backdrop); }
          continue;
        }
        const corners = [[x0, z0], [x0, z1], [x1, z1], [x1, z0]];
        const ring = [];
        for (let e = 0; e < 4; e++) {
          const [ux, uz] = corners[e], [wx, wz] = corners[(e + 1) % 4];
          const parts = edgeSplit[e] ? subdiv : 1;
          for (let k = 0; k < parts; k++) ring.push(store.at(ux + (wx - ux) * k / parts, uz + (wz - uz) * k / parts));
        }
        const centre = store.at(mx, mz);
        for (let k = 0; k < ring.length; k++) emitTriangle([centre, ring[k], ring[(k + 1) % ring.length]], backdrop);
      }
    }
  }

  // Làm mượt hướng cột dọc theo chuỗi vách (2 lượt) → ít chỗ dải vách gấp ở góc lõm.
  const unit = v => { const l = Math.hypot(v[0], v[1]); return l > 1e-12 ? [v[0] / l, v[1] / l] : [0, 0]; };
  for (const [k, v] of columnDir) columnDir.set(k, unit(v));
  for (let pass = 0; pass < 2; pass++) {
    const next = new Map();
    for (const [k, v] of columnDir) {
      let x = 2 * v[0], z = 2 * v[1];
      for (const o of columnNbr.get(k)) { const w = columnDir.get(o); x += w[0]; z += w[1]; }
      next.set(k, unit([x, z]));
    }
    for (const [k, v] of next) columnDir.set(k, v);
  }
  for (const c of pendingWalls) emitWall(c);

  const pack = s => ({
    positions: new Float32Array(s.pos), normals: new Float32Array(s.nrm), colors: new Float32Array(s.col), tris: s.tris, walls: s.walls,
  });
  return {
    chunks: chunks.map(pack),
    backdrop: pack(backdrop),
    walls: { ...pack(wallSink), rockMask: new Float32Array(wallSink.mask) },
    water: { positions: new Float32Array(water.pos), colors: new Float32Array(water.col), tris: water.tris, steep: water.steep },
    foam,
    stats: { ...stats, vertices: store.size },
  };
}

/**
 * Stylized 3D: làm mượt pháp tuyến và màu tại các đỉnh trùng vị trí, chỉ giữa các mặt lệch nhau dưới góc gấp
 * `SHADING.creaseDeg` → đồi, mặt tầng mềm mại; mép vách, cạnh gờ vẫn rõ. Ghi đè normals/colors tại chỗ.
 */
function smoothShade(data) {
  const { positions: pos, normals: nrm, colors: col } = data;
  const n = pos.length / 3;
  const cosCrease = Math.cos(SHADING.creaseDeg * Math.PI / 180);
  const fn = new Float32Array(n * 3);   // pháp tuyến mặt của từng đỉnh
  for (let t = 0; t < n / 3; t++) {
    const a = t * 9;
    const ux = pos[a + 3] - pos[a], uy = pos[a + 4] - pos[a + 1], uz = pos[a + 5] - pos[a + 2];
    const vx = pos[a + 6] - pos[a], vy = pos[a + 7] - pos[a + 1], vz = pos[a + 8] - pos[a + 2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z) || 1;
    // Giữ chiều theo pháp tuyến gốc (mặt đã được lật hướng lên / ra ngoài khi dựng).
    const sgn = x * nrm[a] + y * nrm[a + 1] + z * nrm[a + 2] < 0 ? -1 : 1;
    x *= sgn / l; y *= sgn / l; z *= sgn / l;
    for (let k = 0; k < 3; k++) { fn[(t * 3 + k) * 3] = x; fn[(t * 3 + k) * 3 + 1] = y; fn[(t * 3 + k) * 3 + 2] = z; }
  }
  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const key = `${Math.round(pos[i * 3] * 200)},${Math.round(pos[i * 3 + 1] * 200)},${Math.round(pos[i * 3 + 2] * 200)}`;
    const g = groups.get(key);
    if (g) g.push(i); else groups.set(key, [i]);
  }
  const outN = new Float32Array(nrm.length), outC = new Float32Array(col.length);
  for (const ids of groups.values()) {
    for (const i of ids) {
      let x = 0, y = 0, z = 0, r = 0, gg = 0, b = 0, c = 0;
      for (const j of ids) {
        if (fn[i * 3] * fn[j * 3] + fn[i * 3 + 1] * fn[j * 3 + 1] + fn[i * 3 + 2] * fn[j * 3 + 2] < cosCrease) continue;
        x += fn[j * 3]; y += fn[j * 3 + 1]; z += fn[j * 3 + 2];
        r += col[j * 3]; gg += col[j * 3 + 1]; b += col[j * 3 + 2]; c++;
      }
      const l = Math.hypot(x, y, z) || 1;
      outN[i * 3] = x / l; outN[i * 3 + 1] = y / l; outN[i * 3 + 2] = z / l;
      outC[i * 3] = r / c; outC[i * 3 + 1] = gg / c; outC[i * 3 + 2] = b / c;
    }
  }
  data.normals = outN;
  data.colors = outC;
}

function geometryOf(data) {
  if (SHADING.style === 'smooth') smoothShade(data);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(data.normals, 3));
  g.setAttribute('color', new THREE.BufferAttribute(data.colors, 3));
  g.computeBoundingSphere();
  return g;
}

/** Nhóm mesh địa hình: các chunk bản đồ + nền xa. Dữ liệu nước/bọt để ở userData.data cho water-mesh. */
export function makeTerrain(gen, ctx = {}) {
  const tier = ctx.quality?.tier ?? 'desktop';
  const data = buildTerrainData(gen, { subdiv: FACET.subdiv[tier], growth: BACKDROP.growth[tier] });
  const group = new THREE.Group();
  group.name = 'terrain';
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true, flatShading: SHADING.style !== 'smooth', roughness: SHADING.roughnessGround, metalness: SHADING.metalness,
    // Hai mặt: chỗ vách gấp ở góc lõm nhìn từ sau vẫn kín (flat shading lấy pháp tuyến hướng về camera).
    side: THREE.DoubleSide,
    shadowSide: THREE.BackSide,   // bóng đổ như vật liệu một mặt (đỡ sọc bóng)
  });
  data.chunks.forEach((chunk, id) => {
    if (!chunk.tris) return;
    const mesh = new THREE.Mesh(geometryOf(chunk), material);
    mesh.name = `terrain-chunk-${id}`;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  });
  if (data.walls.tris) {
    const g = geometryOf(data.walls);
    g.setAttribute('rockMask', new THREE.BufferAttribute(data.walls.rockMask, 1));
    const walls = new THREE.Mesh(g, makeRockMaterial({ tier }));
    walls.name = 'terrain-walls';
    walls.castShadow = walls.receiveShadow = true;
    group.add(walls);
  }
  if (data.backdrop.tris) {
    const back = new THREE.Mesh(geometryOf(data.backdrop), material);
    back.name = 'terrain-backdrop';
    back.receiveShadow = true;
    group.add(back);
  }
  group.userData.data = data;
  group.userData.counts = { ...data.stats, triangles: data.chunks.reduce((s, c) => s + c.tris, 0) + data.backdrop.tris + data.walls.tris };
  return group;
}
