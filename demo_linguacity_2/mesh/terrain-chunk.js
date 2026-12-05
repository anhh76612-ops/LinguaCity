// Dựng mesh địa hình cho từng chunk từ heightfield. Phần tính toán là hàm thuần (buildChunkArrays);
// phần THREE nằm ở createTerrainMesh.
//
// Mesh dạng non-indexed: mỗi tam giác có đỉnh riêng, nên pháp tuyến và màu được tính theo từng mặt.
// Bốn dạng mặt dốc (spec "Mô hình 4 dạng"):
//   cỏ (mượt, hơi góc cạnh theo C2.facet) · sườn đất (giữ hình đất, góc cạnh)
//   vách đất / vách đá: dải dốc bị ép thành tường (mesh/press.js), góc cạnh hoàn toàn.
// Vị trí đỉnh = (x, h, z) của lưới + độ dịch ngang của trường ép; cả hai là hàm của (i, j) toàn cục,
// nên hai chunk kề nhau luôn trùng đỉnh → mesh liền.
import * as THREE from 'three';
import { MAP, PALETTE, SLOPE, GRASS, LIP, CLIFF, CLIFF_COLOR } from '../style/tokens.js';
import { hexToLinear } from '../style/color.js';
import { groundColor } from './ground-color.js';
import { weightGrid, dirtParams } from './classify.js';
import { createPressField, cellDiagonal, valueNoise } from './press.js';
import { wallPoint } from './cliff-shape.js';

