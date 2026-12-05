// Xuất bố cục địa hình của index.html sang JSON cho Blender.
//   node demo_linguacity/blender/index_scene/export_index.cjs
// Lưới đều STEP m trên vùng X∈[-80,80], Z∈[-62,62] (toạ độ three.js, y hướng lên):
//   h  = gradeTownGround(x, z, terrainHeight(x, z))  — đúng độ cao trang index dùng
//   w  = mã nước (0 không, 1 sông, 2 thác, 3 biển), wy = mực nước
// Blender đổi trục: (x, y, z)_three → (x, -z, y)_blender (script Blender lo phần này).
const fs = require('node:fs');
const path = require('node:path');
const { buildSync } = require('../../../city-web/node_modules/esbuild');

const preview = path.resolve(__dirname, '../../preview');
const bundle = buildSync({
  stdin: {
    contents: "export { terrainHeight, waterAt } from './terrain'; export { gradeTownGround } from './town-paths';",
    resolveDir: preview,
  },
  nodePaths: [path.resolve(__dirname, '../../../city-web/node_modules')],
  bundle: true, write: false, platform: 'node', format: 'cjs',
}).outputFiles[0].text;
const mod = { exports: {} };
new Function('module', 'exports', bundle)(mod, mod.exports);
const { terrainHeight, waterAt, gradeTownGround } = mod.exports;

const STEP = 0.5, X0 = -80, X1 = 80, Z0 = -62, Z1 = 62;
const nx = Math.round((X1 - X0) / STEP) + 1, nz = Math.round((Z1 - Z0) / STEP) + 1;
const h = new Array(nx * nz), w = new Array(nx * nz), wy = new Array(nx * nz);
const KIND = { river: 1, falls: 2, sea: 3 };
let hmin = Infinity, hmax = -Infinity;
for (let j = 0; j < nz; j++) {
  for (let i = 0; i < nx; i++) {
    const x = X0 + i * STEP, z = Z0 + j * STEP, k = j * nx + i;
    const v = gradeTownGround(x, z, terrainHeight(x, z));
    h[k] = Math.round(v * 1000) / 1000; hmin = Math.min(hmin, v); hmax = Math.max(hmax, v);
    const wa = waterAt(x, z);
    w[k] = wa ? (KIND[wa.kind] || 1) : 0;
    wy[k] = wa ? Math.round(wa.y * 1000) / 1000 : 0;
  }
}

// Đồi và đỉnh núi: đọc thẳng từ mã nguồn (không được export).
const src = fs.readFileSync(path.join(preview, 'terrain.js'), 'utf8');
const grab = name => {
  const m = src.match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\]);`));
  try { return m ? Function(`return ${m[1]}`)() : null; } catch { return null; }
};

const out = { step: STEP, x0: X0, z0: Z0, nx, nz, h, w, wy, hills: grab('hills'), peaks: grab('peaks'), seaLevel: -1.54 };
const dir = path.join(__dirname, 'data');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index_terrain.json'), JSON.stringify(out));
const counts = [0, 0, 0, 0]; for (const c of w) counts[c]++;
console.log(`grid ${nx}x${nz}, h ${hmin.toFixed(2)}..${hmax.toFixed(2)}, nước: sông ${counts[1]} thác ${counts[2]} biển ${counts[3]}`);
console.log('hills', out.hills && out.hills.length, 'peaks', out.peaks && out.peaks.length);
