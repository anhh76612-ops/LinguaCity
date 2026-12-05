# Spec: demo_linguacity_2 — Bản đồ 3D stylized chỉnh sửa được — V1

Status: approved (2026-12-05) · Kế hoạch: [tasks/plan.md](../tasks/plan.md)

## Objective

**Làm gì.** Tạo demo thứ hai `demo_linguacity_2/`. Demo dựng bản đồ thung lũng 3D phong cách stylized: cỏ, vách đá, sông, thác, biển, cây, đá lẻ và hoa. Cả người chơi lẫn nhà thiết kế đều sửa được địa hình.

**Vì sao làm lại.** `demo_linguacity/index.html` làm mượt địa hình rất tốt và đã có cọ chỉnh đất, nhưng chỗ nào cũng mượt như nhau, nên sườn dốc không thành vách. Đích nhắm là ảnh `D:\Demo_1.png` và `D:\Demo_2.png`.

**Nguyên tắc.** Địa hình là **một mesh liền** dựng từ **một heightfield**, giống `index.html` hiện tại. Vách không phải asset ghép vào. Vách chỉ là phần mesh ở chỗ dốc, được dựng và tô khác đi. Khi sửa đất, cỏ, vách, cây và nước cập nhật theo.

**Người dùng:**
- **Người chơi:** dùng cọ trên web để nâng, hạ, làm phẳng, làm mượt.
- **Nhà thiết kế (bạn):** nặn đất trong Blender, xuất heightmap, web nạp vào và sửa tiếp bằng cọ được.
- **Người duyệt (bạn):** chỉnh từng cơ chế bằng thanh trượt. Cuối mỗi bước, bạn tự kiểm tra bằng cách chơi thử trên trình duyệt và xem bản đồ trong Blender. Ảnh chụp chỉ để mình tự kiểm tra.

## Quyết định đã chốt (2026-12-05)

| Câu hỏi | Quyết định |
|---|---|
| Ngưỡng dốc | Tách thành từng cơ chế riêng, mỗi cơ chế có thông số bạn chỉnh trực tiếp (mục **Các cơ chế**) |
| Góc cạnh của vùng cỏ | Mình chọn: giữ một chút góc cạnh như Demo_1/2, có thanh trượt `facet` từ 0 (mượt hẳn) đến 1 |
| Test | Mình viết và chạy test |
| Blender | Hai chiều. Web xuất bản đồ ra `.glb` để bạn xem trong Blender. Nếu muốn, bạn nặn lại hình đất trong Blender rồi xuất PNG 16-bit (ô 0,5 m, cùng lưới với web) về web; web tự sinh vách và cỏ |
| Cách duyệt | Bạn chơi thử trên trình duyệt và xem trong Blender. Ảnh chụp nhiều góc chỉ để mình tự kiểm tra trước khi báo xong |
| Nếp gấp vách | Góc giữa hai mặt kề nhau ≥ 130°. Tối đa 2 góc nhỏ hơn ngưỡng (gọi là góc gắt) trên một đoạn vách, và chỉ khi thật cần |
| Kích thước bản đồ | Giữ như bản cũ |
| Code | Viết mới trong `demo_linguacity_2/`. Thuật toán bản cũ chỉ để tham khảo, không import chéo |
| Asset MegaKit | Dùng nguyên hình, chỉ tinh chỉnh tông màu chung |
| Camera | Trực giao, nhìn xiên, xoay 360° |
| Mặt dốc | 4 dạng: cỏ / sườn đất / vách đất / vách đá. Dải quá dốc bị ép thành tường 75–95°, tường có 3 kiểu nghiêng (sau, đứng, ngả trước). Vách đá cao ≥ 3 m; vách đất cao tuỳ ý |

## Các cơ chế

Mỗi cơ chế làm một việc và có thể **xem riêng** (chế độ debug) và **chỉnh riêng** (nhóm thanh trượt trong bảng `?tune=1`). Mọi thông số nằm trong `style/tokens.js`. Bảng chỉnh có nút **Xuất thông số** để chép giá trị đã duyệt vào `tokens.js`. Giá trị mặc định dưới đây là điểm khởi đầu, chưa phải giá trị đã duyệt.

