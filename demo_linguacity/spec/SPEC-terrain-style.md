# Spec: Phong cách địa hình LinguaCity (terrain-style) — V1

Status: approved (2026-12-03) · Module: `terrain-style` · Xem [capability-map.md](capability-map.md), [STYLE_BIBLE](../terrain-v2/style/STYLE_BIBLE.md), [plan](../tasks/plan.md)

## Context — vì sao 3 vấn đề cứ lặp lại

| Vấn đề bạn gặp | Nguyên nhân gốc tìm được |
|---|---|
| AI không xác định đúng phong cách | Bộ ảnh stitch có **4 phong cách khác nhau**: diorama bậc thềm, low-poly toàn phần (image.png), đồi hữu cơ kiểu Genshin (a_grand_panoramic) và ruộng bậc thang (old_3, new_2). Ba bộ rule cũng tự mâu thuẫn: Rule 1/2 yêu cầu bậc thềm giật cấp, Rule 3 cấm bậc thềm. Góc nắng 25–35° hay 30–45°? Ngưỡng dốc 20, 25 hay 50°? Có 3 màu sương khác nhau. Phong cách lại được tả bằng tính từ ("mềm mại", "sắc nét"), không phải thông số đo được. |
| Ảnh AI sinh ra lệch nhau | Mỗi rule có prompt mẫu riêng ("UE5", "Genshin", "isometric diorama"…). Ảnh sinh ra bị dùng làm chuẩn, nên ảnh sau trôi theo ảnh trước. Không có ảnh chuẩn nào bị khoá cố định. |
| Code không đủ để hiện thực ý tưởng | `preview/terrain.js` là một hàm độ cao viết tay đầy số magic. Không có heightmap và không có mesh vách đá riêng: vách chỉ là sườn dốc được tô màu. Màu đất bị 3 lớp ghi đè lên nhau (vertex lerp → `colorEarthGround` → `vec3` trong shader). Normal mượt toàn bộ nên trông nhoè, không có sương mù. Có 3 bản code lệch nhau (`preview/`, `01_design/`, bundle) và khoảng 646 mã hex nằm rải trong 39 file. |

So với ảnh demo hiện tại (`docs/image/thi-tran-toan-canh.png`, `dia-hinh-suon-nui.png`):
- Cỏ đang màu ô-liu/kaki đục, trong khi ảnh chuẩn là lime/apple tươi.
- Chưa có vách đá đứng gãy khối và chưa có viền cỏ ở mép vách.
- Bóng loang nhoè, không có bọt trắng ở mép nước, không có sương mù chiều sâu.

**Kết quả mong muốn:**
- Có **một** Style Bible đo được: thông số → token → code. Mọi agent (code hay ảnh) đều đọc từ đó.
- Có một bộ địa hình mới dựng trên heightmap, đạt đúng phong cách old_2/old_4 trên bố cục của demo hiện tại.
- Có kiểm tra tự động để "đúng phong cách" trở thành điều kiện pass/fail, không còn là cảm giác.

## Phase 0 — Capability map (chỉ làm spec cho module đầu tiên)

| Module id | Trách nhiệm | Phụ thuộc |
|---|---|---|
| `terrain-style` | Heightmap, mesh cỏ/vách/nước, bảng màu, ánh sáng, sương mù, rải cây, camera | — |
| `terrain-editing` | Công cụ kiểu Cities: Skylines: nâng/hạ/làm phẳng/làm mượt/stamp bậc thềm, undo | terrain-style |
| `build-tools-ui` | Giao diện xây dựng: đường, zone, công trình, tự động san nền | terrain-editing |

Thứ tự: `terrain-style` → `terrain-editing` → `build-tools-ui`. **Spec này chỉ cho `terrain-style`**, nhưng data model phải cho phép chỉnh sửa về sau.

