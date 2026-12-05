// Điểm vào index.html: cảnh địa hình đầy đủ + điều khiển camera + thông tin gỡ lỗi.
import * as THREE from 'three';
import { UI } from './style/tokens.js';
import { createTerrainScene } from './scene.js';
import { PRESETS } from './view/presets.js';

const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');

// Màu giao diện lấy từ tokens (HTML/CSS không chứa hex).
for (const [key, value] of Object.entries(UI)) document.documentElement.style.setProperty(`--ui-${key}`, value);

const app = createTerrainScene(document.getElementById('viewport'), {
  seed: Number(params.get('seed') ?? 1),
  view: params.get('view') === 'debug' ? 'debug' : 'full',
  mode: params.get('mode') === 'edit' ? 'edit' : 'view',
});
console.info('[terrain-v2] thời gian dựng (ms):', Object.fromEntries(Object.entries(app.timings).map(([k, v]) => [k, Math.round(v)])));

// ---- Góc nhìn preset ----
const views = document.querySelector('.views');
for (const [id, preset] of Object.entries(PRESETS)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = preset.label;
  button.addEventListener('click', () => app.rig.setView(preset.view));
  views.appendChild(button);
}
const startPreset = PRESETS[params.get('preset')];
if (startPreset) app.rig.setView(startPreset.view, true);

// ---- Thông tin gỡ lỗi (?debug=1) ----
const stats = document.getElementById('stats');
if (DEBUG) stats.hidden = false;
let frames = 0, fpsTime = 0, fps = 0;

const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(0.05, clock.getDelta());
  app.renderFrame(dt);
  if (DEBUG) {
    frames++; fpsTime += dt;
    if (fpsTime >= 0.5) { fps = frames / fpsTime; frames = 0; fpsTime = 0; }
    const s = app.rig.state, info = app.env.renderer.info.render;
    stats.textContent = `${app.quality.tier} · ${fps.toFixed(0)} fps · ${info.calls} draw · ${(info.triangles / 1000).toFixed(1)}k tri · ` +
      `yaw ${s.yawDeg.toFixed(0)}° · nghiêng ${s.pitchDeg.toFixed(0)}° · xa ${s.distance.toFixed(0)}`;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Cho phép kiểm tra/gỡ lỗi từ console và công cụ tự động.
globalThis.__terrainV2 = { ...app, setView: (v, instant) => app.rig.setView(v, instant) };