### Mô hình 4 dạng mặt dốc (chốt 2026-12-05)
Mỗi mặt dốc thuộc một trong bốn dạng:

| Dạng | Khi nào | Hình | Màu |
|---|---|---|---|
| **Cỏ** | độ dốc < `grassMax` | giữ nguyên heightfield, mượt | cỏ (C2) |
| **Sườn đất** | `grassMax` ≤ độ dốc, và dải dốc chưa đủ để ép | giữ nguyên heightfield, góc cạnh | đất pha cỏ |
| **Vách đất** | dải dốc bị ép, chiều cao bất kỳ | tường 75–95° | đất (C5) |
| **Vách đá** | dải dốc bị ép, cao ≥ `rockMinHeight` (3 m) | tường 75–95°, có nếp gấp (C4) | đá (C5) |

**Ép dải dốc thành tường.** Một *dải dốc* là vùng liền dốc hơn `bandSlope`, đi theo hướng xuống dốc từ mép trên (`hTop`) tới chân (`hBottom`). Dải có độ dốc trung bình ≥ `pressMin` và cao ≥ `minWallHeight` thì bị ép:
- mọi đỉnh trong dải **giữ nguyên độ cao**, chỉ **dịch ngang** theo hướng dốc về một đường tường đặt ở độ cao giữa dải `hm = (hTop + hBottom)/2`;
- vị trí đích = điểm tường tại `hm` − hướng xuống dốc × (h − hm) × tan(`lean`). `lean` > 0: nghiêng sau (đỉnh lùi vào); 0: đứng; < 0: ngả ra trước (một mặt thẳng nghiêng ngược lại, không phải mỏm nhô);
- phần trên dải thành phần kéo dài của mặt phẳng trên, phần dưới thành phần kéo dài của mặt phẳng dưới;
- mặt cắt ngang luôn đi xuống đơn điệu theo độ cao, nên tường không tự cắt kể cả khi ngả trước;
- mức ép tăng dần quanh `pressMin` (khoảng `pressSoft`), nên khi cọ tường mọc dần, không nhảy.

Heightfield (dữ liệu gameplay) không đổi: ép chỉ là cách dựng mesh hiển thị. Ô thuộc dải bị ép không cho xây.

Lý do chọn dịch ngang thay vì đổi độ cao từng ô: đổi độ cao trên lưới 0,5 m cho ra bậc thang răng cưa, và không làm được tường ngả trước. Dịch ngang giữ đủ số hàng đỉnh cho mặt tường, nên còn chỗ cho nếp gấp.

### C1. Phân loại và ép dải dốc
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `grassMax` | 28° | Dưới góc này là cỏ; trên là sườn đất |
| `slopeSmoothRadius` | 1.5 m | Làm mượt độ dốc trước khi phân loại, để vùng liền mảng |
| `bandSlope` | 34° | Dốc hơn góc này mới tính là một phần của dải dốc |
| `pressMin` | 40° | Dải có độ dốc trung bình trên góc này thì bị ép thành tường |
| `pressSoft` | 4° | Độ rộng vùng ép tăng dần quanh `pressMin` |
| `minWallHeight` | 1.2 m | Dải thấp hơn mức này không ép, để sườn đất |
| `maxBandWidth` | 8 m | Giới hạn tìm mép dải mỗi phía (giữ chi phí khi cọ) |
| `rockMinHeight` | 3 m | Tường cao từ mức này trở lên có thể là vách đá |
| `rockChance` | 0.8 | Tỉ lệ tường đủ cao thành vách đá (theo nhiễu vị trí; phần còn lại là vách đất cao) |

Xem riêng: `?view=slope` tô 4 dạng: cỏ, sườn đất, vách đất, vách đá.

### C2. Bóng và màu vùng cỏ
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `facet` | 0.35 | 0 = mượt hẳn, 1 = góc cạnh hoàn toàn |
| `grassTones` | 3 tông xanh vàng → ô liu | Bảng màu cỏ |
| `toneByHeight` | 0.4 | Mức đổi tông theo độ cao |
| `patchScale`, `patchStrength` | 12 m, 0.12 | Mảng màu lớn loang trên cỏ như Demo_1 |

