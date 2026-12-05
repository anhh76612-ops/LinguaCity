const EPSILON = 1e-7;

export const cellKey = ({ x, z }) => `${x},${z}`;

const distance = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const samePoint = (a, b) => distance(a, b) < EPSILON;
const lerpPoint = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const unit = (a, b) => {
  const length = distance(a, b);
  return length > EPSILON ? [(b[0] - a[0]) / length, (b[1] - a[1]) / length] : [1, 0];
};

export function simplify(points, tolerance = .18) {
  if (points.length < 3) return [...points];
  const first = points[0], last = points.at(-1);
  const span = distance(first, last);
  let index = -1, largest = tolerance;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, z] = [points[i][0] - first[0], points[i][1] - first[1]];
    const projected = span > EPSILON ? Math.max(0, Math.min(1,
      (x * (last[0] - first[0]) + z * (last[1] - first[1])) / (span * span))) : 0;
    const deviation = distance(points[i], lerpPoint(first, last, projected));
    if (deviation > largest) [index, largest] = [i, deviation];
  }
  if (index < 0) return [first, last];
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplify(points.slice(index), tolerance)];
}

export function curveSamples(points) {
  return points.map(([x, z], index) => {
    const direction = unit(points[Math.max(0, index - 1)], points[Math.min(points.length - 1, index + 1)]);
    return { x, z, dx: direction[0], dz: direction[1] };
  });
}

// Quadratic Bezier corners are sampled only after the planning stroke is valid.
// This keeps smoothing purely vector-graph work rather than a cell collision rule.
export function smoothCenterline(points, radius = .65) {
  if (points.length < 3) return [...points];
  const result = [points[0]];
  for (let index = 1; index < points.length - 1; index++) {
    const previous = points[index - 1], corner = points[index], next = points[index + 1];
    const incoming = unit(previous, corner), outgoing = unit(corner, next);
    const sine = Math.abs(incoming[0] * outgoing[1] - incoming[1] * outgoing[0]);
    const trim = Math.min(radius, distance(previous, corner) * .35, distance(corner, next) * .35);
    if (sine < .02 || trim < .03) {
      result.push(corner);
      continue;
    }
    const start = [corner[0] - incoming[0] * trim, corner[1] - incoming[1] * trim];
    const end = [corner[0] + outgoing[0] * trim, corner[1] + outgoing[1] * trim];
    if (!samePoint(result.at(-1), start)) result.push(start);
    const steps = Math.max(3, Math.ceil(trim * Math.PI / .16));
    for (let step = 1; step < steps; step++) {
      const t = step / steps, inverse = 1 - t;
      result.push([
        inverse * inverse * start[0] + 2 * inverse * t * corner[0] + t * t * end[0],
        inverse * inverse * start[1] + 2 * inverse * t * corner[1] + t * t * end[1],
      ]);
    }
    result.push(end);
  }
  if (!samePoint(result.at(-1), points.at(-1))) result.push(points.at(-1));
  return result;
}

function footprintFor(points, width) {
  const cells = new Map();
  for (let segment = 1; segment < points.length; segment++) {
    const start = points[segment - 1], end = points[segment];
    const [dx, dz] = unit(start, end);
    const steps = Math.max(1, Math.ceil(distance(start, end) * 8));
    for (let step = 0; step <= steps; step++) {
      const center = lerpPoint(start, end, step / steps);
      const span = Math.max(1, Math.ceil(width * 4));
      for (let side = 0; side <= span; side++) {
        const offset = width * (side / span - .5);
        const cell = { x: Math.floor(center[0] - dz * offset), z: Math.floor(center[1] + dx * offset) };
        cells.set(cellKey(cell), cell);
      }
    }
  }
  return [...cells.values()];
}

function intersection(a, b, c, d) {
  const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]];
  const determinant = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(determinant) < EPSILON) return null;
  const delta = [c[0] - a[0], c[1] - a[1]];
  const t = (delta[0] * s[1] - delta[1] * s[0]) / determinant;
  const u = (delta[0] * r[1] - delta[1] * r[0]) / determinant;
  if (t < -EPSILON || t > 1 + EPSILON || u < -EPSILON || u > 1 + EPSILON) return null;
  return { point: lerpPoint(a, b, t), t: Math.max(0, Math.min(1, t)), u: Math.max(0, Math.min(1, u)) };
}

const nodeKey = ([x, z]) => `${x.toFixed(6)},${z.toFixed(6)}`;
const cloneStroke = stroke => ({ ...stroke, centerline: stroke.centerline.map(point => [...point]), cells: stroke.cells.map(cell => ({ ...cell })) });

