# Todo: demo_linguacity_2 — V1

Đọc kèm [plan.md](plan.md) và [spec/SPEC.md](../spec/SPEC.md).

Lệnh chung:
```
node demo_linguacity_2/build.cjs
node --test "demo_linguacity_2/tests/*.test.cjs"
preview_start "demo2-static" → http://localhost:5181/index.html
```

Cuối mỗi việc, mình tự soát bằng bộ ảnh nhiều góc (`?capture=…`, có từ T3) và xem console. Ở mỗi checkpoint, mình báo xong và chờ bạn thử trên trình duyệt và Blender.

---

## Giai đoạn A — Nền móng

- [x] **T1: Khung trang, build, camera, launch config** (M) — xong 2026-12-05. Toán camera tách sang `view/orbit.js` để test được.
  - Acceptance:
    - `index.html` mở được, hiện một mặt phẳng thử dưới nắng và ánh nền;
    - camera trực giao, xoay 360° (chuột phải, Q/E), kéo, cuộn zoom, chụm trên cảm ứng;
    - `tokens.js` có khung nhóm C1–C9.
  - Verify:
    - `node demo_linguacity_2/build.cjs` không lỗi;
    - test `camera` (giới hạn góc ngẩng, không lật);
    - mở trong browser pane, thử xoay.
  - Files: `index.html`, `styles.css`, `main.js`, `build.cjs`, `view/camera.js`, `style/tokens.js`, `tests/load.cjs`, `tests/camera.test.cjs`, `.claude/launch.json` (thêm `demo2-static`)
  - Phụ thuộc: không

- [x] **T2: Heightfield và bố cục bản đồ cũ** (M) — xong 2026-12-05.
  - Acceptance:
    - `Heightfield` 257² (128 m, bước 0,5 m) có `get/set/sample/normal/slopeDeg` và `dirtyChunks`, chunk 16 m;
    - `layout.js` chép công thức đồi, núi, suối, thác, ghềnh, bờ biển của bản cũ. `fillFromLayout()` cho kết quả tất định;
    - lòng suối thấp hơn mặt nước; thác có độ chênh ≈ 6,4 m như bản cũ.
  - Verify: `tests/heightfield.test.cjs`, `tests/layout.test.cjs`.
  - Files: `data/heightfield.js`, `data/layout.js`, 2 file test
  - Phụ thuộc: T1

- [x] **T3: Mesh liền theo chunk, vùng cỏ mượt, công cụ chụp nhiều góc** (M) — xong 2026-12-05. Thêm sớm nước tạm (`mesh/water.js`) và vách bao mép bản đồ để xem được dáng thung lũng; màu cỏ ở `mesh/ground-color.js`. Ảnh: `baseline/A/`.
  - Acceptance:
    - 64 chunk dựng từ heightfield; pháp tuyến mượt; màu cỏ C2 cơ bản;
    - đỉnh ở mép hai chunk kề nhau trùng tuyệt đối;
    - `?capture=<điểm>` cho ra tờ ảnh 26 góc (8 hướng × 3 góc ngẩng + ngang + từ trên xuống);
    - `?bg=pink` để thử thủng.
  - Verify:
    - `tests/chunk-seam.test.cjs`;
    - tự chụp 6 điểm, 0 pixel hồng;
    - so dáng với `demo_linguacity/index.html`.
  - Files: `mesh/terrain-chunk.js`, `tools/capture.js`, `main.js`, `tests/chunk-seam.test.cjs`
  - Phụ thuộc: T2

- [x] **T4: Xuất `.glb` để xem trong Blender** (S) — xong 2026-12-05. Kiểm bằng `blender/check_glb.py` (Blender chạy ngầm): 64 chunk + vách mép + nước, màu đỉnh nối vào Base Color.
  - Acceptance:
    - nút **Xuất .glb** tải về file chứa đất (và nước, cây khi đã có), giữ màu đỉnh;
    - 1 đơn vị = 1 m, trục Y lên.
  - Verify: mình mở file trong Blender qua MCP, kiểm tra kích thước 128 m và màu.
  - Files: `tools/export-glb.js`, `index.html`, `main.js`
  - Phụ thuộc: T3

### Checkpoint A
- [x] Test xanh (17/17), build sạch, console sạch
- [ ] Bạn mở trình duyệt: thung lũng giống dáng bản cũ, xoay 360°
- [ ] Bạn mở `.glb` trong Blender

---

## Giai đoạn B — Cơ chế cỏ / vách và cọ

