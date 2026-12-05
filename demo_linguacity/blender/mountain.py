# Núi liền khối theo quy trình hoạ sĩ: KHỐI CHÓP → NẶN → CẮT GỌT → gãy mặt (low-poly).
#   blender --background --python mountain.py -- <out_dir>
# Checkpoint 1: chỉ có địa hình (chưa cây), để duyệt hình khối.
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, noise

OUT = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else os.path.dirname(__file__)
os.makedirs(OUT, exist_ok=True)
random.seed(3)
LIVE = globals().get('LIVE', False)   # True khi chạy qua Blender MCP trong Blender đang mở
if LIVE:
    old = bpy.data.scenes.get('Mountain')
    if old:
        for o in list(old.collection.objects): bpy.data.objects.remove(o)
        bpy.data.scenes.remove(old)
    scene = bpy.data.scenes.new('Mountain')
    bpy.context.window_manager.windows[0].scene = scene
else:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
col = scene.collection
MAT0 = set(bpy.data.materials.keys())

def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1.0,)

def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a))); return t * t * (3 - 2 * t)

def smax(a, b, k):  # max mềm: chỗ hai khối gặp nhau thành yên ngựa bo tròn
    h = max(0.0, min(1.0, 0.5 + 0.5 * (a - b) / k)); return b + (a - b) * h + k * h * (1 - h)

def n2(x, y, s=0.0): return noise.noise(Vector((x, y, s)))
def ridged(x, y, s=0.0): return 1 - abs(noise.noise(Vector((x, y, s))))

# ================= 1. KHỐI CHÓP =================
# (x, y, cao, bán kính đáy, góc xoay): các chóp 4–5 mặt to nhỏ khác nhau, đáy chồng nhau thành dãy.
PEAKS = [(-40, 58, 52, 40, 0.3), (-5, 66, 66, 46, 0.9), (30, 56, 48, 38, 0.1), (62, 66, 54, 40, 0.6),
         # đỉnh phụ: bè, chồng sát vào chân đỉnh chính
         (-22, 40, 34, 28, 0.7), (12, 40, 30, 26, 0.2), (45, 42, 30, 25, 1.0), (-62, 38, 28, 25, 1.2)]

def pyramid(x, y, p):
    cx, cy, h, r, a = p
    u = (x - cx) * math.cos(a) + (y - cy) * math.sin(a)
    v = -(x - cx) * math.sin(a) + (y - cy) * math.cos(a)
    # khoảng cách lai giữa hình vuông (chóp 4 mặt) và hình tròn → chóp có cạnh sống rõ nhưng không cứng
    d = (0.85 * max(abs(u), abs(v)) + 0.15 * math.hypot(u, v)) / r   # gần vuông → 4 sống sắc
    if d >= 1.4: return -50.0
    # mặt cắt: đỉnh nhọn, thân dốc, chân loe (lõm)
    f = max(0.0, 1 - d)
    return h * f - 6 * max(0.0, d - 1)                     # mặt phẳng thẳng → sống núi sắc

# ================= 2. NẶN =================
TIER = [0.0, 14.0, 30.0]
def tier_field(x, y):
    """Thềm đất dâng dần về phía sau; đường mép uốn lượn (không thẳng)."""
    wx = x + 22 * n2(x * 0.012, y * 0.012, 11.0)
    wy = y + 22 * n2(x * 0.012, y * 0.012, 23.0)
    return y + 16 * n2(wx * 0.018, wy * 0.018, 0.5) + 5 * n2(wx * 0.05, wy * 0.05, 1.7)

def sculpt(x, y, base):
    # trụ đỡ / sống phụ: gân chạy theo hướng xuống dốc, quanh đỉnh gần nhất → gân chụm về đỉnh
    best = None
    for p in PEAKS:
        d = math.hypot(x - p[0], y - p[1])
        if best is None or d / p[3] < best[0]: best = (d / p[3], p)
    dn, p = best
    ang = math.atan2(y - p[1], x - p[0])
    ribs = ridged(ang * 1.3 + 0.3 * n2(x * 0.05, y * 0.05), dn * 1.5, p[0] * 0.1) ** 3
    mask = smoothstep(0.15, 0.4, dn) * (1 - smoothstep(0.9, 1.25, dn))
    base += ribs * mask * p[2] * 0.05
    # hõm khe giữa các gân (lõm nhẹ)
    base -= (1 - ribs) * mask * p[2] * 0.015
    return base

def hash1(i, s):
    v = math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - math.floor(v)

def columns(x, seed):
    """Cột đá dọc trên mặt vách: mỗi ô (rộng 3–7 m) nhô ra một lượng ngẫu nhiên, mặt trước vát cạnh
    → lăng trụ có mặt phẳng sắc; giữa các cột là khe sâu."""
    xw = x + 2.0 * n2(x * 0.04, seed * 3.1)
    w = 5.0; i = math.floor(xw / w)
    w_i = w * (0.6 + 0.8 * hash1(i, seed + 0.5))          # bề rộng thật của cột
    c = (i + 0.5) * w; local = abs(xw - c) / (w_i / 2)
    prot = 0.8 + 3.6 * hash1(i, seed) ** 1.5               # độ nhô
    off = prot * (1 - 0.55 * max(0.0, local - 0.35) / 0.65)  # mặt trước phẳng + hai má vát
    if local > 0.95: off -= 1.4                            # khe giữa hai cột
    return off + 0.8 * n2(x * 0.3, seed * 7.7)

def edge_points(e_fn, x):
    """Các điểm (y, hướng mặt vách) nơi tier_field cắt mức e(x) — có thể nhiều điểm (mũi đất, khe)."""
    out = []; e = e_fn(x); prev = tier_field(x, -70) - e
    for j in range(1, 281):
        y = -70 + j * 0.5; cur = tier_field(x, y) - e
        if prev < 0 <= cur:
            gx = tier_field(x + 0.5, y) - tier_field(x - 0.5, y); gy = tier_field(x, y + 0.5) - tier_field(x, y - 0.5)
            out.append((y, math.atan2(-gy, -gx)))                 # mặt vách nhìn về phía thấp
        prev = cur
    return out

