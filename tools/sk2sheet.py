# sk2film 으로 찍은 그림을 한 장으로: python3 tools/sk2sheet.py <폴더> <기술 id,…> [한 줄 칸 수=8] → <폴더>/sheet_<첫 id>.jpg
import sys, glob
from PIL import Image
d, ids, cols = sys.argv[1], sys.argv[2].split(','), int(sys.argv[3]) if len(sys.argv) > 3 else 8
tw, th, rows = 312, 192, []
for sid in ids:
    f = sorted(glob.glob(f'{d}/f_{sid}_*.png')); n = max(1, len(f) // (cols * 2)) if len(f) > cols * 2 else 1
    pick = f[::n][:cols * 2]; rows += [pick[:cols], pick[cols:]] if len(pick) > cols else [pick]
o = Image.new('RGB', (tw * cols, th * len(rows)), '#000')
for r, pick in enumerate(rows):
    for c, p in enumerate(pick): o.paste(Image.open(p).convert('RGB').crop((0, 0, 390, 240)).resize((tw, th)), (c * tw, r * th))
o.save(f'{d}/sheet_{ids[0]}.jpg', quality=88); print(f'{d}/sheet_{ids[0]}.jpg', o.size)
