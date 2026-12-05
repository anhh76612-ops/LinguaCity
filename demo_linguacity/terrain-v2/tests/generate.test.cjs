// Bản đồ "Thung lũng sông" (data/generate.js + data/layout-valley.js): tất định, sông và thác, nền nhà,
// khối núi đông nhiều tầng + tháp đá, đồi thoải phía tây (gờ đá tự nhiên, không phải ruộng bậc thang), đường đi.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { generateTerrain } = load('data/generate.js');
const { wallReach } = load('mesh/wall-profile.js');
const { WORLD } = load('style/tokens.js');

const gen = generateTerrain(1);
const L = gen.layout;
const half = WORLD.size / 2;
const DEG = 180 / Math.PI;
const slopeDeg = (x, z, e = 0.5) => {
  const dx = (gen.heightAt(x + e, z) - gen.heightAt(x - e, z)) / (2 * e);
  const dz = (gen.heightAt(x, z + e) - gen.heightAt(x, z - e)) / (2 * e);
  return Math.atan(Math.hypot(dx, dz)) * DEG;
};
/** Độ cao khi ép dải của feature fi (các feature khác theo dải tự nhiên). */
const forced = (x, z, fi, band) => { const f = [undefined, undefined, undefined]; f[fi] = band; return gen.heightAt(x, z, f); };
const nearSite = (x, z, pad) => L.buildingSites.some(([, sx, sz, r]) => Math.hypot(sx - x, sz - z) < r + pad);

/** Các chỗ trường fi vượt ngưỡng t khi đi dọc hàng z theo hướng x giảm/tăng (trả về x). */
function crossings(fi, t, z, x0, x1, step = 0.25) {
  const out = [];
  let prev = gen.fieldsAt(x0, z)[fi];
  for (let x = x0 + step; x <= x1; x += step) {
    const F = gen.fieldsAt(x, z)[fi];
    if ((prev < t) !== (F < t)) out.push(x);
    prev = F;
  }
  return out;
}

test('tất định theo seed; seed khác chỉ đổi chi tiết; độ cao hữu hạn trong dải hợp lý', () => {
  const same = generateTerrain(1), other = generateTerrain(2);
  let diff = 0;
  for (let k = 0; k < 500; k++) {
    const x = -half + ((k * 37.3) % (2 * half)), z = -half + ((k * 53.7) % (2 * half));
    const h = gen.heightAt(x, z);
    assert.ok(Number.isFinite(h) && h > -2 && h < 140, `h(${x}, ${z}) = ${h}`);
    assert.equal(h, same.heightAt(x, z));
    diff = Math.max(diff, Math.abs(h - other.heightAt(x, z)));
  }
  assert.ok(diff > 0.05, 'seed khác phải đổi chi tiết');
});

test('lòng sông thấp hơn mặt nước dọc tâm mọi kênh trong bản đồ', () => {
  let checked = 0;
  for (const ch of L.rivers) {
    const pts = ch.points;
    for (let s = 0; s < pts.length - 1; s++) {
      const [ax, az, , al] = pts[s], [bx, bz, , bl] = pts[s + 1];
      if (al - bl >= L.fallsMinDrop) continue;                          // đoạn thác
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 1.5);
      for (let k = 0; k <= n; k++) {
        const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
        if (Math.abs(x) > half - 2 || Math.abs(z) > half - 2) continue;
        const w = gen.waterAt(x, z);
        assert.ok(w, `không có nước tại tâm sông (${x.toFixed(1)}, ${z.toFixed(1)})`);
        assert.ok(gen.heightAt(x, z) < w.level - 0.3, `lòng sông nông tại (${x.toFixed(1)}, ${z.toFixed(1)})`);
        checked++;
      }
    }
  }
  assert.ok(checked > 150);
});

test('bờ sông cao hơn mặt nước (nước không tràn ra ngoài lòng sông)', () => {
  let checked = 0;
  for (let z = -half + 1; z < half; z += 1.5) {
    for (let x = -half + 1; x < half; x += 1.5) {
      const r = gen.riverInfo(x, z);
      if (r.edge < 3.5 || r.edge > 7) continue;
      assert.ok(gen.heightAt(x, z) > r.level + 0.15, `bờ thấp tại (${x}, ${z})`);
      checked++;
    }
  }
  assert.ok(checked > 300);
});

