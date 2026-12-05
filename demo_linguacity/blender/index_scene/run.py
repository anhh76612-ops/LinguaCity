# Chạy một bước của cảnh LinguaIndex trong Blender đang mở (qua add-on MCP).
# Sửa STEP rồi: python blender/bmcp.py execute_code blender/index_scene/run.py
import sys, importlib, os
ROOT = r'D:/LinguaCity/LinguaCity/demo_linguacity/blender/index_scene'
if ROOT not in sys.path: sys.path.insert(0, ROOT)
import lib; importlib.reload(lib)
STEP = os.environ.get('LI_STEP') or open(os.path.join(ROOT, 'STEP')).read().strip()
path = os.path.join(ROOT, STEP + '.py')
exec(compile(open(path, encoding='utf-8').read(), path, 'exec'), {'__name__': '__main__', '__file__': path})
