# Thư viện chung cho cảnh "LinguaIndex" (dựng lại địa hình index.html theo phong cách ảnh 2–3).
# Mọi mã màu hex nằm trong PALETTE ở đây.
import bpy, bmesh, math, os, json

class _NoWin:                                                             # chạy ngầm (blender -b): không có cửa sổ
    scene = None
def WIN():
    w = bpy.context.window_manager.windows
    return w[0] if len(w) else _NoWin()
def ovr(win, **kw):                                                       # temp_override có / không cửa sổ
    return bpy.context.temp_override(window=win, **kw) if not isinstance(win, _NoWin) else bpy.context.temp_override(**kw)
from mathutils import Vector

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(ROOT), 'out')
SCENE = 'LinguaIndex'

PALETTE = {
    # theo ảnh old_4: cỏ vàng xanh rực, đá nâu xám ấm, nước ngọc sáng, nắng vàng
    'grass_lo': '#7FA530', 'grass_hi': '#C9C23E', 'grass_dry': '#D8C25A',
    'dirt': '#C9A46A', 'sand': '#E0C690', 'gravel': '#A89880',
    'rock_lo': '#8A7F72', 'rock_hi': '#C7B49A', 'rock_dark': '#5E5750',
    'water_deep': '#2FA8B0', 'water_shallow': '#7FD6D2', 'foam': '#F2FBFA',
    'sky_top': '#9CC0D8', 'sky_low': '#F3E6C8', 'sun': '#FFD9A0', 'mist': '#F2E2C0',
    'pine_a': '#2F5A2A', 'pine_b': '#29502A', 'pine_c': '#46732F', 'trunk': '#5E4330',
    'leaf_a': '#5E8A2E', 'leaf_b': '#8FA845', 'bush_a': '#5E8A2E', 'bush_b': '#86A040',
    'flower_w': '#F4EEF0', 'flower_p': '#E79AB5', 'flower_y': '#F2D45C', 'stone': '#BFAE90',
    # cụm đá kiểu vẽ tay (mẫu ảnh 2): mặt đứng ghi be, mặt trên sáng, bóng ngả xám lạnh, rêu xanh non
    'rk_base': '#8E8D7B', 'rk_top': '#BDB9A2', 'rk_cool': '#545B60', 'rk_edge': '#E6E4D6', 'rk_crack': '#3C3E3A',
    'moss': '#7FAF34', 'moss_dk': '#4A7426', 'proto_bg': '#2A2E35',
    # cột đá ảnh 1: đỉnh xám trắng, giữa xám, chân ngả hồng, bóng xám lạnh
    'rk1_top': '#DAD9D5', 'rk1_mid': '#B5B4B2', 'rk1_pink': '#C7A0A6', 'rk1_cool': '#767A84', 'rk1_edge': '#F2F1EE',
    # diorama bậc thềm (bản tự chọn): pastel tươi, vách đá cát kẻ sọc tầng
    'ds_grass_lo': '#8DBE5C', 'ds_grass_hi': '#B7D57A', 'ds_grass_top': '#D3E39A', 'ds_sand': '#F0DDAE',
    'ds_cliff_a': '#E2C79E', 'ds_cliff_b': '#CDAE86', 'ds_soil': '#8E6A4C', 'ds_soil_dk': '#6E5040',
    'ds_water': '#4DB9C9', 'ds_water_sh': '#97E0DD', 'ds_leaf_a': '#5FA650', 'ds_leaf_b': '#8CC45E', 'ds_leaf_c': '#C9D66A',
    'ds_pine': '#3E7F55', 'ds_trunk': '#8A6448', 'ds_sky_top': '#A9CFE8', 'ds_sky_low': '#F7E8D3', 'ds_sun': '#FFE9C8',
    # góc thử stylized (mẫu video Substance): cỏ xanh vàng, đường đất, đá xám xanh, trời xanh đậm
    'sz_grass_a': '#6FA23C', 'sz_grass_b': '#A9C454', 'sz_grass_c': '#CBD27A', 'sz_path': '#C9AE7C', 'sz_path_dk': '#9C8460',
    'sz_rock': '#9AA0A6', 'sz_rock_dk': '#5F666E', 'sz_water': '#7FC6E0', 'sz_foam': '#EAF6FA',
    'sz_pine': '#A7D07A', 'sz_leaf': '#B9DC7E', 'sz_sky_top': '#2F8FCB', 'sz_sky_low': '#BFE4F2', 'sz_sun': '#FFE7C2', 'sz_bg': '#1E2228', 'sz_col_a': '#8E98A3', 'sz_col_b': '#B3BBC2', 'sz_col_dk': '#56616B', 'sz_col_edge': '#DDE3E6', 
    # STYLE_BIBLE v2 mục 3c (đo design-dna)
    'v2_grass_lit': '#AFBE4D', 'v2_grass_mid': '#739047', 'v2_grass_pale': '#D1CC86', 'v2_grass_shade': '#47653D', 'v2_dry_grass': '#B8B189', 'v2_rock_lit': '#999684', 'v2_rock_mid': '#6F756D', 'v2_rock_shade': '#56594B', 'v2_rock_edge': '#B2AC99', 'v2_water': '#3198B4', 'v2_water_light': '#7FADB1', 'v2_sky': '#83B0C1', 'v2_sky_top': '#48A1C5', 'v2_shadow': '#383E28', 'v2_pine_shade': '#546F64',
    # blockout (khối xám)
    'bo_ground': '#BDBDBD', 'bo_hero': '#7E848C', 'bo_med': '#A2A7AD', 'bo_water': '#7FA3BC', 'bo_path': '#E2DCCD', 'bo_tree': '#86A08A',
    'bo_human': '#E0703C', 'bo_bridge': '#9C8A74', 'bo_zone': '#4F86E8',
    'lt_clay': '#CFC8B8', 'lt_fog': '#EFE3C6', 'lt_sky_horizon': '#E9E6D6', 'lt_sky_top': '#6FA9C8', 'lt_sun_golden': '#FFCF8F', 'lt_sun_day': '#FFF0D8', 'lt_tree': '#6E8F5E',
    'ak_rock_lit': '#A7A28A', 'ak_rock_mid': '#7C8072', 'ak_rock_shade': '#56594B', 'ak_rock_edge': '#C9C2A8', 'ak_moss': '#739047', 'ak_moss_lit': '#A3B651', 'ak_dirt': '#8C7A5C', 'ak_wood': '#9A7550', 'ak_wood_dark': '#5E4631', 'ak_bench': '#CFC8B8', 'ak_grid': '#A9A294',
    # vách tô màu (rock_review 1d/1e): bản đất — đề xuất, hài hoà với ak_dirt, chưa đo từ ảnh chuẩn
    'wc_earth_lit': '#C2A57A', 'wc_earth_mid': '#8C7A5C', 'wc_earth_shade': '#5E4A36', 'wc_earth_edge': '#DCC59A', 'wc_earth_red': '#9A6A48',
    'sz_ok': '#6CCB5F', 'sz_warn': '#F2C94C', 'sz_block': '#E0564A',
}

