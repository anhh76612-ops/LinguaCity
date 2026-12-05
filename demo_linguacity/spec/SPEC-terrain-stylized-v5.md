# Spec Delta: Địa hình Stylized 3D (terrain-style V2)

Status: approved (2026-12-03), có quyết định bổ sung bên dưới · Module: `terrain-style` · Gốc: [SPEC-terrain-style.md](SPEC-terrain-style.md) · Kế hoạch: [plan-v5-stylized.md](../tasks/plan-v5-stylized.md)

## Objective

**Vì sao làm lại.** Bạn đánh giá bản hiện tại (`terrain-v2`, v3/v4) là "quá xấu":

- đá và vách trông như tấm bìa gấp nếp;
- đồi là nhiễu thuần;
- ánh sáng phẳng.

**Ảnh chuẩn duy nhất:** `terrain-v2/style/refs/ref-valley.webp`.
- Chỉ học **cách tạo đá, đường nét và hình dạng vách núi, đồi**, cùng cách tô bóng: tự nhiên, chi tiết, mềm mại.
- **Không** cần theo bố cục của ảnh. Giữ bản đồ thung lũng hiện tại: sông, đảo, cầu, nền nhà, khối núi đông, đồi tây.

**Người dùng:**
- người chơi LinguaCity, nhìn bản đồ từ trên cao kiểu Cities: Skylines;
- bạn, người duyệt phong cách.

## Current Behavior (gốc: SPEC-terrain-style.md, mục Style Bible và Objective)

- **Phong cách:** Semi-Low-Poly. Cỏ gãy mặt nhẹ, vách flat shading 100%.
- **Vách:** dải tứ giác dựng từ đường cắt của heightmap (`mesh/terrain-mesh.js`, `mesh/wall-profile.js`).
- **Địa hình:** một heightmap duy nhất, đồi và núi tạo bằng nhiễu cùng các tầng F.
- **Vật liệu:** `MeshStandardMaterial`, màu đỉnh, một đèn nắng cộng hemi, sương tuyến tính. Không có AO và không có hậu kỳ.
- **Cây:** tán nón và cầu tự dựng, rải gần đều.

## New Behavior

### 1. Phong cách: Stylized 3D (thay cho Semi-Low-Poly)
- Mặt đất pháp tuyến mượt, màu chuyển mềm.
- Đá là khối có thể tích: mép bo tròn, có vài mặt gãy lớn, không lộ tam giác nhỏ.
- Cấm texture ảnh và cấm file noise map (giữ như gốc). Màu chỉ lấy từ `style/tokens.js`.

### 2. Mặt đất: heightmap mượt và xói mòn
- **Giữ:** heightmap gameplay bước 1 m và API hiện có của `generateTerrain`: `heightAt`, `riverInfo`, `pathEdge`, `waterAt`, `layout`.
- **Xói mòn thuỷ lực tất định** (theo seed) cho đồi và sườn núi, tạo rãnh nước, sống đồi tròn và vạt bồi ở chân dốc.
- **Không xói** dưới nền nhà, đường, cầu, lòng sông.
- **Tầng cao độ:** bỏ "vách dải"; các tầng nối nhau bằng sườn dốc mềm, phần dốc đứng do khối đá đảm nhận.
- **Mesh hiển thị:** lưới mịn hơn gần camera (0.5 m), thưa ở xa.

### 3. Bộ khối đá procedural (rock kit)
- **Mẫu đá:** 12–20 mẫu sinh từ SDF, dựng lưới bằng surface nets / marching cubes, làm mượt rồi giảm lưới có kiểm soát. Gồm các loại:
  - cột vách;
  - khối bo;
  - tảng tròn;
  - mỏm nhọn;
  - đá phiến.
- **Đặt theo luật dọc mép tầng và vùng dốc:**
  - cột cao xếp sát nhau, lệch chiều cao;
  - tầng trên lùi vào trong;
  - mỏm nhọn trên đỉnh;
  - tảng rơi ở chân;
  - đá lẻ cắm nửa thân xuống cỏ.
- **Cách dựng:** mỗi mẫu là một InstancedMesh; đá được phép nhô ra (overhang) khỏi heightmap.
- **Gameplay:** vùng có đá được đánh dấu là không đi qua được, bằng một mask lưới 1 m.

