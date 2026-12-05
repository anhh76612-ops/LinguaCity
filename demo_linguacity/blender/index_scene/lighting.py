# lighting-pass: dựng scene "Lit" (bản sao đầy đủ của "Blockout"), đất sét trung tính + nắng / trời / sương theo preset.
# Mọi số nằm trong lighting_config.json. Sương dùng đúng công thức THREE.Fog (tuyến tính near/far) để web dùng lại y nguyên.
import bpy, math, os, json
import numpy as np
from mathutils import Vector
import lib
from lib import hexc, OUT, ROOT

CFG = json.load(open(os.path.join(ROOT, 'lighting_config.json'), encoding='utf-8'))
BOC = json.load(open(os.path.join(ROOT, 'blockout_config.json'), encoding='utf-8'))
BOS = json.load(open(os.path.join(OUT, 'bo_stats.json'), encoding='utf-8'))
win = lib.WIN()

# ---------- 1) scene Lit = bản sao đầy đủ của Blockout (Blockout giữ nguyên) ----------
if 'Blockout' not in bpy.data.scenes:
    p_ = os.path.join(ROOT, 'blockout.py'); exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_})
old = bpy.data.scenes.get('Lit')
if old:
    for o in list(old.collection.all_objects): bpy.data.objects.remove(o)
    bpy.data.scenes.remove(old)
for _ in range(2):
    for blk in (bpy.data.meshes, bpy.data.materials, bpy.data.lights, bpy.data.cameras, bpy.data.worlds):
        for d in [d for d in blk if d.users == 0]: blk.remove(d)
win.scene = bpy.data.scenes['Blockout']
with lib.ovr(win): bpy.ops.scene.new(type='FULL_COPY')
sc = win.scene; sc.name = 'Lit'
for o in [o for o in sc.objects if o.type in ('CAMERA', 'LIGHT')]: bpy.data.objects.remove(o)

# ---------- 2) vật liệu: đất sét / nước / cây / đường..., mỗi vật liệu có sương FogExp2 ----------
MC = CFG['materials']; FOGMATS = []
def make_mat(name, color, rough):
    m = bpy.data.materials.new('LT_' + name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links
    b = next(n for n in N if n.type == 'BSDF_PRINCIPLED'); out = next(n for n in N if n.type == 'OUTPUT_MATERIAL')
    b.inputs['Base Color'].default_value = hexc(color); b.inputs['Roughness'].default_value = rough
    cd = N.new('ShaderNodeCameraData'); f = N.new('ShaderNodeMapRange'); f.name = 'FOG_R'; f.clamp = True   # fade = clamp((d-near)/(far-near))
    L.new(cd.outputs['View Distance'], f.inputs[0]); f.inputs[3].default_value = 0.0; f.inputs[4].default_value = 1.0
    em = N.new('ShaderNodeEmission'); em.name = 'FOG_C'
    ms = N.new('ShaderNodeMixShader'); L.new(f.outputs[0], ms.inputs[0]); L.new(b.outputs[0], ms.inputs[1]); L.new(em.outputs[0], ms.inputs[2])
    L.new(ms.outputs[0], out.inputs['Surface'])
    FOGMATS.append(m); return m
MATS = dict(clay=make_mat('Clay', MC['clay'], MC['roughness']), water=make_mat('Water', MC['water'], MC['water_roughness']),
            tree=make_mat('Tree', MC['tree'], MC['roughness']), path=make_mat('Path', 'bo_path', MC['roughness']),
            bridge=make_mat('Bridge', 'bo_bridge', .8), human=make_mat('Human', 'bo_human', .6))
def kind(n):
    for p_, k in (('BO_Sea', 'water'), ('BO_River', 'water'), ('BO_Tree', 'tree'), ('BO_Path', 'path'), ('BO_Bridge', 'bridge'), ('BO_Human', 'human')):
        if n.startswith(p_): return k
    return 'clay'
for o in sc.objects:
    if o.type != 'MESH': continue
    if not o.data.materials: o.data.materials.append(None)
    o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = MATS[kind(o.name)]

# ---------- 3) trời, nắng, camera ----------
w = bpy.data.worlds.new('WLD_Lit'); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links
bg = next(n for n in N if n.type == 'BACKGROUND')
tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0])
ramp = N.new('ShaderNodeValToRGB'); L.new(sp.outputs['Z'], ramp.inputs[0]); L.new(ramp.outputs[0], bg.inputs['Color'])
ramp.color_ramp.elements[1].position = .45
bg2 = N.new('ShaderNodeBackground'); L.new(ramp.outputs[0], bg2.inputs['Color'])           # bầu trời camera thấy (độ sáng riêng)
lp = N.new('ShaderNodeLightPath'); wm = N.new('ShaderNodeMixShader'); wo = next(n for n in N if n.type == 'OUTPUT_WORLD')
L.new(lp.outputs['Is Camera Ray'], wm.inputs[0]); L.new(bg.outputs[0], wm.inputs[1]); L.new(bg2.outputs[0], wm.inputs[2]); L.new(wm.outputs[0], wo.inputs['Surface'])
sd = bpy.data.lights.new('LT_Sun', 'SUN'); sun = bpy.data.objects.new('LT_Sun', sd); sc.collection.objects.link(sun)
cdat = bpy.data.cameras.new('CAM_LT'); cdat.clip_end = 3000; cam = bpy.data.objects.new('CAM_LT', cdat); sc.collection.objects.link(cam); sc.camera = cam

