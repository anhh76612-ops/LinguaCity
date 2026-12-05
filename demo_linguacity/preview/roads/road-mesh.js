import * as THREE from 'three';

const palette = { dirt: '#c4a47b', stone: '#77766c', asphalt: '#50575d' };
const normal = (from, to) => {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  return [-(to[1] - from[1]) / length, (to[0] - from[0]) / length];
};

function sampledPoints(points, gap = .5) {
  const samples = [points[0]];
  for (let index = 1; index < points.length; index++) {
    const start = points[index - 1], end = points[index];
    const count = Math.max(1, Math.ceil(Math.hypot(end[0] - start[0], end[1] - start[1]) / gap));
    for (let step = 1; step <= count; step++) samples.push([
      start[0] + (end[0] - start[0]) * step / count,
      start[1] + (end[1] - start[1]) * step / count,
    ]);
  }
  return samples;
}

function edgeBands(edge, surfaceY) {
  const points = sampledPoints(edge.smoothPoints);
  return points.map((point, index) => {
    const neighbor = points[Math.min(points.length - 1, index + 1)] ?? points[index - 1];
    const previous = points[Math.max(0, index - 1)];
    const [nx, nz] = normal(previous, neighbor);
    const half = edge.width / 2;
    const left = [point[0] + nx * half, point[1] + nz * half];
    const right = [point[0] - nx * half, point[1] - nz * half];
    return { left, right, y: surfaceY(point[0], point[1]), leftY: surfaceY(...left), rightY: surfaceY(...right) };
  });
}

function meshFrom(positions, indices, color, name) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const result = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: .86 }));
  result.name = name;
  result.receiveShadow = true;
  return result;
}

export function buildRibbonMesh(edge, surfaceY) {
  const bands = edgeBands(edge, surfaceY), positions = [], indices = [];
  for (const band of bands) positions.push(...band.left, band.leftY + .035, ...band.right, band.rightY + .035);
  for (let index = 1; index < bands.length; index++) {
    const previous = (index - 1) * 2, current = index * 2;
    indices.push(previous, current, previous + 1, previous + 1, current, current + 1);
  }
  return meshFrom(positions, indices, palette[edge.surface] ?? palette.dirt, `road-ribbon:${edge.id}`);
}

export function buildSkirtMesh(edge, surfaceY) {
  const bands = edgeBands(edge, surfaceY), positions = [], indices = [];
  for (const side of ['left', 'right']) {
    const base = positions.length / 3;
    for (const band of bands) {
      const [x, z] = band[side], top = band[`${side}Y`] + .025;
      positions.push(x, top, z, x, surfaceY(x, z) - .5, z);
    }
    for (let index = 1; index < bands.length; index++) {
      const previous = base + (index - 1) * 2, current = base + index * 2;
      indices.push(previous, previous + 1, current, previous + 1, current + 1, current);
    }
  }
  return meshFrom(positions, indices, '#8f7657', `road-skirt:${edge.id}`);
}

function directionAt(node, edge) {
  const points = edge.smoothPoints;
  const fromStart = edge.nodeIds[0] === node.id;
  const outer = fromStart ? points[1] : points.at(-2);
  const inner = fromStart ? points[0] : points.at(-1);
  const length = Math.hypot(outer[0] - inner[0], outer[1] - inner[1]) || 1;
  return [(outer[0] - inner[0]) / length, (outer[1] - inner[1]) / length];
}

export function buildHubMesh(node, edges, surfaceY) {
  if (node.edgeIds.size < 3) return null;
  const outline = [];
  for (const id of node.edgeIds) {
    const edge = edges.get(id);
    if (!edge) continue;
    const [dx, dz] = directionAt(node, edge), half = edge.width / 2;
    for (const side of [-1, 1]) outline.push({
      x: node.x - dz * half * side, z: node.z + dx * half * side,
      angle: Math.atan2(node.z + dx * half * side - node.z, node.x - dz * half * side - node.x),
      surface: edge.surface,
    });
  }
  outline.sort((a, b) => a.angle - b.angle);
  if (outline.length < 3) return null;
  const positions = [node.x, surfaceY(node.x, node.z) + .04, node.z], indices = [];
  for (const point of outline) positions.push(point.x, surfaceY(point.x, point.z) + .04, point.z);
  for (let index = 0; index < outline.length; index++) indices.push(0, index + 1, (index + 1) % outline.length + 1);
  return meshFrom(positions, indices, palette[outline[0].surface] ?? palette.dirt, `road-hub:${node.id}`);
}

export function buildBridgeMesh(edge, surfaceY) {
  const deck = buildRibbonMesh(edge, surfaceY);
  deck.name = `road-bridge:${edge.id}`;
  return deck;
}

export function rebuildRoadMesh(graph, surfaceY) {
  const group = new THREE.Group();
  group.name = 'roads';
  for (const edge of graph.edges.values()) {
    group.add(edge.bridgeId ? buildBridgeMesh(edge, surfaceY) : buildRibbonMesh(edge, surfaceY));
    group.add(buildSkirtMesh(edge, surfaceY));
  }
  for (const node of graph.nodes.values()) {
    const hub = buildHubMesh(node, graph.edges, surfaceY);
    if (hub) group.add(hub);
  }
  return group;
}
