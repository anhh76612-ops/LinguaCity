# fit_walls_outcrop: chạy fit_walls.py với cấu hình khối đất đá nhô (fit_walls_outcrop_config.json)
import os
from lib import ROOT
p_ = os.path.join(ROOT, 'fit_walls.py')
exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_, 'FW_CFG': 'fit_walls_outcrop_config.json'})
