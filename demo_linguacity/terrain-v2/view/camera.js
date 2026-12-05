// Camera phối cảnh + điều khiển kiểu SimCity: xoay 360°, nghiêng 8–90°, zoom, pan.
// Hỗ trợ chuột, cảm ứng và bàn phím. Toán học nằm trong orbit.js.
import * as THREE from 'three';
import { CAMERA } from '../style/tokens.js';
import {
  clampOrbit, copyOrbit, createOrbit, dampOrbit, moveOrbit, orbitPose, panOrbit, rotateOrbit, zoomOrbit,
} from './orbit.js';

/**
 * @param {HTMLElement} element  phần tử nhận thao tác (thường là canvas)
 * @param {{ bounds?: {minX,maxX,minZ,maxZ}, heightAt?: (x:number,z:number)=>number }} options
 */
export function createCameraRig(element, options = {}) {
  const camera = new THREE.PerspectiveCamera(CAMERA.fovDeg, 1, CAMERA.near, CAMERA.far);
  const bounds = options.bounds ?? null;
  let heightAt = options.heightAt ?? (() => 0);

  const goal = createOrbit(CAMERA);
  clampOrbit(goal, CAMERA, bounds, heightAt);
  const current = copyOrbit(goal);

  const worldPerPixel = () =>
    (2 * current.distance * Math.tan(THREE.MathUtils.degToRad(CAMERA.fovDeg) / 2)) / Math.max(1, element.clientHeight);

  // ---- Chuột & cảm ứng (pointer events) ----
  const pointers = new Map(); // pointerId -> {x, y, button}
  let mouseMode = null;       // 'pan' | 'rotate'
  let twoFinger = null;       // {dist, angle, cx, cy}

  const twoFingerInfo = () => {
    const [a, b] = [...pointers.values()];
    return {
      dist: Math.hypot(b.x - a.x, b.y - a.y),
      angle: Math.atan2(b.y - a.y, b.x - a.x),
      cx: (a.x + b.x) / 2,
      cy: (a.y + b.y) / 2,
    };
  };

  function onPointerDown(e) {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    // Một số WebView ném lỗi khi capture pointer không hợp lệ: không để lỗi đó chặn thao tác.
    try { element.setPointerCapture?.(e.pointerId); } catch { /* bỏ qua */ }
    if (e.pointerType === 'mouse') {
      const rotate = e.button === 2 || e.button === 1 || e.shiftKey || e.altKey;
      mouseMode = rotate ? 'rotate' : 'pan';
    } else if (pointers.size === 2) {
      twoFinger = twoFingerInfo();
    }
  }

  function onPointerMove(e) {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;

    if (e.pointerType === 'mouse') {
      if (mouseMode === 'rotate') rotateOrbit(goal, -dx * CAMERA.rotateSpeedDeg, dy * CAMERA.tiltSpeedDeg);
      else if (mouseMode === 'pan') panOrbit(goal, dx, dy, worldPerPixel(), CAMERA.panLowPitchLimit);
    } else if (pointers.size === 1) {
      panOrbit(goal, dx, dy, worldPerPixel(), CAMERA.panLowPitchLimit);
    } else if (pointers.size === 2 && twoFinger) {
      const now = twoFingerInfo();
      if (now.dist > 1) zoomOrbit(goal, twoFinger.dist / now.dist);           // chụm/mở
      rotateOrbit(goal, -THREE.MathUtils.radToDeg(now.angle - twoFinger.angle), // vặn 2 ngón
        (now.cy - twoFinger.cy) * CAMERA.tiltSpeedDeg);                       // kéo 2 ngón lên/xuống: nghiêng
      twoFinger = now;
    }
    clampOrbit(goal, CAMERA, bounds, heightAt);
  }

  function onPointerUp(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) twoFinger = null;
    if (pointers.size === 0) mouseMode = null;
  }

  function onWheel(e) {
    e.preventDefault();
    const steps = Math.sign(e.deltaY) * Math.min(3, Math.max(1, Math.abs(e.deltaY) / 100));
    zoomOrbit(goal, CAMERA.zoomStep ** steps);
    clampOrbit(goal, CAMERA, bounds, heightAt);
  }

  // ---- Bàn phím ----
  const held = new Set();
  const isTyping = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? '');
  function onKeyDown(e) { if (!isTyping()) held.add(e.key.toLowerCase()); }
  function onKeyUp(e) { held.delete(e.key.toLowerCase()); }
  const any = (...keys) => keys.some(k => held.has(k));

  function applyKeys(dt) {
    if (!held.size) return;
    let yaw = 0, pitch = 0, right = 0, forward = 0, zoom = 0;
    if (any('q')) yaw -= 1;
    if (any('e')) yaw += 1;
    if (any('r')) pitch += 1;
    if (any('f')) pitch -= 1;
    if (any('a', 'arrowleft')) right -= 1;
    if (any('d', 'arrowright')) right += 1;
    if (any('w', 'arrowup')) forward += 1;
    if (any('s', 'arrowdown')) forward -= 1;
    if (any('z', '+', '=')) zoom -= 1;
    if (any('x', '-', '_')) zoom += 1;
    rotateOrbit(goal, yaw * CAMERA.keyRotateDeg * dt, pitch * CAMERA.keyTiltDeg * dt);
    const step = CAMERA.keyPanSpeed * goal.distance * dt;
    moveOrbit(goal, right * step, forward * step);
    if (zoom) zoomOrbit(goal, Math.exp(zoom * dt * 1.6));
    clampOrbit(goal, CAMERA, bounds, heightAt);
  }

  const onContextMenu = e => e.preventDefault();
  element.addEventListener('pointerdown', onPointerDown);
  element.addEventListener('pointermove', onPointerMove);
  element.addEventListener('pointerup', onPointerUp);
  element.addEventListener('pointercancel', onPointerUp);
  element.addEventListener('wheel', onWheel, { passive: false });
  element.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => held.clear());

  const target = new THREE.Vector3();
  function applyPose() {
    const pose = orbitPose(current);
    camera.position.fromArray(pose.position);
    camera.up.fromArray(pose.up);
    target.fromArray(current.target);
    camera.lookAt(target);
  }
  applyPose();

  return {
    camera,
    /** Trạng thái đang hiển thị (đã làm mượt). */
    get state() { return current; },
    /** Trạng thái đích của thao tác. */
    get goal() { return goal; },
    target,
    update(dt) {
      applyKeys(dt);
      dampOrbit(current, goal, CAMERA.damping, dt);
      applyPose();
    },
    resize(width, height) {
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
    },
    /** Đặt góc nhìn (dùng cho preset). instant=true thì nhảy ngay, không làm mượt. */
    setView(view, instant = false) {
      Object.assign(goal, copyOrbit({ ...goal, ...view, target: view.target ?? goal.target }));
      clampOrbit(goal, CAMERA, bounds, heightAt);
      if (instant) Object.assign(current, copyOrbit(goal));
      applyPose();
    },
    setHeightAt(fn) { heightAt = fn; clampOrbit(goal, CAMERA, bounds, heightAt); },
    dispose() {
      element.removeEventListener('pointerdown', onPointerDown);
      element.removeEventListener('pointermove', onPointerMove);
      element.removeEventListener('pointerup', onPointerUp);
      element.removeEventListener('pointercancel', onPointerUp);
      element.removeEventListener('wheel', onWheel);
      element.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    },
  };
}