def hexc(name_or_hex):
    h = PALETTE.get(name_or_hex, name_or_hex).lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1.0,)

def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a))); return t * t * (3 - 2 * t)

def load_layout():
    with open(os.path.join(ROOT, 'data', 'index_terrain.json'), encoding='utf-8') as f:
        return json.load(f)

def to_bl(x, y_up, z):
    """three.js (x, y lên, z) → Blender (x, -z, y)."""
    return (x, -z, y_up)

def fresh_scene():
    old = bpy.data.scenes.get(SCENE)
    if old:
        for o in list(old.collection.all_objects): bpy.data.objects.remove(o)
        bpy.data.scenes.remove(old)
    for _ in range(2):                                   # dọn mesh/vật liệu mồ côi để màu mới có hiệu lực
        for blk in (bpy.data.meshes, bpy.data.materials):
            for d in [d for d in blk if d.users == 0]: blk.remove(d)
    sc = bpy.data.scenes.new(SCENE)
    try: WIN().scene = sc
    except Exception: pass
    return sc

def mat_simple(name, color, rough=0.85):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(color); b.inputs['Roughness'].default_value = rough
    return m

def add_fog(mat, d0=110.0, d1=340.0, amt=0.42):
    nt = mat.node_tree; N, L = nt.nodes, nt.links
    out = N.get('Material Output')
    if not out or not out.inputs['Surface'].links: return
    src = out.inputs['Surface'].links[0].from_socket
    cd = N.new('ShaderNodeCameraData'); mr = N.new('ShaderNodeMapRange')
    mr.inputs[1].default_value = d0; mr.inputs[2].default_value = d1; mr.inputs[4].default_value = amt
    L.new(cd.outputs['View Distance'], mr.inputs[0])
    em = N.new('ShaderNodeEmission'); em.inputs['Color'].default_value = hexc('mist')
    ms = N.new('ShaderNodeMixShader'); L.new(mr.outputs[0], ms.inputs[0])
    L.new(src, ms.inputs[1]); L.new(em.outputs[0], ms.inputs[2]); L.new(ms.outputs[0], out.inputs['Surface'])