def terrain(x, y):
    # thềm 3 tầng có vách sắc; mép có gân dọc (trụ đỡ của vách)
    t = tier_field(x, y)
    e1, e2 = -18 - columns(x, 1.0), 4 - columns(x, 2.0) * 1.2
    z = TIER[0] + (TIER[1] - TIER[0]) * smoothstep(e1 - 0.6, e1 + 0.6, t) \
              + (TIER[2] - TIER[1]) * smoothstep(e2 - 0.7, e2 + 0.7, t)
    # mặt thềm hơi gợn, sau cùng dâng lên khối núi
    z += 0.5 * n2(x * 0.06, y * 0.06, 4) * (1 if t > e1 + 2 else 0.3)
    # sông trong thung lũng
    river = -34 + 6 * math.sin(x * 0.06)
    if abs(y - river) < 7 and t < e1 - 2: z -= 1.6 * (1 - (abs(y - river) / 7) ** 2)
    # vách cao liền bên phải, đổ thẳng xuống thung lũng
    er = 60 + 5 * n2(y * 0.025, 31.0) - columns(y, 3.0) * 0.8
    z += (max(z, TIER[2] + 4) - z) * smoothstep(er - 0.7, er + 0.7, x)
    # khối chóp, nối mềm với thềm
    m = -50.0
    for p in PEAKS: m = smax(m, pyramid(x, y, p), 4.0)
    m = sculpt(x, y, m + TIER[2] - 2)        # gân xói mòn dọc sườn
    z = smax(z, m, 3.0)
    # ================= 3. CẮT GỌT =================
    # bậc ngang trên thân núi: gọt thành băng đá (terrace) chỉ ở độ cao giữa
    if False:
        step = 7.0 + 2 * n2(x * 0.03, y * 0.03, 6)
        q = z / step; f = q - math.floor(q)
        z -= 1.6 * smoothstep(0.75, 0.95, f) * smoothstep(TIER[2] + 4, TIER[2] + 12, z) * (1 - smoothstep(55, 70, z))
    # khe nứt dọc: rạch chữ V ở vài chỗ trên vách thềm
    for cx in ():
        dx = abs(x - cx - 3 * n2(y * 0.05, cx))
        if dx < 2.5 and 5 < z < TIER[2] + 30: z -= 2.0 * (1 - dx / 2.5)
    s_, u_ = ramp_local(x, y)
    if RAMP_S0 - 1 < s_ < RAMP_S1 + 2 and abs(u_) < RAMP_W + 2.0:
        k_ = smoothstep(RAMP_W + 2.0, RAMP_W, abs(u_)) * (1 - smoothstep(RAMP_S1, RAMP_S1 + 2, s_))
        z += (min(z, ramp_z(s_)) - z) * k_                     # chỉ đào, không đắp
    return z

# ---- vị trí bậc thang: đào lối dốc thoải xuyên vách tầng dưới ----
def e_fn1(x): return -18 - columns(x, 1.0)
def e_fn2(x): return 4 - columns(x, 2.0) * 1.2
def first_edge(e_fn, xs):
    for x in xs:
        pts = edge_points(e_fn, x)
        if len(pts) == 1: return x, pts[0]
    for x in xs:
        pts = edge_points(e_fn, x)
        if pts: return x, pts[0]
    raise RuntimeError('không tìm thấy mép thềm')
sx, (sye, sfa) = first_edge(e_fn1, [-28, -24, -32, -20, -36, -16, -40])
S_N = Vector((math.cos(sfa), math.sin(sfa), 0.0)); S_T = Vector((-S_N.y, S_N.x, 0.0)); S_E = Vector((sx, sye, 0.0))
RAMP_S0, RAMP_S1, RAMP_W = -2.0, 22.0, 2.6
def ramp_curve(s): return 3.0 * math.sin(s * 0.12)
def ramp_local(x, y):
    d = Vector((x - S_E.x, y - S_E.y, 0.0)); s = -d.dot(S_N)
    return s, d.dot(S_T) - ramp_curve(s)
def ramp_z(s): return TIER[0] + (TIER[1] - TIER[0]) * max(0.0, min(1.0, (s - RAMP_S0) / (RAMP_S1 - RAMP_S0)))

# ================= dựng lưới =================
SIZE, STEP = 170.0, 0.5
n = int(SIZE / STEP) + 1; half = SIZE / 2
bm = bmesh.new(); vs = []
for j in range(n):
    for i in range(n):
        x = -half + i * STEP; y = -half * 0.8 + j * STEP
        vs.append(bm.verts.new((x, y, terrain(x, y))))
for j in range(n - 1):
    for i in range(n - 1):
        a = j * n + i; bm.faces.new((vs[a], vs[a + 1], vs[a + n + 1], vs[a + n]))
# váy kín 4 cạnh xuống z = -8 và đáy → khối đặc, rìa cảnh là vách liền (không rỗng)
ring = [j * 0 + i for i in range(n)] + [j * n + n - 1 for j in range(1, n)] + \
       [(n - 1) * n + i for i in range(n - 2, -1, -1)] + [j * n for j in range(n - 2, 0, -1)]
low = [bm.verts.new((vs[k].co.x, vs[k].co.y, -8.0)) for k in ring]
for q in range(len(ring)):
    a, b = ring[q], ring[(q + 1) % len(ring)]
    bm.faces.new((vs[b], vs[a], low[q], low[(q + 1) % len(ring)]))
