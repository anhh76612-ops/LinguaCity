// Rải cây, bụi hoa, đá tảng theo vùng sinh thái (scatter/zones.js):
// - Rừng thông dày trên khối núi đông, đồi tây và tiền cảnh phía nam; lùm cây tròn và bụi hoa ven sông, ven đường.
// - Bậc thang chỉ lác đác cây; đảo có cây liễu; rừng nối ra ngoài mép bản đồ một dải.
// - Đá tảng: chân vách, chân thác, bờ sông (đá kê), vài khối lớn ở tiền cảnh.
// - Không mọc trên nước, đường, nền nhà, mép đỉnh vách, chỗ dốc.
// Hàm đặt thuần JS (test được); makeFoliage dùng THREE (InstancedMesh, mỗi loại 1 draw call).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { nearestOnPolyline } from '../data/shapes2d.js';
import { seededRandom, subSeed } from '../data/random.js';
import { linearPalette, mixColor } from '../style/color.js';
import { FOLIAGE, PALETTE, SHADING, SLOPE, WALL, WORLD } from '../style/tokens.js';
import { createWallStyle, wallReach } from '../mesh/wall-profile.js';
import { createZones } from './zones.js';

const P = linearPalette(PALETTE);
const RAD = 180 / Math.PI;
const REACH_MAX = wallReach(40, WALL.batterRange[1], WALL.bench.width) + 3;

/** Bộ luật chỗ đặt, dùng chung cho cây, bụi, đá. */
export function makeSiteRules(gen) {
  const half = WORLD.size / 2;
  const f = new Float64Array(3);
  const sites = gen.layout.buildingSites ?? [];
  const bridges = gen.layout.bridges ?? [];
  const style = createWallStyle(gen.seed);
  const slopeAt = (x, z) => {
    const e = 0.7;
    const dx = (gen.heightAt(x + e, z) - gen.heightAt(x - e, z)) / (2 * e);
    const dz = (gen.heightAt(x, z + e) - gen.heightAt(x, z - e)) / (2 * e);
    return Math.atan(Math.hypot(dx, dz)) * RAD;
  };
  const fx = new Float64Array(3), fz = new Float64Array(3);
  /**
   * Vị trí so với các vách: 'rim' (sát mép trên), 'under' (dưới chân vách nghiêng/loe), 'foot' (ngay ngoài chân vách)
   * hoặc null. Khoảng cách ngang = chênh lệch trường / độ lớn gradient (trường gãy mặt: tuyến tính trong từng mặt).
   */
  const wallZone = (x, z) => {
    gen.fieldsAt(x, z, f);
    gen.fieldsAt(x + 0.5, z, fx);
    gen.fieldsAt(x, z + 0.5, fz);
    let zone = null;
    for (let fi = 0; fi < gen.features.length; fi++) {
      const grad = Math.max(0.02, Math.hypot(fx[fi] - f[fi], fz[fi] - f[fi]) / 0.5);
      const th = gen.features[fi].thresholds;
      for (let ti = 0; ti < th.length; ti++) {
        const dist = (th[ti] - f[fi]) / grad;                       // > 0: phía thấp của vách
        if (Math.abs(dist) < FOLIAGE.wallClearance) return 'rim';
        if (dist <= 0 || dist > REACH_MAX) continue;
        const force = [undefined, undefined, undefined];
        force[fi] = ti; const hi = gen.heightAt(x, z, force);
        force[fi] = ti - 1; const lo = gen.heightAt(x, z, force);
        const height = Math.max(0, hi - lo);
        const styled = fi !== 0 && gen.outcropKindAt(x, z) !== 'earth';
        const reach = styled ? wallReach(height, style.batterAt(x, z), style.benchAt(x, z, height)) : wallReach(height);
        if (dist < reach + FOLIAGE.wallClearance) return 'under';
        if (dist < reach + 3) zone = 'foot';
      }
    }
    return zone;
  };
  const nearBridge = (x, z, pad) => bridges.some(b => nearestOnPolyline([b.from, b.to], x, z).distance < b.width / 2 + pad);
  const nearSite = (x, z, pad) => sites.some(([, sx, sz, r]) => Math.hypot(sx - x, sz - z) < r + pad);

  return {
    slopeAt,
    wallZone,
    /** Đất mọc cây được (pad: khoảng chừa thêm). */
    plant(x, z, pad = 0) {
      if (gen.riverInfo(x, z).edge < FOLIAGE.waterClearance + pad) return false;
      if (gen.pathEdge(x, z) < 0.5 + pad) return false;
      if (nearSite(x, z, FOLIAGE.buildingClearance) || nearBridge(x, z, 1.5)) return false;
      const wz = wallZone(x, z);
      if (wz === 'rim' || wz === 'under') return false;
      return slopeAt(x, z) < SLOPE.foliageMax;
    },
    inMap: (x, z, margin = 0.5) => Math.abs(x) < half - margin && Math.abs(z) < half - margin,
    nearSite,
    nearBridge,
  };
}

