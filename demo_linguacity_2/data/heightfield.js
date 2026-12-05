// Heightfield: nguồn dữ liệu duy nhất của địa hình. Hàm thuần, không gọi THREE.
// Lưới vuông n × n mẫu, bước `step` m, tâm bản đồ ở (0, 0). Mẫu (i, j) nằm ở x = origin + i·step, z = origin + j·step.
const RAD = 180 / Math.PI;

export class Heightfield {
  constructor({ size, step, chunk }) {
    this.size = size;
    this.step = step;
    this.n = Math.round(size / step) + 1;
    this.origin = -size / 2;
    this.cellsPerChunk = Math.round(chunk / step);
    this.chunks = Math.round(size / chunk);
    this.data = new Float32Array(this.n * this.n);
    this.dirty = new Set();
    this.dirtyRect = null; // [i0, i1, j0, j1] bao các mẫu đã đổi từ lần takeDirtyRect trước
  }

  x(i) { return this.origin + i * this.step; }
  z(j) { return this.origin + j * this.step; }
  index(i, j) { return j * this.n + i; }
  inside(i, j) { return i >= 0 && j >= 0 && i < this.n && j < this.n; }

  /** Độ cao tại mẫu (i, j); ngoài lưới thì lấy mẫu mép gần nhất. */
  get(i, j) {
    const n1 = this.n - 1;
    i = i < 0 ? 0 : i > n1 ? n1 : i;
    j = j < 0 ? 0 : j > n1 ? n1 : j;
    return this.data[j * this.n + i];
  }

  /** Ghi độ cao và đánh dấu mọi chunk có đỉnh hoặc pháp tuyến bị ảnh hưởng. */
  set(i, j, value) {
    if (!this.inside(i, j)) return;
    this.data[this.index(i, j)] = value;
    this.markDirty(i, j);
  }

  /** Mẫu (i, j) ảnh hưởng pháp tuyến của các mẫu kề ±1, nên đánh dấu mọi chunk chứa (i±1, j±1). */
  markDirty(i, j) {
    const r = this.dirtyRect;
    if (!r) this.dirtyRect = [i, i, j, j];
    else { if (i < r[0]) r[0] = i; if (i > r[1]) r[1] = i; if (j < r[2]) r[2] = j; if (j > r[3]) r[3] = j; }
    const c = this.cellsPerChunk;
    // Chunk k chứa các mẫu k·c … (k+1)·c, nên chứa (v − 1) khi k ≥ ceil((v − 1)/c) − 1.
    const lo = v => Math.max(0, Math.ceil((v - 1) / c) - 1);
    const hi = v => Math.min(this.chunks - 1, Math.floor((v + 1) / c));
    for (let cz = lo(j); cz <= hi(j); cz++)
      for (let cx = lo(i); cx <= hi(i); cx++) this.dirty.add(cz * this.chunks + cx);
  }

  /** Lấy và xoá danh sách chunk bẩn (mã = cz·chunks + cx). */
  takeDirty() {
    const out = [...this.dirty].sort((a, b) => a - b);
    this.dirty.clear();
    return out;
  }

  /** Lấy và xoá khung bao các mẫu đã đổi ([i0, i1, j0, j1] hoặc null). */
  takeDirtyRect() {
    const r = this.dirtyRect;
    this.dirtyRect = null;
    return r;
  }

  /** Điền toàn bộ lưới từ hàm độ cao (x, z) → y. Mọi chunk thành bẩn. */
  fill(heightAt) {
    for (let j = 0; j < this.n; j++)
      for (let i = 0; i < this.n; i++) this.data[j * this.n + i] = heightAt(this.x(i), this.z(j));
    for (let k = 0; k < this.chunks * this.chunks; k++) this.dirty.add(k);
    this.dirtyRect = [0, this.n - 1, 0, this.n - 1];
    return this;
  }

  /** Độ cao nội suy song tuyến tại toạ độ thế giới. */
  sample(x, z) {
    const u = (x - this.origin) / this.step, v = (z - this.origin) / this.step;
    const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j;
    const a = this.get(i, j), b = this.get(i + 1, j), c = this.get(i, j + 1), d = this.get(i + 1, j + 1);
    return (a * (1 - fu) + b * fu) * (1 - fv) + (c * (1 - fu) + d * fu) * fv;
  }

  /** Pháp tuyến mượt tại mẫu (sai phân trung tâm), đã chuẩn hoá. */
  normal(i, j, out = [0, 0, 0]) {
    const s = 2 * this.step;
    const dx = (this.get(i + 1, j) - this.get(i - 1, j)) / s;
    const dz = (this.get(i, j + 1) - this.get(i, j - 1)) / s;
    const len = Math.hypot(dx, 1, dz);
    out[0] = -dx / len; out[1] = 1 / len; out[2] = -dz / len;
    return out;
  }

  /** Độ dốc tại mẫu, đơn vị độ (0 = phẳng, 90 = đứng). */
  slopeDeg(i, j) {
    return Math.acos(Math.min(1, this.normal(i, j)[1])) * RAD;
  }

  /** Phạm vi mẫu của một chunk: i0..i1, j0..j1 (bao gồm cả mép chung với chunk kề). */
  chunkRange(id) {
    const cx = id % this.chunks, cz = Math.floor(id / this.chunks), c = this.cellsPerChunk;
    return { cx, cz, i0: cx * c, i1: (cx + 1) * c, j0: cz * c, j1: (cz + 1) * c };
  }
}