const hex = key => hexToLinear(PALETTE[key]);
const DEG = Math.PI / 180;
const smoothstep = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** Số ngẫu nhiên 0..1 tất định theo (i, j, k). */
function hash3(i, j, k) {
  let h = Math.imul(i * 374761393 + j * 668265263 + k * 2147483647, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const tmpWC = [0, 0, 0];
const mix3 = (out, a, b, t) => { for (let q = 0; q < 3; q++) out[q] = a[q] + (b[q] - a[q]) * t; return out; };

/**
 * Mảng đỉnh của một chunk: { positions, normals, colors, weights }.
 * press: trường ép (createPressField); bỏ trống thì tự tạo cho cả bản đồ (chậm, chỉ để thử).
 * view: 'normal' | 'slope' (tô 4 dạng cỏ / sườn đất / vách đất / vách đá).
 * Đường chéo mỗi ô bám đường đồng mức (cellDiagonal), chỉ phụ thuộc 4 góc → giống nhau ở mọi chunk.
 */
export function buildChunkArrays(hf, id, {
  colorAt = groundColor, view = 'normal', slope = SLOPE, grass = GRASS, lip = LIP, wall = CLIFF, press = null,
  paint = CLIFF_COLOR,
} = {}) {
  press = press || createPressField(hf, slope, wall);
  const { i0, i1, j0, j1 } = hf.chunkRange(id);
  const w = i1 - i0 + 1;
  const P = new Float32Array(w * w * 3), N = new Float32Array(w * w * 3), K = new Float32Array(w * w * 3);
  const PW = new Float32Array(w * w), RK = new Float32Array(w * w), WW = new Float32Array(w * w);
  // Vị trí cuối (ép + khối đá) của các đỉnh chunk và thêm 1 vòng quanh, để tính pháp tuyến / độ cong
  // sau biến dạng giống nhau ở mọi chunk.
  const ew = w + 2, E = new Float32Array(ew * ew * 3), tmp = [0, 0, 0];
  for (let j = j0 - 1; j <= j1 + 1; j++) for (let i = i0 - 1; i <= i1 + 1; i++) {
    wallPoint(hf, press, wall, i, j, tmp);
    const e = ((j - j0 + 1) * ew + (i - i0 + 1)) * 3;
    E[e] = tmp[0]; E[e + 1] = tmp[1]; E[e + 2] = tmp[2];
  }
  const ei = (i, j) => ((j - j0 + 1) * ew + (i - i0 + 1)) * 3;
  const CV = new Float32Array(w * w); // độ cong: + cạnh lồi, − khe lõm (m)
  const W = weightGrid(hf, i0, i1, j0, j1, dirtParams(slope));
  const nrm = [0, 0, 0], col = [0, 0, 0];
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const v = (j - j0) * w + (i - i0), k = v * 3, g = hf.index(i, j);
    const x = hf.x(i), z = hf.z(j), y = hf.get(i, j);
    const e = ei(i, j);
    P[k] = E[e]; P[k + 1] = E[e + 1]; P[k + 2] = E[e + 2];
    PW[v] = press.press[g]; RK[v] = press.rock[g];
    // "Độ tường" của đỉnh: độ dốc của mặt đã biến dạng quanh đỉnh (sai phân trung tâm) × mức ép.
    // Độ cong = vị trí đỉnh so với trung bình 4 đỉnh kề, chiếu lên pháp tuyến.
    if (PW[v] > 0) {
      const a = ei(i + 1, j), b = ei(i - 1, j), c = ei(i, j + 1), d = ei(i, j - 1);
      const ex = E[a] - E[b], ey = E[a + 1] - E[b + 1], ez = E[a + 2] - E[b + 2];
      const fx = E[c] - E[d], fy = E[c + 1] - E[d + 1], fz = E[c + 2] - E[d + 2];
      let cx = fy * ez - fz * ey, cy = fz * ex - fx * ez, cz = fx * ey - fy * ex; // (c − d) × (a − b)
      const cl2 = Math.hypot(cx, cy, cz) || 1;
      cx /= cl2; cy /= cl2; cz /= cl2;
      const steep = Math.acos(Math.max(-1, Math.min(1, Math.abs(cy)))) / DEG;
      WW[v] = smoothstep((steep - slope.grassMax) / 14) * Math.min(1, PW[v] * 1.5);
      const lx = E[e] - (E[a] + E[b] + E[c] + E[d]) / 4, ly = E[e + 1] - (E[a + 1] + E[b + 1] + E[c + 1] + E[d + 1]) / 4;
      const lz = E[e + 2] - (E[a + 2] + E[b + 2] + E[c + 2] + E[d + 2]) / 4;
      CV[v] = lx * cx + ly * cy + lz * cz; // pháp tuyến lưới luôn hướng ra phía không khí
    }
    hf.normal(i, j, nrm); N[k] = nrm[0]; N[k + 1] = nrm[1]; N[k + 2] = nrm[2];
    colorAt(x, y, z, col); K[k] = col[0]; K[k + 1] = col[1]; K[k + 2] = col[2];
  }

  // Màu tường theo từng đỉnh, học cách tô của MegaKit: cạnh lồi sáng, khe lõm tối, loang màu kiểu nét cọ;
  // vách đất thêm vệt lớp ngang. Sườn đất: nền đất có lốm đốm cỏ.
  const tones = { dirt: [hex('cliffLight'), hex('cliff'), hex('cliffDark')], rock: [hex('rockLight'), hex('rock'), hex('rockDark')] };
  const toneAt = (pal, u, out) => (u < 0 ? mix3(out, pal[1], pal[0], Math.min(1, -u)) : mix3(out, pal[1], pal[2], Math.min(1, u)));
  const WC = new Float32Array(w * w * 3), DM = new Float32Array(w * w);
  const ta = [0, 0, 0], tb = [0, 0, 0];
  for (let v = 0; v < w * w; v++) {
    const k = v * 3, x = P[k], y = P[k + 1], z = P[k + 2];
    const grassSpeck = smoothstep((valueNoise(x / 0.9 + 3.1, z / 0.9 - 7.7) - 0.1) / 0.5) * 0.7;
    DM[v] = W[v] * lip.dirtMix * (1 - grassSpeck);
    if (PW[v] <= 0) continue;
    const edge = smoothstep(CV[v] / 0.08), crease = smoothstep(-CV[v] / 0.08);
    const mott = valueNoise(x / 1.4 + z * 0.31, y / 0.7 + x * 0.17) * 0.6 + valueNoise(z / 0.5 - x * 0.2, y / 0.35) * 0.4;
    let u = paint.mottle * mott - paint.edgeLight * edge + paint.creaseAO * crease;
    const rk = RK[v];
    const strata = paint.strataContrast * Math.sin(y * 2 * Math.PI / Math.max(0.2, wall.strataSpacing) + valueNoise(x / 3, z / 3) * 2);
    toneAt(tones.rock, u, ta);
    toneAt(tones.dirt, u + strata, tb);
    mix3(tmpWC, tb, ta, rk);
    WC[k] = tmpWC[0]; WC[k + 1] = tmpWC[1]; WC[k + 2] = tmpWC[2];
  }
  const dirtCol = hex('dirtSlope');
  const vGrass = hex('viewGrass'), vBlend = hex('viewBlend'), vCliff = hex('viewCliff'), vRock = hex('viewRock');
  const cells = (w - 1) * (w - 1);
  const positions = new Float32Array(cells * 18), normals = new Float32Array(cells * 18), colors = new Float32Array(cells * 18);
  let o = 0;
  const tri = [0, 0, 0], fn = [0, 0, 0];
  const tmpA = [0, 0, 0], viewCol = [0, 0, 0];

  function emit(ia, ja, ib, jb, ic, jc, salt) {
    tri[0] = (ja - j0) * w + (ia - i0); tri[1] = (jb - j0) * w + (ib - i0); tri[2] = (jc - j0) * w + (ic - i0);
    const a = tri[0] * 3, b = tri[1] * 3, c = tri[2] * 3;
    // Pháp tuyến mặt = (b − a) × (c − a), tính trên vị trí ĐÃ ép
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
    const vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    fn[0] = uy * vz - uz * vy; fn[1] = uz * vx - ux * vz; fn[2] = ux * vy - uy * vx;
    const fl = Math.hypot(fn[0], fn[1], fn[2]);
    if (fl > 1e-9) { fn[0] /= fl; fn[1] /= fl; fn[2] /= fl; }
    else { fn[0] = N[a]; fn[1] = N[a + 1]; fn[2] = N[a + 2]; } // tam giác bị ép dẹt: mượn pháp tuyến mượt

    const pw = (PW[tri[0]] + PW[tri[1]] + PW[tri[2]]) / 3;
    const rk = (RK[tri[0]] + RK[tri[1]] + RK[tri[2]]) / 3;
    const dw = (W[tri[0]] + W[tri[1]] + W[tri[2]]) / 3 * (1 - Math.min(1, pw * 2));
    // Mặt sau khi ép còn phẳng thì vẫn là cỏ, kể cả khi đỉnh nằm ở mép tường: dùng "độ tường" theo đỉnh
    // (tính trên hình đã ép), nội suy trên mặt → mép cỏ / tường liền, không răng cưa theo từng tam giác.
    const ww = (WW[tri[0]] + WW[tri[1]] + WW[tri[2]]) / 3;
    const f = Math.max(grass.facet + (1 - grass.facet) * dw, pw > 0.001 ? 1 : 0);

    // Mỗi mặt lệch sáng / tối một chút, giống Demo_1
    const jit = 1 + (hash3(ia, ja, salt) - 0.5) * 2 * paint.faceJitter * ww;
    if (view === 'slope') {
      mix3(viewCol, vGrass, vBlend, Math.min(1, dw * 1.5));
      mix3(tmpA, vCliff, vRock, rk);
      mix3(viewCol, viewCol, tmpA, ww);
    }
    for (let v = 0; v < 3; v++) {
      const s = tri[v] * 3;
      positions[o] = P[s]; positions[o + 1] = P[s + 1]; positions[o + 2] = P[s + 2];
      let nx = N[s] + (fn[0] - N[s]) * f, ny = N[s + 1] + (fn[1] - N[s + 1]) * f, nz = N[s + 2] + (fn[2] - N[s + 2]) * f;
      const nl = Math.hypot(nx, ny, nz) || 1;
      normals[o] = nx / nl; normals[o + 1] = ny / nl; normals[o + 2] = nz / nl;
      if (view === 'slope') {
        colors[o] = viewCol[0]; colors[o + 1] = viewCol[1]; colors[o + 2] = viewCol[2];
      } else {
        const wv = WW[tri[v]], dm = DM[tri[v]] * (1 - Math.min(1, PW[tri[v]] * 2));
        for (let q = 0; q < 3; q++) {
          const base = K[s + q] + (dirtCol[q] - K[s + q]) * dm;
          colors[o + q] = (base + (WC[s + q] - base) * wv) * jit;
        }
      }
      o += 3;
    }
  }

  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    // a = (i, j), b = (i+1, j), c = (i, j+1), d = (i+1, j+1); thứ tự ngược chiều kim đồng hồ nhìn từ trên
    if (cellDiagonal(hf, i, j)) { emit(i, j, i, j + 1, i + 1, j + 1, 0); emit(i, j, i + 1, j + 1, i + 1, j, 1); }
    else { emit(i, j, i, j + 1, i + 1, j, 0); emit(i + 1, j, i, j + 1, i + 1, j + 1, 1); }
  }
  return { positions, normals, colors, weights: W, grid: P, gridWidth: w };
}

