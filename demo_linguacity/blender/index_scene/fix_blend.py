# fix_blend: file .blend lưu bằng libraries.write chỉ có dữ liệu, không gắn vào scene -> mở ra trống.
# Chạy ngầm: blender -b <file> --python index_scene/fix_blend.py  -> gắn các collection gốc / object lẻ vào 1 scene, thêm nắng nếu thiếu, lưu đè.
import bpy, math
sc = next((s for s in bpy.data.scenes if len(s.objects)), None)
if sc is None:
    sc = bpy.data.scenes[0]; sc.name = 'Preview'
    child = {c for p in bpy.data.collections for c in p.children}
    for c in bpy.data.collections:
        if c not in child: sc.collection.children.link(c)
    for o in bpy.data.objects:
        if not o.users_collection: sc.collection.objects.link(o)
    if not any(o.type == 'LIGHT' for o in sc.objects):
        ld = bpy.data.lights.new('Sun', 'SUN'); ld.energy = 3.0; s_ = bpy.data.objects.new('Sun', ld); sc.collection.objects.link(s_)
        s_.rotation_euler = (math.radians(50), 0, math.radians(-30))
    cams = [o for o in sc.objects if o.type == 'CAMERA']
    if cams: sc.camera = cams[0]
    if sc.world is None:
        w = bpy.data.worlds.new('Sky'); w.use_nodes = True; sc.world = w
        bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.8, .8, .75, 1)
    for s in list(bpy.data.scenes):
        if s != sc and not len(s.objects): bpy.data.scenes.remove(s)
    bpy.context.window_manager.windows[0].scene = sc if bpy.context.window_manager.windows else None
    bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath, compress=True)
    print('FIXED', bpy.data.filepath, len(sc.objects))
else: print('OK_ALREADY', bpy.data.filepath, sc.name, len(sc.objects))