ter = next(o for o in sc.objects if o.name.startswith('BO_Terrain'))
V = np.empty(len(ter.data.vertices) * 3); ter.data.vertices.foreach_get('co', V); V = V.reshape(-1, 3)
def ground(x, y):                                                     # độ cao đất tại (x, y) Blender: đỉnh lưới gần nhất
    return float(V[np.argmin((V[:, 0] - x) ** 2 + (V[:, 1] - y) ** 2), 2])
def cam_for(view):
    if view in lib.VIEWS: v = lib.VIEWS[view]; return v['loc'], v['target'], v['lens']
    zt = BOS['zones'][0]; g = BOC['cameras']['game']; e, az = math.radians(g['elev_deg']), math.radians(g['azim_deg'])
    tz = ground(zt['x'], -zt['z'])
    return ((zt['x'] + g['dist'] * math.cos(e) * math.cos(az), -zt['z'] + g['dist'] * math.cos(e) * math.sin(az), tz + g['dist'] * math.sin(e)),
            (zt['x'], -zt['z'], tz), g['lens'])

# khoảng cách tham chiếu: camera overview -> các đỉnh cao nhất (núi xa)
top = V[V[:, 2] >= np.percentile(V[:, 2], 100 - CFG['far_mountain_top_pct'])]
REF_AUTO = float(np.percentile(np.linalg.norm(top - np.array(lib.VIEWS['overview']['loc']), axis=1), CFG['far_mountain_dist_pct']))

# ---------- 4) render ----------
for eng in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE'):
    try: sc.render.engine = eng; break
    except TypeError: pass
R = CFG['render']; sc.render.resolution_x, sc.render.resolution_y = R['res']; sc.render.resolution_percentage = R['pct']
if hasattr(sc.eevee, 'taa_render_samples'): sc.eevee.taa_render_samples = R['samples']
sc.view_settings.view_transform = 'AgX'

def lum_stats(path):
    im = bpy.data.images.load(path); a = np.array(im.pixels[:]).reshape(-1, 4)[:, :3]; bpy.data.images.remove(im)
    y = a @ np.array([.2126, .7152, .0722]); return float(np.percentile(y, 5)), float(np.percentile(y, 50)), float(np.percentile(y, 95))

STATS = dict(engine=sc.render.engine, ref_dist_auto_m=round(REF_AUTO, 1), presets={}); WEB = {}
for name, P in CFG['presets'].items():
    a, e = math.radians(P['sun_from_deg']), math.radians(P['sun_elev_deg'])
    to_sun = Vector((math.cos(e) * math.cos(a), -math.cos(e) * math.sin(a), math.sin(e)))      # three (x,z) -> Blender (x,-z)
    sun.rotation_euler = (-to_sun).to_track_quat('-Z', 'Y').to_euler()
    sd.color = hexc(P['sun_color'])[:3]; sd.energy = P['sun_energy']; sd.angle = math.radians(P['sun_angle_deg'])
    ramp.color_ramp.elements[0].color = hexc(P['sky_horizon']); ramp.color_ramp.elements[1].color = hexc(P['sky_top'])
    bg.inputs['Strength'].default_value = P['sky_strength']
    bg2.inputs['Strength'].default_value = P['sky_view_strength']
    F = P['fog']; ref = F['ref_dist_m'] or REF_AUTO; near = F['near_m']
    far = near + (ref - near) / F['target_fade']                                          # THREE.Fog: fade(ref) = target_fade
    for m in FOGMATS:
        r_ = m.node_tree.nodes['FOG_R']; r_.inputs[1].default_value = near; r_.inputs[2].default_value = far
        m.node_tree.nodes['FOG_C'].inputs['Color'].default_value = hexc(F['color'])
    lk = 'None'
    for cand in (P['look'], 'AgX - ' + P['look']):
        try: sc.view_settings.look = cand; lk = cand; break
        except TypeError: pass
    sc.view_settings.exposure = P['exposure']
    st = dict(near_m=near, far_m=round(far, 1), ref_dist_m=round(ref, 1), fade_at_ref=F['target_fade'],
              fade_at={d: round(min(max((d - near) / (far - near), 0), 1), 3) for d in (50, 80, 120, 160)}, look=lk, views={})
    for v in CFG['views']:
        loc, tgt, lens = cam_for(v)
        cam.location = loc; cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cdat.type = 'PERSP'; cdat.lens = lens
        fp = os.path.join(OUT, f'lt_{name}_{v}.png'); sc.render.filepath = fp
        with lib.ovr(win, scene=sc): bpy.ops.render.render(write_still=True, scene=sc.name)
        p5, p50, p95 = lum_stats(fp); st['views'][v] = dict(lum_p5=round(p5, 3), lum_p50=round(p50, 3), lum_p95=round(p95, 3), shadow_ok=p5 >= CFG['shadow_floor'])
    STATS['presets'][name] = st
    WEB[name] = dict(sunFromDeg=P['sun_from_deg'], sunElevDeg=P['sun_elev_deg'], sunColor=lib.PALETTE[P['sun_color']], sunIntensity=P['sun_energy'],
                     skyHorizon=lib.PALETTE[P['sky_horizon']], skyTop=lib.PALETTE[P['sky_top']],
                     fog=dict(type='linear', color=lib.PALETTE[F['color']], near=near, far=round(far, 1)))
json.dump(STATS, open(os.path.join(OUT, 'lt_stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(WEB, open(os.path.join(OUT, 'lt_presets.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('LT done', STATS['engine'])
