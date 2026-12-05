// T3 + T8: mesh chunk liền — mép chung giữa hai chunk trùng đỉnh tuyệt đối (kể cả khi đỉnh bị ép dịch ngang),
// phủ kín ô lưới, mặt hướng lên.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { Heightfield } = load('data/heightfield.js');
const { layoutHeight } = load('data/layout.js');
const { buildChunkArrays } = load('mesh/terrain-chunk.js');
const { createPressField } = load('mesh/press.js');
const { MAP, SLOPE, CLIFF } = load('style/tokens.js');

const hf = new Heightfield(MAP).fill(layoutHeight);
const press = createPressField(hf, SLOPE, CLIFF);
const plainColor = (x, y, z, out) => { out[0] = out[1] = out[2] = 0.5; return out; };
const arrays = (id, opts = {}) => buildChunkArrays(hf, id, { colorAt: plainColor, press, ...opts });

const pairs = [[9, 10, 'x'], [27, 35, 'z'], [0, 1, 'x'], [62, 63, 'x'], [2, 10, 'z']];

test('bản đồ mẫu có tường bị ép (để các test dưới có ý nghĩa)', () => {
  let moved = 0;
  for (let k = 0; k < press.dx.length; k++) if (Math.hypot(press.dx[k], press.dz[k]) > 0.2) moved++;
  assert.ok(moved > 200, `${moved} đỉnh bị dịch`);
});

test('mép chung theo trục x và z: đỉnh lưới (đã ép) trùng tuyệt đối', () => {
  for (const [a, b, axis] of pairs) {
    const A = arrays(a), B = arrays(b), w = A.gridWidth;
    for (let t = 0; t < w; t++) {
      // mép phải / dưới của a là mép trái / trên của b
      const va = axis === 'x' ? t * w + (w - 1) : (w - 1) * w + t;
      const vb = axis === 'x' ? t * w : t;
      for (let q = 0; q < 3; q++) assert.equal(A.grid[va * 3 + q], B.grid[vb * 3 + q], `chunk ${a} | ${b}, đỉnh ${t}`);
    }
  }
});

test('mỗi tam giác chỉ dùng đỉnh lưới của chunk (không có khe giữa hai tam giác)', () => {
  const A = arrays(27), set = new Set();
  for (let v = 0; v < A.grid.length; v += 3) set.add(`${A.grid[v]},${A.grid[v + 1]},${A.grid[v + 2]}`);
  for (let k = 0; k < A.positions.length; k += 3) assert.ok(set.has(`${A.positions[k]},${A.positions[k + 1]},${A.positions[k + 2]}`));
});

test('nghiêng sau: đủ tam giác, không mặt nào úp xuống quá 20° (chỉ cho phép gợn nhẹ của tường gần đứng)', () => {
  const lean = { ...CLIFF, lean: 8, leanVariation: 0 };
  const pressBack = createPressField(hf, SLOPE, lean);
  let worst = 0;
  for (let id = 0; id < 64; id++) {
    const { positions } = buildChunkArrays(hf, id, { colorAt: plainColor, press: pressBack, wall: lean });
    assert.equal(positions.length / 9, 32 * 32 * 2);
    for (let k = 0; k < positions.length; k += 9) {
      const u = [0, 1, 2].map(q => positions[k + 3 + q] - positions[k + q]);
      const v = [0, 1, 2].map(q => positions[k + 6 + q] - positions[k + q]);
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const l = Math.hypot(...n);
      if (l < 1e-9) continue;
      worst = Math.max(worst, Math.asin(Math.max(0, -n[1] / l)) * 180 / Math.PI);
    }
  }
  assert.ok(worst <= 20, `mặt úp xuống ${worst.toFixed(1)}°`);
});