### 4. Shader và ánh sáng
- **Đất:** trộn cỏ / cỏ khô / đất / đá vụn theo độ dốc, độ cao và độ ẩm (độ ẩm lấy từ kết quả xói mòn), cộng nhiễu màu nhiều tầng theo toạ độ thế giới.
- **Đá:**
  - gradient chân tối, đỉnh sáng ấm;
  - cỏ hoặc rêu phủ mặt hướng lên;
  - viền sáng mép;
  - vân lớp ngang mờ.
- **Ánh sáng:** nắng ấm hướng rõ, bóng đổ mềm, AO ở khe đá và chân cây.
- **Hậu kỳ:** tone mapping, color grading ấm, bloom nhẹ, sương theo khoảng cách và độ cao (núi xa tách lớp, nhạt dần).

### 5. Thực vật và nước
- **Cây:**
  - thông 3–4 dáng;
  - cây lá rộng có tán "fluffy" (pháp tuyến hướng ra từ tâm tán);
  - rải theo cụm, có bìa rừng và khoảng trống;
  - tiền cảnh có cỏ, hoa, đá nhỏ;
  - gió lắc nhẹ.
- **Nước:**
  - màu theo độ sâu thật;
  - bọt chỉ ở thác và quanh đá;
  - fresnel và vệt chảy theo dòng.

### 6. Trang thử `terrain-v2/rock-lab.html`
- Dựng các mẫu đá và một đoạn vách ghép từ chúng, đặt cạnh ảnh chuẩn.
- Đây là cổng duyệt đầu tiên.

## Commands (không đổi so với gốc)

- **Build:** `node demo_linguacity/terrain-v2/build.cjs`
- **Xem:** server tĩnh `demo-static` (cổng 5180), mở các trang:
  - `http://localhost:5180/terrain-v2/index.html?debug=1&preset=…`
  - `…/terrain-v2/rock-lab.html` (mới)
- **Test (bạn tự chạy):** `node --test demo_linguacity/terrain-v2/tests/*.test.cjs`

## Project Structure (thêm mới, trong `demo_linguacity/terrain-v2/`)

```
data/erosion.js          → xói mòn thuỷ lực tất định trên lưới độ cao
rocks/sdf.js             → hàm SDF khối đá (hộp bo, trụ, trộn nhiễu)
rocks/mesher.js          → surface nets / marching cubes → BufferGeometry, làm mượt, giảm lưới
rocks/kit.js             → sinh bộ mẫu đá (tất định theo seed)
rocks/placement.js       → luật đặt đá dọc mép tầng / vùng dốc + mask không đi qua được
shaders/ground.js        → onBeforeCompile cho vật liệu đất
shaders/rock.js          → onBeforeCompile cho vật liệu đá
view/postfx.js           → hậu kỳ (AO, grading, bloom)
rock-lab.html, rock-lab.js
```

- **Thay thế:** phần vách dải trong `mesh/terrain-mesh.js` và `mesh/wall-profile.js`. Code cũ giữ sau cờ `SHADING.style = 'flat'` cho tới khi bạn duyệt xong thì xoá.

## Code Style (không đổi)
- ES module JS, comment tiếng Việt, hàm thuần cho phần tính toán (không gọi THREE), tất định theo seed.
- Mã màu hex chỉ đặt trong `style/tokens.js`.

## Testing Strategy (theo yêu cầu của bạn)
- **Bạn tự viết và chạy test.** Mình không viết hay sửa test. Chỗ nào đổi hành vi khiến test cũ có thể fail, mình sẽ ghi chú.
- **Mình kiểm tra bằng mắt:** sau mỗi bước, chụp ảnh các preset (toàn cảnh, vách núi đông, đồi tây, đảo và thác, nằm ngang) cùng `rock-lab` bằng Playwright, đặt cạnh ảnh chuẩn, xem console không lỗi.
- **Mình đo:** draw call, số tam giác, thời gian dựng (desktop và `?quality=mobile`).