def setup_world_light(sc, sun_elev=32, sun_az=-65):
    sd = bpy.data.lights.new('SunKey', 'SUN'); sd.energy = 5.5; sd.angle = math.radians(2); sd.color = hexc('sun')[:3]
    sun = bpy.data.objects.new('LGT_Key_Sun', sd); sc.collection.objects.link(sun)
    sun.rotation_euler = (math.radians(90 - sun_elev), 0, math.radians(sun_az))
    w = bpy.data.worlds.new('WLD_Index'); sc.world = w; w.use_nodes = True
    N, L = w.node_tree.nodes, w.node_tree.links
    tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0])
    ramp = N.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = hexc('sky_low'); ramp.color_ramp.elements[1].color = hexc('sky_top')
    L.new(sp.outputs['Z'], ramp.inputs[0]); L.new(ramp.outputs[0], N['Background'].inputs['Color'])
    N['Background'].inputs['Strength'].default_value = 0.75
    sc.view_settings.view_transform = 'AgX'
    return sun

# Góc camera cố định để so sánh với ảnh mẫu (toạ độ Blender).
VIEWS = {
    # toàn cảnh, nhìn chéo như trang index (biển trái dưới, thác phải trên)
    'overview': dict(loc=(44, -40, 62), target=(-4, 12, 0), lens=30, ortho=None),
    # cận sông + ghềnh, khung như ảnh 3
    'river': dict(loc=(-2, -26, 26), target=(-14, 7, 0), lens=32, ortho=None),
    # vách + núi + thác, khung như ảnh 2
    'cliffs': dict(loc=(14, -14, 20), target=(-30, 14, 12), lens=30, ortho=None),
}

def set_camera(sc, view):
    v = VIEWS[view]
    cam = sc.objects.get('CAM_Index')
    if cam is None:
        cd = bpy.data.cameras.new('CAM_Index'); cd.clip_end = 2000
        cam = bpy.data.objects.new('CAM_Index', cd); sc.collection.objects.link(cam)
    cam.data.lens = v['lens']
    cam.location = v['loc']
    cam.rotation_euler = (Vector(v['target']) - Vector(v['loc'])).to_track_quat('-Z', 'Y').to_euler()
    sc.camera = cam
    return cam

def render(sc, view, tag, pct=60, samples=32):
    set_camera(sc, view)
    sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = 1280, 800; sc.render.resolution_percentage = pct
    sc.render.filepath = os.path.join(OUT, f'index_{tag}_{view}.png')
    with ovr(WIN(), scene=sc):
        bpy.ops.render.render(write_still=True, scene=sc.name)
    sc.render.engine = 'BLENDER_EEVEE'
    return sc.render.filepath
