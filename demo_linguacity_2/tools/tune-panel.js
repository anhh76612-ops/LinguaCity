// Bảng thanh trượt (mở bằng nút "Chỉnh thông số" hoặc ?tune=1).
// Giá trị đã chỉnh được giữ trong trình duyệt (localStorage) để tải lại trang không mất.
// "Xuất thông số" hiện đoạn mã dán vào style/tokens.js; "Đặt lại" trả về giá trị trong tokens.js.
const STORE = 'linguacity-demo2-tune';

export function loadSaved(reg) {
  try { reg.load(JSON.parse(localStorage.getItem(STORE) || '{}')); } catch { /* bỏ qua dữ liệu hỏng */ }
}

export function mountTunePanel(reg, { onMesh, onLive, open = false }) {
  const panel = document.createElement('aside');
  panel.className = 'tune';
  panel.hidden = !open;
  panel.setAttribute('aria-label', 'Bảng chỉnh thông số');
  const inputs = [];
  let timer = 0;

  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(reg.snapshot())); } catch { /* chế độ riêng tư */ } };
  const meshLater = () => { clearTimeout(timer); timer = setTimeout(onMesh, 140); };

  const head = document.createElement('div');
  head.className = 'tune-head';
  head.innerHTML = '<strong>Chỉnh thông số</strong>';
  const exportBtn = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Xuất thông số' });
  const resetBtn = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Đặt lại' });
  head.append(exportBtn, resetBtn);
  panel.append(head);

  for (const g of reg.groups) {
    const box = document.createElement('details');
    box.open = true;
    box.innerHTML = `<summary>${g.title}</summary>`;
    for (const p of g.params) {
      const row = document.createElement('label');
      row.className = 'tune-row';
      const name = document.createElement('span');
      name.textContent = p.label;
      const range = Object.assign(document.createElement('input'), { type: 'range', min: p.min, max: p.max, step: p.step });
      const num = Object.assign(document.createElement('input'), { type: 'number', min: p.min, max: p.max, step: p.step });
      num.setAttribute('aria-label', p.label);
      const sync = () => { range.value = num.value = reg.get(g.id, p.key); };
      const change = value => {
        reg.set(g.id, p.key, value);
        sync();
        save();
        if (p.kind === 'live') onLive?.(g.id, p.key); else meshLater();
      };
      range.addEventListener('input', () => change(range.value));
      num.addEventListener('change', () => change(num.value));
      sync();
      inputs.push(sync);
      row.append(name, range, num);
      box.append(row);
    }
    panel.append(box);
  }

  const out = Object.assign(document.createElement('textarea'), { readOnly: true, hidden: true, rows: 12 });
  out.setAttribute('aria-label', 'Mã thông số để dán vào tokens.js');
  panel.append(out);
  exportBtn.addEventListener('click', async () => {
    out.value = reg.toTokensSource();
    out.hidden = false;
    out.select();
    try { await navigator.clipboard.writeText(out.value); exportBtn.textContent = 'Đã chép ✓'; } catch { exportBtn.textContent = 'Xuất thông số'; }
    setTimeout(() => { exportBtn.textContent = 'Xuất thông số'; }, 1500);
  });
  resetBtn.addEventListener('click', () => {
    reg.reset();
    save();
    inputs.forEach(f => f());
    onMesh();
    for (const g of reg.groups) for (const p of g.params) if (p.kind === 'live') onLive?.(g.id, p.key);
  });

  document.body.append(panel);
  return { panel, toggle(v = panel.hidden) { panel.hidden = !v; return !panel.hidden; } };
}
