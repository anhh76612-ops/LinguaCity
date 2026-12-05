# MỐC 1 — KHỐI: nhập địa hình index.html vào Blender (Scene "LinguaIndex").
# Chạy trong Blender đang mở: python blender/bmcp.py execute_code blender/index_scene/run.py  (RUN=m1_block)
import bpy, bmesh, math, os
import numpy as np
from lib import (load_layout, fresh_scene, hexc, mat_simple, add_fog, setup_world_light, set_camera, OUT)

D = load_layout()
nx, nz, st, x0, z0 = D['nx'], D['nz'], D['step'], D['x0'], D['z0']
H = np.array(D['h'], dtype=np.float32).reshape(nz, nx)
W = np.array(D['w'], dtype=np.int8).reshape(nz, nx)
WY = np.array(D['wy'], dtype=np.float32).reshape(nz, nx)
SEA = D['seaLevel']
import lib as _lib
if getattr(_lib, 'H_OVERRIDE', None) is not None: H = _lib.H_OVERRIDE   # mốc sau truyền lưới đã nặn

sc = fresh_scene()
col = sc.collection

# ---------- lưới địa hình (khối đặc, váy xuống -10 m) ----------
X = x0 + np.arange(nx) * st
Z = z0 + np.arange(nz) * st
gx, gz = np.meshgrid(X, Z)
verts = np.stack([gx.ravel(), -gz.ravel(), H.ravel()], axis=1)
idx = np.arange(nx * nz).reshape(nz, nx)
a, b, c, d = idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, 1:].ravel(), idx[1:, :-1].ravel()
faces = np.stack([a, d, c, b], axis=1).tolist()          # thứ tự để pháp tuyến hướng lên (trục y đã lật)
ring = list(idx[0, :]) + list(idx[1:, -1]) + list(idx[-1, -2::-1]) + list(idx[-2:0:-1, 0])
base = len(verts)
low = np.array([[verts[k][0], verts[k][1], -10.0] for k in ring])
verts = np.concatenate([verts, low])
for q in range(len(ring)):
    p, r = ring[q], ring[(q + 1) % len(ring)]
    faces.append([p, r, base + (q + 1) % len(ring), base + q])
faces.append([base + q for q in range(len(ring))])
me = bpy.data.meshes.new('SM_Terrain_Index')
me.from_pydata(verts.tolist(), [], faces); me.validate()
terrain = bpy.data.objects.new('SM_Terrain_Index', me); col.objects.link(terrain)
bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()

# ---------- thuộc tính 'sand': gần nước (sông/biển) ----------
wet = (W > 0) | (H < SEA + 0.35)
dist = np.where(wet, 0, 99).astype(np.int16)
for k in range(1, 8):                                        # giãn nở từng ô → khoảng cách (ô 0.5 m)
    sh = np.full_like(dist, 99)
    sh[1:, :] = np.minimum(sh[1:, :], dist[:-1, :]); sh[:-1, :] = np.minimum(sh[:-1, :], dist[1:, :])
    sh[:, 1:] = np.minimum(sh[:, 1:], dist[:, :-1]); sh[:, :-1] = np.minimum(sh[:, :-1], dist[:, 1:])
    dist = np.minimum(dist, sh + 1)
sand = np.clip(1 - (dist - 2) / 5.0, 0, 1).ravel()
sand_full = np.concatenate([sand, np.zeros(len(ring))]).astype(np.float32)
at = me.attributes.new('sand', 'FLOAT', 'POINT'); at.data.foreach_set('value', sand_full)

# ---------- vật liệu tạm (cỏ / cát / đá theo độ dốc) ----------
m = bpy.data.materials.new('MAT_Terrain_Block'); m.use_nodes = True
N, L = m.node_tree.nodes, m.node_tree.links
bsdf = N['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 0.9
geo = N.new('ShaderNodeNewGeometry'); sep = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sep.inputs[0])
slope = N.new('ShaderNodeMapRange'); slope.inputs[1].default_value = 0.72; slope.inputs[2].default_value = 0.86
L.new(sep.outputs['Z'], slope.inputs[0])
gn = N.new('ShaderNodeTexNoise'); gn.inputs['Scale'].default_value = 0.06
gr = N.new('ShaderNodeValToRGB'); gr.color_ramp.elements[0].color = hexc('grass_lo'); gr.color_ramp.elements[1].color = hexc('grass_hi')
L.new(gn.outputs['Fac'], gr.inputs[0])
mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = hexc('rock_lo')
L.new(slope.outputs[0], mx.inputs[0]); L.new(gr.outputs[0], mx.inputs[7])
sa = N.new('ShaderNodeAttribute'); sa.attribute_name = 'sand'
ms = N.new('ShaderNodeMix'); ms.data_type = 'RGBA'; ms.inputs[7].default_value = hexc('sand')
L.new(sa.outputs['Fac'], ms.inputs[0]); L.new(mx.outputs[2], ms.inputs[6]); L.new(ms.outputs[2], bsdf.inputs['Base Color'])
me.materials.append(m)
for p in me.polygons: p.use_smooth = True

# ---------- nước: sông + thác (theo waterAt), biển phẳng ----------
wv, wf = [], []
for j in range(nz - 1):
    for i in range(nx - 1):
        cs = [(j, i), (j, i + 1), (j + 1, i + 1), (j + 1, i)]
        wc = [WY[q] for q in cs if W[q] in (1, 2)]
        if not wc: continue
        avg = sum(wc) / len(wc); start = len(wv)
        for q in cs:
            zz = WY[q] if W[q] in (1, 2) else avg
            wv.append((float(X[q[1]]), float(-Z[q[0]]), float(zz)))
        wf.append([start, start + 3, start + 2, start + 1])
mw = bpy.data.meshes.new('SM_Water_River'); mw.from_pydata(wv, [], wf)
mw.materials.append(mat_simple('MAT_Water_River', 'water_deep', 0.08))
col.objects.link(bpy.data.objects.new('SM_Water_River', mw))
bms = bmesh.new()
for v in [(-200, -200), (200, -200), (200, 200), (-200, 200)]: bms.verts.new((v[0], v[1], SEA - 0.012))
bms.faces.new(bms.verts); msea = bpy.data.meshes.new('SM_Water_Sea'); bms.to_mesh(msea); bms.free()
msea.materials.append(mat_simple('MAT_Water_Sea', 'water_deep', 0.08))
col.objects.link(bpy.data.objects.new('SM_Water_Sea', msea))

# ---------- ánh sáng, sương, camera ----------
setup_world_light(sc)
for mt in (m, bpy.data.materials['MAT_Water_River'], bpy.data.materials['MAT_Water_Sea']): add_fog(mt)
set_camera(sc, 'overview')
sc.render.engine = 'BLENDER_EEVEE'
print('M1 tris', sum(len(p.vertices) - 2 for p in me.polygons), 'water faces', len(wf))
