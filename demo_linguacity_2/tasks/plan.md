# Kế hoạch triển khai: demo_linguacity_2 — V1

Spec gốc: [spec/SPEC.md](../spec/SPEC.md) (approved 2026-12-05) · Danh sách việc: [todo.md](todo.md)

## Tổng quan

Dựng mới một trang web three.js. Trang gồm:
- một heightfield làm nguồn dữ liệu duy nhất;
- mesh địa hình liền, chia chunk, trong đó vùng cỏ mượt và vùng vách góc cạnh;
- nước theo bố cục cũ;
- cây, đá, hoa MegaKit rải tự động;
- cọ chỉnh đất;
- bảng thanh trượt cho từng cơ chế;
- trao đổi hai chiều với Blender.

Làm theo **lát dọc**: sau mỗi giai đoạn, trang chạy được và bạn thử được ngay trên trình duyệt và trong Blender.

## Quyết định kiến trúc

1. **Lưới heightfield bước 0,5 m.** Bản đồ rộng 128 × 128 m, phủ vùng của bản cũ, tức 257² mẫu. Chunk 16 m, tổng 8 × 8 = 64 chunk. Mỗi lần cọ chỉ dựng lại vài chunk. 64 draw call cho đất vẫn nằm trong ngân sách 150. PNG trao đổi với Blender dùng cùng lưới 0,5 m.
2. **Bố cục bản đồ chép công thức từ bản cũ** (`demo_linguacity/preview/terrain.js`): đồi, núi, lòng suối, thác, ghềnh, bờ biển. Công thức chỉ dùng **một lần** để điền heightfield lúc khởi tạo. Sau đó mọi thứ đọc từ heightfield. Đường suối và mặt nước (`riverX`, `riverWidth`, `waterHeight`, `coastZ`) giữ dạng hàm để dựng nước.
3. **Mesh lai trong một geometry.** Mỗi tam giác có đỉnh riêng (non-indexed), nhưng **vị trí đỉnh** luôn tính từ cùng một hàm của toạ độ lưới. Nhờ vậy hai tam giác kề nhau trùng đỉnh tuyệt đối, mesh liền. Pháp tuyến của mỗi đỉnh = trộn giữa pháp tuyến mượt và pháp tuyến mặt, theo `cliffWeight` (C1) và `facet` (C2).
4. **Chia nhỏ tam giác vách theo cạnh.** Mặt vách dốc trên lưới 0,5 m sẽ bị kéo dài theo chiều đứng. Cạnh nào dài hơn ngưỡng thì được chia, và quyết định chia **chỉ phụ thuộc hai đầu cạnh**. Vì thế hai tam giác (hoặc hai chunk) chung cạnh luôn chia giống nhau, không sinh khe chữ T. Đây là việc rủi ro nhất, nên làm sớm.
5. **Biến dạng vách là hàm của vị trí** (nếp gấp, nghiêng, bậc lớp, viền cỏ, chân loe). Luật góc ≥ 130° được kiểm tra sau khi biến dạng. Đỉnh nào làm góc quá gắt thì giảm biên độ nếp tại đỉnh đó, rồi lặp vài vòng. Bước giảm này cũng tất định, nên mép chunk vẫn khớp nhau.
6. **Thông số sống trong một registry.** `tokens.js` chứa giá trị mặc định. Mỗi cơ chế đăng ký nhóm thanh trượt của mình vào `tools/tune-panel.js`. Khi kéo thanh trượt:
   - thông số màu và ánh sáng cập nhật ngay;
   - thông số hình khối thì dựng lại các chunk (có debounce).
7. **MegaKit nạp bằng `GLTFLoader`.** Mỗi mesh con của mỗi mẫu là một `InstancedMesh`. Giữ nguyên texture và hình của kit, chỉ nhân thêm một hệ số tông màu chung.
8. **Xuất `.glb` bằng `GLTFExporter`**, có sẵn trong gói `three`, không phải thư viện mới. Xuất đất, nước và cây ở trạng thái hiện tại, tỷ lệ 1 đơn vị = 1 m.
9. **Test chạy bằng `node --test`.** Module ESM được nạp qua `tests/load.cjs`, theo cách `terrain-v2/tests/load.cjs` đang làm (esbuild bundle trong bộ nhớ).
10. **Server xem:** thêm cấu hình `demo2-static` vào `.claude/launch.json` (cổng 5181, gốc `demo_linguacity_2/`).

## Đồ thị phụ thuộc

```
T1 khung + camera
 └─ T2 heightfield + bố cục
     └─ T3 mesh liền vùng cỏ + công cụ chụp
         ├─ T4 xuất .glb (xem trong Blender)
         └─ T5 phân loại dốc + vách flat shading (C1)
             ├─ T6 bảng chỉnh ?tune=1
             ├─ T7 cọ + undo/redo (C9)
             └─ T8 ép dải dốc thành tường + 4 dạng (C1)
                 └─ T9 nếp gấp + luật 130° (C4a)
                     └─ T10 nghiêng, bậc lớp, viền cỏ, chân loe (C4b)
                         └─ T11 màu vách + vùng chuyển (C3, C5)
T2 ─ T12 nước, bờ, thác (C6)
T3 ─ T13 nạp MegaKit ─ T14 luật rải + rải lại khi cọ (C7)
T5 ─ T15 ánh sáng, sương, bóng (C8)
tất cả ─ T16 hiệu năng + ?quality=mobile
T2 ─ T17 Blender: terrain_sculpt.blend + export_heightmap.py + ?map=blender (C10)
```

