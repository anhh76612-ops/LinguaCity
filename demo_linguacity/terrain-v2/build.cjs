// Build terrain-v2: node demo_linguacity/terrain-v2/build.cjs
// Dùng esbuild và three trong city-web/node_modules (giống các bản demo khác).
const path = require('node:path');
const esbuild = require('../../city-web/node_modules/esbuild');

esbuild.buildSync({
  absWorkingDir: __dirname,
  entryPoints: { 'terrain-v2.bundle': 'main.js', 'compare.bundle': 'compare.js' },
  outdir: __dirname,
  nodePaths: [path.resolve(__dirname, '../../city-web/node_modules')],
  bundle: true,
  format: 'iife',
  minify: true,
  sourcemap: false,
  legalComments: 'inline',
  logLevel: 'info',
});
