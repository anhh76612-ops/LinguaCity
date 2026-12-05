# attach_walls: gắn 3 vách KIT_Wall_*_<bản> (từ assets/rock_walls/rock_walls.blend) dọc mép cao nguyên của scene TerrainTest.
# Vách thẳng được UỐN theo đường mép chân (lượn sóng): mỗi đỉnh (x cục bộ, y cục bộ) -> điểm trên mép tại độ dài cung s + lệch theo pháp tuyến.
# Mặt trước vách (-y cục bộ) quay ra phía nền phẳng; nửa sau vách cắm vào mặt vách đất. Các vách nối nhau có chồng ở chỗ ghép.
import bpy, lib, os, json, math
import numpy as np
from mathutils import Vector
from lib import OUT, ROOT

CFG = dict(variant='dat', order=[2, 1, 3], out_m=-0.4, sink_m=0.1, mirror=[False, True, False])   # bản màu, thứ tự vách, đẩy ra ngoài, cắm xuống, lật gương
win = lib.WIN()
if 'TerrainTest' not in bpy.data.scenes:
    p_ = os.path.join(ROOT, 'terrain_test.py'); exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_})
sc = bpy.data.scenes['TerrainTest']; win.scene = sc
TT = json.load(open(os.path.join(OUT, 'tt_stats.json'), encoding='utf-8'))
E = np.array(TT['edge_xy'], float)                                       # đường mép chân, mỗi 1 m theo x
S = np.r_[0, np.cumsum(np.linalg.norm(np.diff(E, axis=0), axis=1))]; LEN = S[-1]
T = np.gradient(E, S, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); NOUT = np.c_[T[:, 1], -T[:, 0]]   # pháp tuyến ra phía nền phẳng (-y)

old = bpy.data.collections.get('TT_Walls')
if old:
    for o in list(old.objects): me = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    bpy.data.collections.remove(old)
col = bpy.data.collections.new('TT_Walls'); sc.collection.children.link(col)

FP = os.path.join(os.path.dirname(ROOT), 'assets', 'rock_walls', 'rock_walls.blend')
names = {}
with bpy.data.libraries.load(FP, link=False) as (src, dst):
    want = [n for n in src.objects if n.startswith('KIT_Wall_') and n.endswith('_' + CFG['variant'])]; dst.objects = want
for o in dst.objects: names[int(o.name.split('_')[2])] = o
walls = [names[i] for i in CFG['order']]; L = [o['length_m'] for o in walls]
ov = (sum(L) - LEN) / (len(L) - 1)                                       # chồng ở mỗi chỗ nối (âm = hở)
s0, info = 0.0, []
for k, o in enumerate(walls):
    me = o.data.copy(); n = len(me.vertices); P = np.empty(n * 3); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    lx = -P[:, 0] if CFG['mirror'][k] else P[:, 0]
    s = np.clip(s0 + L[k] / 2 + lx, 0, LEN)                              # độ dài cung của từng đỉnh
    ex, ey = np.interp(s, S, E[:, 0]), np.interp(s, S, E[:, 1]); nx, ny = np.interp(s, S, NOUT[:, 0]), np.interp(s, S, NOUT[:, 1])
    d = -P[:, 1] + CFG['out_m']                                          # -y cục bộ = phía trước = ra ngoài
    P2 = np.c_[ex + nx * d, ey + ny * d, P[:, 2] - CFG['sink_m']]
    me.vertices.foreach_set('co', P2.ravel()); me.update()
    if CFG['mirror'][k]: me.flip_normals()
    w = bpy.data.objects.new(o.name.replace('KIT_Wall', 'TT_Wall'), me); col.objects.link(w)
    info.append(dict(name=w.name, s_from=round(s0, 1), s_to=round(s0 + L[k], 1), mirrored=CFG['mirror'][k])); s0 += L[k] - ov
for o in list(dst.objects): bpy.data.objects.remove(o)

# đo khe: bắn tia ngang từ phía nền phẳng (-y) vào mặt vách đất; tia chạm TT_Plateau trong dải z 0,4..8 m = khe hở
dg = bpy.context.evaluated_depsgraph_get(); hit_w = hit_p = 0
for x in np.linspace(E[0, 0] + 2, E[-1, 0] - 2, 300):
    for z in np.linspace(.4, 8.0, 40):
        h, loc, nrm, idx, ob, _ = sc.ray_cast(dg, Vector((x, -40, z)), Vector((0, 1, 0)))
        if h and ob.name.startswith('TT_Wall'): hit_w += 1
        elif h and ob.name == 'TT_Plateau': hit_p += 1
GAP = round(100 * hit_p / max(hit_w + hit_p, 1), 2)
lw = lp = 0                                                              # riêng dải chân 0,05..1,5 m: vòm hở dưới đáy
for x in np.linspace(E[0, 0] + 2, E[-1, 0] - 2, 400):
    for z in np.linspace(.05, 1.5, 12):
        h, loc, nrm, idx, ob, _ = sc.ray_cast(dg, Vector((x, -40, z)), Vector((0, 1, 0)))
        if h and ob.name.startswith('TT_Wall'): lw += 1
        elif h and ob.name == 'TT_Plateau': lp += 1
GAP_BASE = round(100 * lp / max(lw + lp, 1), 2)

cam = sc.camera; cd = cam.data
def shoot(tag, loc, tgt, lens):
    cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens
    sc.render.filepath = os.path.join(OUT, f'tt_walls_{tag}.png')
    with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)
shoot('overview', (-30, -78, 40), (0, 2, 3), 30)
shoot('close', (8, -26, 7), (-4, 2, 4.5), 30)
shoot('game', (0, -45, 54), (0, 2, 2), 35)                               # góc nhìn kiểu game: cao, chếch ~50°

DST = os.path.join(os.path.dirname(ROOT), 'assets', 'terrain_test')
bpy.data.libraries.write(os.path.join(DST, 'terrain_with_walls.blend'), set(sc.collection.all_objects) - {cam} | {col, bpy.data.collections['TT_Terrain'], sc},
                         path_remap='RELATIVE_ALL', fake_user=True, compress=True)
json.dump(dict(variant=CFG['variant'], edge_len_m=round(LEN, 1), joint_overlap_m=round(ov, 2), gap_pct=GAP, gap_base_pct=GAP_BASE, walls=info),
          open(os.path.join(OUT, 'tt_walls.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('AW done', GAP, GAP_BASE)
