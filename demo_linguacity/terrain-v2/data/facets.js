// Lưới mặt gãy low-poly: lưới tam giác lệch ngẫu nhiên theo seed, phủ đúng vùng [−half, half]².
// - facetize(fn): biến hàm trơn thành hàm phẳng từng mặt lớn (nội suy barycentric giữa 3 đỉnh lưới).
// - Mesh đất dùng chính lưới này (mỗi tam giác chia nhỏ s×s) → mặt gãy của núi khớp đúng cạnh tam giác,
//   không có răng cưa ở sống núi.
// Đỉnh nằm trên biên không lệch, để mesh nền xa bên ngoài nối khít vào mép bản đồ.
import { seededRandom, subSeed } from './random.js';

/**
 * @param {number} seed
 * @param {{size:number, jitter:number, half:number}} opt  size: cạnh ô (m), half phải chia hết cho size.
 */
export function createFacetLattice(seed, { size, jitter, half }) {
  const rnd = seededRandom(subSeed(seed, 'facets'));
  const cells = Math.round((2 * half) / size);
  const n = cells + 1;
  const origin = -half;
  const px = new Float64Array(n * n), pz = new Float64Array(n * n);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const k = j * n + i;
      const edge = i === 0 || j === 0 || i === n - 1 || j === n - 1;
      px[k] = origin + i * size + (edge ? 0 : (rnd() * 2 - 1) * jitter * size);
      pz[k] = origin + j * size + (edge ? 0 : (rnd() * 2 - 1) * jitter * size);
    }
  }
  const diag = new Uint8Array(cells * cells);
  for (let c = 0; c < diag.length; c++) diag[c] = rnd() < 0.5 ? 1 : 0;

  /** Hai tam giác của ô (ci, cj), mỗi tam giác là 3 chỉ số đỉnh theo chiều CCW nhìn từ trên. */
  const triangles = (ci, cj) => {
    const a = cj * n + ci, b = a + 1, c = a + n, d = c + 1;
    return diag[cj * cells + ci] ? [[a, c, d], [a, d, b]] : [[a, c, b], [b, c, d]];
  };

  /** Tam giác chứa (x, z) và toạ độ barycentric, hoặc null nếu ngoài lưới. */
  function locate(x, z) {
    const ci = Math.floor((x - origin) / size), cj = Math.floor((z - origin) / size);
    for (let dj = 0; dj <= 2; dj++) {
      for (let di = 0; di <= 2; di++) {
        const ii = ci + [0, -1, 1][di], jj = cj + [0, -1, 1][dj];
        if (ii < 0 || jj < 0 || ii >= cells || jj >= cells) continue;
        for (const [a, b, c] of triangles(ii, jj)) {
          const x0 = px[a], z0 = pz[a];
          const v0x = px[b] - x0, v0z = pz[b] - z0, v1x = px[c] - x0, v1z = pz[c] - z0, v2x = x - x0, v2z = z - z0;
          const den = v0x * v1z - v1x * v0z;
          const u = (v2x * v1z - v1x * v2z) / den, v = (v0x * v2z - v2x * v0z) / den;
          if (u >= -1e-9 && v >= -1e-9 && u + v <= 1 + 1e-9) return { ids: [a, b, c], w: [1 - u - v, u, v] };
        }
      }
    }
    return null;
  }

  /** Bọc fn thành hàm phẳng từng mặt; ngoài lưới thì trả về fn gốc. */
  function facetize(fn) {
    const cache = new Float64Array(n * n).fill(NaN);
    const at = k => (Number.isNaN(cache[k]) ? (cache[k] = fn(px[k], pz[k])) : cache[k]);
    return (x, z) => {
      const hit = locate(x, z);
      if (!hit) return fn(x, z);
      return at(hit.ids[0]) * hit.w[0] + at(hit.ids[1]) * hit.w[1] + at(hit.ids[2]) * hit.w[2];
    };
  }

  /**
   * Như facetize nhưng cho hàm trả về mảng `dims` giá trị (dò tam giác một lần cho nhiều trường).
   * fn(x, z, out) ghi vào out; hàm trả về (x, z, out) → out.
   */
  function facetizeVector(fn, dims) {
    const cache = new Float64Array(n * n * dims);
    const done = new Uint8Array(n * n);
    const tmp = new Float64Array(dims);
    const at = k => {
      if (!done[k]) { fn(px[k], pz[k], tmp); cache.set(tmp, k * dims); done[k] = 1; }
      return k * dims;
    };
    return (x, z, out) => {
      const hit = locate(x, z);
      if (!hit) return fn(x, z, out);
      const a = at(hit.ids[0]), b = at(hit.ids[1]), c = at(hit.ids[2]);
      const [wa, wb, wc] = hit.w;
      for (let d = 0; d < dims; d++) out[d] = cache[a + d] * wa + cache[b + d] * wb + cache[c + d] * wc;
      return out;
    };
  }

  /** Mọi tam giác của lưới: [[a, b, c], ...] kèm ô chứa nó. */
  function allTriangles() {
    const list = [];
    for (let cj = 0; cj < cells; cj++) for (let ci = 0; ci < cells; ci++) {
      for (const t of triangles(ci, cj)) list.push({ ids: t, ci, cj });
    }
    return list;
  }

  return { n, cells, size, half, px, pz, locate, facetize, facetizeVector, allTriangles, triangles };
}
