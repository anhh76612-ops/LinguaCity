// Build demo 2: node demo_linguacity_2/build.cjs
// Dùng esbuild và three trong city-web/node_modules (giống các bản demo khác).
const path = require('node:path');
const esbuild = require('../city-web/node_modules/esbuild');

esbuild.buildSync({
  absWorkingDir: __dirname,
  entryPoints: { 'main.bundle': 'main.js' },
  outdir: __dirname,
  nodePaths: [path.resolve(__dirname, '../city-web/node_modules')],
  bundle: true,
  format: 'iife',
  minify: true,
  sourcemap: false,
  legalComments: 'inline',
  logLevel: 'info',
});
