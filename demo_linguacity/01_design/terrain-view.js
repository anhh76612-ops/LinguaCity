import * as THREE from 'three';

const DEFAULT_AZIMUTH = Math.PI / 4; // 45 độ (khớp hướng (36, 34.68, 36) của bản gốc)
const DEFAULT_ELEVATION = Math.atan2(34.68, Math.hypot(36, 36)); // ~34.2 độ
const CAMERA_DISTANCE = 62;
const TARGET_BOUNDS = { minX: -36, maxX: 32, minZ: -38, maxZ: 28 };

const terrainViews = {
  overview: { x: -4.5, y: 0.32, z: -3.5, span: 40.0, azimuth: DEFAULT_AZIMUTH },
  bank: { x: -10.5, y: 0.32, z: 0.55, span: 13.5, azimuth: DEFAULT_AZIMUTH },
  rapid: { x: -14.35, y: 0.32, z: -7.2, span: 11.5, azimuth: DEFAULT_AZIMUTH },
  waterfall: { x: -0.7, y: 3.45, z: -36.0, span: 16.0, azimuth: DEFAULT_AZIMUTH },
  hill: { x: 10.2, y: 3.1, z: -12.45, span: 14.5, azimuth: DEFAULT_AZIMUTH },
  slope: { x: -16.0, y: 1.2, z: 4.5, span: 20.0, azimuth: DEFAULT_AZIMUTH },
  coast: { x: -5.7, y: -0.5, z: 17.3, span: 15.5, azimuth: DEFAULT_AZIMUTH },
};

export function mountTerrainView({ createTerrain, views = {}, initialView = 'overview' }) {
  const status = document.querySelector('#status');
  try {
    start(createTerrain, { ...terrainViews, ...views }, initialView, status);
  } catch (error) {
    console.error(error);
    status.textContent = 'Không mở được địa hình 3D. Hãy thử Chrome hoặc Edge có WebGL.';
  }
}

function start(createTerrain, presets, initialView, status) {
  const canvas = document.querySelector('#terrain');
  const buttons = [...document.querySelectorAll('[data-camera]')].filter(b => presets[b.dataset.camera]);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#b5b88a');
  // Sương mù ấm siêu nhẹ giữ độ trong trẻo, tách chiều sâu hậu cảnh
  scene.fog = new THREE.FogExp2('#e8e2c5', 0.0011);

  // Ánh sáng định hướng chiếu xiên ngang tạo dải sáng - tối rõ nét trên các rãnh xẻ dọc vách núi
  const sky = new THREE.HemisphereLight('#dfeef5', '#5a6642', 0.70);
  const sun = new THREE.DirectionalLight('#fff1d6', 2.25);
  sun.position.set(-34, 18, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -34, right: 32, top: 32, bottom: -30, near: 2, far: 95 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;

  const terrain = createTerrain();
  const { group, updateWater } = terrain;
  scene.add(sky, sun, group);

  const camera = new THREE.OrthographicCamera(-20, 20, 12, -12, 0.1, 260);
  const target = new THREE.Vector3();
  const forwardXZ = new THREE.Vector3();
  const rightXZ = new THREE.Vector3();

  let state = { ...presets[initialView] };
  let azimuth = state.azimuth ?? DEFAULT_AZIMUTH;
  let elevation = DEFAULT_ELEVATION;
  let drag = null;
  let elapsed = 0;
  let last = 0;

  function placeCamera() {
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    if (!aspect) return;

    const halfHeight = state.span / 2;
    const halfWidth = halfHeight * aspect;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();

    state.x = THREE.MathUtils.clamp(state.x, TARGET_BOUNDS.minX, TARGET_BOUNDS.maxX);
    state.z = THREE.MathUtils.clamp(state.z, TARGET_BOUNDS.minZ, TARGET_BOUNDS.maxZ);
    target.set(state.x, state.y ?? 0.32, state.z);

    const horiz = Math.cos(elevation) * CAMERA_DISTANCE;
    const vert = Math.sin(elevation) * CAMERA_DISTANCE;
    camera.position.set(
      target.x + Math.sin(azimuth) * horiz,
      target.y + vert,
      target.z + Math.cos(azimuth) * horiz
    );
    camera.lookAt(target);
    camera.updateMatrixWorld();
  }

  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    placeCamera();
  }

  function syncPreset(value) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.camera === value));
    }
  }
  syncPreset(initialView);

  function zoom(multiplier) {
    state.span = THREE.MathUtils.clamp(state.span * multiplier, 7.0, 52.0);
    syncPreset(null);
    placeCamera();
  }

  function rotateBy(deltaRad) {
    azimuth += deltaRad;
    syncPreset(null);
    placeCamera();
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      state = { ...presets[button.dataset.camera] };
      azimuth = state.azimuth ?? DEFAULT_AZIMUTH;
      syncPreset(button.dataset.camera);
      placeCamera();
    });
  }

  document.querySelector('#zoom-in').addEventListener('click', () => zoom(0.84));
  document.querySelector('#zoom-out').addEventListener('click', () => zoom(1.19));
  document.querySelector('#rotate-left').addEventListener('click', () => rotateBy(-Math.PI / 8));
  document.querySelector('#rotate-right').addEventListener('click', () => rotateBy(Math.PI / 8));

  window.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === 'q') rotateBy(-Math.PI / 12);
    else if (key === 'e') rotateBy(Math.PI / 12);
  });

  canvas.addEventListener('contextmenu', event => event.preventDefault());

  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    zoom(event.deltaY < 0 ? 0.91 : 1.10);
  }, { passive: false });

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    const isRotate = event.button === 2 || (event.button === 0 && event.shiftKey);
    if (event.button !== 0 && event.button !== 2) return;
    drag = {
      id: event.pointerId,
      mode: isRotate ? 'rotate' : 'pan',
      x: event.clientX,
      y: event.clientY,
    };
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;

    if (drag.mode === 'rotate') {
      azimuth -= dx * 0.0075;
      syncPreset(null);
      placeCamera();
      return;
    }

    // Pan tự động xoay theo góc camera hiện tại
    const worldPerPixel = state.span / Math.max(1, canvas.clientHeight);
    forwardXZ.set(-Math.sin(azimuth), 0, -Math.cos(azimuth));
    rightXZ.set(Math.cos(azimuth), 0, -Math.sin(azimuth));

    const moveRight = -dx * worldPerPixel;
    const moveForward = (dy * worldPerPixel) / Math.max(0.25, Math.sin(elevation));

    state.x += rightXZ.x * moveRight + forwardXZ.x * moveForward;
    state.z += rightXZ.z * moveRight + forwardXZ.z * moveForward;
    syncPreset(null);
    placeCamera();
  });

  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(eventName, event => {
      if (drag?.id === event.pointerId) drag = null;
    });
  }

  function animate(now) {
    if (!reducedMotion.matches) {
      elapsed += Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    }
    last = now;
    updateWater(elapsed);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  new ResizeObserver(resize).observe(canvas);
  resize();
  status.textContent = 'Chuột trái kéo để dịch góc nhìn · Chuột phải kéo (hoặc Shift + kéo / phím Q, E / nút ⟲ ⟳) để xoay 360° · Cuộn để thu phóng.';
  document.documentElement.dataset.ready = 'true';
  requestAnimationFrame(animate);
}
