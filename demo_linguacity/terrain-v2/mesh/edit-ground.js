// Mặt đất chế độ chỉnh (?mode=edit, SPEC-terrain-editing): dựng TỪNG CHUNK, đọc CHỈ từ Heightmap.
// Phong cách theo terrain-style (SHADING.style = 'smooth'): mặt đất mượt, không lộ ô lưới.
// - Lưới hiển thị bước EDIT.meshStep trên heightmap 1 m; mỗi tam giác đỉnh riêng (pha pháp tuyến mặt → gãy nhẹ).
// - Pháp tuyến từng đỉnh = sai phân trung tâm trên heightmap TOÀN CỤC → liền mạch qua biên chunk.
// - Màu từng đỉnh theo độ dốc (chuyển dần cỏ → đất → đá) + mảng cỏ noise, cỏ khô trên cao, tối chân dốc, viền mép.
// - Đường chéo ô theo quy ước heightmap.js: u+v ≤ 1 → (0,0)(1,0)(0,1); ngược lại (1,0)(1,1)(0,1).
// - Số đỉnh/tam giác mỗi chunk cố định → dựng lại ghi đè mảng tại chỗ (không cấp phát).
// buildGroundChunk là hàm thuần (không THREE); makeEditGround dùng THREE.
import * as THREE from 'three';
import { EDIT, PALETTE, SHADING, TERRAIN } from '../style/tokens.js';
import { createNoise2D, hash2 } from '../data/noise.js';
import { linearPalette, mixColor } from '../style/color.js';

const P = linearPalette(PALETTE);
const RAD = 180 / Math.PI;
const COL = {
  grass: EDIT.colors.grass.map(k => P[k]),
  dirt: EDIT.colors.dirt.map(k => P[k]),
  rock: EDIT.colors.rock.map(k => P[k]),
};
const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Màu theo độ dốc (độ), chuyển dần giữa các vùng; ghi vào out. */
export function slopeColor(deg, out) {
  const { grassMaxDeg: g, rockMinDeg: r, blendDeg: b } = EDIT;
  const grass = [0, 0, 0], dirt = [0, 0, 0], tmp = [0, 0, 0];
  mixColor(COL.grass[0], COL.grass[1], smooth(deg, 0, g * 0.6), grass);           // phẳng sáng → sườn
  mixColor(grass, COL.grass[2], smooth(deg, g * 0.6, g), grass);                    // → gần ngưỡng sẫm
  mixColor(COL.dirt[0], COL.dirt[1], smooth(deg, g, r), dirt);
  mixColor(grass, dirt, smooth(deg, g - b, g + b), tmp);                            // cỏ → đất
  mixColor(COL.rock[0], COL.rock[1], smooth(deg, r, r + 25), grass);               // đá: dốc hơn thì sẫm hơn
  return mixColor(tmp, grass, smooth(deg, r - b, r + b), out);                     // → đá
}

/** Số đỉnh trên một cạnh chunk và số tam giác. */
export function chunkShape(hm, step = EDIT.meshStep) {
  const s = Math.max(1, Math.round(step / hm.step));
  if (hm.chunkVerts % s) throw new Error('EDIT.meshStep phải chia hết chunk');
  const cells = hm.chunkVerts / s;
  return { s, cells, side: cells + 1, verts: (cells + 1) ** 2, tris: cells * cells * 2 };
}

/** Chỉ số tam giác (cố định cho mọi chunk), thứ tự ngược kim đồng hồ nhìn từ trên → pháp tuyến hướng lên. */
export function chunkIndex(hm, step = EDIT.meshStep) {
  const { cells, side, tris } = chunkShape(hm, step);
  const idx = new Uint16Array(tris * 3);
  let p = 0;
  for (let cj = 0; cj < cells; cj++) {
    for (let ci = 0; ci < cells; ci++) {
      const a = cj * side + ci, b = a + 1, c = a + side, d = c + 1;  // a=(0,0) b=(1,0) c=(0,1) d=(1,1)
      idx[p++] = a; idx[p++] = c; idx[p++] = b;   // u+v ≤ 1
      idx[p++] = b; idx[p++] = c; idx[p++] = d;   // còn lại
    }
  }
  return idx;
}

// Noise mảng cỏ theo seed (dùng lại giữa các lần dựng).
const noiseCache = new Map();
function patchNoise(seed) {
  if (!noiseCache.has(seed)) noiseCache.set(seed, createNoise2D(seed, 'grass-patch'));
  return noiseCache.get(seed);
}

