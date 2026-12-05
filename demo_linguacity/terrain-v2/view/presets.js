// Góc nhìn chuẩn: dùng cho nút bấm, compare.html và style-check. Toạ độ theo bố cục thung lũng (data/layout-valley.js).
export const PRESETS = Object.freeze({
  overview: { label: 'Toàn cảnh', view: { yawDeg: 0, pitchDeg: 19, distance: 118, target: [0, 0, -38] } },
  river: { label: 'Đảo và thác', view: { yawDeg: 18, pitchDeg: 36, distance: 70, target: [2, 2, -4] } },
  cliffs: { label: 'Vách núi đông', view: { yawDeg: 292, pitchDeg: 20, distance: 105, target: [40, 12, -18] } },
  hills: { label: 'Đồi phía tây', view: { yawDeg: 62, pitchDeg: 24, distance: 100, target: [-50, 6, -14] } },
  horizontal: { label: 'Nằm ngang', view: { yawDeg: 6, pitchDeg: 10, distance: 120, target: [0, 4, 0] } },
  topdown: { label: 'Từ trên xuống', view: { yawDeg: 0, pitchDeg: 90, distance: 270, target: [0, 0, 0] } },
});
