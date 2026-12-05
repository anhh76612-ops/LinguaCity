# Spec: lighting-pass, bản V1

Status: approved 2026-12-04. Đây là module thứ 3 trong [capability-map-art.md](capability-map-art.md) và phụ thuộc vào `blockout` (đã duyệt 2026-12-04). Nó chạy song song với `asset-kit`.
Phong cách theo [STYLE_BIBLE v2](../terrain-v2/style/STYLE_BIBLE.md):
- mục 3, dòng "Nắng vàng xiên có hướng rõ, bóng mềm, sương kem ở xa";
- mục 3c (bảng màu đo);
- mục 7 (nắng phương vị 240°, cao 34°; sương xa khoảng 7 lần khoảng cách camera).

## Objective
Chốt **ánh sáng và không khí** ngay trên bản khối xám, trước khi có tài sản thật. Lý do: phần lớn cảm giác của ảnh mẫu đến từ nắng xiên, bóng mềm và sương xa, không đến từ texture. Ở bước này, đổi góc nắng hay độ dày sương chỉ là sửa vài số trong file cấu hình.

**Đạt khi:** bạn duyệt 1 hoặc 2 preset ánh sáng qua ảnh render. Sau đó `set-dressing` dùng preset đó.

## Đầu vào
- Scene `Blockout` (`blockout.py`, `blockout_config.json`) và 7 góc camera của nó.
- Bảng màu đo trong `terrain-v2/style/dna/measure-*.json` và các khoá `v2_*` trong `PALETTE`.

## Sản phẩm (deliverables)
1. **`blender/index_scene/lighting.py`:**
   - dựng scene mới **`Lit`** bằng cách gọi lại `blockout.py` (scene `Blockout` giữ nguyên);
   - đổi sang **Eevee**;
   - dùng một vật liệu đất sét trung tính cho mọi khối: một màu duy nhất, độ nhám cao, không texture. Nước giữ màu `v2_*`, cây giữ màu khối hiện có, để đọc được sắc độ.
2. **Thành phần ánh sáng**, mọi số nằm trong `lighting_config.json`:
   - **Mặt trời:** phương vị, độ cao, màu ấm, cường độ, độ mềm của bóng (góc đĩa mặt trời).
   - **Trời:** gradient hai màu (đỉnh và chân trời), lấy từ bảng màu đo của `substance-kit`. Trời cũng là nguồn sáng môi trường cho phần bóng.
   - **Sương:** sương theo khoảng cách, màu kem. Có tham số độ dày và khoảng bắt đầu, để núi xa nhạt dần thành lớp.
   - **Màu:** dùng AgX, chọn look và độ phơi sáng.
3. **Hai preset**, khai báo trong `lighting_config.json`:
   - **`golden`:** nắng chiều xiên thấp, bóng dài, sương dày hơn. Đây là ảnh chuẩn để duyệt.
   - **`day`:** nắng cao hơn, sương mỏng. Dùng làm ánh sáng mặc định khi chơi, vì bóng ngắn sẽ không che vùng xây.
4. **Render** vào `blender/out/lt_<preset>_<view>.png`, gồm 4 góc `overview`, `river`, `cliffs`, `game` cho mỗi preset, cộng ảnh ghép `lt_sheet.png`.
5. **`blender/out/lt_stats.json`:**
   - kết quả `verify.mjs` của design-dna, so ảnh `lt_golden_overview` với `measure-ref-iso.json` (ΔE theo từng màu);
   - độ sáng trung bình của phần bóng và phần nắng, để kiểm bóng không bị đen.
6. **Thông số để chuyển sang web:** ghi góc nắng, màu nắng, màu trời và khoảng sương của 2 preset vào `terrain-v2/style/tokens.js`, đặt tên `LIGHT_PRESETS`. Phần nối vào scene web làm ở `optimize-export`.

## Commands
- Chạy: ghi `lighting` vào file `STEP`, rồi `python blender/bmcp.py execute_code blender/index_scene/run.py`.
- Kiểm màu: `node "<SKILL_ROOT>/scripts/verify.mjs" blender/out/lt_golden_overview.png terrain-v2/style/dna/measure-ref-iso.json`

## Code style
- Như `blockout.py`: ghi chú tiếng Việt, số liệu ra file.
- Hex chỉ đặt trong `PALETTE`, khoá mới `lt_*`.
- Đọc enum của Blender (engine, look) bằng `bl_rna` thay vì gõ cứng.

## Testing strategy
Không viết test, theo yêu cầu của bạn. Kiểm bằng ảnh và số:
- **Bóng có hướng rõ:** mặt khuất của vách và mặt đón nắng chênh nhau thấy rõ, nhưng phần bóng không xuống dưới khoảng 15% độ sáng.
- **Có chiều sâu:** núi xa nhạt hơn tiền cảnh.
- **ΔE của `verify.mjs`:** dùng để tham khảo, không bắt buộc đạt. Ảnh vẫn là khối xám nên chỉ so được trời, sương và sắc độ tổng.

Tôi tự xem ảnh, sửa 1–2 lượt, rồi gửi bạn duyệt.

## Boundaries
- **Luôn làm:** mọi số trong config; giữ nguyên scene `Blockout`; ghi số liệu ra file.
- **Hỏi trước khi:** đổi hướng nắng khác mục 7 của STYLE_BIBLE (240°); thêm preset thứ ba.
- **Không bao giờ:** thêm texture hay tài sản (thuộc `asset-kit` và `set-dressing`); sửa bố cục blockout đã duyệt.

## Success criteria
- Scene `Lit` dựng lại được bằng một lệnh.
- Có đủ 8 ảnh, `lt_sheet.png`, `lt_stats.json` và `LIGHT_PRESETS`.
- Bạn duyệt preset `golden`, và `day` nếu dùng.

## Out of scope (để các module sau)
- Bloom, viền sáng và hậu kỳ trên web: `optimize-export`.
- Màu vật liệu thật dưới ánh sáng: `set-dressing`.

## Quyết định đã chốt (2026-12-04)
1. Giữ cả 2 preset: `golden` và `day`.
2. Sương độ dày vừa: núi xa nhạt 65–75% về màu kem chân trời, nhưng vẫn giữ đường viền đỉnh núi.
3. Sương dùng **đúng công thức `THREE.Fog`** (tuyến tính): hệ số = clamp((d − near) / (far − near)).
   - Config ghi `near_m`, `target_fade` và `ref_dist_m`, rồi suy ra `far`. Web dùng thẳng `new THREE.Fog(color, near, far)`.
   - Lúc đầu dùng `FogExp2`, nhưng phải đổi vì camera overview cách cả bản đồ 60–170 m. Với `FogExp2`, nếu núi xa nhạt 70% thì tiền cảnh cũng nhạt 30–50%. Sương tuyến tính cho tiền cảnh trong rõ.
   - Đã thử trước khi đổi.

## Câu hỏi mở (đã trả lời)
1. Có cần preset `day` không, hay chỉ một preset `golden`? Tôi đề xuất giữ cả hai: `golden` để làm ảnh đẹp, `day` để chơi, vì bóng chiều dài sẽ che vùng xây.
2. Bạn muốn sương dày như `old_4` (núi xa gần như tan vào sương), hay nhẹ hơn?
