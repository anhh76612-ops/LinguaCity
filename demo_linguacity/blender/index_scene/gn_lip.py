# gn_lip: "mép bám đá" KHÔNG PHÁ HUỶ cho cao nguyên TT_Plateau (cảnh TerrainTest2).
# 1) Gộp bản SAO các vách đá (FW_Walls + FW_Walls_O nếu có) thành một mesh đích "GN_WallTarget"
#    (toạ độ thế giới đã nướng sẵn, bằng numpy, không dùng bpy.ops.join); ẩn khi render, hiện dạng khung dây.
# 2) Dựng node group "GN_MepBamDa": các đỉnh địa hình gần vách (trong Distance, cao hơn Top Z) bị kéo về mặt đá
#    gần nhất (Geometry Proximity, phần tử Faces) -> mép cao nguyên liền với đỉnh vách, không hở khe.
#    Trọng số = MapRange(khoảng cách, [Distance..0] -> [0..1], smooth step) * (z > Top Z) * Strength, rồi làm mượt
#    bằng Blur Attribute; Offset = (điểm gần nhất - vị trí) * trọng số; tuỳ chọn bỏ thành phần Z (Horizontal Only).
# 3) Gắn modifier "GN_MepBamDa" vào TT_Plateau ở CUỐI ngăn xếp (thay cái cũ cùng tên), KHÔNG apply.
# Chạy lại bao nhiêu lần cũng được (thay thế object / node group / modifier cũ).
import bpy, os, json
import numpy as np
import lib
from lib import ROOT

SCENE = 'TerrainTest2'
PLAT_PREFIX = 'TT_Plateau'
WALL_COLLS = ('FW_Walls', 'FW_Walls_O')
TARGET = 'GN_WallTarget'
NG_NAME = 'GN_MepBamDa'
MOD_NAME = 'GN_MepBamDa'

# ---------- cấu hình: độ cao đỉnh cao nguyên ----------
try:
    _cfg = json.load(open(os.path.join(ROOT, 'terrain_test2_config.json'), encoding='utf-8'))
    PLAT_H = float(_cfg['plateau']['h'])
except Exception:
    PLAT_H = 8.0
DEF_DIST, DEF_TOPZ, DEF_BLUR, DEF_HORIZ, DEF_STR = 2.0, PLAT_H - 1.0, 8, True, 1.0

T = bpy.data.scenes.get(SCENE)
if T is None: raise RuntimeError(f'Không thấy scene {SCENE} — chạy terrain_test2.py / fit_walls trước')
PLAT = next((o for o in T.objects if o.name.startswith(PLAT_PREFIX) and o.type == 'MESH'), None)   # có thể bị đánh số .001
if PLAT is None: raise RuntimeError(f'Không thấy object {PLAT_PREFIX}* trong {SCENE}')

# ---------- 1) mesh đích: gộp bản sao các vách, toạ độ thế giới ----------
walls = []
for cn in WALL_COLLS:
    c = bpy.data.collections.get(cn)
    if c: walls += [o for o in c.all_objects if o.type == 'MESH' and o.name != TARGET]
if not walls: raise RuntimeError('Không có vách đá nào trong ' + ' / '.join(WALL_COLLS))

old = bpy.data.objects.get(TARGET)                                        # xoá object + mesh cũ (rerun-safe)
if old:
    me_old = old.data; bpy.data.objects.remove(old, do_unlink=True)
    if me_old and me_old.users == 0: bpy.data.meshes.remove(me_old)
me_old = bpy.data.meshes.get(TARGET)
if me_old and me_old.users == 0: bpy.data.meshes.remove(me_old)

