// Camera trực giao quay 360° quanh tâm nhìn.
// Chuột: trái kéo = dịch (khi đang cầm cọ thì chuột trái dành cho cọ), giữa kéo = dịch,
// phải kéo (hoặc Shift + trái) = xoay/ngẩng, cuộn = zoom.
// Phím: Q/E xoay, R/F ngẩng, +/- zoom, mũi tên dịch. Cảm ứng: 1 ngón dịch, 2 ngón chụm zoom + xoay.
import * as THREE from 'three';
import { CAMERA, MAP } from '../style/tokens.js';
import { clamp, clampPitch, wrapAzimuth, orbitOffset, panDelta } from './orbit.js';

export function createOrbitCamera(canvas, { onChange = () => {} } = {}) {
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, CAMERA.distance * 3);
  const state = { x: 0, y: 0, z: 0, azimuth: CAMERA.azimuth, pitch: CAMERA.pitch, span: 40 };
  const half = MAP.size / 2;
  let enabled = true;
  let leftDrag = 'pan'; // 'pan' | 'none' (chuột trái / một ngón dành cho cọ)

  function apply() {
    state.azimuth = wrapAzimuth(state.azimuth);
    state.pitch = clampPitch(state.pitch, CAMERA);
    state.span = clamp(state.span, CAMERA.minSpan, CAMERA.maxSpan);
    state.x = clamp(state.x, -half, half);
    state.z = clamp(state.z, -half, half);
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight) || 1;
    const h = state.span / 2, w = h * aspect;
    Object.assign(camera, { left: -w, right: w, top: h, bottom: -h });
    camera.updateProjectionMatrix();
    const [ox, oy, oz] = orbitOffset(state.azimuth, state.pitch, CAMERA.distance);
    camera.position.set(state.x + ox, state.y + oy, state.z + oz);
    camera.up.set(0, 1, 0);
    camera.lookAt(state.x, state.y, state.z);
    camera.updateMatrixWorld();
    onChange(state);
  }

  const unitsPerPixel = () => state.span / Math.max(1, canvas.clientHeight);
  function pan(dx, dy) {
    const [mx, mz] = panDelta(dx, dy, state.azimuth, state.pitch, unitsPerPixel());
    state.x += mx; state.z += mz; apply();
  }
  function rotate(dAz, dPitch = 0) { state.azimuth += dAz; state.pitch += dPitch; apply(); }
  function zoom(factor) { state.span *= factor; apply(); }

  // ── Chuột ──
  let drag = null;
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', e => {
    if (!enabled || e.pointerType === 'touch') return;
    const mode = e.button === 2 || (e.button === 0 && e.shiftKey) ? 'rotate'
      : e.button === 1 || (e.button === 0 && leftDrag === 'pan') ? 'pan' : null;
    if (!mode) return;
    drag = { mode, x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    if (drag.mode === 'pan') pan(dx, dy);
    else rotate(-dx * CAMERA.dragRotateSpeed, dy * CAMERA.dragRotateSpeed);
  });
  const end = () => { drag = null; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    zoom(Math.exp(e.deltaY * 0.0012));
  }, { passive: false });

  // ── Cảm ứng ──
  let touches = null;
  const touchInfo = list => {
    const [a, b] = list;
    if (!b) return { x: a.clientX, y: a.clientY, d: 0, angle: 0, n: 1 };
    return {
      x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2, n: 2,
      d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
      angle: Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX) * 180 / Math.PI,
    };
  };
  canvas.addEventListener('touchstart', e => { if (enabled) { e.preventDefault(); touches = touchInfo(e.touches); } }, { passive: false });
  canvas.addEventListener('touchmove', e => {
    if (!touches) return;
    e.preventDefault();
    const now = touchInfo(e.touches);
    if (now.n === touches.n && (now.n === 2 || leftDrag === 'pan')) {
      pan(now.x - touches.x, now.y - touches.y);
      if (now.n === 2 && touches.d > 0) {
        zoom(touches.d / Math.max(1, now.d));
        rotate(-(now.angle - touches.angle));
      }
    }
    touches = now;
  }, { passive: false });
  canvas.addEventListener('touchend', e => { touches = e.touches.length ? touchInfo(e.touches) : null; });

  // ── Phím ──
  addEventListener('keydown', e => {
    if (!enabled || e.target.closest?.('input, select, textarea')) return;
    const k = e.key.toLowerCase();
    const step = 40;
    if (k === 'q') rotate(CAMERA.rotateStep);
    else if (k === 'e') rotate(-CAMERA.rotateStep);
    else if (k === 'r') rotate(0, 5);
    else if (k === 'f') rotate(0, -5);
    else if (k === '+' || k === '=') zoom(1 / 1.2);
    else if (k === '-') zoom(1.2);
    else if (k === 'arrowleft') pan(step, 0);
    else if (k === 'arrowright') pan(-step, 0);
    else if (k === 'arrowup') pan(0, step);
    else if (k === 'arrowdown') pan(0, -step);
  });
  addEventListener('resize', apply);

  return {
    camera, state, apply, pan, rotate, zoom,
    /** Đặt camera theo một góc đặt sẵn { x, y, z, span, azimuth?, pitch? }. */
    set(view) { Object.assign(state, view); apply(); },
    get: () => ({ ...state }),
    setEnabled(v) { enabled = v; drag = null; touches = null; },
    /** 'pan': chuột trái / một ngón dịch bản đồ; 'none': nhường cho cọ. */
    setLeftDrag(v) { leftDrag = v; },
  };
}