- [x] **T5: Phân loại dốc C1, vách flat shading, `?view=slope`** (M) — xong 2026-12-05. Màu vách tạm 2 tông đất (C5 làm tiếp ở T11). Lớp xem chọn được trên thanh công cụ; góc mở đầu đổi sang `?at=<preset>`.
  - Acceptance:
    - `cliffWeight` theo `grassMax` / `cliffMin`, có làm mượt độ dốc (`slopeSmoothRadius`) và bỏ vách thấp hơn `minCliffHeight`;
    - pháp tuyến trộn mượt ↔ mặt theo trọng số; cỏ có `facet`;
    - `?view=slope` tô 3 vùng.
  - Verify:
    - `tests/classify.test.cjs`;
    - ảnh nhiều góc ở sườn núi và đồi;
    - test mép chunk vẫn xanh.
  - Files: `mesh/classify.js`, `mesh/terrain-chunk.js`, `main.js`, `tests/classify.test.cjs`
  - Phụ thuộc: T3

- [x] **T6: Bảng chỉnh `?tune=1` (C1, C2) và nút Xuất thông số** (M) — xong 2026-12-05. Thêm nút "Chỉnh thông số" trên thanh công cụ; giá trị đã chỉnh giữ trong trình duyệt, nút "Đặt lại" về tokens.js. Nhóm thanh trượt ở `style/tune-groups.js`.
  - Acceptance:
    - mỗi cơ chế có một nhóm thanh trượt;
    - thông số màu đổi ngay, thông số hình dựng lại chunk (debounce);
    - **Xuất thông số** cho ra đoạn `tokens.js` dán vào được.
  - Verify:
    - test `tune-registry` (đăng ký, xuất, nạp lại cho ra cùng giá trị);
    - thử kéo trong browser pane.
  - Files: `tools/tune-panel.js`, `style/tokens.js`, `styles.css`, `main.js`, `tests/tune-registry.test.cjs`
  - Phụ thuộc: T5

- [x] **T7: Cọ nâng / hạ / làm phẳng / làm mượt, undo/redo** (M) — xong 2026-12-05. Dựng lại chậm nhất 8,2 ms/chunk. Phần gắn vào trang ở `edit/brush-tool.js`; chọn điểm bằng dò tia trên heightfield. Đã có sẵn móc `limit` cho khoá nước (T12).
  - Acceptance:
    - 4 chế độ; bán kính, cường độ, độ mềm trên bảng chỉnh (C9);
    - sau mỗi nét chỉ dựng lại chunk bẩn: ≤ 30 ms mỗi chunk trên desktop;
    - undo/redo 50 bước khôi phục đúng từng giá trị.
  - Verify:
    - `tests/brush.test.cjs`;
    - đo thời gian ở `?debug=1`;
    - kéo dốc trong browser pane, thấy vách tự mọc.
  - Files: `edit/brush.js`, `main.js`, `index.html`, `tests/brush.test.cjs`
  - Phụ thuộc: T5

### Checkpoint B
- [x] Test xanh (35/35), build sạch, console sạch; sau 5 nét cọ vẫn 0 pixel hồng ở mọi góc ≥ 45°
- [ ] Bạn kéo cọ: chỗ dốc thành vách góc cạnh, chỗ thoải thành cỏ
- [ ] Bạn chỉnh C1 / C2 bằng thanh trượt và chốt giá trị khởi đầu

---

## Giai đoạn C — Bốn dạng mặt dốc, ép tường, hình và màu vách

Viết lại 2026-12-05 theo mô hình 4 dạng (spec "Mô hình 4 dạng mặt dốc"). Bỏ việc chia nhỏ tam giác cũ (T8 cũ): ép bằng dịch ngang giữ nguyên số hàng đỉnh của dải dốc, nên mặt tường đã đủ mặt cho nếp gấp.