/**
 * Vị trí cây, bụi, đá.
 * @returns {{trees: object[], bushes: object[], flowers: object[], boulders: object[]}}
 */
export function placeFoliage(gen, { density = 1 } = {}) {
  const rnd = seededRandom(subSeed(gen.seed, 'foliage'));
  const range = (a, b) => a + (b - a) * rnd();
  const rules = makeSiteRules(gen);
  const zones = createZones(gen);
  const half = WORLD.size / 2;
  const s = FOLIAGE.spacing;
  const reach = half + FOLIAGE.outerRing;
  const trees = [], bushes = [], flowers = [], boulders = [];

  const addFlowers = (bx, bz, by, scale) => {
    const palette = rnd() < 0.55 ? 'white' : 'pink';
    const count = 3 + Math.floor(rnd() * 4);
    for (let k = 0; k < count; k++) {
      const a = rnd() * Math.PI * 2, r = (0.35 + rnd() * 0.35) * scale;
      flowers.push({ x: bx + Math.cos(a) * r, z: bz + Math.sin(a) * r, y: by + (0.35 + rnd() * 0.45) * scale, scale: 0.07 + rnd() * 0.05, palette });
    }
  };

  for (let gz = -reach; gz < reach; gz += s) {
    for (let gx = -reach; gx < reach; gx += s) {
      const x = gx + rnd() * s, z = gz + rnd() * s;
      const roll = rnd(), kindRoll = rnd(), scaleRoll = rnd(), rot = rnd() * Math.PI * 2, tone = rnd();
      const outside = !rules.inMap(x, z, 0);
      if (outside && Math.max(Math.abs(x), Math.abs(z)) > reach) continue;
      const zone = zones.at(x, z);
      const ring = outside ? 0.75 * (1 - (Math.max(Math.abs(x), Math.abs(z)) - half) / FOLIAGE.outerRing) : 1;
      const p = zone.forest * density * ring;
      const river = gen.riverInfo(x, z);
      // Bụi hoa ven sông và ven đường (thung lũng, đảo).
      const pathEdge = gen.pathEdge(x, z);
      const bushSpot = !outside && zone.zone === 'valley' && ((river.edge > 1.2 && river.edge < 5) || (pathEdge > 0.6 && pathEdge < 2.4));
      if (bushSpot && roll < 0.16 * density) {
        if (!rules.plant(x, z, 0.2)) continue;
        const y = gen.heightAt(x, z), scale = range(0.55, 1.05);
        bushes.push({ x, z, y, scale, rotation: rot, tone });
        if (rnd() < FOLIAGE.bushChance) addFlowers(x, z, y, scale);
        continue;
      }
      if (roll >= p) continue;
      if (!rules.plant(x, z)) continue;
      const y = gen.heightAt(x, z);
      if (kindRoll < zone.pine) {
        trees.push({ x, z, y, kind: 'pine', scale: FOLIAGE.pineScale[0] + (FOLIAGE.pineScale[1] - FOLIAGE.pineScale[0]) * scaleRoll, rotation: rot, tone });
      } else {
        const kind = tone < FOLIAGE.autumnShare ? 'autumn' : 'round';
        trees.push({ x, z, y, kind, scale: FOLIAGE.roundScale[0] + (FOLIAGE.roundScale[1] - FOLIAGE.roundScale[0]) * scaleRoll, rotation: rot, tone });
      }
    }
  }

  // Cây liễu trên đảo.
  for (const [x, z, scale] of [[-6, -10, 1.7], [-9.5, 6, 1.4]]) {
    if (gen.riverInfo(x, z).edge > 1) trees.push({ x, z, y: gen.heightAt(x, z), kind: 'willow', scale, rotation: rnd() * 6, tone: rnd() });
  }

  // Đá tảng.
  const addBoulder = (x, z, scale, flatness = 0.65) => {
    const y = gen.heightAt(x, z);
    boulders.push({ x, z, y, sx: scale * range(0.8, 1.3), sy: scale * flatness * range(0.8, 1.2), sz: scale * range(0.8, 1.3), rotation: rnd() * 6, tone: rnd() });
  };
  for (let tries = 0; boulders.length < FOLIAGE.boulderCount && tries < FOLIAGE.boulderCount * 60; tries++) {
    const x = range(-half + 1, half - 1), z = range(-half + 1, half - 1);
    if (rules.nearSite(x, z, 1) || rules.nearBridge(x, z, 0.8) || gen.pathEdge(x, z) < 0.3) continue;
    const r = gen.riverInfo(x, z);
    // Chân vách đá: ngay ngoài chân vách loe (đá lăn xuống), không nằm dưới vách.
    const wz = rules.wallZone(x, z);
    if (wz === 'rim' || wz === 'under') continue;
    if (wz === 'foot' && r.edge > 0.5 && rnd() < 0.6) {
      // Thỉnh thoảng một cụm đá lớn lăn từ vách xuống: 1 tảng to + vài viên nhỏ quanh.
      if (rnd() < FOLIAGE.boulderClusterChance) {
        addBoulder(x, z, range(1.8, 3.2), 0.75);
        for (let k = 0, n = 1 + Math.floor(rnd() * 3); k < n; k++) {
          const a = rnd() * Math.PI * 2, d = range(2, 3.6), bx = x + Math.cos(a) * d, bz = z + Math.sin(a) * d;
          if (rules.wallZone(bx, bz) !== 'under' && gen.pathEdge(bx, bz) > 0.3) addBoulder(bx, bz, range(0.5, 1.2));
        }
      } else addBoulder(x, z, range(0.5, 1.5));
      continue;
    }
    // Bờ sông: đá kê tròn, có viên nằm trong nước nông.
    if (r.edge > -0.8 && r.edge < 1.4 && !r.falls && rnd() < 0.35) addBoulder(x, z, range(0.25, 0.6), 0.5);
  }
  for (const w of gen.waterfalls) {
    let dx = w.to[0] - w.from[0], dz = w.to[1] - w.from[1];
    const len = Math.hypot(dx, dz) || 1; dx /= len; dz /= len;
    for (let k = 0; k < 9; k++) {
      const side = k % 2 ? 1 : -1, along = range(-3, 3), across = side * (w.halfWidth + range(0.2, 1.6));
      addBoulder(w.x + dx * along - dz * across, w.z + dz * along + dx * across, range(0.6, 1.3), 0.8);
    }
  }
  for (const [x, z, sc] of [[74, 78, 4.2], [83, 66, 3], [66, 90, 2.6], [-40, 88, 2.4], [-88, 30, 2.8]]) addBoulder(x, z, sc, 0.8);

  return { trees, bushes, flowers, boulders };
}

