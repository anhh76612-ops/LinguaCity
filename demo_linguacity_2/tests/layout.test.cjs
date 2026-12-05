// T2: bố cục bản đồ cũ điền vào heightfield.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { Heightfield } = load('data/heightfield.js');
const L = load('data/layout.js');
const { MAP } = load('style/tokens.js');

const hf = new Heightfield(MAP).fill(L.layoutHeight);

test('tất định: điền hai lần cho cùng kết quả', () => {
  const again = new Heightfield(MAP).fill(L.layoutHeight);
  assert.deepEqual(again.data, hf.data);
});

test('lòng suối thấp hơn mặt nước dọc cả dòng', () => {
  for (let z = L.source + 2; z < 14; z += 1.5) {
    if (z > L.waterfall.start - 1 && z < L.waterfall.end + 1) continue;
    const x = L.riverX(z);
    assert.ok(hf.sample(x, z) < L.waterHeight(z), `z = ${z}`);
  }
});

test('thác có độ chênh mặt nước ≈ 6,4 m như bản cũ', () => {
  const drop = L.waterHeight(L.waterfall.start - 1) - L.waterHeight(L.waterfall.end + 1);
  assert.ok(Math.abs(drop - 6.4) < 0.3, `chênh ${drop.toFixed(2)} m`);
});

test('biển thấp hơn mực nước biển, núi phía tây cao hơn 7 m', () => {
  assert.ok(hf.sample(20, 50) < L.seaLevel);
  assert.ok(hf.sample(-38.2, 3.3) > 7);
  assert.equal(L.waterAt(20, 50).kind, 'sea');
  assert.equal(L.waterAt(L.riverX(0), 0).kind, 'river');
  assert.equal(L.waterAt(30, -30), null);
});

test('có vùng dốc đủ lớn để sinh vách (> 40°)', () => {
  let steep = 0;
  for (let j = 1; j < hf.n - 1; j++) for (let i = 1; i < hf.n - 1; i++) if (hf.slopeDeg(i, j) > 40) steep++;
  assert.ok(steep > 50, `${steep} mẫu dốc > 40°`);
});
