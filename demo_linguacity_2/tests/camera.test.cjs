// T1: toán camera quay quanh tâm nhìn.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { clampPitch, wrapAzimuth, orbitOffset, screenAxes, panDelta } = load('view/orbit.js');
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

test('góc ngẩng bị giới hạn và không bao giờ chạm 90°', () => {
  assert.equal(clampPitch(2, { minPitch: 5, maxPitch: 89 }), 5);
  assert.equal(clampPitch(120, { minPitch: 5, maxPitch: 89 }), 89);
  assert.ok(clampPitch(95, { minPitch: 5, maxPitch: 95 }) < 90);
});

test('góc xoay quấn vòng về [0, 360)', () => {
  assert.equal(wrapAzimuth(-15), 345);
  assert.equal(wrapAzimuth(375), 15);
  assert.equal(wrapAzimuth(0), 0);
});

test('vector camera có đúng độ dài và hướng', () => {
  for (const az of [0, 45, 133, 270]) {
    for (const p of [5, 34, 89]) {
      const [x, y, z] = orbitOffset(az, p, 100);
      assert.ok(near(Math.hypot(x, y, z), 100, 1e-6));
      assert.ok(y > 0);
    }
  }
  const [x, , z] = orbitOffset(0, 30, 10);
  assert.ok(near(x, 0) && z > 0, 'azimuth 0 → camera phía +z');
});

test('trục màn hình vuông góc, "lên trước" hướng từ camera vào tâm', () => {
  for (const az of [0, 30, 200]) {
    const { right, forward } = screenAxes(az);
    assert.ok(near(right[0] * forward[0] + right[1] * forward[1], 0));
    const [ox, , oz] = orbitOffset(az, 40, 1);
    assert.ok(forward[0] * ox + forward[1] * oz < 0);
  }
});

test('kéo chuột sang phải → tâm nhìn dịch sang trái màn hình', () => {
  const [dx, dz] = panDelta(10, 0, 0, 45, 0.1);
  const { right } = screenAxes(0);
  assert.ok(dx * right[0] + dz * right[1] < 0);
  assert.ok(near(Math.hypot(dx, dz), 1, 1e-9));
});
