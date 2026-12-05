const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { buildSync } = require('../../../city-web/node_modules/esbuild');

const bundle = buildSync({
  stdin: { contents: "export * from './road-system.js'; export * from './road-props.js';", resolveDir: __dirname },
  nodePaths: [path.resolve(__dirname, '../../../city-web/node_modules')],
  bundle: true, write: false, platform: 'node', format: 'cjs',
}).outputFiles[0].text;
const loaded = { exports: {} };
new Function('module', 'exports', bundle)(loaded, loaded.exports);
const { createRoadSystem, buildRoadProps } = loaded.exports;

const environment = {
  surfaceY: () => .5,
  waterAt: () => null,
  obstacle: cell => cell.x === 9 ? 'Móng nhà' : '',
  bounds: { left: -5, right: 12, top: -5, bottom: 8 },
};

test('stroke commands alone rebuild grid and graph through add, undo and redo', () => {
  const system = createRoadSystem(environment);
  const updates = [];
  system.subscribe(event => updates.push(event));
  const added = system.dispatch({ type: 'ADD_STROKE', stroke: {
    id: 'main', points: [[.5, .5], [5.5, .5]], width: 2, surface: 'asphalt', isBridge: false,
  } });
  assert.equal(added.accepted, true);
  assert.equal(updates.length, 1);
  assert.deepEqual(system.snapshot().strokes, [{ id: 'main', points: [[.5, .5], [5.5, .5]], width: 2, surface: 'asphalt', isBridge: false }]);
  const keys = [...system.snapshot().grid.cells.keys()].sort();
  assert.ok(system.snapshot().graph.edges.size > 0);
  assert.ok(system.snapshot().lanes.car.size > 0);

  system.dispatch({ type: 'UNDO' });
  assert.equal(system.snapshot().strokes.length, 0);
  system.dispatch({ type: 'REDO' });
  assert.deepEqual([...system.snapshot().grid.cells.keys()].sort(), keys);
  assert.equal(updates.length, 3);
});

test('a rejected command changes neither the stroke log nor derived snapshot', () => {
  const system = createRoadSystem(environment);
  const before = system.snapshot();
  const rejected = system.dispatch({ type: 'ADD_STROKE', stroke: {
    id: 'blocked', points: [[.5, .5], [10.5, .5]], width: 1, surface: 'dirt', isBridge: false,
  } });
  assert.equal(rejected.accepted, false);
  assert.equal(system.snapshot().strokes.length, 0);
  assert.equal(system.snapshot().grid.cells.size, before.grid.cells.size);
});

test('all semantic commands replay into derived strokes, terrain and scenery edits', () => {
  const system = createRoadSystem(environment);
  const commands = [
    { type: 'ADD_STROKE', stroke: { id: 'pave', points: [[.5, .5], [5.5, .5]], width: 2, surface: 'dirt', isBridge: false } },
    { type: 'SET_SURFACE', id: 'pave', surface: 'stone' },
    { type: 'TERRAIN_GRADE', edit: { id: 'grade:1', points: [[0, 0], [1, 0]], mode: 'slope' } },
    { type: 'SCENERY_EDIT', edit: { id: 12, hidden: true } },
  ];
  assert.equal(system.dispatch({ type: 'LOAD_COMMANDS', commands }).accepted, true);
  assert.equal(system.snapshot().commands.length, 4);
  assert.equal(system.snapshot().strokes[0].surface, 'stone');
  assert.deepEqual(system.snapshot().terrainEdits, [commands[2].edit]);
  assert.deepEqual(system.snapshot().sceneryEdits, [commands[3].edit]);

  system.dispatch({ type: 'UNDO' });
  assert.deepEqual(system.snapshot().sceneryEdits, []);
  system.dispatch({ type: 'REDO' });
  assert.deepEqual(system.snapshot().sceneryEdits, [commands[3].edit]);
  assert.equal(system.dispatch({ type: 'REMOVE_STROKE', id: 'pave' }).accepted, true);
  assert.equal(system.snapshot().strokes.length, 0);
});

test('props are derived from the graph and require no planning cells', () => {
  const system = createRoadSystem(environment);
  system.dispatch({ type: 'ADD_STROKE', stroke: {
    id: 'asphalt', points: [[.5, .5], [5.5, .5]], width: 2, surface: 'asphalt', isBridge: false,
  } });
  const props = buildRoadProps(system.snapshot().graph, () => .5);
  assert.ok(props.children.length > 0);
  assert.ok(props.getObjectByName('road-props:asphalt:0'));
});
