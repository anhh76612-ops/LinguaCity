# Spec Delta: Bộ vách đá modular theo lưới ô (cliff kit) — V1

Status: superseded (2026-12-05) — bỏ hướng lưới ô; người dùng chọn chỉnh địa hình tự do, xem capability-map.md (terrain-style → terrain-editing → build-tools-ui)

## Mục tiêu
Sinh bản đồ tự động cho LinguaCity mà không phải chỉnh tay từng chỗ.

- **Blender:** dựng một bộ mảnh vách đá chuẩn kích thước rồi xuất ra `.glb`.
- **Web (`terrain-v2`, three.js):** một bộ sinh viết bằng JS. Bộ sinh đọc lưới độ cao theo tầng, chọn mảnh theo các ô hàng xóm, rồi đặt mảnh bằng instancing.
- **Không có bước uốn mảnh hay đo đạc khớp:** nhờ vậy không còn các lỗi lặt vặt như khe hở, mảnh bị kéo giãn, đất nhô lên.

Kit này thay thế phần vách đá sinh từ SDF trong `SPEC-terrain-stylized-v5.md`. Phần nền, nước, cây, ánh sáng của spec v5 giữ nguyên.

Hướng cũ (`fit_walls.py`, `flatten_wall_tops.py`, nắp cỏ `FWT_Cap`, chóp V) dừng lại và chỉ giữ để tham khảo. Ngày chốt: 2026-12-05.

## Quy ước lưới
- **Ô:** 4 × 4 m.
- **Tầng:** cao 4 m. Mỗi ô có một số tầng `h ∈ {0, 1, 2, …}`, nên cao nguyên 8 m là 2 tầng.
- **Mép vách:** nằm trên cạnh giữa 2 ô có độ cao khác nhau. Mỗi tầng chênh lệch tương ứng 1 mảnh cao 4 m, xếp chồng nếu chênh nhiều tầng.
- **Con dốc:** là một loại ô riêng (`ramp`), nối tầng `h` với tầng `h+1` theo một hướng.
- **Chọn mảnh:** theo marching squares trên 4 góc ô, quy về 5 trường hợp bên dưới, xoay 0/90/180/270°.

## Danh sách mảnh (V1)
Mỗi mảnh cao 4 m và có sẵn 3 lớp, theo thứ tự từ dưới lên:
1. **Đá:** mặt đứng.
2. **Dải đất:** 0,3–0,6 m, dày mỏng không đều.
3. **Nắp cỏ:** phủ nửa sau đỉnh đá, mép bo.

Nắp cỏ khớp với mặt cỏ của ô bên trên (cùng độ cao, cùng màu nhờ shader dùng chung). Mặt trên của mảnh nằm đúng z = 4 m. Hai đầu mảnh cắt phẳng để ghép liền nhau.

| Mảnh | Kích thước chân | Biến thể V1 |
|---|---|---|
| `straight` (thẳng) | 4 m | 3 |
| `outer` (góc lồi 90°) | 4 × 4 m | 2 |
| `inner` (góc lõm 90°) | 4 × 4 m | 2 |
| `end` (đầu vách thấp dần về 0) | 4 m | 1 |
| `ramp_side` (thành dốc, cao dần 0 → 4 m dọc 4 ô) | 4 m mỗi đoạn × 4 đoạn | 1 |
| `ramp` (mặt dốc cỏ) | 1 × 4 ô | 1 |

- **Nguồn đá:** dùng lại các đá biến thể và bộ dựng vách `lay` / `fill` / `bake_wall` trong `rock_review.py` để ghép mặt đá.
- **Không tải thêm tài sản.** Muốn tải thêm thì phải hỏi trước.
- **Ngân sách tam giác:** mỗi mảnh `straight` ≤ 1,5k (theo mức Medium/Hero trong `SPEC-asset-kit`). Vượt ngân sách thì phải hỏi trước.

