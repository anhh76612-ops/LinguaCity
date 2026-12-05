# Spec: Chỉnh sửa địa hình (terrain-editing) — V1

Status: approved (2026-12-05)
Module: `terrain-editing` trong [capability-map.md](capability-map.md). Module này phụ thuộc `terrain-style`.

## Mục tiêu
Trên web (`terrain-v2`), người chơi và nhà thiết kế cầm cọ kéo chuột trên địa hình. Mặt đất nâng lên hoặc hạ xuống ngay lập tức. Hình thể hiện tự suy ra từ độ dốc:

| Độ dốc | Hiển thị |
|---|---|
| Phẳng | Phủ cỏ |
| Dốc vừa | Đất |
| Dốc đứng | Mọc khối đá 3D |

Cách hoạt động giống 2 video tham khảo, nhưng chỉ học cơ chế, không chép hình.

Đây là mốc 1 trong lộ trình đã chốt ngày 2026-12-05:
1. Chỉnh địa hình.
2. Sinh bản đồ tự động.
3. Gắn các chức năng cũ của `preview/`.
4. Làm đẹp.

## Hiện trạng và vấn đề phải giải
- **Heightmap đã có nhưng mesh không đọc từ nó.** `data/heightmap.js` (class `Heightmap`: get/set/sample/slope/markDirty/takeDirty theo chunk 32 m, bước 1 m) có sẵn. Nhưng `mesh/terrain-mesh.js` dựng mesh từ **hàm giải tích** của bộ sinh (`gen.heightAt`, `gen.fieldsAt`, ngưỡng từng feature) và dựng **toàn bộ bản đồ một lần**. Vách là mặt đứng cắt theo đường đồng mức của từng feature, nên không có khái niệm nào để cọ sửa được.
- **Cách giải:** thêm một bộ dựng mesh mới đọc **chỉ từ `Heightmap`**, dựng **theo từng chunk**. Bộ sinh hiện tại chỉ còn làm một việc: điền heightmap lúc đầu (dòng `new Heightmap().fill(heightAt)` đã có sẵn).
- **Bộ dựng cũ giữ nguyên** cho chế độ xem cũ (`?mode=view`, mặc định). Chế độ chỉnh sửa (`?mode=edit`) dùng bộ dựng mới.

## Cơ chế (V1)

### 1. Dữ liệu
`Heightmap` là nguồn duy nhất: bản đồ 192 m, bước 1 m, chunk 32 m, tổng 6×6 chunk. Mọi thứ hiển thị ở chế độ edit đều suy ra từ heightmap.

### 2. Mesh mặt đất theo chunk (`mesh/edit-ground.js`)
- Lưới tam giác low-poly tô phẳng (flat shading), mỗi mặt một màu.
- Bước lưới hiển thị là `EDIT.meshStep`, mặc định 2 m để giữ mặt gãy to kiểu low-poly. Lưới 1 m của heightmap chỉ dùng cho tính toán.
- Màu từng mặt theo độ dốc: `< grassMaxDeg` là cỏ, `grassMaxDeg..rockMinDeg` là đất, `≥ rockMinDeg` là đá. Thêm biến thiên nhẹ theo hash vị trí để không phẳng lì.
- Mã màu chỉ lấy từ `style/tokens.js`.
- **Hai chunk kề nhau dùng chung đỉnh biên**, nên không có khe nứt.

### 3. Khối đá trên chỗ dốc (`mesh/edit-rocks.js`)
- **Chọn ô:** ô lưới có độ dốc `≥ rockMinDeg` được đặt khối đá.
- **Mô hình:** dùng 3 tảng `Rock_Medium` của MegaKit (CC0, đã có trong `blender/assets/quaternius_nature`). Xuất sang `terrain-v2/assets/rocks/*.glb` và vẽ bằng `InstancedMesh`.
- **Cách đặt:** mỗi ô chọn mẫu đá, góc xoay và tỉ lệ bằng hash của toạ độ ô. Nhờ vậy dựng lại chunk thì đá không nhảy lung tung. Tảng đá được xoay theo pháp tuyến mặt dốc và vùi một phần vào đất (`EDIT.rockSink`), nên nhìn như vách đá mọc từ sườn.
- **Đá là tài sản thay được.** Sau này đổi sang đá Meshy hoặc kit đầy đủ thì chỉ cần thay file `.glb`.

