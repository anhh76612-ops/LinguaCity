# STYLE BIBLE v2: Địa hình LinguaCity (Stylized 3D, mảng vẽ tay nhẹ)

> Đây là **nguồn chân lý duy nhất** về phong cách. Mọi agent (code, ảnh, review) đọc file này trước tiên.
> - **v2 (2026-12-04):** chốt hướng **(c) "mảng vẽ tay nhẹ, không vân nứt"**. Hướng này thay mục 1–3 của v1 và những câu mâu thuẫn ở mục 4–7, các câu đó được đánh dấu *(v1, đã thay)*.
> - Thông số dạng số: `tokens.js`, cho web, nhóm `PALETTE_V2`; và `blender/index_scene/lib.py`, cho Blender, khoá `v2_*`. Nếu file này lệch với token thì **token đúng**, và phải sửa file này.
> - Spec: [`spec/SPEC-art-reference.md`](../../spec/SPEC-art-reference.md). Quy trình: [`spec/capability-map-art.md`](../../spec/capability-map-art.md).

## 1. Ảnh tham chiếu
Bảng chuẩn là [`refs/BOARD.png`](refs/BOARD.png), có 6 nhóm và 20 ô. Nguồn ảnh và điều cần học ghi ở [`refs/BOARD.md`](refs/BOARD.md).

| Vai trò | Ô trên BOARD | File |
|---|---|---|
| **Bố cục và góc nhìn game** | 2 | `refs/ref-iso.png` |
| **Hình núi, vách, ánh sáng, sương** | 1, 18 | `refs/ref-old_4.png` |
| **Độ chi tiết của đá, cây, cỏ (mức "vẽ tay nhẹ")** | 10, 12 | ảnh xem trước của Quaternius MegaKit, cùng tài sản trong `blender/assets/quaternius_nature/` |
| Chỉ học hình khối: khối gãy ghép khít, rêu ở mặt trên, đá chân vách | 5–8 | Meshy, Substance. **Không** học độ đậm của vân |
| Chỉ học chiều sâu nhiều lớp vách | 3 | Genshin. **Không** sao chép hình ảnh |

## 2. Phong cách trong một câu
Đồi cỏ xanh vàng **trơn, cong, có gò, sống đất và chỗ sụt** bị cắt bởi **vách đá xám ô-liu nhiều lớp**. Vách gồm các khối gãy lớn ghép khít, mọc lên từ đất, có mép cỏ trùm ở trên và vạt đá vụn ở chân. Bề mặt đá chỉ có **mảng màu loang, rìa sáng mảnh và rêu trên mặt hướng lên**. Có sông và thác xanh ngọc viền bọt trắng, cây thông và cây tán tròn theo cụm, nắng vàng xiên, trời xanh và sương kem ở xa.

## 3. Đúng / Sai (v2)
| ĐÚNG | SAI |
|---|---|
| Chi tiết đá nằm ở **hình khối gãy** (mặt lớn 1–5 m, cạnh bo nhẹ) | Vân nứt, lớp đá kẻ sọc, hoa văn đá lát |
| Màu đá: mảng loang sáng tối theo mặt, rìa sáng mảnh, rêu ở mặt hướng lên | Đá một màu trơn như bê tông; vân trắng đậm như đá cẩm thạch |
| Texture **vẽ tay** của kit (chỉ ảnh màu, không normal map) | Texture ảnh chụp, normal map chi tiết, PBR tả thực |
| Vách nhiều lớp, nghiêng lệch, có khối nhô cao hơn mép đất trên | Cột thẳng xếp hàng như hàng rào, đỉnh cột phẳng đều |
| Mép cỏ trùm lên đỉnh vách; vạt đá vụn và cỏ ở chân vách; chân đá ngả màu đất | Đường cắt thẳng giữa đá và đất; sườn dốc trơn lộ ra giữa các khối |
| Mặt đất có gò, sống đất, chỗ sụt; khoảng 30% ô xây thẳng được | Mặt đất phẳng như bàn, hoặc gồ ghề khắp nơi không còn chỗ xây |
| Cây theo cụm, có cây lớn ở tiền cảnh, có khoảng trống | Rải đều; cỏ dày như bụi rậm |
| Nắng vàng xiên có hướng rõ, bóng mềm, sương kem ở xa | Sáng đều không hướng; bóng gắt đen |
| Nước xanh ngọc, bọt trắng ở thác, ghềnh và bờ | Nước một màu chạm thẳng vào cỏ |

