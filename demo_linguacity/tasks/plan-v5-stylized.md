# Kế hoạch v5: địa hình Stylized 3D tự nhiên, chi tiết, mềm mại

Mục tiêu: học cách ảnh chuẩn (`terrain-v2/style/refs/ref-valley.webp`) tạo **đá, vách núi, đồi** và cách nó **tô bóng**.
Không cần làm theo bố cục của ảnh.

## Vì sao bản hiện tại xấu: lỗi nằm ở cách làm, không phải ở thông số

1. **Vách là "dải tường" kéo từ heightmap.**
   - Mỗi đoạn vách chỉ là một dải tứ giác đẩy ra theo nhiễu, nên trông như tấm bìa gấp nếp.
   - Trong ảnh chuẩn, vách được ghép từ **các khối đá có thể tích**: cột tròn, khối hộp bo góc, tảng xếp chồng. Mỗi khối có mặt trên, mặt bên và bóng riêng.
2. **Toàn bộ địa hình là một heightmap.**
   - Heightmap không có phần nhô ra, không có hốc và không có khối chồng lên nhau.
   - Ảnh chuẩn dùng mặt đất mượt cho đồi, còn đá là **mesh riêng đặt lên trên**. Cities: Skylines, Kena, Townscaper, các bản đồ RTS stylized đều làm theo cách này.
3. **Đồi tạo bằng nhiễu thuần.**
   - Ảnh chuẩn có đồi kiểu bị bào mòn: sống đồi mềm, có rãnh nước chảy và vạt bồi ở chân.
   - Kỹ thuật tương ứng là **xói mòn thuỷ lực (hydraulic erosion)** cộng làm mượt.
4. **Tô bóng chỉ dùng màu đỉnh và một đèn.**
   - Ảnh chuẩn có ambient occlusion ở khe đá, viền sáng (rim) ở mép đá, gradient từ chân lên đỉnh (chân tối, đỉnh sáng), cỏ phủ lên đỉnh đá và sương nhiều lớp.
   - Cần một **shader địa hình riêng** và **hậu kỳ** (SSAO, color grading).

## Hướng kỹ thuật mới

### 1. Mặt đất: heightmap mượt và xói mòn
- **Giữ lại:** heightmap gameplay (bước 1 m) và các tầng cao độ.
- **Đồi:** bỏ vách dải. Các tầng nối với nhau bằng **sườn dốc mềm** (smoothstep rộng). Phần dốc đứng nhường cho khối đá ở mục 2.
- **Xói mòn thuỷ lực:** chạy tất định một lần khi sinh, khoảng 50–80k giọt mưa trên lưới 0.5 m. Kết quả là rãnh nước tự nhiên, sống đồi bo tròn và vạt bồi ở chân dốc.
- **Mesh hiển thị:** lưới 0.5 m quanh camera, 1–2 m ở xa (LOD theo chunk), pháp tuyến mượt.

### 2. Đá và vách: bộ khối đá procedural, đặt theo vùng dốc
- **Sinh 12–20 mẫu khối đá:**
  - mỗi mẫu là một khối SDF (hộp bo góc hoặc trụ, trộn nhiễu);
  - dựng lưới bằng marching cubes / surface nets;
  - làm mượt rồi **giảm lưới có kiểm soát**, sao cho đá có các mặt lớn hơi gãy, mép bo tròn, đúng kiểu đá trong ảnh.
  - Các loại mẫu:
    - cột vách cao (tỉ lệ 1:3–1:5);
    - khối hộp bo;
    - tảng tròn;
    - mỏm nhọn;
    - đá phiến dẹt cho gờ ngang.
- **Đặt theo luật** dọc đường mép vách:
  - cột lớn xếp sát nhau và lệch chiều cao;
  - thỉnh thoảng có khe sâu;
  - tầng trên lùi vào trong;
  - mỏm nhọn trên đỉnh;
  - tảng rơi ở chân;
  - đá lẻ cắm nửa thân xuống cỏ.
- **Hiệu năng:** mỗi mẫu là một InstancedMesh, xoay và co giãn ngẫu nhiên, nên số draw call vẫn thấp. Chân đá cắm vào đất nên không có khe hở; nhờ vậy bỏ được toàn bộ bài toán "vách khép kín" hiện nay.
- **Gameplay:** vùng có đá được đánh dấu là không đi qua được, còn heightmap vẫn là dốc mượt bên dưới.

