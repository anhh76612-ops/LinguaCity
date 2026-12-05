# Kế hoạch Thiết kế lại Địa hình & Ánh sáng (`01_design`)

**Thư mục làm việc:** `demo_linguacity/01_design/`  
**File kiểm thử chính:** `demo_linguacity/01_design/terrain.html`  
**Nguyên tắc triển khai:** Thực hiện tuần tự từng bước. Sau mỗi bước, build và mở `01_design/terrain.html` để duyệt và chỉnh sửa trước khi chuyển sang bước tiếp theo. Chưa bổ sung các công cụ chỉnh sửa địa hình/vẽ đường để tập trung hoàn thiện thẩm mỹ địa hình trước.

---

## Bước 1 — Dựng khung thư mục `01_design/` & Luồng Build độc lập
*Mục tiêu: Tách riêng toàn bộ mã nguồn địa hình sang `01_design/` để thử nghiệm an toàn mà không ảnh hưởng bản demo hiện tại.*

- [ ] Tạo cấu trúc thư mục `demo_linguacity/01_design/` gồm: `terrain.html`, `terrain.css`, `terrain.js`, `terrain-props.js`, `terrain-earth-colors.js`, `terrain-view.js`, `terrain-preview.js`.
- [ ] Tạo file `01_design/build.cjs` dùng `esbuild` đóng gói ra `01_design/terrain.bundle.js` (cho phép bấm mở trực tiếp `terrain.html` trên trình duyệt).
- [ ] Gỡ bỏ các thanh công cụ quy hoạch/vẽ đường cũ trong `01_design/terrain.html`, giữ lại các nút chuyển góc nhìn camera (`Toàn cảnh`, `Ven suối`, `Ghềnh đá`, `Thác đầu suối`, `Đồi ven suối`, `Sườn núi`, `Vịnh biển`) và nút thu phóng (`+` / `−`).
- [ ] **Xoay camera tự do 360° (kiểu SimCity):** Nâng cấp `01_design/terrain-view.js` cho phép xoay vòng tròn quanh tâm nhìn sang trái/phải tự do (giữ chuột phải kéo, giữ `Shift` + chuột trái kéo, phím `Q`/`E`, hoặc nút xoay nhanh `⟲` / `⟳` trên giao diện); đồng thời cập nhật hướng kéo bản đồ (pan) tự động xoay theo góc nhìn hiện tại.
- [ ] **Nghiệm thu Bước 1:** Chạy `node demo_linguacity/01_design/build.cjs` không lỗi, mở `01_design/terrain.html` hiển thị địa hình gốc ổn định và xoay/kéo/zoom mượt mà ở mọi góc độ.

---

## Bước 2 — Nâng cấp Shader Địa hình 4 lớp (Cách 1: Thuần Shader)
*Mục tiêu: Đạt hiệu ứng thảm cỏ phủ tách lớp trên khối đất/đá có khe nứt dọc (phong cách SimCity / Cities: Skylines nhưng giữ bảng màu ấm của LinguaCity), mượt mà không răng cưa tam giác.*

- [ ] Chỉnh sửa `createTerrainMaterial()` trong `01_design/terrain.js`:
  - [ ] Loại bỏ `dFdx`/`dFdy` (face normal), chỉ dùng pháp tuyến đỉnh nội suy mượt (`vTerrainWorldNormal`) để tính `slopeAngle = 1.0 - clamp(nWorld.y, 0.0, 1.0)`.
  - [ ] **Lớp 1 — Thảm cỏ Đồng bằng & Đỉnh gò (`slopeAngle < 0.16`):** Phối trộn 2 tông cỏ ấm/tươi bằng `macro noise` (`0.25`) + `micro noise` (`1.65`, biên độ `±5%`) tạo độ nhám nhẹ, giữ vùng lõi sạch mắt để sau này hiển thị UI/từ vựng rõ ràng.
  - [ ] **Lớp 2 — Viền Đất Rêu & Bóng AO giả (`slopeAngle` `0.14 – 0.26`):** Tạo dải viền nâu rêu sẫm + đường đổ bóng nhẹ ngay dưới mép cỏ để tạo cảm giác lớp cỏ dày phủ lên trên khối đá.
  - [ ] **Lớp 3 — Vách đá & Đất dốc (`slopeAngle > 0.22`):** Tông đá xám pha nâu ấm (`#6b706e` – `#8a857a`), kết hợp vân địa tầng ngang (`strata`) và vân khe nứt dọc (`vertical crevices`) tối hơn `20–25%`.
  - [ ] **Lớp 4 — Bờ nước & Bãi biển (`Y < -0.15`):** Vô hiệu hóa lớp đá dốc ở vùng thấp để giữ nguyên chuyển sắc cát khô → cát ướt → lòng suối/đáy biển.
