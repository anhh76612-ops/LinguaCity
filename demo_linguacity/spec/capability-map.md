# Capability Map: Thiết kế lại địa hình, giao diện và cơ chế xây dựng (tham khảo SimCity / Cities: Skylines)

| Module id | Trách nhiệm | Phụ thuộc | Spec |
|---|---|---|---|
| `terrain-style` | Heightmap, mesh cỏ/vách/nước, bảng màu, ánh sáng, sương, rải cây, camera orbit | — | [SPEC-terrain-style.md](SPEC-terrain-style.md) (approved) |
| `terrain-editing` | Bút nâng/hạ/làm phẳng/làm mượt, stamp bậc thềm, undo/redo, cập nhật mesh theo chunk | terrain-style | [SPEC-terrain-editing.md](SPEC-terrain-editing.md) (approved) |
| `build-tools-ui` | Giao diện xây dựng: đường, zone, công trình, tự san nền | terrain-editing | chưa viết |

Thứ tự build: `terrain-style` → `terrain-editing` → `build-tools-ui`

Hợp đồng ở ranh giới (do `terrain-style` cung cấp):
- `Heightmap` (sample, setHeight, slope, dirtyChunks)
- `rebuildChunk(id)`
- `tokens` dùng chung


Liên kết: tài sản và địa hình cho `terrain-style` được cung cấp bởi module `optimize-export` của [capability-map-art.md](capability-map-art.md).
