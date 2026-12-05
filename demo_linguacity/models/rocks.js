import * as THREE from 'three';
import { mat, seeded } from '../../city-web/src/core/shapes';
import { meshGeometry } from '../mesh-geometry';

const rockShape = new THREE.IcosahedronGeometry(1, 0);
const stones = ['#b5a88b', '#9e9d86', '#c8b99e', '#858f80'].map(color => mat(color));
const ledgeMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .97 });

export function makeRock(size, random) {
  const mesh = new THREE.Mesh(rockShape.clone(), stones[Math.floor(random() * stones.length)]);
  mesh.scale.set(size * (1 + random() * .45), size * (.46 + random() * .34), size * (.74 + random() * .28));
  mesh.rotation.y = random() * Math.PI * 2;
  return mesh;
}

export function makeRockLedge(width, depth, height, seed) {
  const random = seeded(seed);
  const rim = Array.from({ length: 7 }, (_, index) => {
    const azimuth = index / 7 * Math.PI * 2 + (random() - .5) * .24;
    return [Math.cos(azimuth) * (.79 + random() * .31), Math.sin(azimuth) * (.79 + random() * .31)];
  });
  const layers = [
    [-.60, 1.04, '#88856d'], [.19, 1.03, '#a19b82'],
    [.32, .94, '#9c937b'], [.70, .85, '#b1a389'], [1, .61, '#c2b296'],
  ];
  const positions = [], colors = [], indices = [];
  for (const [level, spread, color] of layers) {
    const tint = new THREE.Color(color);
    for (const [u, v] of rim) {
      positions.push(u * width * spread + level * .20,
        (level + (u - v) * .09) * height,
        v * depth * spread + level * .13);
      const multiplier = .88 + random() * .19;
      colors.push(tint.r * multiplier, tint.g * multiplier, tint.b * multiplier);
    }
  }
  const cap = (layers.length - 1) * rim.length;
  for (let row = 1; row < layers.length; row++) for (let index = 0; index < rim.length; index++) {
    const next = (index + 1) % rim.length;
    const low = (row - 1) * rim.length, high = row * rim.length;
    indices.push(low + index, high + index, low + next, low + next, high + index, high + next);
  }
  for (let index = 1; index < rim.length - 1; index++) indices.push(cap, cap + index + 1, cap + index);
  const mesh = new THREE.Mesh(meshGeometry(positions, colors, indices), ledgeMaterial);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}