bm.faces.new(list(reversed(low)))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
me = bpy.data.meshes.new('Massif'); bm.to_mesh(me); bm.free()
mass = bpy.data.objects.new('Massif', me); col.objects.link(mass)

# ---- remesh voxel để vách đứng có đủ đỉnh, rồi đẩy ngang theo Voronoi kéo dài đứng ----
rem = mass.modifiers.new('Rem', 'REMESH'); rem.mode = 'VOXEL'; rem.voxel_size = float(os.environ.get('VOXEL', '0.6'))
dg = scene.view_layers[0].depsgraph; dg.update()
me = bpy.data.meshes.new_from_object(mass.evaluated_get(dg)); mass.modifiers.clear(); mass.data = me
bm = bmesh.new(); bm.from_mesh(me); bm.normal_update()
moves = []
for v in bm.verts:
    nz = v.normal.z
    if nz > 0.75 or v.co.z < 0.3: continue
    mask = smoothstep(0.5, 0.2, nz) if nz > 0 else 1.0       # chỉ mặt thật sự đứng → không tạo phiến chân
    # vị trí trong dải vách: to ở chân, thon lên trên; mép trên giảm về 0 (đỉnh gọn, hơi bo)
    zc = v.co.z
    if zc < TIER[2]:
        lo_, hi_ = (TIER[0], TIER[1]) if zc < TIER[1] else (TIER[1], TIER[2])
        zrel = max(0.0, min(1.0, (zc - lo_) / (hi_ - lo_)))
        mask *= (1 - 0.65 * zrel) * smoothstep(0.0, 1.6, hi_ - zc)
    else:
        mask *= 0.6                                            # sườn núi: gân xói mòn vừa phải
    s_, u_ = ramp_local(v.co.x, v.co.y)
    if -4 < s_ < RAMP_S1 + 3 and abs(u_) < RAMP_W + 4: continue   # chừa lối dốc bậc thang
    hz = Vector((v.normal.x, v.normal.y, 0.0))
    if hz.length < 1e-4: continue
    hz.normalize()
    q = Vector((v.co.x * 0.06, v.co.y * 0.06, v.co.z * 0.06 / 3.0))   # ô lớn (~15 m), cao gấp 3 → mảng dọc to
    dist, pts = noise.voronoi(q, distance_metric='DISTANCE')
    cell = pts[0]; rnd_c = hash1(cell.x * 3.7 + cell.y * 11.3 + cell.z * 5.1, 4.0)
    rib = 0.5 + 4.0 * rnd_c                                            # mỗi ô nhô một mức → gân đá
    crack = 1.0 * (1 - smoothstep(0.0, 0.05, dist[1] - dist[0]))       # khe nứt ở ranh giới ô
    moves.append((v, hz * (rib - crack) * mask))
for v, dv in moves: v.co += dv
bm.to_mesh(me); bm.free()

# ================= 4. GÃY MẶT =================
# Decimate (collapse) → mặt phẳng lớn, cạnh sắc; vùng thềm phẳng tự gộp thành mảng cỏ lớn.
sm_ = mass.modifiers.new('Smooth', 'SMOOTH'); sm_.factor = 0.3; sm_.iterations = 2
dec = mass.modifiers.new('Facet', 'DECIMATE'); dec.ratio = min(1.0, float(os.environ.get('FACES', '45000')) / len(me.polygons))
for p in me.polygons: p.use_smooth = False

# ================= vật liệu: đá be ấm, mặt hướng lên → cỏ =================
m = bpy.data.materials.new('Massif'); m.use_nodes = True
N, L = m.node_tree.nodes, m.node_tree.links
bsdf = N['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 0.9
geo = N.new('ShaderNodeNewGeometry'); sep = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sep.inputs[0])
pos = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'], pos.inputs[0])
# đá: chân tối hơn, lên cao sáng ấm
hr = N.new('ShaderNodeMapRange'); hr.inputs[1].default_value = 0; hr.inputs[2].default_value = 70
L.new(pos.outputs['Z'], hr.inputs[0])
rock = N.new('ShaderNodeValToRGB')
rock.color_ramp.elements[0].color = hexc('#9C8A74'); rock.color_ramp.elements[1].color = hexc('#D8C6A8')
L.new(hr.outputs[0], rock.inputs[0])
ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = 3
mul = N.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 0.9
L.new(rock.outputs[0], mul.inputs[6]); L.new(ao.outputs['Color'], mul.inputs[7])
# cỏ
gnz = N.new('ShaderNodeTexNoise'); gnz.inputs['Scale'].default_value = 0.05
gr = N.new('ShaderNodeValToRGB')
gr.color_ramp.elements[0].color = hexc('#7DAA3C'); gr.color_ramp.elements[1].color = hexc('#B9CF5C')
L.new(gnz.outputs['Fac'], gr.inputs[0])
up = N.new('ShaderNodeMapRange'); up.inputs[1].default_value = 0.88; up.inputs[2].default_value = 0.93
L.new(sep.outputs['Z'], up.inputs[0])
mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'
hl = N.new('ShaderNodeMapRange'); hl.inputs[1].default_value = TIER[2] + 3; hl.inputs[2].default_value = TIER[2] + 7
hl.inputs[3].default_value = 1.0; hl.inputs[4].default_value = 0.0; L.new(pos.outputs['Z'], hl.inputs[0])
gm = N.new('ShaderNodeMath'); gm.operation = 'MULTIPLY'; L.new(up.outputs[0], gm.inputs[0]); L.new(hl.outputs[0], gm.inputs[1])
L.new(gm.outputs[0], mix.inputs[0]); L.new(mul.outputs[2], mix.inputs[6]); L.new(gr.outputs[0], mix.inputs[7])
L.new(mix.outputs[2], bsdf.inputs['Base Color'])
me.materials.append(m)