- [x] **T8: Ép dải dốc thành tường + phân loại 4 dạng** (L, rủi ro cao) — xong 2026-12-05. 43/43 test, 0 pixel hồng ở 6 điểm × mọi góc ≥ 45° (cả sau khi cọ), console sạch. Ảnh: `baseline/C/`.
  - Ghi chú cách làm (`mesh/press.js`):
    - dò dải theo gradient đã làm mượt → mức ép thô từng đỉnh;
    - làm mượt dọc đường đồng mức + hệ số "phủ" → không nhảy từ "không ép" sang "ép hết";
    - loang độ dịch ra mặt phẳng quanh tường; ràng buộc hai đỉnh kề cùng độ cao lệch ≤ 0,35 m; lưới an toàn giảm độ dịch ở mặt úp > 20°;
    - mỗi ô lưới cắt đường chéo bám đường đồng mức (`cellDiagonal`) → mép tường chạy chéo lưới không còn răng cưa;
    - tô màu tường theo "độ tường" từng đỉnh (độ dốc sau ép × mức ép), nội suy trên mặt.
  - Hiệu năng: dựng 1 chunk ≤ 9,4 ms; tính lại trường ép ~17 ms cho vùng cỡ cọ (trình duyệt), khi đang kéo cọ chỉ tính ~8 lần/giây, nhả cọ thì tính đủ. Nếu thấy giật khi cọ: chuyển sang Web Worker (ghi ở rủi ro).
  - Còn lại cho T9–T11: núi tây dốc đều 35–45° nên gần hết bị ép, mặt vách còn lấm tấm nhiều tam giác nhỏ (cần nếp gấp và màu C5).
  - Acceptance:
    - `mesh/press.js` tính cho mỗi đỉnh: độ dịch ngang, mức ép, dạng (cỏ / sườn đất / vách đất / vách đá); tất định, chỉ phụ thuộc heightfield toàn cục;
    - dải có độ dốc trung bình ≥ `pressMin` và cao ≥ `minWallHeight` thành tường 75–95° theo `lean` (+ sau, 0 đứng, − ngả trước), mặt trên và chân phẳng;
    - mặt cắt đi xuống đơn điệu theo độ cao (không tự cắt) với mọi `lean` trong −15…15°;
    - mặt phẳng sau ép tô cỏ; `?view=slope` tô 4 dạng;
    - cọ: chỉ tính lại vùng quanh chunk bẩn, chỉ dựng lại chunk có đỉnh đổi;
    - thanh trượt C1 mới trên bảng chỉnh.
  - Verify:
    - `tests/press.test.cjs` (dốc mẫu 1 chiều: góc tường, mặt phẳng trên/dưới, đơn điệu, 3 kiểu nghiêng, dải thoải không ép, ép tăng dần);
    - test mép chunk vẫn xanh;
    - tự chụp nền hồng 26 góc ở 6 điểm; đo thời gian cọ.
  - Files: `mesh/press.js`, `mesh/classify.js`, `mesh/terrain-chunk.js`, `style/tokens.js`, `style/tune-groups.js`, `tests/press.test.cjs`
  - Phụ thuộc: T5, T7

- [ ] **T9: Nếp gấp dọc và luật góc ≥ 130° (vách đá)** (M)
  - Acceptance:
    - nếp gấp theo `foldSpacing` / `foldDepth` / `foldJitter`, dịch đỉnh tường theo pháp tuyến ngang, tất định theo vị trí;
    - tại mọi cạnh gấp dọc, góc giữa hai mặt vách (mặt cắt ngang, cả phía đá lẫn phía không khí) ≥ `foldMinAngle`, trừ tối đa `sharpPerSegment` góc gắt mỗi `segmentLength`;
    - mép trên và chân không tính.
  - Verify: `tests/fold-angle.test.cjs`; test mép chunk; chụp nền hồng.
  - Files: `mesh/press.js` hoặc `mesh/cliff-shape.js`, `tests/fold-angle.test.cjs`
  - Phụ thuộc: T8

- [ ] **T10: Bậc lớp, viền cỏ mép trên, chân loe** (M)
  - Acceptance: `strataSpacing` / `strataDepth`, `capOverhang` / `capRound`, `toeFlare` có hiệu lực, = 0 thì tắt; luật 130° vẫn đạt; `?view=cliff` khối xám.
  - Verify: mở rộng `tests/fold-angle.test.cjs`; ảnh nhiều góc.
  - Files: `mesh/cliff-shape.js`, `style/tune-groups.js`, `main.js`
  - Phụ thuộc: T9

- [ ] **T11: Màu sườn đất / vách đất / vách đá (C3, C5)** (S)
  - Acceptance: chân tối / đỉnh sáng, vân lớp, tối trong khe, lệch màu từng mặt; sườn đất pha cỏ theo `dirtMix`; thông số C3 / C5 trên bảng chỉnh.
  - Verify: test hex chỉ nằm trong `tokens.js`; ảnh đặt cạnh Demo_1/2.
  - Files: `mesh/cliff-color.js`, `mesh/terrain-chunk.js`, `style/tokens.js`, `tests/tokens-lint.test.cjs`
  - Phụ thuộc: T10

### Checkpoint C
- [ ] Test xanh, build sạch, console sạch, 0 pixel hồng ở 6 điểm × 26 góc
- [ ] Bạn so vách với Demo_1/2 trên trình duyệt và trong Blender (xuất `.glb` mới)
- [ ] Bạn chốt giá trị C1, C3–C5

