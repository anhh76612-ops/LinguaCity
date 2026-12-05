# Spec: asset-kit, bản V1

Status: approved 2026-12-04. Đây là module thứ 4 trong [capability-map-art.md](capability-map-art.md). Nó phụ thuộc vào `art-reference` và `blockout` (đã duyệt 2026-12-04), và chạy song song với `lighting-pass`.
Phong cách theo [STYLE_BIBLE v2](../terrain-v2/style/STYLE_BIBLE.md), hướng (c): mảng vẽ tay nhẹ, **không vân nứt**. Độ chi tiết ngang bộ Quaternius MegaKit. Định nghĩa Hero / Medium / Small ở mục 3b, bảng màu ở mục 3c.

## Objective
Làm **bộ tài sản đủ để thay toàn bộ khối xám** của blockout. Mỗi loại khối xám phải có tài sản tương ứng, đúng tỉ lệ người 1,8 m, cùng một ngôn ngữ hình khối và cùng bảng màu. Module này chỉ làm và kiểm tài sản trên một "bàn thử"; chưa đặt lên bản đồ.

**Đạt khi:** bạn duyệt ảnh bàn thử của từng nhóm. Sau đó `set-dressing` dùng bộ này.

## Số lượng cần (lấy từ `bo_stats.json`)
| Khối xám trong blockout | Số lượng | Tài sản cần |
|---|---|---|
| `BO_Hero_*`, vách cao 5,5–13,8 m (trung vị 8,6 m) | 26 | **Mô-đun vách Hero.** Ghép từ đá kit, 2–3 lớp, đủ dạng để 26 chỗ không lặp lộ |
| `BO_Med_*`, gờ cao 1,4–2,8 m | 28 | **Cụm gờ Medium.** 3–4 tảng ghép, có mép cỏ |
| Chân vách, bờ sông, mép đường | — | **Small:** đá vụn, sỏi, đá lát đường |
| Cây nón và cây cầu | 237 | Thông và cây tán tròn của kit. Cần 3 cỡ mỗi loại |
| Cầu | 3 | Cầu gỗ, dài 6–10 m |
| Mặt đất | — | Vật liệu cỏ, đất, đường, bờ cát. Mảng màu loang, không vân |

## Sản phẩm (deliverables)
1. **`blender/index_scene/asset_kit.py`** dựng scene **`AssetKit`**: bàn thử 40×40 m, có người 1,8 m và lưới 1 m. Mọi tài sản nằm trong collection `KIT_*` để `set-dressing` link sang.
2. **Mô-đun vách Hero.** Làm theo yêu cầu bạn đã gửi trước đây:
   - dùng lại 15–20 tảng đá của kit, xoay và co giãn khác nhau;
   - khoảng 40% số tảng nhô ra 0,5–2 m;
   - nghiêng −12° đến +12°;
   - 2–3 lớp theo chiều sâu.

   Phần ghép dùng Python có điều khiển, không sculpt tay. Kết quả là **4–6 biến thể**, mỗi cái cao 6, 9 hoặc 12 m. Mặt trên có mép cỏ trùm, chân có vạt đá vụn.
3. **Cụm gờ Medium:** 4–6 biến thể, cao 1,5–2,8 m.
4. **Small:** 6–10 mẫu đá vụn và sỏi, lấy từ kit hoặc thu nhỏ đá kit.
5. **Cây:**
   - thông 3 cỡ (khoảng 5, 7 và 9 m) và cây tán tròn 3 cỡ (khoảng 4, 5 và 6 m), dùng mô hình kit, chỉnh màu theo `PALETTE` v2;
   - bụi cây, cỏ cụm và hoa của kit, cho việc rải sau này.
6. **Vật liệu dùng chung:**
   - **Đá:** màu loang theo hướng mặt; rìa sáng mảnh; rêu trên mặt hướng lên. Không dùng ảnh vân nứt.
   - **Đất:** cỏ xanh vàng chuyển dần sang đất, theo độ dốc và độ cao.
   - **Nước:** xanh ngọc, có bọt.

   Màu chỉ lấy từ `PALETTE` (`v2_*`, thêm khoá `ak_*` nếu thiếu).