# ================= 6. BẬC THANG ĐÁ + ĐƯỜNG ĐẤT =================
def mat_simple(name, hx, rough=0.85):
    mt = bpy.data.materials.new(name); mt.use_nodes = True
    b = mt.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(hx); b.inputs['Roughness'].default_value = rough
    return mt

def near(x, y, pts, r):
    r2 = r * r
    return any((x - p[0]) ** 2 + (y - p[1]) ** 2 < r2 for p in pts)

def dist_poly(x, y, poly):
    best = 1e9
    for a, b in zip(poly, poly[1:]):
        ax, ay, bx, by = a[0], a[1], b[0], b[1]
        dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy or 1e-9
        t = max(0.0, min(1.0, ((x - ax) * dx + (y - ay) * dy) / L2))
        best = min(best, math.hypot(x - ax - t * dx, y - ay - t * dy))
    return best

def box(name, center, size, yaw, mat, bevel=0.07):
    bmb = bmesh.new(); bmesh.ops.create_cube(bmb, size=1.0)
    for v in bmb.verts: v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    try: bmesh.ops.bevel(bmb, geom=list(bmb.edges), offset=bevel, segments=1, affect='EDGES')
    except Exception: pass
    mb = bpy.data.meshes.new(name); bmb.to_mesh(mb); bmb.free(); mb.materials.append(mat)
    for pg in mb.polygons: pg.use_smooth = False
    o = bpy.data.objects.new(name, mb); o.location = center; o.rotation_euler.z = yaw
    col.objects.link(o); return o

M_STONE = mat_simple('Stone', '#A99B86')
nrm, tan = S_N, S_T; STEPS = 30; srnd = random.Random(21); stair_pts = []; cs = []
run_ = (RAMP_S1 - RAMP_S0) / STEPS
for i in range(STEPS):
    s0 = RAMP_S0 + run_ * (i + 0.5); s1 = s0 + 0.5
    c = S_E - S_N * s0 + S_T * ramp_curve(s0); c1 = S_E - S_N * s1 + S_T * ramp_curve(s1)
    d = (c1 - c).normalized(); top = ramp_z(RAMP_S0 + run_ * (i + 1)) + 0.05
    # bậc thấp, rộng, nằm sát mặt dốc
    box(f'step{i}', (c.x, c.y, top - 0.3), (run_ * 1.08, RAMP_W * 1.75, 0.6),
        math.atan2(d.y, d.x) + srnd.uniform(-0.04, 0.04), M_STONE, bevel=0.1)
    stair_pts.append((c.x, c.y)); cs.append(c)
# đường đất: từ chân thang chạy dọc đáy thung lũng
p0 = cs[0] + nrm * 1.5
path = [(p0.x, p0.y)]
for k in range(1, 10):
    q = p0 - tan * (k * 6.0) + nrm * (2.5 + 2.5 * math.sin(k * 0.8))
    path.append((q.x, q.y))
print('stairs at', round(sx, 1), round(sye, 1))

# thuộc tính 'dirt' trên lưới núi → shader trộn màu đất
dirt = me.attributes.new('dirt', 'FLOAT', 'POINT')
xs_ = [p[0] for p in path]; ys_ = [p[1] for p in path]
bx0, bx1, by0, by1 = min(xs_) - 3, max(xs_) + 3, min(ys_) - 3, max(ys_) + 3
vals = [0.0] * len(me.vertices)
for v in me.vertices:
    x, y, z = v.co
    if bx0 < x < bx1 and by0 < y < by1 and z < TIER[0] + 1.5:
        vals[v.index] = 1 - smoothstep(1.0, 2.1, dist_poly(x, y, path))
dirt.data.foreach_set('value', vals)
an = N.new('ShaderNodeAttribute'); an.attribute_name = 'dirt'
dm = N.new('ShaderNodeMix'); dm.data_type = 'RGBA'; dm.inputs[7].default_value = hexc('#B89F7D')
L.new(an.outputs['Fac'], dm.inputs[0]); L.new(mix.outputs[2], dm.inputs[6]); L.new(dm.outputs[2], bsdf.inputs['Base Color'])

# ================= 5. TRỤ ĐÁ PHỤ gắn vào chân vách / sườn núi =================
def pillar(name, loc, r, h, sides, face_ang, rnd, lean_len=None, taper=None):
    """Lăng trụ 5–7 cạnh, thon dần, chóp vát lệch; lưng cắm vào vách."""
    if near(loc[0], loc[1], stair_pts, 6.0): return None
    bm = bmesh.new(); taper = rnd.uniform(0.35, 0.55) if taper is None else taper
    back = Vector((-math.cos(face_ang), -math.sin(face_ang), 0.0))   # hướng vào vách
    lean = back * (r * rnd.uniform(0.3, 0.6) if lean_len is None else lean_len)                          # đỉnh nghiêng tựa vào vách
    for k in range(sides):
        a = 2 * math.pi * k / sides + rnd.uniform(-0.35, 0.35)
        rr = r * rnd.uniform(0.75, 1.25)
        bm.verts.new((math.cos(a) * rr, math.sin(a) * rr, -2.0))
        mid = rnd.uniform(0.45, 0.6)                                 # vòng giữa lệch → mặt chéo
        bm.verts.new((math.cos(a) * rr * (1 - (1 - taper) * mid) + lean.x * mid,
                      math.sin(a) * rr * (1 - (1 - taper) * mid) + lean.y * mid,
                      h * mid + rnd.uniform(-0.12, 0.12) * h))
        cut = math.cos(a - face_ang) * r * rnd.uniform(0.3, 0.8)    # chóp vát chéo ra phía trước
        bm.verts.new((math.cos(a) * rr * taper + lean.x, math.sin(a) * rr * taper + lean.y,
                      h - cut))
    bmesh.ops.convex_hull(bm, input=bm.verts)
    mp = bpy.data.meshes.new(name); bm.to_mesh(mp); bm.free()
    for pg in mp.polygons: pg.use_smooth = False
    mp.materials.append(m)
    o = bpy.data.objects.new(name, mp); o.location = loc; o.rotation_euler.z = rnd.uniform(-0.15, 0.15)
    col.objects.link(o); return o

