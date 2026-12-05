# save_walls: lưu 9 vách + 9 tảng TALL từ scene RockReview (3 bản gốc kit, 3 màu đá, 3 màu đất) vào thư viện asset
# blender/assets/rock_walls/rock_walls.blend. Mỗi vách: gốc toạ độ ở tâm chân vách (x, y giữa; z = 0 = mặt đất),
# mặt trước nhìn về -y, đỉnh ở TOP_H. Đánh dấu asset (Asset Browser) để bước sau gắn lên địa hình.
import bpy, os, re, json
from mathutils import Vector, Matrix
from lib import OUT, ROOT

DST = os.path.join(os.path.dirname(ROOT), 'assets', 'rock_walls'); os.makedirs(DST, exist_ok=True)
FP = os.path.join(DST, 'rock_walls.blend')
if 'RockReview' not in bpy.data.scenes:
    p_ = os.path.join(ROOT, 'rock_review.py'); exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_})
sc = bpy.data.scenes['RockReview']
src = sorted((o for o in sc.objects if o.type == 'MESH' and re.fullmatch(r'WALL\d_\d+tang(_da|_dat)?', o.name)), key=lambda o: o.name)
assert len(src) == 9, [o.name for o in src]

col = bpy.data.collections.new('KIT_Walls'); out = []; info = []
for o in src:
    me = o.data.copy(); P = [v.co for v in me.vertices]
    lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)])
    me.transform(Matrix.Translation((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z)))       # tâm chân vách về gốc
    kind = 'da' if o.name.endswith('_da') else 'dat' if o.name.endswith('_dat') else 'goc'
    nm = 'KIT_Wall_' + o.name.split('_')[0][4:] + '_' + o.name.split('_')[1] + '_' + kind
    me.name = nm; w = bpy.data.objects.new(nm, me); col.objects.link(w)
    w['length_m'], w['depth_m'], w['height_m'] = round(hi.x - lo.x, 2), round(hi.y - lo.y, 2), round(hi.z - lo.z, 2)
    w['front'] = '-Y'; w['color'] = kind; w.asset_mark(); w.asset_data.description = f'Vách đá 1 lớp, mặt trước -Y, chân z=0, bản {kind}'
    out.append(w); info.append(dict(name=nm, length_m=w['length_m'], depth_m=w['depth_m'], height_m=w['height_m'], tris=sum(len(p.vertices) - 2 for p in me.polygons)))
# 9 tảng TALL (hàng 1b): nướng biến đổi (kéo cao, nghiêng) vào mesh, tâm chân về gốc -> dùng để ghép vách mới
ctall = bpy.data.collections.new('KIT_Tall'); tall_src = sorted((o for o in sc.objects if o.type == 'MESH' and o.name.startswith('TALL_Rock_Medium')), key=lambda o: o.name)
assert len(tall_src) == 9, [o.name for o in tall_src]
for o in tall_src:
    me = o.data.copy(); M = o.matrix_world.copy(); M.translation = (0, 0, 0); me.transform(M)
    if M.determinant() < 0: me.flip_normals()
    P = [v.co for v in me.vertices]; lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)])
    me.transform(Matrix.Translation((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z)))
    nm = o.name.replace('TALL_Rock_Medium_', 'KIT_Tall_RM'); me.name = nm; t = bpy.data.objects.new(nm, me); ctall.objects.link(t)
    t['size_m'] = [round(hi.x - lo.x, 2), round(hi.y - lo.y, 2), round(hi.z - lo.z, 2)]; t.asset_mark(); t.asset_data.description = 'Tảng Rock_Medium kéo cao x2.5 + nghiêng, chân z=0'
    out.append(t); info.append(dict(name=nm, size_m=list(t['size_m']), tris=sum(len(p.vertices) - 2 for p in me.polygons)))
col_all = {col, ctall}
bpy.data.libraries.write(FP, set(out) | col_all, path_remap='RELATIVE_ALL', fake_user=True, compress=True)
for w in out:
    me = w.data; bpy.data.objects.remove(w); bpy.data.meshes.remove(me)
for c_ in col_all: bpy.data.collections.remove(c_)
json.dump(dict(file=FP, walls=info), open(os.path.join(OUT, 'walls_saved.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('saved', FP, len(info))
