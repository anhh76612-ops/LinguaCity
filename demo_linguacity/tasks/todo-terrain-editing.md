# Todo: terrain-editing V1

Đọc kèm: [plan-terrain-editing.md](plan-terrain-editing.md) · Spec: [SPEC-terrain-editing.md](../spec/SPEC-terrain-editing.md)

Lệnh chung:
- Build web: `node demo_linguacity/terrain-v2/build.cjs`
- Xem: `terrain-v2/index.html?mode=edit&debug=1`
- Test cũ (chỉ chạy, không viết thêm): `node demo_linguacity/terrain-v2/tests/<file>.test.cjs`

---

## Task 1: Xuất 3 tảng đá kit sang glb (S)
- [x] `blender/index_scene/export_kit_rocks.py`:
  - nhập `Rock_Medium_1/2/3`;
  - đặt gốc ở đáy giữa, đưa về đơn vị mét;
  - vật liệu một màu đá lấy từ PALETTE;
  - xuất `terrain-v2/assets/rocks/rock_medium_{1,2,3}.glb`.
- [x] Ghi `terrain-v2/assets/LICENSES.md`: Quaternius Stylized Nature MegaKit, CC0.
- **Chấp nhận:** 3 file glb, mỗi file ≤ 600 tam giác, đáy ở y = 0, kích thước khoảng 2.5–3.5 m.
- **Kiểm:** `./bg.sh export_kit_rocks`, log in ra kích thước và số tam giác.
- **Phụ thuộc:** không.

## Task 2: Mesh mặt đất theo chunk + chế độ `?mode=edit` (M)
- [x] `style/tokens.js`: thêm `EDIT` gồm `meshStep: 2`, `grassMaxDeg: 25`, `rockMinDeg: 40`, `minH`, `maxH`, `rebuildPerFrame`, `rockSink`, và các khoá màu lấy từ PALETTE.
- [x] `mesh/edit-ground.js`:
  - `buildGroundChunk(hm, id, opt)` là hàm thuần, trả về `{pos, col, tris}`;
  - `makeGroundChunk` / `updateGroundChunk` dùng THREE;
  - mỗi mặt một màu theo độ dốc, biến thiên nhẹ bằng hash.
- [x] `scene.js` + `main.js`: khi `?mode=edit` thì chỉ dựng 36 chunk mặt đất, không có nước, cây hay đạo cụ. Lộ `__terrainV2.edit` để kiểm tra từ console.
- **Chấp nhận:**
  - bản đồ seed 1 hiện đúng hình dáng tổng thể như chế độ xem;
  - lệch đỉnh biên giữa các chunk bằng 0;
  - dựng 1 chunk ≤ 3 ms.
- **Kiểm:** đoạn script trên console đo đỉnh biên và thời gian; ảnh chụp màn hình.
- **Phụ thuộc:** không.

## Task 3: Khối đá trên chỗ dốc (M)
- [ ] `mesh/edit-rocks.js`:
  - chọn ô có dốc ≥ `rockMinDeg`;
  - hash ô để chọn mẫu, góc xoay quanh pháp tuyến và tỉ lệ;
  - xoay theo pháp tuyến, vùi `rockSink`;
  - InstancedMesh, mỗi chunk một dải instance;
  - có `updateRockChunk(id)`.
- **Chấp nhận:**
  - 100% ô dốc có đá, ô phẳng không có đá;
  - dựng lại đá 1 chunk ≤ 5 ms;
  - tổng mặt đất cộng đá ≤ 300k tam giác.
- **Kiểm:** số liệu trên dòng debug; ảnh 2 góc.
- **Phụ thuộc:** T1, T2.

## ▶ Checkpoint 1: duyệt hình
- [ ] Gửi bạn ảnh seed 1 ở `?mode=edit` từ 2 góc, kèm số tam giác và số đá.
- [ ] Bạn duyệt xong mới làm tiếp. Nếu đá không ra dáng vách thì báo thẳng và hỏi hướng.

## Task 4: Cọ và lịch sử, hàm thuần (S)
- [ ] `edit/brushes.js`:
  - các hàm `raise`, `lower`, `flatten`, `smooth`, `slope(A, B)`;
  - mỗi hàm nhận `(hm, x, z, radius, strength, dt, state)` và trả về diff;
  - lực giảm về mép theo smoothstep;
  - giới hạn độ cao trong `[minH, maxH]`.
- [ ] `edit/history.js`:
  - mỗi nét cọ ghi `{idx, before, after}`, gộp các diff trong cùng một nét;
  - hoàn tác/làm lại, tối đa 50 nét.
- **Chấp nhận:** kéo nhiều nét rồi hoàn tác hết thì heightmap trùng bản gốc từng byte.
- **Kiểm:** script so byte trên console, chạy ở T5.
- **Phụ thuộc:** không.

## Task 5: Editor — kéo cọ nâng/hạ chạy thật (M)
- [ ] `edit/editor.js`:
  - raycast trúng mặt đất chunk;
  - vòng xem trước (line loop bám mặt đất);
  - pointer down/move/up thành một nét cọ;
  - mỗi khung hình dựng lại tối đa `rebuildPerFrame` chunk từ `takeDirty()`.
- [ ] Phân chuột: khi cầm cọ, trái = vẽ, phải = xoay, Space + trái = kéo bản đồ; Esc bỏ cọ. Sửa `view/camera.js` ở mức tối thiểu: thêm cờ chặn chuột trái.
- [ ] Phím 1/2 chọn cọ nâng/hạ; `[` `]` đổi bán kính.
- [ ] Dòng debug hiện thời gian dựng lại chunk (ms, trung bình và tối đa).
- **Chấp nhận:**
  - kéo cọ nâng/hạ thì đất đổi ngay, đá mọc hoặc biến mất theo dốc;
  - ≥ 30 fps khi kéo;
  - dựng lại chunk ≤ 8 ms.
- **Kiểm:** đo bằng debug; ảnh trước/sau.
- **Phụ thuộc:** T2, T3, T4.

## Task 6: Đủ 5 cọ, thanh công cụ, hoàn tác (M)
- [ ] Gắn các cọ san phẳng, làm mượt, làm dốc (A→B). Cọ làm dốc vẽ đường xem trước từ A tới B.
- [ ] `edit/toolbar.js`: nút chọn 5 cọ, thanh trượt bán kính (2–32 m) và lực (0.1–1), nút hoàn tác/làm lại. Màu lấy từ `UI` trong tokens.
- [ ] Ctrl+Z và Ctrl+Y.
- **Chấp nhận:** đủ tiêu chí hoàn thành 1–4 của spec.
- **Phụ thuộc:** T5.

## ▶ Checkpoint 2: đo và duyệt
- [ ] Đo đủ 5 mục "Kiểm chứng" của spec, ghi số liệu vào báo cáo.
- [ ] Chụp ảnh trước/sau từng cọ, cộng cảnh "đắp cao nguyên và khoét thung lũng" từ 2 góc.
- [ ] Chạy lại test cũ `tests/*.cjs`, tất cả phải qua.
- [ ] Báo cáo thẳng chỗ đạt và chưa đạt. Không commit nếu bạn chưa yêu cầu.