### 3. Shader địa hình và đá (tô bóng kiểu stylized)
- **Mặt đất:**
  - trộn cỏ / cỏ khô / đất / đá theo độ dốc, độ cao và độ ẩm (tính từ xói mòn: rãnh ẩm nên xanh hơn, sống đồi khô nên vàng hơn);
  - nhiễu màu nhiều tầng theo toạ độ thế giới, không dùng ảnh.
- **Đá:**
  - gradient theo chiều cao (chân tối hơn, đỉnh sáng ấm);
  - **phủ cỏ ở mặt hướng lên** (đỉnh đá có rêu cỏ như ảnh chuẩn);
  - viền sáng nhẹ ở mép;
  - nhiễu sọc ngang mờ (vân lớp đá).
- **Ánh sáng:**
  - nắng ấm thấp, bầu trời xanh nhạt;
  - bóng đổ mềm (PCSS / VSM);
  - **SSAO** ở khe đá và chân cây.
- **Hậu kỳ:** tone mapping ACES, color grading ấm, bloom nhẹ, **sương theo độ cao và khoảng cách** để núi xa tách thành lớp nhạt.

### 4. Thực vật
- **Thông:** 3–4 dáng (mảnh, xoè, già, non), tán là các cụm nón mềm.
- **Cây lá rộng:** tán là các cụm khối tròn (blob) có shading mềm; normal hướng ra từ tâm tán, kiểu "fluffy tree" stylized.
- **Bố cục:** rừng theo cụm, có bìa rừng (cây nhỏ, bụi), khoảng trống đồng cỏ.
- **Tiền cảnh:** cỏ cụm, hoa, đá nhỏ; gió lắc nhẹ.

### 5. Nước
- **Bờ:** đổi màu nông/sâu theo độ sâu thật.
- **Bọt:** chỉ ở chân thác và quanh đá.
- **Mặt nước:** phản chiếu bầu trời bằng fresnel, vệt chảy theo hướng dòng.

## Nguồn tham khảo mình sẽ tìm và đọc trước khi làm (bạn gửi thêm được thì càng tốt)
- **Xói mòn thuỷ lực:** Sebastian Lague "Coding Adventure: Hydraulic Erosion" (video và mã), bài của Hans Beyer.
- **Đá procedural bằng SDF và marching cubes / surface nets:** Inigo Quilez (các bài về SDF), các bài "procedural rock generation" trên three.js forum.
- **Stylized terrain shading:** các breakdown "stylized cliff / rock" trên ArtStation và 80.lv (cách tách khối, phủ rêu theo normal), GDC talk về địa hình stylized.
- **Fluffy tree shader** (normal hướng ra từ tâm tán) cho three.js.
- **Hậu kỳ:** `postprocessing` (pmndrs) cho SSAO / N8AO và bloom. Đây là **thư viện mới, cần bạn đồng ý**.

## Các bước (mỗi bước gửi ảnh để bạn duyệt rồi mới làm tiếp)
1. **Nghiên cứu và bản mẫu đá:**
   - tạo trang `rock-lab.html` dựng 15 mẫu khối đá và một đoạn vách ghép từ các mẫu đó;
   - chụp ảnh đặt cạnh ảnh chuẩn.
   - **Đây là bước quyết định:** nếu đá chưa đẹp thì chưa làm tiếp.
2. **Shader đá và đất cùng hậu kỳ** (SSAO, grading, sương lớp), thử trên rock-lab.
3. **Mặt đất xói mòn** thay cho vách dải; đặt bộ đá dọc các mép tầng của bản đồ hiện tại.
4. **Cây mới, rải theo cụm, chi tiết tiền cảnh.**
5. **Nước và bờ.**
6. **Hiệu năng:** LOD, web worker cho phần sinh địa hình; đo trên mobile.

## Cần bạn quyết định
- Có cho thêm thư viện `postprocessing` (pmndrs) không? Không có thì mình tự viết SSAO đơn giản, chất lượng thấp hơn.
- Đá có thể có phần nhô ra thật (không còn hoàn toàn là heightmap), và gameplay chỉ coi vùng đá là chướng ngại. Bạn có đồng ý không?
