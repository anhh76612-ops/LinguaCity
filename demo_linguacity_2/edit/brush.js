// C9. Cọ chỉnh địa hình: nâng / hạ / làm phẳng / làm mượt, kèm hoàn tác theo từng nét.
// Hàm thuần trên Heightfield, không gọi THREE. Sau mỗi lần apply, các chunk bị sửa nằm trong hf.dirty.

/** Trọng số cọ theo khoảng cách: lõi cứng (1 − falloff)·r, sau đó giảm mềm về 0 ở mép. */
export function falloffWeight(d, r, falloff) {
  const t = d / r;
  if (t >= 1) return 0;
  const core = 1 - falloff;
  if (t <= core) return 1;
  const u = (t - core) / (1 - core);
  const s = 1 - u;
  return s * s * (3 - 2 * s);
}

/** Điểm tia cắt mặt đất (dò từng bước rồi chia đôi). origin, dir: [x, y, z]. Trả [x, y, z] hoặc null. */
export function pickHeightfield(hf, origin, dir, maxT = 800, step = 0.25) {
  const at = t => [origin[0] + dir[0] * t, origin[1] + dir[1] * t, origin[2] + dir[2] * t];
  const half = hf.size / 2;
  const above = p => p[1] - hf.sample(p[0], p[2]);
  let prev = 0;
  for (let t = step; t <= maxT; t += step) {
    const p = at(t);
    if (Math.abs(p[0]) > half + 1 || Math.abs(p[2]) > half + 1) { prev = t; continue; }
    if (above(p) <= 0) {
      let lo = prev, hi = t;
      for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; if (above(at(m)) > 0) lo = m; else hi = m; }
      const q = at(hi);
      return Math.abs(q[0]) <= half && Math.abs(q[2]) <= half ? q : null;
    }
    prev = t;
  }
  return null;
}

/**
 * Bộ cọ gắn với một heightfield.
 * limit(i, j, h) → h: chặn giá trị (ví dụ không cho đất nhô lên khỏi mặt nước), mặc định giữ nguyên.
 */
export function createBrush(hf, { undoDepth = 50, limit = (_i, _j, h) => h } = {}) {
  const undoStack = [], redoStack = [];
  let stroke = null;

  function write(i, j, h) {
    const k = hf.index(i, j);
    if (!stroke.before.has(k)) stroke.before.set(k, hf.data[k]);
    hf.set(i, j, limit(i, j, h));
  }

  return {
    get painting() { return !!stroke; },
    canUndo: () => undoStack.length > 0,
    canRedo: () => redoStack.length > 0,

    /** Bắt đầu một nét. Làm phẳng dùng độ cao tại điểm bắt đầu làm đích. */
    begin(mode, x, z) { stroke = { mode, target: hf.sample(x, z), before: new Map() }; },

    /** Áp cọ tại (x, z) trong dt giây. */
    apply(x, z, dt, { radius, strength, falloff }) {
      if (!stroke) return;
      const s = hf.step, r = radius;
      const ia = Math.max(0, Math.ceil((x - r - hf.origin) / s)), ib = Math.min(hf.n - 1, Math.floor((x + r - hf.origin) / s));
      const ja = Math.max(0, Math.ceil((z - r - hf.origin) / s)), jb = Math.min(hf.n - 1, Math.floor((z + r - hf.origin) / s));
      const cells = [];
      for (let j = ja; j <= jb; j++) for (let i = ia; i <= ib; i++) {
        const w = falloffWeight(Math.hypot(hf.x(i) - x, hf.z(j) - z), r, falloff);
        if (w > 0) cells.push(i, j, w);
      }
      const { mode, target } = stroke;
      if (mode === 'smooth') {
        // Tính trung bình 3 × 3 từ giá trị cũ trước, rồi mới ghi.
        const next = [];
        for (let c = 0; c < cells.length; c += 3) {
          const i = cells[c], j = cells[c + 1];
          let sum = 0;
          for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) sum += hf.get(i + a, j + b);
          const h = hf.get(i, j);
          next.push(h + (sum / 9 - h) * Math.min(1, cells[c + 2] * strength * dt * 2));
        }
        for (let c = 0, n = 0; c < cells.length; c += 3, n++) write(cells[c], cells[c + 1], next[n]);
        return;
      }
      for (let c = 0; c < cells.length; c += 3) {
        const i = cells[c], j = cells[c + 1], w = cells[c + 2], h = hf.get(i, j);
        if (mode === 'raise') write(i, j, h + strength * w * dt);
        else if (mode === 'lower') write(i, j, h - strength * w * dt);
        else if (mode === 'flatten') write(i, j, h + (target - h) * Math.min(1, w * strength * dt));
      }
    },

    /** Kết thúc nét, lưu vào lịch sử hoàn tác. Trả true nếu nét có thay đổi. */
    end() {
      if (!stroke) return false;
      const keys = [...stroke.before.keys()];
      const entry = {
        keys: Int32Array.from(keys),
        before: Float32Array.from(keys, k => stroke.before.get(k)),
        after: Float32Array.from(keys, k => hf.data[k]),
      };
      stroke = null;
      if (!keys.length) return false;
      undoStack.push(entry);
      if (undoStack.length > undoDepth) undoStack.shift();
      redoStack.length = 0;
      return true;
    },

    undo() { return move(undoStack, redoStack, 'before'); },
    redo() { return move(redoStack, undoStack, 'after'); },
  };

  function move(from, to, field) {
    const entry = from.pop();
    if (!entry) return false;
    const n = hf.n;
    entry.keys.forEach((k, m) => hf.set(k % n, Math.floor(k / n), entry[field][m]));
    to.push(entry);
    return true;
  }
}
