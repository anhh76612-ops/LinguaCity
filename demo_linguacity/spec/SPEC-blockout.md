# Spec: blockout, bản V1

Status: implemented (duyệt 2026-12-04). Đây là module thứ 2 trong [capability-map-art.md](capability-map-art.md) và phụ thuộc vào `art-reference` (đã xong).
Phong cách lấy theo [STYLE_BIBLE v2](../terrain-v2/style/STYLE_BIBLE.md), nhất là mục 3a (thước đo) và 3b (Hero / Medium / Small).

## Objective
Dựng **toàn bản đồ index bằng khối xám trơn**: chỉ hình hộp, hình trụ và mặt phẳng, chưa có vật liệu hay chi tiết. Mục đích là chốt các thứ sau trước khi làm tài sản:
- **Tỉ lệ:** vách cao bao nhiêu thì vừa mắt so với người 1,8 m; đường rộng bao nhiêu.
- **Bố cục:** Hero / Medium / Small nằm ở đâu, chiều sâu nhiều lớp, đường dẫn mắt.
- **Lối chơi:** vùng xây được khoảng 30%; lối đi lại giữa các tầng (dốc, cầu thang, cầu); vật cản.
- **Camera:** 3 góc chính, cộng một góc chơi game nhìn chéo từ trên xuống.

Ở bước này, sửa một vách hay một góc nhìn chỉ là đổi vài số trong file cấu hình.

**Người dùng tài liệu:** bạn duyệt bằng ảnh render, tôi dựng.

**Đạt khi:** bạn duyệt bộ ảnh blockout và số liệu. Sau đó module `lighting-pass` và `asset-kit` được bắt đầu.

## Đầu vào
- `blender/index_scene/data/index_terrain.json`: lưới 321×249 ô, mỗi ô 0,5 m (≈160×124 m), có độ cao `h`, mặt nước `w`/`wy`, mực biển −1,54. Đọc bằng `lib.load_layout()`.
- Bố cục giữ đúng index: biển, sông và ghềnh, thác, núi.
- Hai ảnh `refs/ref-iso.png` và `ref-old_4.png` dùng để so tỉ lệ và bố cục.

## Sản phẩm (deliverables)
1. **`blender/index_scene/blockout.py`** dựng scene **`Blockout`** mới. Các scene cũ (`LinguaIndex`, `StylizedTest`, `LinguaSimple`) giữ nguyên.
   - **Địa hình khối:** lấy độ cao index, làm mượt rồi gom thành các **tầng rõ ràng**, gồm bờ biển và sông, đồng bằng, 2–3 tầng đồi, cao nguyên, núi. Thêm gò, sống đất, chỗ sụt bằng cách dùng lại hàm `green_frac` và thuật tự chỉnh biên độ `AMP` trong `st_patch.py`, để đạt khoảng 30% ô xanh.
   - **Vách:** dùng khối trụ và khối hộp xám, tách theo cấp **Hero** (vách thác, núi chính) và **Medium** (gờ thấp 1,4–2,6 m). Mỗi khối là một đối tượng riêng, có tên `BO_Hero_*` hoặc `BO_Med_*`.
   - **Nước:** mặt phẳng xanh xám cho biển, sông, hồ. Thác là một tấm đứng.
   - **Đường đi và lối lên xuống giữa các tầng:** dải phẳng màu nhạt. Dốc và cầu thang là khối nêm. Cầu là khối hộp dài.
   - **Cây:** chỉ dùng khối nón (thông) và khối cầu (cây tròn), cho thấy vị trí các **cụm** và khoảng trống. Không đặt từng cây chi tiết.
   - **Hình nhân 1,8 m:** đặt khoảng 8 cái ở chân vách, trên cầu, ở vùng xây, ở ven sông.
   - **Vùng xây gợi ý:** 2–4 khu đất xanh đủ lớn cho một thị trấn. Vẽ đường viền trên lớp phủ.
2. **`blockout_config.json`** (cạnh script): mọi con số bố cục nằm ở đây. Gồm danh sách vách (vị trí, kích thước, cấp), tầng địa hình, đường, cụm cây, camera, mục tiêu % ô xanh. Muốn sửa bố cục thì chỉ sửa file này.
3. **Render**, lưu vào `blender/out/bo_*.png`, dùng Workbench hoặc Eevee xám cho nhanh:
   - **`overview`**, **`river`**, **`cliffs`**: dùng 3 góc có sẵn trong `lib.VIEWS`.
   - **`game`**: góc chơi game, nhìn chéo khoảng 50° từ trên xuống, thấy chừng 40×40 m.
   - **`human`**: cận cảnh chân vách, có hình nhân để đánh giá tỉ lệ.
   - **`build`**: lớp phủ xanh, vàng, đỏ trên toàn bản đồ. Dùng lại cách tô màu ô của `st_patch.py`.
   - **`plan`**: nhìn thẳng từ trên xuống, có lưới, đánh dấu Hero / Medium và vùng xây.