dg = bpy.context.evaluated_depsgraph_get()
VS, LV, LT, VO = [], [], [], 0                                             # đỉnh, chỉ số đỉnh theo loop, số loop/mặt, bù chỉ số
for o in walls:
    oe = o.evaluated_get(dg)                                              # lấy mesh đã tính modifier của vách
    m = oe.to_mesh()
    try:
        nv, nl, np_ = len(m.vertices), len(m.loops), len(m.polygons)
        if nv == 0 or np_ == 0: continue
        co = np.empty(nv * 3, np.float64); m.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
        M = np.array(oe.matrix_world, np.float64)                         # nướng toạ độ thế giới
        co = co @ M[:3, :3].T + M[:3, 3]
        lv = np.empty(nl, np.int64); m.loops.foreach_get('vertex_index', lv)
        lt = np.empty(np_, np.int64); m.polygons.foreach_get('loop_total', lt)
        ls = np.empty(np_, np.int64); m.polygons.foreach_get('loop_start', ls)
        order = np.concatenate([np.arange(s, s + t) for s, t in zip(ls, lt)]) # loop theo thứ tự mặt (phòng loop_start không liên tục)
        VS.append(co); LV.append(lv[order] + VO); LT.append(lt); VO += nv
    finally:
        oe.to_mesh_clear()
if not VS: raise RuntimeError('Các vách đá không có mặt nào')
V = np.concatenate(VS); LVa = np.concatenate(LV); LTa = np.concatenate(LT)
LSa = np.r_[0, np.cumsum(LTa)[:-1]]

me = bpy.data.meshes.new(TARGET)
me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype(np.float32).ravel())
me.loops.add(len(LVa)); me.loops.foreach_set('vertex_index', LVa.astype(np.int32))
me.polygons.add(len(LTa))
me.polygons.foreach_set('loop_start', LSa.astype(np.int32)); me.polygons.foreach_set('loop_total', LTa.astype(np.int32))
me.update(calc_edges=True); me.validate(verbose=False)
TGT = bpy.data.objects.new(TARGET, me)
T.collection.objects.link(TGT)
TGT.hide_render = True                                                    # chỉ ẩn khi render; viewport vẫn bật để Proximity luôn được tính
TGT.display_type = 'WIRE'
TGT.hide_select = True

# ---------- tiện ích node ----------
def _ok(s):                                                               # socket đang dùng được (ẩn theo data_type thì bỏ)
    return getattr(s, 'enabled', True) and not getattr(s, 'is_unavailable', False)

def sock(coll, names, idx=None):
    """Tìm socket theo tên (thử lần lượt), chỉ lấy socket đang bật; không thấy thì lấy theo chỉ số."""
    if isinstance(names, str): names = (names,)
    for nm in names:
        for s in coll:
            if s.name == nm and _ok(s): return s
    for nm in names:
        for s in coll:
            if getattr(s, 'identifier', None) == nm: return s
    if idx is not None:
        ok = [s for s in coll if _ok(s)]
        if idx < len(ok): return ok[idx]
    raise KeyError(f'Không thấy socket {names} trong {[s.name for s in coll]}')

def set_enum(node, prop, *vals):
    """Gán enum an toàn: thử từng giá trị, đọc enum_items khi không hợp lệ."""
    if not hasattr(node, prop): return False
    for v in vals:
        try: setattr(node, prop, v); return True
        except (TypeError, ValueError, AttributeError): pass
    try: items = [i.identifier for i in node.bl_rna.properties[prop].enum_items]
    except Exception: items = []
    for v in vals:
        for it in items:
            if it.upper() == str(v).upper(): setattr(node, prop, it); return True
    print(f'[gn_lip] cảnh báo: {node.bl_idname}.{prop} không nhận {vals}; có {items}')
    return False

# ---------- 2) node group ----------
ng = bpy.data.node_groups.get(NG_NAME)
if ng: bpy.data.node_groups.remove(ng)
ng = bpy.data.node_groups.new(NG_NAME, 'GeometryNodeTree')
try: ng.is_modifier = True                                                # 4.x+: cho phép hiện trong danh sách modifier
except Exception: pass
IF = ng.interface
def isock(name, io, typ, default=None, mn=None, mx=None, subtype=None):
    s = IF.new_socket(name, in_out=io, socket_type=typ)
    if subtype:
        try: s.subtype = subtype
        except Exception: pass
    for k, v in (('min_value', mn), ('max_value', mx), ('default_value', default)):
        if v is not None:
            try: setattr(s, k, v)
            except Exception as e: print(f'[gn_lip] cảnh báo: socket {name}.{k}: {e}')
    return s