## Success Criteria
1. **Đá và vách** ở preset "Vách núi đông" là các khối có thể tích với mép bo tròn; không còn dải tường gấp nếp, không lộ tam giác nhỏ, không có khe hở nhìn xuyên.
2. **Đồi** ở preset "Đồi phía tây" có rãnh xói và sống tròn; đi từ chân lên đỉnh không gặp bậc gãy nhân tạo.
3. **Đá trong rock-lab** khi đặt cạnh ảnh chuẩn được **bạn duyệt**. Đây là cổng bắt buộc trước bước 3.
4. **Màu:** ΔE trung bình của các màu cỏ / đá / sương so với ảnh chuẩn ≤ 12 (`design-dna verify`).
5. **Hiệu năng:**
   - desktop: ≤ 120 draw call, dựng ≤ 4 s;
   - mobile: ≤ 90 draw call, khung hình ≥ 30 fps trên máy tầm trung (đo được thì ghi lại).
6. **API gameplay** (`heightAt`, `riverInfo`, nền nhà phẳng, đường) vẫn đúng như gốc. Thêm hàm `blockedAt(x, z)` cho vùng đá.
7. **Console** không có lỗi.

## Boundaries (chỉ ghi phần khác gốc)
- **Luôn:**
  - gửi ảnh và chờ bạn duyệt sau rock-lab, sau shader, sau mặt đất xói mòn;
  - giữ tất định theo seed.
- **Hỏi trước:**
  - thêm thư viện `postprocessing` (pmndrs);
  - đổi bố cục bản đồ;
  - xoá hẳn code low-poly cũ.
- **Không bao giờ:**
  - dùng texture ảnh hoặc file noise map;
  - dùng mô hình AI sinh sẵn (Meshy…) cho địa hình hay đá;
  - commit khi bạn chưa yêu cầu;
  - viết hay sửa test.

## Out of Scope (Deferred)
- Bố cục giống ảnh chuẩn (ruộng bậc thang phía tây): bạn đã nói chưa cần.
- Công cụ sửa địa hình (`terrain-editing`): module sau.
- Đưa vào `city-web` (TypeScript): làm sau khi phong cách được duyệt.
- Nhà, thị trấn chi tiết (T9 cũ).

## Open Questions
1. Có cho thêm `postprocessing` (pmndrs) để làm AO và hậu kỳ chất lượng tốt không? Nếu không, mình tự viết SSAO đơn giản.
2. Bạn có đồng ý cho đá nhô ra khỏi heightmap (overhang), với gameplay coi vùng đá là chướng ngại?
3. Bạn có video hoặc ảnh tham khảo nào thêm về cách làm đá / vách muốn mình theo không? Nếu không, mình tự tìm: Sebastian Lague (xói mòn), Inigo Quilez (SDF), các breakdown stylized cliff trên 80.lv / ArtStation.

## Quyết định bổ sung (2026-12-03, sau khi xem video 1 và 2)
- **Đích phong cách:** video 1 (`C:/Users/ADMIN/Videos/1.mp4`, kiểu game xây dựng cozy), cộng sương xa.
  - **Vách:** các tấm đá lớn gần phẳng, có vết nứt chia mảng.
  - **Mép trên:** bo tròn, cỏ dày tràn qua mép.
  - **Cây:** tán bông.
  - **Ánh sáng:** nắng ấm, bóng mờ trong khe.
- **Thiết bị chính: mobile.**
  - Cỏ dày chỉ có gần camera, có mức chất lượng.
  - Bóng khe được tính sẵn vào màu đỉnh / texture (bake), không dùng SSAO lúc chạy trên mobile.
  - Sương làm trong shader.
- **Được dùng texture stylized** (CC0 hoặc tự sinh rồi bake). Bỏ luật "không texture ảnh".
- **Tài sản CC0** (đá lẻ, cây) dạng glTF. Chỉ lấy hình khối; chất liệu và màu do shader của dự án quyết định để đồng bộ phong cách.
- **Vách theo đường bao tầng** vẫn do code dựng: video 1 có vách bao quanh mọi hình dạng nền, đồ ghép sẵn không làm được.
  - Đổi cách tạo hình: mặt vách mượt hơi nghiêng, chia "tấm" bằng đường nứt.
  - Đường nứt do texture / shader triplanar vẽ, không bẻ hình học.
- **Thư viện:** được thêm thoải mái (dự kiến `postprocessing` cho desktop, `three-mesh-bvh` nếu cần).
- **Mọi file tải về** (texture, glTF) phải ghi nguồn, giấy phép và dung lượng vào `terrain-v2/assets/LICENSES.md`.
