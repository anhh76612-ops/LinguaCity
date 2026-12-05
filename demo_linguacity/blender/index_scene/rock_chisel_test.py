# rock_chisel_test: bản thử MÙ — 3 đá Rock_Medium (MegaKit) + 3 đá sinh bằng rock_chisel, trộn thứ tự, đặt nhãn A–F,
# render đất sét xám (Workbench, cavity) 2 góc nhìn. Đáp án ghi riêng ở out/rock_chisel_key.json (không in lên ảnh).
import bpy, os, json, math, random
import numpy as np
from mathutils import Vector
import lib
from lib import OUT, ROOT
import importlib, rock_chisel; importlib.reload(rock_chisel)
C = json.load(open(os.path.join(ROOT, 'rock_chisel_config.json'), encoding='utf-8'))
KIT = r'D:/LinguaCity/LinguaCity/demo_linguacity/blender/assets/quaternius_nature/glTF'
old = bpy.data.scenes.get('RockChiselTest')
if old:
    for o in list(old.collection.all_objects): bpy.data.objects.remove(o)
    bpy.data.scenes.remove(old)
sc = bpy.data.scenes.new('RockChiselTest'); coll = bpy.data.collections.new('RCT'); sc.collection.children.link(coll)
clay = bpy.data.materials.get('RCT_clay') or bpy.data.materials.new('RCT_clay'); clay.diffuse_color = (.72, .72, .72, 1)
def settle(objs, x):                                                      # đưa nhóm object về: tâm x, đáy z = 0, tâm y = 0
    P = np.vstack([np.array([o.matrix_world @ Vector(c) for c in o.bound_box]) for o in objs])
    d = Vector((x - (P[:, 0].min() + P[:, 0].max()) / 2, -(P[:, 1].min() + P[:, 1].max()) / 2, -P[:, 2].min()))
    for o in objs: o.location += d
items = []
for n in ('Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3'):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(KIT, n + '.gltf'))
    new = list(set(bpy.data.objects) - before)
    for o in new:
        for c_ in list(o.users_collection): c_.objects.unlink(o)
        coll.objects.link(o)
    meshes = [o for o in new if o.type == 'MESH']
    for o in meshes:                                                      # bỏ cha, giữ biến đổi
        mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
        o.data.materials.clear(); o.data.materials.append(clay)
    for o in new:
        if o.type != 'MESH': bpy.data.objects.remove(o)
    items.append(('kit', n, meshes, sum(len(p.vertices) - 2 for o in meshes for p in o.data.polygons)))
rng = np.random.default_rng(5)
for s in C['seeds']:
    dims = [float(rng.uniform(*r)) for r in C['dims']]
    o = rock_chisel.chisel_rock(f'Chisel_{s}', s, dims, C, coll, sc); o.data.materials.append(clay)
    o.rotation_euler.z = rng.random() * math.pi * 2
    items.append(('sinh', o.name, [o], sum(len(p.vertices) - 2 for p in o.data.polygons)))
order = list(range(6)); random.Random(2026).shuffle(order); key = {}
for slot, k in enumerate(order):
    kind, nm, objs, tris = items[k]; L = 'ABCDEF'[slot]; x = (slot - 2.5) * 4.6
    sc.view_layers[0].update(); settle(objs, x); key[L] = dict(loai=kind, ten=nm, tris=tris)
    cu = bpy.data.curves.new(f'lbl_{L}', 'FONT'); cu.body = L; cu.size = .9; cu.align_x = 'CENTER'
    t = bpy.data.objects.new(f'lbl_{L}', cu); coll.objects.link(t); t.location = (x, -2.6, 0); t.rotation_euler = (math.radians(60), 0, 0)
json.dump(key, open(os.path.join(OUT, 'rock_chisel_key.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
w = bpy.data.worlds.new('RCT_w'); sc.world = w
cd = bpy.data.cameras.new('RCT_cam'); cam = bpy.data.objects.new('RCT_cam', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.lens = 32
try: sc.render.engine = 'BLENDER_WORKBENCH'
except TypeError: pass
sh = sc.display.shading; sh.light = 'STUDIO'; sh.show_cavity = True; sh.cavity_type = 'BOTH'; sh.color_type = 'MATERIAL'
sc.render.resolution_x, sc.render.resolution_y = 2000, 640
for tag, off in (('truoc', Vector((0, -26, 9))), ('tren', Vector((6, -18, 18)))):
    tgt = Vector((0, 0, 1.0)); cam.location = tgt + off; cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(OUT, f'rock_chisel_{tag}.png'); bpy.ops.render.render(write_still=True, scene=sc.name)
print('[rct]', {L: (v['tris']) for L, v in key.items()}, flush=True)
