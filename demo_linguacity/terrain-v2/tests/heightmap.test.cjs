// T2: Heightmap — lấy mẫu, độ dốc, mặt tam giác, chunk.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { Heightmap } = load('data/heightmap.js');
const { seededRandom } = load('data/random.js');
const near = (a, b, eps = 1e-5) => Math.abs(a - b) <= eps;
// Các phép thử dùng lưới nhỏ cố định (độc lập với kích thước bản đồ trong tokens).
const SMALL = { size: 128, step: 0.5, chunkSize: 32 };

test('lưới 128 đơn vị, bước 0.5 → 257² mẫu, 4×4 chunk', () => {
  const hm = new Heightmap(SMALL);
  assert.equal(hm.n, 257);
  assert.equal(hm.data.length, 257 * 257);
  assert.equal(hm.chunksPerSide, 4);
  assert.equal(hm.x(0), -64);
  assert.equal(hm.x(256), 64);
});

test('sample trùng giá trị tại đỉnh lưới và nội suy tuyến tính trên mặt phẳng', () => {
  const hm = new Heightmap(SMALL).fill((x, z) => 0.3 * x - 0.2 * z + 1);
  assert.ok(near(hm.sample(10, -4), 0.3 * 10 + 0.8 + 1));
  assert.ok(near(hm.sample(10.25, -4.1), 0.3 * 10.25 + 0.2 * 4.1 + 1));
  // Ngoài biên: kẹp vào biên, không NaN.
  assert.ok(near(hm.sample(500, 0), 0.3 * 64 + 1));
});

test('độ dốc đúng ±0.5° trên mặt nghiêng đã biết', () => {
  for (const deg of [0, 10, 30, 45, 60, 80]) {
    const t = Math.tan(deg * Math.PI / 180);
    const hm = new Heightmap(SMALL).fill((x, z) => t * (x * 0.6 + z * 0.8)); // nghiêng theo hướng (0.6, 0.8)
    assert.ok(Math.abs(hm.slopeDeg(3.3, -7.1) - deg) < 0.5, `slopeDeg ${deg}`);
    assert.ok(Math.abs(hm.slopeAtVertex(100, 140) - deg) < 0.5, `slopeAtVertex ${deg}`);
    const n = hm.normal(1, 1);
    assert.ok(near(Math.hypot(...n), 1));
  }
});

test('surfaceAt theo đúng quy ước tam giác của mesh', () => {
  const hm = new Heightmap(SMALL);
  // Ô mesh bước 1.0 tại (0..1, 0..1): đặt 4 góc khác nhau.
  const at = (x, z) => [Math.round((x + 64) / 0.5), Math.round((z + 64) / 0.5)];
  const corner = (x, z, h) => { const [i, j] = at(x, z); hm.set(i, j, h); };
  corner(0, 0, 0); corner(1, 0, 1); corner(0, 1, 2); corner(1, 1, 10);
  // Tam giác dưới (u+v ≤ 1): h = u·1 + v·2.
  assert.ok(near(hm.surfaceAt(0.2, 0.3, 1), 0.2 + 0.6));
  // Tam giác trên: h = 10 + (2-10)(1-u) + (1-10)(1-v).
  assert.ok(near(hm.surfaceAt(0.8, 0.7, 1), 10 - 8 * 0.2 - 9 * 0.3));
  // Trên đường chéo hai công thức trùng nhau.
  assert.ok(near(hm.surfaceAt(0.5, 0.5, 1), 0.5 + 1));
});

test('chunkOf và chunkRange', () => {
  const hm = new Heightmap(SMALL);
  assert.deepEqual(hm.chunkOf(-64, -64), { cx: 0, cz: 0, id: 0 });
  assert.deepEqual(hm.chunkOf(63.9, 63.9), { cx: 3, cz: 3, id: 15 });
  assert.deepEqual(hm.chunkOf(64, 64), { cx: 3, cz: 3, id: 15 });
  assert.deepEqual(hm.chunkOf(0.1, -0.1), { cx: 2, cz: 1, id: 6 });
  assert.deepEqual(hm.chunkRange(5), { i0: 64, i1: 128, j0: 64, j1: 128 });
});

test('set đánh dấu đúng chunk: giữa chunk chỉ 1, trên biên chung thì cả các chunk kề', () => {
  const hm = new Heightmap(SMALL);
  hm.takeDirty();
  hm.set(96, 96, 1);                 // giữa chunk 5
  assert.deepEqual(hm.takeDirty(), [5]);
  hm.set(128, 128, 1);               // góc chung của chunk 5, 6, 9, 10
  assert.deepEqual(hm.takeDirty(), [5, 6, 9, 10]);
  hm.set(127, 96, 1);                // sát biên phải chunk 5 → pháp tuyến ảnh hưởng chunk 6
  assert.deepEqual(hm.takeDirty(), [5, 6]);
  hm.set(0, 0, 1);
  assert.deepEqual(hm.takeDirty(), [0]);
});

test('clone độc lập và random theo seed tất định', () => {
  const hm = new Heightmap(SMALL).fill(() => 2);
  const copy = hm.clone();
  copy.set(10, 10, 9);
  assert.equal(hm.get(10, 10), 2);
  const a = seededRandom(42), b = seededRandom(42), c = seededRandom(43);
  const sa = [a(), a(), a()], sb = [b(), b(), b()], sc = [c(), c(), c()];
  assert.deepEqual(sa, sb);
  assert.notDeepEqual(sa, sc);
  for (const v of sa) assert.ok(v >= 0 && v < 1);
});
