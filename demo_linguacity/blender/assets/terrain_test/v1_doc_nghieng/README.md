# v1_doc_nghieng (2026-12-04 23:41)
Phiên bản vách cao nguyên TerrainTest2 trước khi thêm con dốc cắt và khối đá nhô:
dốc thoải = 1 vách nghiêng (gentle_mode lean), đá trồi qua cỏ + mép bo tròn + chuyển màu đất, giảm tam giác (tri_target 4500), cỏ kit rải thưa.
- terrain2_with_walls.blend: cảnh đã dựng (địa hình + vách + cỏ).
- fw_*.png, fw_walls.json: ảnh và số liệu của lần chạy đó.
- fit_walls_config.json, terrain_test2_config.json: cấu hình tương ứng. Muốn dựng lại: chép 2 file này về index_scene/ rồi chạy terrain_test2 rồi fit_walls (code hiện tại tương thích khi không có các khoá mới).