/** Màu 1 đỉnh: theo độ dốc + mảng cỏ (noise) + cỏ khô khi lên cao + tối chân dốc + viền cỏ ở mép lồi. */
function vertexColor(x, y, z, deg, lap, noise, out) {
  slopeColor(deg, out);
  const grassW = 1 - smooth(deg, EDIT.grassMaxDeg - EDIT.blendDeg, EDIT.grassMaxDeg + EDIT.blendDeg);
  if (grassW > 0) {
    const g = [0, 0, 0];
    const sunny = smooth(0.5 + 0.5 * noise(x / TERRAIN.patchScale, z / TERRAIN.patchScale), 0.3, 0.75);
    mixColor(P.grassMid, P.grassSun, 0.15 + 0.6 * sunny, g);
    const gold = smooth(0.5 + 0.5 * noise(x / EDIT.goldenScale + 40, z / EDIT.goldenScale - 13), 0.45, 0.75) * EDIT.golden;
    mixColor(g, P.dryGrassLight, gold, g);
    mixColor(g, P.dryGrass, 0.35 * smooth(y, EDIT.highDry[0], EDIT.highDry[1]), g);
    mixColor(g, out, smooth(deg, 0, EDIT.grassMaxDeg), g);                  // sườn cỏ vẫn sẫm dần theo dốc
    mixColor(g, P.grassLip, smooth(-lap, EDIT.lipCurv[0], EDIT.lipCurv[1]) * smooth(deg, 8, EDIT.grassMaxDeg), g); // viền mép lồi
    mixColor(out, g, grassW, out);
  }
  const k = 1 - TERRAIN.footShade * smooth(lap, EDIT.footCurv[0], EDIT.footCurv[1]);  // chân dốc lõm: tối hơn
  out[0] *= k; out[1] *= k; out[2] *= k;
  return out;
}

/**
 * Dựng dữ liệu 1 chunk: mỗi tam giác 3 đỉnh riêng (không chỉ số) để pha pháp tuyến mặt vào pháp tuyến mượt
 * (mặt gãy nhẹ kiểu stylized: cỏ SHADING.grassFacet, đá EDIT.rockFacet) và lệch tông từng mặt.
 * @param {import('../data/heightmap.js').Heightmap} hm
 * @param {number} id  chỉ số chunk (cz * chunksPerSide + cx)
 * @param {{step?:number, seed?:number, pos?:Float32Array, nrm?:Float32Array, col?:Float32Array}} opt  truyền mảng để ghi đè tại chỗ
 * @returns {{pos:Float32Array, nrm:Float32Array, col:Float32Array, tris:number, steepVerts:number}}
 */
export function buildGroundChunk(hm, id, opt = {}) {
  const { s, side, verts, tris } = chunkShape(hm, opt.step);
  const { i0, j0 } = hm.chunkRange(id);
  const noise = patchNoise(opt.seed ?? 1);
  const pos = opt.pos ?? new Float32Array(tris * 9);
  const nrm = opt.nrm ?? new Float32Array(tris * 9);
  const col = opt.col ?? new Float32Array(tris * 9);
  // 1) dữ liệu theo đỉnh lưới
  const V = new Float32Array(verts * 3), N = new Float32Array(verts * 3), C = new Float32Array(verts * 3), D = new Float32Array(verts);
  const c = [0, 0, 0], d = 2 * s * hm.step, s2 = (s * hm.step) ** 2;
  let steepVerts = 0;
  for (let vj = 0, p = 0; vj < side; vj++) {
    for (let vi = 0; vi < side; vi++, p++) {
      const i = i0 + vi * s, j = j0 + vj * s, h = hm.get(i, j);
      const hx0 = hm.get(i - s, j), hx1 = hm.get(i + s, j), hz0 = hm.get(i, j - s), hz1 = hm.get(i, j + s);
      const x = hm.x(i), z = hm.z(j);
      V[p * 3] = x; V[p * 3 + 1] = h; V[p * 3 + 2] = z;
      const nx = -(hx1 - hx0) / d, nz = -(hz1 - hz0) / d, len = Math.hypot(nx, 1, nz);
      N[p * 3] = nx / len; N[p * 3 + 1] = 1 / len; N[p * 3 + 2] = nz / len;
      const deg = Math.acos(1 / len) * RAD; D[p] = deg;
      if (deg >= EDIT.rockMinDeg) steepVerts++;
      const lap = (hx0 + hx1 + hz0 + hz1 - 4 * h) / s2;                     // > 0: lõm (chân dốc), < 0: lồi (mép)
      vertexColor(x, h, z, deg, lap, noise, c);
      C[p * 3] = c[0]; C[p * 3 + 1] = c[1]; C[p * 3 + 2] = c[2];
    }
  }
  // 2) tam giác: pháp tuyến pha mặt + lệch tông từng mặt
  const idx = chunkIndex(hm, opt.step);
  for (let t = 0, o = 0; t < tris; t++, o += 9) {
    const a = idx[t * 3], b = idx[t * 3 + 1], e = idx[t * 3 + 2];
    const ux = V[b * 3] - V[a * 3], uy = V[b * 3 + 1] - V[a * 3 + 1], uz = V[b * 3 + 2] - V[a * 3 + 2];
    const vx = V[e * 3] - V[a * 3], vy = V[e * 3 + 1] - V[a * 3 + 1], vz = V[e * 3 + 2] - V[a * 3 + 2];
    let fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx;
    const fl = Math.hypot(fx, fy, fz) || 1; fx /= fl; fy /= fl; fz /= fl;
    const fdeg = Math.acos(Math.min(1, Math.abs(fy))) * RAD;
    const w = SHADING.grassFacet + (EDIT.rockFacet - SHADING.grassFacet) * smooth(fdeg, EDIT.grassMaxDeg, EDIT.rockMinDeg);
    const tone = 1 + (hash2(i0 * 7 + t, j0 * 13 + id) - 0.5) * 2 * EDIT.faceTone;
    for (let k = 0; k < 3; k++) {
      const v = k === 0 ? a : k === 1 ? b : e, q = o + k * 3;
      pos[q] = V[v * 3]; pos[q + 1] = V[v * 3 + 1]; pos[q + 2] = V[v * 3 + 2];
      let mx = N[v * 3] + (fx - N[v * 3]) * w, my = N[v * 3 + 1] + (fy - N[v * 3 + 1]) * w, mz = N[v * 3 + 2] + (fz - N[v * 3 + 2]) * w;
      const ml = Math.hypot(mx, my, mz) || 1;
      nrm[q] = mx / ml; nrm[q + 1] = my / ml; nrm[q + 2] = mz / ml;
      col[q] = C[v * 3] * tone; col[q + 1] = C[v * 3 + 1] * tone; col[q + 2] = C[v * 3 + 2] * tone;
    }
  }
  return { pos, nrm, col, tris, steepVerts };
}