### C3. Chuyển cỏ → sườn đất → vách
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `dirtMix` | 0.65 | Sườn đất dốc nhất có bao nhiêu phần màu đất (còn lại là cỏ) |
| `lipWidth` | 0.6 m | Độ rộng dải đất rêu ngay dưới mép cỏ của vách |
| `lipShadow` | 0.35 | Độ tối của đường bóng dưới mép cỏ |
| `blendNoise` | 0.3 | Độ răng cưa tự nhiên của ranh giới cỏ / sườn đất |

Mặt nào sau khi ép còn phẳng (độ dốc < `grassMax`) thì tô cỏ, kể cả khi đỉnh của nó nằm ở mép tường; nhờ vậy mép trên tường sắc như Demo_1.

### C4. Hình khối tường
Mọi biến dạng là **hàm của vị trí** (và của dải dốc mà đỉnh thuộc về). Hai chunk kề nhau tính cùng một đỉnh ra cùng một kết quả, nên mesh vẫn liền.

| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `lean` | 5° | Hướng nghiêng chung: + nghiêng sau, 0 đứng, − ngả trước (tường 75–95° ứng với −5…15°) |
| `leanVariation` | 9° | Mỗi đoạn tường lệch hướng nghiêng một chút, để có đủ 3 kiểu trên cùng bản đồ |
| `leanScale` | 24 m | Độ dài đoạn tường có cùng hướng nghiêng |
| `foldSpacing`, `foldDepth`, `foldJitter` | 1.8 m, 0.35 m, 0.5 | Nếp gấp dọc của vách đá: khoảng cách, độ sâu, độ lộn xộn |
| `foldMinAngle` | 130° | Góc nhỏ nhất giữa hai mặt vách kề nhau, đo tại cạnh gấp dọc |
| `sharpPerSegment`, `segmentLength` | 2, 10 m | Số góc gắt (< `foldMinAngle`) tối đa trên mỗi đoạn vách dài `segmentLength` |
| `strataSpacing`, `strataDepth` | 1.2 m, 0.15 m | Bậc vỡ ngang theo lớp (vách đá) |
| `capOverhang`, `capRound` | 0.25 m, 0.5 | Viền cỏ mép trên: độ nhô ra, độ bo |
| `toeFlare` | 0.4 m | Chân vách loe ra, bám đất |

**Luật góc nếp gấp** (làm rõ 2026-12-05 theo ảnh minh hoạ của bạn).
- **Đo ở đâu:** tại mỗi cạnh gấp **chạy dọc** từ chân lên đỉnh vách, lấy hai mặt vách hai bên cạnh đó. Cắt ngang vách bằng một mặt phẳng nằm ngang, hai mặt thành hai đoạn thẳng; góc giữa hai đoạn là góc cần đo.
- **Ngưỡng:** góc đó ≥ `foldMinAngle` (130°) ở **cả phía đá lẫn phía không khí**. Mỗi chỗ gấp chỉ được bẻ lệch tối đa 50° so với vách thẳng (180°). Cấm răng cưa nhọn kiểu lăng trụ (góc 40–90°).
- **Ngoại lệ:** tối đa `sharpPerSegment` (2) góc gắt hơn trên mỗi `segmentLength` (10 m), chỉ khi thật cần (góc ngoặt của cả bức vách, mỏm đá).
- **Cách giữ luật:** nếp nào tạo góc gắt hơn ngưỡng thì được làm nông lại cho tới khi đạt.
- **Không tính:** cạnh nằm ngang ở mép trên và chân vách (do `capRound`, `toeFlare` làm mềm).

Xem riêng: `?view=cliff` tắt màu, chỉ hiện khối xám để soi hình.

### C5. Màu sườn đất, vách đất, vách đá
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `dirtTones` | nâu đất → be ấm | Bảng màu sườn đất và vách đất |
| `rockTones` | xám be → xám nâu | Bảng màu vách đá |
| `baseDark`, `topLight` | 0.25, 0.15 | Chân tối, đỉnh sáng |
| `strataContrast` | 0.12 | Độ đậm vân lớp ngang |
| `creaseAO` | 0.3 | Độ tối trong khe nếp gấp (tính sẵn vào màu đỉnh) |
| `faceJitter` | 0.06 | Mỗi mặt lệch màu nhẹ, giống Demo_1 |

