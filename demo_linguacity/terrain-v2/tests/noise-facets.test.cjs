// Nhiễu tất định (data/noise.js) và lưới mặt gãy (data/facets.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { createNoise2D, fbm, ridged, hash2 } = load('data/noise.js');
const { createFacetLattice } = load('data/facets.js');

test('nhiễu tất định theo seed + tên, trong khoảng; tên khác cho nhiễu khác', () => {
  const a = createNoise2D(1, 'x'), b = createNoise2D(1, 'x'), c = createNoise2D(1, 'y');
  let diff = 0;
  for (let k = 0; k < 300; k++) {
    const x = k * 0.37 - 40, y = k * 0.61 - 70;
    const v = a(x, y);
    assert.ok(v >= -1 && v <= 1);
    assert.equal(v, b(x, y));
    diff = Math.max(diff, Math.abs(v - c(x, y)));
    const r = ridged(a, x, y);
    assert.ok(r >= 0 && r <= 1);
    assert.ok(Math.abs(fbm(a, x, y)) <= 1);
    const h = hash2(x, y, 3);
    assert.ok(h >= 0 && h < 1);
    assert.equal(h, hash2(x, y, 3));
  }
  assert.ok(diff > 0.1);
});

const half = 24;
const lattice = createFacetLattice(7, { size: 4, jitter: 0.28, half });

test('lưới mặt gãy phủ kín hình vuông, đỉnh biên không lệch, tam giác hướng lên', () => {
  const { px, pz, n } = lattice;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    if (i && j && i < n - 1 && j < n - 1) continue;
    assert.equal(px[j * n + i], -half + i * 4);
    assert.equal(pz[j * n + i], -half + j * 4);
  }
  let area = 0;
  for (const { ids: [a, b, c] } of lattice.allTriangles()) {
    // Diện tích có dấu trên mặt xz: CCW nhìn từ trên (pháp tuyến hướng +y) → ny > 0.
    const ny = (pz[b] - pz[a]) * (px[c] - px[a]) - (px[b] - px[a]) * (pz[c] - pz[a]);
    assert.ok(ny > 0, 'tam giác phải hướng lên');
    area += ny / 2;
  }
  assert.ok(Math.abs(area - (2 * half) ** 2) < 1e-6);
});

test('facetize tuyến tính trong mỗi tam giác (mặt phẳng), khớp giá trị tại đỉnh', () => {
  const fn = (x, z) => Math.sin(x * 0.3) * 5 + z * z * 0.02;
  const flat = lattice.facetize(fn);
  const { px, pz } = lattice;
  for (const { ids: [a, b, c] } of lattice.allTriangles().slice(0, 40)) {
    for (const v of [a, b, c]) assert.ok(Math.abs(flat(px[v], pz[v]) - fn(px[v], pz[v])) < 1e-9);
    for (const [u, w] of [[0.2, 0.3], [0.5, 0.1], [0.1, 0.7]]) {
      const x = px[a] * (1 - u - w) + px[b] * u + px[c] * w, z = pz[a] * (1 - u - w) + pz[b] * u + pz[c] * w;
      const expected = fn(px[a], pz[a]) * (1 - u - w) + fn(px[b], pz[b]) * u + fn(px[c], pz[c]) * w;
      assert.ok(Math.abs(flat(x, z) - expected) < 1e-9);
    }
  }
});
