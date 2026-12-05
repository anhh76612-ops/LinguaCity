// T8: ép dải dốc thành tường (mesh/press.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { Heightfield } = load('data/heightfield.js');
const { createPressField } = load('mesh/press.js');
const { MAP, SLOPE } = load('style/tokens.js');

const tan = d => Math.tan(d * Math.PI / 180);
const S = { ...SLOPE, grassMax: 28, slopeSmoothRadius: 1.5, bandSlope: 34, pressMin: 40, pressSoft: 4, minWallHeight: 1.2, maxBandWidth: 8, rockMinHeight: 3, rockChance: 0.8 };
const wall = lean => ({ lean, leanVariation: 0, leanScale: 24 });

/** Sườn một chiều theo x: phẳng cao bên trái, dốc `deg` rộng `width` m quanh x = 0, phẳng thấp bên phải. */
const ramp = (deg, width) => new Heightfield(MAP).fill(x => -tan(deg) * Math.max(-width / 2, Math.min(width / 2, x)));

/** Mặt cắt hàng j = 128 (z = 0) sau khi ép: [{ x0, x, y, p }] theo thứ tự i. */
function profile(hf, f, from = -12, to = 12) {
  const out = [], j = 128;
  for (let i = 0; i < hf.n; i++) {
    const x0 = hf.x(i);
    if (x0 < from || x0 > to) continue;
    const id = hf.index(i, j);
    out.push({ x0, x: x0 + f.dx[id], y: hf.get(i, j), p: f.press[id], dz: f.dz[id], rock: f.rock[id] });
  }
  return out;
}

/** Góc tường (độ, đo từ phương ngang, phía không khí): 90 = đứng, < 90 nghiêng sau, > 90 ngả trước. */
function wallAngle(pr) {
  const top = Math.max(...pr.map(v => v.y)), bot = Math.min(...pr.map(v => v.y)), H = top - bot;
  const mid = pr.filter(v => v.y < top - 0.2 * H && v.y > bot + 0.2 * H);
  const a = mid[0], b = mid[mid.length - 1]; // a cao hơn b; xuống dốc là +x
  return Math.atan2(a.y - b.y, b.x - a.x) * 180 / Math.PI;
}

test('dải 60° cao ~7 m bị ép thành tường 80° khi nghiêng sau 10°, mặt trên / dưới giữ phẳng', () => {
  const hf = ramp(60, 4), f = createPressField(hf, S, wall(10));
  const pr = profile(hf, f);
  const ang = wallAngle(pr);
  assert.ok(Math.abs(ang - 80) < 3, `góc tường ${ang.toFixed(1)}°`);
  for (const v of pr) {
    assert.ok(Math.abs(v.dz) < 1e-9, 'sườn theo x thì không dịch theo z');
    if (Math.abs(v.x0) > 9) assert.equal(v.x, v.x0, `mặt phẳng xa tường giữ nguyên (x = ${v.x0})`);
  }
  // mép trên và chân nằm sát đường tường: dải 4 m bị nén lại còn chưa tới 1,6 m bề ngang
  const band = pr.filter(v => v.p > 0.5 && v.y < 3.4 && v.y > -3.4);
  const spread = Math.max(...band.map(v => v.x)) - Math.min(...band.map(v => v.x));
  assert.ok(spread < 1.6, `bề ngang tường ${spread.toFixed(2)} m`);
});

test('3 kiểu nghiêng: đứng ≈ 90°, ngả trước > 90°, và mặt cắt luôn đi xuống đơn điệu (không tự cắt)', () => {
  const hf = ramp(60, 4);
  for (const [lean, want] of [[0, 90], [-10, 100], [15, 75], [-15, 105]]) {
    const pr = profile(hf, createPressField(hf, S, wall(lean)));
    const ang = wallAngle(pr);
    assert.ok(Math.abs(ang - want) < 3, `lean ${lean}: góc ${ang.toFixed(1)}°`);
    for (let k = 1; k < pr.length; k++) assert.ok(pr[k].y <= pr[k - 1].y + 1e-9, 'độ cao không tăng khi đi xuống dốc');
    if (lean >= 0) for (let k = 1; k < pr.length; k++) assert.ok(pr[k].x >= pr[k - 1].x - 1e-6, `lean ${lean}: không gập ngược`);
  }
});

test('dải chưa đủ dốc (35°) là sườn đất: không ép', () => {
  const hf = ramp(35, 10), f = createPressField(hf, S, wall(10));
  for (const v of profile(hf, f)) { assert.equal(v.p, 0); assert.equal(v.x, v.x0); }
});

test('dải dốc nhưng thấp hơn nửa minWallHeight: không ép', () => {
  const hf = ramp(60, 0.3), f = createPressField(hf, S, wall(10)); // cao ~0,5 m
  for (const v of profile(hf, f)) assert.equal(v.p, 0);
});

test('mức ép tăng dần theo độ dốc quanh pressMin (không nhảy)', () => {
  let prev = -1;
  for (let d = 34; d <= 48; d += 1) {
    const hf = ramp(d, 12), f = createPressField(hf, S, wall(10));
    const p = f.press[hf.index(128, 128)];
    assert.ok(p >= prev - 1e-6, `${d}°: ${p}`);
    prev = p;
  }
  assert.equal(prev, 1);
});

test('vách đá khi cao ≥ rockMinHeight; tường thấp là vách đất', () => {
  const tall = ramp(60, 4), low = ramp(60, 1.4); // ~7 m và ~2,4 m
  const id = tall.index(128, 128);
  assert.equal(createPressField(tall, { ...S, rockChance: 1 }, wall(10)).rock[id], 1);
  assert.equal(createPressField(tall, { ...S, rockChance: 0 }, wall(10)).rock[id], 0);
  assert.equal(createPressField(low, { ...S, rockChance: 1 }, wall(10)).rock[id], 0);
});

test('tính lại cục bộ sau khi sửa đất cho ra đúng như tính lại toàn bộ', () => {
  const hf = new Heightfield(MAP).fill((x, z) => 6 * Math.sin(x * 0.3) * Math.cos(z * 0.25) + 3 * Math.sin(z * 0.7));
  const f = createPressField(hf, S, wall(5));
  for (let j = 120; j <= 140; j++) for (let i = 100; i <= 118; i++) hf.set(i, j, hf.get(i, j) + 2.5 * Math.sin(i));
  const changed = f.update(100, 118, 120, 140);
  assert.ok(changed, 'có đỉnh đổi');
  const fresh = createPressField(hf, S, wall(5));
  for (const key of ['dx', 'dz', 'press', 'rock']) assert.deepEqual(f[key], fresh[key], key);
});