### C6. Nước, bờ và thác
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `waterLevel` | theo bố cục cũ | Mực nước sông và biển |
| `sandWidth` | 1.5 m | Bãi cát dọc bờ |
| `depthColors` | xanh nhạt → xanh đậm | Màu theo độ sâu |
| `foamWidth`, `foamOpacity` | 0.4 m, 0.6 | Dải bọt ở bờ |
| `fallFoam` | 1 | Bọt và vệt chảy ở thác |

### C7. Rải cây, đá lẻ, hoa (MegaKit)
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `treeDensity`, `clusterSize` | 0.02/m², 3–7 | Mật độ và kích thước cụm cây |
| `rockDensity`, `flowerDensity` | 0.01, 0.03 /m² | Đá lẻ và hoa |
| `maxSlope` | 22° | Không mọc ở chỗ dốc hơn |
| `shoreGap` | 1 m | Khoảng cách tối thiểu tới mép nước |
| `scaleRange` | 0.8–1.2 | Biến thiên kích thước |
| `clearCore` | bật | Chừa trống vùng lõi thung lũng cho thị trấn sau này |

### C8. Ánh sáng và sương
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `sunAzimuth`, `sunElevation` | 135°, 40° | Hướng nắng |
| `sunColor`, `sunIntensity` | vàng ấm, 2.2 | Màu và độ mạnh của nắng |
| `hemiSky`, `hemiGround`, `hemiIntensity` | — | Ánh nền |
| `shadowSoftness` | 2 | Độ mềm của bóng |
| `fogNear`, `fogFar`, `fogColor` | — | Sương xa |

### C9. Cọ chỉnh địa hình
| Thông số | Mặc định | Tác dụng |
|---|---|---|
| `mode` | nâng | nâng / hạ / làm phẳng / làm mượt |
| `radius`, `strength`, `falloff` | 4 m, 0.5, mềm | Bán kính, cường độ, độ mềm mép cọ |
| `undoDepth` | 50 | Số bước hoàn tác |

Sau mỗi nét cọ, chỉ dựng lại các chunk bị ảnh hưởng, rồi chạy lại C1–C7 trên các chunk đó.

### C10. Trao đổi với Blender (hai chiều)
- **Web → Blender (để xem):** nút **Xuất .glb** trên trang xuất toàn bộ bản đồ hiện tại, gồm cả phần đã cọ, vách, nước và cây. Bạn mở file trong Blender để soi mọi góc.
- **Blender → Web (tuỳ chọn, để nặn lại đất):**
  - mình chuẩn bị sẵn `blender/terrain_sculpt.blend` chứa một tấm lưới 1 m mang hình đất hiện tại;
  - bạn dùng chế độ Sculpt (cọ Draw, Grab, Smooth, Flatten) để nâng đồi, khoét thung lũng. Chỉ cần nặn **hình đất**, không cần làm vách, màu hay cây;
  - chạy `blender/export_heightmap.py`, script này ghi PNG 16-bit kèm `heightmap.json` (thang độ cao, gốc toạ độ);
  - web nạp bằng `?map=blender` và tự sinh vách, cỏ, cây. Nếu không có file, web dùng bản đồ sinh bằng code.

## Tech Stack
- three.js (bản trong `city-web/node_modules`), ES module JS, esbuild giống `demo_linguacity/build.cjs`.
- `GLTFLoader` để nạp MegaKit.
- Blender 4.x qua MCP `blender`.
- Bảng chỉnh tự viết bằng HTML. Không thêm thư viện nếu chưa hỏi.

## Commands
```
Build:   node demo_linguacity_2/build.cjs
Test:    node --test "demo_linguacity_2/tests/*.test.cjs"
Xem:     preview_start "demo2-static"   (cổng 5181, gốc demo_linguacity_2/)
         http://localhost:5181/index.html
         http://localhost:5181/index.html?tune=1        (bảng chỉnh thông số)
         http://localhost:5181/index.html?view=slope|cliff
         http://localhost:5181/index.html?debug=1       (fps, draw call, chunk)
Chụp:    http://localhost:5181/index.html?capture=<điểm> (bộ ảnh nhiều góc, xem dưới)
Blender: chạy demo_linguacity_2/blender/export_heightmap.py trong Blender
```