## 3a. Thước đo (lối chơi)
- Lưới ô ẩn **1 m**; người cao **1,8 m**; cửa nhà khoảng 2,2 m.
- **Phân loại ô:**
  - xanh: chênh cao trong ô dưới 0,2 m, xây thẳng được;
  - vàng: chênh 0,2–0,65 m, hoặc có cây hay bụi, phải san nền hoặc dọn;
  - đỏ: dốc hơn mức trên, hoặc là nước, vách, đá lớn, bị chặn.
- **Mục tiêu:** khoảng **30%** ô xanh trên toàn bản đồ.
- **Vách chính** cao 6–10 m (gấp 3–5 lần người). **Gờ thấp** cao 1,4–2,6 m.

## 3b. Hero / Medium / Small
| Cấp | Ví dụ | Kích thước tham khảo | Ghi chú |
|---|---|---|---|
| **Hero** | núi chính, vách thác, đá tháp | 8–25 m | Ít, đặt có chủ đích, mỗi cái là một điểm nhấn |
| **Medium** | cụm đá vách, đá tảng, cây lớn, cầu | 1,5–8 m | Tái sử dụng 15–20 mẫu, xoay, nghiêng, đổi tông |
| **Small** | cỏ, hoa, sỏi, dương xỉ, nấm | 0,1–1,5 m | Rải tự động theo luật, dùng instancing |

## 3c. Bảng màu v2 (đo bằng design-dna, `dna/measure-ref-iso|substance-kit|meshy-rock.json`)
| Vai trò | Hex | Nguồn |
|---|---|---|
| cỏ đón nắng | #AFBE4D | ref-iso |
| cỏ giữa | #739047 | ref-iso |
| cỏ nhạt, xa | #D1CC86 | ref-iso |
| cỏ khuất, tán cây | #47653D | ref-iso |
| cỏ khô, đường | #B8B189 | substance-kit |
| đá sáng / giữa / khuất / rìa | #999684 / #6F756D / #56594B / #B2AC99 | meshy-rock, ref-iso |
| nước / nước nông | #3198B4 / #7FADB1 | ref-iso |
| trời / trời đậm | #83B0C1 / #48A1C5 | substance-kit |
| bóng | #383E28 | substance-kit |
| thông khuất | #546F64 | substance-kit |

---
# Lịch sử và quy tắc từ v1 (vẫn hiệu lực, trừ chỗ đánh dấu v2)

## 4. Quy tắc cho code agent
1. Chỉ lấy hex, góc, ngưỡng và cường độ từ `tokens.js`. Test lint sẽ fail nếu file khác có hex.
2. Màu của **mặt đất** chỉ đi qua một đường duy nhất: `classifySurface()` → vertex color. *(v2: tài sản như đá, cây, cỏ của kit được dùng texture vẽ tay của chính nó.)*
3. Vách đá là mesh riêng (flat shading), không phải tô màu lên sườn dốc.
4. Mọi thứ ngẫu nhiên đều lấy từ seed. Không dùng `Math.random`.
5. Chưa chạy `tools/style-check.cjs` và chưa so trên `compare.html` thì không được báo "đúng phong cách".

## 5. Quy tắc cho image agent
- Ảnh sinh ra **chỉ để khám phá ý tưởng**. Không bao giờ thay thế `refs/` và không dùng làm chuẩn nghiệm thu.
- Luôn đính kèm `ref-old_2.png` và `ref-old_4.png` làm ảnh tham chiếu.
- Chỉ dùng prompt cố định dưới đây, chỉ thay phần `[CẢNH]`:

```
Stylized 3D semi-low-poly game terrain, elevated perspective view of [CẢNH].
Smooth continuous lime-green and apple-green grass hills with very subtle facets,
vertical faceted columnar warm-grey rock cliffs with a rounded dark-green grass lip on top and boulders at the base,
turquoise river with a thin white foam line and narrow sand banks,
clustered simple pine trees and round-canopy trees,
low warm golden sun casting long soft shadows, light cream atmospheric haze on distant hills, clean matte solid colors.
```

- Từ cấm: Genshin, photoreal, realistic texture, full low-poly grass, rice terraces, floating island, UE5 cinematic. *(v2: prompt ở trên là của v1. Khi dùng, thêm "softly hand-painted rock color patches, thin light edges, moss on top faces, no cracks".)*

## 6. Giai đoạn 2 (2026-12-03): dạng địa hình, vách khối, lớp bề mặt, cây

Ảnh thêm vào bộ chuẩn (quyết định D4):
- `refs/ref-iso.png` (isometric_diorama_view…): chuẩn **hình khối vách đá và cây**.
- `refs/ref-landforms.png` (bảng 4 dạng: núi nhọn, núi bàn, dãy núi, đồi thấp): chuẩn **dạng núi**. Bạn lưu file vào đây.
- `a_grand_panoramic…`: chỉ tham khảo **dáng cây** và điểm nhấn màu thu. Không lấy độ painterly.