/** Vách đất bao quanh mép bản đồ, kéo từ mép địa hình xuống MAP.skirtDepth, để nhìn ngang không thấy gầm. */
export function buildSkirtArrays(hf) {
  const n = hf.n - 1, pos = [], nor = [];
  const sides = [
    { at: t => [t, 0], normal: [0, 0, -1] }, { at: t => [n, t], normal: [1, 0, 0] },
    { at: t => [n - t, n], normal: [0, 0, 1] }, { at: t => [0, n - t], normal: [-1, 0, 0] },
  ];
  for (const { at, normal } of sides) for (let t = 0; t < n; t++) {
    const [ia, ja] = at(t), [ib, jb] = at(t + 1);
    const a = [hf.x(ia), hf.get(ia, ja), hf.z(ja)], b = [hf.x(ib), hf.get(ib, jb), hf.z(jb)];
    const a0 = [a[0], MAP.skirtDepth, a[2]], b0 = [b[0], MAP.skirtDepth, b[2]];
    for (const v of [a, a0, b, b, a0, b0]) { pos.push(...v); nor.push(...normal); }
  }
  return { positions: new Float32Array(pos), normals: new Float32Array(nor) };
}

/**
 * Mesh địa hình gồm mọi chunk + vách mép.
 * rebuild(ids?) dựng lại các chunk bẩn của heightfield (mặc định) và trả thời gian dựng (ms).
 * setView('normal' | 'slope') đổi chế độ tô màu rồi dựng lại toàn bộ.
 */