## Giả định (sửa ngay nếu sai)
1. **Phong cách chuẩn duy nhất:** `old_2` + `old_4`. **Bố cục/nội dung gốc:** demo hiện tại (ảnh bạn gửi = `image.png`, bản AI vẽ lại demo). Giữ sông, cầu gỗ, thác, vịnh biển và khu thị trấn ở cùng vị trí.
2. **Mâu thuẫn mình tự quyết:** image.png có cỏ faceted toàn phần, còn old_2/old_4 có cỏ gần như trơn. Mình chọn **"semi"**: cỏ có mặt gãy rất nhẹ (normal pha 25% phẳng), còn vách đá phẳng 100%. Đây chính là nghĩa của Semi-Low-Poly.
3. **Code** đặt trong thư mục mới `demo_linguacity/terrain-v2/`, viết bằng ES module JS như demo. `preview/` và `01_design/` giữ nguyên để đối chiếu, không sửa.
4. **Camera (đã chốt):** phối cảnh, FOV 30°, linh hoạt như SimCity:
   - xoay 360° quanh điểm nhìn (Q/E, kéo chuột phải, xoay 2 ngón);
   - nghiêng liên tục từ **gần nằm ngang (~8°)**, nhìn ra chân trời, đến **thẳng đứng (90°)**, nhìn từ trên xuống;
   - zoom và pan.
   Phong cách phải đúng ở mọi góc nhìn: sương mù và bóng đổ phải ổn ở cả góc ngang lẫn top-down.
5. **Hiệu năng (đã chốt):** mục tiêu chính là Android WebView tầm trung, ≥30 fps. Desktop chỉ để phát triển.
6. **Địa hình:** heightmap liên tục (bạn đã chọn). Vách đá và bậc thềm là **đặc điểm sinh ra từ heightmap**, không phải lưới bậc cố định.

## Objective
Người chơi/nhà thiết kế mở `terrain-v2/index.html` và thấy bản đồ demo (thung lũng sông, thác, vịnh, thị trấn) theo phong cách old_2/old_4:
- đồi cỏ lime/apple trơn, cong liên tục; có vài khu bậc thềm có tường đá;
- vách đá xám-be gãy khối dạng cột, dựng đứng, mép trên có viền cỏ;
- sông xanh ngọc có viền bọt trắng và dải cát;
- cây thông và cây tán tròn mọc theo cụm;
- nắng vàng xiên thấp, sương mù vàng kem ở xa.

Mọi thông số hình ảnh đến từ một file token. Khi đổi token, toàn bộ cảnh đổi theo.

## Style Bible (nguồn chân lý duy nhất)

### Bộ tham chiếu
- **Chuẩn:** `old_2`, `old_4`. Đã copy vào `terrain-v2/style/refs/`.
- **Bố cục:** `image.png` và ảnh chụp demo hiện tại.
- **Loại bỏ** (ghi rõ trong Bible để agent không dùng):
  - a_grand_panoramic: Genshin, quá painterly;
  - old_3, new_2: ruộng bậc thang dày đặc, do ảnh đầu vào là ruộng;
  - zen/old_1, plateau: đảo nổi, quá faceted;
  - tropical: biome khác;
  - Rule_1/2/3 cũ.

### Hình học (đo được)
- **Lưới:** heightmap đều, bước 0.5 đơn vị, bản đồ 128×128 đơn vị (257² đỉnh). Mỗi chunk 32×32 đơn vị để sau này sửa cục bộ.
- **Phân lớp theo độ dốc:**
  - cỏ: < 28°;
  - mép chuyển tiếp: 28–45°. Có viền cỏ đậm (meadow) phủ rìa vách 0.2–0.4 đơn vị, bo tròn;
  - vách: > 45°. Ẩn mặt cỏ và thay bằng **mesh vách riêng**.
- **Vách đá:**
  - dải cột lăng trụ dựng theo đường biên dốc, bề rộng mỗi mặt 0.6–1.6 đơn vị;
  - mỗi đỉnh lệch ngẫu nhiên ±0.15 theo seed; nghiêng 75–90°;
  - **flat shading**; có đá tảng ở chân vách (talus).
