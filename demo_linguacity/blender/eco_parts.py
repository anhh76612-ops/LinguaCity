# Các khối mã chèn vào mountain.py (bậc thang, đường đất, nước, cây, núi xa, sương).
# Tách file để patch_eco.py ghép vào; không chạy độc lập.

STAIRS = r'''
# ================= 6. BẬC THANG ĐÁ + ĐƯỜNG ĐẤT =================
def mat_simple(name, hx, rough=0.85):
    mt = bpy.data.materials.new(name); mt.use_nodes = True
    b = mt.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(hx); b.inputs['Roughness'].default_value = rough
    return mt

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
sx, (sye, sfa) = first_edge(e_fn1, [-28, -24, -32, -20, -36, -16, -40])
nrm = Vector((math.cos(sfa), math.sin(sfa), 0.0)); tan = Vector((-nrm.y, nrm.x, 0.0))
sbase = Vector((sx, sye, 0.0)) + nrm * 6.5
STEPS = 28; rise = TIER[1] / STEPS; run = 0.62; srnd = random.Random(21)
stair_pts = []; prev = None
cs = [sbase + tan * (i * run) - nrm * (1.6 * (i / (STEPS - 1)) + 1.0 * math.sin(math.pi * i / (STEPS - 1)))
      for i in range(STEPS)]
for i, c in enumerate(cs):
    d = (cs[min(i + 1, STEPS - 1)] - cs[max(i - 1, 0)]).normalized()
    top = rise * (i + 1); bot = -0.8
    box(f'step{i}', (c.x, c.y, (top + bot) / 2), (run * 1.18, 2.6, top - bot),
        math.atan2(d.y, d.x) + srnd.uniform(-0.05, 0.05), M_STONE)
    stair_pts.append((c.x, c.y))
# chiếu nghỉ nối bậc trên cùng vào mặt cao nguyên (vắt qua gân đá)
last = cs[-1]; land_c = last - nrm * 3.6
box('landing', (land_c.x, land_c.y, TIER[1] - 0.45), (7.2, 2.9, 1.0), math.atan2(-nrm.y, -nrm.x), M_STONE)
stair_pts += [(land_c.x, land_c.y), ((last - nrm * 7).x, (last - nrm * 7).y)]

# đường đất: từ chân thang chạy dọc đáy thung lũng
p0 = cs[0] - tan * 1.5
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
'''

WATER = r'''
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
for side in (-1, 1):
    pts_ = [(x, river_y(x) + side * 5.4, -0.55) for x in range(-86, 87, 3)]
    ribbon(f'BankFoam{side}', pts_, 0.9, M_FOAM)
'''

VEG = r'''
# ================= 8. CÂY THÔNG, BỤI, HOA, ĐÁ NHỎ (theo cụm) =================
from mathutils import Matrix
M_TRUNK = mat_simple('Trunk', '#5E4330')
M_PINES = [mat_simple('PineA', '#2D5A27'), mat_simple('PineB', '#1E3F1C'), mat_simple('PineC', '#264D24')]
M_BUSHES = [mat_simple('BushA', '#4F8F36'), mat_simple('BushB', '#6DA845')]
M_FLW = [mat_simple('FlowerW', '#F4EEF0', 0.7), mat_simple('FlowerP', '#E79AB5', 0.7)]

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
BUSHES = [blob_mesh(f'Bush{i}', M_BUSHES[i % 2], 1.0, 0.75, i) for i in range(3)]
FLOWERS = [flower_mesh(f'Flower{i}', M_FLW[i % 2], 40 + i) for i in range(4)]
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
            s = vrnd.uniform(0.75, 1.45); place(vrnd.choice(PINES), x, y, h - 0.15, s, s * vrnd.uniform(0.9, 1.35))
        elif r < 0.82:
            s = vrnd.uniform(0.6, 1.3); place(vrnd.choice(BUSHES), x, y, h - 0.1, s)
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
'''

FOG = r'''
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
'''
