// Mesh địa hình (mesh/terrain-mesh.js) và mặt cắt vách (mesh/wall-profile.js):
// không NaN; đường cắt vách khép kín (không khe hở); vách nằm giữa hai dải; tất định;
// mặt cắt vách nghiêng (chân rộng hơn đỉnh), vai bo tròn, chân loe nằm trong tầm wallReach.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { generateTerrain } = load('data/generate.js');
const { buildTerrainData } = load('mesh/terrain-mesh.js');
const { wallReach, rowDepths, profileOffset, shoulderSize, spurSize } = load('mesh/wall-profile.js');
const { BACKDROP, WALL } = load('style/tokens.js');

const gen = generateTerrain(1);
const cuts = [];
const data = buildTerrainData(gen, { subdiv: 2, debugCuts: cuts });

test('mọi toạ độ, pháp tuyến, màu hữu hạn; các chunk đều có tam giác', () => {
  for (const part of [...data.chunks, data.backdrop]) {
    assert.ok(part.tris > 0);
    assert.equal(part.positions.length, part.tris * 9);
    for (const arr of [part.positions, part.normals, part.colors]) for (const v of arr) assert.ok(Number.isFinite(v));
    for (const c of part.colors) assert.ok(c >= 0 && c <= 1.2);
  }
});

test('đường cắt vách khép kín: mỗi đầu mút dùng chung đúng 2 đoạn (trừ rìa ngoài cùng của nền xa)', () => {
  assert.ok(cuts.length > 1000);
  const count = new Map();
  for (const c of cuts) {
    for (const p of [c.a, c.b]) {
      const k = `${c.fi}:${c.ti}:${p.x},${p.z}`;
      count.set(k, (count.get(k) || 0) + 1);
    }
  }
  const rim = BACKDROP.reach * 0.95;
  for (const [k, n] of count) {
    if (n === 2) continue;
    const [, , xz] = k.split(':');
    const [x, z] = xz.split(',').map(Number);
    assert.ok(Math.max(Math.abs(x), Math.abs(z)) > rim, `đầu mút lẻ (${n}) tại ${k}`);
  }
});

test('tại đường cắt, dải cao không thấp hơn dải thấp (vách hướng đúng chiều)', () => {
  let bad = 0;
  for (const c of cuts.filter((_, i) => i % 7 === 0)) {
    const force = [undefined, undefined, undefined];
    force[c.fi] = c.ti; const hi = gen.heightAt(c.a.x, c.a.z, force);
    force[c.fi] = c.ti - 1; const lo = gen.heightAt(c.a.x, c.a.z, force);
    if (hi < lo - 0.05) bad++;
  }
  assert.ok(bad <= 2, `${bad} chỗ dải cao thấp hơn dải thấp`);
});

test('tất định: dựng lại cho đúng cùng dữ liệu', () => {
  const again = buildTerrainData(gen, { subdiv: 2 });
  assert.deepEqual(again.stats.walls, data.stats.walls);
  for (const id of [0, 7, 21]) assert.deepEqual(again.chunks[id].positions, data.chunks[id].positions);
});

test('mặt cắt vách: hàng tăng dần, vai bo tròn, nghiêng (chân rộng hơn đỉnh), nằm trong wallReach', () => {
  for (const height of [1.2, 2.5, 6, 18, 30]) {
    const s = shoulderSize(height), spur = spurSize(height);
    for (const rows of [2, 3, 5, 6]) {
      const d = rowDepths(rows, height, s, () => 0);
      assert.equal(d.length, rows + 1);
      assert.equal(d[0], 0);
      assert.equal(d[rows], height);
      for (let r = 1; r <= rows; r++) assert.ok(d[r] > d[r - 1], `hàng ${r} không sâu hơn (${height} m, ${rows} hàng)`);
      const off = d.map((x, r) => (r === 0 ? 0 : profileOffset(x, s, spur, 1)));
      for (let r = 1; r <= rows; r++) assert.ok(off[r] >= off[r - 1] - 1e-9, 'mặt vách phải nhô ra dần khi xuống thấp');
      // Vai bo tròn: rời mép trên thoải hơn 45°.
      if (rows >= 3) assert.ok(d[1] / off[1] < 1, 'vai không bo tròn');
      assert.ok(off[rows] >= WALL.batter * height, 'chân vách phải nghiêng ra ngoài');
      assert.ok(off[rows] * (1 + 1e-9) + WALL.flare <= wallReach(height) + 1e-9, 'chân vách vượt wallReach');
    }
  }
  for (let h = 1; h < 30; h++) assert.ok(wallReach(h + 1) > wallReach(h));
});
