export const roadRules = Object.freeze({ bridgeLimit: 6, deckThickness: .22, clearance: .30, maxWidth: 4 });

export const cellKey = ({ x, z }) => `${x},${z}`;

const distance = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const direction = (a, b) => {
  const length = distance(a, b);
  return length ? [(b[0] - a[0]) / length, (b[1] - a[1]) / length] : [1, 0];
};

const cleanPoints = points => points.filter((point, index) => !index || distance(point, points[index - 1]) > .001);

function footprint(points, width) {
  const cells = new Map();
  for (let index = 1; index < points.length; index++) {
    const from = points[index - 1], to = points[index];
    const [dx, dz] = direction(from, to);
    const steps = Math.max(1, Math.ceil(distance(from, to) * 8));
    for (let step = 0; step <= steps; step++) {
      const point = lerp(from, to, step / steps);
      const bands = Math.max(1, Math.ceil(width * 4));
      for (let band = 0; band <= bands; band++) {
        const offset = width * (band / bands - .5);
        const cell = { x: Math.floor(point[0] - dz * offset), z: Math.floor(point[1] + dx * offset) };
        cells.set(cellKey(cell), cell);
      }
    }
  }
  return [...cells.values()];
}

const inside = (bounds, { x, z }) => !bounds || (x >= bounds.left && x <= bounds.right && z >= bounds.top && z <= bounds.bottom);

export function createRoadGrid({ surfaceY, waterAt, obstacle = () => '', bounds = null, cells = new Map() }) {
  return { cells: new Map(cells), surfaceY, waterAt, obstacle, bounds, nextBridge: 1 };
}

function bridgePlansFor(grid, cells) {
  const wet = [];
  for (const cell of cells) {
    const water = grid.waterAt(cell.x + .5, cell.z + .5);
    if (!water) continue;
    if (water.kind !== 'river') return { error: 'Chỉ được bắc cầu qua sông.', bridgePlans: [] };
    wet.push({ cell, water });
  }
  if (!wet.length) return { error: '', bridgePlans: [] };
  if (wet.length > roadRules.bridgeLimit * cells.reduce((wide, cell) => Math.max(wide, 1), 1)) {
    return { error: `Nhịp cầu tối đa ${roadRules.bridgeLimit} ô.`, bridgePlans: [] };
  }
  const highestWater = Math.max(...wet.map(({ water }) => water.y));
  const shores = cells.filter(cell => !grid.waterAt(cell.x + .5, cell.z + .5));
  const shoreY = shores.length ? Math.max(...shores.map(cell => grid.surfaceY(cell.x + .5, cell.z + .5))) : -Infinity;
  return { error: '', bridgePlans: [{
    id: `bridge:${grid.nextBridge}`, cells: wet.map(({ cell }) => cell),
    deckY: Math.max(shoreY, highestWater + roadRules.clearance + roadRules.deckThickness),
  }] };
}

export function planStroke(grid, rawPoints, { width = 1, surface = 'dirt', suggestDetour = false } = {}) {
  const centerline = cleanPoints(rawPoints);
  const length = centerline.slice(1).reduce((total, point, index) => total + distance(centerline[index], point), 0);
  const fail = (error, errorCell = null) => ({ error, errorCell, cells: [], centerline, bridgePlans: [], gradeEdits: [], cost: 0 });
  if (!Number.isInteger(width) || width < 1 || width > roadRules.maxWidth) return fail('Chọn bề rộng đường từ 1 đến 4 ô.');
  if (centerline.length < 2 || length < .24) return fail('Chọn điểm cuối khác điểm đầu.');
  if (length > 60 + 1e-9) return fail('Tim tuyến dài quá 60 đơn vị.');
  const cells = footprint(centerline, width);
  for (const cell of cells) {
    if (!inside(grid.bounds, cell)) return fail('Nét đường nằm ngoài vùng xây dựng.', cell);
    const blocked = grid.obstacle(cell);
    if (blocked) return { ...fail(blocked, cell), detour: suggestDetour ? findDetour(grid, centerline, width, surface) : null };
  }
  const bridge = bridgePlansFor(grid, cells);
  if (bridge.error) return fail(bridge.error, bridge.bridgePlans[0]?.cells[0] ?? null);
  const gradeEdits = [];
  for (let index = 1; index < centerline.length; index++) {
    const before = centerline[index - 1], after = centerline[index];
    const rise = Math.abs(grid.surfaceY(...before) - grid.surfaceY(...after));
    const run = distance(before, after);
    if (run && rise / run > (width === 1 ? .35 : .27)) return fail('Đường vượt giới hạn độ dốc dọc.', { x: Math.floor(after[0]), z: Math.floor(after[1]) });
  }
  return { error: '', errorCell: null, cells, centerline, bridgePlans: bridge.bridgePlans, gradeEdits,
    cost: cells.filter(cell => !grid.cells.has(cellKey(cell))).length + bridge.bridgePlans.length * 3, width, surface };
}

