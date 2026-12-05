const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { buildSync } = require('../../../city-web/node_modules/esbuild');

const bundle = buildSync({
  stdin: { contents: "export * from './road-grid.js';", resolveDir: __dirname },
  nodePaths: [path.resolve(__dirname, '../../../city-web/node_modules')],
  bundle: true, write: false, platform: 'node', format: 'cjs',
}).outputFiles[0].text;
const loaded = { exports: {} };
new Function('module', 'exports', bundle)(loaded, loaded.exports);
const { createRoadGrid, planStroke, applyPlan, attachEdgeIds } = loaded.exports;

test('a blocked stroke is atomic and never creates grid cells', () => {
  const grid = createRoadGrid({ surfaceY: () => .5, waterAt: () => null,
    obstacle: cell => cell.x === 3 ? 'Móng nhà' : '', bounds: { left: -5, right: 10, top: -5, bottom: 5 } });
  const plan = planStroke(grid, [[.5, .5], [6.5, .5]], { width: 2, surface: 'dirt' });
  assert.equal(plan.error, 'Móng nhà');
  assert.equal(grid.cells.size, 0);
  assert.equal(applyPlan(grid, plan), grid);
});

test('a river plan reserves bridge cells and cells retain planning fields only', () => {
  const grid = createRoadGrid({ surfaceY: () => .5,
    waterAt: x => x >= 2 && x < 4 ? { kind: 'river', y: 0 } : null,
    obstacle: () => '', bounds: { left: -5, right: 10, top: -5, bottom: 5 } });
  const plan = planStroke(grid, [[-.5, .5], [6.5, .5]], { width: 2, surface: 'asphalt' });
  assert.equal(plan.error, '');
  assert.equal(plan.bridgePlans.length, 1);
  const committed = attachEdgeIds(applyPlan(grid, plan), plan, ['edge:1']);
  const bridgeCells = [...committed.cells.values()].filter(cell => cell.bridgeId);
  assert.ok(bridgeCells.length > 0);
  for (const cell of committed.cells.values()) {
    assert.deepEqual(Object.keys(cell).sort(), ['bridgeId', 'edgeIds', 'surface', 'width', 'x', 'z']);
    assert.deepEqual([...cell.edgeIds], ['edge:1']);
  }
});

test('a protected sea is rejected before any bridge plan is emitted', () => {
  const grid = createRoadGrid({ surfaceY: () => .5,
    waterAt: x => x >= 2 && x < 4 ? { kind: 'sea', y: 0 } : null,
    obstacle: () => '', bounds: { left: -5, right: 10, top: -5, bottom: 5 } });
  const plan = planStroke(grid, [[-.5, .5], [6.5, .5]], { width: 1, surface: 'dirt' });
  assert.match(plan.error, /sông/);
  assert.equal(plan.bridgePlans.length, 0);
  assert.equal(grid.cells.size, 0);
});
