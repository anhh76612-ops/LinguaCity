// Bố cục "Thung lũng sông" theo ảnh chuẩn style/refs/ref-valley.webp:
//   sông uốn lượn từ chân trời phía bắc xuống, tách đôi quanh một đảo (nhánh đông có thác nhỏ giữa đá),
//   khối núi đá nhiều tầng ở phía đông (vách dựng đứng, đỉnh có rừng thông và chóp đá),
//   đồi thoải phía tây dốc dần xuống sông (vài gờ đá thấp tự nhiên), rừng và khối đá ở tiền cảnh phía nam.
// x: đông (+) / tây (−); z: nam (+, phía camera mặc định) / bắc (−). Đơn vị: mét game.
// Các polyline kéo dài ra ngoài bản đồ (±420 m) để nền xa nối tiếp cùng một địa hình.

export const LAYOUT = Object.freeze({
  name: 'thung-lung-song',

  /** Mực nước sông dọc trục bắc–nam [z, mực]: nền thung lũng bám theo mực này. */
  valleyLevel: [[-420, 7.5], [-240, 5], [-130, 3.6], [-96, 3.3], [-62, 2.9], [-34, 2.5], [-8, 1.95], [25, 0.9],
    [62, 0.6], [96, 0.4], [150, 0.2], [260, 0], [420, -0.3]],

  /** Nền thung lũng. */
  floor: {
    above: 0.85,           // nền cao hơn mực sông chừng này
    rise: 0.04,            // dâng dần theo khoảng cách tới sông (m / m)
    riseCap: 55,
    rolling: 1.4,          // gợn đồi thoải (± m), tắt dần sát sông
    rollingScale: 48,
    bump: 0.16,            // gồ ghề nhỏ (± m) → mặt cỏ gãy nhẹ dưới flat shading
    bumpScale: 3.4,
    // Gồ ghề theo vùng (không phủ đều): tắt sát bờ sông, trên đường, nền nhà; đồi tây gợn mạnh hơn.
    reliefRiver: [1.5, 9],   // nhiễu tăng dần từ … tới … m ngoài mép nước
    reliefPath: [0.4, 3],    // và từ … tới … m ngoài mép đường
    hillRolling: 0.8,        // đồi tây: gợn đồi lớn thêm tới (1 + giá trị này) lần
  },

  /** Khe rãnh xuôi dốc đồi tây về sông: polyline [x, z], cắt chữ V nông (sâu nhất ở giữa, nông dần hai đầu). */
  gullies: [
    { width: 5.5, depth: 1.6, points: [[-104, 20], [-82, 15], [-62, 20], [-44, 24], [-28, 22]] },
    { width: 4.5, depth: 1.2, points: [[-104, -45], [-84, -42], [-64, -45], [-46, -40], [-32, -38]] },
    { width: 5, depth: 1.5, points: [[-104, -90], [-80, -93], [-60, -88], [-42, -86], [-30, -83]] },
  ],
  gullyRiverFade: [2, 8],  // khe nông dần về 0 khi tới gần mép nước

  /**
   * Sông: các kênh [x, z, nửaBềRộng, mựcNước] từ bắc xuống nam. Kênh chính đi vòng phía tây đảo;
   * kênh đông tách ra ở z ≈ −34, có thác nhỏ ở z ≈ −8, nhập lại ở z ≈ 25.
   */
  rivers: [
    {
      id: 'chinh',
      points: [[-14, -420, 7.8, 7.5], [-24, -240, 7.2, 5], [-6, -130, 6.5, 3.6], [-8, -96, 6.0, 3.3], [-2, -80, 5.7, 3.1],
        [-10, -62, 5.7, 2.9], [-6, -46, 6.0, 2.7], [0, -34, 6.2, 2.5], [-8, -24, 5.7, 2.3], [-18, -14, 6.2, 2.05],
        [-22, -1, 6.8, 1.75], [-19, 12, 6.8, 1.45], [-10, 21, 6.5, 1.15], [2, 25, 6.5, 0.9], [12, 32, 6.8, 0.82],
        [16, 46, 7.0, 0.72], [11, 62, 7.3, 0.6], [15, 80, 7.5, 0.5], [9, 96, 7.8, 0.4], [-4, 150, 8.5, 0.2],
        [10, 260, 9.1, 0], [-20, 420, 10.4, -0.3]],
    },
    {
      id: 'nhanh-dong',
      points: [[0, -34, 3.9, 2.5], [8, -26, 3.6, 2.45], [12, -16, 3.4, 2.4], [13, -9.5, 3.2, 2.35], [13.6, -7, 3.4, 0.95],
        [12, 2, 3.6, 0.95], [9, 13, 3.9, 0.93], [2, 25, 4.2, 0.9]],
    },
  ],
  riverDepth: 1.15,        // độ sâu lòng sông ở tâm
  bankRaise: 1.4,          // dải bờ thấp hơn mặt nước được nâng lên trong khoảng này
  bankSlope: 0.75,         // bờ cắt qua đất cao: dốc chừng này (m / m)
  carve: [3, 7],           // vùng cắt bờ nhạt dần từ … tới … m ngoài mép nước
  fallsMinDrop: 1,         // đoạn tụt hơn mức này…
  fallsMaxLength: 8,       // …trên một đoạn ngắn hơn chừng này (m) là thác

  /**
   * Khối núi phía đông: trường F ≈ khoảng cách (m) vào trong từ đường mép trước, có nhiễu uốn lượn và
   * răng cưa thô → mép vách nhô ra / thắt lại. Mỗi tầng: mép ở F = at, mặt trên cao h.
   */
  massif: {
    front: [[-420, 70], [-240, 46], [-130, 30], [-96, 30], [-70, 28], [-40, 31], [-10, 32], [20, 33], [45, 42],
      [70, 56], [96, 70], [200, 96], [420, 130]],   // [z, x mép trước]
    warpAmp: 9, warpScale: 46,
    jagAmp: 4.2, jagScale: 8,
    tiers: [
      { at: 0, h: 3.6, slope: 0.05, bevel: 0.45, bevelWidth: 1.6 },
      { at: 21, h: 22, slope: 0.07, bevel: 1.1, bevelWidth: 2.6, apron: { height: 1.8, width: 5 } },
      { at: 42, h: 30, slope: 0.08, bevel: 1.2, bevelWidth: 2.4, apron: { height: 1.2, width: 4 }, peaks: true },
      { at: 56, h: 41, slope: 0.14, bevel: 1.4, bevelWidth: 2.4, peaks: true },     // tháp đá: mặt trên dốc dần thành chóp
      { at: 69, h: 50, slope: 0.16, bevel: 1.6, bevelWidth: 2.2, peaks: true },      // mỏm nhọn trên đỉnh tháp
    ],
    // Vách nghiêng nên chân vách lấn ra phía thấp (≈ 0.2 × chiều cao + vai + khối cột): các tầng cách nhau rộng hơn.
    soften: { at: 52, rate: 0.35 },
    towers: { scale: 38, amp: 24, on: [0.08, 0.5], from: [36, 48] },
    undulation: 0.7,
    peakHeight: 10, peakScale: 40, peakPow: 1.6, peakRidge: 0.3, peakFrom: [3, 14],
    // Đỉnh riêng (gãy mặt): [x, z, caoThêm, bánKính, dáng]. 'spire' = chóp nhọn, 'dome' = khối tròn lớn.
    // Xen kẽ đỉnh sắc với khối mềm → silhouette nhiều dáng, không đều.
    spires: [
      [92, -44, 17, 7, 'spire'], [84, -112, 22, 9, 'spire'], [112, -74, 13, 6, 'spire'], [98, 10, 12, 6, 'spire'],
      [120, -20, 11, 17, 'dome'], [104, -150, 14, 22, 'dome'], [76, -76, 7, 12, 'dome'],
    ],
  },

  /**
   * Đồi thoải phía tây (không phải ruộng bậc thang): sườn rộng dốc nhẹ xuống sông, vài gờ đá thấp lượn không đều
   * (lớp đất đá lộ ra). Trường F = độ dâng của sườn; gờ ở F = ledges[i], cao drop[i] m và đổi dọc theo gờ.
   */
  hills: {
    foot: [[-420, -70], [-200, -44], [-96, -34], [-50, -33], [-10, -36], [20, -40], [45, -52], [96, -70], [420, -110]], // [z, x chân đồi]
    gradient: 0.2,         // F tăng về phía tây (đơn vị / m)
    warpAmp: 4.5, warpScale: 44,   // mép gờ lượn rộng, không chạy song song đều
    jagAmp: 0.45, jagScale: 6,     // mép gờ hơi gồ ghề
    zoneEnd: [36, 64],     // đồi hạ dần về phía nam (nhường chỗ cho rừng tiền cảnh)
    slope: 0.45,           // mặt sườn dâng 0.45 m mỗi đơn vị F (trường trơn) → dốc ≈ 0.09, cộng nền ≈ 7°
    ledges: [2.6, 7.2, 12.6, 19],  // vị trí gờ (F), khoảng cách không đều
    drop: [1.4, 2.1, 1.7, 2.6],    // độ cao gờ tối đa (m)
    dropScale: 30, dropFade: [-0.45, 0.2],  // gờ cao thấp dọc theo chiều dài, tắt hẳn ở chỗ nhiễu thấp
    ramp: 4.4,             // chỗ gờ thấp/tắt: phần chênh trải thành dốc thoải trong chừng này đơn vị F phía trên gờ
    lipBevel: 0.22, lipWidth: 1.4,
  },

  /**
   * Khối đá lẻ (núi bàn nhỏ): [x, z, bánKính, độCao, kiểu]. Kiểu 'earth' = cao nguyên nhỏ trên đồi tây:
   * mặt trên phẳng tuyệt đối (độ cao = đất tại tâm + độCao), viền là vách đất thấp (màu đất, không phải đá).
   */
  outcrops: [
    [-68, 64, 16.9, 7.5], [-80, -74, 11.7, 10], [18.6, -6.5, 5.7, 3.4], [7.8, -9.5, 3.9, 2.2], [58, 86, 13.0, 6],
    [-72, -4, 11, 3.2, 'earth'], [-56, -60, 9, 2.6, 'earth'],
  ],
  plateauMinRise: 0.9,     // cao nguyên: mép phía dốc lên vẫn cao hơn đất xung quanh ít nhất chừng này
  outcropJag: 1.8,

  /** Đường đất [x, z]. */
  paths: [
    { id: 'doi-tay', width: 1.7, points: [[-92, -36], [-74, -33], [-58, -28], [-44, -24], [-30, -27], [-16, -29]] },
    { id: 'dao', width: 1.5, points: [[-2, -18], [-4, -8], [0, 2], [6.5, 1.6]] },
    // Bờ đông: lên gờ thấp của khối núi bằng một đoạn bậc ngắn rồi men theo gờ về phía bắc (không leo vách chính).
    { id: 'bo-dong', width: 1.7, points: [[17.5, 3], [24, 6], [30, 9], [38, 10], [42, 3], [42, -4], [38, -10], [34, -17], [34, -26], [36, -36], [38, -46], [38, -56]] },
    { id: 'nam', width: 1.6, points: [[18, 30], [26, 44], [30, 62], [26, 80], [30, 96]] },
  ],

  /** Cầu gỗ [điểm đầu, điểm cuối]. */
  bridges: [
    { id: 'cau-tay', from: [-15.5, -29.5], to: [-1.2, -18.8], width: 2.1 },
    { id: 'cau-dong', from: [6.4, 1.4], to: [17.6, 3.1], width: 2 },
  ],

  /** Nền nhà (giữ phẳng, không trồng cây): [id, x, z, bánKính]. */
  buildingSites: [['nha-dao', 0, 0, 4], ['nha-bo-dong', 26, 14, 4.5], ['nha-doi-tay', -48, -18, 3.5]],
  siteBlend: 3,            // nền nhà san phẳng, chuyển mềm ra đất xung quanh trong chừng này (m)
});
