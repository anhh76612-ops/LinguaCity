// Nước: mặt nước (tam giác của chính lưới địa hình, ở mực nước), dải bọt theo đúng đường bờ của mesh đất,
// tấm thác trắng (tam giác mực nước dốc) và khối bọt nhấp nhô ở chân thác.
// Dữ liệu tính sẵn trong buildTerrainData (mesh/terrain-mesh.js).
import * as THREE from 'three';
import { seededRandom, subSeed } from '../data/random.js';
import { PALETTE, SHADING, WATER } from '../style/tokens.js';

/** Dải bọt: mỗi đoạn bờ thành một quad nằm ngang trên mặt nước, lệch nhẹ ra phía nước, nối chồng ở hai đầu. */
export function buildFoamRibbon(segs) {
  const pos = [];
  const w = WATER.foamWidth, inWater = w * 0.7, onLand = w - inWater;
  for (const s of segs) {
    let dx = s.x1 - s.x0, dz = s.z1 - s.z0;
    const len = Math.hypot(dx, dz) || 1; dx /= len; dz /= len;
    const ext = w * 0.3;
    const ax = s.x0 - dx * ext, az = s.z0 - dz * ext, bx = s.x1 + dx * ext, bz = s.z1 + dz * ext;
    const y = s.y + WATER.foamOffset;
    const q = [
      [ax - s.nx * onLand, y, az - s.nz * onLand], [bx - s.nx * onLand, y, bz - s.nz * onLand],
      [ax + s.nx * inWater, y, az + s.nz * inWater], [bx + s.nx * inWater, y, bz + s.nz * inWater],
    ];
    pos.push(...q[0], ...q[2], ...q[1], ...q[1], ...q[2], ...q[3]);
  }
  return new Float32Array(pos);
}

/** Khối bọt trắng ở chân thác, nhấp nhô nhẹ theo thời gian. */
function makeFallsFoam(gen) {
  const rnd = seededRandom(subSeed(gen.seed, 'falls-foam'));
  const group = new THREE.Group();
  group.name = 'falls-foam';
  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const material = new THREE.MeshStandardMaterial({ color: PALETTE.foam, roughness: 0.7, metalness: 0, flatShading: true });
  const blobs = [];
  for (const f of gen.waterfalls) {
    let dx = f.to[0] - f.from[0], dz = f.to[1] - f.from[1];
    const len = Math.hypot(dx, dz) || 1; dx /= len; dz /= len;
    for (let b = 0; b < WATER.fallFoamCount; b++) {
      const across = (rnd() * 2 - 1) * f.halfWidth * 0.85, along = 0.3 + rnd() * 2.2;
      const mesh = new THREE.Mesh(geometry, material);
      const s = 0.35 + rnd() * 0.5;
      mesh.position.set(f.to[0] + dx * along - dz * across, f.bottom + s * 0.2, f.to[1] + dz * along + dx * across);
      mesh.scale.set(s, s * 0.6, s);
      mesh.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
      group.add(mesh);
      blobs.push({ mesh, s, phase: rnd() * Math.PI * 2, speed: 1.5 + rnd() * 1.5 });
    }
  }
  group.userData.update = (dt, time) => {
    for (const b of blobs) {
      const k = 1 + 0.14 * Math.sin(time * b.speed + b.phase);
      b.mesh.scale.set(b.s * k, b.s * 0.6 * k, b.s * k);
    }
  };
  return group;
}

/**
 * @param {object} gen
 * @param {{water:{positions,colors}, foam:object[]}} data  từ buildTerrainData
 */
export function makeWaterMesh(gen, data) {
  const group = new THREE.Group();
  group.name = 'water';

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(data.water.positions, 3));
  g.setAttribute('color', new THREE.BufferAttribute(data.water.colors, 4));
  g.computeVertexNormals();
  const water = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
    vertexColors: true, transparent: true, roughness: SHADING.roughnessWater, metalness: SHADING.metalness, depthWrite: false,
    flatShading: true,
  }));
  water.name = 'water-surface';
  water.receiveShadow = true;
  water.renderOrder = 1;
  group.add(water);

  const foamGeo = new THREE.BufferGeometry();
  foamGeo.setAttribute('position', new THREE.BufferAttribute(buildFoamRibbon(data.foam), 3));
  foamGeo.computeVertexNormals();
  const foam = new THREE.Mesh(foamGeo, new THREE.MeshStandardMaterial({
    color: PALETTE.foam, roughness: 0.8, metalness: 0, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  }));
  foam.name = 'shore-foam';
  foam.receiveShadow = true;
  foam.renderOrder = 2;
  group.add(foam);

  const fallsFoam = makeFallsFoam(gen);
  group.add(fallsFoam);
  group.userData.update = fallsFoam.userData.update;
  group.userData.counts = { waterTris: data.water.tris, falls: data.water.steep, foam: data.foam.length };
  return group;
}