---

## Giai đoạn D — Nước, thực vật, ánh sáng

- [ ] **T12: Sông, biển, bãi cát, bọt, thác (C6)** (M)
  - Acceptance:
    - mặt nước theo bố cục cũ, màu theo độ sâu đọc từ heightfield;
    - bãi cát, dải bọt ở bờ, vệt chảy và bọt ở thác;
    - cọ không cho đất trong lòng nước nhô lên quá mặt nước (khoá theo `waterAt`).
  - Verify:
    - `tests/water.test.cjs` (khoá cọ, bãi cát phủ bờ);
    - ảnh nhiều góc ở thác và cửa biển.
  - Files: `mesh/water.js`, `edit/brush.js`, `main.js`, `tests/water.test.cjs`
  - Phụ thuộc: T2, T7

- [ ] **T13: Nạp MegaKit thành InstancedMesh** (S)
  - Acceptance:
    - chép các mẫu cần dùng (cây thường, thông, bụi, đá, hoa, cỏ) vào `assets/megakit/`;
    - mỗi mesh con là một InstancedMesh; có hệ số tông chung;
    - `assets/LICENSES.md` ghi nguồn, giấy phép, dung lượng.
  - Verify: trang thử `?view=kit` xếp hàng các mẫu; console sạch.
  - Files: `scatter/megakit.js`, `assets/LICENSES.md`, `main.js`
  - Phụ thuộc: T3

- [ ] **T14: Luật rải C7 và rải lại khi cọ** (M)
  - Acceptance:
    - rải cụm theo mật độ; không mọc trên vách, dưới nước, chỗ dốc > `maxSlope`, sát mép nước < `shoreGap`; chừa lõi thung lũng;
    - khi cọ, chỉ rải lại trên chunk bẩn;
    - không vật nào lơ lửng hay chôn quá 10% chiều cao.
  - Verify:
    - `tests/placement.test.cjs`;
    - cọ thử trong browser pane.
  - Files: `scatter/placement.js`, `scatter/megakit.js`, `main.js`, `tests/placement.test.cjs`
  - Phụ thuộc: T7, T13

- [ ] **T15: Ánh sáng, sương, bóng (C8)** (S)
  - Acceptance:
    - nắng ấm có hướng chỉnh được, bóng mềm phủ cả bản đồ, ánh nền, sương xa;
    - thanh trượt C8 có trên bảng chỉnh.
  - Verify: ảnh toàn cảnh ở 2 hướng nắng; bóng không sọc.
  - Files: `view/lighting.js`, `tools/tune-panel.js`, `main.js`
  - Phụ thuộc: T5

### Checkpoint D
- [ ] Test xanh, build sạch, console sạch
- [ ] Bạn chơi thử toàn cảnh đủ thành phần, so với Demo_1/2, xem `.glb` trong Blender

---

## Giai đoạn E — Hiệu năng và Blender

- [ ] **T16: Hiệu năng và `?quality=mobile`** (M)
  - Acceptance:
    - desktop ≥ 60 fps, ≤ 150 draw call;
    - `?quality=mobile` ≥ 30 fps khi CPU chậm 4× (giảm bóng, mật độ cỏ, độ chia nhỏ);
    - ghi số đo vào spec.
  - Verify: overlay `?debug=1` đo ở 6 điểm.
  - Files: `view/quality.js`, `main.js`, `spec/SPEC.md`
  - Phụ thuộc: T11, T12, T14, T15

- [ ] **T17: Blender → web (`terrain_sculpt.blend`, `export_heightmap.py`, `?map=blender`)** (M)
  - Acceptance:
    - mình tạo `blender/terrain_sculpt.blend`: lưới 257² mang hình đất hiện tại, đúng toạ độ;
    - `export_heightmap.py` ghi `heightmap.png` (16-bit) + `heightmap.json`;
    - `?map=blender` nạp file; không có file thì dùng bố cục code.
  - Verify:
    - `tests/heightmap-io.test.cjs` (ghi rồi đọc lại sai số ≤ 1 mm);
    - mình nâng thử một đồi trong Blender qua MCP, xuất ra, thấy vách mọc trên web.
  - Files: `blender/export_heightmap.py`, `blender/make_sculpt_file.py`, `data/import-heightmap.js`, `main.js`, `tests/heightmap-io.test.cjs`
  - Phụ thuộc: T2

### Checkpoint cuối
- [ ] Đạt đủ 11 Success Criteria của spec
- [ ] Bạn nặn thử một chỗ trong Blender và thấy kết quả trên web
- [ ] Bạn duyệt V1
