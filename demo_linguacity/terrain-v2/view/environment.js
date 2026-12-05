// Môi trường: renderer, nắng vàng xiên thấp, ánh sáng trời, vòm trời gradient, sương theo khoảng cách camera.
// Mọi thông số lấy từ tokens.js.
import * as THREE from 'three';
import { FOG, LIGHT, QUALITY, SKY } from '../style/tokens.js';

const DEG = Math.PI / 180;

/** Hướng (đơn vị) từ mặt đất về phía mặt trời. */
export function sunDirection() {
  const el = LIGHT.sunElevationDeg * DEG, az = LIGHT.sunAzimuthDeg * DEG;
  return new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
}

/** Khoảng sương theo khoảng cách và độ nghiêng camera. */
export function fogRange(distance, pitchDeg) {
  // Nhìn gần nằm ngang thì kéo sương lại gần để chân trời mờ dần; nhìn từ trên xuống thì gần như không sương.
  const horizontal = 1 - Math.sin(pitchDeg * DEG);
  const f = 1 - FOG.horizonBoost * horizontal;
  return { near: distance * FOG.nearFactor * f, far: Math.max(FOG.minFar, distance * FOG.farFactor * f) };
}

function makeRenderer(container, quality, preserveDrawingBuffer = false) {
  const renderer = new THREE.WebGLRenderer({ antialias: quality.antialias, powerPreference: 'high-performance', preserveDrawingBuffer });
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, quality.maxPixelRatio));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LIGHT.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  return renderer;
}

/** Vòm trời: gradient chân trời → đỉnh trời + quầng nắng quanh hướng mặt trời (shader nhỏ, không texture). */
function makeSkyDome() {
  const geometry = new THREE.SphereGeometry(SKY.radius, 32, 16);
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      horizon: { value: new THREE.Color(SKY.horizon) },
      middle: { value: new THREE.Color(SKY.middle) },
      zenith: { value: new THREE.Color(SKY.zenith) },
      glow: { value: new THREE.Color(SKY.sunGlow) },
      sunDir: { value: sunDirection() },
      middleAt: { value: SKY.middleAt },
      glowStrength: { value: SKY.glowStrength },
      glowPower: { value: SKY.glowPower },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 horizon, middle, zenith, glow, sunDir;
      uniform float middleAt, glowStrength, glowPower;
      varying vec3 vDir;
      void main() {
        float h = max(vDir.y, 0.0);
        vec3 c = h < middleAt ? mix(horizon, middle, h / middleAt) : mix(middle, zenith, (h - middleAt) / (1.0 - middleAt));
        float s = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        float g = glowStrength * (pow(s, glowPower) * 0.7 + pow(s, glowPower * 12.0) * 0.6) * (1.0 - h * 0.5);
        c = mix(c, glow, clamp(g, 0.0, 1.0));
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(geometry, material);
  dome.name = 'sky-dome';
  dome.renderOrder = -1;
  dome.frustumCulled = false;
  return dome;
}

/**
 * @param {HTMLElement} container
 * @param {{tier:string, shadowMapSize:number, maxPixelRatio:number, antialias:boolean}} quality
 * @param {{preserveDrawingBuffer?:boolean}} options  bật khi cần đọc pixel (style-check)
 */
export function createEnvironment(container, quality, options = {}) {
  const renderer = makeRenderer(container, quality, options.preserveDrawingBuffer);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKY.horizon);
  scene.fog = new THREE.Fog(FOG.color, 100, 300);

  const sky = makeSkyDome();
  scene.add(sky);

  const hemi = new THREE.HemisphereLight(LIGHT.hemiSky, LIGHT.hemiGround, LIGHT.hemiIntensity);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(LIGHT.sunColor, LIGHT.sunIntensity);
  sun.castShadow = true;
  sun.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
  sun.shadow.normalBias = LIGHT.shadowNormalBias;
  sun.shadow.radius = LIGHT.shadowRadius;
  scene.add(sun, sun.target);

  const sunDir = sunDirection();
  let shadowRange = 0;

  return {
    renderer,
    scene,
    sun,
    hemi,
    sky,
    /** Gọi mỗi khung hình: sương theo khoảng cách, bóng đổ và vòm trời đi theo camera. */
    update(camera, orbitState) {
      const { near, far } = fogRange(orbitState.distance, orbitState.pitchDeg);
      scene.fog.near = near;
      scene.fog.far = far;
      sky.position.copy(camera.position);

      const range = THREE.MathUtils.clamp(orbitState.distance * QUALITY.shadowRangeFactor, QUALITY.shadowRangeMin, QUALITY.shadowRangeMax);
      const target = sun.target.position.fromArray(orbitState.target);
      sun.position.copy(target).addScaledVector(sunDir, range * 2);
      if (Math.abs(range - shadowRange) > 0.5) {
        const cam = sun.shadow.camera;
        cam.left = -range; cam.right = range; cam.top = range; cam.bottom = -range;
        cam.near = 0.5; cam.far = range * 4;
        cam.updateProjectionMatrix();
        shadowRange = range;
      }
    },
    resize(width, height) {
      renderer.setSize(width, height, false);
    },
  };
}
