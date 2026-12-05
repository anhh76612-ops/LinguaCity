# Todo: terrain-style V1

Đọc kèm: [plan.md](plan.md) và [STYLE_BIBLE](../terrain-v2/style/STYLE_BIBLE.md).

Lệnh chung:
```
node demo_linguacity/terrain-v2/build.cjs
node --test "demo_linguacity/terrain-v2/tests/*.test.cjs"
```

- [x] **T1: Khung, tokens, camera, môi trường** (xong 2026-12-03; xem: `.claude/launch.json` → `demo-static`, http://localhost:5180/terrain-v2/index.html?debug=1)
  - Acceptance:
    - `index.html` mở được và hiện một mặt phẳng thử;
    - có `tokens.js` chứa đủ PALETTE / LIGHT / FOG / SLOPE / SHADING / CAMERA / QUALITY;
    - camera xoay 360°, pitch 8–90°, zoom/pan bằng chuột, cảm ứng và phím;
    - có nắng, hemisphere, trời gradient và sương lấy từ tokens.
  - Verify:
    - test `tokens-lint` (không có hex ngoài tokens);
    - test `camera` (clamp pitch, không lật ở 90°);
    - mở trang trong browser pane để thử xoay.
  - Files: `style/tokens.js`, `view/camera.js`, `view/environment.js`, `main.js`, `index.html`, `build.cjs`, `tests/tokens-lint.test.cjs`, `tests/camera.test.cjs`

- [x] **T2: Heightmap** (xong 2026-12-03)
  - Acceptance:
    - `Heightmap` (Float32Array 257²) có `sample` (bilinear), `normal`, `slopeDeg`, `set`, `chunkOf`, `dirtyChunks`.
  - Verify: test với mặt nghiêng đã biết thì slope đúng ±0.5°.
  - Files: `data/heightmap.js`, `tests/heightmap.test.cjs`

- [x] **T3: Bố cục demo và sinh địa hình** (xong 2026-12-03; xem `index.html?view=heightmap` (mặc định), `?seed=2` để đổi seed)
  - Ghi chú: khu bậc thềm dời sang sườn đông-bắc (x 16.5–23.5, z −25…−18.5), vì chỗ cũ sát khúc sông bị phép cắt bờ khoét mất. Có thêm `buildingSites` (21 vị trí nhà của demo cũ) để test nền phẳng.
  - Acceptance:
    - `layout-demo.js` chứa đường sông, bờ biển, thác, mực biển, vùng thị trấn, ≥ 3 cao nguyên vách và 1 khu bậc thềm;
    - `generate(seed)` tất định;
    - lòng sông thấp hơn mặt nước;
    - nền thị trấn dốc < 3°;
    - có ≥ 3 vùng dốc > 45°.
  - Verify: `tests/generate.test.cjs`.
  - Files: `data/layout-demo.js`, `data/generate.js`, `tests/generate.test.cjs`

- [x] **T4: Ground mesh** (xong 2026-12-03; 16 chunk + vách mép diorama; ghi chú: viền 'lip' đậm dần theo độ dốc 28→45° để bờ sông không răng cưa)
  - Acceptance:
    - có `classifySurface` (grass/lip/sand/path/cliff);
    - màu cỏ chuyển theo độ cao và hướng nắng;
    - AO bake ở vùng trũng và chân vách;
    - normal semi-facet 0.25;
    - bỏ tam giác vách;
    - chia 16 chunk.
  - Verify:
    - test phân loại và test không còn tam giác > 45°;
    - chụp ảnh toàn cảnh.
  - Files: `mesh/ground-mesh.js`, `mesh/surface.js`, `tests/ground.test.cjs`, `main.js`

- [x] **T5: compare.html + style-check trong trình duyệt** (Checkpoint B) (xong 2026-12-03; baseline trong `terrain-v2/baseline/`; palette đạt, HS chưa đạt — xem mục "Câu hỏi mở" bên dưới)
  - Acceptance:
    - 6 preset camera (toàn cảnh, ven sông, vách/thác, thị trấn, nằm ngang, top-down);
    - render đặt cạnh old_2 / old_4;
    - `?check=1` xuất JSON gồm độ tương đồng HS và % pixel trong palette.
  - Verify: chạy trong browser pane, lưu JSON và ảnh vào `terrain-v2/baseline/`.
  - Files: `compare.html`, `tools/style-check.js`, `view/presets.js`

- [x] **T6: Vách đá faceted** (xong 2026-12-03; ~590 cột + ~210 đá tảng. Lệch so với kế hoạch: đặt cột kiểu Poisson trên vùng dốc thay vì marching squares, đỉnh cột bám mặt dốc ở mép trên (bậc so le kiểu bazan); talus là khối 12 mặt mới thay `models/rocks.js` (hex cứng); test đỉnh ≤ đất xung quanh + 0.25)
  - Acceptance:
    - marching squares trên mặt nạ dốc;
    - mặt cột flat shading rộng 0.6–1.6, nghiêng 75–90°;
    - mép trên khớp cỏ trong sai số 0.05;
    - viền cỏ đậm bo tròn;
    - talus là đá từ `models/rocks.js`, màu lấy từ tokens.
  - Verify: `tests/cliff.test.cjs` và ảnh preset "vách/thác".
  - Files: `mesh/cliff-mesh.js`, `mesh/contour.js`, `tests/cliff.test.cjs`, `main.js`

- [x] **T7: Nước, bọt, thác** (Checkpoint C: bạn duyệt) (xong 2026-12-03; tấm thác sinh tự nhiên từ mực nước dốc của đoạn sông rơi; biển kéo dài 900 m ngoài bản đồ; bỏ bọt hai bên tấm thác)
  - Acceptance:
    - nước màu theo độ sâu, roughness 0.12;
    - mọi đường bờ có dải bọt;
    - có dải cát;
    - có thác tại chỗ sông cắt vách, bọt ở chân thác.
  - Verify: `tests/water.test.cjs` (độ phủ bọt 100% đường bờ) và ảnh "ven sông".
  - Files: `mesh/water-mesh.js`, `tests/water.test.cjs`, `main.js`

- [x] **T8: Rải cây, đá, hoa** (xong 2026-12-03; ~900 cây, 5 InstancedMesh. Lệch: cây là mô hình mới đơn giản (thông = 3 nón, cây tròn = 3 khối 20 mặt) vì `models/trees.js` có hex cứng và nhiều mesh/cây; độ che phủ ~16% (≤ 50%))
  - Acceptance:
    - cụm 3–7 cây, chỉ ở chỗ dốc < 25°, không mọc dưới nước hay trên vách;
    - ≥ 50% cỏ để trống;
    - hoa ≤ 5%;
    - InstancedMesh với mô hình từ `models/trees.js`, màu tokens.
  - Verify: `tests/foliage.test.cjs` và style-check.
  - Files: `scatter/foliage.js`, `scatter/instancing.js`, `tests/foliage.test.cjs`, `main.js`

- [ ] **T9: Thị trấn, cầu, đường mòn tĩnh**
  - Acceptance:
    - nhà đặt trên nền phẳng theo bố cục demo;
    - cầu gỗ qua sông;
    - đường mòn là lớp màu `path` trong ground.
  - Verify: ảnh preset "thị trấn" so với `layout-image.png`.
  - Files: `scatter/town.js`, `data/layout-demo.js`, `main.js`
  - Hỏi bạn trước: dùng lại model nhà cũ hay không (Open Question 3).

- [ ] **T10: Hiệu năng mobile** (Checkpoint D)
  - Acceptance:
    - có quality tier;
    - < 150 draw call;
    - ≥ 30 fps khi CPU chậm 4× ở viewport mobile;
    - đạt mọi Success Criteria của spec;
    - lưu baseline.
  - Verify: overlay `?debug=1` và style-check ở cả 6 preset.
  - Files: `view/quality.js`, `main.js`, `spec/SPEC-terrain-style.md` (ghi lại kết quả)


## Câu hỏi mở sau T8 (2026-12-03)
- Style-check: % pixel trong palette đạt (0.87–0.95 ≥ 0.85) nhưng tương đồng HS 0.45–0.65 < 0.7 ở cả 6 góc.
  Đo histogram: ảnh chuẩn ấm hơn (old_4 có 59% pixel hue 30–60°, render chỉ 5–21%) và ít bão hoà hơn
  (pixel bão hoà ≥ 75%: chuẩn ≈ 0–1%, render 6–34%). Đổi ánh sáng/exposure chỉ thay HS ±0.02 → cần quyết về bảng màu
  hoặc ngưỡng (đổi palette cần hỏi trước theo spec).

## Giai đoạn 2 (kế hoạch đã duyệt 2026-12-03: địa hình khối, vách liền, lớp bề mặt, cây từ model có sẵn)
- [x] **B0: Skill, ảnh chuẩn, đo màu.** Đã cài design-dna và motion-design. Đã thêm `ref-iso.png`; số đo nằm trong `style/dna/` và Bible mục 6. Đã thêm token `dryGrass`.
  - **Còn chờ bạn:** lưu `ref-landforms.png` vào `style/refs/`; duyệt việc đổi tông `grass*` (cỏ đang bão hoà hơn chuẩn).
- [x] **B1: Lưới mặt gãy và dạng địa hình có tên** (`data/facets.js`, `data/landforms.js`).
  - Có peak, ridge (chân trời 3 phía) và hill.
  - Đá được tô theo từng mặt gãy, mặt dốc chuyển sang flat shading.
- [x] **B2: Vách đá khối liền** (`mesh/cliff-wall.js`), thay cột đá. Đã xoá `cliff-mesh.js` và test của nó.
  - Mặt gãy rộng 1.8–3.4 m, 5 hàng đỉnh, có sống lồi lõm, mũ cỏ bo tròn, đá tảng ở chân vách.
  - Fog chỉnh lại thành near 1.05 / far 3.2 để vách tầm trung không bị bạc màu.
  - Ảnh chụp: `terrain-v2/baseline/phase2-B2-*.png`. **Chờ bạn duyệt.**
- [ ] B3: Lớp bề mặt (cỏ, cỏ khô, đất, đá vụn) và gồ ghề hình ảnh.
- [ ] B4: Chi tiết rải gần camera.
- [ ] B5: Cây từ `models/trees.js` (thêm tuỳ chọn, bake, instancing) và gió.
- [ ] B6: Test, style-check, `spec/city-web-integration.md`.

## v3 "Thung lũng sông" (2026-12-03, thay B1–B2 theo yêu cầu "làm giống ảnh 3")
- [x] **Địa hình bậc bằng cắt marching-triangles** (`mesh/terrain-mesh.js`). Thay `cliff-wall.js`, `landforms.js`, `ground-mesh.js`, `surface.js`.
  - Có 3 feature: đồi tây, khối núi đông, khối đá lẻ.
  - Vách được dựng ở từng ngưỡng.
  - Đầu mút đường cắt tính theo thứ tự cố định, nên khớp từng bit.
  - Cột vách phình theo phân giác pháp tuyến hai đoạn kề nhau.
  - Mép bản đồ ghép với nền xa không còn nứt chữ T.
  - Vật liệu vẽ hai mặt. Phép thử nền hồng cho 0 khe hở.
- [x] **Vách nghiêng, vai bo tròn, khối cột lồi lõm, chân loe bám đất** (`mesh/wall-profile.js`, dùng chung cho rải cây). Tháp đá tầng 3–4 có mỏm nhọn.
- [x] **Đồi phía tây là sườn thoải** với vài gờ đá thấp tự nhiên, không phải ruộng bậc thang (theo góp ý của bạn).
- [x] **Đường bờ đông** đi dọc gờ thấp, không leo vách chính. Nền nhà được san phẳng (`siteBlend`). Thác chỉ tính đoạn ngắn.
- [x] **Góc nhìn mặc định giống ảnh 3.** Sương dài, núi xa cao hơn, nắng tây bắc, màu đá đo từ `ref-valley.webp`.
- [x] **Test viết lại:**
  - `generate`, `water`, `foliage`, `heightmap`;
  - mới: `terrain-mesh`, `noise-facets`;
  - tổng 45/45 pass.
- [ ] Thời gian dựng: desktop khoảng 2.2 s (mesh địa hình 1.66 s), mobile khoảng 1.7 s. Cần đo trên điện thoại thật; có thể chuyển sang web worker.
- [ ] Chạy style-check theo ảnh chuẩn mới (`compare.html?check=1`, đã trỏ sang `ref-valley.webp`) và lưu baseline.