- **Cỏ:** normal = mix(smooth, faceted, 0.25). Mép thềm bo tròn và không lộ lưới.
- **Bậc thềm** dùng phép "stamp" lên heightmap: nền phẳng + tường chắn đá + cầu thang, chỉ ở các khu chỉ định. Không có bậc thềm tràn lan.
- **Nước:**
  - mặt phẳng theo mực nước;
  - màu theo độ sâu lấy từ heightmap;
  - dải cát 0.5–1.5 đơn vị và dải bọt trắng 0.15–0.3 đơn vị dọc mọi đường bờ;
  - sông cắt qua vách thì sinh thác nước.

### Bảng màu khoá (`style/tokens.js`, chỉ được dùng các màu này)

| Token | Hex |
|---|---|
| grassSun / grassMid / grassShade | `#C8DC64` / `#8CD147` / `#529E46` |
| grassLip (viền mép vách) | `#4E8F3E` |
| rockLit / rockMid / rockShade | `#C2B6A8` / `#A39788` / `#6E7785` |
| sand / path / soil | `#D9C398` / `#C9A774` / `#8C6D46` |
| waterShallow / waterDeep / foam | `#4AD4C5` / `#2488B5` / `#F5FAFC` |
| leafLight / leafDark / pine | `#6AB83E` / `#3B7A2A` / `#2F6B3A` |
| accent (tối đa 5% khung hình) | `#F4A4C0`, `#B8297A` |
| fogNear / fogFar(horizon) / sky | `#F5EEDB` / `#E8E2C5` / `#D8E8F0` |

Ghi chú:
- Màu cỏ chuyển sắc theo **độ cao + hướng đón nắng**, không theo nhiễu.
- Không dùng texture ảnh thật và không dùng noise map.

### Ánh sáng và vật liệu
- **Nắng:**
  - `DirectionalLight #FFF2D6`, góc cao 32° (cho phép 28–36°), phương vị cố định so với thế giới;
  - bóng PCFSoft 2048 (mobile 1024), bóng bao trùm vùng camera nhìn thấy.
- **Ánh sáng môi trường:** `HemisphereLight` sky `#D8E8F0`, ground `#6E7A52`, cường độ 1.2–1.8 (T1 đo trên render: mức 0.5–0.6 cũ làm mặt khuất gần như đen). Tone mapping ACES, exposure 1.0–1.1.
- **Hướng nắng:** phương vị 330°, tức phía trước-trái của camera mặc định, nên mặt đá hướng về camera được chiếu sáng và bóng đổ về sau-phải.
- **Vật liệu:**
  - `MeshStandardMaterial` cho đất/cỏ/đá, roughness 0.9, metalness 0;
  - nước roughness 0.12, trong suốt theo độ sâu.
- **Màu chỉ có một đường đi:** `classifySurface()` → vertex color. Shader không được ghi đè màu.
- **AO:** bake vào vertex color (chân vách, kẽ thềm, gốc cây) bằng cách tính từ heightmap. Không dùng SSAO (vì mobile).
- **Sương:** `THREE.Fog` tuyến tính, near/far **tỉ lệ theo khoảng cách camera**, để không đổi khi zoom. Màu nối liền với nền trời gradient.

### Rải vật thể
- **Cây:**
  - chỉ mọc ở độ dốc < 25°, không mọc dưới nước hay trên vách;
  - cụm 3–7 cây dọc mép vách, ven sông và chân đồi;
  - ≥ 50% mặt cỏ để trống;
  - dùng instancing.
- **Đá tảng:** ở chân vách, ven bờ và ghềnh.
- **Hoa nhấn** ≤ 5%.

### Quy tắc cho image agent (nếu còn sinh ảnh)
- Ảnh sinh ra **chỉ để khám phá**, không bao giờ làm chuẩn nghiệm thu.
- Nếu cần sinh ảnh: dùng 1 prompt cố định viết từ Bible, đính kèm old_2/old_4 làm ảnh tham chiếu.
- Danh sách từ cấm: "Genshin", "photoreal", "full low-poly grass", "rice terraces", "floating island".