test('đúng một thác nhỏ ở nhánh đông, tụt ≥ 1 m', () => {
  assert.equal(gen.waterfalls.length, 1);
  const f = gen.waterfalls[0];
  assert.equal(f.channel, 'nhanh-dong');
  assert.ok(f.top - f.bottom >= L.fallsMinDrop);
  assert.equal(gen.waterAt(f.x, f.z)?.kind, 'falls');
});

test('nền nhà phẳng, khô', () => {
  for (const [id, x, z, r] of L.buildingSites) {
    assert.equal(gen.waterAt(x, z), null, id);
    const h0 = gen.heightAt(x, z);
    for (let a = 0; a < 12; a++) {
      for (const k of [0.4, 0.9]) {
        const px = x + Math.cos(a) * r * k, pz = z + Math.sin(a) * r * k;
        assert.ok(Math.abs(gen.heightAt(px, pz) - h0) < 0.02, `${id} không phẳng`);
        assert.ok(slopeDeg(px, pz, 0.3) < 1, `${id} dốc`);
      }
    }
  }
});

test('khối núi đông nhiều tầng: ngưỡng tăng dần, dải đúng ngưỡng, vách chính cao dọc mép', () => {
  const M = gen.features[1];
  const th = M.thresholds;
  for (let i = 0; i < th.length; i++) {
    if (i > 0) assert.ok(th[i] > th[i - 1]);
    assert.equal(M.bandOf(th[i]), i);
    assert.equal(M.bandOf(th[i] - 1e-6), i - 1);
  }
  const heights = [];
  for (let z = -90; z <= 90; z += 6) {
    for (const x of crossings(1, th[1], z, 0, half)) {
      if (nearSite(x, z, 4)) continue;
      heights.push(forced(x, z, 1, 1) - forced(x, z, 1, 0));
    }
  }
  assert.ok(heights.length >= 25, `chỉ ${heights.length} điểm mép vách chính`);
  heights.sort((a, b) => a - b);
  assert.ok(heights[Math.floor(heights.length * 0.1)] > 12, `vách chính thấp: ${heights.slice(0, 5)}`);
});

test('tháp đá: vùng tầng cao (≥ 3) thành nhiều khối rời nhau, đỉnh cao hơn mặt núi ≥ 10 m', () => {
  const M = gen.features[1];
  const step = 2, n = Math.floor((2 * half) / step);
  const grid = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = -half + (i + 0.5) * step, z = -half + (j + 0.5) * step;
    grid[j * n + i] = M.bandOf(gen.fieldsAt(x, z)[1]) >= 3 ? 1 : 0;
  }
  // Đếm thành phần liên thông.
  const seen = new Uint8Array(n * n);
  let blobs = 0;
  for (let k = 0; k < grid.length; k++) {
    if (!grid[k] || seen[k]) continue;
    blobs++;
    const stack = [k]; seen[k] = 1;
    while (stack.length) {
      const c = stack.pop(), i = c % n, j = (c - i) / n;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = i + di, b = j + dj, q = b * n + a;
        if (a >= 0 && b >= 0 && a < n && b < n && grid[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
      }
    }
  }
  assert.ok(blobs >= 3, `chỉ ${blobs} khối tháp`);
  let tallest = 0;
  for (let k = 0; k < grid.length; k++) {
    if (!grid[k]) continue;
    const i = k % n, j = (k - i) / n, x = -half + (i + 0.5) * step, z = -half + (j + 0.5) * step;
    tallest = Math.max(tallest, gen.heightAt(x, z) - forced(x, z, 1, 2));
  }
  assert.ok(tallest >= 10, `tháp thấp: ${tallest}`);
});

