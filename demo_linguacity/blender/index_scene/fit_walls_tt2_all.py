# fit_walls_tt2_all: đặt vách cho TerrainTest2: (1) cao nguyên (vòng qua con dốc cắt), (2) khối đất đá nhô. Chạy nối tiếp trong 1 lần.
import os
from lib import ROOT
p_ = os.path.join(ROOT, 'fit_walls.py')
for cfg in ('fit_walls_config.json', 'fit_walls_tt2_outcrop_config.json'):
    exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_, 'FW_CFG': cfg})
print('TT2 ALL done')
