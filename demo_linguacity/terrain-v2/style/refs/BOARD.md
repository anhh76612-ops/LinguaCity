# Bảng tham chiếu (BOARD.png): module `art-reference`

Ảnh ghép: [BOARD.png](BOARD.png). Ảnh gốc nằm trong [board/](board/).
**Ảnh tham chiếu chỉ để đối chiếu nội bộ, không đưa vào sản phẩm game.**

| Ô | File | Nguồn | Học điều gì |
|---|---|---|---|
| 1, 18 | `ref-old_4.png` | ảnh chuẩn cũ của dự án | Vách cột gãy khối; núi xa mờ trong sương kem; nắng vàng xiên |
| 2, 16 | `ref-iso.png` | ảnh tham chiếu của dự án | Góc nhìn game chéo từ trên; cao nguyên, vách, thác nhiều bậc, suối |
| 3 | `genshin-layered-cliffs.webp` | ảnh chụp màn hình Genshin Impact (người dùng gửi) | Nhiều lớp vách tạo chiều sâu. Chỉ học bố cục, không sao chép |
| 4 | `valley-cliffs-closeup.png` | ảnh người dùng gửi | Vách đứng sát sông; đá tảng ở chân vách |
| 5 | `meshy-rock-mossy.webp` | bài đăng cộng đồng Meshy (người dùng gửi) | Các khối gãy ghép khít; rêu trên mặt hướng lên |
| 6 | `meshy-rock-cluster.webp` | Meshy (người dùng gửi) | Cụm nhiều hòn; rìa sáng |
| 7 | `meshy-rock-pillar-pink.webp` | Meshy (người dùng gửi) | Cột đá; chân ngả màu |
| 8 | `substance-kit-cliff-crop.png` | khung hình video Adobe "Stylized Art Materials Starter Kit" | Vách cột kèm thác; bậc đá |
| 9, 19 | `substance-kit-frame.png` | như ô 8 | Thông nhiều tầng lá màu xanh vàng; trời xanh; bóng mềm |
| 10 | `quaternius-preview-path.jpg` | Quaternius Stylized Nature MegaKit (CC0) | Cụm cây lớn ở tiền cảnh |
| 11, 15 | `river-rapids.webp` | ảnh người dùng gửi | Rừng thông theo cụm; ghềnh; bọt trắng; bãi cát |
| 12 | `quaternius-preview-forest.jpg` | Quaternius (CC0) | Đường đất; gò cỏ; đá rải |
| 13 | `ref-landforms.webp` | ảnh tham chiếu của dự án | Các dạng đồi và núi cơ bản |
| 14 | `ref-old_2.png` | ảnh chuẩn cũ của dự án | Cao nguyên; bậc thềm; mép cỏ |
| 17 | `valley-river-2.webp` | ảnh người dùng gửi | Sông uốn khúc màu xanh ngọc |
| 20 | `genshin-bright-meadow.webp` | Genshin Impact (người dùng gửi) | Tươi sáng, tương phản rõ |

## Bảng màu đo bằng công cụ (design-dna `measure-colors.mjs`, k = 8)
Kết quả nằm trong `../dna/measure-*.json`. Số trong ngoặc là tỉ lệ diện tích ảnh.

| Ảnh | Màu chiếm nhiều nhất |
|---|---|
| ref-iso | #afbe4d cỏ sáng (24%), #d1cc86 cỏ nhạt (16%), #a0a373 (14%), #6f756d đá (12%), #47653d cây (11%), #3198b4 nước (11%), #739047 (10%) |
| substance-kit | #83b0c1 trời (23%), #615d3a (17%), #48a1c5 trời đậm (14%), #b8b189 (13%), #969059 cỏ (12%), #383e28 bóng (11%), #546f64 (9%) |
| meshy-rock | Nền tối #1c1d1d và #27292a (58%, bỏ qua). Đá: #848470, #6d6f60, #56594b, #999684, #b2ac99; bóng #3f4130 |

Màu nào đưa vào `PALETTE` và `tokens.js` sẽ chốt cùng STYLE_BIBLE v2.
