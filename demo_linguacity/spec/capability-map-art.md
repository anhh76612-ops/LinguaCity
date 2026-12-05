# Capability Map: Quy trình sản xuất bản đồ 3D stylized (Blender → web)

Đã duyệt 2026-12-04. Phạm vi: toàn bản đồ index; thước đo ô 1 m, người 1,8 m; bảng tham chiếu là ảnh ghép trong repo.
| Module id | Trách nhiệm | Phụ thuộc |
|---|---|---|
| `art-reference` | Bảng tham chiếu, bảng màu đo bằng công cụ, cập nhật STYLE_BIBLE | — |
| `blockout` ([SPEC](SPEC-blockout.md), implemented) | Khối xám toàn bản đồ index: tầng địa hình, khối vách, sông, thác, đường, vùng xây; người 1,8 m; camera; ~30% ô xây được | art-reference |
| `lighting-pass` ([SPEC](SPEC-lighting-pass.md), proposed) | Mặt trời, trời, sương trên bản khối xám; 1–2 preset | blockout |
| `asset-kit` ([SPEC](SPEC-asset-kit.md), proposed) | Tài sản Hero / Medium / Small theo số lượng blockout cần, vật liệu, giấy phép | art-reference, blockout |
| `set-dressing` | Thay khối xám bằng tài sản, xử lý tiếp xúc, rải thực vật | asset-kit, lighting-pass |
| `optimize-export` | LOD, instancing, ngân sách mobile, xuất glb, giao cho web `terrain-style` | set-dressing |

Thứ tự build: art-reference → blockout → (lighting-pass ∥ asset-kit) → set-dressing → optimize-export.

Bản đồ web cũ `spec/capability-map.md` giữ nguyên. Thêm một dòng liên kết: module `optimize-export` là nơi cung cấp tài sản cho `terrain-style`.

