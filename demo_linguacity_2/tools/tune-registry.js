// Sổ đăng ký thông số cho bảng chỉnh ?tune=1. Hàm thuần, không đụng DOM.
// Mỗi cơ chế đăng ký một nhóm: tên hằng trong tokens.js, đối tượng thông số (sửa tại chỗ) và danh sách thanh trượt.
// kind của thanh trượt: 'mesh' (phải dựng lại địa hình) | 'live' (đổi ngay, không dựng lại).

const round = (v, step) => {
  const d = Math.max(0, Math.ceil(-Math.log10(step)));
  return Number((Math.round(v / step) * step).toFixed(d));
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function createRegistry() {
  const groups = [];
  const byId = new Map();

  return {
    groups,
    /** Đăng ký một nhóm. params: [{ key, label, min, max, step, kind = 'mesh' }]. */
    group({ id, title, token, target, params }) {
      const g = { id, title, token, target, params: params.map(p => ({ kind: 'mesh', ...p })), defaults: { ...target } };
      groups.push(g);
      byId.set(id, g);
      return g;
    },
    /** Gán giá trị (kẹp trong [min, max] và làm tròn theo step). Trả thanh trượt đã đổi. */
    set(groupId, key, value) {
      const g = byId.get(groupId);
      const p = g?.params.find(q => q.key === key);
      if (!p || !Number.isFinite(Number(value))) return null;
      g.target[key] = round(clamp(Number(value), p.min, p.max), p.step);
      return p;
    },
    get(groupId, key) { return byId.get(groupId)?.target[key]; },
    /** Ảnh chụp các giá trị khác mặc định: { groupId: { key: value } }. */
    snapshot() {
      const out = {};
      for (const g of groups) for (const p of g.params)
        if (g.target[p.key] !== g.defaults[p.key]) (out[g.id] ??= {})[p.key] = g.target[p.key];
      return out;
    },
    /** Nạp ảnh chụp; bỏ qua nhóm hoặc khoá không còn tồn tại. */
    load(snapshot = {}) {
      for (const [gid, values] of Object.entries(snapshot)) for (const [k, v] of Object.entries(values ?? {})) this.set(gid, k, v);
    },
    reset() { for (const g of groups) Object.assign(g.target, g.defaults); },
    /** Đoạn mã dán thẳng vào tokens.js: mỗi nhóm một dòng `export const TÊN = { … };`. */
    toTokensSource() {
      return groups.map(g => {
        const body = Object.entries(g.target)
          .map(([k, v]) => `${k}: ${typeof v === 'string' ? `'${v}'` : v}`).join(', ');
        return `// ${g.title}\nexport const ${g.token} = { ${body} };`;
      }).join('\n\n');
    },
  };
}