## Project Structure
```
demo_linguacity_2/
  index.html, styles.css, main.js   → trang demo, thanh công cụ
  build.cjs                         → esbuild → main.bundle.js
  style/tokens.js                   → mọi thông số C1–C9 (hex chỉ nằm ở đây)
  data/heightfield.js               → lưới độ cao, sample/normal/slope, chunk bẩn
  data/layout.js                    → bố cục cũ: suối, thác, vịnh, đồi, núi
  data/import-heightmap.js          → C10
  mesh/classify.js                  → C1
  mesh/terrain-chunk.js             → dựng mesh liền 1 chunk, C2, C3
  mesh/cliff-shape.js               → C4
  mesh/cliff-color.js               → C5
  mesh/water.js                     → C6
  scatter/megakit.js, placement.js  → C7
  view/camera.js, lighting.js       → camera, C8
  edit/brush.js                     → C9
  tools/tune-panel.js               → bảng thanh trượt ?tune=1
  tools/capture.js                  → chụp bộ ảnh nhiều góc
  blender/export_heightmap.py       → C10
  tests/                            → test hàm thuần
  baseline/<bước>/                  → bộ ảnh đã duyệt
  spec/, tasks/
```

## Code Style
Hàm tính toán là hàm thuần, không gọi THREE, tất định theo seed. Comment tiếng Việt. Thông số chỉ đọc từ `tokens.js`.

```js
// mesh/classify.js — C1: trọng số "độ vách" 0..1 theo độ dốc (độ)
export function cliffWeight(slopeDeg, { grassMax, cliffMin }) {
  const t = (slopeDeg - grassMax) / (cliffMin - grassMax);
  return Math.min(1, Math.max(0, t * t * (3 - 2 * t))); // smoothstep
}
```

## Testing Strategy
**Test tự động** (mình viết và chạy, `node --test`) cho các hàm thuần:
- heightfield;
- C1 phân loại và làm mượt độ dốc;
- C4 biến dạng tất định (cùng vị trí → cùng kết quả);
- mép chunk trùng nhau từng đỉnh;
- C7 luật rải;
- C9 cọ (làm phẳng đúng cao độ, undo/redo khôi phục đúng);
- C10 đọc ghi heightmap khứ hồi.

**Kiểm tra 3D bằng bộ ảnh nhiều góc.** `tools/capture.js` quay camera quanh một điểm và ghép thành một ảnh tờ liên (contact sheet):
- 8 hướng xoay (mỗi 45°) × 3 góc ngẩng (25°, 45°, 70°) = 24 ảnh mỗi điểm;
- thêm 1 ảnh nhìn ngang sát đất và 1 ảnh từ trên xuống;
- các điểm chụp cố định: toàn cảnh, vách ven suối, đồi tây, thác, cửa biển, một vết cọ mẫu;
- ảnh dùng để mình tự soát lỗi trước khi báo xong bước. Bạn duyệt bằng cách chơi thử trên trình duyệt và mở `.glb` trong Blender.

**Test góc nếp gấp:** cắt ngang vách ở nhiều độ cao, đo góc tại mọi cạnh gấp dọc (cả hai phía). Kết quả phải ≥ `foldMinAngle`, trừ tối đa `sharpPerSegment` góc trên mỗi đoạn.

**Đo:** draw call, số tam giác, thời gian dựng lại chunk, fps (desktop và `?quality=mobile` với CPU chậm 4×).

## Boundaries
- **Luôn:**
  - một mesh liền từ một heightfield;
  - mỗi cơ chế có thông số trong `tokens.js` và có trên bảng chỉnh;
  - tự soát bằng bộ ảnh nhiều góc, rồi báo xong bước và chờ bạn thử trên trình duyệt và Blender;
  - ghi nguồn và giấy phép asset vào `assets/LICENSES.md`;
  - giữ `demo_linguacity/` nguyên vẹn.