rnd = random.Random(11); k = 0
# chân vách mỗi tầng: cụm trụ cao 40–80% vách, lưng lùi vào trong vách
for e_fn, z_lo, z_hi, seed in ((lambda x: -18 - columns(x, 1.0), TIER[0], TIER[1], 1),
                               (lambda x: 4 - columns(x, 2.0) * 1.2, TIER[1], TIER[2], 2)):
    x = -80.0
    while x < 80:
        x += rnd.uniform(7, 15)
        if rnd.random() < 0.4: continue
        for ye, fa in edge_points(e_fn, x):
            for c in range(rnd.randint(1, 2)):          # cụm chồng, bậc thấp dần
                r = rnd.uniform(3.5, 6.0); h = (z_hi - z_lo) * rnd.uniform(0.55, 0.95) * (1 - 0.25 * c)
                off = c * rnd.uniform(2.0, 3.5)
                px = x + math.cos(fa + math.pi / 2) * off - math.cos(fa) * r * 0.1
                py = ye + math.sin(fa + math.pi / 2) * off - math.sin(fa) * r * 0.1
                pillar(f'pl{k}', (px, py, z_lo - 0.3), r, h, 5, fa, rnd, taper=rnd.uniform(0.25, 0.45)); k += 1
# sườn núi: trụ lớn tựa vào mặt trước các đỉnh
for p in ():   # tắt: nêm phẳng trên sườn trông như giấy gấp
    for c in range(rnd.randint(2, 4)):
        a = -math.pi / 2 + rnd.uniform(-1.1, 1.1)
        d = p[3] * rnd.uniform(0.55, 0.85)
        px, py = p[0] + math.cos(a) * d, p[1] + math.sin(a) * d
        z0 = terrain(px, py) - 3.0                                   # chân cắm vào sườn
        L_in = p[3] * rnd.uniform(0.18, 0.3)                         # đỉnh lùi vào phía đỉnh núi
        tx, ty = px - math.cos(a) * L_in, py - math.sin(a) * L_in
        h = terrain(tx, ty) + rnd.uniform(0.5, 2.5) - z0             # đỉnh nêm chỉ nhô khỏi sườn một chút
        r = rnd.uniform(6, 10)
        pillar(f'pk{k}', (px, py, z0), r, h, rnd.choice((3, 4)), a, rnd,
               lean_len=L_in, taper=rnd.uniform(0.15, 0.3)); k += 1
print('pillars', k)


# ================= 7. SÔNG, THÁC, BỌT =================
from mathutils import Matrix
def river_y(x): return -34 + 6 * math.sin(x * 0.06)

def ribbon(name, pts, width, mat, z_off=0.0):
    """Dải nước theo polyline 3D (đoạn dốc → màn thác). UV: u ngang, v dọc theo dòng."""
    bmr = bmesh.new(); uv = bmr.loops.layers.uv.new('UV'); rows = []; acc = 0.0
    for i, p in enumerate(pts):
        a = pts[max(i - 1, 0)]; b = pts[min(i + 1, len(pts) - 1)]
        d = Vector((b[0] - a[0], b[1] - a[1], 0.0)); d = d.normalized() if d.length > 1e-6 else Vector((1, 0, 0))
        s = Vector((-d.y, d.x, 0.0)) * (width / 2)
        if i: acc += (Vector(p) - Vector(pts[i - 1])).length
        rows.append((bmr.verts.new(Vector(p) + s + Vector((0, 0, z_off))), bmr.verts.new(Vector(p) - s + Vector((0, 0, z_off))), acc))
    for (a1, a2, va), (b1, b2, vb) in zip(rows, rows[1:]):
        f = bmr.faces.new((a1, a2, b2, b1))
        for lp, (u, vv) in zip(f.loops, ((0, va), (1, va), (1, vb), (0, vb))): lp[uv].uv = (u, vv / 4.0)
    mr_ = bpy.data.meshes.new(name); bmr.to_mesh(mr_); bmr.free(); mr_.materials.append(mat)
    o = bpy.data.objects.new(name, mr_); col.objects.link(o); return o

def mat_water_flow(name):
    mt = bpy.data.materials.new(name); mt.use_nodes = True
    Nn, Ll = mt.node_tree.nodes, mt.node_tree.links; b = Nn['Principled BSDF']
    b.inputs['Roughness'].default_value = 0.15
    tc_ = Nn.new('ShaderNodeTexCoord'); wv = Nn.new('ShaderNodeTexWave')
    wv.wave_type = 'BANDS'; wv.bands_direction = 'X'; wv.inputs['Scale'].default_value = 6
    wv.inputs['Distortion'].default_value = 6
    Ll.new(tc_.outputs['UV'], wv.inputs['Vector'])
    gm_ = Nn.new('ShaderNodeNewGeometry'); sz = Nn.new('ShaderNodeSeparateXYZ'); Ll.new(gm_.outputs['Normal'], sz.inputs[0])
    steep = Nn.new('ShaderNodeMapRange'); steep.inputs[1].default_value = 0.9; steep.inputs[2].default_value = 0.4
    Ll.new(sz.outputs['Z'], steep.inputs[0])
    st = Nn.new('ShaderNodeMapRange'); st.inputs[1].default_value = 0.55; st.inputs[2].default_value = 0.85
    Ll.new(wv.outputs['Fac'], st.inputs[0])
    mx_ = Nn.new('ShaderNodeMath'); mx_.operation = 'MAXIMUM'; Ll.new(steep.outputs[0], mx_.inputs[0])
    m2 = Nn.new('ShaderNodeMath'); m2.operation = 'MULTIPLY'; m2.inputs[1].default_value = 0.6
    Ll.new(st.outputs[0], m2.inputs[0]); Ll.new(m2.outputs[0], mx_.inputs[1])
    cm = Nn.new('ShaderNodeMix'); cm.data_type = 'RGBA'
    cm.inputs[6].default_value = hexc('#1F8A8C'); cm.inputs[7].default_value = hexc('#F2FBFA')
    Ll.new(mx_.outputs[0], cm.inputs[0]); Ll.new(cm.outputs[2], b.inputs['Base Color'])
    return mt