function rebuild(strokes) {
  const cuts = strokes.map(stroke => new Map([[0, stroke.centerline[0]], [stroke.centerline.length - 1, stroke.centerline.at(-1)]]));
  for (let left = 0; left < strokes.length; left++) for (let right = left + 1; right < strokes.length; right++) {
    for (let a = 1; a < strokes[left].centerline.length; a++) for (let b = 1; b < strokes[right].centerline.length; b++) {
      const hit = intersection(strokes[left].centerline[a - 1], strokes[left].centerline[a],
        strokes[right].centerline[b - 1], strokes[right].centerline[b]);
      if (!hit) continue;
      cuts[left].set((a - 1) + hit.t, hit.point);
      cuts[right].set((b - 1) + hit.u, hit.point);
    }
  }

  const nodes = new Map(), edges = new Map();
  const nodeFor = point => {
    const key = nodeKey(point);
    if (!nodes.has(key)) nodes.set(key, { id: `node:${key}`, x: point[0], z: point[1], edgeIds: new Set() });
    return nodes.get(key);
  };
  for (const [strokeIndex, stroke] of strokes.entries()) {
    const points = [...cuts[strokeIndex]].sort(([a], [b]) => a - b);
    for (let part = 1; part < points.length; part++) {
      const [fromValue, from] = points[part - 1], [toValue, to] = points[part];
      if (toValue - fromValue < EPSILON) continue;
      const raw = [from];
      for (let vertex = Math.ceil(fromValue); vertex < toValue - EPSILON; vertex++) raw.push(stroke.centerline[vertex]);
      raw.push(to);
      const start = nodeFor(from), end = nodeFor(to);
      const id = `${stroke.id}:${part - 1}`;
      const edge = {
        id, strokeId: stroke.id, width: stroke.width, surface: stroke.surface, cells: stroke.cells,
        bridgeId: stroke.bridgeId ?? null, nodeIds: [start.id, end.id], centerline: raw,
        smoothPoints: smoothCenterline(raw, Math.max(.24, stroke.width * .38)),
      };
      edges.set(id, edge);
      start.edgeIds.add(id);
      end.edgeIds.add(id);
    }
  }
  return { nodes, edges, strokes: strokes.map(cloneStroke) };
}

export function createRoadGraph() {
  return { nodes: new Map(), edges: new Map(), strokes: [] };
}

export function addStroke(graph, { centerline, width, surface = 'dirt', cells = null, bridgeId = null }) {
  const clean = simplify(centerline.filter((point, index) => !index || !samePoint(point, centerline[index - 1])), .18);
  if (clean.length < 2) throw new Error('Một RoadEdge cần ít nhất hai điểm khác nhau.');
  const stroke = {
    id: `stroke:${graph.strokes.length + 1}`, centerline: clean, width, surface, bridgeId,
    cells: cells ? cells.map(cell => ({ x: cell.x, z: cell.z })) : footprintFor(clean, width),
  };
  const next = rebuild([...graph.strokes.map(cloneStroke), stroke]);
  const edgeIds = [...next.edges.values()].filter(edge => edge.strokeId === stroke.id).map(edge => edge.id);
  return { graph: next, edgeIds, nodes: next.nodes, edges: next.edges,
    plan: { cells: stroke.cells, centerline: clean, edgeIds } };
}

function offsets(width, mode) {
  if (mode === 'walk') return [width === 1 ? .32 : width / 2 - .16];
  if (mode === 'motorcycle') return width === 1 ? [.12] : [Math.min(.45, width / 2 - .12)];
  return width === 1 ? [] : [Math.min(.4, width / 2 - .11)];
}

export function buildLaneGraph(graph, mode) {
  const lanes = new Map(), atNode = new Map();
  const register = (nodeId, item, entering) => {
    if (!atNode.has(nodeId)) atNode.set(nodeId, { entering: [], leaving: [] });
    atNode.get(nodeId)[entering ? 'entering' : 'leaving'].push(item);
  };
  for (const edge of graph.edges.values()) for (const offset of offsets(edge.width, mode)) for (const direction of [-1, 1]) {
    const points = direction === 1 ? edge.smoothPoints : [...edge.smoothPoints].reverse();
    const samples = curveSamples(points);
    let previous = null;
    for (const [index, point] of samples.entries()) {
      const id = `lane:${edge.id}:${direction}:${offset}:${index}`;
      const node = { id, edgeId: edge.id, direction, index, links: [],
        x: point.x - point.dz * offset * direction, z: point.z + point.dx * offset * direction };
      if (previous) previous.links.push({ id, crossing: false });
      else register(direction === 1 ? edge.nodeIds[0] : edge.nodeIds[1], node, false);
      if (index === samples.length - 1) register(direction === 1 ? edge.nodeIds[1] : edge.nodeIds[0], node, true);
      lanes.set(id, node);
      previous = node;
    }
  }
  for (const { entering, leaving } of atNode.values()) for (const source of entering) for (const target of leaving) {
    if (source.edgeId !== target.edgeId && !source.links.some(link => link.id === target.id)) source.links.push({ id: target.id, crossing: true });
  }
  return lanes;
}
