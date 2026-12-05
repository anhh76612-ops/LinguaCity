# export_kit_rocks: xuất 3 tảng Rock_Medium (Quaternius Stylized Nature MegaKit, CC0) sang glb cho terrain-v2 (khối đá trên dốc).
# Mỗi tảng: gộp thành 1 mesh, gốc ở đáy giữa (đáy z = 0, tâm x/y = 0), áp mọi biến đổi, giữ pháp tuyến gốc (cạnh vát của kit).
# Ghi GLB bằng write_glb (tự viết). Vật liệu: 1 vật liệu trắng tên 'rock' — màu thật do web gán từ tokens (không để mã màu trong glb).
# Chạy ngầm: ./bg.sh export_kit_rocks
import bpy, os
import numpy as np
from mathutils import Vector
from lib import ROOT

KIT = os.path.join(ROOT, '..', 'assets', 'quaternius_nature', 'glTF')
DST = os.path.normpath(os.path.join(ROOT, '..', '..', 'terrain-v2', 'assets', 'rocks'))
os.makedirs(DST, exist_ok=True)


def write_glb(me, path):
    """Ghi GLB tối giản: POSITION + NORMAL (pháp tuyến góc của Blender, giữ cạnh vát) + chỉ số; 1 vật liệu 'rock'.
    Đổi trục Blender Z-up -> glTF Y-up: (x, y, z) -> (x, z, -y). Không dùng exporter (chạy ngầm nó bỏ qua use_selection)."""
    import struct, json as _j
    me.calc_loop_triangles()
    key, pos, nrm, idx = {}, [], [], []
    for t in me.loop_triangles:
        for li, vi in zip(t.loops, t.vertices):
            c = me.vertices[vi].co; n = me.corner_normals[li].vector
            k = (vi, round(n.x, 4), round(n.y, 4), round(n.z, 4))
            if k not in key:
                key[k] = len(pos); pos.append((c.x, c.z, -c.y)); nrm.append((n.x, n.z, -n.y))
            idx.append(key[k])
    P = np.array(pos, np.float32); N = np.array(nrm, np.float32); I = np.array(idx, np.uint32 if len(pos) > 65535 else np.uint16)
    pb, nb, ib = P.tobytes(), N.tobytes(), I.tobytes()
    pad = lambda b: b + bytes(-len(b) % 4)   # đệm 0 tới bội 4
    bin_ = pad(pb) + pad(nb) + pad(ib); o1 = len(pad(pb)); o2 = o1 + len(pad(nb))
    g = {'asset': {'version': '2.0', 'generator': 'LinguaCity export_kit_rocks'},
         'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': [{'mesh': 0, 'name': me.name}],
         'materials': [{'name': 'rock', 'pbrMetallicRoughness': {'baseColorFactor': [1, 1, 1, 1], 'metallicFactor': 0, 'roughnessFactor': 1}}],
         'meshes': [{'name': me.name, 'primitives': [{'attributes': {'POSITION': 0, 'NORMAL': 1}, 'indices': 2, 'material': 0}]}],
         'buffers': [{'byteLength': len(bin_)}],
         'bufferViews': [{'buffer': 0, 'byteOffset': 0, 'byteLength': len(pb), 'target': 34962},
                         {'buffer': 0, 'byteOffset': o1, 'byteLength': len(nb), 'target': 34962},
                         {'buffer': 0, 'byteOffset': o2, 'byteLength': len(ib), 'target': 34963}],
         'accessors': [{'bufferView': 0, 'componentType': 5126, 'count': len(P), 'type': 'VEC3', 'min': P.min(0).tolist(), 'max': P.max(0).tolist()},
                       {'bufferView': 1, 'componentType': 5126, 'count': len(N), 'type': 'VEC3'},
                       {'bufferView': 2, 'componentType': 5125 if I.dtype == np.uint32 else 5123, 'count': len(I), 'type': 'SCALAR'}]}
    js = _j.dumps(g, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
    out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bin_))
    out += struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(bin_), 0x004E4942) + bin_
    open(path, 'wb').write(out)

old = bpy.data.scenes.get('KitRockExport')
if old:
    for o in list(old.collection.all_objects): bpy.data.objects.remove(o)
    bpy.data.scenes.remove(old)
sc = bpy.data.scenes.new('KitRockExport')
mat = bpy.data.materials.get('rock') or bpy.data.materials.new('rock')
mat.diffuse_color = (1, 1, 1, 1)

for k, name in enumerate(('Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3'), 1):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(KIT, name + '.gltf'))
    new = list(set(bpy.data.objects) - before)
    meshes = [o for o in new if o.type == 'MESH']
    for o in new:
        for c in list(o.users_collection): c.objects.unlink(o)
    for o in meshes:
        sc.collection.objects.link(o)
        mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
    for o in new:
        if o.type != 'MESH': bpy.data.objects.remove(o)
    # áp biến đổi vào đỉnh rồi gộp bằng bmesh-free cách: nối dữ liệu mesh
    for o in meshes:
        o.data = o.data.copy(); o.data.transform(o.matrix_world); o.matrix_world.identity()
    base = meshes[0]
    with bpy.context.temp_override(scene=sc, view_layer=sc.view_layers[0], active_object=base,
                                   selected_editable_objects=meshes, selected_objects=meshes):
        if len(meshes) > 1: bpy.ops.object.join()
    me = base.data
    P = np.array([v.co[:] for v in me.vertices])
    d = Vector((-(P[:, 0].min() + P[:, 0].max()) / 2, -(P[:, 1].min() + P[:, 1].max()) / 2, -P[:, 2].min()))
    for v in me.vertices: v.co += d
    me.materials.clear(); me.materials.append(mat)
    base.name = me.name = f'rock_medium_{k}'
    P = np.array([v.co[:] for v in me.vertices]); dims = P.max(0) - P.min(0)
    tris = sum(len(p.vertices) - 2 for p in me.polygons)
    path = os.path.join(DST, f'rock_medium_{k}.glb')
    write_glb(me, path)
    print(f'[ekr] {name} -> {path} tris={tris} dims=({dims[0]:.2f},{dims[1]:.2f},{dims[2]:.2f})')