def mat_foam(name, alpha_cut=0.45):
    mt = bpy.data.materials.new(name); mt.use_nodes = True
    Nn, Ll = mt.node_tree.nodes, mt.node_tree.links; b = Nn['Principled BSDF']; out = Nn['Material Output']
    b.inputs['Base Color'].default_value = hexc('#F4FBFA'); b.inputs['Roughness'].default_value = 0.6
    nz_ = Nn.new('ShaderNodeTexNoise'); nz_.inputs['Scale'].default_value = 1.2
    cr = Nn.new('ShaderNodeMapRange'); cr.inputs[1].default_value = alpha_cut; cr.inputs[2].default_value = alpha_cut + 0.05
    Ll.new(nz_.outputs['Fac'], cr.inputs[0])
    tr = Nn.new('ShaderNodeBsdfTransparent'); ms = Nn.new('ShaderNodeMixShader')
    Ll.new(cr.outputs[0], ms.inputs[0]); Ll.new(tr.outputs[0], ms.inputs[1]); Ll.new(b.outputs[0], ms.inputs[2])
    Ll.new(ms.outputs[0], out.inputs['Surface'])
    return mt

M_RIVER = mat_simple('River', '#1F8A8C', 0.08)
M_FALL = mat_water_flow('Waterfall'); M_FOAM = mat_foam('Foam'); M_FOAMS = mat_simple('FoamSolid', '#F4FBFA', 0.6)

bmw = bmesh.new()
for v in [(-90, -70, -0.6), (90, -70, -0.6), (90, -20, -0.6), (-90, -20, -0.6)]: bmw.verts.new(v)
bmw.faces.new(bmw.verts); mw = bpy.data.meshes.new('Water'); bmw.to_mesh(mw); bmw.free()
mw.materials.append(M_RIVER); col.objects.link(bpy.data.objects.new('Water', mw))

# thác 2 bậc ở phía trái: suối trên cao nguyên trên → rơi xuống tầng giữa → rơi xuống thung lũng → vào sông
x2, (y2, f2) = first_edge(e_fn2, [-60, -64, -56, -68, -52, -48])
x1, (y1, f1) = first_edge(e_fn1, [x2, x2 - 4, x2 + 4, x2 - 8, x2 + 8])
n2v = Vector((math.cos(f2), math.sin(f2), 0)); n1v = Vector((math.cos(f1), math.sin(f1), 0))
e2p = Vector((x2, y2, 0)); e1p = Vector((x1, y1, 0))
WPTS = [tuple(e2p - n2v * 12 + Vector((0, 0, TIER[2] + 0.1))), tuple(e2p - n2v * 4 + Vector((0, 0, TIER[2] + 0.1))),
        tuple(e2p + n2v * 0.5 + Vector((0, 0, TIER[2] + 0.1))),
        tuple(e2p + n2v * 6.0 + Vector((0, 0, TIER[1] + 0.1))), tuple(e1p - n1v * 2 + Vector((0, 0, TIER[1] + 0.1))),
        tuple(e1p + n1v * 0.5 + Vector((0, 0, TIER[1] + 0.1))),
        tuple(e1p + n1v * 6.0 + Vector((0, 0, TIER[0] + 0.08))),
        (x1 + n1v.x * 6, river_y(x1) + 3, -0.4)]
ribbon('Waterfall', WPTS, 4.0, M_FALL)
water_pts = []
for a, b in zip(WPTS, WPTS[1:]):
    for t in range(6): water_pts.append((a[0] + (b[0] - a[0]) * t / 5, a[1] + (b[1] - a[1]) * t / 5))
# bọt ở chân thác
frnd = random.Random(8)
for base_pt, zf in ((WPTS[3], TIER[1]), (WPTS[6], TIER[0])):
    for k in range(9):
        bmf = bmesh.new(); bmesh.ops.create_icosphere(bmf, subdivisions=1, radius=frnd.uniform(0.6, 1.3))
        for v in bmf.verts: v.co.z *= 0.45
        mf = bpy.data.meshes.new('foam'); bmf.to_mesh(mf); bmf.free(); mf.materials.append(M_FOAMS)
        o = bpy.data.objects.new('foam', mf)
        o.location = (base_pt[0] + frnd.uniform(-2.2, 2.2), base_pt[1] + frnd.uniform(-1.8, 1.8), zf + 0.1)
        col.objects.link(o)
# vệt bọt dọc hai bờ sông
for side in ():   # tắt: dải bọt liền trông như vạch kẻ
    pts_ = [(x, river_y(x) + side * 5.4, -0.55) for x in range(-86, 87, 3)]
    ribbon(f'BankFoam{side}', pts_, 0.9, M_FOAM)

# ================= 8. CÂY THÔNG, BỤI, HOA, ĐÁ NHỎ (theo cụm) =================
from mathutils import Matrix
M_TRUNK = mat_simple('Trunk', '#5E4330')
M_PINES = [mat_simple('PineA', '#2D5A27'), mat_simple('PineB', '#1E3F1C'), mat_simple('PineC', '#264D24')]
M_BUSHES = [mat_simple('BushA', '#4F8F36'), mat_simple('BushB', '#6DA845'), mat_simple('BushC', '#3E7A2E')]
M_FLW = [mat_simple('FlowerW', '#F4EEF0', 0.7), mat_simple('FlowerY', '#F2D45C', 0.7), mat_simple('FlowerP', '#E79AB5', 0.7)]

