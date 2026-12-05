// NGUỒN DUY NHẤT cho mọi thông số hình ảnh của terrain-v2.
// Chỉ file này được phép chứa mã hex. Xem STYLE_BIBLE.md và spec/SPEC-terrain-style.md.
// Đổi giá trị ở đây thì toàn bộ cảnh đổi theo; không chép số sang file khác.

/** Bảng màu khoá (old_2 / old_4). */
export const PALETTE = Object.freeze({
  grassSun: '#C8DC64',     // đỉnh đồi, mặt đón nắng
  grassMid: '#8CD147',     // sườn trung tính
  grassShade: '#529E46',   // vùng trũng, khuất nắng
  grassLip: '#4E8F3E',     // viền cỏ bo tròn ở mép vách
  rockLit: '#BDB197',      // mặt vách đón nắng: nâu vàng ấm (đo từ ref-valley ≈ #BA9C78 sau ánh sáng)
  rockMid: '#918877',
  rockShade: '#62666A',    // mặt vách khuất, hứng ánh trời (ref ≈ #555552)
  sand: '#D9C398',         // bãi cát ven nước
  path: '#C9A774',         // đường mòn đất
  dryGrass: '#C9BB60',     // cỏ khô (old_4 ruộng, đo design-dna)
  dryGrassLight: '#DBC666',
  soil: '#8C6D46',         // ô đất canh tác
  waterShallow: '#4AD4C5',
  waterDeep: '#2488B5',
  foam: '#F5FAFC',
  leafLight: '#6AB83E',
  leafDark: '#3B7A2A',
  pine: '#2F6B3A',
  accentPink: '#F4A4C0',   // tối đa 5% khung hình
  accentMagenta: '#B8297A',
  fogNear: '#F5EEDB',      // sương vàng kem, cũng là màu chân trời
  fogFar: '#E8E2C5',
  sky: '#D8E8F0',          // đỉnh trời
  wood: '#9A7447',         // cầu gỗ, thân cây
  woodDark: '#6B4F33',
  flowerWhite: '#F7F3E8',  // hoa trắng trên bụi
});

/** Bảng màu v2 (STYLE_BIBLE mục 3c, đo design-dna 2026-12-04). Chưa nối vào cảnh web; module blockout/set-dressing sẽ dùng. */
export const PALETTE_V2 = Object.freeze({
  grassLit: '#AFBE4D',    // cỏ đón nắng (ref-iso)
  grassMid: '#739047',    // cỏ giữa (ref-iso)
  grassPale: '#D1CC86',   // cỏ nhạt / xa (ref-iso)
  grassShade: '#47653D',  // cỏ khuất, tán cây (ref-iso)
  dryGrass: '#B8B189',    // cỏ khô / đường (substance-kit)
  rockLit: '#999684',     // đá sáng (meshy-rock)
  rockMid: '#6F756D',     // đá giữa (ref-iso)
  rockShade: '#56594B',   // đá khuất (meshy-rock)
  rockEdge: '#B2AC99',    // rìa sáng (meshy-rock)
  water: '#3198B4',       // nước (ref-iso)
  waterLight: '#7FADB1',  // nước nông (ref-iso)
  sky: '#83B0C1',         // trời (substance-kit)
  skyTop: '#48A1C5',      // trời đậm (substance-kit)
  shadow: '#383E28',      // bóng (substance-kit)
  pineShade: '#546F64',   // thông khuất (substance-kit)
});

/** Màu giao diện (không phải địa hình), để HTML/CSS không chứa hex. */
export const UI = Object.freeze({
  panel: '#FAF4E5',
  panelBorder: '#D2C3A7',
  text: '#34492D',
  accent: '#4E8F3E',
});

/** Ánh sáng: nắng vàng xiên thấp. */
export const LIGHT = Object.freeze({
  sunColor: '#FFF2D6',
  sunElevationDeg: 34,     // cho phép 28–36
  sunAzimuthDeg: 240,      // nắng từ tây bắc (trên-trái khung nhìn mặc định, như ảnh chuẩn): vách đông đón nắng, bóng đổ về phía camera-phải
  sunIntensity: 2.4,
  hemiSky: '#D8E8F0',
  hemiGround: '#6E7A52',
  hemiIntensity: 1.5,      // cho phép 1.2–1.8 (đo trên render: mặt khuất phải ra xám xanh, không đen)
  exposure: 1.05,          // ACES, cho phép 1.0–1.1
  shadowNormalBias: 0.04,
  shadowRadius: 3,
});