isock('Geometry', 'INPUT', 'NodeSocketGeometry')
isock('Target', 'INPUT', 'NodeSocketObject', default=TGT)
isock('Distance', 'INPUT', 'NodeSocketFloat', DEF_DIST, 0.0, 1000.0, 'DISTANCE')
isock('Top Z', 'INPUT', 'NodeSocketFloat', DEF_TOPZ, subtype='DISTANCE')
isock('Blur Iterations', 'INPUT', 'NodeSocketInt', DEF_BLUR, 0, 100)
isock('Horizontal Only', 'INPUT', 'NodeSocketBool', DEF_HORIZ)
isock('Strength', 'INPUT', 'NodeSocketFloat', DEF_STR, 0.0, 1.0, 'FACTOR')
isock('Geometry', 'OUTPUT', 'NodeSocketGeometry')

N, L = ng.nodes, ng.links
def nd(t, x, y, label=None):
    n = N.new(t); n.location = (x, y)
    if label: n.label = label
    return n
gi = nd('NodeGroupInput', -1400, 0); go = nd('NodeGroupOutput', 1200, 0)
GI = lambda nm: sock(gi.outputs, nm)

pos = nd('GeometryNodeInputPosition', -1200, -300)
oi = nd('GeometryNodeObjectInfo', -1200, 200)
set_enum(oi, 'transform_space', 'RELATIVE')                               # đích (toạ độ thế giới) đưa về không gian cục bộ của địa hình
L.new(GI('Target'), sock(oi.inputs, 'Object', 0))

px = nd('GeometryNodeProximity', -950, 200, 'Gần mặt đá')
set_enum(px, 'target_element', 'FACES')
L.new(sock(oi.outputs, 'Geometry'), sock(px.inputs, ('Target', 'Geometry'), 0))
try: L.new(pos.outputs[0], sock(px.inputs, ('Source Position', 'Sample Position')))
except KeyError: print('[gn_lip] cảnh báo: không thấy Source Position trên Proximity, dùng mặc định (Position)')
PX_POS = sock(px.outputs, 'Position', 0); PX_DIST = sock(px.outputs, 'Distance', 1)

# trọng số theo khoảng cách: Distance -> 0, 0 -> 1 (smooth step, có kẹp)
mr = nd('ShaderNodeMapRange', -700, 250, 'Trọng số khoảng cách')
set_enum(mr, 'data_type', 'FLOAT'); set_enum(mr, 'interpolation_type', 'SMOOTHSTEP')
try: mr.clamp = True
except Exception: pass
L.new(PX_DIST, sock(mr.inputs, 'Value', 0))
L.new(GI('Distance'), sock(mr.inputs, 'From Min', 1))
sock(mr.inputs, 'From Max', 2).default_value = 0.0
sock(mr.inputs, 'To Min', 3).default_value = 0.0
sock(mr.inputs, 'To Max', 4).default_value = 1.0

# chỉ các đỉnh cao hơn Top Z (mặt trên cao nguyên)
sz = nd('ShaderNodeSeparateXYZ', -950, -300); L.new(pos.outputs[0], sock(sz.inputs, 'Vector', 0))
cmp = nd('FunctionNodeCompare', -700, -100, 'z > Top Z')
set_enum(cmp, 'data_type', 'FLOAT'); set_enum(cmp, 'operation', 'GREATER_THAN')
L.new(sock(sz.outputs, 'Z', 2), sock(cmp.inputs, 'A', 0))
L.new(GI('Top Z'), sock(cmp.inputs, 'B', 1))

def math(op, x, y, label=None):
    n = nd('ShaderNodeMath', x, y, label); set_enum(n, 'operation', op); return n
