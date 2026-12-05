# Vách núi stylized nhiều tầng (mặt đá phẳng sắc) — chạy:
#   blender --background --python cliffs.py -- <out_dir>
# Kết quả: <out_dir>/cliffs.png (ảnh xem trước) và cliffs.blend (mở bằng Blender để chỉnh tay).
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, noise

OUT = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else os.path.dirname(__file__)
os.makedirs(OUT, exist_ok=True)
random.seed(7)

# ---------- dọn cảnh ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = scene.collection

def hexc(h, a=1.0):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (a,)

# ---------- vật liệu ----------
def mat_rock():
    m = bpy.data.materials.new('Rock'); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links
    bsdf = N['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 0.9
    # Màu đá: be ấm → xám, mỗi khối lệch nhẹ (Object Info Random).
    info = N.new('ShaderNodeObjectInfo')
    ramp = N.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = hexc('#B59A7C'); ramp.color_ramp.elements[1].color = hexc('#D9C3A2')
    L.new(info.outputs['Random'], ramp.inputs[0])
    # Bóng khe (AO) làm tối chỗ hõm giữa các khối.
    ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = 2.5
    dark = N.new('ShaderNodeMix'); dark.data_type = 'RGBA'; dark.blend_type = 'MULTIPLY'
    L.new(ramp.outputs[0], dark.inputs[6]); L.new(ao.outputs['AO'], dark.inputs[0])
    dark.inputs[7].default_value = hexc('#5E5650')
    inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0
    L.new(ao.outputs['AO'], inv.inputs[1]); L.new(inv.outputs[0], dark.inputs[0])
    # Mặt hướng lên → phủ cỏ.
    geo = N.new('ShaderNodeNewGeometry'); sep = N.new('ShaderNodeSeparateXYZ')
    L.new(geo.outputs['Normal'], sep.inputs[0])
    up = N.new('ShaderNodeMapRange'); up.inputs[1].default_value = 0.72; up.inputs[2].default_value = 0.8
    L.new(sep.outputs['Z'], up.inputs[0])
    grass = N.new('ShaderNodeMix'); grass.data_type = 'RGBA'
    L.new(up.outputs[0], grass.inputs[0]); L.new(dark.outputs[2], grass.inputs[6])
    grass.inputs[7].default_value = hexc('#8DB648')
    L.new(grass.outputs[2], bsdf.inputs['Base Color'])
    return m

def mat_flat(name, hx, rough=0.9):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(hx); b.inputs['Roughness'].default_value = rough
    return m

def mat_ground():
    m = bpy.data.materials.new('Ground'); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links
    bsdf = N['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 0.95
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.08
    ramp = N.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = hexc('#7FAE3E'); ramp.color_ramp.elements[1].color = hexc('#B8CF5A')
    L.new(nz.outputs['Fac'], ramp.inputs[0])
    # Mặt dốc (thành vách lưới) → màu đá tối để không lộ.
    geo = N.new('ShaderNodeNewGeometry'); sep = N.new('ShaderNodeSeparateXYZ')
    L.new(geo.outputs['Normal'], sep.inputs[0])
    st = N.new('ShaderNodeMapRange'); st.inputs[1].default_value = 0.5; st.inputs[2].default_value = 0.75
    L.new(sep.outputs['Z'], st.inputs[0])
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    mix.inputs[6].default_value = hexc('#7A6E62'); L.new(ramp.outputs[0], mix.inputs[7])
    L.new(st.outputs[0], mix.inputs[0]); L.new(mix.outputs[2], bsdf.inputs['Base Color'])
    return m

def mat_water():
    m = bpy.data.materials.new('Water'); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc('#3FB8B0'); b.inputs['Roughness'].default_value = 0.08
    return m

M_ROCK, M_GROUND, M_WATER = mat_rock(), mat_ground(), mat_water()
M_PINE, M_PINE2, M_TRUNK = mat_flat('Pine', '#2F6B3A'), mat_flat('Pine2', '#3E7F3F'), mat_flat('Trunk', '#6B4A33')
M_BUSH, M_FLOWER = mat_flat('Bush', '#5E9E3A'), mat_flat('Flower', '#F2E6EE')

def obj_from_bm(name, bm, mat, smooth=False):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = smooth
    me.materials.append(mat)
    o = bpy.data.objects.new(name, me); col.objects.link(o)
    return o

# ---------- bố cục tầng ----------
TIER_Z = [0.0, 9.0, 21.0]           # thung lũng, cao nguyên giữa, tầng núi
def edge1(x): return -14 + 5 * math.sin(x * 0.09 + 1.0) + 2.5 * noise.noise(Vector((x * 0.12, 3.1, 0)))
def edge2(x): return 6 + 6 * math.sin(x * 0.07 - 0.6) + 3 * noise.noise(Vector((x * 0.1, 7.7, 0)))
def river(x): return -30 + 6 * math.sin(x * 0.06)

def tier_at(x, y):
    return 0 if y < edge1(x) else (1 if y < edge2(x) else 2)

def ground_h(x, y):
    t = tier_at(x, y)
    h = TIER_Z[t] + 0.6 * noise.noise(Vector((x * 0.07, y * 0.07, t)))
    if t == 0:  # lòng sông
        d = abs(y - river(x))
        if d < 6: h -= 1.4 * (1 - (d / 6) ** 2)
    return h

# ---------- mặt đất ----------
def build_ground(size=130, step=1.0):
    bm = bmesh.new(); n = int(size / step) + 1; half = size / 2; vs = []
    for j in range(n):
        for i in range(n):
            x = -half + i * step; y = -half + j * step
            vs.append(bm.verts.new((x, y, ground_h(x, y))))
    for j in range(n - 1):
        for i in range(n - 1):
            a = j * n + i
            bm.faces.new((vs[a], vs[a + 1], vs[a + n + 1], vs[a + n]))
    return obj_from_bm('Ground', bm, M_GROUND)

build_ground()

# ---------- khối đá mặt phẳng sắc (convex hull của điểm ngẫu nhiên) ----------
def rock(name, loc, size, rot_z=0.0, pts=14, squash=1.0, taper=0.12):
    sx, sy, sz = size; bm = bmesh.new()
    for _ in range(pts):
        # Điểm trên hộp bo: lấy hướng ngẫu nhiên, kéo về gần mặt hộp → khối vuông vức nhưng cạnh vát.
        v = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1)))
        m = max(abs(v.x), abs(v.y), abs(v.z)) or 1
        v = v / m; v = v.lerp(v.normalized() * 1.2, 0.35)
        zf = v.z * 0.5 + 0.5; k = 1 - taper * zf
        bm.verts.new((v.x * sx / 2 * k, v.y * sy / 2 * k, zf * sz * squash))
    for c in [(-1, -1), (1, -1), (1, 1), (-1, 1)]:  # đáy phẳng để cắm xuống đất
        bm.verts.new((c[0] * sx * 0.45, c[1] * sy * 0.45, -1.5))
    bmesh.ops.convex_hull(bm, input=bm.verts)
    o = obj_from_bm(name, bm, M_ROCK)
    o.location = loc; o.rotation_euler = (random.uniform(-0.05, 0.05), random.uniform(-0.05, 0.05), rot_z)
    return o

