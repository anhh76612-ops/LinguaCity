// Mọi thông số của demo 2. Mã màu hex CHỈ được đặt trong tệp này.
// Nhóm C1–C9 khớp mục "Các cơ chế" của spec/SPEC.md. Giá trị là điểm khởi đầu, chưa duyệt.

export const MAP = {
  size: 128,    // m, bản đồ vuông tâm (0, 0)
  step: 0.5,    // m, bước lưới heightfield → 257² mẫu
  chunk: 16,    // m, cạnh một chunk → 8 × 8 chunk
  skirtDepth: -12, // m, đáy vách bao quanh mép bản đồ
};

export const PALETTE = {
  background: '#b9c9a8',
  pinkTest: '#ff00ff',
  // Cỏ (chép từ bản cũ demo_linguacity/preview/terrain.js)
  olive: '#8ea058',
  warm: '#b5ae6e',
  green: '#5d8648',
  shade: '#5e7d4c',
  // Bờ nước
  sand: '#bba070',
  below: '#58785a',
  wetShore: '#8f7a54',
  shore: '#d2c092',
  // Sườn đất, vách đất, vách đá (bản đầu; C5 sẽ tinh chỉnh)
  // Học từ MegaKit Rocks_Desert_Diffuse (CC0, Quaternius): vách đất cam nâu, vách đá là bản nhạt, bớt rực (be).
  dirtSlope: '#a07a48',
  cliffLight: '#cd9c53',
  cliff: '#ad7133',
  cliffDark: '#7e4f24',
  rockLight: '#e2d3b6',
  rock: '#bba68a',
  rockDark: '#86725e',
  // Chế độ xem ?view=slope: cỏ / sườn đất / vách đất / vách đá
  viewGrass: '#5d9a48',
  viewBlend: '#e2c23a',
  viewCliff: '#c4473a',
  viewRock: '#5b6fa8',
  // Vách bao mép bản đồ
  skirt: '#6f5a43',
  // Nước tạm (T12 sẽ thay)
  water: '#5fb3c4',
  sea: '#4fa3bd',
};

// C1. Phân loại 4 dạng mặt dốc và ép dải dốc thành tường
export const SLOPE = {
  grassMax: 28, slopeSmoothRadius: 1.5,
  bandSlope: 34, pressMin: 40, pressSoft: 4, minWallHeight: 1.2, maxBandWidth: 8,
  rockMinHeight: 3, rockChance: 0.8,
};

// C2. Vùng cỏ
export const GRASS = { facet: 0.35, toneByHeight: 0.4, patchScale: 12, patchStrength: 0.12 };

// C3. Chuyển cỏ → sườn đất → vách
export const LIP = { dirtMix: 0.9, lipWidth: 0.6, lipShadow: 0.35, blendNoise: 0.3 };

// C4. Hình khối vách
export const CLIFF = {
  lean: 5, leanVariation: 9, leanScale: 24, // độ; + nghiêng sau, 0 đứng, − ngả trước
  // Khối đá lớn: cỡ ngang (m), tỉ lệ cao/ngang, độ lồi lõm (m), độ nghiêng mặt khối, khe giữa khối (m)
  foldSpacing: 2.4, foldHeight: 1.8, foldDepth: 0.25, foldJitter: 0.5, creaseWidth: 0.35, creaseDepth: 0.12,
  dirtBlocks: 0.3, // vách đất chỉ có khối nông bằng chừng này phần của vách đá
  foldMinAngle: 130, sharpPerSegment: 2, segmentLength: 10,
  strataSpacing: 1.2, strataDepth: 0.15,
  capOverhang: 0.25, capRound: 0.5, toeFlare: 0.4,
};

// C5. Màu vách
// edgeLight: cạnh lồi sáng · creaseAO: khe lõm tối · mottle: loang kiểu nét cọ · strataContrast: vệt lớp ngang (vách đất)
export const CLIFF_COLOR = { edgeLight: 0.7, creaseAO: 0.8, mottle: 0.35, strataContrast: 0.25, faceJitter: 0.04 };

// C6. Nước
export const WATER = { sandWidth: 1.5, foamWidth: 0.4, foamOpacity: 0.6, opacity: 0.82 };

// C7. Rải MegaKit
export const SCATTER = { treeDensity: 0.02, rockDensity: 0.01, flowerDensity: 0.03, maxSlope: 22, shoreGap: 1 };

// C8. Ánh sáng và sương
export const LIGHT = {
  sunAzimuth: 312, sunElevation: 47, sunColor: '#ffebc8', sunIntensity: 2.1, // hướng nắng như bản cũ
  hemiSky: '#fff1d3', hemiGround: '#7c937c', hemiIntensity: 1.9,
  shadowMapSize: 2048, exposure: 1,
  fogColor: '#c9d6bd', fogNear: 160, fogFar: 420,
};

// C9. Cọ
export const BRUSH = { radius: 4, strength: 2, falloff: 0.7, undoDepth: 50 }; // strength: mét mỗi giây ở tâm cọ

// Camera trực giao quay quanh tâm nhìn
export const CAMERA = {
  azimuth: 45, pitch: 34, distance: 160,
  minPitch: 5, maxPitch: 89,
  minSpan: 6, maxSpan: 90,
  rotateStep: 15,            // độ mỗi lần bấm Q/E hoặc nút xoay
  dragRotateSpeed: 0.3,      // độ trên mỗi pixel kéo
};
