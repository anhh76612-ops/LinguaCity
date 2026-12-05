// Nạp ES module của terrain-v2 trong node test bằng cách bundle trong bộ nhớ (esbuild của city-web).
const path = require('node:path');
const { buildSync } = require('../../../city-web/node_modules/esbuild');

const root = path.resolve(__dirname, '..');

/** load('view/orbit.js') -> exports của module. */
function load(relativePath) {
  const text = buildSync({
    entryPoints: [path.join(root, relativePath)],
    nodePaths: [path.resolve(root, '../../city-web/node_modules')],
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
    logLevel: 'silent',
  }).outputFiles[0].text;
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', text)(mod, mod.exports, require);
  return mod.exports;
}

module.exports = { load, root };
