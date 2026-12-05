// T2: Heightfield — kích thước, lấy mẫu, pháp tuyến, độ dốc, chunk bẩn.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { Heightfield } = load('data/heightfield.js');
const { MAP } = load('style/tokens.js');
const near = (a, b, eps = 1e-4) => Math.abs(a - b) <= eps;

test('bản đồ 128 m, bước 0,5 m → 257² mẫu, 8 × 8 chunk 16 m', () => {
  const hf = new Heightfield(MAP);
  assert.equal(hf.n, 257);
  assert.equal(hf.data.length, 257 * 257);
  assert.equal(hf.chunks, 8);
  assert.equal(hf.cellsPerChunk, 32);
  assert.equal(hf.x(0), -64);
  assert.equal(hf.x(256), 64);
});

test('sample nội suy đúng trên mặt phẳng nghiêng', () => {
  const hf = new Heightfield(MAP).fill((x, z) => 0.3 * x - 0.1 * z + 2);
  for (const [x, z] of [[0, 0], [1.23, -7.77], [-40.1, 33.3]]) assert.ok(near(hf.sample(x, z), 0.3 * x - 0.1 * z + 2));
});

test('độ dốc đúng ±0,5° với mặt đã biết', () => {
  for (const deg of [0, 20, 45, 70]) {
    const k = Math.tan(deg * Math.PI / 180);
    const hf = new Heightfield(MAP).fill(x => k * x);
    assert.ok(Math.abs(hf.slopeDeg(100, 100) - deg) <= 0.5, `dốc ${deg}°`);
  }
});

test('pháp tuyến hướng lên và đã chuẩn hoá', () => {
  const hf = new Heightfield(MAP).fill((x, z) => Math.sin(x * 0.2) * 3 + z * 0.1);
  const [x, y, z] = hf.normal(50, 70);
  assert.ok(near(Math.hypot(x, y, z), 1, 1e-6));
  assert.ok(y > 0);
});

test('fill làm mọi chunk thành bẩn; set chỉ đánh dấu chunk liên quan', () => {
  const hf = new Heightfield(MAP).fill(() => 0);
  assert.equal(hf.takeDirty().length, 64);
  assert.equal(hf.takeDirty().length, 0);
  hf.set(40, 40, 1); // giữa chunk (1, 1)
  assert.deepEqual(hf.takeDirty(), [9]);
  hf.set(32, 40, 1); // nằm trên mép chung giữa chunk (0, 1) và (1, 1)
  assert.deepEqual(hf.takeDirty(), [8, 9]);
  hf.set(33, 40, 1); // sát mép: pháp tuyến của mẫu 32 (thuộc chunk 0) đổi theo
  assert.deepEqual(hf.takeDirty(), [8, 9]);
});
