# Thiết kế tách ba tầng cho hệ thống đường

## Mục tiêu

Tách hệ thống đường của preview thành ba tầng có phụ thuộc một chiều để việc
quy hoạch, mạng giao thông và dựng hình không còn ghi lẫn trạng thái của nhau.
Người chơi vẫn vẽ/xóa/nâng cấp đường, tìm đường vòng, bắc cầu và lái xe như
hiện tại.

Nguồn trạng thái bền vững duy nhất là command log. `ADD_STROKE` mang stroke
nguyên gốc `{ id, points, width, surface, isBridge }`; `REMOVE_STROKE`,
`SET_SURFACE`, `TERRAIN_GRADE` và `SCENERY_EDIT` mang thay đổi có ý nghĩa của
người chơi. Grid, graph, san nền, mesh, props và lane graph đều là derived
state được tái tạo theo thứ tự cố định khi log này thay đổi. `localStorage`,
undo và redo chỉ lưu command log, không lưu cell hay mesh.

## Ranh giới và luồng dữ liệu

`road-grid.js` nhận nét vẽ và môi trường quy hoạch, kiểm tra công trình, nước,
độ dốc và chi phí; nó trả về footprint `cells`, thông tin cầu/đường dẫn và
`centerlines`. Mỗi cell chỉ giữ dữ liệu quy hoạch: `surface`, `width`,
`bridgeId`, `edgeIds` cùng cao độ/cầu cần thiết để tái dựng mặt đường.

`road-graph.js` nhận kết quả hợp lệ của grid. Nó là chủ sở hữu duy nhất của
`RoadNode` và `RoadEdge`: lọc RDP, tạo các đoạn Bézier/fillet, cắt edge ở giao
điểm, phân loại hub/vòng xoay và sinh lane graph. `edgeIds` trong grid chỉ là
tham chiếu sang các edge này; không có `roadCurveId` trên cell.

`road-mesh.js` nhận `{ nodes, edges }` và `surfaceY`; nó trả `THREE.Group` gồm
ribbon, hub, skirt và mặt cầu. Module này không import `town`, `waterAt`,
blocker hoặc bất cứ hàm quy hoạch nào. `road-props.js` nhận cùng graph để dựng
vạch sơn, đèn, biển báo và lát trang trí.

`planning-preview.js` điều phối theo thứ tự `roadGrid.planStroke()` →
`roadGraph.addStroke()` → `roadMesh.rebuild()`. Nó là nơi duy nhất biết
terrain/town/blocker, và chuyển các hàm môi trường đó vào grid khi lập kế hoạch.
Nó công bố `roads:updated` cùng snapshot bất biến `{ strokes, grid, graph }`;
terrain, mesh/props và traffic chỉ lắng nghe snapshot này. API thay đổi log là
`RoadSystem.dispatch({ type, ...payload })` với `ADD_STROKE`,
`REMOVE_STROKE`, `SET_SURFACE`, `TERRAIN_GRADE`, `SCENERY_EDIT`, `UNDO`,
`REDO` và `LOAD_COMMANDS`.

## Lựa chọn

Di trú có kiểm soát theo adapter trong một thay đổi hoàn chỉnh: chuyển các
thuật toán xác định hình dạng từ `road-shapes.js` vào graph, chuyển kiểm tra
route/cầu/A* vào grid, rồi chuyển primitive THREE ở `streets.js` và
`road-structures.js` vào mesh/props. Cách này loại bỏ trạng thái hai nguồn
thật (`roadCurveId`, `roadVisualId`, `overhangBlockedCell`) thay vì giữ adapter
lâu dài. Các file cũ bị xóa sau khi mọi importer đã dùng bốn module mới.

Trước khi chuyển importer, `preview/road-shapes.js` được tạo lại như shim
tương thích tối thiểu, export đủ tên cũ với giá trị an toàn để preview bundle
không bị đứt. Shim chỉ là cầu build; nó bị xóa ở task cuối cùng, không được trở
thành nguồn state hay implementation mới.

Không thay đổi luật chơi: giới hạn bề rộng 1–4 ô, giới hạn nét 60 đơn vị, luật
cầu/độ dốc hiện có và cách lane graph phục vụ traffic vẫn được bảo toàn.

## Ngoài phạm vi

- Không đổi giao diện điều khiển hay dữ liệu lưu của người chơi ngoài việc đọc
  được snapshot cũ một lần và lưu theo schema mới.
- Không thay đổi mỹ thuật vật liệu, quy tắc chi phí hay AI giao thông.
- Không để renderer tự sửa cell, tự tìm đường vòng hoặc từ chối va chạm.

## Rủi ro đã biết

`preview/road-shapes.js` không còn trong working tree, nhưng nhiều source file
vẫn import nó. Các hàm cần thiết có bản lưu trong `repomix-output.xml`; chúng
phải được di trú vào `road-graph.js` trước khi bất cứ importer cũ nào bị thay
đổi. Đây cũng là lý do baseline build hiện không đáng tin cho đến task di trú
đầu tiên.
