// T5: C1 phân loại theo độ dốc.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { cliffWeight, surfaceKind, weightGrid } = load('mesh/classify.js');
const { Heightfield } = load('data/heightfield.js');
const { MAP } = load('style/tokens.js');

const P = { grassMax: 28, cliffMin: 40, slopeSmoothRadius: 1.5, minCliffHeight: 1.2 };
const tan = d => Math.tan(d * Math.PI / 180);

test('cliffWeight: 0 dưới ngưỡng cỏ, 1 trên ngưỡng vách, tăng dần ở giữa', () => {
  assert.equal(cliffWeight(10, P), 0);
  assert.equal(cliffWeight(28, P), 0);
  assert.equal(cliffWeight(40, P), 1);
  assert.equal(cliffWeight(70, P), 1);
  let prev = -1;
  for (let d = 28; d <= 40; d += 0.5) { const w = cliffWeight(d, P); assert.ok(w >= prev); prev = w; }
  assert.equal(surfaceKind(0), 'grass');
  assert.equal(surfaceKind(0.5), 'blend');
  assert.equal(surfaceKind(1), 'cliff');
});

test('ngưỡng ngược (vách ≤ cỏ) không làm chia cho 0', () => {
  const w = cliffWeight(30, { grassMax: 30, cliffMin: 20 });
  assert.ok(Number.isFinite(w));
});

test('sườn dốc 55° cao nhiều mét là vách; mặt 10° là cỏ', () => {
  const steep = new Heightfield(MAP).fill(x => tan(55) * Math.max(-3, Math.min(3, x)));
  const g = weightGrid(steep, 128, 128, 128, 128, P);
  assert.equal(g[0], 1);
  const gentle = new Heightfield(MAP).fill(x => tan(10) * x);
  assert.equal(weightGrid(gentle, 100, 100, 100, 100, P)[0], 0);
});

test('gờ dốc nhưng thấp hơn minCliffHeight vẫn là cỏ', () => {
  const low = new Heightfield(MAP).fill(x => tan(60) * Math.max(0, Math.min(0.25, x))); // gờ cao 0,25 m
  assert.equal(weightGrid(low, 128, 128, 128, 128, P)[0], 0);
});

test('mép chung của hai chunk có cùng trọng số', () => {
  const hf = new Heightfield(MAP).fill((x, z) => 6 * Math.sin(x * 0.3) * Math.cos(z * 0.25));
  const a = hf.chunkRange(27), b = hf.chunkRange(28); // kề nhau theo x
  const ga = weightGrid(hf, a.i0, a.i1, a.j0, a.j1, P);
  const gb = weightGrid(hf, b.i0, b.i1, b.j0, b.j1, P);
  const w = a.i1 - a.i0 + 1;
  for (let y = 0; y < w; y++) assert.equal(ga[y * w + (w - 1)], gb[y * w]);
});