export function createTerrainMesh(hf, { view = 'normal' } = {}) {
  const group = new THREE.Group();
  group.name = 'terrain';
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  material.name = 'ground';
  const chunks = new Map();
  const stats = { lastMs: 0, lastCount: 0, maxChunkMs: 0, pressMs: 0 };
  const press = createPressField(hf, SLOPE, CLIFF);
  hf.takeDirtyRect(); // trường ép vừa tính cho cả bản đồ
  const c = hf.cellsPerChunk;

  /** Chunk chứa các đỉnh i0..i1 × j0..j1. */
  function chunksOf(a0, a1, b0, b1, out) {
    const lo = v => Math.max(0, Math.ceil(v / c) - 1), hi = v => Math.min(hf.chunks - 1, Math.floor(v / c));
    for (let cz = lo(b0); cz <= hi(b1); cz++) for (let cx = lo(a0); cx <= hi(a1); cx++) out.add(cz * hf.chunks + cx);
    return out;
  }

  // Trường ép được tính lại theo khung các mẫu vừa đổi. Khi đang kéo cọ (lazy) chỉ tính tối đa mỗi
  // PRESS_INTERVAL ms, phần còn chờ dồn vào pending; nhả cọ (rebuild thường) thì tính hết.
  const PRESS_INTERVAL = 120;
  let pending = null, lastPress = -Infinity;

  /** Tính lại trường ép nếu đến lúc; trả thêm các chunk có đỉnh bị dịch khác đi. */
  function spreadPress(ids, lazy) {
    const r = hf.takeDirtyRect();
    if (r) pending = pending ? [Math.min(pending[0], r[0]), Math.max(pending[1], r[1]), Math.min(pending[2], r[2]), Math.max(pending[3], r[3])] : r;
    const now = performance.now();
    if (!pending || (lazy && now - lastPress < PRESS_INTERVAL)) return ids;
    const changed = press.update(...pending);
    pending = null;
    lastPress = performance.now();
    stats.pressMs = lastPress - now;
    const out = new Set(ids);
    if (changed) chunksOf(...changed, out);
    return [...out];
  }

  /**
   * Dựng lại chunk. Không truyền ids: lấy chunk bẩn của heightfield và tính lại trường ép quanh đó.
   * lazy: đang kéo cọ, cho phép hoãn tính trường ép để giữ khung hình mượt.
   */
  function rebuild(ids = null, { lazy = false } = {}) {
    if (!ids) ids = spreadPress(hf.takeDirty(), lazy);
    const t0 = performance.now();
    for (const id of ids) {
      const c0 = performance.now();
      const { positions, normals, colors } = buildChunkArrays(hf, id, { view, press });
      let mesh = chunks.get(id);
      if (!mesh) {
        mesh = new THREE.Mesh(new THREE.BufferGeometry(), material);
        mesh.name = `chunk_${id}`;
        mesh.receiveShadow = mesh.castShadow = true;
        chunks.set(id, mesh);
        group.add(mesh);
      }
      const g = mesh.geometry;
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      g.computeBoundingBox();
      g.computeBoundingSphere();
      stats.maxChunkMs = Math.max(stats.maxChunkMs, performance.now() - c0);
    }
    stats.lastMs = performance.now() - t0;
    stats.lastCount = ids.length;
    if (ids.length) skirtUpdate();
    return stats.lastMs;
  }

  const skirtGeo = new THREE.BufferGeometry();
  const skirtColor = new THREE.Color().setRGB(...hexToLinear(PALETTE.skirt), THREE.LinearSRGBColorSpace);
  const skirt = new THREE.Mesh(skirtGeo, new THREE.MeshStandardMaterial({ color: skirtColor, roughness: 1 }));
  skirt.name = 'skirt';
  group.add(skirt);
  function skirtUpdate() {
    const s = buildSkirtArrays(hf);
    skirtGeo.setAttribute('position', new THREE.BufferAttribute(s.positions, 3));
    skirtGeo.setAttribute('normal', new THREE.BufferAttribute(s.normals, 3));
    skirtGeo.computeBoundingSphere();
  }

  /** Dựng lại toàn bộ (sau khi đổi thông số hình): tính lại cả trường ép. */
  function rebuildAll() {
    const ids = [];
    for (let k = 0; k < hf.chunks * hf.chunks; k++) ids.push(k);
    hf.takeDirty(); hf.takeDirtyRect(); pending = null;
    press.update();
    return rebuild(ids);
  }

  const buildMs = rebuild();
  return {
    group, material, chunks, rebuild, rebuildAll, stats, buildMs, press,
    get view() { return view; },
    setView(v) { view = v; return rebuildAll(); },
  };
}