## Cấu trúc file
```
blender/index_scene/cliff_kit.py            → dựng scene CliffKit: toàn bộ mảnh + biến thể, kiểm tra khớp, xuất glb
blender/index_scene/cliff_kit_config.json   → kích thước, số biến thể, màu (khoá PALETTE), ngân sách
blender/index_scene/cliff_kit_test.py       → bản đồ thử 12×12 ô ghép từ kit (trong Blender) để duyệt hình
terrain-v2/assets/cliff_kit/*.glb           → mảnh xuất ra (mỗi loại một file, có biến thể)
terrain-v2/terrain/cliffGrid.js             → hàm thuần: lưới tầng -> danh sách (loại mảnh, biến thể, vị trí, góc xoay)
terrain-v2/terrain/cliffPlace.js            → nạp glb + InstancedMesh theo danh sách
```
`fit_walls*.py` và `flatten_wall_tops*.py` giữ nguyên, không sửa tiếp.

## Lệnh
- **Dựng kit (ngầm):** `./bg.sh cliff_kit`
- **Bản đồ thử trong Blender:** `./bg.sh cliff_kit,cliff_kit_test`
- **Web:** dùng lệnh dev sẵn có của `terrain-v2`, kèm tham số preset bản đồ thử.

## Kiểm chứng
Theo yêu cầu của bạn, không viết test. Kết quả được kiểm bằng số liệu và ảnh:

1. **Số liệu tự động** (`out/ck_stats.json`):
   - **Khớp đầu mảnh:** mép đầu của 2 mảnh `straight` đặt cạnh nhau lệch ≤ 2 cm.
   - **Khớp nắp cỏ:** nắp lệch so với mặt ô trên ≤ 2 cm.
   - **Ngân sách:** số tam giác của từng mảnh.
2. **Ảnh duyệt:**
   - bảng bày toàn bộ mảnh;
   - bản đồ thử 12×12 ô có cao nguyên 2 tầng, góc lồi, góc lõm, một con dốc, một khối nhô 1 tầng.
3. **Kiểm tra khe hở trên bản đồ thử:** dùng lại cách đo bằng tia ngang. Mục tiêu khe = 0% vì các mảnh ghép khớp theo thiết kế.

## Ranh giới
- **Luôn làm:**
  - mã màu chỉ nằm trong PALETTE / tokens;
  - ghi giấy phép tài sản;
  - comment tiếng Việt;
  - bộ sinh JS là hàm thuần, cùng seed ra cùng kết quả.
- **Hỏi trước khi:**
  - thay đổi quy ước lưới (ô / tầng);
  - thêm loại mảnh ngoài bảng trên;
  - vượt ngân sách tam giác;
  - tải tài sản;
  - dùng Meshy/AI;
  - commit;
  - có yêu cầu mới lệch khỏi spec này.
- **Không làm:**
  - uốn hoặc kéo giãn mảnh khi đặt;
  - vá lỗi bằng bước sửa hậu kỳ riêng cho từng bản đồ.

## Tiêu chí hoàn thành
1. Kit đủ 6 loại mảnh như bảng trên, xuất được `.glb`, đạt ngân sách tam giác.
2. Bản đồ thử 12×12 ô (trong Blender và trên web):
   - không có khe hở nhìn xuyên;
   - không có mảnh bị kéo giãn;
   - không có đất hay cỏ nhô cao hơn đỉnh đá;
   - nắp cỏ liền với mặt ô.
3. Đổi seed hoặc lưới tầng là ra bản đồ mới mà không phải chỉnh tay.

## Ngoài phạm vi V1 (để V2)
- Góc 45° và mảnh cong: chỉ thêm nếu lưới 90° lộ quá rõ.
- Tầng chênh lệch không đều (2 m).
- Thác nước hay sông cắt qua vách.
- LOD và gộp mesh: thuộc `optimize-export`.
- Rải đá vụn, bụi cỏ dọc chân vách để che lưới: thuộc set-dressing.

## Câu hỏi còn mở
1. **Chiều dài con dốc:** dài 4 ô (16 m) để lên 1 tầng 4 m, tức khoảng 14°. Có cần dốc ngắn hơn (2 ô, khoảng 27°) không?
2. **Mảnh `end`:** có cần không, hay mép cao nguyên luôn khép kín?
