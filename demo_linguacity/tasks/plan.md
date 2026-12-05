# Plan: terrain-style V1 (terrain-v2)

Spec: [../spec/SPEC-terrain-style.md](../spec/SPEC-terrain-style.md) · Style: [../terrain-v2/style/STYLE_BIBLE.md](../terrain-v2/style/STYLE_BIBLE.md) · Task list: [todo.md](todo.md)

## Các quyết định kỹ thuật chính

1. **Hệ toạ độ và bố cục**
   - Bản đồ có x, z ∈ [-64, 64] và y hướng lên, cùng khung với demo cũ (`preview/terrain.js` dùng hàng z từ -62 đến 62).
   - Các đường cong sông và bờ biển, vị trí thác và mực biển (-1.54) được **chép thành dữ liệu** trong `data/layout-demo.js`. Không import từ `preview/` để hai bản không dính nhau.
2. **Hai độ phân giải**
   - Heightmap có bước 0.5 (257² mẫu), dùng để sample độ cao, độ dốc, vách và rải vật thể.
   - Mesh cỏ có bước **1.0** (129² đỉnh). Mỗi chunk 32×32 đơn vị, tổng 4×4 chunk.
   - Lý do: mesh không index để có facet sẽ tốn khoảng 98k đỉnh ở bước 1.0, so với khoảng 393k ở bước 0.5. Như vậy mới vừa với Android, và mặt gãy to hơn cũng đúng chất semi-low-poly hơn.
3. **Semi-facet**
   - Dựng mesh không index. Normal của mỗi đỉnh = normalize(mix(smoothNormal, faceNormal, `tokens.SHADING.grassFacet` = 0.25)).
   - Không dùng `dFdx` trong shader và không có `onBeforeCompile` ghi đè màu.
4. **Vách đá**
   - Ở heightmap, vách chỉ là dải dốc > 45°. `ground-mesh` bỏ các tam giác thuộc dải này.
   - `cliff-mesh` dò đường biên bằng marching squares trên mặt nạ dốc, lấy cao độ đỉnh và chân vách. Sau đó dựng các mặt cột lăng trụ (rộng 0.6–1.6, lệch đỉnh ±0.15, nghiêng 75–90°) với flat shading. Viền cỏ đặt ở mép trên, đá talus ở chân.
   - Cách làm này dùng chung được cho module `terrain-editing` sau này, vì dò lại theo từng chunk.
5. **Nguồn tạo vách và bậc thềm:** `generate.js` có các phép stamp:
   - `plateau(polygon, height, edgeSharpness)` tạo vách;
   - `terrace(polygon, steps, stepHeight)` tạo bậc + tường chắn + cầu thang;
   - `flatten(polygon)` tạo nền thị trấn;
   - `carveRiver(path, width, depth)`, `coast`, `hills(gauss)`.
6. **Nước**
   - Mặt nước theo mực sông/biển, màu theo độ sâu (heightmap) từ `waterShallow` đến `waterDeep`.
   - Dải bọt là ribbon dọc đường bờ (marching squares ở mực nước). Cát đến từ `classifySurface`, theo độ cao so với mực nước.
   - Thác là một tấm mesh có bọt ở chân, đặt tại chỗ sông cắt qua vách.
7. **Kiểm tra phong cách không cần thêm dependency**
   - `compare.html` render cảnh bên cạnh các ảnh refs. Trong trình duyệt, nó tính histogram Hue-Saturation và tỉ lệ pixel nằm gần palette (ΔE), rồi xuất JSON pass/fail (`?check=1`).
   - Mình chạy và chụp màn hình bằng browser pane / Playwright MCP. **Không cần `tools/style-check.cjs` chạy bằng node** (thay đổi so với spec, sẽ cập nhật spec).
8. **Camera**
   - Toạ độ cầu quanh `target`: yaw tự do 360°, pitch clamp trong [8°, 90°] (ở 90° dùng up-vector theo yaw để không lật), zoom bằng log-distance, pan theo mặt đất.
   - Tầm nhìn không xuống dưới mặt đất: dùng `heightmap.sample` + lề an toàn.
   - Điều khiển: chuột (trái: pan, phải: xoay/nghiêng, lăn: zoom), Q/E, R/F, và cảm ứng (1 ngón pan, 2 ngón pinch/xoay/nghiêng).
9. **Mobile:** `quality` tier tự chọn theo thiết bị:
   - shadow 1024/2048;
   - pixelRatio tối đa 1.5;
   - cây dùng InstancedMesh;
   - đếm draw call qua `renderer.info` (overlay `?debug=1`).

## Thứ tự và phụ thuộc
```
T1 khung + tokens + camera + môi trường
   └─ T2 heightmap ─ T3 layout+generate ─ T4 ground mesh ─┬─ T5 compare/style-check  (Checkpoint B)
                                                          ├─ T6 cliff mesh
                                                          └─ T7 water + thác          (Checkpoint C: bạn duyệt)
                                                               └─ T8 scatter cây/đá/hoa
                                                                    └─ T9 thị trấn + cầu + đường mòn tĩnh
                                                                         └─ T10 hiệu năng mobile (Checkpoint D)
```
T6 và T7 độc lập với nhau. Các bước còn lại làm tuần tự.

## Checkpoints
- **A (sau T1):** trang mở được; camera xoay 360° và nghiêng 8–90° mượt; nền trời và sương đúng tokens.
- **B (sau T5):** đồi cỏ đúng màu, có semi-facet; `compare.html` chạy được và có số liệu đầu tiên.
- **C (sau T7):** có vách, nước, bọt, thác. **Bạn duyệt** trên `compare.html` trước khi rải cây.
- **D (sau T10):** đạt mọi Success Criteria; 6 ảnh preset được lưu làm baseline.

## Rủi ro và cách giảm

| Rủi ro | Giảm thiểu |
|---|---|
| Marching squares + dựng cột vách là phần khó nhất, dễ hở mép | T6 bắt đầu bằng test hình học (không hở: mép trên trùng mép cỏ trong sai số 0.05). Viền cỏ và talus che khe nhỏ |
| Màu đúng hex nhưng sau tone mapping và ánh sáng vẫn lệch ảnh | Style-check đo trên ảnh render cuối, có chuẩn hoá độ sáng. Chỉnh exposure/cường độ trong tokens, không đổi hex |
| Sương làm bạc màu ở góc ngang, hoặc mất tác dụng khi nhìn top-down | near/far tính theo khoảng cách camera và pitch. Có preset riêng cho góc ngang và top-down |
| Hiệu năng trên Android | Mesh bước 1.0, instancing, bóng 1024, đo CPU giả lập chậm 4× ngay từ T4 |
| Trôi phong cách giữa các task | Mỗi task có bước verify bằng `compare.html`, đối chiếu bảng Đúng/Sai trong Style Bible |