export function applyPlan(grid, plan) {
  if (plan.error) return grid;
  const bridgeAt = new Map(plan.bridgePlans.flatMap(bridge => bridge.cells.map(cell => [cellKey(cell), bridge.id])));
  const cells = new Map(grid.cells);
  for (const cell of plan.cells) {
    const old = cells.get(cellKey(cell));
    cells.set(cellKey(cell), {
      x: cell.x, z: cell.z, surface: old?.surface ?? plan.surface, width: Math.max(old?.width ?? 0, plan.width),
      bridgeId: bridgeAt.get(cellKey(cell)) ?? old?.bridgeId ?? null, edgeIds: new Set(old?.edgeIds ?? []),
    });
  }
  return { ...grid, cells, nextBridge: grid.nextBridge + plan.bridgePlans.length };
}

export function attachEdgeIds(grid, plan, edgeIds) {
  const cells = new Map(grid.cells);
  for (const cell of plan.cells) {
    const key = cellKey(cell), old = cells.get(key);
    if (old) cells.set(key, { ...old, edgeIds: new Set([...old.edgeIds, ...edgeIds]) });
  }
  return { ...grid, cells };
}

export function eraseCells(grid, cells) {
  const next = new Map(grid.cells);
  for (const cell of cells) next.delete(cellKey(cell));
  return { ...grid, cells: next };
}

// A small deterministic A* probe gives the UI an alternative route but never
// applies it. The caller still re-runs planStroke before committing.
export function findDetour(grid, points, width, surface) {
  const start = { x: Math.floor(points[0][0]), z: Math.floor(points[0][1]) };
  const end = { x: Math.floor(points.at(-1)[0]), z: Math.floor(points.at(-1)[1]) };
  const key = cellKey, heuristic = cell => Math.abs(end.x - cell.x) + Math.abs(end.z - cell.z);
  const queue = [{ cell: start, cost: 0, route: [start] }], best = new Map([[key(start), 0]]);
  for (let visits = 0; visits < 800 && queue.length; visits++) {
    queue.sort((a, b) => a.cost + heuristic(a.cell) - b.cost - heuristic(b.cell));
    const current = queue.shift();
    if (current.cell.x === end.x && current.cell.z === end.z) {
      const centerline = current.route.map(cell => [cell.x + .5, cell.z + .5]);
      const plan = planStroke(grid, centerline, { width, surface, suggestDetour: false });
      return plan.error ? null : plan;
    }
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const cell = { x: current.cell.x + dx, z: current.cell.z + dz };
      if (!inside(grid.bounds, cell) || grid.obstacle(cell) || grid.waterAt(cell.x + .5, cell.z + .5)) continue;
      const nextCost = current.cost + 1, previous = best.get(key(cell));
      if (previous !== undefined && previous <= nextCost) continue;
      best.set(key(cell), nextCost);
      queue.push({ cell, cost: nextCost, route: [...current.route, cell] });
    }
  }
  return null;
}
