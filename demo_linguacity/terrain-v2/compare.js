// compare.html: render cạnh ảnh chuẩn old_2/old_4 + style-check trong trình duyệt.
// ?check=1 → tự chạy 6 preset, ghi kết quả JSON vào #result và globalThis.__styleCheck.
import { STYLE_CHECK, UI } from './style/tokens.js';
import { createTerrainScene } from './scene.js';
import { averageHistogram, hsHistogram, measure, readPixels } from './tools/style-check.js';
import { PRESETS } from './view/presets.js';

for (const [key, value] of Object.entries(UI)) document.documentElement.style.setProperty(`--ui-${key}`, value);
const params = new URLSearchParams(location.search);

const app = createTerrainScene(document.getElementById('render'), {
  seed: Number(params.get('seed') ?? 1),
  preserveDrawingBuffer: true,
});

let running = true;
function loop() {
  if (running) app.renderFrame(1 / 60);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

const loadImage = src => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.src = src;
});
const refsReady = Promise.all(['style/refs/ref-valley.webp'].map(loadImage))
  .then(images => averageHistogram(images.map(img => hsHistogram(readPixels(img)))));

/** Đặt góc nhìn ngay lập tức, render vài khung cho bóng/sương ổn định rồi đọc pixel. */
async function capture(preset) {
  running = false;
  app.rig.setView(preset.view, true);
  for (let i = 0; i < 4; i++) app.renderFrame(1 / 60);
  const pixels = readPixels(app.env.renderer.domElement);
  running = true;
  return pixels;
}

const table = document.getElementById('metrics');
const result = document.getElementById('result');

async function runCheck() {
  const reference = await refsReady;
  const rows = {};
  for (const [id, preset] of Object.entries(PRESETS)) rows[id] = { label: preset.label, ...measure(await capture(preset), reference) };
  const pass = Object.values(rows).every(r => r.pass);
  const report = { date: new Date().toISOString(), thresholds: { ...STYLE_CHECK }, pass, presets: rows, timings: app.timings };
  table.innerHTML = '<tr><th>Góc nhìn</th><th>Tương đồng HS</th><th>Trong palette</th><th></th></tr>' +
    Object.values(rows).map(r => `<tr><td>${r.label}</td><td>${r.hsSimilarity}</td><td>${(r.paletteCoverage * 100).toFixed(1)}%</td>` +
      `<td>${r.pass ? 'đạt' : 'chưa đạt'}</td></tr>`).join('');
  result.textContent = JSON.stringify(report, null, 2);
  globalThis.__styleCheck = report;
  return report;
}

// Nút preset + nút chạy kiểm tra.
const presetBar = document.getElementById('presets');
for (const [, preset] of Object.entries(PRESETS)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = preset.label;
  b.addEventListener('click', () => app.rig.setView(preset.view));
  presetBar.appendChild(b);
}
document.getElementById('run-check').addEventListener('click', runCheck);
document.getElementById('save-shots').addEventListener('click', async () => {
  for (const [id, preset] of Object.entries(PRESETS)) {
    await capture(preset);
    const link = document.createElement('a');
    link.download = `terrain-v2-${id}.png`;
    link.href = app.env.renderer.domElement.toDataURL('image/png');
    link.click();
  }
});

app.rig.setView(PRESETS[params.get('preset')]?.view ?? PRESETS.overview.view, true);
if (params.has('check')) setTimeout(runCheck, 300);

globalThis.__terrainV2 = { ...app, runCheck, capture, PRESETS };
