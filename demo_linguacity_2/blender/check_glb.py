# Kiểm tra file .glb xuất từ web trong Blender chạy ngầm:
#   blender -b --python demo_linguacity_2/blender/check_glb.py -- <file.glb> <ảnh_ra.png>
# In số object, khung bao (m), thuộc tính màu đỉnh, cách nối vật liệu; rồi render một ảnh nhìn xiên.
import sys, math
import bpy
from mathutils import Vector

glb, out = sys.argv[sys.argv.index('--') + 1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)

meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
lo, hi = Vector((1e9,) * 3), Vector((-1e9,) * 3)
for o in meshes:
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c)
        lo = Vector(map(min, lo, w)); hi = Vector(map(max, hi, w))
print('[check] meshes', len(meshes), 'size', tuple(round(v, 2) for v in hi - lo), 'min', tuple(round(v, 2) for v in lo))
chunk = next(o for o in meshes if o.name.startswith('chunk'))
print('[check] color attributes', [a.name for a in chunk.data.color_attributes], 'faces', len(chunk.data.polygons))
mat = chunk.active_material
links = [(l.from_node.type, l.to_socket.name) for l in mat.node_tree.links] if mat and mat.use_nodes else []
print('[check] material', mat.name if mat else None, links)

# Camera trực giao nhìn xiên như trên web
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
bpy.context.scene.collection.objects.link(cam)
cam.data.type = 'ORTHO'; cam.data.ortho_scale = 120
center = (lo + hi) / 2
d = Vector((1, -1, 0.95)).normalized() * 200
cam.location = center + d
cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
cam.data.clip_end = 1000
bpy.context.scene.camera = cam
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
bpy.context.scene.collection.objects.link(sun)
sun.rotation_euler = (math.radians(45), 0, math.radians(-40))
sun.data.energy = 3
world = bpy.data.worlds.new('w'); world.color = (0.6, 0.65, 0.6); bpy.context.scene.world = world
sc = bpy.context.scene
for eng in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE', 'BLENDER_WORKBENCH'):
    try:
        sc.render.engine = eng; break
    except TypeError:
        pass
sc.render.resolution_x, sc.render.resolution_y = 1200, 700
sc.render.filepath = out
bpy.ops.render.render(write_still=True)
print('[check] engine', sc.render.engine, 'render ->', out)
