// Luật phong cách: chỉ style/tokens.js được chứa mã hex; tokens phải hợp lệ và nằm trong dải spec cho phép.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, root } = require('./load.cjs');

const HEX = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|0x[0-9a-f]{6}\b/gi;
const SCANNED = /\.(js|cjs|mjs|html|css)$/;

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'node_modules' || entry.name === 'baseline' ? [] : sourceFiles(full);
    return SCANNED.test(entry.name) && !entry.name.endsWith('.bundle.js') ? [full] : [];
  });
}

test('không có mã màu hex ngoài style/tokens.js', () => {
  const tokens = path.join(root, 'style', 'tokens.js');
  const offenders = [];
  for (const file of sourceFiles(root)) {
    if (file === tokens) continue;
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, i) => {
      // Bỏ qua dòng regex của chính test này.
      if (file === __filename && line.includes('const HEX')) return;
      const found = line.match(HEX);
      if (found) offenders.push(`${path.relative(root, file)}:${i + 1} ${found.join(', ')}`);
    });
  }
  assert.deepEqual(offenders, [], `Có màu hex ngoài tokens:\n${offenders.join('\n')}`);
});

test('mọi màu trong tokens đúng dạng #RRGGBB', () => {
  const t = load('style/tokens.js');
  const colors = [
    ...Object.values(t.PALETTE), ...Object.values(t.UI),
    t.LIGHT.sunColor, t.LIGHT.hemiSky, t.LIGHT.hemiGround, t.FOG.color, t.SKY.horizon, t.SKY.middle, t.SKY.zenith,
  ];
  for (const c of colors) assert.match(c, /^#[0-9A-F]{6}$/, `màu sai dạng: ${c}`);
});

test('thông số nằm trong dải spec cho phép', () => {
  const { LIGHT, SLOPE, SHADING, CAMERA, WORLD } = load('style/tokens.js');
  assert.ok(LIGHT.sunElevationDeg >= 28 && LIGHT.sunElevationDeg <= 36, 'góc nắng 28–36°');
  assert.ok(LIGHT.hemiIntensity >= 1.2 && LIGHT.hemiIntensity <= 1.8, 'hemi 1.2–1.8');
  assert.ok(LIGHT.exposure >= 1.0 && LIGHT.exposure <= 1.1, 'exposure 1.0–1.1');
  assert.ok(SLOPE.foliageMax < SLOPE.lipMin && SLOPE.lipMin < SLOPE.cliffMin, 'thứ tự ngưỡng dốc');
  assert.ok(SHADING.roughnessGround >= 0.85 && SHADING.roughnessGround <= 0.95);
  assert.ok(SHADING.roughnessWater >= 0.05 && SHADING.roughnessWater <= 0.15);
  assert.ok(SHADING.grassFacet >= 0 && SHADING.grassFacet <= 1);
  assert.equal(CAMERA.pitchMinDeg, 8);
  assert.equal(CAMERA.pitchMaxDeg, 90);
  assert.equal(WORLD.size % WORLD.chunkSize, 0, 'bản đồ chia hết thành chunk');
});