def pine_mesh(name, tiers, mat, slim):
    bmp = bmesh.new()
    bmesh.ops.create_cone(bmp, cap_ends=True, segments=5, radius1=0.22, radius2=0.16, depth=1.4,
                          matrix=Matrix.Translation((0, 0, 0.7)))
    trunk = set(bmp.faces); z = 0.9; r = 1.75 * slim
    for t in range(tiers):
        h = 2.3 - t * 0.28
        bmesh.ops.create_cone(bmp, cap_ends=True, segments=7, radius1=r, radius2=0.0, depth=h,
                              matrix=Matrix.Translation((0, 0, z + h / 2)))
        z += h * 0.52; r *= 0.74
    for f in bmp.faces: f.material_index = 0 if f in trunk else 1
    mp_ = bpy.data.meshes.new(name); bmp.to_mesh(mp_); bmp.free()
    mp_.materials.append(M_TRUNK); mp_.materials.append(mat)
    for pg in mp_.polygons: pg.use_smooth = False
    return mp_

def blob_mesh(name, mat, r, squash, seed):
    rr_ = random.Random(seed); bmb = bmesh.new(); bmesh.ops.create_icosphere(bmb, subdivisions=2, radius=r)
    for v in bmb.verts:
        v.co += v.co.normalized() * rr_.uniform(-0.08, 0.08) * r; v.co.z = max(v.co.z, -0.15 * r) * squash
    mb = bpy.data.meshes.new(name); bmb.to_mesh(mb); bmb.free(); mb.materials.append(mat)
    for pg in mb.polygons: pg.use_smooth = True
    return mb

def flower_mesh(name, mat, seed):
    rr_ = random.Random(seed); bmb = bmesh.new()
    for k in range(6):
        bmesh.ops.create_icosphere(bmb, subdivisions=1, radius=rr_.uniform(0.12, 0.2),
                                   matrix=Matrix.Translation((rr_.uniform(-0.5, 0.5), rr_.uniform(-0.5, 0.5), 0.2)))
    mb = bpy.data.meshes.new(name); bmb.to_mesh(mb); bmb.free(); mb.materials.append(mat); return mb

def boulder_mesh(name, seed):
    rr_ = random.Random(seed); bmb = bmesh.new()
    for k in range(12):
        bmb.verts.new((rr_.uniform(-1, 1), rr_.uniform(-0.8, 0.8), rr_.uniform(-0.3, 0.9)))
    bmesh.ops.convex_hull(bmb, input=bmb.verts)
    mb = bpy.data.meshes.new(name); bmb.to_mesh(mb); bmb.free(); mb.materials.append(m)
    for pg in mb.polygons: pg.use_smooth = False
    return mb

PINES = [pine_mesh(f'Pine{i}', 3 + i % 2, M_PINES[i % 3], 0.85 + 0.12 * (i % 3)) for i in range(5)]
BUSHES = [blob_mesh(f'Bush{i}', M_BUSHES[i % 3], 1.0, 0.75, i) for i in range(4)]
FLOWERS = [flower_mesh(f'Flower{i}', M_FLW[i % 3], 40 + i) for i in range(6)]
BOULDERS = [boulder_mesh(f'Boulder{i}', 60 + i) for i in range(4)]

def place(mesh, x, y, z, s, sz=None):
    o = bpy.data.objects.new(mesh.name, mesh); o.location = (x, y, z)
    o.scale = (s, s, s if sz is None else sz); o.rotation_euler.z = vrnd.uniform(0, 6.283)
    col.objects.link(o)

vrnd = random.Random(5); STEPV = 1.6; nveg = 0
jy = -66.0
while jy < 60:
    jx = -82.0
    while jx < 82:
        x = jx + vrnd.uniform(-0.7, 0.7); y = jy + vrnd.uniform(-0.7, 0.7); jx += STEPV
        h = terrain(x, y)
        if h < 0.05 or h > TIER[2] + 2.5: continue
        if abs(terrain(x + 1.2, y) - h) > 0.6 or abs(terrain(x, y + 1.2) - h) > 0.6: continue
        if dist_poly(x, y, path) < 2.6 or near(x, y, stair_pts, 3.2) or near(x, y, water_pts, 3.5): continue
        up = dn = 0.0
        for k in range(8):
            a = k * math.pi / 4; hh = terrain(x + 6 * math.cos(a), y + 6 * math.sin(a))
            up = max(up, hh - h); dn = max(dn, h - hh)
        w = 0.05
        if up > 5: w = 0.9            # chân vách: che mối nối đá–cỏ
        elif dn > 5: w = 0.55         # mép ngoài thềm
        if near(x, y, stair_pts, 6.5): w = max(w, 0.7)
        cl = n2(x * 0.06, y * 0.06, 9.0) * 0.5 + 0.5
        if vrnd.random() > w * (0.3 + 1.3 * cl): continue
        r = vrnd.random(); nveg += 1
        if near(x, y, stair_pts, 6.5) and r < 0.6: r = 0.7 + 0.3 * vrnd.random()   # cạnh thang: bụi, đá
        if r < 0.62:
            s = 0.7 * vrnd.uniform(0.6, 1.3); place(vrnd.choice(PINES), x, y, h - 0.15, s, s * vrnd.uniform(0.85, 1.3))
            for _ in range(vrnd.randint(0, 3)):     # bụi, đá, hoa quanh gốc
                ax = x + vrnd.uniform(-1.6, 1.6); ay = y + vrnd.uniform(-1.6, 1.6); ah = terrain(ax, ay)
                if abs(ah - h) > 0.5 or near(ax, ay, stair_pts, 3.2): continue
                q_ = vrnd.random()
                if q_ < 0.5: place(vrnd.choice(BUSHES), ax, ay, ah - 0.1, vrnd.uniform(0.35, 0.75))
                elif q_ < 0.75: place(vrnd.choice(BOULDERS), ax, ay, ah - 0.2, vrnd.uniform(0.3, 0.7))
                else: place(vrnd.choice(FLOWERS), ax, ay, ah, vrnd.uniform(0.7, 1.1))
        elif r < 0.82:
            s = vrnd.uniform(0.5, 1.1); place(vrnd.choice(BUSHES), x, y, h - 0.1, s)
        elif r < 0.9:
            place(vrnd.choice(BOULDERS), x, y, h - 0.25, vrnd.uniform(0.5, 1.2))
        else:
            place(vrnd.choice(FLOWERS), x, y, h, vrnd.uniform(0.8, 1.3))
    jy += STEPV