### 4. Cọ
| Cọ | Tác dụng |
|---|---|
| Nâng / Hạ | Cộng hoặc trừ độ cao theo vòng cọ, lực giảm dần về mép (smoothstep). Tốc độ tính theo m/giây. |
| San phẳng | Kéo dần về độ cao tại điểm bắt đầu nét cọ. |
| Làm mượt | Kéo dần về trung bình các ô lân cận. |
| Làm dốc | Bấm điểm A rồi kéo tới điểm B. Vùng theo dải nối A và B được tạo thành mặt dốc đều. Giống công cụ làm dốc có sẵn trong `preview/terrain-edit.js`. |

- Bán kính có thể đặt từ 2 tới 32 m. Lực có thể đặt từ 0.1 tới 1.
- Độ cao bị giới hạn trong khoảng `[EDIT.minH, EDIT.maxH]`.
- Có vòng tròn xem trước vùng cọ trên mặt đất.

### 5. Cập nhật
- **Trong lúc kéo cọ:** ghi vào heightmap, đánh dấu các chunk bị sửa (`markDirty` đã xử lý chunk láng giềng ở biên). Mỗi khung hình dựng lại tối đa `EDIT.rebuildPerFrame` chunk, các chunk còn lại để sang khung sau.
- **Camera:** độ cao camera đọc `heightmap.sample` như hiện tại, nên tự theo địa hình mới.

### 6. Hoàn tác / làm lại
- Đơn vị hoàn tác là cả **một nét cọ**, tính từ lúc nhấn chuột tới lúc thả.
- Mỗi nét lưu chỉ số các ô bị đổi kèm giá trị trước và sau.
- Ngăn xếp tối đa 50 nét.
- Phím tắt Ctrl+Z / Ctrl+Y, kèm nút trên thanh công cụ.

### 7. Giao diện tối thiểu
- Thanh công cụ gồm: chọn cọ, thanh trượt bán kính, thanh trượt lực, nút hoàn tác/làm lại.
- Màu giao diện lấy từ `UI` trong tokens.
- Thao tác chuột:
  - Khi đang cầm cọ: chuột trái là vẽ, chuột phải hoặc giữ Space + kéo là xoay camera.
  - Phím Esc: bỏ cọ, chuột trái trở lại xoay camera như cũ.

## Cấu trúc file
```
terrain-v2/edit/brushes.js        → hàm thuần: áp cọ lên Heightmap (nâng/hạ/san/mượt/dốc), trả về diff
terrain-v2/edit/history.js        → ngăn xếp hoàn tác theo nét cọ
terrain-v2/edit/editor.js         → nối chuột ↔ raycast ↔ cọ ↔ dựng lại chunk; vòng xem trước
terrain-v2/edit/toolbar.js        → thanh công cụ HTML
terrain-v2/mesh/edit-ground.js    → dựng mesh 1 chunk từ Heightmap (thuần JS + hàm tạo THREE)
terrain-v2/mesh/edit-rocks.js     → đặt khối đá instanced theo chunk
terrain-v2/assets/rocks/*.glb     → 3 tảng Rock_Medium (CC0), ghi vào assets/LICENSES.md
terrain-v2/style/tokens.js        → thêm nhóm EDIT (ngưỡng dốc, meshStep, rockSink, minH/maxH, rebuildPerFrame, màu)
terrain-v2/scene.js, main.js      → thêm ?mode=edit
blender/index_scene/export_kit_rocks.py → xuất 3 tảng đá sang glb (chạy ngầm bằng bg.sh)
```
Không sửa `mesh/terrain-mesh.js` (bộ dựng cũ).

## Lệnh
- **Xuất đá:** `cd blender && ./bg.sh export_kit_rocks`
- **Build web:** `node demo_linguacity/terrain-v2/build.cjs`
- **Xem:** mở `terrain-v2/index.html?mode=edit&debug=1`. Chế độ debug hiện fps, số tam giác và thời gian dựng lại chunk.

## Kiểm chứng
Theo yêu cầu của bạn: không viết test mới, và test cũ (`tests/*.cjs`) không được hỏng. Mình kiểm bằng số liệu và ảnh:

1. **Tốc độ:** dựng lại 1 chunk (mặt đất + đá) ≤ 8 ms trên máy bạn. Trong lúc kéo cọ đạt ≥ 30 fps. Số đo hiện ở dòng debug.
2. **Không khe nứt:** script trên console so sánh đỉnh biên giữa các chunk kề nhau, lệch phải bằng 0.
3. **Hoàn tác đúng tuyệt đối:** kéo vài nét, hoàn tác hết, so từng byte của heightmap với bản gốc phải trùng.
4. **Đá theo dốc:** tỉ lệ ô dốc `≥ rockMinDeg` có đá phải bằng 100%. Ô phẳng không có đá.
5. **Ảnh duyệt:** trước và sau khi dùng mỗi cọ. Cảnh thử là đắp một cao nguyên rồi khoét một thung lũng, chụp từ 2 góc.

## Ranh giới
- **Luôn làm:**
  - mã màu và thông số chỉ nằm trong tokens;
  - comment tiếng Việt;
  - hàm cọ và hàm dựng mesh là hàm thuần (cùng đầu vào cho cùng kết quả);
  - ghi giấy phép tài sản.
- **Hỏi trước khi:**
  - đổi cơ chế "đá suy ra từ độ dốc" (ví dụ quay lại vách đứng cắt đồng mức);
  - đổi bước lưới;
  - tải hay mua tài sản, dùng Meshy;
  - vượt ngân sách tam giác (mặt đất + đá ≤ 300k trên desktop);
  - commit;
  - có yêu cầu mới lệch spec.
- **Không làm:**
  - sửa bộ dựng cũ;
  - vá lỗi riêng cho từng bản đồ;
  - đưa logic gameplay vào mesh.

## Tiêu chí hoàn thành
1. Ở `?mode=edit`, cả 5 cọ chạy được. Địa hình đổi ngay khi kéo, đạt mục 1 phần Kiểm chứng.
2. Chỗ dốc tự mọc khối đá 3D, chỗ phẳng là cỏ, ở giữa là đất. Không cần chỉnh tay.
3. Không có khe nứt giữa các chunk. Hoàn tác/làm lại đúng tuyệt đối.
4. Bản đồ ban đầu vẫn lấy từ bộ sinh hiện tại (theo seed), rồi chỉnh tiếp bằng cọ.

## Ngoài phạm vi V1
| Mục | Để khi nào |
|---|---|
| Nước (sông, thác, biển) cập nhật theo địa hình đã sửa. V1 tắt nước ở chế độ edit. | Mốc 3 |
| Cây, cỏ rải tự dời theo mặt đất mới. V1 tắt ở chế độ edit. | Mốc 3 |
| Đường, nhà, tự san nền | Mốc 3 (`build-tools-ui`) |
| Sinh bản đồ tự động mới theo seed | Mốc 2 |
| Stamp bậc thềm, cọ tô vật liệu (cỏ/đất/cát thủ công) | V2 |
| Lưu/tải bản đồ đã chỉnh | V2. Nhỏ, có thể kéo vào V1 nếu bạn muốn. |
| Đá đẹp hơn (Meshy / kit đầy đủ) | Mốc 4 |
| Hỗ trợ cảm ứng/mobile | Sau |

## Câu hỏi còn mở (mình đã điền sẵn đề xuất)
1. **Ngưỡng dốc:** cỏ < 25°, đất 25–40°, đá ≥ 40°. Chỉnh được trong tokens.
2. **Lưới hiển thị 2 m:** mặt gãy to, đúng chất low-poly. Lưới 1 m mượt hơn nhưng gấp 4 lần số tam giác.
3. **Vách đứng 90°:** cơ chế dốc thì vách tối đa bằng độ dốc của lưới, tức chênh 2 m trên 2 m là khoảng 45–60°. Khối đá chồng lên sẽ làm vách *trông* dốc đứng hơn. Video tham khảo cũng không có vách 90° thật. Nếu bạn cần vách thẳng đứng thật, phải thêm cơ chế khác và mình sẽ hỏi trước.
4. **Lưu/tải bản đồ:** có cần ngay trong V1 không?