m1 = math('MULTIPLY', -450, 150)
L.new(sock(mr.outputs, 'Result', 0), m1.inputs[0]); L.new(sock(cmp.outputs, 'Result', 0), m1.inputs[1])
m2 = math('MULTIPLY', -250, 150, 'Weight')
L.new(m1.outputs[0], m2.inputs[0]); L.new(GI('Strength'), m2.inputs[1])

bl = nd('GeometryNodeBlurAttribute', -50, 150, 'Làm mượt trọng số')
set_enum(bl, 'data_type', 'FLOAT')
L.new(m2.outputs[0], sock(bl.inputs, ('Value', 'Attribute'), 0))
L.new(GI('Blur Iterations'), sock(bl.inputs, 'Iterations', 1))
BL_OUT = sock(bl.outputs, ('Value', 'Attribute'), 0)

# Offset = (điểm gần nhất - vị trí) * trọng số
sub = nd('ShaderNodeVectorMath', -450, -250, 'Gần nhất - vị trí'); set_enum(sub, 'operation', 'SUBTRACT')
L.new(PX_POS, sub.inputs[0]); L.new(pos.outputs[0], sub.inputs[1])
sc = nd('ShaderNodeVectorMath', 200, -150, 'Offset'); set_enum(sc, 'operation', 'SCALE')
L.new(sock(sub.outputs, 'Vector', 0), sc.inputs[0])
L.new(BL_OUT, sock(sc.inputs, 'Scale', 3))
OFF = sock(sc.outputs, 'Vector', 0)

# Horizontal Only: bỏ thành phần Z của offset
so = nd('ShaderNodeSeparateXYZ', 400, -300); L.new(OFF, sock(so.inputs, 'Vector', 0))
co_ = nd('ShaderNodeCombineXYZ', 600, -300, 'Offset ngang')
L.new(sock(so.outputs, 'X', 0), sock(co_.inputs, 'X', 0)); L.new(sock(so.outputs, 'Y', 1), sock(co_.inputs, 'Y', 1))
sock(co_.inputs, 'Z', 2).default_value = 0.0
sw = nd('GeometryNodeSwitch', 800, -150, 'Horizontal Only')
set_enum(sw, 'input_type', 'VECTOR')
L.new(GI('Horizontal Only'), sock(sw.inputs, 'Switch', 0))
L.new(OFF, sock(sw.inputs, 'False', 1)); L.new(sock(co_.outputs, 'Vector', 0), sock(sw.inputs, 'True', 2))

sp = nd('GeometryNodeSetPosition', 1000, 0)
L.new(GI('Geometry'), sock(sp.inputs, 'Geometry', 0))
L.new(sock(sw.outputs, 'Output', 0), sock(sp.inputs, 'Offset', 3))
L.new(sock(sp.outputs, 'Geometry', 0), sock(go.inputs, 'Geometry', 0))

# ---------- 3) modifier trên địa hình (cuối ngăn xếp) ----------
old_m = PLAT.modifiers.get(MOD_NAME)
if old_m: PLAT.modifiers.remove(old_m)
mod = PLAT.modifiers.new(MOD_NAME, 'NODES')                               # new() luôn thêm vào cuối
mod.node_group = ng
tgt_id = next(it.identifier for it in IF.items_tree
              if getattr(it, 'item_type', 'SOCKET') == 'SOCKET' and it.in_out == 'INPUT' and it.name == 'Target')
mod[tgt_id] = TGT
PLAT.update_tag()
try: T.view_layers[0].update()
except Exception: pass

# ---------- 4) tóm tắt ----------
print(f'[gn_lip] địa hình={PLAT.name}  đích={TGT.name} ({len(walls)} vách, {len(me.vertices)} đỉnh, {len(me.polygons)} mặt)')
print(f'[gn_lip] node group={ng.name}  modifier={mod.name} (vị trí {list(PLAT.modifiers).index(mod) + 1}/{len(PLAT.modifiers)})'
      f'  Distance={DEF_DIST}  Top Z={DEF_TOPZ}  Blur={DEF_BLUR}  Horizontal={DEF_HORIZ}  Strength={DEF_STR}  (chưa apply)')