- **Hỏi trước:**
  - thêm thư viện;
  - đổi bố cục bản đồ;
  - đổi thông số bạn đã duyệt;
  - sửa `.claude/launch.json` ngoài việc thêm `demo2-static`.
- **Không bao giờ:**
  - sửa file trong `demo_linguacity/`;
  - ghép vách bằng asset rời (fit_walls, cliff kit theo lưới ô);
  - commit khi bạn chưa yêu cầu;
  - chép hình hay tài sản từ video tham khảo.

## Success Criteria
1. Mỗi cơ chế C1–C9 có nhóm thanh trượt trên bảng `?tune=1`. Kéo thanh trượt thì cảnh đổi ngay, không cần tải lại. Nút **Xuất thông số** cho ra đoạn `tokens.js` dùng được.
2. **Vùng cỏ** có bóng mượt hoặc hơi góc cạnh theo `facet`. Ranh giới cỏ / vách không có răng cưa tam giác.
3. **Bốn dạng mặt dốc** phân biệt được bằng mắt và ở `?view=slope`. Dải quá dốc thành tường 75–95° với mặt trên và chân phẳng; có đủ 3 kiểu nghiêng trên bản đồ; tường không tự cắt (có test).
4. **Vách đá** dựng bằng flat shading, màu đá ấm, và có đủ các phần sau, mỗi phần tắt hoặc chỉnh được riêng:
   - nếp gấp dọc, góc giữa hai mặt kề nhau ≥ 130°, tối đa 2 góc gắt mỗi đoạn 10 m (có test);
   - vân lớp ngang;
   - độ nghiêng;
   - viền cỏ nhô ra ở mép trên;
   - chân loe.
5. **Mesh liền.** Mesh địa hình không thủng ở bất kỳ góc nào trong 26 góc chụp. Kiểm tra bằng nền hồng: 0 pixel hồng lọt qua ở cả 6 điểm chụp. Mép chunk trùng nhau từng đỉnh (có test).
6. **Cọ** nâng / hạ / làm phẳng / làm mượt hoạt động:
   - vách tự mọc khi kéo dốc lên;
   - vách tự thành cỏ khi làm thoải;
   - dựng lại một chunk ≤ 30 ms trên desktop;
   - undo/redo khôi phục đúng.
7. **Cây, đá, hoa MegaKit:**
   - không mọc trên vách, dưới nước hay ở chỗ dốc hơn `maxSlope`;
   - được rải lại khi đất dưới chân bị sửa;
   - không lơ lửng, không chôn quá 10% chiều cao.
8. **Nước** có bãi cát, bọt ở bờ và thác như Demo_2. Sửa đất cạnh bờ không làm đất xuyên qua mặt nước.
9. **Blender:**
   - file `.glb` xuất từ web mở được trong Blender, đúng tỷ lệ 1 đơn vị = 1 m, giữ màu;
   - sửa một ngọn đồi trong `terrain_sculpt.blend`, xuất ra, tải lại trang `?map=blender` thì thấy thay đổi, có vách tự mọc ở chỗ dốc.
10. **Hiệu năng:**
   - desktop ≥ 60 fps, ≤ 150 draw call;
   - `?quality=mobile` ≥ 30 fps khi CPU chậm 4×.
11. **Console** không có lỗi.
12. **Bạn duyệt** sau khi chơi thử trên trình duyệt và xem trong Blender, so với Demo_1/2.

## Out of Scope (Deferred → V2)
- Đường, san nền đặt nhà, nhà, thị trấn, xe, cư dân: làm sau khi phong cách bản đồ được duyệt.
- Nước tự chảy lại theo địa hình mới (đào kênh, tạo hồ). V1 giữ mặt nước theo bố cục cố định.
- Chỉnh sửa asset MegaKit.
- Chu kỳ ngày/đêm có đèn.
- Đưa vào `city-web` (TypeScript).
- Lưu bản đồ lên máy chủ. V1 chỉ có undo/redo trong phiên và xuất file.

## Open Questions
- Không còn câu hỏi chặn. Thông số mặc định ở mục **Các cơ chế** sẽ được bạn chỉnh dần qua bảng `?tune=1` ở từng bước.