4. **`blender/out/bo_stats.json`:**
   - % ô xanh, vàng, đỏ;
   - số khối Hero và Medium;
   - độ cao vách lớn nhất, nhỏ nhất, trung vị;
   - số lối lên xuống giữa các tầng;
   - với mỗi vùng xây gợi ý: diện tích, và có lối vào hay không.

## Commands
- Chạy: ghi `blockout` vào file `STEP`, rồi `python blender/bmcp.py execute_code blender/index_scene/run.py`. Cần Blender đang mở và add-on MCP đã bấm Connect.
- Xem số liệu: `cat blender/out/bo_stats.json`

## Project structure
- `blender/index_scene/blockout.py`
- `blender/index_scene/blockout_config.json`
- `blender/out/bo_*.png`
- `blender/out/bo_stats.json`

Dùng lại từ `lib.py`: `load_layout`, `fresh_scene`, `hexc`, `VIEWS`.

## Code style
Như các script `index_scene` hiện có: numpy cho lưới độ cao, bmesh cho mesh, ghi chú tiếng Việt. Hex chỉ đặt trong `PALETTE`; các màu xám của blockout thêm vào với khoá `bo_*`.

## Testing strategy
Không viết test (theo yêu cầu của bạn). Kiểm chứng bằng số liệu và ảnh:
- `bo_stats.json`: ô xanh trong khoảng 28–32%; vách Hero cao 6–10 m (có thể cao hơn ở núi chính); mỗi tầng có ít nhất một lối lên xuống.
- Tôi tự xem 7 ảnh và đối chiếu với `ref-iso`, `old_4` theo các tiêu chí:
  - silhouette có nhiều lớp không;
  - các vách có thẳng hàng không;
  - hình nhân so với vách có hợp lý không;
  - vùng xây có liền mạch không.

  Sửa 1–2 lượt, sau đó gửi cho bạn duyệt.

## Boundaries
- **Luôn làm:**
  - giữ bố cục index;
  - mọi số bố cục để trong file config;
  - đặt tên đối tượng theo cấp;
  - ghi số liệu ra file thay vì in ra màn hình (kết quả in qua MCP bị cắt).
- **Hỏi trước khi:**
  - đổi vị trí sông, biển, thác;
  - thêm hay bỏ một vùng xây gợi ý;
  - đổi tỉ lệ 30%.
- **Không bao giờ:**
  - thêm vật liệu, texture, tài sản kit hay chi tiết ở bước này;
  - xoá hay ghi đè các scene và script cũ.

## Success criteria
- Scene `Blockout` dựng lại được bằng một lệnh, từ file config.
- Có đủ 7 ảnh và `bo_stats.json` đạt các ngưỡng ở mục Testing strategy.
- Bạn duyệt bố cục, tỉ lệ và vùng xây.

## Out of scope (để các module sau)
- Ánh sáng màu, trời, sương: `lighting-pass`. Blockout chỉ dùng một mặt trời trắng để thấy khối.
- Đá, cây, cỏ thật và vật liệu: `asset-kit`, `set-dressing`.
- Xuất glb và chạy trên web: `optimize-export`.

## Quyết định đã chốt
- Góc chơi game: nhìn chéo 50°, thấy khoảng 40×40 m (duyệt "dùng đề xuất").
- **Vùng xây: giữ 2 vùng** (bạn chốt sau lượt 4). Một khu lớn ở đồng bằng phía bắc, khoảng 1.600 m², và một khu cạnh sông, tầng 1, khoảng 350 m². Mặt bằng của hai khu được giữ bằng `zones.sites` trong config.

## Câu hỏi mở (đã trả lời, giữ lại để tham khảo)
1. **Vùng xây gợi ý:** tôi định đặt 2–4 khu trên đồng bằng ven sông và trên cao nguyên. Bạn có muốn chỉ định vị trí thị trấn chính không, ví dụ chỗ có nhà và cầu trong ảnh index?
2. **Góc chơi game:** nhìn chéo khoảng 50°, thấy chừng 40×40 m, có hợp với ý bạn về màn hình xây dựng trên điện thoại không?
