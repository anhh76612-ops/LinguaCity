# Đo màu theo vùng trên ảnh chuẩn (median + 2 cụm chính) — tất định.
import sys, json
from PIL import Image
def med(img, box):
    px = list(img.crop(box).convert('RGB').getdata())
    out = []
    for c in range(3):
        v = sorted(p[c] for p in px); out.append(v[len(v)//2])
    q = img.crop(box).convert('RGB').quantize(colors=3, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[:9]; counts = sorted(q.getcolors(), reverse=True)
    clusters = ['#%02X%02X%02X' % tuple(pal[i*3:i*3+3]) + ' %d%%' % round(100*n/len(px)) for n, i in counts]
    return '#%02X%02X%02X' % tuple(out), clusters
regions = {
 'ref-iso.png': {
   'cliff_lit (vách trái, mặt sáng)': (330, 300, 420, 420),
   'cliff_shade (vách khuất)': (200, 300, 260, 420),
   'cliff_cap_grass (mũ cỏ)': (240, 190, 330, 230),
   'grass_plain (đồng cỏ)': (40, 560, 160, 680),
   'grass_far (cỏ xa)': (700, 20, 900, 60),
   'dirt_path (lối đất)': (330, 490, 380, 510),
   'sand_beach': (120, 700, 300, 730),
   'pine (thông)': (140, 480, 175, 530),
   'round_tree (cây tròn)': (262, 555, 300, 585),
   'boulder (đá tảng)': (190, 548, 235, 578),
   'water': (900, 680, 1100, 740),
 },
 'ref-old_4.png': {
   'dry_grass_terraces (cỏ khô)': (60, 290, 300, 340),
   'grass_valley': (640, 560, 760, 620),
   'rock_peak_lit': (1180, 60, 1280, 160),
   'rock_wall_shade': (980, 300, 1060, 420),
   'pine_forest': (60, 620, 200, 740),
   'path_dirt': (1080, 590, 1150, 630),
   'haze_horizon': (300, 60, 600, 120),
 },
}
res = {}
for f, boxes in regions.items():
    img = Image.open('refs/' + f)
    res[f] = {k: dict(zip(['median', 'clusters'], med(img, b))) for k, b in boxes.items()}
print(json.dumps(res, ensure_ascii=False, indent=1))
