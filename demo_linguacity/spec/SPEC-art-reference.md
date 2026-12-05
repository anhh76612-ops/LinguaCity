# Spec: art-reference — V1

Status: implemented (2026-12-04). Module đầu tiên của [capability-map-art.md](capability-map-art.md).

### Objective
- Lập **một nguồn tham chiếu duy nhất** để mọi giai đoạn sau đối chiếu, tránh làm theo cảm tính.
- Người dùng tài liệu: bạn (khi duyệt) và tôi (khi dựng).
- **Đạt khi:**
  - có một ảnh bảng tham chiếu chia nhóm, có chú thích;
  - có bảng màu đo bằng công cụ;
  - STYLE_BIBLE được cập nhật lên bản v2 khớp với hướng mới.

### Hướng phong cách cần chốt trong module này
- **STYLE_BIBLE hiện có** (`terrain-v2/style/STYLE_BIBLE.md`) lấy chuẩn từ `old_2` và `old_4`:
  - đồi cỏ trơn, vách dạng cột, màu đặc;
  - **cấm texture và cấm vân đá**.
- **Hướng gần đây bạn chọn:**
  - video Substance "Stylized Art Materials";
  - bộ kit Quaternius;
  - vật liệu vẽ tay có vân, vách đá theo kiểu Genshin.
- **Hai hướng này mâu thuẫn ở điểm texture và vân đá.** Module này sẽ viết bản v2 thay thế, với các mục:
  - cái giữ lại: bố cục, nước xanh ngọc có bọt, sương vàng kem, viền cỏ ở mép vách;
  - cái đổi: được dùng vật liệu vẽ tay có vân;
  - tham chiếu nào bỏ.

  Đây là câu hỏi mở số 1, phải chốt trước khi viết.

### Sản phẩm (deliverables)
1. **`terrain-v2/style/refs/board/`:** ảnh tham chiếu đã chọn, gom từ các nguồn sau:
   - ảnh bạn đã gửi: khung hình từ video Substance và Tripo, ảnh Meshy, old_2, old_4, ref-valley, ref-landforms;
   - ảnh preview của kit Quaternius;
   - các render góc thử tốt nhất (đánh dấu rõ "của mình, không phải chuẩn").
2. **`terrain-v2/style/refs/BOARD.png`:** ảnh ghép 6 nhóm, mỗi ô có nhãn ngắn ghi cái cần học:
   - **Hình núi và vách** (silhouette, tầng lớp, Hero / Medium / Small);
   - **Đá:** hình khối, vân, rêu, tiếp xúc với đất;
   - **Cây:** dáng, cụm, tỉ lệ lớn và nhỏ;
   - **Mặt đất:** cỏ, đường, gò, bãi bờ;
   - **Nước:** sông, thác, bọt;
   - **Ánh sáng và không khí:** hướng nắng, màu bóng, sương.

   Ảnh ghép tạo bằng ffmpeg (đã cài). Nhãn chữ ghi trong `BOARD.md` cạnh ảnh, kèm số ô, vì ffmpeg vẽ chữ tiếng Việt kém.
3. **`terrain-v2/style/dna/measure-<ref>.json`:** bảng màu đo bằng script `design-dna` (`measure-colors.mjs`) cho 2–3 ảnh chuẩn mới. Không ước lượng màu bằng mắt.
4. **`STYLE_BIBLE.md` v2:**
   - sửa các mục 1, 2, 3 theo hướng mới;
   - thêm mục **"Thước đo"**: ô 1 m, người 1,8 m, tầng cao, ~30% ô xây được;
   - thêm mục **"Hero / Medium / Small"**: định nghĩa và kích thước tham khảo.

   Bảng màu mới đưa vào `PALETTE` (`blender/index_scene/lib.py`) và vào `tokens.js`, đặt nhóm tên mới, không xoá màu cũ.

### Commands
- Đo màu: `node "<SKILL_ROOT>/scripts/measure-colors.mjs" <ảnh> > dna/measure-<ref>.json`
- Ghép bảng: `ffmpeg … -filter_complex "…xstack…" refs/BOARD.png`
- Tách khung hình video: `ffmpeg -ss <t> -i <video> -frames:v 1 …`

### Project structure
`demo_linguacity/terrain-v2/style/` gồm:
- `refs/board/*.png|webp`
- `refs/BOARD.png`
- `refs/BOARD.md`
- `dna/measure-*.json`
- `STYLE_BIBLE.md`
- `tokens.js`

### Code style
Theo các quy ước đang dùng:
- màu hex chỉ đặt trong `PALETTE` của `lib.py` và trong `tokens.js`;
- ghi chú tiếng Việt;
- mỗi ảnh tham chiếu đều ghi nguồn, và giấy phép nếu là tài sản tải về.

### Testing strategy
Không viết test (theo yêu cầu của bạn). Kiểm chứng bằng mắt và số liệu:
- bạn duyệt `BOARD.png`;
- các file json đo màu tồn tại và dùng được (có các vai trò màu background, text, accent và tỉ lệ phủ);
- STYLE_BIBLE v2 không còn câu nào mâu thuẫn với hướng mới. Cách kiểm: tìm `texture`, `vân`, `noise` trong STYLE_BIBLE và đọc lại từng câu.

### Boundaries
- **Luôn làm:**
  - ghi nguồn từng ảnh;
  - đo màu bằng công cụ;
  - giữ nguyên bố cục index.
- **Hỏi trước khi:**
  - tải ảnh hay tài sản mới từ internet;
  - xoá tham chiếu cũ;
  - đổi màu đang dùng trong scene đã duyệt.
- **Không bao giờ:**
  - đưa ảnh có bản quyền vào sản phẩm game (ảnh tham chiếu chỉ để trong thư mục refs);
  - sao chép hình ảnh cụ thể của Genshin, Timberborn hay một game có sẵn nào.

### Success criteria
- `BOARD.png` có đủ 6 nhóm, mỗi nhóm 2–4 ảnh, có chú thích trong `BOARD.md`.
- Có ít nhất 2 file `measure-*.json` mới.
- STYLE_BIBLE v2 được bạn duyệt.

### Out of scope (để các module sau)
- Dựng hình: thuộc blockout.
- Ánh sáng trong Blender: thuộc lighting-pass.
- Làm tài sản: thuộc asset-kit.

### Câu hỏi mở
1. Hướng phong cách chuẩn cho v2:
   - **(a)** vật liệu vẽ tay có vân theo video Substance và kit Quaternius, vách kiểu Genshin;
   - **(b)** giữ màu đặc không vân như old_2 và old_4.

   Tôi đề xuất (a), vì đó là hướng bạn chọn gần đây nhất.
2. Có lấy thêm ảnh tham chiếu mới từ internet không? Nếu có, tôi sẽ đưa danh sách để bạn duyệt trước khi tải.