// ── Giai đoạn 2: Đồi Đá Đỉnh Cỏ Procedural (Grassy Mesa / Cliff Mound) ──
export function makeGrassyHill(width, depth, height, seed, hasGrassCap = true) {
  const group = new THREE.Group();
  const random = seeded(seed);
  const sides = 16; // 16 điểm viền đa giác

  // 1. Tạo viền đa giác có rãnh dọc tự nhiên (Natural Fluting theo azimuth, không tự giao cắt)
  const phase1 = random() * Math.PI * 2;
  const phase2 = random() * Math.PI * 2;
  const rim = Array.from({ length: sides }, (_, i) => {
    const azimuth = (i / sides) * Math.PI * 2 + (random() - 0.5) * 0.12;
    const flute = 1 + 0.11 * Math.cos(azimuth * 5 + phase1) + 0.06 * Math.sin(azimuth * 3 + phase2);
    const radius = (0.86 + random() * 0.16) * flute;
    return { u: Math.cos(azimuth) * radius, v: Math.sin(azimuth) * radius, azimuth };
  });

  // 2. 7 tầng thân vách đá: cắm sâu đáy -0.60, chuyển sắc AO tối (#88856d) -> đỉnh sáng ấm (#c2b296)
  const layers = [
    [-0.60, 1.18, '#6e6b57'], // đáy cắm sâu xuống mặt đất
    [0.00,  1.10, '#88856d'], // chân núi tiếp xúc cỏ (AO giả lập)
    [0.20,  1.03, '#948e76'],
    [0.42,  0.96, '#a19b82'],
    [0.64,  0.89, '#a89f85'],
    [0.84,  0.81, '#b5a88d'],
    [1.00,  0.74, '#c2b296'], // mép đỉnh vách đá
  ];

  const pos = [], col = [], idx = [];
  for (const [level, spread, hex] of layers) {
    const tint = new THREE.Color(hex);
    for (const { u, v, azimuth } of rim) {
      // Rãnh dọc nổi rõ nhất ở thân giữa vách đá
      const midWeight = Math.sin(THREE.MathUtils.clamp(level, 0, 1) * Math.PI);
      const ridgeOffset = 1 + 0.05 * Math.cos(azimuth * 6 + phase1) * midWeight;
      pos.push(
        u * width * spread * ridgeOffset + level * 0.12,
        level * height + (u - v) * 0.03 * height,
        v * depth * spread * ridgeOffset + level * 0.08
      );
      const shade = 0.92 + random() * 0.14;
      col.push(tint.r * shade, tint.g * shade, tint.b * shade);
    }
  }

  const capStart = (layers.length - 1) * sides;
  for (let row = 1; row < layers.length; row++) {
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      const low = (row - 1) * sides, high = row * sides;
      idx.push(low + i, high + i, low + next, low + next, high + i, high + next);
    }
  }
  for (let i = 1; i < sides - 1; i++) idx.push(capStart, capStart + i + 1, capStart + i);

  const rockIndexed = meshGeometry(pos, col, idx);
  const rockGeo = rockIndexed.toNonIndexed();
  rockIndexed.dispose();
  rockGeo.computeVertexNormals();

  const rockMesh = new THREE.Mesh(rockGeo, ledgeMaterial);
  rockMesh.castShadow = true;
  rockMesh.receiveShadow = true;
  group.add(rockMesh);

  // 3. Mũ Cỏ Xanh trên đỉnh (Grass Cap Overhang 1.06x, bo vát mép, tự đổ bóng xuống thân đá)
  if (hasGrassCap) {
    const capThickness = Math.max(0.22, height * 0.11);
    const capLayers = [
      [0.95, 0.775, '#4b7320'], // mép cỏ rủ nhẹ xuống dưới viền đá (đậm màu)
      [1.00, 0.805, '#628d29'], // vành cỏ nhô ra ngoài ~1.08x so với đỉnh đá (0.74)
      [1.00 + capThickness / height, 0.73, '#7aa134'], // mặt đỉnh cỏ bo vát đón nắng
    ];

    const cPos = [], cCol = [], cIdx = [];
    for (const [level, spread, hex] of capLayers) {
      const tint = new THREE.Color(hex);
      for (const { u, v } of rim) {
        const dropWave = level < 0.99 ? (random() - 0.5) * 0.05 * height : 0;
        cPos.push(
          u * width * spread + 0.12,
          level * height + (u - v) * 0.025 * height + dropWave,
          v * depth * spread + 0.08
        );
        const shade = 0.94 + random() * 0.11;
        cCol.push(tint.r * shade, tint.g * shade, tint.b * shade);
      }
    }

    const topRing = (capLayers.length - 1) * sides;
    // Tâm mặt cỏ đỉnh hơi vồng nhẹ tự nhiên
    const centerIdx = cPos.length / 3;
    cPos.push(0.12, height + capThickness * 1.18, 0.08);
    const centerTint = new THREE.Color('#86ab3b');
    cCol.push(centerTint.r, centerTint.g, centerTint.b);

    for (let row = 1; row < capLayers.length; row++) {
      for (let i = 0; i < sides; i++) {
        const next = (i + 1) % sides;
        const low = (row - 1) * sides, high = row * sides;
        cIdx.push(low + i, high + i, low + next, low + next, high + i, high + next);
      }
    }
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      cIdx.push(centerIdx, topRing + next, topRing + i);
    }

    const capIndexed = meshGeometry(cPos, cCol, cIdx);
    const capGeo = capIndexed.toNonIndexed();
    capIndexed.dispose();
    capGeo.computeVertexNormals();

    const capMesh = new THREE.Mesh(
      capGeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.93 })
    );
    capMesh.castShadow = true;
    capMesh.receiveShadow = true;
    group.add(capMesh);
  }

  group.userData.topY = height + (hasGrassCap ? Math.max(0.22, height * 0.11) : 0);
  return group;
}
