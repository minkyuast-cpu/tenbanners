# 세계 조각 모아 보기: python wsheet.py <out.png> <cell px> <물들일 빛 #rrggbb> <렌더 폴더> <이름 …>
#   이름은 접미사 없이 (sp_tree0 → sp_tree0_b.png + sp_tree0_t.png). 풀밭 빛 바탕 위에 게임처럼 겹쳐 보여 준다 (큰 것 + 게임에서 보이는 작은 크기).
import sys, os
from PIL import Image, ImageChops
out, cell, col, src, names = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4], sys.argv[5:]
rgb = tuple(int(col.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4))
def comp(n):
    b = Image.open(os.path.join(src, n + '_b.png')).convert('RGBA'); tp = os.path.join(src, n + '_t.png')
    if os.path.exists(tp):
        t = Image.open(tp).convert('RGBA'); c = ImageChops.multiply(Image.new('RGB', t.size, rgb), t.convert('RGB')); c.putalpha(t.getchannel('A')); b = Image.alpha_composite(b, c)
    return b
cols = min(len(names), 5); rows = (len(names) + cols - 1) // cols
W = Image.new('RGB', (cols * cell, rows * (cell + 70)), (104, 160, 92))
for i, n in enumerate(names):
    im = comp(n); x = (i % cols) * cell; y = (i // cols) * (cell + 70)
    big = im.resize((cell, cell), Image.LANCZOS); W.paste(big, (x, y), big)
    s = 96 if im.size[0] <= 400 else 160; sm = im.resize((s, s), Image.LANCZOS); W.paste(sm, (x + 6, y + cell - 26), sm)
W.save(out)
