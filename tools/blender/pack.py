# 4.4.0 렌더(PNG) → 게임에 넣을 그림(assets/bl/*.webp).   python pack.py <렌더 폴더> <assets/bl 폴더> [이름 …]
#   icon: 투명 여백을 잘라 정사각으로 맞추고 줄인다 · overlay: 잿빛 렌더를 「검정/흰 비침」으로 바꾼다(어떤 바탕색 위에도 얹힌다) · plain: 그대로 줄인다
import sys, os
import numpy as np
from PIL import Image
SRC, DST = sys.argv[1], sys.argv[2]; ONLY = set(sys.argv[3:])
os.makedirs(DST, exist_ok=True)

def icon(src, size, pad=0.04, q=88, square=True):
    im = Image.open(os.path.join(SRC, src)).convert('RGBA'); bb = im.getbbox(); im = im.crop(bb)
    w, h = im.size
    if square:
        s = int(max(w, h) * (1 + pad * 2)); c = Image.new('RGBA', (s, s), (0, 0, 0, 0)); c.paste(im, ((s - w) // 2, (s - h) // 2)); im = c
        im = im.resize((size, size), Image.LANCZOS)
    else:
        im = im.resize((size, max(1, round(size * h / w))), Image.LANCZOS)
    return im, q

def overlay(src, size, ks=1.0, kh=1.0, studs=None, q=84):
    a = np.asarray(Image.open(os.path.join(SRC, src)).convert('L')).astype(np.float32)
    base = float(np.median(a)); out = np.zeros(a.shape + (4,), np.float32)
    dark = np.clip((base - a) / max(1.0, base) * ks, 0, 1); lite = np.clip((a - base) / max(1.0, 255 - base) * kh, 0, 1)
    out[..., 0:3] = np.where(lite[..., None] > 0, 255, 0); out[..., 3] = np.maximum(dark, lite) * 255
    im = Image.fromarray(out.astype(np.uint8), 'RGBA')
    if studs:
        s = Image.open(os.path.join(SRC, studs)).convert('RGBA'); s.putalpha(s.getchannel('A').point(lambda v: int(v * 0.42))); im.alpha_composite(s)      # 금 징은 옅게 (글 밑에서 마침표처럼 보이지 않게)
    return im.resize((size, size), Image.LANCZOS), q

def world(src):
    """세계 조각: small(384) → 192px, big(640) → 384px. 틀은 자르지 않는다 (원점 자리가 정해져 있다).
    땅 그림자(검은 반투명)는 옅은 바닥값을 빼고, 그림자 받이 판의 가장자리로 갈수록 스러지게 하고, 조금 옅게 한다
    (그림자가 판 끝에서 뚝 잘려 네모로 보이지 않게 · 숲에서 그림자가 겹쳐 시커멓지 않게)."""
    im = Image.open(os.path.join(SRC, src)).convert('RGBA'); a = np.asarray(im).astype(np.float32)
    if src.endswith('_b.png'):
        H, W = a.shape[:2]; al = a[..., 3]; dark = (a[..., :3].max(axis=2) < 46) & (al < 250)
        ys, xs = np.where(dark & (al > 6))
        if len(xs):
            x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()      # 그림자 받이 판이 차지한 네모
            yy, xx = np.mgrid[0:H, 0:W]; d = np.minimum(np.minimum(xx - x0, x1 - xx), np.minimum(yy - y0, y1 - yy)) / (0.16 * W); fall = np.clip(d, 0, 1); fall = fall * fall * (3 - 2 * fall)
            al2 = np.clip((al - 14) * 1.07, 0, 255) * fall * 0.82
            a[..., 3] = np.where(dark, al2, al); im = Image.fromarray(a.astype(np.uint8), 'RGBA')
    w = 288 if src.startswith('sp_flag') else 192 if im.size[0] <= 400 else 384      # 거리의 깃발은 화면이 곧바로 그려서 조금 크게
    return im.resize((w, w), Image.LANCZOS), 80

def plain(src, w, q=80, h=None, blur=0):
    im = Image.open(os.path.join(SRC, src)); im = im.convert('RGBA' if im.mode in ('RGBA', 'LA') else 'RGB')
    if blur:
        from PIL import ImageFilter
        im = im.filter(ImageFilter.GaussianBlur(blur))
    return im.resize((w, h or round(w * im.size[1] / im.size[0])), Image.LANCZOS), q

SPEC = {}
def add(name, fn, *a, **k): SPEC[name] = (fn, a, k)
add('weave', overlay, 'weave.png', 48, 0.55, 0.5)
add('quilt', overlay, 'quilt.png', 112, 0.46, 0.22, 'quilt_studs.png')
for f in sorted(os.listdir(SRC)):      # 아이콘(ic_*.png)은 112px, 큰 장식(set_*.png)은 256px
    n = f[:-4]
    if f.startswith('ic_') and f.endswith('.png') and n != 'ic_shop_armor': add(n, icon, f, 160, 0.02, 86)      # 갑옷 가게 아이콘은 쓰는 곳이 없다. 4.5.0: 112 → 160px (3배 화면의 52px 칸까지 또렷하게)
    elif f.startswith('set_') and f.endswith('.png') and not f.startswith('set_chest'): add(n, icon, f, 720 if n == 'set_laurel' else 320, 0.02, 82)      # 궤짝(set_chest*)은 아직 쓰는 곳이 없어 넣지 않는다. 4.5.0: 월계관 512 · 봉투 320px
    elif f.startswith('tx_') and f.endswith('.png') and n not in ('tx_lava', 'tx_planks'): add(n, plain, f, 256, 84)      # 5.0 땅 무늬 (4칸 × 4칸)
    elif f.startswith('sp_') and f.endswith('.png') and (f.endswith('_b.png') or f.endswith('_t.png')) and n.rsplit('_', 1)[0] not in ('sp_cottage', 'sp_tree', 'sp_fence_h', 'sp_fence_v', 'sp_bridge_h', 'sp_bridge_v'): add(n, world, f)      # 5.0 세계 조각: 틀을 자르지 않는다 (원점 자리가 정해져 있다)
    elif f.startswith('gr_') and f.endswith('.png') and n.split('_')[-1] in ('iron', 'steel', 'gild', 'star') and '_l_' not in n: add(n, icon, f, 144, 0.03, 82)      # 4.5.0 장비 아이콘 (113장이라 조금 작게: 3배 화면의 42px 칸까지 또렷)
add('sc_moon', icon, 'sc_moon.png', 320, 0.0, 90)
add('sc_castle', icon, 'sc_castle.png', 340, 0.0, 86, False)
add('sc_cloud', plain, 'sc_cloud.png', 384, 60, None, 2.2)
def corner(src, flipx, flipy, S=4, q=90):
    """창 모서리 장식(24×24 칸): 금빛 실선 두 줄 + 렌더한 보석. 선만 뒤집고 보석의 빛 방향은 그대로 둔다"""
    from PIL import ImageDraw
    im = Image.new('RGBA', (24 * S, 24 * S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.line([(16.5 * S, 10 * S), (24 * S, 10 * S)], fill=(203, 182, 130, 204), width=S); d.line([(10 * S, 16.5 * S), (10 * S, 24 * S)], fill=(203, 182, 130, 204), width=S)
    d.line([(17.5 * S, 12.8 * S), (22 * S, 12.8 * S)], fill=(203, 182, 130, 102), width=max(1, round(S * 0.7))); d.line([(12.8 * S, 17.5 * S), (12.8 * S, 22 * S)], fill=(203, 182, 130, 102), width=max(1, round(S * 0.7)))
    if flipx: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    if flipy: im = im.transpose(Image.FLIP_TOP_BOTTOM)
    j, _ = icon(src, round(13.5 * S), 0.0); cx = (24 - 10 if flipx else 10) * S; cy = (24 - 10 if flipy else 10) * S
    im.alpha_composite(j, (round(cx - j.size[0] / 2), round(cy - j.size[1] / 2))); return im, q
for nm, fx, fy in (('jewel_tl', 0, 0), ('jewel_tr', 1, 0), ('jewel_bl', 0, 1), ('jewel_br', 1, 1)): add(nm, corner, 'jewel.png', fx, fy)

tot = 0
for name, (fn, a, k) in SPEC.items():
    if ONLY and name not in ONLY: continue
    if not os.path.exists(os.path.join(SRC, a[0])): print('skip (no render)', name); continue
    im, q = fn(*a, **k); p = os.path.join(DST, name + '.webp')
    im.save(p, 'WEBP', quality=q, method=6, alpha_quality=92); tot += os.path.getsize(p); print(name, im.size, os.path.getsize(p))
print('total', tot)