print('vegetation', nveg)

# ================= 9. NÚI XA (2 lớp) =================
M_FAR = [mat_simple('Far1', '#9C9C98', 0.9), mat_simple('Far2', '#A9B2BA', 0.9)]
for li, (y0, hh, sc) in enumerate(((140, 55, 0.018), (215, 85, 0.011))):
    bmf = bmesh.new(); xs = list(range(-320, 321, 6)); nj = 10; vv = []
    for j in range(nj):
        for x in xs:
            env = math.sin(math.pi * j / (nj - 1))
            r_ = ridged(x * sc, j * 0.15, li * 7.3) ** 1.6
            vv.append(bmf.verts.new((x, y0 + j * 9, -5 + hh * env * (0.3 + 0.7 * r_))))
    W_ = len(xs)
    for j in range(nj - 1):
        for i in range(W_ - 1):
            a = j * W_ + i; bmf.faces.new((vv[a], vv[a + 1], vv[a + W_ + 1], vv[a + W_]))
    mf = bpy.data.meshes.new(f'Far{li}'); bmf.to_mesh(mf); bmf.free(); mf.materials.append(M_FAR[li])
    for pg in mf.polygons: pg.use_smooth = False
    col.objects.link(bpy.data.objects.new(f'Far{li}', mf))

# ================= ánh sáng, trời, camera =================
sd = bpy.data.lights.new('Sun', 'SUN'); sd.energy = 6.0; sd.angle = math.radians(2); sd.color = hexc('#FFE6B8')[:3]
sun = bpy.data.objects.new('Sun', sd); sun.rotation_euler = (math.radians(55), 0, math.radians(-70)); col.objects.link(sun)
world = bpy.data.worlds.new('World'); scene.world = world; world.use_nodes = True
wn = world.node_tree.nodes; bg = wn['Background']
grad = wn.new('ShaderNodeTexGradient'); tc = wn.new('ShaderNodeTexCoord')
sepw = wn.new('ShaderNodeSeparateXYZ'); world.node_tree.links.new(tc.outputs['Generated'], sepw.inputs[0])
sky = wn.new('ShaderNodeValToRGB')
sky.color_ramp.elements[0].color = hexc('#F2DDB8'); sky.color_ramp.elements[1].color = hexc('#6B8EAD')
world.node_tree.links.new(sepw.outputs['Z'], sky.inputs[0]); world.node_tree.links.new(sky.outputs[0], bg.inputs['Color'])
bg.inputs['Strength'].default_value = 0.7

cd = bpy.data.cameras.new('Cam'); cd.lens = 35; cd.clip_end = 1000
cam = bpy.data.objects.new('Cam', cd); col.objects.link(cam); scene.camera = cam
cam.location = (float(os.environ.get('CX', -30)), float(os.environ.get('CY', -125)), float(os.environ.get('CZ', 70)))
cam.rotation_euler = (Vector((0, 15, 14)) - cam.location).to_track_quat('-Z', 'Y').to_euler()


# ================= 10. SƯƠNG XA (theo khoảng cách camera) =================
def add_fog(mat, d0=110.0, d1=420.0, amt=0.7, colr='#D9DEE2'):
    nt = mat.node_tree; Nn, Ll = nt.nodes, nt.links
    out = Nn.get('Material Output')
    if not out or not out.inputs['Surface'].links: return
    src = out.inputs['Surface'].links[0].from_socket
    camd = Nn.new('ShaderNodeCameraData'); mr_ = Nn.new('ShaderNodeMapRange')
    mr_.inputs[1].default_value = d0; mr_.inputs[2].default_value = d1; mr_.inputs[4].default_value = amt
    Ll.new(camd.outputs['View Distance'], mr_.inputs[0])
    em = Nn.new('ShaderNodeEmission'); em.inputs['Color'].default_value = hexc(colr); em.inputs['Strength'].default_value = 1.0
    ms = Nn.new('ShaderNodeMixShader'); Ll.new(mr_.outputs[0], ms.inputs[0])
    Ll.new(src, ms.inputs[1]); Ll.new(em.outputs[0], ms.inputs[2]); Ll.new(ms.outputs[0], out.inputs['Surface'])
for mt in bpy.data.materials:
    if mt.name not in MAT0 and mt.use_nodes: add_fog(mt)
if LIVE:
    try: scene.eevee.use_raytracing = True
    except AttributeError: pass

scene.render.engine = 'BLENDER_EEVEE' if LIVE else 'CYCLES'
scene.cycles.samples = int(os.environ.get('SAMPLES', '32')); scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 1280, 800
scene.render.resolution_percentage = int(os.environ.get('PCT', '60'))
scene.view_settings.view_transform = 'AgX'
# sương xa nhẹ bằng mist → trộn qua compositor nếu có, nếu không bỏ qua
scene.render.filepath = os.path.join(OUT, 'mountain.png')
if not LIVE:
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'mountain.blend'))
    bpy.ops.render.render(write_still=True)
print('DONE', scene.render.filepath, 'faces', len(me.polygons))
