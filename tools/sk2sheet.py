# sk2film 으로 찍은 그림을 한 장으로: python3 tools/sk2sheet.py <폴더> <기술 id,…> [한 줄 칸 수=8] [줄 수=2] → <폴더>/sheet_<첫 id>.jpg
#   세로로 긴 화면(VH=620)도 그대로 줄여 담는다. 칸이 많으면 그림이 작아지니, 자세히 볼 때는 칸 수를 줄인다
import sys, glob
from PIL import Image
d, ids = sys.argv[1], sys.argv[2].split(',')
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 8
nrow = int(sys.argv[4]) if len(sys.argv) > 4 else 2
tiles, size = [], None
for sid in ids:
    f = sorted(glob.glob(f'{d}/f_{sid}_*.png'))
    if not f: continue
    want = cols * nrow; step = max(1, len(f) // want); pick = f[::step][:want]
    if size is None: size = Image.open(f[0]).size
    for k in range(0, len(pick), cols): tiles.append(pick[k:k + cols])
if not tiles: sys.exit('찍은 그림이 없다: ' + d)
tw = min(312, 2000 // cols); th = round(tw * size[1] / size[0])
o = Image.new('RGB', (tw * cols, th * len(tiles)), '#000')
for r, pick in enumerate(tiles):
    for c, p in enumerate(pick): o.paste(Image.open(p).convert('RGB').resize((tw, th)), (c * tw, r * th))
o.save(f'{d}/sheet_{ids[0]}.jpg', quality=88); print(f'{d}/sheet_{ids[0]}.jpg', o.size)
