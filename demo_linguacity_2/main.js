// demo_linguacity_2 — trang chính. Ghép heightfield, mesh địa hình, nước, camera, ánh sáng và công cụ.
// Tham số URL: ?debug=1 (fps, draw call), ?bg=pink (thử thủng), ?capture=<preset> (tờ ảnh 26 góc),
// ?at=<preset> (góc mở đầu), ?view=slope (tô vùng cỏ / chuyển / vách).
import * as THREE from 'three';
import { MAP, PALETTE, LIGHT } from './style/tokens.js';
import { Heightfield } from './data/heightfield.js';
import { layoutHeight } from './data/layout.js';
import { createTerrainMesh } from './mesh/terrain-chunk.js';
import { createWater } from './mesh/water.js';
import { createOrbitCamera } from './view/camera.js';
import { orbitOffset } from './view/orbit.js';
import { PRESETS } from './view/presets.js';
import { captureSheet } from './tools/capture.js';
import { exportGlb, downloadGlb } from './tools/export-glb.js';
import { createRegistry } from './tools/tune-registry.js';
import { loadSaved, mountTunePanel } from './tools/tune-panel.js';
import { registerGroups } from './style/tune-groups.js';
import { mountBrushTool } from './edit/brush-tool.js';

const params = new URLSearchParams(location.search);
const pinkMode = params.get('bg') === 'pink';
const status = document.querySelector('#status');

function start() {
  const canvas = document.querySelector('#view');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LIGHT.exposure;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(pinkMode ? PALETTE.pinkTest : PALETTE.background);
  if (!pinkMode) scene.fog = new THREE.Fog(LIGHT.fogColor, LIGHT.fogNear, LIGHT.fogFar);

  // ── Ánh sáng (C8 bản đầu) ──
  const hemi = new THREE.HemisphereLight(LIGHT.hemiSky, LIGHT.hemiGround, LIGHT.hemiIntensity);
  const sun = new THREE.DirectionalLight(LIGHT.sunColor, LIGHT.sunIntensity);
  sun.position.set(...orbitOffset(LIGHT.sunAzimuth, LIGHT.sunElevation, 100));
  sun.castShadow = true;
  sun.shadow.mapSize.set(LIGHT.shadowMapSize, LIGHT.shadowMapSize);
  Object.assign(sun.shadow.camera, { left: -72, right: 72, top: 72, bottom: -72, near: 1, far: 260 });
  sun.shadow.normalBias = 0.05;
  scene.add(hemi, sun, sun.target);

  // ── Thông số: nạp giá trị đã chỉnh (nếu có) TRƯỚC khi dựng địa hình ──
  const registry = createRegistry();
  registerGroups(registry);
  loadSaved(registry);

  // ── Địa hình từ heightfield ──
  const hf = new Heightfield(MAP).fill(layoutHeight);
  const terrain = createTerrainMesh(hf, { view: params.get('view') === 'slope' ? 'slope' : 'normal' });
  const water = createWater();
  water.group.visible = !pinkMode;
  scene.add(terrain.group, water.group);

  // ── Camera ──
  const view = createOrbitCamera(canvas);
  const render = () => renderer.render(scene, view.camera);
  const resize = () => { renderer.setSize(canvas.clientWidth, canvas.clientHeight, false); view.apply(); };
  addEventListener('resize', resize);

  const buttons = [...document.querySelectorAll('[data-preset]')];
  function usePreset(name) {
    view.set({ ...PRESETS[name] });
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.preset === name));
  }
  for (const b of buttons) b.addEventListener('click', () => usePreset(b.dataset.preset));
  document.querySelector('#rotate-left').addEventListener('click', () => view.rotate(15));
  document.querySelector('#rotate-right').addEventListener('click', () => view.rotate(-15));
  document.querySelector('#zoom-in').addEventListener('click', () => view.zoom(1 / 1.25));
  document.querySelector('#zoom-out').addEventListener('click', () => view.zoom(1.25));

  const exportRoots = () => [terrain.group, water.group];
  const viewSelect = document.querySelector('#view-mode');
  viewSelect.value = terrain.view;
  viewSelect.addEventListener('change', () => terrain.setView(viewSelect.value));

  const exportButton = document.querySelector('#export-glb');
  exportButton.addEventListener('click', async () => {
    exportButton.disabled = true;
    status.textContent = 'Đang xuất .glb…';
    try {
      const bytes = await downloadGlb(exportRoots());
      status.textContent = `Đã xuất linguacity-demo2.glb (${(bytes / 1048576).toFixed(1)} MB).`;
    } catch (error) {
      console.error(error);
      status.textContent = 'Xuất .glb không thành công.';
    } finally { exportButton.disabled = false; }
  });

  // ── Bảng chỉnh thông số ──
  const tune = mountTunePanel(registry, { open: params.has('tune'), onMesh: () => terrain.rebuildAll() });
  const tuneButton = document.querySelector('#toggle-tune');
  tuneButton.setAttribute('aria-pressed', String(!tune.panel.hidden));
  tuneButton.addEventListener('click', () => tuneButton.setAttribute('aria-pressed', String(tune.toggle())));

  // ── Cọ chỉnh đất ──
  const brushTool = mountBrushTool({ hf, terrain, view, canvas, scene });

  resize();
  usePreset(PRESETS[params.get('at')] ? params.get('at') : 'overview');

  // ── Theo dõi hiệu năng (?debug=1) ──
  const debug = params.has('debug') ? document.querySelector('#debug') : null;
  if (debug) debug.hidden = false;
  let frames = 0, last = performance.now();
  renderer.setAnimationLoop(() => {
    brushTool.frame();
    render();
    if (!debug) return;
    frames++;
    const now = performance.now();
    if (now - last > 500) {
      const { calls, triangles } = renderer.info.render;
      debug.textContent = `${(frames * 1000 / (now - last)).toFixed(0)} fps · ${calls} draw call · ${(triangles / 1000).toFixed(0)}k tam giác · dựng chunk chậm nhất ${terrain.stats.maxChunkMs.toFixed(1)} ms · lần dựng gần nhất ${terrain.stats.lastCount} chunk / ${terrain.stats.lastMs.toFixed(1)} ms`;
      frames = 0; last = now;
    }
  });

  // ── Tờ ảnh 26 góc (?capture=<preset>) ──
  const capture = (name = 'overview') => captureSheet({ renderer, view, render, preset: PRESETS[name], countPink: pinkMode });
  if (params.has('capture')) {
    const shot = capture(params.get('capture') || 'overview');
    const img = document.querySelector('#sheet');
    img.src = shot.url;
    img.hidden = false;
    console.info('capture', JSON.stringify(shot.tiles));
  }

  status.textContent = `Đã dựng ${terrain.chunks.size} chunk trong ${terrain.buildMs.toFixed(0)} ms.`;
  // Cổng cho công cụ kiểm tra tự động.
  window.demo = { THREE, scene, renderer, view, hf, terrain, water, render, capture, registry, brushTool, exportGlb: () => exportGlb(exportRoots()) };
}

try {
  start();
} catch (error) {
  console.error(error);
  status.textContent = 'Không mở được bản đồ 3D. Hãy thử Chrome hoặc Edge có WebGL.';
}