// ---- Hình học ----
const flat = g => { const n = g.index ? g.toNonIndexed() : g; n.deleteAttribute('uv'); n.computeVertexNormals(); return n; };

function pineCanopy() {
  const tiers = [[1.0, 1.15, 0.55], [0.82, 1.05, 1.2], [0.62, 0.95, 1.8], [0.4, 0.85, 2.35]];
  return mergeGeometries(tiers.map(([r, h, y], k) => {
    const g = new THREE.ConeGeometry(r, h, 6, 1, k > 0);
    g.rotateY(k * 0.5);
    g.translate(0, y + h / 2, 0);
    return flat(g);
  }));
}

function roundCanopy() {
  const parts = [[0.85, 0, 1.75, 0], [0.62, 0.48, 1.35, 0.22], [0.58, -0.42, 1.42, -0.28], [0.5, 0.05, 2.25, 0.1]].map(([r, x, y, z]) => {
    const g = new THREE.IcosahedronGeometry(r, 0);
    g.translate(x, y, z);
    return flat(g);
  });
  return mergeGeometries(parts);
}

function willowCanopy() {
  const parts = [[0.95, 0, 1.9, 0, 1.25], [0.7, 0.55, 1.45, 0.2, 1.5], [0.7, -0.5, 1.5, -0.25, 1.5], [0.6, 0.1, 1.5, 0.6, 1.5]]
    .map(([r, x, y, z, sy]) => {
      const g = new THREE.IcosahedronGeometry(r, 0);
      g.scale(1, sy, 1);
      g.translate(x, y, z);
      return flat(g);
    });
  return mergeGeometries(parts);
}