## Tech Stack
- Three.js 0.160.0 và esbuild, mượn từ `city-web/node_modules` như demo hiện tại.
- Test bằng Node test runner.
- Playwright (plugin đã có) để chụp ảnh.
- Không thêm dependency nếu chưa hỏi.

## Commands
```
Build:  node demo_linguacity/terrain-v2/build.cjs
Test:   node --test "demo_linguacity/terrain-v2/tests/*.test.cjs"
Style:  mở terrain-v2/compare.html?check=1   (6 preset camera, so histogram và palette ngay trong trình duyệt, xuất JSON)
Xem:    mở trực tiếp terrain-v2/index.html bằng Chrome/Edge (bundle IIFE, giống docs/03)
```

## Project Structure (`demo_linguacity/terrain-v2/`)
```
style/tokens.js        bảng màu, ánh sáng, sương, ngưỡng dốc (nơi DUY NHẤT có hex)
style/STYLE_BIBLE.md   Bible ở trên + refs/ (old_2, old_4, image.png)
data/heightmap.js      Float32Array, sample bilinear, normal, độ dốc, chunk
data/layout-demo.js    bố cục lấy từ demo (đường sông, bờ biển, thác, vùng thị trấn)
data/generate.js       sinh heightmap theo seed từ layout + stamp (đồi, cao nguyên, bậc thềm)
mesh/ground-mesh.js    cỏ/cát/đường: vertex color + normal semi-facet + AO bake
mesh/cliff-mesh.js     vách đá cột faceted + talus
mesh/water-mesh.js     nước theo độ sâu, bọt bờ, thác
scatter/foliage.js     luật cụm cây/đá/hoa
view/environment.js    nắng, hemi, sương, trời, tone mapping
view/camera.js         phối cảnh orbit: yaw 360°, pitch 8–90°, zoom/pan, chuột + cảm ứng, có test giới hạn góc
index.html, main.js, compare.html (render bên cạnh old_2/old_4), build.cjs
tests/*.test.cjs, tools/style-check.js (chạy trong compare.html)
```

**Tái sử dụng:**
- ~~`models/trees.js` (`makeTree`) và `models/rocks.js` (`makeRock`)~~ — **đổi khi làm T6/T8:** hai file này có hex cứng và nhiều mesh mỗi cây nên không instancing được; terrain-v2 dùng mô hình mới đơn giản (thông = 3 nón, cây tròn = 3 khối 20 mặt, đá = khối 12 mặt), màu từ tokens, vẽ bằng InstancedMesh. Vách cột đặt kiểu Poisson trên vùng dốc (không dùng marching squares); marching squares dùng cho dải bọt bờ nước;
- `mesh-geometry.js`;
- cách bake theo chunk của `preview/terrain-scenery.js`;
- đường cong sông/bờ biển trong `preview/terrain.js:27-42` (chuyển thành dữ liệu layout);
- `preview/town-layout.js` (`makeTown`) để đặt thị trấn lên vùng phẳng.

## Code Style
```js
import { PALETTE, SLOPE } from '../style/tokens.js';
export function classifySurface(slopeDeg, height, waterLevel) {
  if (height < waterLevel + 0.05) return 'sand';
  if (slopeDeg > SLOPE.cliffMin) return 'cliff';
  if (slopeDeg > SLOPE.lipMin) return 'lip';
  return 'grass';
}
```
- Hàm thuần, nhận seed rõ ràng, không dùng `Math.random`.
- Không có hằng số magic ngoài `tokens.js`.
- Comment và docs viết tiếng Việt như repo hiện tại.

