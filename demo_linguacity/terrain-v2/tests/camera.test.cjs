// Camera orbit: xoay 360°, nghiêng 8–90° không lật, không chui xuống đất, pan theo hướng màn hình.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { CAMERA } = load('style/tokens.js');
const o = load('view/orbit.js');

const near = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = a => Math.hypot(...a);

test('pitch bị kẹp trong 8–90°, yaw quay vòng 360°', () => {
  const s = o.createOrbit(CAMERA);
  o.rotateOrbit(s, 0, -200); o.clampOrbit(s, CAMERA);
  assert.equal(s.pitchDeg, 8);
  o.rotateOrbit(s, 0, 500); o.clampOrbit(s, CAMERA);
  assert.equal(s.pitchDeg, 90);
  s.yawDeg = 0; o.rotateOrbit(s, 725, 0); o.clampOrbit(s, CAMERA);
  assert.ok(near(s.yawDeg, 5));
  o.rotateOrbit(s, -10, 0); o.clampOrbit(s, CAMERA);
  assert.ok(near(s.yawDeg, 355));
});

test('pose hợp lệ ở mọi góc: up trực giao hướng nhìn, không NaN, đúng khoảng cách', () => {
  for (let yaw = 0; yaw < 360; yaw += 15) {
    for (const pitch of [8, 20, 45, 70, 89, 90]) {
      const s = { yawDeg: yaw, pitchDeg: pitch, distance: 50, target: [3, 1, -2] };
      const { position, view, up } = o.orbitPose(s);
      for (const v of [...position, ...view, ...up]) assert.ok(Number.isFinite(v));
      assert.ok(near(len(up), 1), 'up đơn vị');
      assert.ok(near(dot(up, view), 0), 'up ⟂ view');
      assert.ok(up[1] >= -1e-9, 'không lật ngược');
      const d = [position[0] - 3, position[1] - 1, position[2] + 2];
      assert.ok(near(len(d), 50, 1e-6));
    }
  }
});

test('nhìn thẳng từ trên xuống: up của màn hình là hướng tiến theo yaw', () => {
  for (const yaw of [0, 90, 200]) {
    const s = { yawDeg: yaw, pitchDeg: 90, distance: 40, target: [0, 0, 0] };
    const { up, view } = o.orbitPose(s);
    const { forward } = o.groundAxes(yaw);
    assert.ok(near(view[1], -1));
    for (let i = 0; i < 3; i++) assert.ok(near(up[i], forward[i], 1e-9));
  }
});

test('camera không chui xuống đất: tự nâng pitch khi gặp đồi cao', () => {
  const s = { yawDeg: 0, pitchDeg: 8, distance: 60, target: [0, 0, 0] };
  const hill = (x, z) => (z > 20 ? 30 : 0); // đồi cao phía sau camera
  o.clampOrbit(s, CAMERA, null, hill);
  const { position } = o.orbitPose(s);
  assert.ok(position[1] >= hill(position[0], position[2]) + CAMERA.groundMargin);
  assert.ok(s.pitchDeg > 8);
});

test('khoảng cách và điểm nhìn bị kẹp trong giới hạn', () => {
  const s = o.createOrbit(CAMERA);
  o.zoomOrbit(s, 1e-3); o.clampOrbit(s, CAMERA);
  assert.equal(s.distance, CAMERA.distanceMin);
  o.zoomOrbit(s, 1e6); o.clampOrbit(s, CAMERA);
  assert.equal(s.distance, CAMERA.distanceMax);
  s.target = [500, 0, -500];
  o.clampOrbit(s, CAMERA, { minX: -64, maxX: 64, minZ: -64, maxZ: 64 });
  assert.deepEqual(s.target, [64, 0, -64]);
});

test('pan theo hướng màn hình ở mọi yaw: kéo sang phải thì điểm nhìn dời sang trái màn hình', () => {
  for (const yaw of [0, 45, 90, 180, 270]) {
    const s = { yawDeg: yaw, pitchDeg: 90, distance: 40, target: [0, 0, 0] };
    o.panOrbit(s, 10, 0, 1);
    const { right } = o.groundAxes(yaw);
    assert.ok(near(dot(s.target, right), -10, 1e-9));
  }
});

test('làm mượt đi đường yaw ngắn nhất qua 0°', () => {
  const current = { yawDeg: 350, pitchDeg: 40, distance: 50, target: [0, 0, 0] };
  const goal = { yawDeg: 10, pitchDeg: 40, distance: 50, target: [0, 0, 0] };
  o.dampOrbit(current, goal, 12, 0.02);
  assert.ok(current.yawDeg > 350 || current.yawDeg < 10, `yaw ${current.yawDeg}`);
  for (let i = 0; i < 200; i++) o.dampOrbit(current, goal, 12, 0.02);
  assert.ok(near(current.yawDeg, 10, 1e-3));
});
