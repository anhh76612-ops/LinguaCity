// T7: cọ chỉnh địa hình và hoàn tác.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { Heightfield } = load('data/heightfield.js');
const { createBrush, falloffWeight, pickHeightfield } = load('edit/brush.js');
const { MAP } = load('style/tokens.js');

const OPT = { radius: 4, strength: 2, falloff: 0.7 };
const flat = (h = 0) => new Heightfield(MAP).fill(() => h);

test('trọng số cọ: 1 ở lõi, 0 ngoài bán kính, giảm dần ở mép', () => {
  assert.equal(falloffWeight(0, 4, 0.7), 1);
  assert.equal(falloffWeight(1, 4, 0.7), 1);
  assert.equal(falloffWeight(4, 4, 0.7), 0);
  assert.equal(falloffWeight(5, 4, 0.7), 0);
  assert.ok(falloffWeight(3, 4, 0.7) > 0 && falloffWeight(3, 4, 0.7) < 1);
  assert.equal(falloffWeight(3.9, 4, 0), 1, 'falloff 0 là cọ cứng');
});

test('nâng: tâm cao lên đúng strength·dt, ngoài bán kính giữ nguyên, chỉ chunk liên quan bẩn', () => {
  const hf = flat();
  hf.takeDirty();
  const b = createBrush(hf);
  b.begin('raise', 0, 0);
  b.apply(0, 0, 0.5, OPT);
  b.end();
  assert.ok(Math.abs(hf.sample(0, 0) - 1) < 1e-6);
  assert.equal(hf.sample(5, 0), 0);
  assert.equal(hf.sample(0, -4.5), 0);
  assert.deepEqual(hf.takeDirty(), [27, 28, 35, 36]); // 4 chunk quanh tâm bản đồ
});

test('hạ là ngược của nâng', () => {
  const hf = flat(3);
  const b = createBrush(hf);
  b.begin('lower', 10, 10); b.apply(10, 10, 0.25, OPT); b.end();
  assert.ok(Math.abs(hf.sample(10, 10) - 2.5) < 1e-6);
});

test('làm phẳng kéo dần về độ cao tại điểm bắt đầu', () => {
  const hf = new Heightfield(MAP).fill(x => 0.5 * x);
  const b = createBrush(hf);
  b.begin('flatten', 0, 0);
  for (let k = 0; k < 200; k++) b.apply(0, 0, 1 / 30, OPT);
  b.end();
  for (const x of [-1, -0.5, 0.5, 1]) assert.ok(Math.abs(hf.sample(x, 0)) < 0.02, `x = ${x}`);
});

test('làm mượt giảm độ gồ ghề và gần như giữ thể tích', () => {
  const hf = new Heightfield(MAP).fill((x, z) => ((Math.round(x * 2) + Math.round(z * 2)) % 2 ? 1 : -1));
  const sumAround = () => { let s = 0; for (let j = 120; j <= 136; j++) for (let i = 120; i <= 136; i++) s += hf.get(i, j); return s; };
  const rough = () => { let s = 0; for (let j = 126; j <= 130; j++) for (let i = 126; i <= 130; i++) s += Math.abs(hf.get(i, j) - hf.get(i + 1, j)); return s; };
  const r0 = rough(), v0 = sumAround();
  const b = createBrush(hf);
  b.begin('smooth', 0, 0);
  for (let k = 0; k < 10; k++) b.apply(0, 0, 1 / 30, OPT);
  b.end();
  assert.ok(rough() < r0 * 0.5);
  assert.ok(Math.abs(sumAround() - v0) < Math.abs(v0) + 3);
});

test('hoàn tác / làm lại khôi phục đúng từng giá trị', () => {
  const hf = new Heightfield(MAP).fill((x, z) => Math.sin(x * 0.3) + Math.cos(z * 0.2));
  const original = Float32Array.from(hf.data);
  const b = createBrush(hf);
  b.begin('raise', 3, 4); b.apply(3, 4, 0.4, OPT); b.apply(4, 4, 0.4, OPT); b.end();
  const afterOne = Float32Array.from(hf.data);
  b.begin('smooth', -6, 2); b.apply(-6, 2, 0.5, OPT); b.end();
  assert.ok(b.undo()); assert.deepEqual(hf.data, afterOne);
  assert.ok(b.undo()); assert.deepEqual(hf.data, original);
  assert.equal(b.undo(), false);
  assert.ok(b.redo()); assert.deepEqual(hf.data, afterOne);
  b.begin('lower', 0, 0); b.apply(0, 0, 0.1, OPT); b.end();
  assert.equal(b.canRedo(), false, 'nét mới xoá nhánh làm lại');
});

test('giới hạn lịch sử theo undoDepth', () => {
  const hf = flat();
  const b = createBrush(hf, { undoDepth: 3 });
  for (let k = 0; k < 5; k++) { b.begin('raise', 0, 0); b.apply(0, 0, 0.1, OPT); b.end(); }
  let n = 0; while (b.undo()) n++;
  assert.equal(n, 3);
});

test('limit chặn giá trị khi cọ', () => {
  const hf = flat();
  const b = createBrush(hf, { limit: (_i, _j, h) => Math.min(h, 0.3) });
  b.begin('raise', 0, 0); b.apply(0, 0, 1, OPT); b.end();
  assert.ok(Math.abs(hf.sample(0, 0) - 0.3) < 1e-6);
});

test('tia từ camera chọn đúng điểm trên mặt đất', () => {
  const hf = new Heightfield(MAP).fill(x => 0.2 * x + 1);
  const dir = [0.3, -0.8, -0.2]; const l = Math.hypot(...dir);
  const p = pickHeightfield(hf, [-10, 50, 20], dir.map(v => v / l));
  assert.ok(p);
  assert.ok(Math.abs(p[1] - hf.sample(p[0], p[2])) < 1e-3);
  assert.equal(pickHeightfield(hf, [0, 50, 0], [0, 1, 0]), null);
});