function bushShape() {
  const parts = [[0.55, 0, 0.32, 0], [0.42, 0.42, 0.26, 0.12], [0.38, -0.36, 0.24, -0.16]].map(([r, x, y, z]) => {
    const g = new THREE.IcosahedronGeometry(r, 0);
    g.scale(1, 0.8, 1);
    g.translate(x, y, z);
    return flat(g);
  });
  return mergeGeometries(parts);
}

function trunk(height = 1.0) {
  const g = new THREE.CylinderGeometry(0.08, 0.13, height, 5, 1);
  g.translate(0, height / 2 - 0.1, 0);
  return flat(g);
}

/** InstancedMesh từ danh sách {x, y, z, scale | sx sy sz, rotation}, màu từng instance (tuyến tính). */
function instanced(name, geometry, material, items, colorOf, { yScale = 1, sink = 0.08 } = {}) {
  const mesh = new THREE.InstancedMesh(geometry, material, Math.max(1, items.length));
  mesh.name = name;
  mesh.count = items.length;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const color = new THREE.Color();
  items.forEach((it, k) => {
    q.setFromAxisAngle(up, it.rotation ?? 0);
    if (it.sx !== undefined) s.set(it.sx, it.sy, it.sz); else s.set(it.scale, it.scale * yScale, it.scale);
    p.set(it.x, it.y - sink * (it.sy ?? it.scale), it.z);
    mesh.setMatrixAt(k, m.compose(p, q, s));
    if (colorOf) { const c = colorOf(it); mesh.setColorAt(k, color.setRGB(c[0], c[1], c[2])); }
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  return mesh;
}

export function makeFoliage(gen, ctx = {}) {
  const density = FOLIAGE.density[ctx.quality?.tier ?? 'desktop'];
  const { trees, bushes, flowers, boulders } = placeFoliage(gen, { density });
  const group = new THREE.Group();
  group.name = 'foliage';
  const leaf = new THREE.MeshStandardMaterial({ color: new THREE.Color(1, 1, 1), roughness: SHADING.roughnessGround, metalness: 0, flatShading: true });
  const bark = new THREE.MeshStandardMaterial({ color: PALETTE.woodDark, roughness: 1, metalness: 0, flatShading: true });

  const tmp = [0, 0, 0];
  const pines = trees.filter(t => t.kind === 'pine');
  const rounds = trees.filter(t => t.kind === 'round' || t.kind === 'autumn');
  const willows = trees.filter(t => t.kind === 'willow');
  group.add(instanced('trunks', trunk(), bark, trees.filter(t => t.kind !== 'pine')));
  group.add(instanced('pine-trunks', trunk(0.8), bark, pines));
  group.add(instanced('pines', pineCanopy(), leaf, pines, t => mixColor(P.pine, P.leafDark, t.tone * 0.55, tmp).slice(), { yScale: 1.12 }));
  group.add(instanced('round-trees', roundCanopy(), leaf, rounds, t => (t.kind === 'autumn'
    ? mixColor(P.accentPink, P.accentMagenta, t.tone * 3, tmp)
    : mixColor(P.leafLight, P.leafDark, 0.15 + t.tone * 0.6, tmp)).slice()));
  group.add(instanced('willows', willowCanopy(), leaf, willows, () => mixColor(P.leafLight, P.grassSun, 0.35, tmp).slice()));
  group.add(instanced('bushes', bushShape(), leaf, bushes, b => mixColor(P.leafLight, P.grassMid, b.tone * 0.6, tmp).slice(), { sink: 0.12 }));

  const boulderGeo = flat(new THREE.DodecahedronGeometry(1, 0));
  group.add(instanced('boulders', boulderGeo, leaf, boulders, b => mixColor(P.rockLit, P.rockMid, 0.25 + b.tone * 0.6, tmp).slice(), { sink: 0.3 }));

  const flowerMesh = instanced('flowers', flat(new THREE.OctahedronGeometry(1, 0)), leaf, flowers,
    f => (f.palette === 'white' ? P.flowerWhite : P.accentPink), { sink: 0 });
  flowerMesh.castShadow = false;
  group.add(flowerMesh);

  group.userData.counts = { trees: trees.length, pines: pines.length, rounds: rounds.length, bushes: bushes.length, flowers: flowers.length, boulders: boulders.length };
  return group;
}
