// Heightmap đều: nguồn dữ liệu độ cao duy nhất của terrain-v2 (thuần JS, không THREE).
// Lưới (i, j) ↔ thế giới (x, z):
//   x = -size/2 + i·step, z = -size/2 + j·step;  chỉ số mảng = j·n + i.
// Quy ước tam giác của mesh (dùng chung cho ground mesh và surfaceAt), trong mỗi ô:
//   u + v ≤ 1 → tam giác (0,0)(1,0)(0,1);  ngược lại → tam giác (1,0)(1,1)(0,1).
import { WORLD } from '../style/tokens.js';

const RAD = 180 / Math.PI;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export class Heightmap {
  constructor({ size = WORLD.size, step = WORLD.heightStep, chunkSize = WORLD.chunkSize } = {}) {
    if (size % step || size % chunkSize || chunkSize % step) throw new Error('size/step/chunkSize không chia hết');
    this.size = size;
    this.step = step;
    this.half = size / 2;
    this.n = Math.round(size / step) + 1;
    this.data = new Float32Array(this.n * this.n);
    this.chunkSize = chunkSize;
    this.chunksPerSide = size / chunkSize;
    this.chunkVerts = Math.round(chunkSize / step); // số ô lưới mỗi cạnh chunk
    this.dirty = new Set();
  }

  // ---- Toạ độ ----
  x(i) { return -this.half + i * this.step; }
  z(j) { return -this.half + j * this.step; }
  index(i, j) { return j * this.n + i; }
  inside(x, z) { return Math.abs(x) <= this.half && Math.abs(z) <= this.half; }

  // ---- Đọc / ghi theo lưới ----
  get(i, j) {
    return this.data[this.index(clamp(i, 0, this.n - 1), clamp(j, 0, this.n - 1))];
  }

  set(i, j, h) {
    this.data[this.index(i, j)] = h;
    this.markDirty(i, j);
  }

  /** Gán độ cao cho mọi đỉnh theo hàm fn(x, z). Đánh dấu toàn bộ chunk cần dựng lại. */
  fill(fn) {
    for (let j = 0; j < this.n; j++) {
      const z = this.z(j);
      for (let i = 0; i < this.n; i++) this.data[j * this.n + i] = fn(this.x(i), z);
    }
    for (let c = 0; c < this.chunksPerSide ** 2; c++) this.dirty.add(c);
    return this;
  }

  // ---- Lấy mẫu ----
  /** Độ cao nội suy song tuyến tại (x, z); ngoài biên thì kẹp vào biên. */
  sample(x, z) {
    const fi = clamp((x + this.half) / this.step, 0, this.n - 1);
    const fj = clamp((z + this.half) / this.step, 0, this.n - 1);
    const i = Math.min(this.n - 2, Math.floor(fi)), j = Math.min(this.n - 2, Math.floor(fj));
    const u = fi - i, v = fj - j;
    const h00 = this.data[j * this.n + i], h10 = this.data[j * this.n + i + 1];
    const h01 = this.data[(j + 1) * this.n + i], h11 = this.data[(j + 1) * this.n + i + 1];
    return (h00 * (1 - u) + h10 * u) * (1 - v) + (h01 * (1 - u) + h11 * u) * v;
  }

  /**
   * Độ cao chính xác trên mặt tam giác của mesh có bước meshStep (bội số của step).
   * Dùng để đặt cây, nhà, đường đúng trên bề mặt đang hiển thị.
   */
  surfaceAt(x, z, meshStep = this.step) {
    const k = Math.round(meshStep / this.step);
    const cells = (this.n - 1) / k;
    const fi = clamp((x + this.half) / meshStep, 0, cells);
    const fj = clamp((z + this.half) / meshStep, 0, cells);
    const ci = Math.min(cells - 1, Math.floor(fi)), cj = Math.min(cells - 1, Math.floor(fj));
    const u = fi - ci, v = fj - cj;
    const g = (a, b) => this.data[(b * k) * this.n + a * k];
    const h00 = g(ci, cj), h10 = g(ci + 1, cj), h01 = g(ci, cj + 1), h11 = g(ci + 1, cj + 1);
    if (u + v <= 1) return h00 + (h10 - h00) * u + (h01 - h00) * v;
    return h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }

  /** Pháp tuyến đơn vị [nx, ny, nz] bằng sai phân trung tâm trên lưới (tại đỉnh i, j). */
  normalAt(i, j) {
    const s = this.step;
    const dx = (this.get(i + 1, j) - this.get(i - 1, j)) / ((Math.min(i + 1, this.n - 1) - Math.max(i - 1, 0)) * s);
    const dz = (this.get(i, j + 1) - this.get(i, j - 1)) / ((Math.min(j + 1, this.n - 1) - Math.max(j - 1, 0)) * s);
    const len = Math.hypot(dx, 1, dz);
    return [-dx / len, 1 / len, -dz / len];
  }

  /** Độ dốc (độ) tại đỉnh lưới. */
  slopeAtVertex(i, j) {
    return Math.acos(clamp(this.normalAt(i, j)[1], -1, 1)) * RAD;
  }

  /** Pháp tuyến tại điểm bất kỳ (sai phân trên sample). */
  normal(x, z) {
    const e = this.step;
    const dx = (this.sample(x + e, z) - this.sample(x - e, z)) / (2 * e);
    const dz = (this.sample(x, z + e) - this.sample(x, z - e)) / (2 * e);
    const len = Math.hypot(dx, 1, dz);
    return [-dx / len, 1 / len, -dz / len];
  }

  /** Độ dốc (độ) tại điểm bất kỳ. */
  slopeDeg(x, z) {
    return Math.acos(clamp(this.normal(x, z)[1], -1, 1)) * RAD;
  }

  // ---- Chunk ----
  /** Chunk chứa điểm (x, z): {cx, cz, id}. */
  chunkOf(x, z) {
    const cx = clamp(Math.floor((x + this.half) / this.chunkSize), 0, this.chunksPerSide - 1);
    const cz = clamp(Math.floor((z + this.half) / this.chunkSize), 0, this.chunksPerSide - 1);
    return { cx, cz, id: cz * this.chunksPerSide + cx };
  }

  /** Khoảng đỉnh lưới (bao gồm hai đầu) của một chunk. */
  chunkRange(id) {
    const cx = id % this.chunksPerSide, cz = Math.floor(id / this.chunksPerSide), v = this.chunkVerts;
    return { i0: cx * v, i1: (cx + 1) * v, j0: cz * v, j1: (cz + 1) * v };
  }

  /**
   * Đánh dấu chunk cần dựng lại khi đỉnh (i, j) đổi. Pháp tuyến dùng đỉnh lân cận,
   * nên mọi chunk chứa (i±1, j±1) đều bị đánh dấu, kể cả chunk kề khi đỉnh nằm trên biên.
   */
  markDirty(i, j) {
    const v = this.chunkVerts, last = this.chunksPerSide - 1;
    for (let dj = -1; dj <= 1; dj++) {
      for (let di = -1; di <= 1; di++) {
        const a = i + di, b = j + dj;
        if (a < 0 || b < 0 || a >= this.n || b >= this.n) continue;
        const cxs = new Set([clamp(Math.floor(a / v), 0, last), clamp(Math.ceil(a / v) - 1, 0, last)]);
        const czs = new Set([clamp(Math.floor(b / v), 0, last), clamp(Math.ceil(b / v) - 1, 0, last)]);
        for (const cz of czs) for (const cx of cxs) this.dirty.add(cz * this.chunksPerSide + cx);
      }
    }
  }

  /** Lấy và xoá danh sách chunk cần dựng lại. */
  takeDirty() {
    const ids = [...this.dirty].sort((a, b) => a - b);
    this.dirty.clear();
    return ids;
  }

  clone() {
    const copy = new Heightmap({ size: this.size, step: this.step, chunkSize: this.chunkSize });
    copy.data.set(this.data);
    return copy;
  }

  /** Thống kê nhanh: min, max, trung bình. */
  stats() {
    let min = Infinity, max = -Infinity, sum = 0;
    for (const h of this.data) { if (h < min) min = h; if (h > max) max = h; sum += h; }
    return { min, max, mean: sum / this.data.length };
  }
}
