// Lớp xem tạm (T2–T3): mesh thô từ heightmap, tô màu theo lớp bề mặt để kiểm tra bố cục.
// KHÔNG phải phong cách cuối: T4 (ground mesh), T6 (vách) và T7 (nước) sẽ thay thế.
import * as THREE from 'three';
import { PALETTE, SHADING, SLOPE, WORLD } from '../style/tokens.js';

export function makeDebugTerrain(gen) {
  const hm = gen.heightmap, step = WORLD.heightStep, cells = WORLD.size / step;
  const geometry = new THREE.PlaneGeometry(WORLD.size, WORLD.size, cells, cells);
  geometry.rotateX(-Math.PI / 2);
  const pos = geometry.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = {
    grass: new THREE.Color(PALETTE.grassMid), sun: new THREE.Color(PALETTE.grassSun), lip: new THREE.Color(PALETTE.grassLip),
    rock: new THREE.Color(PALETTE.rockMid), sand: new THREE.Color(PALETTE.sand), water: new THREE.Color(PALETTE.waterShallow),
    deep: new THREE.Color(PALETTE.waterDeep), out: new THREE.Color(),
  };
  for (let k = 0; k < pos.count; k++) {
    const x = pos.getX(k), z = pos.getZ(k);
    const h = hm.sample(x, z);
    pos.setY(k, h);
    const slope = hm.slopeDeg(x, z), water = gen.waterAt(x, z);
    if (water) c.out.lerpColors(c.water, c.deep, Math.min(1, (water.level - h) / 2.5));
    else if (slope > SLOPE.cliffMin) c.out.copy(c.rock);
    else if (slope > SLOPE.lipMin) c.out.copy(c.lip);
    else c.out.lerpColors(c.grass, c.sun, Math.min(1, Math.max(0, (h - 1) / 6)));
    c.out.toArray(colors, k * 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: SHADING.roughnessGround, metalness: SHADING.metalness,
  }));
  mesh.name = 'debug-heightmap';
  mesh.receiveShadow = mesh.castShadow = true;
  return mesh;
}