def cliff_line(edge_fn, z_lo, z_hi, x0=-62, x1=62, tag='c'):
    """Xếp các cột đá dọc mép tầng: cột lệch chiều cao, xoay theo hướng mép, có tảng rơi ở chân."""
    x = x0; k = 0
    while x < x1:
        w = random.uniform(3.0, 6.0)
        xc = x + w / 2; yc = edge_fn(xc)
        ang = math.atan2(edge_fn(xc + 1) - edge_fn(xc - 1), 2)
        hgt = (z_hi - z_lo) + random.uniform(0.2, 1.6)
        d = random.uniform(6.0, 9.0)
        rock(f'{tag}{k}', (xc, yc + random.uniform(-0.8, 0.4), z_lo - 0.5),
             (w * 1.15, d, hgt + 0.5), ang + random.uniform(-0.15, 0.15), pts=random.randint(10, 18))
        # lớp cột thứ hai lùi vào trong, thấp hơn → bậc đá
        if random.random() < 0.45:
            rock(f'{tag}{k}b', (xc + random.uniform(-1, 1), yc - d * 0.45, z_lo - 0.5),
                 (w * 0.9, d * 0.5, hgt * random.uniform(0.35, 0.6)), ang, pts=12)
        # tảng rơi ở chân
        if random.random() < 0.35:
            s = random.uniform(1.0, 2.6)
            rock(f'{tag}{k}f', (xc + random.uniform(-2, 2), yc - d * 0.75 - random.uniform(0.5, 3), z_lo - 0.3),
                 (s * 1.3, s, s), random.uniform(0, 6.28), pts=10)
        x += w * random.uniform(0.75, 0.95); k += 1

cliff_line(edge1, TIER_Z[0], TIER_Z[1], tag='lo')
cliff_line(edge2, TIER_Z[1], TIER_Z[2], tag='hi')

# ---------- đỉnh núi phía sau: cụm khối lớn chồng nhau ----------
peaks = []
for px in range(-55, 60, 14):
    bx = px + random.uniform(-4, 4); by = edge2(bx) + random.uniform(14, 26)
    base = TIER_Z[2]
    H = random.uniform(14, 30)
    for s in range(random.randint(2, 4)):
        f = 1 - s * 0.2
        rock(f'pk{px}_{s}', (bx + random.uniform(-3, 3), by + random.uniform(-3, 3), base - 1 + H * s * 0.18),
             (random.uniform(12, 18) * f, random.uniform(11, 16) * f, H * random.uniform(0.6, 0.8)),
             random.uniform(0, 6.28), pts=random.randint(14, 22), taper=0.75)
    peaks.append((bx, by))

# ---------- nước ----------
bm = bmesh.new()
for v in [(-70, -40, -0.35), (70, -40, -0.35), (70, -20, -0.35), (-70, -20, -0.35)]:
    bm.verts.new(v)
bm.faces.new(bm.verts)
obj_from_bm('Water', bm, M_WATER, smooth=True)