- [ ] **Nghiệm thu Bước 2:** Kiểm tra ở các góc nhìn `Đồi ven suối`, `Sườn núi`, `Thác đầu suối` và `Vịnh biển`; xác nhận không còn răng cưa tam giác và ranh giới cỏ – vách đá nổi khối rõ.
  Thuật toán Voronoi rạn nứt 3D (3D Cellular/Voronoi Noise) tự nhiên: Sử dụng ma trận nhiễu 3D dạng Worley/Voronoi tính toán khoảng cách tế bào để sinh ra các đường khe nứt gãy sậm màu chạy dọc sườn dốc (deep crevices). Nó sẽ phân tách vách đá thành các mảng/khối gồ ghề, lồi lõm tự nhiên hệt như vết nứt trên ngọn núi trong ảnh image_2.png, thay vì chỉ là các vệt màu trơn.Tăng cường vân phong hóa theo độ dốc (High-relief rock strata): Bổ sung dải vân địa tầng ngang (phong hóa) cắt xẻ mạnh, kết hợp với bóng tối nội sinh tự tạo (Ambient Occlusion giả trong Shader) ở các sườn dốc trên $45^\circ$, giúp khối đá trông nổi bật, có chiều sâu, gồ ghề và bắt sáng góc xiên cực tốt.Tách lớp thảm cỏ tự nhiên: Tạo hiệu ứng viền bóng tối (drop shadow giả) sát phía dưới mép cỏ để thấy thảm cỏ như một lớp phủ dày dặn nhô ra ngoài, đè lên các vết nứt đá ở phía dưới.
---

## Bước 3 — Tỷ lệ `0.5× Scale`, Phân vùng Địa hình & Thảm thực vật (`terrain-props`)
*Mục tiêu: Tăng chiều sâu không gian bằng tỷ lệ `0.5×`, gom cụm rừng làm khung nền cho thị trấn và hiển thị được lưới/vùng quy hoạch để đối chiếu.*

- [ ] Đồng bộ tỷ lệ `0.5×` cho cây cối, đá tảng và chi tiết ven suối trong `01_design/terrain-props.js`.
- [ ] Tinh chỉnh bố cục cây theo nguyên tắc **Gom cụm (Clustering)**:
  - [ ] Tập trung mảng rừng dày, tối màu ở chân núi, sườn đồi sau và hai bên rìa bản đồ.
  - [ ] Phối hợp 3 tầng chiều cao trong mỗi cụm: cây cao (`0.65×`), cây tán tròn trung bình (`0.50×`), bụi rậm/dương xỉ (`0.35×`).
  - [ ] Giữ thoáng vùng lõi thung lũng.
- [ ] Tinh chỉnh chi tiết mép nước & ghềnh thác (`rockLedge`, `reed`, hoa dại) để che ranh giới tiếp xúc giữa mặt nước và bờ đất.
- [ ] Thêm công tắc bật/tắt nhanh **Lưới `0.5×` & Vùng quy hoạch** (`core < 10°`, `expansion/terrace 10°–20°`, `slope/water/buffer > 25°`) trên giao diện `terrain.html` để kiểm tra diện tích xây dựng.
- [ ] **Nghiệm thu Bước 3:** Kiểm tra toàn cảnh và góc gần ven suối; bật/tắt lưới `0.5×` xác nhận tỷ lệ không gian rộng rãi, cân đối.

---

## Bước 4 — Hệ thống Ánh sáng, Sương mù, Time-of-Day & Đường mẫu có đèn
*Mục tiêu: Tạo chiều sâu khối bằng ánh sáng xiên, sương mù tách lớp và kiểm thử đủ 3 trạng thái thời gian trong ngày.*

- [ ] Thiết lập nguồn sáng trong `01_design/terrain-view.js`:
  - [ ] `DirectionalLight` góc chiếu xiên thấp (`32°–42°`), bật `castShadow`, tinh chỉnh `shadow.camera` ôm trọn thung lũng và `shadow.bias = -0.0004`.
  - [ ] `HemisphereLight` cường độ vừa phải (`0.45–0.55`), `skyColor = #dfeef5`, `groundColor = #6e7a52`.
  - [ ] Thêm sương mù chiều sâu (`Fog` / `FogExp2`) nhẹ ở rìa núi xa để tách 3 lớp Tiền cảnh – Trung cảnh – Hậu cảnh.
- [ ] Đặt **1 đoạn đường mẫu ngắn + vài cột đèn đường** ở giữa vùng lõi thung lũng (tỷ lệ `0.5×`) để kiểm tra tỷ lệ đường, bóng đổ và ánh sáng đèn.
- [ ] Thêm thanh nút chuyển nhanh **3 chế độ Time-of-Day** trên `01_design/terrain.html`:
  - [ ] **Buổi Sáng (Mặc định):** Nắng trắng vàng dịu (`#fff5e4`), góc chiếu `42°`.
  - [ ] **Hoàng hôn (Golden Hour):** Hạ góc nắng `24°`, nắng cam vàng ấm (`#ffcf8b`), bóng đổ kéo dài.
  - [ ] **Buổi Tối (Night / Dusk):** Ánh sáng môi trường xanh tím dịu (`#2c3e5e`), tự động bật phát sáng (`emissive` + quầng sáng) cho các cột đèn đường mẫu.
- [ ] **Nghiệm thu Bước 4:** Chuyển qua lại giữa Sáng → Hoàng hôn → Tối ở góc `Toàn cảnh` và `Ven suối`, kiểm tra bóng đổ không bị sọc và đèn đường phát sáng ấm áp vào ban đêm.
