// Toán học camera orbit thuần (không THREE, không DOM) để test được bằng node.
// Quy ước:
//   - yaw = 0: camera nằm phía +z của điểm nhìn, nhìn về -z; yaw tăng thì camera xoay ngược chiều kim đồng hồ khi nhìn từ trên.
//   - pitch: 0° nằm ngang, 90° nhìn thẳng từ trên xuống.
// Ở 90°, vector "up" của màn hình là hướng tiến theo yaw, nên camera không bị lật.

const DEG = Math.PI / 180;

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** Đưa góc (độ) về khoảng [0, 360). */
export function wrapDeg(angle) {
  const r = angle % 360;
  return r < 0 ? r + 360 : r;
}

/** Tạo trạng thái orbit từ cấu hình CAMERA trong tokens. */
export function createOrbit(cfg) {
  return {
    yawDeg: wrapDeg(cfg.start.yawDeg),
    pitchDeg: clamp(cfg.start.pitchDeg, cfg.pitchMinDeg, cfg.pitchMaxDeg),
    distance: clamp(cfg.start.distance, cfg.distanceMin, cfg.distanceMax),
    target: [...cfg.start.target],
  };
}

export function copyOrbit(o) {
  return { yawDeg: o.yawDeg, pitchDeg: o.pitchDeg, distance: o.distance, target: [...o.target] };
}

/** Vector đơn vị trên mặt đất: phải màn hình và hướng tiến (về phía trước camera). */
export function groundAxes(yawDeg) {
  const y = yawDeg * DEG;
  return {
    right: [Math.cos(y), 0, -Math.sin(y)],
    forward: [-Math.sin(y), 0, -Math.cos(y)],
  };
}

/** Vị trí camera, hướng nhìn và vector up trực giao. */
export function orbitPose(o) {
  const y = o.yawDeg * DEG, p = o.pitchDeg * DEG;
  const cp = Math.cos(p), sp = Math.sin(p);
  const offset = [cp * Math.sin(y) * o.distance, sp * o.distance, cp * Math.cos(y) * o.distance];
  const position = [o.target[0] + offset[0], o.target[1] + offset[1], o.target[2] + offset[2]];
  const view = [-cp * Math.sin(y), -sp, -cp * Math.cos(y)];
  const { right } = groundAxes(o.yawDeg);
  // up = right × view
  const up = [
    right[1] * view[2] - right[2] * view[1],
    right[2] * view[0] - right[0] * view[2],
    right[0] * view[1] - right[1] * view[0],
  ];
  const len = Math.hypot(up[0], up[1], up[2]) || 1;
  return { position, view, up: [up[0] / len, up[1] / len, up[2] / len] };
}

/** Kẹp trạng thái vào giới hạn: pitch, khoảng cách, vùng bản đồ và không chui xuống đất. */
export function clampOrbit(o, cfg, bounds, heightAt) {
  o.yawDeg = wrapDeg(o.yawDeg);
  o.pitchDeg = clamp(o.pitchDeg, cfg.pitchMinDeg, cfg.pitchMaxDeg);
  o.distance = clamp(o.distance, cfg.distanceMin, cfg.distanceMax);
  if (bounds) {
    o.target[0] = clamp(o.target[0], bounds.minX, bounds.maxX);
    o.target[2] = clamp(o.target[2], bounds.minZ, bounds.maxZ);
  }
  if (heightAt) {
    o.target[1] = heightAt(o.target[0], o.target[2]);
    // Nếu camera thấp hơn mặt đất + lề, nâng pitch tới khi đủ cao (tối đa tới pitchMax).
    for (let i = 0; i < 90; i++) {
      const { position } = orbitPose(o);
      if (position[1] >= heightAt(position[0], position[2]) + cfg.groundMargin) break;
      if (o.pitchDeg >= cfg.pitchMaxDeg) break;
      o.pitchDeg = Math.min(cfg.pitchMaxDeg, o.pitchDeg + 1);
    }
  }
  return o;
}

export function rotateOrbit(o, dYawDeg, dPitchDeg) {
  o.yawDeg += dYawDeg;
  o.pitchDeg += dPitchDeg;
  return o;
}

export function zoomOrbit(o, factor) {
  o.distance *= factor;
  return o;
}

/**
 * Pan theo pixel màn hình. Kéo sang phải thì bản đồ đi theo tay (điểm nhìn dời sang trái).
 * worldPerPixel: số đơn vị thế giới ứng với 1 pixel ở khoảng cách hiện tại.
 */
export function panOrbit(o, dxPixels, dyPixels, worldPerPixel, lowPitchLimit = 4) {
  const { right, forward } = groundAxes(o.yawDeg);
  // Ở góc thấp, một pixel dọc tương ứng với quãng xa hơn trên mặt đất.
  const depthScale = Math.min(lowPitchLimit, 1 / Math.max(1e-3, Math.sin(o.pitchDeg * DEG)));
  const sx = -dxPixels * worldPerPixel;
  const sz = dyPixels * worldPerPixel * depthScale;
  o.target[0] += right[0] * sx + forward[0] * sz;
  o.target[2] += right[2] * sx + forward[2] * sz;
  return o;
}

/** Pan theo đơn vị thế giới dọc trục màn hình (phím WASD). */
export function moveOrbit(o, rightAmount, forwardAmount) {
  const { right, forward } = groundAxes(o.yawDeg);
  o.target[0] += right[0] * rightAmount + forward[0] * forwardAmount;
  o.target[2] += right[2] * rightAmount + forward[2] * forwardAmount;
  return o;
}

/** Hiệu yaw ngắn nhất (độ) từ a sang b, trong khoảng (-180, 180]. */
export function shortestYawDelta(a, b) {
  let d = wrapDeg(b - a);
  if (d > 180) d -= 360;
  return d;
}

/** Làm mượt: current tiến về goal theo hàm mũ, độc lập với fps. */
export function dampOrbit(current, goal, damping, dt) {
  const t = 1 - Math.exp(-damping * dt);
  current.yawDeg = wrapDeg(current.yawDeg + shortestYawDelta(current.yawDeg, goal.yawDeg) * t);
  current.pitchDeg += (goal.pitchDeg - current.pitchDeg) * t;
  // Zoom nội suy theo log để mượt ở mọi khoảng cách.
  current.distance = Math.exp(Math.log(current.distance) + (Math.log(goal.distance) - Math.log(current.distance)) * t);
  for (let i = 0; i < 3; i++) current.target[i] += (goal.target[i] - current.target[i]) * t;
  return current;
}
