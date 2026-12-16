# 렌더 모아 보기: python sheet.py <out.png> <cell px> <png …>   (어두운 판 위에 큰 것과 실제 크기를 함께)
import sys
from PIL import Image
out, cell, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
n = len(files); cols = min(n, 6); rows = (n + cols - 1) // cols
W = Image.new('RGB', (cols * cell, rows * (cell + 44)), (19, 19, 21))
for i, f in enumerate(files):
    im = Image.open(f).convert('RGBA'); x = (i % cols) * cell; y = (i // cols) * (cell + 44)
    big = im.resize((cell, cell), Image.LANCZOS); W.paste(big, (x, y), big)
    for j, s in enumerate((28, 40)):
        sm = im.resize((s, s), Image.LANCZOS); W.paste(sm, (x + 8 + j * 40, y + cell + 2), sm)
W.save(out)