# ---------- cây thông và bụi (bản mẫu + nhân bản liên kết) ----------
def pine_proto(name, mat):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=6, radius1=0.25, radius2=0.2, depth=1.2,
                          matrix=__import__('mathutils').Matrix.Translation((0, 0, 0.6)))
    trunk = set(bm.faces)
    for i, (r, z, h) in enumerate([(1.6, 1.2, 2.2), (1.25, 2.4, 2.0), (0.85, 3.5, 1.8)]):
        bmesh.ops.create_cone(bm, cap_ends=True, segments=7, radius1=r, radius2=0.0, depth=h,
                              matrix=__import__('mathutils').Matrix.Translation((0, 0, z + h / 2)))
    for f in bm.faces: f.material_index = 0 if f in trunk else 1
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    me.materials.append(M_TRUNK); me.materials.append(mat)
    for p in me.polygons: p.use_smooth = False
    return me

def bush_proto(name, mat, r=0.9):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r)
    for v in bm.verts: v.co.z = max(v.co.z, -0.2) * 0.8; v.co += v.co.normalized() * random.uniform(-0.12, 0.12)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(mat)
    return me

pines = [pine_proto('PineA', M_PINE), pine_proto('PineB', M_PINE2)]
bush = bush_proto('Bush', M_BUSH); flower = bush_proto('Flower', M_FLOWER, 0.35)

placed = []
def free_spot(x, y, r):
    return all((x - a) ** 2 + (y - b) ** 2 > r * r for a, b in placed)

def scatter(count, tier, margin):
    tries = 0; n = 0
    while n < count and tries < count * 30:
        tries += 1
        x = random.uniform(-60, 60); y = random.uniform(-58, 50)
        if tier_at(x, y) != tier: continue
        e = [edge1, edge2]
        if tier < 2 and e[tier](x) - y < margin: continue      # xa mép vách phía trước
        if tier > 0 and y - e[tier - 1](x) < 2.5: continue       # xa chân vách phía sau
        if tier == 0 and abs(y - river(x)) < 7: continue
        # cây mọc theo cụm: mật độ theo nhiễu
        if noise.noise(Vector((x * 0.06, y * 0.06, 2))) < -0.05: continue
        if not free_spot(x, y, 1.6): continue
        placed.append((x, y)); n += 1
        z = ground_h(x, y) - 0.2
        r = random.random()
        if r < 0.7:
            o = bpy.data.objects.new('pine', random.choice(pines)); s = random.uniform(0.7, 1.4)
            o.scale = (s, s, s * random.uniform(0.9, 1.3))
        elif r < 0.9:
            o = bpy.data.objects.new('bush', bush); s = random.uniform(0.7, 1.3); o.scale = (s, s, s)
        else:
            o = bpy.data.objects.new('flower', flower)
        o.location = (x, y, z); o.rotation_euler.z = random.uniform(0, 6.28); col.objects.link(o)

scatter(260, 0, 2.0); scatter(220, 1, 3.0); scatter(120, 2, 3.0)

# ---------- ánh sáng, bầu trời, sương ----------
sun_d = bpy.data.lights.new('Sun', 'SUN'); sun_d.energy = 4.5; sun_d.angle = math.radians(2)
sun_d.color = (1.0, 0.94, 0.82)
sun = bpy.data.objects.new('Sun', sun_d); sun.rotation_euler = (math.radians(50), 0, math.radians(-140)); col.objects.link(sun)

world = bpy.data.worlds.new('World'); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes['Background']
bg.inputs['Color'].default_value = hexc('#BFD8EC'); bg.inputs['Strength'].default_value = 0.9

# Sương xa: volume nhẹ trong world.
vol = world.node_tree.nodes.new('ShaderNodeVolumePrincipled')
vol.inputs['Density'].default_value = 0.0035
vol.inputs['Color'].default_value = hexc('#EADFCF')
world.node_tree.links.new(vol.outputs[0], world.node_tree.nodes['World Output'].inputs['Volume'])

# ---------- camera ----------
cam_d = bpy.data.cameras.new('Cam'); cam_d.lens = 36
cam = bpy.data.objects.new('Cam', cam_d); col.objects.link(cam); scene.camera = cam
cam.location = (-25, -110, 62)
direction = Vector((2, 10, 14)) - cam.location
cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()

# ---------- render ----------
# Cycles: ổn định khi chạy nền (EEVEE chạy --background ra ảnh đen trên máy này).
scene.render.engine = 'CYCLES'
scene.cycles.samples = int(os.environ.get('SAMPLES', '48'))
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 4
world.node_tree.links.remove(world.node_tree.nodes['World Output'].inputs['Volume'].links[0])
scene.render.resolution_x, scene.render.resolution_y = 1280, 800
scene.render.resolution_percentage = int(os.environ.get('PCT', '100'))
scene.view_settings.view_transform = 'AgX'
scene.render.filepath = os.path.join(OUT, 'cliffs.png')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'cliffs.blend'))
bpy.ops.render.render(write_still=True)
print('DONE', scene.render.filepath)
