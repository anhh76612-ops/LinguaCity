// Nước (mesh/terrain-mesh.js → data.water, data.foam; mesh/water-mesh.js): phủ tâm sông, màu/alpha đúng token,
// bọt dọc bờ ở mực nước, có tam giác thác dốc; makeWaterMesh dựng đủ các phần.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { generateTerrain } = load('data/generate.js');
const { buildTerrainData } = load('mesh/terrain-mesh.js');
const { buildFoamRibbon, makeWaterMesh } = load('mesh/water-mesh.js');
const { WATER, WORLD } = load('style/tokens.js');

const gen = generateTerrain(1);
const data = buildTerrainData(gen, { subdiv: 2, backdrop: false });
const half = WORLD.size / 2;
const { positions, colors } = data.water;

// Lưới tra tam giác nước theo ô 2 m (tâm tam giác).
const CELL = 2;
const buckets = new Map();
for (let t = 0; t < positions.length / 9; t++) {
  const cx = (positions[t * 9] + positions[t * 9 + 3] + positions[t * 9 + 6]) / 3;
  const cz = (positions[t * 9 + 2] + positions[t * 9 + 5] + positions[t * 9 + 8]) / 3;
  const k = `${Math.floor(cx / CELL)},${Math.floor(cz / CELL)}`;
  if (!buckets.has(k)) buckets.set(k, []);
  buckets.get(k).push(t);
}
function waterTriangleAt(x, z) {
  const ci = Math.floor(x / CELL), cj = Math.floor(z / CELL);
  for (let di = -2; di <= 2; di++) for (let dj = -2; dj <= 2; dj++) {
    for (const t of buckets.get(`${ci + di},${cj + dj}`) ?? []) {
      const p = positions.subarray(t * 9, t * 9 + 9);
      const [ax, az, bx, bz, cx, cz] = [p[0], p[2], p[3], p[5], p[6], p[8]];
      const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      const u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / det;
      const v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / det;
      if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) return t;
    }
  }
  return -1;
}

test('mặt nước phủ tâm mọi kênh sông trong bản đồ', () => {
  let checked = 0;
  for (const ch of gen.layout.rivers) {
    const pts = ch.points;
    for (let s = 0; s < pts.length - 1; s++) {
      const [ax, az] = pts[s], [bx, bz] = pts[s + 1];
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 2);
      for (let k = 0; k <= n; k++) {
        const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
        if (Math.abs(x) > half - 3 || Math.abs(z) > half - 3) continue;
        assert.ok(waterTriangleAt(x, z) >= 0, `thiếu nước tại (${x.toFixed(1)}, ${z.toFixed(1)})`);
        checked++;
      }
    }
  }
  assert.ok(checked > 100);
});

test('màu nước rgba hợp lệ, alpha không dưới mức nông của token', () => {
  assert.equal(positions.length / 3, colors.length / 4);
  for (let a = 0; a < colors.length; a += 4) {
    for (let c = 0; c < 3; c++) assert.ok(colors[a + c] >= 0 && colors[a + c] <= 1);
    assert.ok(colors[a + 3] >= WATER.alphaShallow - 1e-6 && colors[a + 3] <= 1);
  }
});

test('bọt nằm ở mực nước dọc bờ; dải bọt đủ 6 đỉnh mỗi đoạn', () => {
  assert.ok(data.foam.length > 150, `chỉ ${data.foam.length} đoạn bọt`);
  for (const s of data.foam) {
    const r = gen.riverInfo((s.x0 + s.x1) / 2, (s.z0 + s.z1) / 2);
    assert.ok(Math.abs(r.edge) < 2.5, 'bọt xa mép nước');
    assert.ok(Math.abs(s.y - r.level) < 0.35, 'bọt lệch mực nước');
    assert.ok(Math.abs(Math.hypot(s.nx, s.nz) - 1) < 1e-6);
  }
  assert.equal(buildFoamRibbon(data.foam).length, data.foam.length * 18);
});

test('có mặt thác dốc ở nhánh đông', () => {
  assert.ok(data.water.steep > 0);
});

test('makeWaterMesh dựng mặt nước, dải bọt bờ và bọt chân thác', () => {
  const group = makeWaterMesh(gen, data);
  for (const name of ['water-surface', 'shore-foam', 'falls-foam']) assert.ok(group.getObjectByName(name), name);
  assert.equal(group.userData.counts.waterTris, data.water.tris);
});
