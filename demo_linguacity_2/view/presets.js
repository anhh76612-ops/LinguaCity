// Các góc đặt sẵn, cũng là 6 điểm chụp kiểm tra. Toạ độ lấy theo các góc xem của bản cũ.
export const PRESETS = {
  overview:  { label: 'Toàn cảnh',      x: -6,    y: 1,    z: -4,     span: 46 },
  slope:     { label: 'Sườn núi tây',   x: -30,   y: 4,    z: -6,     span: 24 },
  bank:      { label: 'Vách ven suối',  x: -10.5, y: 1,    z: 0.55,   span: 14 },
  hill:      { label: 'Đồi ven suối',   x: 10.2,  y: 3.1,  z: -12.45, span: 16 },
  waterfall: { label: 'Thác đầu suối',  x: -0.7,  y: 3.45, z: -37.25, span: 16 },
  coast:     { label: 'Vịnh biển',      x: -5.7,  y: 0,    z: 17.3,   span: 18 },
};
