// Nước TẠM cho giai đoạn A: dải mặt nước dọc suối (gồm cả thác) và mặt biển rộng.
// T12 sẽ thay bằng nước màu theo độ sâu, bãi cát, bọt và vệt chảy (C6).
import * as THREE from 'three';
import { PALETTE, WATER } from '../style/tokens.js';
import { hexToLinear } from '../style/color.js';
import { riverX, riverWidth, waterHeight, source, seaLevel, inland } from '../data/layout.js';

const linear = hex => new THREE.Color().setRGB(...hexToLinear(hex), THREE.LinearSRGBColorSpace);

/** Dải tứ giác dọc tim suối, rộng hơn lòng suối một chút để mép nước chìm vào bờ. */
function riverGeometry() {
  const pos = [], idx = [];
  const zs = [];
  // Dừng dải suối ngay sau bờ biển; phần ngoài do mặt biển đảm nhận.
  for (let z = source; z <= 25.5 && inland(riverX(z), z) > -1.5; z += 0.25) zs.push(z);
  for (const z of zs) {
    const x = riverX(z), w = riverWidth(z) + 0.35, y = waterHeight(z);
    pos.push(x - w, y, z, x + w, y, z);
  }
  for (let r = 1; r < zs.length; r++) {
    const a = (r - 1) * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function createWater() {
  const group = new THREE.Group();
  group.name = 'water';
  const river = new THREE.Mesh(riverGeometry(), new THREE.MeshStandardMaterial({
    color: linear(PALETTE.water), roughness: 0.75, transparent: true, opacity: WATER.opacity, depthWrite: false,
  }));
  river.name = 'river';
  river.renderOrder = 2;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({
    color: linear(PALETTE.sea), roughness: 0.75, transparent: true, opacity: WATER.opacity, depthWrite: false,
  }));
  sea.name = 'sea';
  sea.position.y = seaLevel - 0.012;
  sea.receiveShadow = true;
  sea.renderOrder = 1;
  group.add(sea, river);
  return { group, river, sea };
}