## Danh sách việc

### Giai đoạn A — Nền móng (thấy địa hình mượt, xoay 360°, mở được trong Blender)
- [ ] T1: Khung trang, build, camera, launch config
- [ ] T2: Heightfield và bố cục bản đồ cũ
- [ ] T3: Mesh liền theo chunk, vùng cỏ mượt, công cụ chụp nhiều góc
- [ ] T4: Xuất `.glb` để xem trong Blender

**Checkpoint A:** test xanh, build sạch. Bạn mở trình duyệt thấy thung lũng giống hình bản cũ, xoay 360° được, mở file `.glb` trong Blender được.

### Giai đoạn B — Cơ chế cỏ / vách và cọ
- [ ] T5: Phân loại dốc C1, vách flat shading, `?view=slope`
- [ ] T6: Bảng chỉnh `?tune=1` (C1, C2) và nút Xuất thông số
- [ ] T7: Cọ nâng / hạ / làm phẳng / làm mượt, undo/redo, dựng lại chunk ≤ 30 ms

**Checkpoint B:** bạn kéo cọ trên trình duyệt: chỗ dốc tự thành vách góc cạnh, chỗ thoải thành cỏ. Bạn chỉnh ngưỡng bằng thanh trượt.

### Giai đoạn C — Bốn dạng mặt dốc, ép tường, hình và màu vách
- [ ] T8: Ép dải dốc thành tường (dịch ngang, 3 kiểu nghiêng) + phân loại cỏ / sườn đất / vách đất / vách đá
- [ ] T9: Nếp gấp dọc và luật góc ≥ 130° (tối đa 2 góc gắt / 10 m)
- [ ] T10: Bậc lớp, viền cỏ mép trên, chân loe
- [ ] T11: Màu sườn đất / vách đất / vách đá (C5) và vùng chuyển (C3)

**Checkpoint C:** bạn so vách với Demo_1/2 trên trình duyệt và trong Blender. Bạn chỉnh từng thông số C3–C5 và chốt giá trị.

### Giai đoạn D — Nước, thực vật, ánh sáng
- [ ] T12: Sông, biển, bãi cát, bọt, thác C6; khoá cọ không cho đất xuyên mặt nước
- [ ] T13: Nạp MegaKit thành InstancedMesh, ghi `assets/LICENSES.md`
- [ ] T14: Luật rải C7 và rải lại khi cọ
- [ ] T15: Ánh sáng, sương, bóng C8

**Checkpoint D:** toàn cảnh đủ thành phần. Bạn chơi thử và so với Demo_1/2.

### Giai đoạn E — Hiệu năng và Blender
- [ ] T16: Đo và tối ưu, mức `?quality=mobile`
- [ ] T17: `terrain_sculpt.blend` + `export_heightmap.py` + `?map=blender`

**Checkpoint cuối:** đạt đủ 11 Success Criteria của spec. Bạn duyệt V1.

## Rủi ro và cách giảm

| Rủi ro | Mức | Cách giảm |
|---|---|---|
| Ép tường làm mesh tự cắt hoặc lệch ở mép chunk | Cao | Chỉ dịch ngang, mặt cắt đi xuống đơn điệu theo độ cao; độ dịch là hàm của heightfield toàn cục nên hai chunk ra cùng đỉnh. Có test dốc mẫu, test mép chunk, nền hồng 26 góc. (Bỏ hướng chia nhỏ tam giác: 2026-12-05) |
| Cọ chậm vì ép phụ thuộc vùng rộng quanh nét cọ | Trung bình | Giới hạn `maxBandWidth`; chỉ tính lại vùng quanh chunk bẩn và chỉ dựng lại chunk có đỉnh thật sự đổi |
| Luật 130° làm nếp gấp quá nông, vách trông phẳng | Trung bình | Thanh trượt `foldSpacing` / `foldDepth` để bạn chỉnh. Thêm bậc lớp và màu C5 tạo chi tiết thay cho nếp sâu |
| Dựng lại chunk vượt 30 ms khi đã có chia nhỏ và nếp gấp | Trung bình | Đo từ T7 và đo lại sau T8–T10. Nếu vượt thì chuyển tính mesh sang Web Worker, hoặc giảm chunk xuống 8 m |
| Texture MegaKit lệch tông so với Demo_1/2 (ảnh phẳng màu) | Trung bình | Hệ số tông chung. Nếu vẫn lệch, hỏi bạn có cho thay vật liệu bằng màu phẳng không |
| Heightfield 0,5 m làm mất chi tiết lòng suối hẹp so với lưới bám suối của bản cũ | Thấp | Kiểm tra ở T2–T3. Nếu thiếu, khắc lòng suối riêng hoặc dùng bước 0,25 m quanh suối |
| Cập nhật thông số hình khối qua bảng chỉnh bị giật | Thấp | Debounce, chỉ dựng lại chunk trong khung nhìn trước |

## Câu hỏi mở
- Không có câu hỏi chặn.
