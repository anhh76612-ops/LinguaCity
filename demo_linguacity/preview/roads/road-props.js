import * as THREE from 'three';

function dashedCenterline(edge, surfaceY) {
  const positions = [];
  for (let index = 1; index < edge.smoothPoints.length; index++) {
    if (index % 2 === 0) continue;
    const from = edge.smoothPoints[index - 1], to = edge.smoothPoints[index];
    positions.push(from[0], surfaceY(...from) + .055, from[1], to[0], surfaceY(...to) + .055, to[1]);
  }
  const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: '#f9efd9' }));
}

export function buildRoadProps(graph, surfaceY) {
  const group = new THREE.Group();
  let index = 0;
  for (const edge of graph.edges.values()) {
    if (edge.surface !== 'asphalt' || edge.width < 2) continue;
    const marks = dashedCenterline(edge, surfaceY);
    marks.name = `road-props:${edge.surface}:${index++}`;
    group.add(marks);
  }
  return group;
}