/**
 * Kiểm tra khe nứt: so mọi đỉnh trên biên chung của từng cặp chunk kề (độ cao và pháp tuyến).
 * @returns {{pairs:number, maxGap:number, maxNormalDiff:number}}
 */
export function seamCheck(hm, chunkAttrs) {
  const n = hm.chunksPerSide, key = (x, z) => `${Math.round(x * 1000)}|${Math.round(z * 1000)}`;
  const mapOf = id => {
    const m = new Map(), { pos, nrm } = chunkAttrs(id);
    for (let k = 0; k < pos.length; k += 3) m.set(key(pos[k], pos[k + 2]), [pos[k + 1], nrm[k], nrm[k + 1], nrm[k + 2]]);
    return m;
  };
  const cache = new Map(), get = id => cache.get(id) ?? (cache.set(id, mapOf(id)), cache.get(id));
  let pairs = 0, maxGap = 0, maxNormalDiff = 0;
  for (let cz = 0; cz < n; cz++) {
    for (let cx = 0; cx < n; cx++) {
      const a = get(cz * n + cx);
      for (const nb of [cx + 1 < n ? cz * n + cx + 1 : -1, cz + 1 < n ? (cz + 1) * n + cx : -1]) {
        if (nb < 0) continue;
        pairs++;
        for (const [k, v] of get(nb)) {
          const u = a.get(k);
          if (!u) continue;
          maxGap = Math.max(maxGap, Math.abs(u[0] - v[0]));
          maxNormalDiff = Math.max(maxNormalDiff, Math.abs(u[1] - v[1]), Math.abs(u[2] - v[2]), Math.abs(u[3] - v[3]));
        }
      }
    }
  }
  return { pairs, maxGap, maxNormalDiff };
}

/**
 * Nhóm mesh mặt đất cho cả bản đồ (mỗi chunk một Mesh). Dựng lại: group.userData.rebuild(id).
 * @param {{heightmap: import('../data/heightmap.js').Heightmap}} gen
 */
export function makeEditGround(gen) {
  const hm = gen.heightmap;
  const group = new THREE.Group();
  group.name = 'edit-ground';
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true, flatShading: SHADING.style === 'flat', roughness: SHADING.roughnessGround, metalness: SHADING.metalness,
  });
  const meshes = [];
  const timing = { last: 0, max: 0, sum: 0, count: 0 };
  const total = hm.chunksPerSide * hm.chunksPerSide;
  const dyn = (a, n) => new THREE.BufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage);
  for (let id = 0; id < total; id++) {
    const d = buildGroundChunk(hm, id, { seed: gen.seed });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', dyn(d.pos, 3));
    g.setAttribute('normal', dyn(d.nrm, 3));
    g.setAttribute('color', dyn(d.col, 3));
    g.computeBoundingSphere(); g.computeBoundingBox();
    const mesh = new THREE.Mesh(g, material);
    mesh.name = `edit-chunk-${id}`;
    mesh.userData.chunkId = id;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    meshes.push(mesh);
  }

  /** Dựng lại 1 chunk tại chỗ; trả về thời gian (ms). */
  function rebuild(id) {
    const t0 = performance.now();
    const g = meshes[id].geometry, a = g.attributes;
    buildGroundChunk(hm, id, { seed: gen.seed, pos: a.position.array, nrm: a.normal.array, col: a.color.array });
    a.position.needsUpdate = a.normal.needsUpdate = a.color.needsUpdate = true;
    g.computeBoundingSphere(); g.computeBoundingBox();
    const ms = performance.now() - t0;
    timing.last = ms; timing.max = Math.max(timing.max, ms); timing.sum += ms; timing.count++;
    return ms;
  }

  group.userData = {
    meshes, rebuild, timing,
    triangles: total * chunkShape(hm).tris,
    seamCheck: () => seamCheck(hm, id => ({ pos: meshes[id].geometry.attributes.position.array, nrm: meshes[id].geometry.attributes.normal.array })),
  };
  return group;
}
