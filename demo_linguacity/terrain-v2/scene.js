// Lắp cảnh địa hình: dùng chung cho index.html (main.js) và compare.html (compare.js).
import { generateTerrain } from './data/generate.js';
import { makeEditGround } from './mesh/edit-ground.js';
import { makeProps } from './mesh/props.js';
import { makeTerrain } from './mesh/terrain-mesh.js';
import { makeWaterMesh } from './mesh/water-mesh.js';
import { makeFoliage } from './scatter/foliage.js';
import { WORLD } from './style/tokens.js';
import { createCameraRig } from './view/camera.js';
import { makeDebugTerrain } from './view/debug-heightmap.js';
import { createEnvironment } from './view/environment.js';
import { pickQuality } from './view/quality.js';

/** Các thành phần cảnh; mỗi builder nhận (gen, ctx) và trả về Object3D (hoặc null). ctx.parts: phần đã dựng. */
const BUILDERS = [
  ['terrain', (gen, ctx) => makeTerrain(gen, ctx)],
  ['water', (gen, ctx) => (ctx.parts.terrain ? makeWaterMesh(gen, ctx.parts.terrain.userData.data) : null)],
  ['props', gen => makeProps(gen)],
  ['foliage', (gen, ctx) => makeFoliage(gen, ctx)],
];

/** Chế độ chỉnh địa hình (?mode=edit): chỉ các phần suy ra từ heightmap; nước/cây/đạo cụ tắt (SPEC-terrain-editing). */
const EDIT_BUILDERS = [
  ['ground', gen => makeEditGround(gen)],
];

/**
 * @param {HTMLElement} container
 * @param {{seed?:number, view?:'full'|'debug', mode?:'view'|'edit', preserveDrawingBuffer?:boolean, only?:string[]}} options
 */
export function createTerrainScene(container, options = {}) {
  const quality = pickQuality();
  const env = createEnvironment(container, quality, { preserveDrawingBuffer: options.preserveDrawingBuffer });
  const half = WORLD.size / 2;
  const rig = createCameraRig(env.renderer.domElement, { bounds: { minX: -half, maxX: half, minZ: -half, maxZ: half } });

  const timings = {};
  let t0 = performance.now();
  const gen = generateTerrain(options.seed ?? 1);
  timings.generate = performance.now() - t0;
  rig.setHeightAt((x, z) => gen.heightmap.sample(x, z));

  const parts = {};
  const updaters = [];
  if (options.view === 'debug') {
    env.scene.add(makeDebugTerrain(gen));
  } else {
    for (const [name, build] of (options.mode === 'edit' ? EDIT_BUILDERS : BUILDERS)) {
      if (options.only && !options.only.includes(name)) continue;
      t0 = performance.now();
      const object = build(gen, { quality, env, parts });
      timings[name] = performance.now() - t0;
      if (!object) continue;
      parts[name] = object;
      env.scene.add(object);
      if (object.userData.update) updaters.push(object.userData.update);
    }
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = container;
    env.resize(w, h);
    rig.resize(w, h);
  }
  new ResizeObserver(resize).observe(container);
  resize();

  let time = 0;
  /** Một khung hình: camera → cập nhật thành phần động → môi trường → render. */
  function renderFrame(dt) {
    time += dt;
    rig.update(dt);
    for (const update of updaters) update(dt, time, rig);
    env.update(rig.camera, rig.state);
    env.renderer.render(env.scene, rig.camera);
  }

  return { env, rig, gen, parts, quality, timings, renderFrame, resize };
}