test('đồi phía tây là sườn thoải: xa gờ, dốc ở quy mô 3 m có trung vị < 12°, 90% < 23°', () => {
  // Đo ở quy mô 3 m (bỏ qua gồ ghề nhỏ của mặt cỏ); chỗ gờ đá tắt thành bờ cỏ dốc hơn là chủ ý.
  const W = gen.features[0];
  const s = [];
  for (let z = -90; z <= 30; z += 2.5) {
    for (let x = -95; x <= -36; x += 2.5) {
      const f = gen.fieldsAt(x, z);
      if (f[0] <= 0.5 || f[2] > -4) continue;                          // ngoài đồi hoặc sát khối đá lẻ
      if (W.thresholds.some(t => Math.abs(f[0] - t) < 1.5)) continue;   // sát gờ
      if (gen.pathEdge(x, z) < 1.5 || gen.riverInfo(x, z).edge < 8 || nearSite(x, z, 3)) continue;
      s.push(slopeDeg(x, z, 3));
    }
  }
  assert.ok(s.length > 200, `chỉ ${s.length} điểm`);
  s.sort((a, b) => a - b);
  const q = p => s[Math.floor(s.length * p)];
  assert.ok(q(0.5) < 12, `trung vị ${q(0.5).toFixed(1)}°`);
  assert.ok(q(0.9) < 23, `90%: ${q(0.9).toFixed(1)}°`);
});

test('gờ đá đồi tây tự nhiên: ít gờ, cao thấp dọc chiều dài và có đoạn tắt hẳn (không phải tường ruộng đều)', () => {
  const W = gen.features[0];
  assert.ok(W.thresholds.length <= 5);
  assert.equal(W.kind, 'ledge');
  for (let ti = 0; ti < W.thresholds.length; ti++) {
    const drops = [];
    for (let z = -260; z <= 30; z += 4) {
      for (const x of crossings(0, W.thresholds[ti], z, -400, -20, 0.5)) {
        if (nearSite(x, z, 4)) continue;
        drops.push(forced(x, z, 0, ti) - forced(x, z, 0, ti - 1));
      }
    }
    assert.ok(drops.length > 20, `gờ ${ti}: chỉ ${drops.length} điểm`);
    const max = Math.max(...drops), min = Math.min(...drops);
    assert.ok(max >= 0.8, `gờ ${ti} quá thấp (${max})`);
    assert.ok(max <= 3.5, `gờ ${ti} quá cao (${max})`);
    assert.ok(min < 0.3 * max, `gờ ${ti} đều như tường (min ${min.toFixed(2)}, max ${max.toFixed(2)})`);
  }
});

test('đường đi: chỉ có bậc ở gờ thấp, không leo vách lớn; đường bờ đông giữ trên gờ, xa chân vách chính', () => {
  for (const p of L.paths) {
    const pts = p.points;
    let prev = null;
    for (let s = 0; s < pts.length - 1; s++) {
      const [ax, az] = pts[s], [bx, bz] = pts[s + 1];
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.2);
      for (let k = 0; k <= n; k++) {
        const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
        const h = gen.heightAt(x, z);
        if (prev !== null) assert.ok(Math.abs(h - prev) < 4.5, `${p.id}: tụt ${(h - prev).toFixed(1)} m tại (${x.toFixed(1)}, ${z.toFixed(1)})`);
        prev = h;
      }
    }
  }
  const east = L.paths.find(p => p.id === 'bo-dong');
  const mainWall = gen.features[1].thresholds[1];
  for (let s = 0; s < east.points.length - 1; s++) {
    const [ax, az] = east.points[s], [bx, bz] = east.points[s + 1];
    for (let k = 0; k <= 20; k++) {
      const x = ax + (bx - ax) * k / 20, z = az + (bz - az) * k / 20;
      const F = gen.fieldsAt(x, z)[1];
      if (F < 0) continue;
      const wall = forced(x, z, 1, 1) - forced(x, z, 1, 0);
      assert.ok(F + east.width / 2 < mainWall - wallReach(wall), `đường bờ đông chạm chân vách chính tại (${x.toFixed(1)}, ${z.toFixed(1)})`);
    }
  }
});
