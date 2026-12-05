// Các nhóm thanh trượt của bảng chỉnh. Mỗi cơ chế mới thêm nhóm của mình vào đây.
import { SLOPE, GRASS, LIP, CLIFF, BRUSH } from './tokens.js';

export function registerGroups(reg) {
  reg.group({ id: 'c1', title: 'C1. Cỏ / sườn đất / vách', token: 'SLOPE', target: SLOPE, params: [
    { key: 'grassMax', label: 'Dưới góc này là cỏ, trên là sườn đất (°)', min: 0, max: 60, step: 1 },
    { key: 'slopeSmoothRadius', label: 'Làm mượt vùng dốc (m)', min: 0, max: 4, step: 0.25 },
    { key: 'bandSlope', label: 'Dốc hơn góc này mới tính vào dải dốc (°)', min: 10, max: 70, step: 1 },
    { key: 'pressMin', label: 'Dải dốc trung bình hơn góc này → ép thành tường (°)', min: 15, max: 75, step: 1 },
    { key: 'pressSoft', label: 'Độ mềm ngưỡng ép (°)', min: 0.5, max: 15, step: 0.5 },
    { key: 'minWallHeight', label: 'Dải thấp hơn mức này không ép (m)', min: 0, max: 6, step: 0.1 },
    { key: 'maxBandWidth', label: 'Bề rộng dò dải tối đa mỗi phía (m)', min: 2, max: 16, step: 0.5 },
    { key: 'rockMinHeight', label: 'Tường cao từ mức này có thể là đá (m)', min: 0, max: 12, step: 0.25 },
    { key: 'rockChance', label: 'Tỉ lệ tường cao là vách đá', min: 0, max: 1, step: 0.05 },
  ] });
  reg.group({ id: 'c2', title: 'C2. Vùng cỏ', token: 'GRASS', target: GRASS, params: [
    { key: 'facet', label: 'Góc cạnh (0 mượt – 1 gãy mặt)', min: 0, max: 1, step: 0.05 },
    { key: 'toneByHeight', label: 'Đổi tông theo độ cao', min: 0, max: 1, step: 0.05 },
    { key: 'patchScale', label: 'Cỡ mảng loang (m)', min: 2, max: 40, step: 1 },
    { key: 'patchStrength', label: 'Độ đậm mảng loang', min: 0, max: 0.5, step: 0.01 },
  ] });
  reg.group({ id: 'c3', title: 'C3. Chuyển cỏ → sườn đất', token: 'LIP', target: LIP, params: [
    { key: 'dirtMix', label: 'Màu đất trên sườn dốc nhất', min: 0, max: 1, step: 0.05 },
  ] });
  reg.group({ id: 'c4', title: 'C4. Hình tường', token: 'CLIFF', target: CLIFF, params: [
    { key: 'lean', label: 'Nghiêng: + sau · 0 đứng · − ngả trước (°)', min: -15, max: 15, step: 0.5 },
    { key: 'leanVariation', label: 'Mỗi đoạn tường lệch nghiêng (°)', min: 0, max: 15, step: 0.5 },
    { key: 'leanScale', label: 'Độ dài đoạn cùng nghiêng (m)', min: 4, max: 80, step: 1 },
  ] });
  reg.group({ id: 'c9', title: 'C9. Cọ chỉnh đất', token: 'BRUSH', target: BRUSH, params: [
    { key: 'radius', label: 'Bán kính (m)', min: 1, max: 15, step: 0.5, kind: 'live' },
    { key: 'strength', label: 'Cường độ (m/giây)', min: 0.2, max: 8, step: 0.1, kind: 'live' },
    { key: 'falloff', label: 'Độ mềm mép (0 cứng – 1 mềm)', min: 0, max: 1, step: 0.05, kind: 'live' },
  ] });
}
