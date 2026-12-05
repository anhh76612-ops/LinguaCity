# Plan: terrain-editing V1 (terrain-v2)

Spec: [../spec/SPEC-terrain-editing.md](../spec/SPEC-terrain-editing.md) (approved 2026-12-05) · Task list: [todo-terrain-editing.md](todo-terrain-editing.md)

`plan.md` và `todo.md` (terrain-style V1, còn 8 việc chưa đánh dấu) giữ nguyên, không ghi đè.

## Quyết định kỹ thuật
- **Một nguồn dữ liệu.** Ở chế độ `?mode=edit`, mọi mesh đọc **chỉ từ `gen.heightmap`**. Nếu chỗ nào lỡ gọi `gen.heightAt` hay `gen.fieldsAt` trong `mesh/edit-*.js` thì coi là lỗi.
- **Mesh theo chunk.**
  - Mỗi chunk 32 m là 1 `THREE.Mesh` mặt đất cộng 1 nhóm đá. Dựng lại chunk thì thay geometry và cập nhật instance.
  - Không dùng lại hàm của `terrain-mesh.js`, vì hàm đó dựng toàn bản đồ và đọc hàm giải tích.
- **Lưới hiển thị.**
  - Bước 2 m lấy từ `EDIT.meshStep` → 16×16 ô mỗi chunk, tức 512 tam giác mặt đất mỗi chunk, cả bản đồ khoảng 18k.
  - Đường chéo của ô theo quy ước có sẵn trong `heightmap.js`, để mặt đất và `surfaceAt` trùng nhau.
  - Đỉnh biên chunk lấy cùng ô heightmap, nên không có khe nứt.
- **Đá.**
  - 3 `InstancedMesh` cho toàn bản đồ, mỗi mẫu đá một cái.
  - Mỗi chunk giữ một dải chỉ số instance riêng. Dựng lại chunk chỉ ghi lại đúng dải đó và đặt `count`/`setDrawRange` theo tổng. Nếu cách này phức tạp thì mỗi chunk dùng 3 `InstancedMesh` riêng (tốn thêm draw call; số cụ thể đo ở checkpoint 2).
  - Hash theo toạ độ ô để chọn mẫu, góc xoay và tỉ lệ.
- **Chuột** (camera hiện tại: trái = kéo bản đồ, phải hoặc giữa = xoay, lăn = zoom).
  - Khi đang cầm cọ: trái = vẽ, phải = xoay (giữ nguyên), giữ Space + trái = kéo bản đồ.
  - Esc: bỏ cọ, mọi thứ về như cũ.
  - Cách này khác spec ở một chi tiết nhỏ: spec ghi "phải/Space = xoay", plan đổi Space thành kéo bản đồ cho hợp với camera sẵn có. Nếu bạn không đồng ý thì đổi lại dễ.
- **Nước, cây, đạo cụ** không dựng ở chế độ edit (theo spec).

## Thứ tự và phụ thuộc
```
T1 xuất đá glb ─┐
T2 mesh mặt đất theo chunk + ?mode=edit ─┴─→ T3 khối đá theo dốc ─→ [CP1: duyệt hình]
T4 cọ + lịch sử (thuần) ─→ T5 editor: raycast, nét cọ, dựng lại ─→ T6 đủ 5 cọ + thanh công cụ ─→ [CP2: đo + duyệt]
```
- T1 và T2 độc lập. T4 không cần T1–T3.
- Việc rủi ro nhất là đá trên dốc có ra dáng "vách" hay chỉ như đá rải lẻ. Việc này nằm ở T3, nên checkpoint 1 đặt ngay sau T3 để bạn duyệt hình trước khi làm phần cọ.

## Rủi ro
| Rủi ro | Mức | Cách xử lý |
|---|---|---|
| 3 tảng kit đặt trên dốc trông giống đá rải lẻ, không ra vách | Cao | Đặt dày, chồng lớp, vùi sâu, tỉ lệ theo độ dốc. Duyệt ở CP1. Không đạt thì báo bạn, không vá vô tận. |
| Dựng lại chunk chậm hơn 8 ms | Vừa | Chỉ tính lại pháp tuyến và màu trong chunk. Đá tách dải. Giới hạn số chunk mỗi khung hình. |
| Lưới 2 m làm sườn dốc nhìn răng cưa | Vừa | `meshStep` chỉnh được trong tokens. Thử 1 m và đo số tam giác ở CP1. |
| Xung đột chuột với camera | Thấp | Quy ước ở trên. Esc trả về như cũ. |

## Checkpoint
- **CP1 (sau T3):** ảnh bản đồ seed 1 ở `?mode=edit` từ 2 góc, kèm số tam giác và số đá. Bạn duyệt hình xong mới làm T5–T6.
- **CP2 (sau T6):** đo đủ 5 mục "Kiểm chứng" trong spec, kèm ảnh trước/sau từng cọ. Test cũ `tests/*.cjs` phải còn chạy qua.
