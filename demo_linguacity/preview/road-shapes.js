// Temporary compatibility shim. The authoritative curve implementation now
// lives in preview/roads/road-graph.js; this module only keeps legacy preview
// imports bundle-safe while planning-preview is moved to RoadSystem.
export const cellKey = ({ x, z }) => `${x},${z}`;

export const simplify = points => [...points];
export const sampleFillets = points => [...points];

export function curveSamples(points) {
  return points.map(([x, z], index) => {
    const previous = points[Math.max(0, index - 1)], next = points[Math.min(points.length - 1, index + 1)];
    const length = Math.hypot(next[0] - previous[0], next[1] - previous[1]) || 1;
    return { x, z, dx: (next[0] - previous[0]) / length, dz: (next[1] - previous[1]) / length };
  });
}

export function curveEndpoints({ points }) {
  const vector = (from, to) => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
    return [(to[0] - from[0]) / length, (to[1] - from[1]) / length];
  };
  return [[points[0], vector(points[1], points[0])], [points.at(-1), vector(points.at(-2), points.at(-1))]];
}

export const roadCurves = () => new Map();
export const withoutRoadCurves = roads => roads;
export const planContinuousRoad = (roads, ribbon) => ({ ...ribbon, roads, error: 'Đường cong cũ đang được thay thế.' });
export const planRoundedRoad = (_before, after) => ({ roads: after, error: 'Đường cong cũ đang được thay thế.', rounded: false });
