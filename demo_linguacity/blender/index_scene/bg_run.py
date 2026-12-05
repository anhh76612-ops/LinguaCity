# bg_run: chạy các bước index_scene trong Blender NGẦM (blender -b), không đụng Blender đang mở.
# Biến môi trường: LI_STEPS = "buoc1,buoc2" (tên file .py trong index_scene); LI_SAVE = đường dẫn .blend để lưu lại cache sau khi chạy.
# Gọi qua blender/bg.sh. Lỗi in traceback ra log và thoát mã 1.
import sys, os, importlib, traceback, time
ROOT = r'D:/LinguaCity/LinguaCity/demo_linguacity/blender/index_scene'
if ROOT not in sys.path: sys.path.insert(0, ROOT)
import bpy
import lib; importlib.reload(lib)
code = 0
for step in [s.strip() for s in os.environ.get('LI_STEPS', '').split(',') if s.strip()]:
    t0 = time.time(); print(f'[bg] >>> {step}', flush=True)
    try:
        p_ = os.path.join(ROOT, step + '.py')
        exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_})
        print(f'[bg] <<< {step} ok {time.time() - t0:.0f}s', flush=True)
    except Exception:
        traceback.print_exc(); print(f'[bg] !!! {step} FAILED', flush=True); code = 1; break
sv = os.environ.get('LI_SAVE')
if sv and code == 0:
    os.makedirs(os.path.dirname(sv), exist_ok=True); bpy.ops.wm.save_as_mainfile(filepath=sv, compress=True); print('[bg] saved', sv, flush=True)
sys.exit(code)
