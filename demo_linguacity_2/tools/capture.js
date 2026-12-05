// Chụp một điểm từ 26 góc và ghép thành một tờ ảnh để tự soát lỗi 3D:
// 8 hướng xoay (mỗi 45°) × 3 góc ngẩng (25°, 45°, 70°), cộng 1 ảnh nhìn ngang sát đất và 1 ảnh từ trên xuống.
// Ở chế độ nền hồng (?bg=pink), đếm số pixel hồng của mỗi ô để tìm chỗ thủng.

export const CAPTURE_VIEWS = [
  ...[25, 45, 70].flatMap(pitch => Array.from({ length: 8 }, (_, k) => ({ azimuth: k * 45, pitch }))),
  { azimuth: 45, pitch: 6, label: 'ngang' },
  { azimuth: 45, pitch: 89, label: 'từ trên' },
];

const isPink = (r, g, b) => r > 235 && g < 30 && b > 235;

/**
 * Chụp preset theo mọi góc. Trả { url, tiles: [{ azimuth, pitch, pink }] }.
 * render(): vẽ một khung với camera hiện tại.
 */
export function captureSheet({ renderer, view, render, preset, tileW = 300, tileH = 190, cols = 8, countPink = false }) {
  const canvas = renderer.domElement;
  const saved = view.get();
  const savedSize = { w: canvas.clientWidth, h: canvas.clientHeight };
  const rows = Math.ceil(CAPTURE_VIEWS.length / cols);
  const sheet = document.createElement('canvas');
  sheet.width = cols * tileW; sheet.height = rows * tileH;
  const ctx = sheet.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#222'; ctx.fillRect(0, 0, sheet.width, sheet.height);
  ctx.font = '13px system-ui, sans-serif';

  // Đặt kích thước canvas bằng ô ảnh (CSS + bộ đệm) để camera tính đúng tỉ lệ khung.
  const prevStyle = canvas.getAttribute('style') || '';
  canvas.style.width = `${tileW}px`; canvas.style.height = `${tileH}px`;
  const prevRatio = renderer.getPixelRatio();
  renderer.setPixelRatio(1);
  renderer.setSize(tileW, tileH, false);

  const tiles = [];
  CAPTURE_VIEWS.forEach((v, n) => {
    view.set({ ...preset, azimuth: v.azimuth, pitch: v.pitch });
    render();
    const x = (n % cols) * tileW, y = Math.floor(n / cols) * tileH;
    ctx.drawImage(canvas, x, y, tileW, tileH);
    let pink = 0;
    if (countPink) {
      const px = ctx.getImageData(x, y, tileW, tileH).data;
      for (let k = 0; k < px.length; k += 4) if (isPink(px[k], px[k + 1], px[k + 2])) pink++;
    }
    tiles.push({ azimuth: v.azimuth, pitch: v.pitch, pink });
    const label = `${v.label ?? `xoay ${v.azimuth}°`} · ngẩng ${v.pitch}°${countPink ? ` · hồng ${pink}` : ''}`;
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(x, y, ctx.measureText(label).width + 10, 18);
    ctx.fillStyle = pink ? '#ff8080' : '#fff'; ctx.fillText(label, x + 5, y + 13);
  });

  canvas.setAttribute('style', prevStyle);
  renderer.setPixelRatio(prevRatio);
  renderer.setSize(savedSize.w, savedSize.h, false);
  view.set(saved);
  render();
  return { url: sheet.toDataURL('image/png'), tiles, width: sheet.width, height: sheet.height };
}
