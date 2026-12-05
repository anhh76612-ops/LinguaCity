# terrain_test2: dựng scene "TerrainTest2" bằng terrain_test.py với cấu hình terrain_test2_config.json (nhô, lõm, cao thấp, dốc thoải)
import os
from lib import ROOT
p_ = os.path.join(ROOT, 'terrain_test.py')
exec(compile(open(p_, encoding='utf-8').read(), p_, 'exec'), {'__name__': '__main__', '__file__': p_, 'TT_CFG': 'terrain_test2_config.json'})