Số đo (design-dna `dna/measure-*.json`, đo theo vùng `dna/regions.json`):

| Vùng | ref-iso | old_4 | Token hiện tại |
|---|---|---|---|
| Đồng cỏ | #8BA747 (dải #7B9B44–#AFC24E) | #81843F | grassMid #8CD147 → **bão hoà hơn chuẩn** |
| Cỏ khô | #CED475 (xa) | #C9BB60 / #DBC666 | (mới) dryGrass |
| Vách sáng | #CDAC87 / #CAB993 | #DCC5A6 / #BDA88E | rockLit #C2B6A8 |
| Vách khuất | #5A6265 / #6A6F6D | #636E77 | rockShade #6E7785 |
| Thông | #1E6145 / #3C7D51 | #1E2F22 / #2C4032 | pine #2F6B3A |
| Cây tròn | #467B2E / #7DA742 / #B4CD53 | — | leafDark / leafLight |
| Lối đất | — | #C1A755 / #AA924A | path #C9A774, soil #8C6D46 |
| Nước | #2899B5 | — | waterDeep #2488B5 |

Kết luận: đá, nước và thông đã khớp. Cỏ của mình **xanh và bão hoà hơn** cả hai ảnh, đây là nguyên nhân chính khiến HS thấp. Đổi grass* cần bạn duyệt (D3), chưa sửa.

Hình khối:
- **Vách:** khối đá liền, mặt gãy lớn 2–5 m, dốc 75–85°, vết nứt dọc. Mũ cỏ bo tròn nhô ra 0.2–0.4 m. Tảng rơi ở chân vách. **Không** dùng cột rời. *(v2: được dùng khối gãy tách rời nếu nhiều lớp, nghiêng lệch và cắm vào đất, xem mục 3.)*
- **Núi nhọn, dãy núi:** mặt phẳng lớn khoảng 3 m. Mặt hướng lên có rêu và cỏ, mặt dốc là đá.
- **Đồi thấp:** gãy nhẹ, phủ cỏ.
- **Cỏ (D2):** vẫn mềm (semi), thêm gợn hình ảnh và lớp bề mặt (cỏ, cỏ khô, đất, đá vụn). Nhiễu thủ tục tất định được phép (D1); texture ảnh vẫn cấm. *(v2: texture ảnh chụp vẫn cấm; texture vẽ tay của kit được phép.)*

## 7. Bản đồ v3 "Thung lũng sông" (2026-12-03), thay mục 6 về bố cục

Ảnh chuẩn chính: `refs/ref-valley.webp` (ảnh 3). Phong cách giữ nguyên: Stylized 3D / Semi-Low-Poly, flat shading, màu theo mặt, không texture ảnh. *(v1, đã thay một phần bởi mục 3 v2)*

- **Bố cục:** sông xanh ngọc uốn từ chân trời xuống, tách đôi quanh một đảo. Nhánh đông có thác nhỏ giữa đá. Hai cầu gỗ.
- **Khối núi đông:** nhiều tầng, đi từ gờ thấp lên vách chính (~16–18 m), mặt núi, rồi các tháp đá khối có mỏm nhọn đứng sát nhau.
  - Vách **nghiêng ≈ 11°** (chân rộng hơn đỉnh), có **vai bo tròn** ở mép trên.
  - Khối cột nhô ra bo tròn, rãnh chữ V giữa các cột, u lồi lõm theo chiều cao.
  - Chân vách loe ra và bám đất (`mesh/wall-profile.js`).
- **Phía tây là đồi thoải dốc xuống sông, không phải ruộng bậc thang.**
  - Sườn dốc trung vị ≈ 10° ở quy mô 3 m.
  - Chỉ vài **gờ đá thấp tự nhiên** (1.4–2.6 m), lượn không đều. Có đoạn tắt hẳn thành bờ cỏ.
  - Cỏ loang vàng/xanh theo mảng lớn, không theo dải.
- **Đá (đo từ ref-valley):** mặt đón nắng nâu vàng ấm ≈ #BA9C78, mặt khuất ≈ #555552 (sau ánh sáng). Token: rockLit #B39776, rockMid #877A6B, rockShade #5A5E64.
- **Ánh sáng:** nắng từ tây bắc (phương vị 240°, cao 34°), quầng nắng ở góc trên-trái khung nhìn mặc định.
- **Sương:** sương dài (far ≈ 7 × khoảng cách camera), nên thung lũng xa mờ dần thành lớp núi.
- **Góc nhìn mặc định:** nhìn từ phía nam, nghiêng 19°. Đảo và khúc sông ở tiền cảnh, chân trời ở ~8% mép trên.