/** Sương tuyến tính, tính theo khoảng cách camera để zoom không đổi cảm giác. */
export const FOG = Object.freeze({
  color: '#F3EBD2',
  nearFactor: 0.8,         // near = khoảng cách camera × hệ số
  farFactor: 7,            // far = khoảng cách camera × hệ số: thung lũng xa mờ dần thành lớp (như ảnh chuẩn)
  horizonBoost: 0.15,      // khi nhìn gần nằm ngang, kéo sương lại gần thêm (0 = không)
  minFar: 160,
});

/** Nền trời dạng gradient + quầng nắng (vòm bán cầu đi theo camera). */
export const SKY = Object.freeze({
  horizon: '#F6EED6',
  middle: '#ECE6CC',
  zenith: '#CFE2EE',
  sunGlow: '#FFF4D2',
  middleAt: 0.2,           // tỉ lệ độ cao vòm trời có màu middle
  glowStrength: 0.75,      // quầng nắng quanh hướng mặt trời
  glowPower: 5,
  radius: 2400,
});

/** Ngưỡng độ dốc (độ), tô màu theo từng mặt tam giác (flat shading). */
export const SLOPE = Object.freeze({
  foliageMax: 26,          // cây chỉ mọc dưới ngưỡng này
  lipMin: 36,              // 36–50: lẫn đá và viền cỏ đậm (chọn theo từng mặt, không loang màu)
  cliffMin: 50,            // dốc hơn: đá
});

/** Kiểu shading. */
export const SHADING = Object.freeze({
  style: 'smooth',         // 'smooth' = Stylized 3D (pháp tuyến + màu mượt, giữ cạnh gấp) | 'flat' = low-poly
  creaseDeg: 48,           // hai mặt lệch nhau hơn góc này thì giữ cạnh gãy (mép vách, gờ)
  grassFacet: 0.25,        // pha normal phẳng vào cỏ (semi-low-poly)
  roughnessGround: 0.9,
  roughnessWater: 0.12,
  metalness: 0,
});

/** Lưới mặt gãy low-poly: núi và vách gãy theo tam giác lưới này; mesh đất chia mỗi tam giác s×s. */
export const FACET = Object.freeze({
  size: 4,                 // cạnh ô lưới mặt gãy (m)
  jitter: 0.28,            // lệch đỉnh lưới (tỉ lệ cạnh ô)
  subdiv: Object.freeze({ mobile: 2, desktop: 3 }),
});

/** Tô màu mặt đất. */
export const TERRAIN = Object.freeze({
  sandEdge: 2.6,           // dải cát trong khoảng này tính từ mép nước
  sandAbove: 0.55,         // và thấp hơn mặt nước + giá trị này
  patchScale: 34,          // mảng cỏ vàng/xanh
  tone: 0.07,              // lệch tông ngẫu nhiên từng mặt
  forestShade: 0.4,        // cỏ dưới rừng sẫm lại
  footShade: 0.18,         // chân vách hơi tối
});

/** Vách cắt theo đường đồng mức (hàng đỉnh theo chiều cao, phồng/lõm để thành khối gãy). */
export const WALL = Object.freeze({
  rows: Object.freeze({ hills: 3, massif: Object.freeze([3, 6, 5, 5, 5]), outcrops: 4 }),
  bulge: 0.8,              // độ nhô tối đa của khối cột (m); rãnh giữa các cột nhô 0
  shoulder: Object.freeze([0.35, 1.7, 0.07]), // vai bo tròn ở mép trên: rộng = min(max, min + k × chiều cao) (m)
  batter: 0.2,             // vách nghiêng: chân nhô ra thêm 0.2 m mỗi mét chiều cao (≈ 11°) → chân rộng, đỉnh thu lại
  lump: 0.35,              // u lồi lõm của khối cột theo chiều cao (± tỉ lệ độ nhô)
  flare: 0.3,              // chân vách loe thêm ra ngoài
  sink: 0.3,               // chân vách cắm xuống đất
  rowJitter: 0.14,         // lệch độ cao hàng (tỉ lệ chiều cao hàng)
  noiseScale: 0.1,         // tần số rãnh cột (1/m): ~10 m một khối, khoảng cách không đều (toạ độ được uốn)
  grooveWarp: 0.45,        // uốn toạ độ rãnh cột → khối to nhỏ xen kẽ, không lặp đều
  batterRange: Object.freeze([0.08, 0.62]), // đổi dọc mép: gần đứng (≈85°) … sườn đá đổ (≈58°)
  styleScale: 0.022,       // tần số đổi kiểu vách dọc mép (1/m): ~45 m một đoạn
  bench: Object.freeze({ width: 2.6, drop: 0.45, minHeight: 9, at: Object.freeze([0.38, 0.6]) }), // gờ ngang giữa vách cao
  depthShade: 0.16,        // vách tối dần xuống chân (bóng khe bake vào màu)
  texScale: 16,            // texture tấm đá lặp mỗi chừng này mét (chiếu triplanar)
  texMean: 0.55,           // độ sáng trung bình của texture → texture chỉ tạo vân, màu do vertex color quyết định
  benchGrass: 0.58,        // mặt có pháp tuyến y lớn hơn mức này (gờ, sườn đổ thoải) phủ cỏ/đất
});

