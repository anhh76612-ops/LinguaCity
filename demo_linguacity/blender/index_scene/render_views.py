# Render các góc so sánh cho cảnh LinguaIndex. Tham số trong RENDER.json: {"views":[...],"tag":"m1","pct":60,"samples":24}
import os, bpy, json
from lib import render, SCENE, ROOT
cfg = json.load(open(os.path.join(ROOT, 'RENDER.json')))
sc = bpy.data.scenes[SCENE]
for v in cfg['views']:
    print(render(sc, v, cfg['tag'], pct=cfg.get('pct', 60), samples=cfg.get('samples', 24)))