## Testing Strategy
- **Unit (node --test):**
  - heightmap sample/slope;
  - `classifySurface`;
  - cliff mesh chỉ sinh ở chỗ dốc > 45° và không còn mặt cỏ trùng;
  - không có cây ở chỗ dốc > 25°, dưới nước hay trên vách;
  - đường bờ nào cũng có bọt và cát;
  - cùng seed cho cùng kết quả.
- **Lint phong cách:** test quét `terrain-v2/**` (trừ `tokens.js`), nếu có hex literal thì fail.
- **Visual:**
  - `compare.html?check=1` chụp 6 preset (toàn cảnh, ven sông, vách đá/thác, thị trấn, nằm ngang, top-down);
  - so histogram Hue-Saturation (vùng địa hình) với old_2/old_4: độ tương đồng ≥ 0.7;
  - ≥ 85% pixel địa hình nằm gần dải palette (ΔE < 15 sau khi chuẩn hoá độ sáng);
  - lưu ảnh baseline để phát hiện thay đổi về sau.
- **Duyệt bằng mắt:** `compare.html` đặt render cạnh old_2/old_4. Bạn là người duyệt cuối.

## Success Criteria
1. Tất cả màu/ánh sáng/sương lấy từ `tokens.js`, test lint hex pass.
2. Bố cục khớp demo: có sông, cầu, thác, vịnh và thị trấn ở cùng vị trí tương đối như `image.png`.
3. Có ≥ 3 khu vách đá dựng đứng gãy khối kèm viền cỏ, ≥ 1 khu bậc thềm có cầu thang, và 1 thác nước có bọt.
4. Ngưỡng `style-check` đạt ở cả 6 preset; bạn duyệt `compare.html` là "đúng phong cách".
5. Hiệu năng: Android WebView tầm trung ≥ 30 fps (trên máy thật, hoặc Chrome giả lập CPU chậm 4× và viewport mobile); < 150 draw call; bóng 1024 trên mobile.
6. Đổi `grassSun` trong tokens thì cảnh đổi màu mà không phải sửa file nào khác.
7. Camera: xoay đủ 360° và nghiêng từ 8° đến 90° mà không bị lật, không xuyên đất. Style-check chụp thêm một góc nằm ngang và một góc top-down.

## Boundaries
- **Luôn:** lấy màu từ tokens; chạy test và style-check trước khi báo xong; dùng seed tất định.
- **Hỏi trước:** thêm dependency; sửa `preview/`, `01_design/` hoặc `city-web`; xoá code cũ; đổi bảng màu hay ảnh chuẩn.
- **Không bao giờ:** dùng texture ảnh thật hay noise map; sửa tay file `*.bundle.js`; dùng ảnh AI sinh làm chuẩn nghiệm thu; trộn rule 1/2/3 cũ.

## Out of Scope (V1)
- Bút sửa địa hình và undo: thuộc module `terrain-editing`.
- Vẽ đường, zone, UI xây dựng: thuộc `build-tools-ui`. V1 chỉ có đường mòn tĩnh từ layout.
- Ngày/đêm và nhiều preset ánh sáng: sau này.
- Biome nhiệt đới hay san hô: sau này.
- Port sang city-web TypeScript: sau khi demo đạt chuẩn.
- Xoá `preview/` và `01_design/`: sau khi v2 được duyệt.

## Open Questions
1. (Đã chốt: dùng folder mới `terrain-v2/`, camera orbit 360° nghiêng 8–90°, mục tiêu hiệu năng Android.)
2. Mức gãy của cỏ là 25%: muốn trơn hơn (giống old_4) hay gãy hơn (giống image.png)?
3. Thị trấn và đường trong V1 nên dùng lại model nhà cũ, hay chỉ cần địa hình + cây trước?

## Sau khi duyệt
1. Lưu spec + capability map + Style Bible (copy ảnh refs) vào repo.
2. Phase 2 Plan (`tasks/plan.md`) → Phase 3 Tasks → từng lát dọc:
   - tokens + heightmap;
   - ground mesh;
   - cliff;
   - water;
   - scatter;
   - environment/camera;
   - style-check.