/** Núi xa ngoài bản đồ (nền chân trời). */
export const FAR = Object.freeze({
  from: 6,                 // bắt đầu cách mép bản đồ (m)
  corridor: Object.freeze([20, 160]), // chừa thung lũng dọc sông
  // Các dải núi xa (khoảng cách tính từ mép bản đồ): gần → thấp, nhọn, dày; xa → cao, khối lớn.
  layers: Object.freeze([
    Object.freeze({ from: 6, full: 120, until: Object.freeze([260, 420]), height: 38, scale: 110, pow: 1.1, lift: 6, ridge: 0.35, soft: 0.06 }),
    Object.freeze({ from: 140, full: 320, height: 95, scale: 210, pow: 1.15, lift: 10, ridge: 0.5, soft: 0.05 }),
    Object.freeze({ from: 380, full: 620, height: 170, scale: 340, pow: 1.05, lift: 20, ridge: 0.55, soft: 0.04 }),
  ]),
});

/** Lưới nền xa: ô to dần ra chân trời. */
export const BACKDROP = Object.freeze({
  reach: 950,
  growth: Object.freeze({ mobile: 1.22, desktop: 1.12 }),
});

/** Nước (T7). */
export const WATER = Object.freeze({
  shallowDepth: 0.15,      // từ độ sâu này bắt đầu chuyển sang màu sâu
  deepDepth: 2.2,
  alphaShallow: 0.62,
  alphaDeep: 0.93,
  foamWidth: 0.34,         // dải bọt dọc đường bờ
  foamOffset: 0.04,        // dải bọt nằm trên mặt nước chừng này
  fallFoamCount: 9,        // số khối bọt ở chân thác
});

/** Rải cây, bụi, đá. */
export const FOLIAGE = Object.freeze({
  spacing: 2.1,            // lưới thử đặt cây (m), mỗi ô một ứng viên lệch ngẫu nhiên
  density: Object.freeze({ mobile: 0.55, desktop: 1 }),
  outerRing: 46,           // rừng nền ngoài mép bản đồ, rộng chừng này (m)
  pineShare: 0.72,         // tỉ lệ thông ở rừng
  autumnShare: 0.03,       // cây điểm nhấn hồng
  pineScale: Object.freeze([1.15, 2.0]),
  roundScale: Object.freeze([1.0, 1.6]),
  bushChance: 0.5,         // ven sông, đường: tỉ lệ bụi hoa
  boulderCount: 300,
  boulderClusterChance: 0.16, // ở chân vách: tỉ lệ đặt cụm đá lớn thay vì một viên
  wallClearance: 0.9,      // cách đỉnh vách (phía trên) chừng này
  waterClearance: 1.1,
  buildingClearance: 2.6,
});

/** Ngưỡng style-check (spec: Testing Strategy → Visual). */
export const STYLE_CHECK = Object.freeze({
  hsSimilarity: 0.7,       // độ tương đồng histogram Hue–Saturation với old_2/old_4 (Bhattacharyya)
  paletteCoverage: 0.85,   // tỉ lệ pixel gần dải palette
  deltaE: 15,              // ngưỡng khoảng cách màu trên mặt phẳng a*b* (đã bỏ độ sáng)
  sampleWidth: 320,        // ảnh được thu nhỏ về bề rộng này trước khi đo
  hueBins: 24,
  satBins: 4,
});

/** Khung thế giới (đơn vị = mét game). */
export const WORLD = Object.freeze({
  size: 192,               // x, z ∈ [-96, 96]
  heightStep: 1,           // bước heightmap gameplay
  chunkSize: 32,
});

/**
 * Chế độ chỉnh địa hình (?mode=edit, SPEC-terrain-editing): mọi thứ suy ra từ heightmap.
 * Màu là khoá của PALETTE (không chứa hex ở đây).
 */