7. **Render** vào `blender/out/ak_*.png`:
   - `ak_hero` (các biến thể vách, có người);
   - `ak_medium`;
   - `ak_small`;
   - `ak_trees`;
   - `ak_materials` (quả cầu và tấm phẳng của từng vật liệu);
   - `ak_contact` (cận chỗ vách chạm đất).
8. **`blender/out/ak_stats.json`:** số tam giác và số vật liệu của từng tài sản. Ghi nguồn kit và giấy phép vào `assets/LICENSES.md`.

## Commands
- Chạy: ghi `asset_kit` vào `STEP`, rồi `python blender/bmcp.py execute_code blender/index_scene/run.py`.

## Code style
Như các script `index_scene`:
- ghi chú tiếng Việt;
- số liệu ra file;
- tên đối tượng theo cấp: `KIT_Hero_*`, `KIT_Med_*`, `KIT_Small_*`, `KIT_Tree_*`.

## Testing strategy
Không viết test, theo yêu cầu của bạn. Kiểm bằng ảnh và số:
- **Tỉ lệ:** đo bằng người 1,8 m.
- **Chỗ tiếp xúc:** vách cắm vào đất, không lơ lửng, có vạt đá ở chân.
- **Không lặp lộ:** khi đứng cạnh nhau, không thấy hai biến thể là cùng một mẫu.
- **Ngân sách tam giác dự kiến:** Hero ≤ 4k, Medium ≤ 1k, Small ≤ 200, cây ≤ 1,5k. Đây là ngân sách đề xuất. `optimize-export` sẽ chốt lại và làm LOD.
- **Màu:** chạy `verify.mjs` trên `ak_hero` so với `measure-meshy-rock.json`.

## Boundaries
- **Luôn làm:** ghi nguồn và giấy phép; màu chỉ trong `PALETTE`; giữ hướng (c) không vân nứt.
- **Hỏi trước khi:** tải thêm tài sản; dùng Meshy hoặc tạo bằng AI (tốn credit); vượt ngân sách tam giác.
- **Không bao giờ:**
  - dùng ảnh tham chiếu có bản quyền (Genshin, Meshy, Substance) làm texture;
  - sao chép tài sản của game khác;
  - nhập API key vào chat.

## Success criteria
- Scene `AssetKit` dựng lại được bằng một lệnh.
- Mỗi dòng trong bảng "Số lượng cần" có tài sản tương ứng.
- Có đủ 6 ảnh và `ak_stats.json`.
- Bạn duyệt.

## Out of scope (để các module sau)
- Đặt tài sản lên bản đồ, xử lý tiếp xúc tại chỗ, rải cỏ: `set-dressing`.
- LOD, gộp mesh, xuất glb: `optimize-export`.

## Quyết định đã chốt (2026-12-04)
1. **Đá:** phương án (a). Dùng đá kit, tô lại bằng shader màu loang theo hướng mặt, có rêu trên mặt hướng lên.
2. **Ngân sách tam giác:** giữ mức đề xuất. Mức chính thức và LOD chốt ở `optimize-export`.
3. **Cầu gỗ:** làm `KIT_Bridge_*`, dài 6–10 m.
4. **`KIT_Hero_*` dùng được cả mặt trước lẫn mặt sau,** lật gương hay xoay đều không lộ mặt hở. Như vậy 26 chỗ đặt có nhiều cách biến đổi, không lộ lặp.

## Câu hỏi mở (đã trả lời)
1. **Đá:** kit chỉ có 3 tảng Rock_Medium, không có normal map, và texture `Rocks_Diffuse` là atlas UV. Bạn chọn:
   - **(a)** chỉ dùng đá kit, tô lại bằng vật liệu màu loang theo hướng mặt. Tôi đề xuất cách này: miễn phí và khớp hướng (c).
   - **(b)** thêm đá do Meshy tạo. Cách này tốn credit; tôi sẽ đưa danh sách để bạn duyệt trước.
2. **Ngân sách tam giác ở trên:** bạn có máy mobile mục tiêu cụ thể để chốt luôn không, hay để đến `optimize-export`?
