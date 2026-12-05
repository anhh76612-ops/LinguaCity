const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { buildSync } = require('../../../city-web/node_modules/esbuild');

const bundle = buildSync({
  stdin: { contents: "export * from './road-mesh.js';", resolveDir: __dirname },
  nodePaths: [path.resolve(__dirname, '../../../city-web/node_modules')],
  bundle: true, write: false, platform: 'node', format: 'cjs',
}).outputFiles[0].text;
const loaded = { exports: {} };
new Function('module', 'exports', bundle)(loaded, loaded.exports);
const { buildRibbonMesh, buildSkirtMesh, buildHubMesh, rebuildRoadMesh } = loaded.exports;

const slope = x => x * .2;
const edge = {
  id: 'edge:main', width: 2, surface: 'asphalt', nodeIds: ['node:a', 'node:b'], bridgeId: null,
  smoothPoints: [[0, 0], [2, 0], [4, 0]],
};

test('ribbon samples terrain and its skirts reach 0.5m beneath the sampled surface', () => {
  const ribbon = buildRibbonMesh(edge, slope);
  const skirt = buildSkirtMesh(edge, slope);
  assert.equal(ribbon.name, 'road-ribbon:edge:main');
  assert.equal(skirt.name, 'road-skirt:edge:main');
  const ribbonHeights = ribbon.geometry.getAttribute('position').array.filter((_, i) => i % 3 === 1);
  assert.ok(Math.max(...ribbonHeights) > .7);
  const skirtHeights = skirt.geometry.getAttribute('position').array.filter((_, i) => i % 3 === 1);
  assert.ok(Math.min(...skirtHeights) <= -.5);
});

test('a degree-three graph node receives one filled hub during rebuild', () => {
  const node = { id: 'node:center', x: 0, z: 0, edgeIds: new Set(['a', 'b', 'c']) };
  const makeEdge = (id, point) => ({ id, width: 2, surface: 'dirt', nodeIds: ['node:center', `node:${id}`], smoothPoints: [[0, 0], point] });
  const edges = new Map([['a', makeEdge('a', [3, 0])], ['b', makeEdge('b', [0, 3])], ['c', makeEdge('c', [-3, 0])]]);
  const hub = buildHubMesh(node, edges, () => .25);
  assert.ok(hub);
  assert.ok(hub.geometry.getAttribute('position').count >= 4);
  const group = rebuildRoadMesh({ nodes: new Map([[node.id, node]]), edges }, () => .25);
  assert.ok(group.getObjectByName('road-hub:node:center'));
});
