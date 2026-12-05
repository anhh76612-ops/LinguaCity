const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { buildSync } = require('../../../city-web/node_modules/esbuild');

const bundle = buildSync({
  stdin: { contents: "export * from './road-graph.js';", resolveDir: __dirname },
  nodePaths: [path.resolve(__dirname, '../../../city-web/node_modules')],
  bundle: true,
  write: false,
  platform: 'node',
  format: 'cjs',
}).outputFiles[0].text;
const loaded = { exports: {} };
new Function('module', 'exports', bundle)(loaded, loaded.exports);
const { simplify, createRoadGraph, addStroke, buildLaneGraph } = loaded.exports;

const keys = cells => cells.map(({ x, z }) => `${x},${z}`).sort();

test('RDP retains endpoints and a reversed diagonal reserves the same cells', () => {
  assert.deepEqual(simplify([[0, 0], [1, .03], [2, -.02], [4, 0]], .1), [[0, 0], [4, 0]]);
  const forward = addStroke(createRoadGraph(), {
    centerline: [[.5, .5], [4.5, 4.5]], width: 2, surface: 'dirt',
  });
  const reverse = addStroke(createRoadGraph(), {
    centerline: [[4.5, 4.5], [.5, .5]], width: 2, surface: 'dirt',
  });
  assert.deepEqual(keys(forward.plan.cells), keys(reverse.plan.cells));
});

test('a sharp turn has smooth samples and a crossing splits both edges at one node', () => {
  const turned = addStroke(createRoadGraph(), {
    centerline: [[0, 0], [4, 0], [4, 4]], width: 2, surface: 'asphalt',
  });
  assert.ok([...turned.graph.edges.values()][0].smoothPoints.length > 3);

  const horizontal = addStroke(createRoadGraph(), {
    centerline: [[0, 0], [6, 0]], width: 2, surface: 'asphalt',
  });
  const crossed = addStroke(horizontal.graph, {
    centerline: [[3, -3], [3, 3]], width: 2, surface: 'asphalt',
  });
  const junction = [...crossed.graph.nodes.values()].find(node => node.x === 3 && node.z === 0);
  assert.ok(junction);
  assert.equal(junction.edgeIds.size, 4);
  assert.equal(crossed.graph.edges.size, 4);
  assert.ok(buildLaneGraph(crossed.graph, 'car').size > 0);
});
