// Rải cây, bụi, hoa, đá (scatter/foliage.js + scatter/zones.js): tất định; không mọc trên nước, đường, nền nhà,
// mép vách hay dưới chân vách loe; chỗ đặt thoải; tỉ lệ loài; đá tảng ở chân vách / bờ sông / chân thác.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { generateTerrain } = load('data/generate.js');
const { placeFoliage, makeSiteRules } = load('scatter/foliage.js');
const { FOLIAGE, SLOPE } = load('style/tokens.js');

const gen = generateTerrain(1);
const result = placeFoliage(gen);
const rules = makeSiteRules(gen);
const { trees, bushes, flowers, boulders } = result;
const inMap = p => rules.inMap(p.x, p.z, 1);

test('tất định theo seed', () => {
  const again = placeFoliage(generateTerrain(1));
  for (const key of ['trees', 'bushes', 'flowers', 'boulders']) {
    assert.equal(again[key].length, result[key].length, key);
    if (result[key].length) assert.deepEqual(again[key][0], result[key][0]);
  }
});

test('đủ cây; phần lớn là thông, cây lá vàng/đỏ ≤ 5%, có liễu trên đảo', () => {
  const mapTrees = trees.filter(inMap);
  assert.ok(mapTrees.length > 400, `chỉ ${mapTrees.length} cây trong bản đồ`);
  const pines = trees.filter(t => t.kind === 'pine').length;
  assert.ok(pines > trees.length * 0.5 && pines < trees.length * 0.95, `thông ${pines}/${trees.length}`);
  assert.ok(trees.filter(t => t.kind === 'autumn').length <= trees.length * 0.05);
  const willows = trees.filter(t => t.kind === 'willow');
  assert.ok(willows.length >= 1);
  for (const w of willows) assert.ok(gen.riverInfo(w.x, w.z).edge > 1, 'liễu không được đứng trong nước');
});

test('cây và bụi: không trên nước, đường, nền nhà, cầu, mép vách hay dưới chân vách; chỗ đặt thoải', () => {
  for (const p of [...trees.filter(t => t.kind !== 'willow'), ...bushes].filter(inMap)) {
    const at = `(${p.x.toFixed(1)}, ${p.z.toFixed(1)})`;
    assert.ok(gen.riverInfo(p.x, p.z).edge >= FOLIAGE.waterClearance, `sát nước ${at}`);
    assert.ok(gen.pathEdge(p.x, p.z) >= 0.5, `trên đường ${at}`);
    assert.ok(!rules.nearSite(p.x, p.z, FOLIAGE.buildingClearance), `đè nền nhà ${at}`);
    assert.ok(!rules.nearBridge(p.x, p.z, 1.5), `sát cầu ${at}`);
    const wz = rules.wallZone(p.x, p.z);
    assert.ok(wz !== 'rim' && wz !== 'under', `ở ${wz} vách ${at}`);
    assert.ok(rules.slopeAt(p.x, p.z) < SLOPE.foliageMax, `dốc ${at}`);
  }
});

test('hoa không ở dưới nước; mọi vật đặt đúng mặt đất', () => {
  for (const f of flowers) assert.equal(gen.waterAt(f.x, f.z), null);
  for (const t of trees.filter(inMap)) assert.ok(Math.abs(t.y - gen.heightAt(t.x, t.z)) < 1e-6);
});

test('đá tảng đủ số, không trên đường hay nền nhà; đá ở chân vách nằm ngoài chân vách loe', () => {
  assert.ok(boulders.length > 150, `chỉ ${boulders.length} đá`);
  let underWall = 0;
  for (const b of boulders) {
    assert.ok(gen.pathEdge(b.x, b.z) >= 0.3 || !inMap(b), 'đá trên đường');
    assert.ok(!rules.nearSite(b.x, b.z, 0.5), 'đá đè nền nhà');
    const wz = rules.wallZone(b.x, b.z);
    if (wz === 'rim' || wz === 'under') underWall++;
  }
  // Chỉ vài viên cố định (chân thác, tiền cảnh) được phép sát vách.
  assert.ok(underWall <= 3, `${underWall} đá nằm dưới vách`);
});