export const EDIT = Object.freeze({
  meshStep: 2,             // bước lưới hiển thị (m); heightmap vẫn 1 m. Phải chia hết WORLD.chunkSize
  grassMaxDeg: 25,         // dưới: cỏ
  rockMinDeg: 40,          // từ đây: đá (ở giữa: đất)
  blendDeg: 5,             // dải chuyển màu mượt quanh mỗi ngưỡng (±độ)
  rockFacet: 0.6,          // pha pháp tuyến mặt vào đá (cỏ dùng SHADING.grassFacet) → mặt gãy stylized
  faceTone: 0.05,          // lệch tông từng mặt (nhẹ, chỉ để lộ mặt gãy)
  goldenScale: 52,         // mảng cỏ vàng lớn (m); mảng sáng/tối nhỏ dùng TERRAIN.patchScale
  golden: 0.6,             // độ đậm cỏ vàng tối đa
  highDry: [20, 45],       // lên cao trong khoảng này: pha cỏ khô dần
  footCurv: [0.08, 0.5],   // độ lõm (laplace, 1/m) → tối chân dốc theo TERRAIN.footShade
  lipCurv: [0.08, 0.5],    // độ lồi ở mép dốc → viền cỏ sẫm (grassLip)
  minH: -10,               // giới hạn độ cao khi chỉnh (m); bản đồ seed 1 nằm trong khoảng -0.75 .. 75
  maxH: 90,
  rebuildPerFrame: 4,      // số chunk dựng lại tối đa mỗi khung hình
  rockSink: 0.35,          // phần chiều cao khối đá vùi vào đất (T3)
  tone: 0.08,              // lệch tông ngẫu nhiên từng mặt
  colors: Object.freeze({
    grass: Object.freeze(['grassSun', 'grassMid', 'grassShade']), // phẳng → gần ngưỡng đất
    dirt: Object.freeze(['path', 'soil']),                        // dốc vừa: nhạt → đậm
    rock: Object.freeze(['rockLit', 'rockMid']),
  }),
});

/** Camera orbit kiểu SimCity: xoay 360°, nghiêng từ gần nằm ngang tới thẳng đứng. */
export const CAMERA = Object.freeze({
  fovDeg: 45,
  near: 0.5,
  far: 4000,
  pitchMinDeg: 8,
  pitchMaxDeg: 90,
  distanceMin: 12,
  distanceMax: 340,
  groundMargin: 1.5,       // camera luôn cao hơn mặt đất ít nhất chừng này
  start: Object.freeze({ yawDeg: 0, pitchDeg: 19, distance: 118, target: Object.freeze([0, 0, -38]) }),
  damping: 12,             // tốc độ bám mục tiêu (1/giây), cao = nhanh
  rotateSpeedDeg: 0.32,    // độ / pixel kéo
  tiltSpeedDeg: 0.22,
  keyRotateDeg: 90,        // độ / giây khi giữ Q/E
  keyTiltDeg: 45,
  keyPanSpeed: 0.9,        // × khoảng cách / giây
  zoomStep: 1.12,          // mỗi nấc lăn chuột
  panLowPitchLimit: 4,     // ở góc thấp, một pixel dọc đi xa hơn tối đa chừng này lần
});

/** Mức chất lượng theo thiết bị (mục tiêu chính: Android WebView tầm trung). */
export const QUALITY = Object.freeze({
  mobile: Object.freeze({ shadowMapSize: 1024, maxPixelRatio: 1.5, antialias: false }),
  desktop: Object.freeze({ shadowMapSize: 2048, maxPixelRatio: 2, antialias: true }),
  shadowRangeFactor: 0.9,  // vùng bóng = khoảng cách camera × hệ số
  shadowRangeMin: 30,
  shadowRangeMax: 170,
});

// LIGHT_PRESETS — xuất từ blender/index_scene/lighting.py (module lighting-pass, 2026-12-04).
// sunFromDeg: góc trên mặt phẳng three.js (x, z): 0 = +x, 90 = +z; hướng TỚI mặt trời = (cos e·cos a, sin e, cos e·sin a).
// fog: THREE.Fog(color, near, far) dùng y nguyên (tuyến tính, cùng công thức với Blender).
// sunIntensity là đơn vị Blender (W/m²): quy đổi cường độ đèn three.js làm ở optimize-export.
export const LIGHT_PRESETS = Object.freeze({
  "golden": {
    "sunFromDeg": 240,
    "sunElevDeg": 22,
    "sunColor": "#FFCF8F",
    "sunIntensity": 5.0,
    "skyHorizon": "#E9E6D6",
    "skyTop": "#6FA9C8",
    "fog": {
      "type": "linear",
      "color": "#EFE3C6",
      "near": 85,
      "far": 168.0
    }
  },
  "day": {
    "sunFromDeg": 240,
    "sunElevDeg": 52,
    "sunColor": "#FFF0D8",
    "sunIntensity": 5.0,
    "skyHorizon": "#E9E6D6",
    "skyTop": "#6FA9C8",
    "fog": {
      "type": "linear",
      "color": "#EFE3C6",
      "near": 95,
      "far": 170.4
    }
  }
});
