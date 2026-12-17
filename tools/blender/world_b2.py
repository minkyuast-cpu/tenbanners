# 5.0 3D 세계 — 지도 명소 (성문 · 던전 입구 등 들판에서 걸어 들어가는 곳) 17 가지.   python world_b2.py <out dir> [이름 …]
#   모두 W.begin('big') (3×2 칸 자리, 높이 2.8 까지). 들어가는 문은 남쪽(앞). 맨바위 · 모래 · 풀은 W.tint 로 그 땅의 빛깔을 받는다.
#   WS=<샘플 수> 환경 변수로 시험 렌더를 빠르게 (기본 96).
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
import bl_lib as B, world_lib as W
OUT = sys.argv[1]; ONLY = sys.argv[2:]
SAMPLES = int(os.environ.get('WS', '96'))
PI = math.pi

# ───────── 빛깔 · 재질 ─────────
def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def hx(h, k=1.0): h = h.lstrip('#'); return tuple(k * lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)
KD = 0.8      # 해가 세서(윗면은 바탕빛의 세 배쯤) 바탕빛을 낮춰야 적어 둔 빛깔 그대로 보인다
_M = {}
def M(h, rough=0.78, metal=0.0, **kw):
    k = ('m', h, rough, metal, tuple(sorted(kw.items())))
    if k not in _M: _M[k] = B.mat('m', hx(h, KD if not metal else 1.0), metal, rough, **kw)
    return _M[k]
KG = 1.3      # 물들일 잿빛의 밝기 (다른 조각들의 _t 와 밝기를 맞춘다: 찍힌 값의 가운데가 0.85 쯤)
def G(v, rough=0.82):
    k = ('g', v, rough)
    if k not in _M: _M[k] = W.grey(min(0.92, v * KG), rough)
    return _M[k]
def E(h, s=2.0):
    k = ('e', h, s)
    if k not in _M: _M[k] = B.emit(hx(h), s)
    return _M[k]
def GOLD(): return M('#d9a84a', 0.32, 1.0)
def IRON(): return M('#3b3e46', 0.5, 0.6)
STONE = ('#aaa497', '#989285', '#857f75', '#b6b0a2')
WOODS = ('#9a6538', '#82512b', '#ad7644', '#6f452a')
def mats(hs, **kw): return [M(h, **kw) for h in hs]

def begin():
    _M.clear(); W.begin('big', SAMPLES)

# ───────── 모양 도우미 ─────────
def shade(o, ang=42):
    for p in o.data.polygons: p.use_smooth = True
    try: o.data.set_sharp_from_angle(angle=math.radians(ang))
    except Exception: pass
    return o

def TR(loc, rot=(0, 0, 0), sc=(1, 1, 1)):
    return Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((sc[0], sc[1], sc[2], 1))

# 주의: 겹치는 두 면이 같은 평면에 놓이면 Cycles 가 그 자리를 새까맣게 찍는다 → 겹치는 덩이는 높이 · 두께를 조금씩 다르게 준다.
class Acc:
    """여러 덩이(상자 · 기둥 · 돌)를 한 메시로 모은다 → 재질 하나, 모깎기 한 번."""
    def __init__(s): s.bm = bmesh.new(); s.n = 0
    def box(s, size, loc, rot=(0, 0, 0)):
        bmesh.ops.create_cube(s.bm, size=1.0, matrix=TR(loc, rot, size)); s.n += 1; return s
    def cyl(s, r, h, loc, r2=None, n=12, rot=(0, 0, 0), sc=(1, 1, 1)):
        bmesh.ops.create_cone(s.bm, cap_ends=True, cap_tris=False, segments=n, radius1=r, radius2=r if r2 is None else max(r2, 0.003), depth=h, matrix=TR(loc, rot, sc)); s.n += 1; return s
    def ico(s, r, loc, sc=(1, 1, 1), sub=1, rot=(0, 0, 0), rnd=None, amp=0.0):
        g = bmesh.ops.create_icosphere(s.bm, subdivisions=sub, radius=r, matrix=Matrix.Identity(4))
        m = TR(loc, rot, sc)
        for v in g['verts']:
            if rnd and amp: v.co *= 1 + (rnd.random() - 0.5) * 2 * amp
            v.co = m @ v.co
        s.n += 1; return s
    def make(s, mat, bev=0.014, seg=2, smooth=False, tint=False, ang=0.6, name='acc'):
        if not s.n: s.bm.free(); return None
        bmesh.ops.recalc_face_normals(s.bm, faces=s.bm.faces)
        me = bpy.data.meshes.new(name); s.bm.to_mesh(me); s.bm.free(); o = B.obj(name, me)
        if bev: B.bevel(o, bev, seg, ang)
        B.put(o, mat, False)
        if smooth: shade(o)
        if tint: W.tint(o)
        return o

class Multi:
    """빛깔이 조금씩 다른 Acc 묶음 (돌 · 널빤지 · 기와가 한 장 한 장 달라 보이도록)."""
    def __init__(s, mlist, rnd): s.m = mlist; s.a = [Acc() for _ in mlist]; s.r = rnd
    def pick(s): return s.r.choice(s.a)
    def make(s, **kw): return [a.make(m, **kw) for a, m in zip(s.a, s.m)]

class Grp:
    """with Grp(loc, rz): 안에서 만든 것들을 한데 묶어 옮기고 돌린다."""
    def __init__(s, loc=(0, 0, 0), rz=0.0, sc=1.0, rot=None): s.loc = loc; s.rot = rot or (0, 0, rz); s.sc = sc
    def __enter__(s): s.before = set(bpy.context.scene.objects); return s
    def __exit__(s, *a):
        e = bpy.data.objects.new('grp', None); bpy.context.scene.collection.objects.link(e)
        for o in bpy.context.scene.objects:
            if o not in s.before and o is not e and o.parent is None: o.parent = e
        e.location = s.loc; e.rotation_euler = s.rot; e.scale = s.sc if isinstance(s.sc, tuple) else (s.sc,) * 3

def rock(r, loc, seed, sc=(1, 1, 1), sub=2, amp=0.22, mat=None, tint=True, bev=0.02, rz=None, smooth=False):
    """깎인 면이 살아 있는 바위 덩이"""
    rr = random.Random(seed); bm = bmesh.new(); g = bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    for v in g['verts']: v.co *= 1 + (rr.random() - 0.5) * 2 * amp
    me = bpy.data.meshes.new('rock'); bm.to_mesh(me); bm.free(); o = B.obj('rock', me)
    o.location = loc; o.scale = sc; o.rotation_euler = (rr.uniform(-0.3, 0.3), rr.uniform(-0.3, 0.3), rr.uniform(0, 6.28) if rz is None else rz)
    if bev: B.bevel(o, bev, 2, 0.35)
    B.put(o, mat or G(0.74), smooth)
    if tint: W.tint(o)
    return o

def blob(r, loc, seed, sc=(1, 1, 1), amp=0.2, mat=None, tint=False, sub=2):
    """몽글한 덩이 (잎 · 눈 · 덤불)"""
    rr = random.Random(seed); bm = bmesh.new(); g = bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    for v in g['verts']: v.co *= 1 + (rr.random() - 0.5) * 2 * amp
    me = bpy.data.meshes.new('blob'); bm.to_mesh(me); bm.free(); o = B.obj('blob', me); o.location = loc; o.scale = sc
    B.subsurf(o, 1); B.put(o, mat or G(0.78), True)
    if tint: W.tint(o)
    return o

def face_blocks(mu, x0, x1, y, z0, z1, bw=0.17, bh=0.105, dep=0.07, skip=None, gap=0.012):
    """남쪽 면에 엇갈려 쌓은 돌 (y = 면의 자리, 돌은 그 앞으로 dep/2 나온다)"""
    r = mu.r; rows = max(1, round((z1 - z0) / bh)); bh = (z1 - z0) / rows
    for j in range(rows):
        z = z0 + bh * (j + 0.5); n = max(1, round((x1 - x0) / bw)); w = (x1 - x0) / n; off = (j % 2) * 0.5
        k = -1
        while k < n:
            a = x0 + (k + off) * w; b = a + w; k += 1
            a = max(a, x0); b = min(b, x1)
            if b - a < 0.03: continue
            cx = (a + b) / 2
            if skip and skip(cx, z, (b - a) / 2): continue
            mu.pick().box((b - a - gap, dep + r.uniform(-0.012, 0.012), bh - gap), (cx, y, z))

def ring_blocks(mu, cx, cy, r, z0, z1, n=10, bh=0.11, dep=0.08, taper=0.0, front_only=True, gap=0.012):
    """둥근 탑의 돌: 한 켜에 n 개, 켜마다 엇갈린다"""
    rows = max(1, round((z1 - z0) / bh)); bh = (z1 - z0) / rows
    for j in range(rows):
        z = z0 + bh * (j + 0.5); rr = r * (1 - taper * j / rows); w = 2 * rr * math.tan(PI / n)
        for i in range(n):
            a = 2 * PI * (i + 0.5 * (j % 2)) / n
            if front_only and math.sin(a) > 0.35: continue
            mu.pick().box((w - gap, dep + mu.r.uniform(-0.01, 0.01), bh - gap), (cx + (rr - dep / 2) * math.cos(a), cy + (rr - dep / 2) * math.sin(a), z), (0, 0, a + PI / 2))

def merlons_line(acc, x0, x1, y, z, n, size=(0.11, 0.1, 0.13)):
    for i in range(n):
        x = x0 + (x1 - x0) * (i + 0.5) / n; acc.box(size, (x, y, z + size[2] / 2))

def merlons_ring(acc, cx, cy, r, z, n, size=(0.1, 0.08, 0.13)):
    for i in range(n):
        a = 2 * PI * (i + 0.5) / n; acc.box(size, (cx + r * math.cos(a), cy + r * math.sin(a), z + size[2] / 2), (0, 0, a + PI / 2))

def cone_roof(cx, cy, z, R, h, cols, rows=5, n=14, p=1.15, lip=0.035, finial=True, tip=None):
    """기와 켜가 겹친 고깔 지붕"""
    ms = mats(cols, rough=0.6); accs = [Acc() for _ in ms]
    def rad(t): return R * (1 - t) ** p
    for i in range(rows):
        t0 = i / rows; t1 = (i + 1) / rows; zz0 = z + h * t0; zz1 = z + h * t1 + (0.02 if i < rows - 1 else 0)
        accs[i % len(accs)].cyl(rad(t0) + lip, zz1 - zz0, (cx, cy, (zz0 + zz1) / 2), r2=max(rad(t1) * 0.96, 0.012), n=n, rot=(0, 0, (i % 2) * PI / n))
    for a, m in zip(accs, ms): a.make(m, bev=0.012, seg=2, ang=0.5)
    if finial:
        B.put(B.sphere(0.045, (cx, cy, z + h + 0.03), seg=16), tip or GOLD())
        B.put(B.cyl(0.012, 0.16, (cx, cy, z + h + 0.12), verts=8, r2=0.002), tip or GOLD())

def gable_roof(w, d, rise, z, cols, over=0.07, rows=5, rnd=None, thick=0.04, ridge=None):
    """맞배지붕 (용마루는 x 방향, 가운데는 원점). 널기와를 한 장씩 겹쳐 얹는다. Grp 으로 돌려 쓴다."""
    rnd = rnd or random.Random(3); mu = Multi(mats(cols, rough=0.62), rnd)
    hd = d / 2 + over; sl = math.hypot(hd, rise * hd / (d / 2)); ang = math.atan2(rise, d / 2); L = w + over * 2
    for side in (-1, 1):
        for j in range(rows):
            t = (j + 0.5) / rows; s = sl * (1 - t)      # 처마에서 용마루 쪽으로
            yy = side * (s * math.cos(ang)); zz = z + rise - s * math.sin(ang) + thick * 0.5 + 0.012 * (rows - j) * 0
            x = -L / 2
            while x < L / 2 - 1e-4:
                ww = min(rnd.uniform(0.13, 0.22), L / 2 - x)
                if L / 2 - (x + ww) < 0.06: ww = L / 2 - x
                mu.pick().box((ww - 0.012, sl / rows * 1.35, thick + rnd.uniform(0, 0.012)), (x + ww / 2, yy, zz + rnd.uniform(0, 0.006)), (-side * (ang - 0.09), 0, 0)); x += ww
    mu.make(bev=0.01, seg=2)
    B.put(B.cyl(0.035, L + 0.02, (0, 0, z + rise + thick * 0.8), rot=(0, PI / 2, 0), verts=10), M(ridge or cols[1], 0.6))
    return mu

def gable_ends(w, d, rise, z, mat, thick=0.05):
    """맞배지붕의 삼각 벽 (양쪽 끝)"""
    for sx in (-1, 1):
        o = B.extrude([(-d / 2, 0), (d / 2, 0), (0, rise)], thick, 0.006, 1, loc=(sx * (w / 2 - thick / 2), 0, z), rot=(PI / 2, 0, PI / 2)); B.put(o, mat, False)

def arch_pts(w, h, n=10, cx=0.0, z0=0.0):
    r = w / 2; pts = [(cx + r, z0), (cx + r, z0 + h - r)]
    for i in range(1, n): a = PI * i / n; pts.append((cx + r * math.cos(a), z0 + h - r + r * math.sin(a)))
    pts += [(cx - r, z0 + h - r), (cx - r, z0)]; return pts

def arch_panel(w, h, cx, y, z0, mat, depth=0.04, bev=0.004):
    """서 있는 아치꼴 판 (어두운 문 안 · 창)"""
    o = B.extrude(arch_pts(w, h), depth, bev, 1, loc=(cx, y, z0), rot=(PI / 2, 0, 0)); B.put(o, mat, False); return o

def arch_stones(mu, cx, y, zs, r, n=7, size=(0.11, 0.1, 0.11), a0=0.0, a1=PI):
    for i in range(n):
        a = a0 + (a1 - a0) * (i + 0.5) / n; mu.pick().box((size[0], size[1] + 0.012 * (i % 3) - 0.012, size[2]), (cx + r * math.cos(a), y, zs + r * math.sin(a)), (0, PI / 2 - a, 0))

def cloth(w, h, loc, mat, mode='hang', wave=0.03, nw=1.3, tail='v', n=12, m=10, rz=0.0, thick=0.012, ph=0.0, taper=0.0, droop=0.0):
    """천: hang = 위 가장자리(가운데가 loc)에서 아래로 늘어진 깃발 · fly = 깃대(loc 이 위쪽 모서리)에서 +x 로 날리는 깃발"""
    bm = bmesh.new(); vs = {}
    for i in range(n + 1):
        u = i / n
        for j in range(m + 1):
            v = j / m
            if mode == 'hang':
                L = h * (1 - 0.24 * (1 - abs(2 * u - 1))) if tail == 'v' else h * (1 - 0.3 * abs(2 * u - 1)) if tail == 'point' else h
                p = ((u - 0.5) * w, wave * math.sin(nw * 2 * PI * v + ph + u * 1.2) * v, -v * L)
            else:
                top = -taper * u - droop * u * u; bot = -h + taper * u - droop * u * u
                if tail == 'v': k = 0.28 * w * (1 - abs(2 * v - 1)) * (u ** 3)
                else: k = 0
                p = (u * w - k, wave * math.sin(nw * 2 * PI * u + ph) * (0.25 + 0.75 * u), top + (bot - top) * v)
            vs[(i, j)] = bm.verts.new(p)
    for i in range(n):
        for j in range(m): bm.faces.new((vs[(i, j)], vs[(i + 1, j)], vs[(i + 1, j + 1)], vs[(i, j + 1)]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('cloth'); bm.to_mesh(me); bm.free(); o = B.obj('cloth', me); o.location = loc; o.rotation_euler = (0, 0, rz)
    md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = thick; md.offset = 0
    B.put(o, mat, True); return o

def flagpole(x, y, z0, h, col='#8f1f1f', fw=0.55, fh=0.34, r=0.022, tail='v', rz=0.0, wood='#6b4a2c', trim=True, ph=0.0):
    B.put(B.cyl(r, h, (x, y, z0 + h / 2), verts=10), M(wood, 0.7)); B.put(B.sphere(r * 2.1, (x, y, z0 + h + r), seg=14), GOLD())
    cloth(fw, fh, (x + r * math.cos(rz), y + r * math.sin(rz), z0 + h - 0.03), M(col, 0.7), 'fly', wave=0.035, nw=1.2, tail=tail, rz=rz, ph=ph, droop=0.05)
    if trim: cloth(fw * 0.5, fh * 0.2, (x + (r + fw * 0.1) * math.cos(rz), y + (r + fw * 0.1) * math.sin(rz) - 0.012, z0 + h - 0.03 - fh * 0.4), GOLD(), 'fly', wave=0.035, nw=1.2 * 0.5, tail='flat', rz=rz, ph=ph + 0.4, droop=0.012, n=6, m=2, thick=0.006)

def hang_banner(x, y, z, w, h, col='#8f1f1f', bar=True, emblem=True, tail='v', ph=0.0):
    """벽에 늘어뜨린 깃발 (위 가운데가 (x, y, z))"""
    cloth(w, h, (x, y, z), M(col, 0.72), 'hang', wave=0.018, tail=tail, ph=ph, n=10, m=8)
    if bar: B.put(B.cyl(0.016, w + 0.07, (x, y, z + 0.005), rot=(0, PI / 2, 0), verts=8), GOLD())
    if emblem:
        o = B.box((w * 0.34, 0.012, w * 0.34), (x, y - 0.022, z - h * 0.36), (0, PI / 4, 0)); B.put(o, GOLD(), False)
    cloth(w, h * 0.07, (x, y - 0.006, z - h * 0.1), GOLD(), 'hang', wave=0.0, tail='flat', n=2, m=1, thick=0.006)

def flame(x, y, z, s=1.0, light=True, cool=False):
    """불꽃: 겹친 물방울 꼴 셋"""
    c1, c2, c3 = ('#ff5a14', '#ffa01e', '#ffe680') if not cool else ('#2a8cff', '#5fd0ff', '#d8f6ff')
    def drop(r, h, dx, dy, dz, m, lean=0.0):
        prof = [(0, 0), (r * 0.7, h * 0.08), (r, h * 0.26), (r * 0.82, h * 0.46), (r * 0.42, h * 0.72), (r * 0.12, h * 0.92), (0, h)]
        o = B.lathe(prof, 14, (x + dx, y + dy, z + dz)); o.rotation_euler = (0, lean, 0); B.put(o, m)
    drop(0.085 * s, 0.30 * s, 0, 0.01, 0, E(c1, 2.2), 0.08)
    drop(0.06 * s, 0.2 * s, 0.035 * s, -0.035 * s, 0, E(c2, 3.0), -0.2)
    drop(0.05 * s, 0.17 * s, -0.045 * s, -0.03 * s, 0, E(c2, 3.0), 0.25)
    drop(0.036 * s, 0.11 * s, 0, -0.06 * s, 0.0, E(c3, 4.0))
    if light:
        d = bpy.data.lights.new('fl', 'POINT'); d.specular_factor = 0.0; d.energy = 9 * s * s; d.color = (1.0, 0.55, 0.2) if not cool else (0.4, 0.7, 1.0); d.shadow_soft_size = 0.08
        o = bpy.data.objects.new('fl', d); bpy.context.scene.collection.objects.link(o); o.location = (x, y - 0.12 * s, z + 0.2 * s)

def barrel(x, y, z=0.0, s=1.0, col='#8b5d37'):
    prof = [(0.07, 0), (0.085, 0.01), (0.1, 0.08), (0.105, 0.13), (0.1, 0.18), (0.085, 0.25), (0.07, 0.26)]
    o = B.lathe([(r * s, zz * s) for r, zz in prof], 14, (x, y, z)); B.put(o, M(col, 0.7))
    for zz in (0.055, 0.205): B.put(B.torus(0.097 * s, 0.009 * s, (x, y, z + zz * s)), IRON())
    B.put(B.cyl(0.07 * s, 0.01, (x, y, z + 0.262 * s), verts=14), M('#6d4628', 0.7))

def crate(x, y, z=0.0, s=0.2, rz=0.0, col='#a07848'):
    with Grp((x, y, z), rz):
        B.put(B.box((s * 0.9, s * 0.9, s * 0.9), (0, 0, s / 2), bev=0.006), M(col, 0.75), False)
        a = Acc()
        for sx in (-1, 1):
            for sy in (-1, 1): a.box((s * 0.14, s * 0.14, s * 0.96), (sx * s * 0.43, sy * s * 0.43, s * 0.48))
        a.box((s * 1.04, s * 1.04, s * 0.1), (0, 0, s * 0.95)); a.box((s * 1.04, s * 1.04, s * 0.1), (0, 0, s * 0.05))
        a.box((s * 1.1, 0.012, s * 0.1), (0, -s * 0.47, s / 2), (0, PI / 4, 0))
        a.make(M('#7a5632', 0.75), bev=0.006)

def plank_door(cx, y, z0, w, h, rz=0.0, hinge=0, col=('#8b5d37', '#7a4f2d', '#96683f'), rnd=None, arch=False):
    """널문: 세로 널 + 쇠띠. hinge: -1 = 왼쪽 돌쩌귀, 1 = 오른쪽, 0 = 가운데"""
    rnd = rnd or random.Random(5)
    with Grp((cx + hinge * w / 2, y, z0), rz):
        mu = Multi(mats(col, rough=0.72), rnd); n = max(2, round(w / 0.075)); pw = w / n
        for i in range(n):
            x = -hinge * w / 2 - w / 2 + pw * (i + 0.5); hh = h
            if arch: hh = h - (w / 2) + math.sqrt(max(0.0, (w / 2) ** 2 - x ** 2)) if abs(x) < w / 2 else h - w / 2
            mu.pick().box((pw - 0.008, 0.04, hh), (x, 0, hh / 2))
        mu.make(bev=0.006, seg=1)
        a = Acc()
        for zz in (h * 0.22, h * 0.68): a.box((w * 0.96, 0.05, 0.035), (-hinge * w / 2, 0, zz))
        a.make(IRON(), bev=0.004, seg=1)
        B.put(B.torus(0.022, 0.006, (-hinge * w / 2 - hinge * w * 0.3 + (0.0 if hinge else w * 0.3), -0.032, h * 0.45), (PI / 2, 0, 0)), GOLD())

def window(cx, y, z, w=0.16, h=0.22, glow='#ffd27a', frame='#5d3d24', arch=True, shut=None, es=1.6, sill=True):
    """창: 틀 + 따뜻한 불빛 + 창살 (+ 덧문)"""
    if arch: arch_panel(w + 0.05, h + 0.05, cx, y, z - h / 2 - 0.025, M(frame, 0.7), 0.035); arch_panel(w, h, cx, y - 0.012, z - h / 2, E(glow, es), 0.03)
    else:
        B.put(B.box((w + 0.05, 0.035, h + 0.05), (cx, y, z), bev=0.006), M(frame, 0.7), False); B.put(B.box((w, 0.03, h), (cx, y - 0.012, z)), E(glow, es), False)
    a = Acc(); a.box((0.014, 0.02, h), (cx, y - 0.026, z)); a.box((w, 0.024, 0.014), (cx, y - 0.026, z - h * 0.05))
    if sill: a.box((w + 0.09, 0.06, 0.025), (cx, y - 0.02, z - h / 2 - 0.03))
    a.make(M(frame, 0.7), bev=0.003, seg=1)
    if shut:
        s = Acc()
        for sx in (-1, 1): s.box((w * 0.46, 0.02, h + 0.02), (cx + sx * (w * 0.5 + 0.025 + w * 0.23), y - 0.008, z))
        s.make(M(shut, 0.7), bev=0.005, seg=1)

def stone_tower(cx, cy, r, h, rnd, cols=STONE, n=10, bh=0.11, taper=0.0, core='#6f6a62', z0=0.0):
    B.put(B.cyl(r - 0.05, h, (cx, cy, z0 + h / 2), verts=24, r2=(r - 0.05) * (1 - taper)), M(core, 0.9))
    mu = Multi(mats(cols), rnd); ring_blocks(mu, cx, cy, r, z0, z0 + h, n, bh, taper=taper); mu.make(bev=0.014); return mu

def tuft(x, y, s=1.0, seed=0, mat=None, tint=True):
    """풀 포기 (그 땅의 빛깔)"""
    rr = random.Random(seed); a = Acc()
    for i in range(5):
        an = rr.uniform(0, 6.28); ln = rr.uniform(0.08, 0.15) * s; tl = rr.uniform(0.25, 0.6)
        a.cyl(0.016 * s, ln, (x + math.cos(an) * ln * 0.5 * math.sin(tl), y + math.sin(an) * ln * 0.5 * math.sin(tl), ln * 0.5 * math.cos(tl)), r2=0.002, n=5, rot=(0, tl, an))
    return a.make(mat or G(0.48), bev=0, tint=tint)

# ───────── 1. 나무 변방 요새 ─────────
def sp_lm_fort():
    begin(); r = random.Random(11)
    logs = Multi(mats(WOODS[:3], rough=0.8), r)
    def log(x, y, h, rad=0.066):
        a = logs.pick(); a.cyl(rad, h, (x, y, h / 2), n=9, rot=(0, 0, r.random())); a.cyl(rad, 0.14, (x, y, h + 0.07), r2=0.006, n=9)
    def palis(x0, y0, x1, y1, skip=None, h=0.86):
        n = round(math.hypot(x1 - x0, y1 - y0) / 0.128)
        for i in range(n + 1):
            t = i / n; x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t
            if skip and skip(x): continue
            log(x + r.uniform(-0.008, 0.008), y + r.uniform(-0.008, 0.008), h + r.uniform(-0.05, 0.08))
    palis(-0.96, -0.78, 0.96, -0.78, lambda x: abs(x) < 0.4)
    palis(-1.14, -0.52, -1.14, 0.7); palis(1.14, -0.52, 1.14, 0.7); palis(-1.0, 0.82, 1.0, 0.82)
    for sx in (-1, 1):      # 문기둥
        log(sx * 0.4, -0.8, 1.12, 0.085)
    logs.make(bev=0, smooth=True)
    rail = Acc()
    for sx in (-1, 1):
        for zz in (0.26, 0.6): rail.box((0.5, 0.045, 0.06), (sx * 0.7, -0.855, zz))
    for zz in (0.26, 0.6): rail.box((0.045, 1.2, 0.06), (-1.215, 0.09, zz)); rail.box((0.045, 1.2, 0.06), (1.215, 0.09, zz))
    rail.make(M('#5f3d24', 0.8), bev=0.008)
    rope = Acc()
    for sx in (-1, 1):
        for zz in (0.26, 0.6):
            for k in range(4): rope.box((0.03, 0.058, 0.075), (sx * (0.5 + k * 0.13), -0.857, zz))
    rope.make(M('#c9b07a', 0.9), bev=0.006)
    # 문: 가로 들보 + 작은 지붕 + 반쯤 열린 널문
    B.put(B.box((1.02, 0.15, 0.13), (0, -0.8, 1.02), bev=0.02), M('#6a4428', 0.8), False)
    B.put(B.box((1.14, 0.2, 0.05), (0, -0.8, 1.105), bev=0.015), M('#7a4f2d', 0.8), False)
    for sx in (-1, 1): flagpole(sx * 0.4, -0.8, 1.13, 0.34, '#8f1f1f', 0.24, 0.14, r=0.012, tail='flat', trim=False, rz=0.0 if sx > 0 else 0.0)
    plank_door(-0.4, -0.76, 0, 0.385, 0.78, rz=0.5, hinge=1, rnd=r); plank_door(0.4, -0.76, 0, 0.385, 0.78, rz=-0.5, hinge=-1, rnd=r)
    o = B.cyl(0.13, 0.035, (0, -0.885, 1.03), rot=(PI / 2, 0, 0), verts=20, bev=0.008); B.put(o, M('#8f1f1f', 0.6)); B.put(B.sphere(0.045, (0, -0.905, 1.03), (1, 0.5, 1), 14), GOLD())
    B.put(B.torus(0.125, 0.014, (0, -0.888, 1.03), (PI / 2, 0, 0)), GOLD())
    # 모서리 망루 둘
    for sx in (-1, 1):
        cx, cy = sx * 1.12, -0.72
        p = Acc()
        for dx in (-1, 1):
            for dy in (-1, 1): p.cyl(0.05, 1.72, (cx + dx * 0.22, cy + dy * 0.22, 0.86), n=8)
        p.make(M('#74492a', 0.8), bev=0, smooth=True)
        br = Acc()
        for zz, ln in ((0.38, 0.62), (0.85, 0.62)):
            br.box((ln, 0.035, 0.05), (cx, cy - 0.235, zz), (0, 0.72, 0)); br.box((ln, 0.045, 0.05), (cx, cy - 0.235, zz), (0, -0.72, 0))
        for zz in (0.12, 0.62): br.box((0.5, 0.055, 0.055), (cx, cy - 0.235, zz))
        br.make(M('#8b5d37', 0.8), bev=0.008)
        fl = Multi(mats(WOODS[:3], rough=0.8), r)
        for k in range(6): fl.pick().box((0.108, 0.68, 0.05), (cx - 0.285 + k * 0.114, cy, 1.13))      # 마루
        for k in range(6):      # 난간 널 (앞 · 뒤 · 옆)
            fl.pick().box((0.1, 0.035, 0.27 + r.uniform(-0.02, 0.02)), (cx - 0.285 + k * 0.114, cy - 0.33, 1.28)); fl.pick().box((0.1, 0.035, 0.27), (cx - 0.285 + k * 0.114, cy + 0.33, 1.28))
            fl.pick().box((0.035, 0.1, 0.27), (cx - 0.33, cy - 0.285 + k * 0.114, 1.28)); fl.pick().box((0.035, 0.1, 0.27), (cx + 0.33, cy - 0.285 + k * 0.114, 1.28))
        fl.make(bev=0.008)
        cap = Acc(); cap.box((0.72, 0.045, 0.035), (cx, cy - 0.33, 1.43)); cap.box((0.72, 0.045, 0.035), (cx, cy + 0.33, 1.43)); cap.box((0.045, 0.72, 0.043), (cx - 0.33, cy, 1.43)); cap.box((0.045, 0.72, 0.043), (cx + 0.33, cy, 1.43))
        cap.make(M('#5f3d24', 0.8), bev=0.008)
        rf = [Acc(), Acc()]
        for i in range(5):
            t0 = i / 5; t1 = (i + 1) / 5; R0 = 0.54 * (1 - t0) ** 1.15 + 0.04; R1 = 0.54 * (1 - t1) ** 1.15 * 0.95
            rf[i % 2].cyl(R0, 0.175, (cx, cy, 1.72 + 0.16 * i + 0.0875), r2=max(R1, 0.012), n=4, rot=(0, 0, PI / 4))
        rf[0].make(M('#3f6242', 0.62), bev=0.014); rf[1].make(M('#4a7049', 0.62), bev=0.014)
        B.put(B.sphere(0.04, (cx, cy, 2.56), seg=12), GOLD()); B.put(B.cyl(0.012, 0.14, (cx, cy, 2.64), verts=8, r2=0.002), GOLD())
    # 안뜰: 깃대, 모닥불, 보급품
    flagpole(0.0, 0.3, 0, 2.3, '#8f1f1f', 0.66, 0.4, r=0.026)
    st = Acc()
    for k in range(7): st.ico(0.05, (0.09 * math.cos(k * 0.9), 0.3 + 0.09 * math.sin(k * 0.9), 0.02), (1, 1, 0.7), 1, rnd=r, amp=0.2)
    st.make(M('#8f8a80', 0.9), bev=0.008)
    campfire(-0.55, 0.1, 0.9, rnd=r)
    crate(0.5, 0.22, 0, 0.21, 0.3); crate(0.72, 0.12, 0, 0.18, -0.2); crate(0.52, 0.23, 0.21, 0.15, 0.6); barrel(0.82, 0.38); barrel(0.36, -0.05, s=0.95); barrel(-0.86, 0.42, s=1.05)
    sk = Acc(); sk.ico(0.08, (-0.85, -0.2, 0.05), (1.2, 0.9, 0.8), 2); sk.ico(0.07, (-0.74, -0.28, 0.045), (1.1, 0.9, 0.75), 2); sk.make(M('#c9b68a', 0.95), bev=0, smooth=True)
    W.finish('sp_lm_fort', OUT)

# ───────── 2. 돌 성 ─────────
def sp_lm_castle():
    begin(); r = random.Random(21)
    core = M('#6f6a62', 0.9); cap = M('#c4beb0', 0.85); slate = ('#4f6d8c', '#5d7e9e', '#46617e')
    st = Multi(mats(STONE), r); mer = Acc(); capa = Acc()
    def wall(x0, x1, y, h, th=0.2, nm=None, skip=None):
        B.put(B.box((x1 - x0, th, h), ((x0 + x1) / 2, y + th / 2, h / 2)), core, False)
        face_blocks(st, x0, x1, y, 0, h, skip=skip)
        capa.box((x1 - x0 + 0.04, th + 0.06, 0.05), ((x0 + x1) / 2, y + th / 2, h + 0.02))
        merlons_line(mer, x0, x1, y - 0.005, h + 0.04, nm or max(2, round((x1 - x0) / 0.2)), (0.1, 0.07, 0.12))
        merlons_line(mer, x0, x1, y + th + 0.005, h + 0.04, nm or max(2, round((x1 - x0) / 0.2)), (0.1, 0.07, 0.12))
    # 앞 성벽 · 뒤 성벽 · 옆 성벽(윗면만 보인다)
    wall(-0.98, -0.45, -0.66, 0.78); wall(0.45, 0.98, -0.66, 0.78); wall(-0.95, 0.95, 0.56, 0.9)
    for sx in (-1, 1):
        B.put(B.box((0.2, 1.1, 0.78), (sx * 1.13, 0.0, 0.39)), core, False); capa.box((0.26, 1.1, 0.05), (sx * 1.13, 0, 0.8))
        for k in range(5):
            mer.box((0.07, 0.1, 0.12), (sx * 1.13 - 0.1, -0.4 + k * 0.2, 0.88)); mer.box((0.07, 0.1, 0.12), (sx * 1.13 + 0.1, -0.4 + k * 0.2, 0.88))
    # 문루
    gy = -0.82; gh = 1.18
    B.put(B.box((0.9, 0.42, gh), (0, gy + 0.21, gh / 2)), core, False)
    face_blocks(st, -0.45, 0.45, gy, 0, gh, skip=lambda x, z, hw: abs(x) < 0.23 + hw * 0.5 and z < 0.5 + math.sqrt(max(0, 0.24 ** 2 - min(abs(x), 0.24) ** 2)))
    arch_panel(0.5, 0.76, 0, gy + 0.02, 0, M('#060505', 1.0), 0.05)
    arch_stones(st, 0, gy - 0.01, 0.51, 0.3, 7, (0.125, 0.1, 0.12))
    for sx in (-1, 1):
        for k in range(4): st.pick().box((0.1, 0.1, 0.12), (sx * 0.3, gy - 0.01, 0.065 + k * 0.127))
    bars = Acc()
    for k in range(5):
        x = -0.184 + k * 0.092; top = 0.5 + math.sqrt(max(0, 0.24 ** 2 - x ** 2)); bars.box((0.022, 0.022, top - 0.34), (x, gy - 0.012, (top + 0.34) / 2)); bars.cyl(0.02, 0.06, (x, gy - 0.012, 0.31), r2=0.003, n=4, rot=(PI, 0, 0))
    for zz in (0.44, 0.56, 0.68): bars.box((0.44 if zz < 0.6 else 0.3, 0.022, 0.022), (0, gy - 0.014, zz))
    bars.make(IRON(), bev=0.003, seg=1)
    capa.box((1.0, 0.52, 0.07), (0, gy + 0.21, gh + 0.03))
    cb = Acc()
    for k in range(7): cb.box((0.07, 0.07, 0.09), (-0.39 + k * 0.13, gy - 0.02, gh - 0.05))      # 까치발
    cb.make(M('#8f8a80', 0.85), bev=0.01)
    merlons_line(mer, -0.5, 0.5, gy - 0.02, gh + 0.06, 5, (0.12, 0.08, 0.14)); merlons_line(mer, -0.5, 0.5, gy + 0.44, gh + 0.06, 5, (0.12, 0.08, 0.14))
    for sx in (-1, 1): mer.box((0.08, 0.12, 0.14), (sx * 0.46, gy + 0.12, gh + 0.13)); mer.box((0.08, 0.12, 0.14), (sx * 0.46, gy + 0.32, gh + 0.13))
    for sx in (-1, 1): hang_banner(sx * 0.355, gy - 0.05, 1.0, 0.15, 0.5, ph=sx)
    ht = Multi(mats(WOODS[:3], rough=0.8), r)
    for k in range(4): ht.pick().box((0.065, 0.24, 0.03), (-0.1 + k * 0.068, gy + 0.24, gh + 0.075))
    ht.make(bev=0.005, seg=1); B.put(B.torus(0.025, 0.007, (0.0, gy + 0.18, gh + 0.093)), IRON())
    barrel(0.28, gy + 0.28, gh + 0.065, 0.8)
    # 본채 (뒤 가운데)
    kx, ky, kw, kd, kh = 0.0, 0.0, 0.92, 0.6, 1.72
    B.put(B.box((kw, kd, kh), (kx, ky + kd / 2, kh / 2)), core, False)
    face_blocks(st, kx - kw / 2, kx + kw / 2, ky, 0.0, kh, bw=0.19, bh=0.115, skip=lambda x, z, hw: (abs(x) < 0.1 + hw * 0.4 and 1.08 < z < 1.42) or (abs(abs(x) - 0.3) < 0.06 + hw * 0.3 and 0.62 < z < 0.86))
    capa.box((kw + 0.12, kd + 0.12, 0.07), (kx, ky + kd / 2, kh + 0.03))
    for k in range(8): cb.box((0.07, 0.07, 0.09), (kx - 0.42 + k * 0.12, ky - 0.03, kh - 0.05)) if False else None
    merlons_line(mer, kx - kw / 2 - 0.06, kx + kw / 2 + 0.06, ky - 0.04, kh + 0.06, 6, (0.12, 0.08, 0.14)); merlons_line(mer, kx - kw / 2 - 0.06, kx + kw / 2 + 0.06, ky + kd + 0.04, kh + 0.06, 6, (0.12, 0.08, 0.14))
    for sx in (-1, 1):
        for k in range(3): mer.box((0.08, 0.12, 0.14), (kx + sx * (kw / 2 + 0.02), ky + 0.13 + k * 0.17, kh + 0.13))
    window(kx, ky - 0.035, 1.25, 0.15, 0.3); window(kx - 0.3, ky - 0.035, 0.74, 0.09, 0.2, sill=False); window(kx + 0.3, ky - 0.035, 0.74, 0.09, 0.2, sill=False)
    rf = [Acc(), Acc(), Acc()]      # 본채의 네모 뿔 지붕
    for i in range(5):
        t0 = i / 5; t1 = (i + 1) / 5; R0 = 0.56 * (1 - t0) ** 1.1 + 0.035; R1 = 0.56 * (1 - t1) ** 1.1 * 0.95
        rf[i % 3].cyl(R0, 0.15, (kx, ky + kd / 2, kh + 0.1 + 0.135 * i + 0.075), r2=max(R1, 0.012), n=4, rot=(0, 0, PI / 4), sc=(1, 0.72, 1))
    for a, c in zip(rf, slate): a.make(M(c, 0.6), bev=0.014)
    flagpole(kx, ky + kd / 2, kh + 0.78, 0.42, '#8f1f1f', 0.4, 0.22, r=0.016, trim=False)
    # 둥근 탑 넷 + 고깔 지붕
    for (cx, cy, rr, hh, rh) in ((-1.13, -0.6, 0.3, 1.2, 0.72), (1.13, -0.6, 0.3, 1.2, 0.72), (-1.1, 0.62, 0.27, 1.6, 0.74), (1.1, 0.62, 0.27, 1.6, 0.74)):
        stone_tower(cx, cy, rr, hh, r)
        B.put(B.cyl(rr + 0.05, 0.1, (cx, cy, hh + 0.01), verts=20, bev=0.015), cap, False)
        merlons_ring(mer, cx, cy, rr + 0.02, hh + 0.05, 9, (0.1, 0.07, 0.11))
        B.put(B.cyl(rr - 0.07, 0.2, (cx, cy, hh + 0.1), verts=16), M('#a49e91', 0.85), False)
        cone_roof(cx, cy, hh + 0.2, rr + 0.02, rh, slate, rows=5)
        arch_panel(0.07, 0.2, cx, cy - rr - 0.012, hh * 0.58, M('#16130f', 1.0), 0.03)
    for cx in (-1.13, 1.13): flagpole(cx, -0.6, 2.2, 0.3, '#8f1f1f', 0.3, 0.16, r=0.012, tail='flat', trim=False, rz=0.15)
    st.make(bev=0.014); mer.make(M('#b7b1a3', 0.85), bev=0.014); capa.make(cap, bev=0.014)
    # 문 앞 돌길 + 덤불
    pv = Multi(mats(('#a49e91', '#b7b1a3', '#8f8a80'), rough=0.9), r)
    for j in range(2):
        for k in range(4 - j): pv.pick().box((0.12, 0.085, 0.03), (-0.2 + 0.065 * j + k * 0.133 + r.uniform(-0.008, 0.008), -0.9 - j * 0.095, 0.012), (0, 0, r.uniform(-0.15, 0.15)))
    pv.make(bev=0.012)
    for i, (x, y, s) in enumerate(((-0.72, -0.86, 0.11), (-0.6, -0.9, 0.08), (0.7, -0.88, 0.1), (0.84, -0.84, 0.07))): blob(s, (x, y, s * 0.6), 40 + i, (1.2, 1, 0.8), tint=True, mat=G(0.42 + 0.05 * (i % 2)))
    W.finish('sp_lm_castle', OUT)

#>> helpers2
def rod(acc, p0, p1, r, n=6, r2=None):
    """두 점을 잇는 막대"""
    a = Vector(p0); b = Vector(p1); d = b - a; e = d.to_track_quat('Z', 'Y').to_euler()
    acc.cyl(r, d.length, tuple((a + b) / 2), r2=r2, n=n, rot=tuple(e)); return acc

def ring_mesh(rf, prof, ys=1.0, N=56, loc=(0, 0, 0), seed=0, amp=0.0):
    """고리꼴 둔덕 (못가의 모래 · 풀 둑). rf(a) = 못 가장자리의 반지름, prof = [(바깥으로, 높이) …]"""
    rr = random.Random(seed); bm = bmesh.new(); rings = []
    for i in range(N):
        a = 2 * PI * i / N; ring = []
        for k, (dr, z) in enumerate(prof):
            q = rf(a) + dr; zz = z * (1 + (rr.random() - 0.5) * 2 * amp) if 0 < k < len(prof) - 1 else z
            ring.append(bm.verts.new((q * math.cos(a), q * math.sin(a) * ys, zz)))
        rings.append(ring)
    for i in range(N):
        a = rings[i]; b = rings[(i + 1) % N]
        for k in range(len(prof) - 1): bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('ring'); bm.to_mesh(me); bm.free(); o = B.obj('ring', me); o.location = loc
    for p in me.polygons: p.use_smooth = True
    return o

def pool_pts(rf, ys=1.0, dr=0.0, N=56): return [((rf(2 * PI * i / N) + dr) * math.cos(2 * PI * i / N), (rf(2 * PI * i / N) + dr) * math.sin(2 * PI * i / N) * ys) for i in range(N)]

def water(rf, ys, z, col='#3aa2c4', shallow='#7fd3d6', loc=(0, 0, 0), dr=0.0, rough=0.1):
    o = B.extrude(pool_pts(rf, ys, dr + 0.03), 0.02, 0.004, 1, loc=(loc[0], loc[1], z - 0.006)); B.put(o, M(shallow, 0.2), False)
    o = B.extrude(pool_pts(rf, ys, dr - 0.07), 0.02, 0.004, 1, loc=(loc[0], loc[1], z)); B.put(o, M(col, rough, 0.0, Coat_Weight=1.0, Coat_Roughness=max(0.05, rough * 0.8)), False)
    return o

def ripple(x, y, z, R, col='#dff4f6', ys=0.75, th=0.008):
    o = B.torus(R, th, (x, y, z)); o.scale = (1, ys, 0.3); B.put(o, M(col, 0.3)); return o

def palm(x, y, h, seed, lean=(0.18, 0.0), fr=0.6, n=9, nuts=True):
    r = random.Random(seed); tr = Multi(mats(('#8c6c46', '#7b5d3b', '#9b7b52'), rough=0.85), r)
    k = max(6, int(h / 0.1)); pts = [Vector((x + lean[0] * h * (i / k) ** 2, y + lean[1] * h * (i / k) ** 2, h * i / k)) for i in range(k + 1)]
    for i in range(k):
        a, b = pts[i], pts[i + 1]; t = i / k; rad = 0.07 * (1 - 0.45 * t) + (0.025 if i == 0 else 0)
        e = (b - a).to_track_quat('Z', 'Y').to_euler(); tr.pick().cyl(rad * 0.88, (b - a).length * 1.1, tuple((a + b) / 2), r2=rad * 1.08, n=8, rot=tuple(e))
    tr.make(bev=0.008, ang=0.5)
    top = pts[-1]; bms = [bmesh.new(), bmesh.new(), bmesh.new()]
    for f in range(n):
        bm = bms[f % 3]; az = 2 * PI * f / n + r.uniform(-0.2, 0.2); L = fr * r.uniform(0.85, 1.12); lift = r.uniform(0.22, 0.42); Wd = 0.115 * fr / 0.6
        dx, dy = math.cos(az), math.sin(az); S = 9; prev = None
        for s in range(S + 1):
            t = s / S; d = L * t; z = L * (lift * 2 * t - (lift * 2 + 0.55) * t * t); w = Wd * math.sin(PI * (0.07 + 0.93 * t)) ** 0.7 * (1.0 if s % 2 == 0 else 0.7)
            c = top + Vector((dx * d, dy * d, z + 0.03)); l = c + Vector((-dy * w, dx * w, -0.4 * w)); rr = c + Vector((dy * w, -dx * w, -0.4 * w))
            cur = [bm.verts.new(l), bm.verts.new(c), bm.verts.new(rr)]
            if prev: bm.faces.new((prev[0], prev[1], cur[1], cur[0])); bm.faces.new((prev[1], prev[2], cur[2], cur[1]))
            prev = cur
    for bm, c in zip(bms, ('#4c9648', '#3d8440', '#5fa852')):
        me = bpy.data.meshes.new('frond'); bm.to_mesh(me); bm.free(); o = B.obj('frond', me); md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = 0.012; B.put(o, M(c, 0.7), False)
    B.put(B.sphere(0.07, tuple(top + Vector((0, 0, 0.0))), (1, 1, 0.8), 12), M('#6f5a34', 0.8))
    if nuts:
        for k2 in range(3): an = k2 * 2.1 + seed; B.put(B.sphere(0.042, (top.x + 0.06 * math.cos(an), top.y + 0.06 * math.sin(an) - 0.02, top.z - 0.07), seg=10), M('#5a3d22', 0.6))

def reeds(x, y, seed, n=8, h=0.42, spread=0.12, col=('#5c9a4a', '#4a8540'), cat=True, z=0.0):
    r = random.Random(seed); a = [Acc(), Acc()]; c = Acc()
    for i in range(n):
        px = x + r.uniform(-spread, spread); py = y + r.uniform(-spread, spread) * 0.6; hh = h * r.uniform(0.6, 1.1); lx = r.uniform(-0.1, 0.1); ly = r.uniform(-0.08, 0.04)
        rod(a[i % 2], (px, py, z), (px + lx, py + ly, z + hh), 0.014, 5, 0.003)
        if cat and i % 3 == 0:
            rod(c, (px + lx * 0.78, py + ly * 0.78, z + hh * 0.78), (px + lx * 1.02, py + ly * 1.02, z + hh * 1.02), 0.022, 7)
    a[0].make(M(col[0], 0.7), bev=0); a[1].make(M(col[1], 0.7), bev=0); c.make(M('#6b4426', 0.8), bev=0.008, smooth=True)

def ridge_tent(w, d, h, canvas='#dccdaa', stripe='#8f1f1f', nst=2):
    """맞배 천막 (용마루는 y 방향, 문은 남쪽). Grp 안에서 쓴다."""
    pts = [(-w / 2, 0), (-w * 0.21, h * 0.52), (0, h), (w * 0.21, h * 0.52), (w / 2, 0)]
    o = B.extrude(pts, d, 0.012, 2, rot=(PI / 2, 0, 0)); B.put(o, M(canvas, 0.85), False)
    st = Acc(); tr = Acc()
    for sx in (-1, 1):
        for (p, q) in ((pts[0], pts[1]), (pts[1], pts[2])):
            ax, az = sx * abs(p[0]), p[1]; bx, bz = sx * abs(q[0]), q[1]; ln = math.hypot(bx - ax, bz - az); ang = math.atan2(bz - az, bx - ax)
            for k in range(nst):
                yy = -d / 2 + d * (k + 0.5) / nst; st.box((ln + 0.01, d / nst * 0.42, 0.045), ((ax + bx) / 2, yy, (az + bz) / 2), (0, -ang, 0))
            tr.box((ln + 0.02, 0.035 + 0.004 * sx + (0.003 if p is pts[0] else 0), 0.03), ((ax + bx) / 2, -d / 2 - 0.004, (az + bz) / 2), (0, -ang, 0)); tr.box((ln + 0.02, 0.035 + 0.004 * sx + (0.003 if p is pts[0] else 0), 0.03), ((ax + bx) / 2, d / 2 + 0.004, (az + bz) / 2), (0, -ang, 0))
    st.make(M(stripe, 0.8), bev=0.004, seg=1); tr.make(M(stripe, 0.8), bev=0.006, seg=1)
    o = B.extrude([(-w * 0.17, 0), (w * 0.17, 0), (0, h * 0.74)], 0.02, 0.003, 1, loc=(0, -d / 2 - 0.006, 0), rot=(PI / 2, 0, 0)); B.put(o, M('#1d1410', 1.0), False)
    for sx in (-1, 1):      # 걷어 올린 문자락
        o = B.extrude([(sx * w * 0.17, 0), (sx * w * 0.27, 0), (sx * w * 0.05, h * 0.62), (0, h * 0.74)], 0.03, 0.006, 1, loc=(0, -d / 2 - 0.02, 0), rot=(PI / 2, 0, 0)); B.put(o, M('#efe3c4', 0.85), False)
    pl = Acc(); pl.cyl(0.018, h + 0.16, (0, -d / 2 - 0.045, (h + 0.16) / 2), n=7); pl.cyl(0.018, h + 0.1, (0, d / 2 + 0.03, (h + 0.1) / 2), n=7)
    for sx in (-1, 1):
        for yy in (-d * 0.3, d * 0.3):
            rod(pl, (sx * w * 0.36, yy, h * 0.3), (sx * (w / 2 + 0.13), yy, 0.0), 0.006, 4); pl.cyl(0.014, 0.09, (sx * (w / 2 + 0.13), yy, 0.035), n=5, rot=(0, sx * 0.4, 0))
    pl.make(M('#6b4a2c', 0.8), bev=0)
    B.put(B.sphere(0.032, (0, -d / 2 - 0.045, h + 0.17), seg=12), GOLD())

def round_tent(R, hw, hr, c1='#8f1f1f', c2='#e8dec2', n=12, sag=0.4):
    """둥근 막사: 줄무늬 벽 + 고깔 지붕 + 술 장식. 문은 남쪽."""
    wa = [Acc(), Acc()]; wd = 2 * R * math.tan(PI / n)
    for i in range(n):
        a = 2 * PI * i / n - PI / 2; wa[i % 2].box((wd + 0.004, 0.03, hw), ((R - 0.015) * math.cos(a), (R - 0.015) * math.sin(a), hw / 2), (0, 0, a + PI / 2))
    wa[0].make(M(c2, 0.85), bev=0.006, seg=1); wa[1].make(M(c1, 0.85), bev=0.006, seg=1)
    bms = [bmesh.new(), bmesh.new()]; Ro = R + 0.07; top = (0, 0, hw + hr)
    def P(a, q, z): return (q * math.cos(a), q * math.sin(a), z)
    for i in range(n):
        a0 = 2 * PI * (i - 0.5) / n - PI / 2; a1 = 2 * PI * (i + 0.5) / n - PI / 2; bm = bms[(i + 1) % 2]; bo = bms[i % 2]
        v = [bm.verts.new(p) for p in (P(a0, Ro, hw), P(a1, Ro, hw), P(a1, Ro * 0.5, hw + hr * sag), P(a0, Ro * 0.5, hw + hr * sag), top)]
        bm.faces.new((v[0], v[1], v[2], v[3])); bm.faces.new((v[3], v[2], v[4]))
        am = (a0 + a1) / 2; t = [bo.verts.new(p) for p in (P(a0, Ro, hw + 0.002), P(a1, Ro, hw + 0.002), P(am, Ro + 0.005, hw - 0.1))]; bo.faces.new(t)
    for bm, c in zip(bms, (c1, c2)):
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('tent'); bm.to_mesh(me); bm.free(); o = B.obj('tent', me)
        md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = 0.02; B.put(o, M(c, 0.85), False)
    B.put(B.cyl(Ro * 0.3, hw + hr * 0.5, (0, 0, (hw + hr * 0.5) / 2), verts=10), M(c1, 0.9), False)      # 속 (틈으로 뒤가 비치지 않게)
    B.put(B.sphere(0.05, (0, 0, hw + hr + 0.03), seg=14), GOLD()); B.put(B.cyl(0.014, 0.2, (0, 0, hw + hr + 0.14), verts=8, r2=0.003), GOLD())
    arch_panel(wd * 0.62, hw * 0.84, 0, -R - 0.004, 0, M('#1d1410', 1.0), 0.02)
    for sx in (-1, 1):
        o = B.extrude([(sx * wd * 0.31, 0), (sx * wd * 0.47, 0), (sx * wd * 0.36, hw * 0.8), (sx * wd * 0.05, hw * 0.84)], 0.03, 0.006, 1, loc=(0, -R - 0.02, 0), rot=(PI / 2, 0, 0)); B.put(o, GOLD() if False else M('#d9a84a', 0.6), False)

def column(cx, cy, h, rnd, rad=0.12, cols=STONE, cap=True, broken=False, base=True, n=12, z0=0.0, dh=0.24):
    """돌기둥: 받침 + 북 모양 돌을 쌓은 몸 + 머리. 각진 면이 세로 홈처럼 보인다."""
    mu = Multi(mats(cols), rnd); z = z0
    if base: mu.pick().box((rad * 2.7, rad * 2.7, 0.07), (cx, cy, z + 0.035)); mu.pick().cyl(rad * 1.25, 0.05, (cx, cy, z + 0.095), n=16); z += 0.12
    top = z0 + h - (0.15 if cap else 0)
    while z < top - 0.03:
        d = min(dh * rnd.uniform(0.85, 1.15), top - z)
        if top - z - d < 0.08: d = top - z
        t = (z - z0) / h; mu.pick().cyl(rad * (1 - 0.14 * t), d - 0.008, (cx + rnd.uniform(-0.007, 0.007), cy + rnd.uniform(-0.007, 0.007), z + d / 2), r2=rad * (1 - 0.14 * (t + d / h)), n=n, rot=(0, 0, rnd.random())); z += d
    if cap:
        mu.pick().cyl(rad * 0.9, 0.08, (cx, cy, z + 0.04), r2=rad * 1.32, n=16); mu.pick().box((rad * 2.9, rad * 2.9, 0.065), (cx, cy, z + 0.115))
    if broken: mu.pick().cyl(rad * 0.84, 0.12, (cx + 0.025, cy, z + 0.02), r2=rad * 0.5, n=n, rot=(0.4, 0.25, rnd.random()))
    mu.make(bev=0.012, ang=0.9); return z

def leaves(anchors, seed, n=10, s=0.04, spread=0.09, cols=('#4f8f45', '#3f7a3b', '#63a352')):
    """담쟁이 · 이끼: 작은 잎 무더기"""
    r = random.Random(seed); a = [Acc() for _ in cols]
    for (x, y, z) in anchors:
        for k in range(n):
            r.choice(a).ico(s * r.uniform(0.7, 1.3), (x + r.uniform(-spread, spread), y + r.uniform(-0.03, 0.02), z + r.uniform(-spread, spread)), (1, 0.55, 1), 1, (r.uniform(-0.5, 0.5), 0, r.uniform(0, 3)))
    for ac, c in zip(a, cols): ac.make(M(c, 0.75), bev=0.006, seg=1)

def brazier(x, y, z0=0.0, s=1.0, fire=True, cool=False, light=True):
    br = M('#6e4d2c', 0.4, 0.85); a = Acc()
    for k in range(3):
        an = k * 2 * PI / 3 + PI / 2; rod(a, (x + 0.11 * s * math.cos(an), y + 0.11 * s * math.sin(an), z0), (x + 0.03 * s * math.cos(an), y + 0.03 * s * math.sin(an), z0 + 0.3 * s), 0.014 * s, 6)
    a.make(br, bev=0)
    o = B.lathe([(0.0, 0.27 * s), (0.06 * s, 0.275 * s), (0.11 * s, 0.31 * s), (0.135 * s, 0.37 * s), (0.125 * s, 0.375 * s), (0.09 * s, 0.34 * s), (0.0, 0.33 * s)], 16, (x, y, z0)); B.put(o, br)
    B.put(B.torus(0.132 * s, 0.012 * s, (x, y, z0 + 0.372 * s)), GOLD())
    c = Acc(); rr = random.Random(int(x * 100) + 7)
    for k in range(6): c.ico(0.035 * s, (x + rr.uniform(-0.06, 0.06) * s, y + rr.uniform(-0.06, 0.06) * s, z0 + 0.36 * s), sub=1)
    c.make(E('#ff6a1a' if not cool else '#3a9cff', 1.6), bev=0)
    if fire: flame(x, y, z0 + 0.36 * s, 0.85 * s, light, cool)
#<< helpers2

#>> sp_lm_icecastle
# ───────── 3. 얼음 성 ─────────
def ice(h, e=0.1): return M(h, 0.22, 0.0, Coat_Weight=0.5, Emission_Color=hx(h), Emission_Strength=e)
def sp_lm_icecastle():
    begin(); r = random.Random(31)
    ICE = ('#9bcdea', '#84bce2', '#b4dff3', '#73aad6'); im = [ice(c) for c in ICE]
    snow = M('#e6eef8', 0.6); deep = ice('#5d9ccd'); sn = Acc(); dr = Acc(); spk = Acc(); led = Acc()
    def spire(cx, cy, rad, h, th, m=0, rz=0.0, n=6, band=True):
        a = Acc(); a.cyl(rad, h, (cx, cy, h / 2), r2=rad * 0.82, n=n, rot=(0, 0, rz)); a.make(im[m % 4], bev=0.02, ang=0.5)
        rt = rad * 0.82 + 0.045
        t = Acc(); t.cyl(rt, th, (cx, cy, h + th / 2), r2=0.004, n=n, rot=(0, 0, rz)); t.make(im[(m + 2) % 4], bev=0.014, ang=0.5)
        c = Acc(); c.cyl(rt * 0.52 + 0.012, th * 0.5 + 0.012, (cx, cy, h + th * 0.75 + 0.008), r2=0.004, n=n, rot=(0, 0, rz)); c.make(snow, bev=0.01, ang=0.5)
        led.cyl(rt + 0.02, 0.05, (cx, cy, h), n=n, rot=(0, 0, rz))
        if band: led.cyl(rad * 0.92 + 0.025, 0.045, (cx, cy, h * 0.52), n=n, rot=(0, 0, rz))
        for k in range(n):
            an = 2 * PI * (k + 0.5) / n + rz; sn.ico(0.055 * rad / 0.3 + 0.02, (cx + rt * 0.92 * math.cos(an), cy + rt * 0.92 * math.sin(an), h + 0.045), (1, 1, 0.6), 2, rnd=r, amp=0.12)
    # 가운데 큰 탑과 둘레의 탑들
    spire(0, 0.3, 0.46, 1.45, 1.25, 0, PI / 6)
    spire(-0.62, 0.42, 0.25, 1.35, 0.85, 1, 0.3); spire(0.62, 0.42, 0.25, 1.35, 0.85, 3, 0.1)
    spire(-1.08, -0.5, 0.28, 0.95, 0.8, 2, PI / 6); spire(1.08, -0.5, 0.28, 0.95, 0.8, 0, PI / 6)
    spire(-1.12, 0.5, 0.2, 1.05, 0.7, 3, 0.2, band=False); spire(1.12, 0.5, 0.2, 1.05, 0.7, 1, 0.5, band=False)
    spire(-0.3, -0.12, 0.17, 1.0, 0.6, 2, 0.0, band=False); spire(0.3, -0.12, 0.17, 1.0, 0.6, 1, 0.0, band=False)
    # 창
    for (x, y, z, w, h) in ((0, 0.3 - 0.44, 1.05, 0.13, 0.3), (-0.2, 0.3 - 0.36, 0.72, 0.07, 0.18), (0.2, 0.3 - 0.36, 0.72, 0.07, 0.18), (-1.08, -0.77, 0.62, 0.07, 0.18), (1.08, -0.77, 0.62, 0.07, 0.18)):
        arch_panel(w + 0.045, h + 0.045, x, y, z - h / 2 - 0.02, deep, 0.04); arch_panel(w, h, x, y - 0.015, z - h / 2, E('#e2f8ff', 1.5), 0.03)
    # 성벽 (얼음 벽돌) + 문루
    mu = Multi(im, r)
    for sx in (-1, 1):
        x0, x1 = (-0.9, -0.42) if sx < 0 else (0.42, 0.9)
        B.put(B.box((x1 - x0, 0.2, 0.6), ((x0 + x1) / 2, -0.52, 0.3)), deep, False); face_blocks(mu, x0, x1, -0.62, 0, 0.6, bw=0.19, bh=0.12)
        B.put(B.box((x1 - x0 + 0.03, 0.27, 0.06), ((x0 + x1) / 2, -0.52, 0.62), bev=0.025), snow, False)
        for k in range(3): spk.cyl(0.045, 0.2 + 0.05 * (k % 2), ((x0 + x1) / 2 + (k - 1) * 0.15, -0.52, 0.73 + 0.025 * (k % 2)), r2=0.004, n=5)
        for k in range(5): spk.cyl(0.02, 0.08 + 0.05 * r.random(), (x0 + 0.06 + k * 0.09, -0.665, 0.56), r2=0.003, n=5, rot=(PI, 0, 0))
    gy = -0.84
    B.put(B.box((0.84, 0.36, 1.02), (0, gy + 0.19, 0.51)), deep, False)
    ap = [(0.22, 0), (0.22, 0.4), (0.18, 0.56), (0.1, 0.7), (0, 0.8), (-0.1, 0.7), (-0.18, 0.56), (-0.22, 0.4), (-0.22, 0)]
    def in_arch(x, z, hw):
        ax = abs(x) - hw * 0.4
        return ax < 0.22 and z < (0.42 if ax > 0.2 else 0.84 - max(0.0, ax) * 1.75)
    face_blocks(mu, -0.42, 0.42, gy, 0, 1.02, bw=0.2, bh=0.127, skip=in_arch)
    o = B.extrude(ap, 0.05, 0.004, 1, loc=(0, gy + 0.02, 0), rot=(PI / 2, 0, 0)); B.put(o, M('#0a1a2c', 0.6), False)
    o = B.extrude([(x * 0.55, z * 0.6) for x, z in ap], 0.02, 0.003, 1, loc=(0, gy + 0.0, 0), rot=(PI / 2, 0, 0)); B.put(o, E('#2c6ea8', 0.9), False)      # 문 안의 푸른 빛
    for i in range(len(ap) - 1):
        (ax, az), (bx, bz) = ap[i], ap[i + 1]; ln = math.hypot(bx - ax, bz - az); an = math.atan2(bz - az, bx - ax)
        mu.pick().box((ln + 0.03, 0.1 + 0.008 * (i % 3), 0.085), ((ax + bx) / 2 * 1.2, gy - 0.012, (az + bz) / 2 + (0.04 if abs(ax + bx) < 0.3 else 0.0)), (0, -an, 0))
    mu.make(bev=0.016)
    B.put(B.box((0.92, 0.44, 0.08), (0, gy + 0.19, 1.05), bev=0.03), snow, False)
    for k in range(7): spk.cyl(0.022, 0.1 + 0.07 * r.random(), (-0.36 + k * 0.12, gy - 0.03, 0.97), r2=0.003, n=5, rot=(PI, 0, 0))
    for k in range(4): spk.cyl(0.055, 0.3 + 0.08 * (k % 2), (-0.33 + k * 0.22, gy + 0.19, 1.22 + 0.04 * (k % 2)), r2=0.004, n=5)
    spk.make(im[2], bev=0.006, seg=1, ang=0.5); led.make(deep, bev=0.012, ang=0.5)
    # 눈 더미 · 얼음 조각
    for (x, y, s) in ((-0.62, -0.74, 0.14), (0.66, -0.76, 0.12), (-1.36, -0.2, 0.13), (1.38, -0.1, 0.14), (-0.82, -0.86, 0.09), (0.86, -0.9, 0.08), (-1.3, -0.82, 0.1), (1.32, -0.8, 0.11), (0.0, 0.92, 0.16), (-0.7, 0.86, 0.13), (0.72, 0.88, 0.12)):
        dr.ico(s, (x, y, s * 0.3), (1.45, 1.1, 1.0), 2, rnd=r, amp=0.14); dr.ico(s * 0.62, (x + s * 0.95, y - 0.04, s * 0.2), (1.3, 1.0, 0.95), 2, rnd=r, amp=0.14); dr.ico(s * 0.5, (x - s * 0.8, y - 0.05, s * 0.15), (1.3, 1.0, 0.9), 2, rnd=r, amp=0.14)
    sn.make(snow, bev=0, smooth=True); dr.make(M('#d5deeb', 0.7), bev=0, smooth=True)
    for ob in bpy.context.scene.objects:
        if ob.type == 'MESH' and ob.data.materials and ob.name.startswith('acc') and not ob.modifiers and len(ob.data.polygons) > 300 and ob.data.polygons[0].use_smooth: B.subsurf(ob, 1)
    sh = Acc()
    for (x, y, s, t) in ((-1.42, -0.55, 0.22, 0.3), (1.44, -0.52, 0.2, -0.3), (-0.55, -0.92, 0.14, 0.4), (0.56, -0.94, 0.13, -0.35)): sh.cyl(0.05, s, (x, y, s / 2 - 0.01), r2=0.004, n=5, rot=(0, t, 0))
    sh.make(im[0], bev=0.006, seg=1, ang=0.5)
    flagpole(-0.62, 0.42, 2.2, 0.36, '#34489c', 0.34, 0.18, r=0.012, tail='flat', trim=False); flagpole(0.62, 0.42, 2.2, 0.36, '#34489c', 0.34, 0.18, r=0.012, tail='flat', trim=False)
    W.finish('sp_lm_icecastle', OUT)
#<< sp_lm_icecastle

#>> sp_lm_oasis
# ───────── 4. 사막 오아시스 ─────────
def sp_lm_oasis():
    begin(); r = random.Random(41)
    rf = lambda a: 0.66 * (1 + 0.1 * math.sin(2 * a + 0.6) + 0.06 * math.sin(3 * a + 1.0)); ys = 0.7
    o = ring_mesh(rf, [(-0.1, -0.02), (-0.02, 0.05), (0.07, 0.09), (0.2, 0.075), (0.34, 0.035), (0.44, 0.0)], ys, seed=4, amp=0.3); B.put(o, G(0.36)); W.tint(o)
    for i, (x, y, s) in enumerate(((-1.15, 0.5, 0.2), (1.2, 0.48, 0.18), (-0.2, 0.86, 0.2), (0.5, -0.8, 0.14), (-1.25, -0.5, 0.15))): blob(s, (x, y, 0.0), 50 + i, (1.6, 1.0, 0.35), 0.1, G(0.33 + 0.04 * (i % 3)), True)
    water(rf, ys, 0.05, loc=(0, 0, 0))
    ripple(-0.15, 0.05, 0.062, 0.14); ripple(0.22, -0.12, 0.062, 0.09); ripple(-0.15, 0.05, 0.062, 0.07)
    palm(-0.98, 0.2, 1.75, 1, (-0.1, 0.02), 0.6); palm(-0.5, 0.6, 2.2, 2, (0.12, 0.0), 0.66); palm(0.4, 0.66, 1.95, 3, (0.16, 0.0), 0.62); palm(1.02, 0.25, 1.45, 4, (0.14, 0.0), 0.56); palm(-1.15, -0.4, 1.0, 5, (-0.12, 0), 0.46, n=8, nuts=False)
    reeds(-0.62, -0.25, 1, 9, 0.46); reeds(0.5, 0.36, 2, 8, 0.42); reeds(0.05, 0.47, 3, 6, 0.36, cat=False); reeds(-0.36, -0.44, 4, 6, 0.3, cat=False)
    for i, (x, y, s) in enumerate(((0.3, -0.52, 0.09), (0.42, -0.56, 0.06), (-0.78, 0.0, 0.07), (0.74, 0.1, 0.06))): rock(s, (x, y, s * 0.45), 60 + i, (1.2, 1, 0.75), 1, 0.2, G(0.42 + 0.08 * (i % 2)), bev=0.012)
    with Grp((0.95, -0.52, 0.0), -0.12): ridge_tent(0.62, 0.56, 0.52)
    B.put(B.box((0.34, 0.22, 0.02), (0.42, -0.8, 0.05), (0, 0, 0.2), bev=0.004), M('#8f1f1f', 0.9), False); B.put(B.box((0.27, 0.15, 0.024), (0.42, -0.8, 0.05), (0, 0, 0.2), bev=0.004), M('#d0a04a', 0.9), False); B.put(B.box((0.19, 0.08, 0.028), (0.42, -0.8, 0.05), (0, 0, 0.2), bev=0.004), M('#2f5f8a', 0.9), False)
    for (x, y, s) in ((1.38, -0.75, 1.0), (1.3, -0.86, 0.75)):
        o = B.lathe([(0.0, 0.0), (0.04 * s, 0.0), (0.075 * s, 0.07 * s), (0.08 * s, 0.13 * s), (0.045 * s, 0.2 * s), (0.035 * s, 0.24 * s), (0.05 * s, 0.26 * s), (0.04 * s, 0.262 * s)], 14, (x, y, 0)); B.put(o, M('#b5653f', 0.6))
    # 물가의 꽃
    fa = Acc()
    for (x, y) in ((-0.3, -0.5), (-0.22, -0.53), (0.66, 0.28), (-0.74, 0.14)): fa.ico(0.028, (x, y, 0.1), sub=1)
    fa.make(M('#e86a8a', 0.6), bev=0)
    W.finish('sp_lm_oasis', OUT)
#<< sp_lm_oasis

#>> sp_lm_ruin
# ───────── 5. 옛 유적 ─────────
def sp_lm_ruin():
    begin(); r = random.Random(51)
    RS = ('#b7ab8e', '#a69a7f', '#93876e', '#c4b89b'); fl = Multi(mats(RS, rough=0.9), r)
    cracked = {(1, 0), (3, 2), (4, 1)}
    for i in range(6):
        for j in range(4):
            x = -1.22 + i * 0.49; y = -0.72 + j * 0.48
            if (i, j) in ((0, 0), (5, 3), (5, 0), (0, 3)) and r.random() < 0.8: continue
            if (i, j) in cracked:
                rz = r.uniform(-0.1, 0.1); k = r.uniform(-0.08, 0.08)
                for pts in ([(-0.22, -0.22), (k - 0.03, -0.22), (k + 0.05, -0.02), (k - 0.06, 0.22), (-0.22, 0.22)], [(k + 0.02, -0.22), (0.22, -0.22), (0.22, 0.22), (k - 0.01, 0.22), (k + 0.1, -0.02)]):
                    o = B.extrude(pts, 0.07, 0.01, 1, loc=(x, y, 0.035 + r.uniform(0, 0.015)), rot=(r.uniform(-0.05, 0.05), r.uniform(-0.05, 0.05), rz)); B.put(o, M(r.choice(RS), 0.9), False)
                continue
            fl.pick().box((0.45, 0.44, 0.07), (x + r.uniform(-0.01, 0.01), y + r.uniform(-0.01, 0.01), 0.035 + r.uniform(0, 0.018)), (r.uniform(-0.035, 0.035), r.uniform(-0.035, 0.035), r.uniform(-0.04, 0.04)))
    for k in range(4): fl.pick().box((0.4, 0.2, 0.06), (-0.62 + k * 0.42, -0.98, 0.02), (0, 0, r.uniform(-0.06, 0.06)))      # 앞 디딤돌
    fl.make(bev=0.016)
    # 뒤쪽 기둥 줄
    z1 = column(-1.0, 0.5, 1.72, r, 0.125, RS, z0=0.07); z2 = column(-0.36, 0.5, 1.72, r, 0.125, RS, z0=0.07)
    column(0.32, 0.5, 1.05, r, 0.125, RS, cap=False, broken=True, z0=0.07); column(0.98, 0.5, 1.72, r, 0.125, RS, z0=0.07)
    column(-1.02, -0.3, 0.62, r, 0.115, RS, cap=False, broken=True, z0=0.07); column(1.05, -0.2, 0.36, r, 0.115, RS, cap=False, broken=True, z0=0.07)
    en = Multi(mats(RS, rough=0.9), r)
    for k in range(3): en.pick().box((0.31, 0.3, 0.17), (-1.0 + k * 0.32, 0.5, 1.9), (0, 0, r.uniform(-0.02, 0.02)))      # 남은 들보
    en.pick().box((1.05, 0.36, 0.06), (-0.7, 0.5, 2.01), (0, 0.015, 0)); en.pick().box((0.34, 0.3, 0.17), (1.0, 0.5, 1.9), (0.0, 0.06, 0.1))
    # 쓰러진 기둥 토막
    for k in range(3): en.pick().cyl(0.115, 0.22, (0.74 + k * 0.245, -0.52 + k * 0.035, 0.185), n=12, rot=(0, PI / 2, 0.14))
    # 가운데의 무너진 아치문: 양쪽 문설주만 서 있고, 아치는 앞으로 쓰러져 바닥에 호를 그리며 누워 있다
    ay = -0.1
    for k in range(3): en.pick().box((0.27, 0.27, 0.27), (-0.52, ay, 0.205 + k * 0.275), (0, 0, r.uniform(-0.05, 0.05)))
    en.pick().box((0.34, 0.31, 0.06), (-0.52, ay, 0.925)); en.pick().box((0.21, 0.26, 0.2), (-0.46, ay, 1.05), (0, -0.35, 0)); en.pick().box((0.21, 0.26, 0.2), (-0.34, ay, 1.22), (0, -0.75, 0))
    for k in range(2): en.pick().box((0.27, 0.27, 0.27), (0.52, ay, 0.205 + k * 0.275), (0, 0, r.uniform(-0.06, 0.06)))
    en.pick().box((0.26, 0.26, 0.2), (0.55, ay, 0.71), (0.1, -0.16, 0.25))
    for k in range(7):
        a2 = PI * (1.08 + 0.84 * k / 6); q = 0.46 + r.uniform(-0.03, 0.03) + (0.1 if k == 4 else 0)
        en.pick().box((0.19, 0.2, 0.15), (0.03 + q * math.cos(a2), -0.36 + q * math.sin(a2) * 0.92, 0.15 + (0.03 if k % 3 == 0 else 0)), (r.uniform(-0.08, 0.08), r.uniform(-0.1, 0.1), a2 + PI / 2 + r.uniform(-0.12, 0.12)))
    en.make(bev=0.02, ang=0.9)
    # 담쟁이 · 이끼 · 돌 부스러기 · 풀
    leaves([(-0.6, ay - 0.15, 0.45), (-0.62, ay - 0.15, 0.75), (-0.5, ay - 0.15, 0.22)], 3, 8, 0.042, 0.08)
    leaves([(0.98, 0.36, 0.9), (1.04, 0.36, 1.25), (0.9, 0.36, 0.55), (0.98, 0.34, 1.6), (-1.0, 0.36, 0.4)], 4, 8, 0.04, 0.09)
    leaves([(-0.36, 0.34, 1.86), (-0.7, 0.33, 1.9)], 5, 7, 0.038, 0.1)
    ms = Acc()
    for (x, y, s) in ((-0.9, -0.62, 0.07), (0.1, 0.22, 0.08), (0.8, 0.1, 0.06), (1.1, -0.75, 0.06), (-0.75, 0.2, 0.06), (-0.98, -0.56, 0.045), (0.2, 0.28, 0.05)): ms.ico(s, (x, y, 0.082), (1.3, 1, 0.22), 2, rnd=r, amp=0.25)
    ms.make(M('#5f8f48', 0.9), bev=0, smooth=True)
    rb = Multi(mats(RS, rough=0.9), r)
    for k in range(12): rb.pick().ico(r.uniform(0.03, 0.07), (r.uniform(-1.3, 1.3), r.choice((-0.9, -0.5, 0.0, 0.3, 0.85)) + r.uniform(-0.06, 0.06), 0.1), (1, 1, 0.7), 1, rnd=r, amp=0.25)
    rb.make(bev=0.008)
    for i, (x, y) in enumerate(((-1.4, -0.75), (1.42, 0.7), (-1.38, 0.78), (1.4, -0.85), (-0.05, 0.92), (1.36, 0.1))): tuft(x, y, 1.2, i)
    W.finish('sp_lm_ruin', OUT)
#<< sp_lm_ruin

#>> sp_lm_temple
# ───────── 6. 작은 신전 ─────────
def sp_lm_temple():
    begin(); r = random.Random(61)
    MB = ('#e2dac8', '#d5cdba', '#c9c1ae', '#ebe4d3'); mb = M('#ddd5c2', 0.6); mb2 = M('#cbc3b0', 0.6)
    st = Multi(mats(MB, rough=0.6), r)
    for k, (w, d) in enumerate(((2.56, 1.66), (2.36, 1.46), (2.16, 1.26))):      # 세 단 받침 (돌을 이어 붙여)
        n = 8 - k; ww = w / n
        for i in range(n): st.pick().box((ww - 0.012, d, 0.1), (-w / 2 + ww * (i + 0.5), 0, 0.05 + 0.1 * k))
    st.make(bev=0.014)
    for x in (-0.9, -0.54, -0.18, 0.18, 0.54, 0.9): column(x, -0.48, 1.14, r, 0.085, MB, z0=0.3, dh=0.3)
    for sx in (-1, 1):
        for y in (-0.16, 0.16, 0.48): column(sx * 0.9, y, 1.14, r, 0.085, MB, z0=0.3, dh=0.3)
    # 안채 + 문
    B.put(B.box((1.4, 0.72, 1.14), (0, 0.1, 0.87), bev=0.01), M('#d2cab6', 0.7), False)
    B.put(B.box((0.38, 0.05, 0.86), (0, -0.265, 0.73), bev=0.008), GOLD(), False); B.put(B.box((0.29, 0.05, 0.78), (0, -0.275, 0.69)), M('#120e0b', 1.0), False)
    B.put(B.box((0.29, 0.04, 0.22), (0, -0.28, 0.97)), E('#ffb14a', 0.6), False)
    # 들보 · 띠 장식 · 처마
    B.put(B.box((2.06, 1.2, 0.12), (0, 0, 1.50), bev=0.012), mb, False); B.put(B.box((2.0, 1.14, 0.1), (0, 0, 1.61)), M('#3f5f86', 0.7), False)
    tg = Acc()
    for k in range(13): tg.box((0.085, 0.05, 0.1), (-0.96 + k * 0.16, -0.565, 1.61))
    tg.make(mb, bev=0.008)
    gd = Acc()
    for k in range(12): gd.cyl(0.026, 0.02, (-0.88 + k * 0.16, -0.578, 1.61), n=10, rot=(PI / 2, 0, 0))
    gd.make(GOLD(), bev=0.004, seg=1)
    B.put(B.box((2.2, 1.34, 0.055), (0, 0, 1.685), bev=0.014), mb, False)
    # 박공 (남쪽) + 금빛 해 장식
    pz = 1.71; ph = 0.4; hw = 1.08
    for y in (-0.6, 0.6):
        o = B.extrude([(-hw, 0), (hw, 0), (0, ph)], 0.1, 0.01, 1, loc=(0, y, pz), rot=(PI / 2, 0, 0)); B.put(o, mb, False)
    o = B.extrude([(-hw + 0.3, 0.05), (hw - 0.3, 0.05), (0, ph - 0.09)], 0.03, 0.004, 1, loc=(0, -0.65, pz), rot=(PI / 2, 0, 0)); B.put(o, M('#3f5f86', 0.7), False)
    B.put(B.cyl(0.085, 0.03, (0, -0.668, pz + 0.165), rot=(PI / 2, 0, 0), verts=20, bev=0.008), GOLD())
    ry = Acc()
    for k in range(9):
        an = PI * k / 8
        if abs(an - PI / 2) < 1.3: rod(ry, (0.11 * math.cos(an), -0.668, pz + 0.165 + 0.11 * math.sin(an) * 0.8), (0.2 * math.cos(an) * (1.6 if abs(an - PI / 2) > 0.6 else 1), -0.668, pz + 0.165 + 0.17 * math.sin(an) * 0.75), 0.012, 4, 0.003)
    ry.make(GOLD(), bev=0)
    ang = math.atan2(ph, hw); ln = math.hypot(hw, ph)
    rk = Acc()
    for sx in (-1, 1): rk.box((ln + 0.1, 0.16 + 0.006 * sx, 0.05), (sx * hw / 2, -0.62, pz + ph / 2 + 0.035), (0, sx * ang, 0))
    rk.make(mb, bev=0.012)
    with Grp((0, 0, pz + 0.02), PI / 2): gable_roof(1.26, hw * 2, ph, 0, ('#b55a3c', '#a34e34', '#c26a47'), over=0.03, rows=7, rnd=r, thick=0.045)
    for (x, z) in ((0, pz + ph + 0.1), (-hw - 0.02, pz + 0.06), (hw + 0.02, pz + 0.06)):      # 지붕 끝 장식
        B.put(B.sphere(0.05, (x, -0.62, z + 0.02), seg=14), GOLD()); B.put(B.cyl(0.03, 0.12, (x, -0.62, z + 0.1), verts=8, r2=0.004), GOLD())
    # 화로 둘 · 화분
    brazier(-0.72, -0.9, 0.0, 1.0); brazier(0.72, -0.9, 0.0, 1.0)
    for sx in (-1, 1):
        B.put(B.box((0.2, 0.2, 0.3), (sx * 1.18, -0.72, 0.15 + 0.0), bev=0.02), mb2, False); blob(0.13, (sx * 1.18, -0.72, 0.4), 70 + sx, (1, 1, 0.9), 0.2, M('#4f8f45', 0.8))
    W.finish('sp_lm_temple', OUT)
#<< sp_lm_temple

#>> sp_lm_volcano
# ───────── 7. 화산 ─────────
def sp_lm_volcano():
    begin(); r = random.Random(71)
    N = 44; RG = 13; H = 2.05; Rb = 1.42; Rt = 0.4; ys = 0.7; ph = [r.uniform(0, 6.28) for _ in range(6)]
    def rad(t, a):
        base = Rt + (Rb - Rt) * (1 - t) ** 1.4
        return base * (1 + (0.1 * math.sin(5 * a + ph[0]) + 0.06 * math.sin(8 * a + ph[1]) + 0.035 * math.sin(13 * a + ph[2] + 3 * t)) * (1 - 0.6 * t))
    def P(t, a, off=0.0):
        q = rad(t, a) + off; return Vector((q * math.cos(a), q * math.sin(a) * ys, H * t + (0.05 * math.sin(3 * a + ph[3]) + 0.03 * math.sin(7 * a + ph[4])) * t ** 6))
    bm = bmesh.new(); rings = []
    for j in range(RG + 1):
        t = (j / RG) ** 0.85; ring = []
        for i in range(N):
            a = 2 * PI * (i + 0.5 * (j % 2)) / N; p = P(t, a)
            if 0 < j < RG: p += Vector((r.uniform(-0.02, 0.02), r.uniform(-0.02, 0.02), r.uniform(-0.025, 0.025)))
            ring.append(bm.verts.new(p))
        rings.append(ring)
    for j in range(RG):
        t = j / RG
        for i in range(N):
            a, b, c, d = rings[j][i], rings[j][(i + 1) % N], rings[j + 1][(i + 1) % N], rings[j + 1][i]
            if j % 2: f1 = bm.faces.new((a, b, d)); f2 = bm.faces.new((b, c, d))
            else: f1 = bm.faces.new((a, b, c)); f2 = bm.faces.new((a, c, d))
            for f in (f1, f2): f.material_index = min(3, max(0, int(t * 3.2 + r.uniform(-0.35, 0.35))))
    # 분화구 안벽
    inner = [bm.verts.new((v.co.x * 0.72, v.co.y * 0.72, H - 0.16)) for v in rings[RG]]
    for i in range(N): f = bm.faces.new((rings[RG][i], rings[RG][(i + 1) % N], inner[(i + 1) % N], inner[i])); f.material_index = 3
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('cone'); bm.to_mesh(me); bm.free(); o = B.obj('cone', me)
    for v in (0.5, 0.42, 0.34, 0.24): me.materials.append(G(v, 0.9))
    W.tint(o)
    # 용암 못
    B.put(B.cyl(Rt * 0.78, 0.03, (0, 0, H - 0.13), verts=28), E('#ff6a14', 2.6)); bpy.context.object.scale = (1, ys, 1)
    lv = B.sphere(Rt * 0.42, (0.02, -0.01, H - 0.125), (1, ys, 0.12), 20); B.put(lv, E('#ffd060', 3.2))
    for k in range(4): an = k * 1.7 + 0.4; o = B.sphere(0.05, (Rt * 0.5 * math.cos(an), Rt * 0.5 * ys * math.sin(an), H - 0.118), (1.4, 0.8, 0.2), 10); B.put(o, E('#8a1c08', 0.8))
    d = bpy.data.lights.new('lv', 'POINT'); d.specular_factor = 0.0; d.energy = 30; d.color = (1.0, 0.45, 0.15); d.shadow_soft_size = 0.2; lo = bpy.data.objects.new('lv', d); bpy.context.scene.collection.objects.link(lo); lo.location = (0, 0, H + 0.1)
    # 흘러내리는 용암 줄기
    def streak(a0, t_end, w0, w1, wig, seedk):
        for (wk, off, mat) in ((1.5, 0.03, E('#5a1206', 0.7)), (1.0, 0.042, E('#ff6a12', 2.4)), (0.4, 0.052, E('#ffc94a', 3.2))):
            b2 = bmesh.new(); prev = None; S = 22
            for s in range(S + 1):
                u = s / S; t = 1.0 - (1.0 - t_end) * u; a = a0 + wig * math.sin(5.0 * u + seedk) * u; w = (w0 + (w1 - w0) * u ** 1.5) * wk * (1 + 0.3 * math.sin(11 * u + seedk) + 0.15 * math.sin(23 * u + seedk * 2))
                if wk < 1: w *= (1 - u * 0.7)
                q = rad(t, a); da = w / 2 / max(q, 0.2); l = P(t, a - da, off); rr = P(t, a + da, off); c = P(t, a, off + 0.02)
                if s == 0: l.z += 0.03; rr.z += 0.03; c.z += 0.03
                cur = [b2.verts.new(l), b2.verts.new(c), b2.verts.new(rr)]
                if prev: b2.faces.new((prev[0], prev[1], cur[1], cur[0])); b2.faces.new((prev[1], prev[2], cur[2], cur[1]))
                prev = cur
            m2 = bpy.data.meshes.new('lava'); b2.to_mesh(m2); b2.free(); so = B.obj('lava', m2); md = so.modifiers.new('s', 'SOLIDIFY'); md.thickness = 0.03; md.offset = -1; B.put(so, mat, True)
        t = t_end; a = a0 + wig * math.sin(5.0 + seedk); p = P(t, a, 0.03)
        B.put(B.sphere(w1 * 1.0, tuple(p), (1.3, 1.0, 0.4), 12), E('#ff6a12', 2.4)); B.put(B.sphere(w1 * 1.35, tuple(p), (1.3, 1.0, 0.3), 12), E('#5a1206', 0.7))
    streak(-PI / 2 - 0.55, 0.36, 0.045, 0.08, 0.3, 1.0); streak(-PI / 2 + 0.1, 0.12, 0.055, 0.11, 0.26, 2.3); streak(-PI / 2 + 0.8, 0.5, 0.04, 0.07, 0.24, 4.0); streak(-PI / 2 + 0.34, 0.62, 0.03, 0.05, 0.2, 0.3)
    # 기슭의 바위 · 식은 용암 덩이
    for i, (x, y, s) in enumerate(((-1.25, -0.6, 0.16), (-0.95, -0.82, 0.1), (1.2, -0.65, 0.17), (0.85, -0.86, 0.09), (-0.5, -0.92, 0.08), (1.42, -0.2, 0.1), (-1.44, -0.1, 0.11), (0.45, -0.9, 0.07))):
        rock(s, (x, y, s * 0.5), 80 + i, (1.15, 1, 0.9), 1, 0.22, G(0.36 + 0.07 * (i % 3)), bev=0.014)
    em = Acc()
    for k in range(7): em.ico(r.uniform(0.012, 0.022), (r.uniform(-0.3, 0.3), r.uniform(-0.1, 0.1), H + r.uniform(0.08, 0.5)), sub=1)
    em.make(E('#ffb030', 3.0), bev=0)
    # 연기
    sm = [('#7d7772', 0.17, (0.04, 0.02, H + 0.14)), ('#948e88', 0.2, (0.16, 0.04, H + 0.33)), ('#aba59e', 0.17, (0.02, 0.05, H + 0.47)), ('#bfb9b1', 0.21, (0.26, 0.06, H + 0.55)), ('#d2ccc4', 0.14, (0.44, 0.06, H + 0.68)), ('#cbc5bd', 0.11, (0.1, 0.06, H + 0.68))]
    for i, (c, s, p) in enumerate(sm): blob(s, p, 90 + i, (1.1, 0.9, 0.9), 0.1, M(c, 1.0), sub=3)
    W.finish('sp_lm_volcano', OUT)
#<< sp_lm_volcano

#>> sp_lm_camp
# ───────── 8. 군영 ─────────
def campfire(x, y, s=1.0, pot=False, rnd=None):
    rnd = rnd or random.Random(3); st = Multi(mats(('#8a857c', '#77726a', '#9a958b'), rough=0.9), rnd)
    for k in range(8): an = k * PI / 4 + 0.2; st.pick().ico(0.055 * s, (x + 0.17 * s * math.cos(an), y + 0.17 * s * math.sin(an), 0.03 * s), (1, 1, 0.75), 1, rnd=rnd, amp=0.2, rot=(0, 0, an))
    st.make(bev=0.01)
    lg = Acc()
    for k in range(4): an = k * PI / 2 + 0.5; rod(lg, (x + 0.14 * s * math.cos(an), y + 0.14 * s * math.sin(an), 0.02), (x - 0.03 * s * math.cos(an), y - 0.03 * s * math.sin(an), 0.16 * s), 0.028 * s, 7)
    lg.make(M('#4a2f1c', 0.9), bev=0)
    B.put(B.cyl(0.12 * s, 0.02, (x, y, 0.012), verts=12), E('#ff5a14', 1.2))
    flame(x, y, 0.07 * s, 1.0 * s)
    if pot:
        tp = Acc()
        for k in range(3): an = k * 2 * PI / 3 + PI / 6; rod(tp, (x + 0.24 * s * math.cos(an), y + 0.24 * s * math.sin(an), 0), (x, y, 0.56 * s), 0.012, 5)
        tp.make(M('#3b3e46', 0.5), bev=0)

def shield(x, y, z, R=0.12, col='#8f1f1f', rot=(PI / 2 - 0.35, 0, 0)):
    with Grp((x, y, z), rot=rot):
        B.put(B.cyl(R, 0.03, (0, 0, 0), verts=20, bev=0.008), M(col, 0.6)); B.put(B.torus(R * 0.96, 0.012, (0, 0, 0.012)), GOLD()); B.put(B.sphere(R * 0.3, (0, 0, 0.02), (1, 1, 0.6), 12), GOLD())

def sp_lm_camp():
    begin(); r = random.Random(81)
    with Grp((-0.5, 0.38, 0)): round_tent(0.52, 0.5, 0.62)
    flagpole(-0.5, 0.38, 1.3, 0.3, '#8f1f1f', 0.3, 0.15, r=0.012, tail='flat', trim=False)
    with Grp((0.72, 0.42, 0), -0.1): ridge_tent(0.78, 0.74, 0.6, stripe='#2f4f8f', nst=3)
    campfire(0.08, -0.42, 1.0, rnd=r)
    lg = Acc(); lg.cyl(0.06, 0.36, (-0.36, -0.52, 0.06), n=9, rot=(0, PI / 2, 0.5)); lg.cyl(0.06, 0.34, (0.42, -0.72, 0.06), n=9, rot=(0, PI / 2, -0.9)); lg.make(M('#74492a', 0.85), bev=0.01, ang=0.9)
    # 무기 거치대
    with Grp((1.02, -0.5, 0), -0.08):
        fr = Acc()
        for sx in (-1, 1):
            rod(fr, (sx * 0.26, -0.1, 0), (sx * 0.26, 0.02, 0.56), 0.02, 6); rod(fr, (sx * 0.26, 0.14, 0), (sx * 0.26, 0.02, 0.56), 0.02, 6)
        fr.cyl(0.018, 0.62, (0, 0.02, 0.55), n=6, rot=(0, PI / 2, 0)); fr.cyl(0.016, 0.56, (0, -0.045, 0.24), n=6, rot=(0, PI / 2, 0))
        fr.make(M('#74492a', 0.85), bev=0)
        sp = Acc(); tip = Acc()
        for k, x in enumerate((-0.16, -0.04, 0.1)):
            rod(sp, (x, -0.16, 0.0), (x, 0.0, 0.86 + 0.05 * (k % 2)), 0.012, 6); rod(tip, (x, 0.0, 0.86 + 0.05 * (k % 2)), (x, 0.022, 0.99 + 0.05 * (k % 2)), 0.022, 4, 0.002)
        sp.make(M('#9c6c42', 0.8), bev=0); tip.make(B.steel(0.35), bev=0)
        sw = Acc(); rod(sw, (0.2, -0.14, 0.02), (0.2, -0.03, 0.5), 0.016, 4, 0.01); sw.make(B.steel(0.3), bev=0)
        g = Acc(); g.box((0.1, 0.02, 0.02), (0.2, -0.03, 0.5)); rod(g, (0.2, -0.03, 0.5), (0.2, -0.008, 0.6), 0.012, 6); g.make(GOLD(), bev=0)
        shield(-0.1, -0.2, 0.13, 0.13, '#8f1f1f'); shield(0.14, -0.22, 0.12, 0.115, '#2f4f8f')
    # 군기
    px, py = -1.22, -0.6
    B.put(B.cyl(0.026, 2.2, (px, py, 1.1), verts=10), M('#6b4a2c', 0.75)); B.put(B.cyl(0.018, 0.56, (px, py - 0.03, 2.05), rot=(0, PI / 2, 0), verts=8), M('#6b4a2c', 0.75))
    B.put(B.sphere(0.05, (px, py, 2.24), seg=14), GOLD()); B.put(B.cyl(0.03, 0.14, (px, py, 2.34), verts=8, r2=0.003), GOLD())
    hang_banner(px, py - 0.05, 2.04, 0.46, 0.92, '#8f1f1f', bar=False)
    for sx in (-1, 1): B.put(B.sphere(0.03, (px + sx * 0.29, py - 0.03, 2.05), seg=10), GOLD())
    st = Acc()
    for k in range(6): st.ico(0.05, (px + 0.08 * math.cos(k), py + 0.08 * math.sin(k), 0.02), (1, 1, 0.7), 1, rnd=r, amp=0.2)
    st.make(M('#8a857c', 0.9), bev=0.008)
    crate(-1.22, 0.3, 0, 0.2, 0.2); crate(-1.26, 0.1, 0, 0.16, -0.3); barrel(-0.02, 0.5); barrel(0.14, 0.42, s=0.9); crate(1.3, 0.1, 0, 0.18, 0.4)
    for i, (x, y) in enumerate(((-1.4, -0.85), (1.42, -0.9), (-0.3, -0.92), (1.4, 0.75), (-1.42, 0.7), (0.5, -0.95))): tuft(x, y, 1.2, 20 + i, G(0.45))
    W.finish('sp_lm_camp', OUT)
#<< sp_lm_camp

#>> sp_lm_village
# ───────── 9. 마을 ─────────
def cottage(w, d, h, roof, rnd, rise=0.4, chimney=True, plaster='#eadcc0', timber='#6b4628', shut='#3f6a8a', doorx=-0.12):
    """작은 집 (가운데가 원점, 앞이 -y, 용마루는 x). Grp 으로 놓는다."""
    mu = Multi(mats(STONE), rnd); face_blocks(mu, -w / 2 - 0.015, w / 2 + 0.015, -d / 2 - 0.004, 0, 0.11, bw=0.12, bh=0.055, dep=0.05, gap=0.008); mu.make(bev=0.008)
    B.put(B.box((w, d, h), (0, 0, h / 2), bev=0.008), M(plaster, 0.85), False)
    tb = Acc(); fy = -d / 2 - 0.008
    for sx in (-1, 1): tb.box((0.05, 0.05, h - 0.1), (sx * (w / 2 - 0.02), fy, 0.1 + (h - 0.1) / 2))
    tb.box((w + 0.02, 0.062, 0.05), (0, fy, h - 0.02)); tb.box((w, 0.056, 0.04), (0, fy, 0.125))
    tb.box((0.045, 0.04, h - 0.12), (doorx + 0.13, fy, 0.11 + (h - 0.12) / 2)); tb.box((0.045, 0.04, h - 0.12), (doorx - 0.13, fy, 0.11 + (h - 0.12) / 2))
    rod(tb, (w / 2 - 0.04, fy, 0.14), (w / 2 - 0.2, fy, h - 0.04), 0.02, 4); rod(tb, (-w / 2 + 0.04, fy, 0.14), (-w / 2 + 0.16, fy, h - 0.04), 0.02, 4)
    tb.make(M(timber, 0.8), bev=0.006, seg=1)
    plank_door(doorx, fy - 0.01, 0.02, 0.2, min(0.42, h - 0.1), rnd=rnd)
    wx = doorx + 0.13 + (w / 2 - doorx - 0.13) / 2 - 0.01
    window(wx, fy + 0.0, h * 0.58, 0.12, 0.15, arch=False, shut=shut, frame=timber)
    fb = Acc(); fb.box((0.2, 0.05, 0.04), (wx, fy - 0.045, h * 0.58 - 0.115)); fb.make(M('#7a4f2d', 0.8), bev=0.006, seg=1)
    fl = Acc()
    for k in range(4): fl.ico(0.022, (wx - 0.07 + k * 0.047, fy - 0.05, h * 0.58 - 0.08), sub=1)
    fl.make(M(('#d9506a', '#e8b23a', '#d9506a')[int(w * 10) % 3], 0.6), bev=0)
    gable_ends(w, d, rise, h, M(plaster, 0.85)); gable_roof(w, d, rise, h, roof, over=0.06, rows=4, rnd=rnd)
    if chimney:
        ch = Multi(mats(STONE), rnd); cx, cy = w * 0.27, d * 0.16
        for k in range(5): ch.pick().box((0.14, 0.14, 0.085), (cx + rnd.uniform(-0.004, 0.004), cy, h + 0.12 + k * 0.088))
        ch.make(bev=0.01); B.put(B.box((0.18, 0.18, 0.035), (cx, cy, h + 0.12 + 5 * 0.088 - 0.03), bev=0.008), M('#857f75', 0.85), False); B.put(B.box((0.08, 0.08, 0.02), (cx, cy, h + 0.12 + 5 * 0.088 - 0.008)), M('#1a1512', 1.0), False)

def round_tree(x, y, s=1.0, seed=0, gv=0.42):
    B.put(B.cyl(0.07 * s, 0.5 * s, (x, y, 0.25 * s), verts=9, r2=0.05 * s), M('#6b4628', 0.85), False)
    for i, (rr, dx, dy, dz) in enumerate(((0.3, 0, 0, 0.72), (0.2, -0.2, -0.04, 0.6), (0.2, 0.2, 0.0, 0.62), (0.18, 0.02, -0.1, 0.95), (0.16, -0.1, -0.16, 0.74))):
        blob(rr * s, (x + dx * s, y + dy * s, dz * s), seed + i, (1, 1, 0.9), 0.2, G(gv + 0.05 * (i % 3) - 0.03), True)

def sp_lm_village():
    begin(); r = random.Random(91)
    with Grp((-0.82, 0.42, 0), 0.1): cottage(0.86, 0.5, 0.62, ('#b55a3c', '#a34e34', '#c26a47'), r, rise=0.3)
    with Grp((0.78, 0.46, 0), -0.08): cottage(0.9, 0.52, 0.74, ('#4f6d8c', '#46617e', '#5d7e9e'), r, rise=0.34, shut='#8f3a2a', doorx=0.1)
    with Grp((0.92, -0.42, 0), -0.2): cottage(0.74, 0.46, 0.56, ('#6f8a4a', '#627c40', '#7d9856'), r, rise=0.28, shut='#b0702a', chimney=False, doorx=-0.14)
    # 우물
    wx, wy = -0.52, -0.48
    mu = Multi(mats(STONE), r); ring_blocks(mu, wx, wy, 0.19, 0, 0.22, 9, 0.075, 0.07, front_only=False); mu.make(bev=0.012)
    B.put(B.cyl(0.2, 0.035, (wx, wy, 0.235), verts=18, bev=0.008), M('#b6b0a2', 0.85), False); B.put(B.cyl(0.13, 0.03, (wx, wy, 0.245), verts=16), M('#17344a', 0.15), False)
    ps = Acc()
    for sx in (-1, 1): ps.box((0.045, 0.045, 0.62), (wx + sx * 0.19, wy, 0.31))
    ps.cyl(0.02, 0.44, (wx, wy, 0.5), n=7, rot=(0, PI / 2, 0)); ps.make(M('#6b4628', 0.8), bev=0.008)
    with Grp((wx, wy, 0.6)): gable_roof(0.5, 0.36, 0.17, 0, ('#b55a3c', '#a34e34', '#c26a47'), over=0.03, rows=3, rnd=r, thick=0.035)
    B.put(B.cyl(0.006, 0.2, (wx + 0.03, wy, 0.4), verts=5), M('#c9b07a', 0.9), False)
    B.put(B.cyl(0.04, 0.07, (wx + 0.03, wy, 0.29), verts=10, r2=0.05, bev=0.006), M('#8b5d37', 0.8), False)
    # 울타리 · 건초 · 통 · 길돌 · 나무 · 덤불
    fc = Acc()
    for k in range(4): fc.box((0.04, 0.04, 0.24), (-1.42 + k * 0.2, -0.82, 0.12))
    fc.box((0.66, 0.025, 0.035), (-1.12, -0.83, 0.18)); fc.box((0.66, 0.025, 0.035), (-1.12, -0.83, 0.09))
    for k in range(3): fc.box((0.04, 0.04, 0.24), (-1.42, -0.82 + (k + 1) * 0.22, 0.12))
    fc.box((0.025, 0.7, 0.035), (-1.43, -0.5, 0.18)); fc.box((0.025, 0.7, 0.035), (-1.43, -0.5, 0.09))
    fc.make(M('#8b5d37', 0.85), bev=0.006)
    hay = B.lathe([(0, 0), (0.15, 0.0), (0.17, 0.08), (0.14, 0.2), (0.07, 0.3), (0, 0.33)], 12, (-1.1, -0.38, 0)); B.put(hay, M('#d2ad52', 0.9)); B.put(B.torus(0.165, 0.012, (-1.1, -0.38, 0.1)), M('#8b5d37', 0.8))
    barrel(0.3, 0.12); barrel(-0.26, 0.2, s=0.9); crate(0.42, -0.62, 0, 0.16, 0.3)
    pv = Multi(mats(('#989285', '#aaa497', '#857f75'), rough=0.9), r)
    for k in range(7): pv.pick().ico(0.06, (0.02 + 0.07 * math.sin(k * 1.3), -0.95 + k * 0.16, 0.0), (1.25, 0.9, 0.28), 1, rnd=r, amp=0.12, rot=(0, 0, r.random()))
    pv.make(bev=0.008)
    round_tree(0.0, 0.72, 1.15, 5); round_tree(-1.4, 0.2, 0.75, 9)
    for i, (x, y, s) in enumerate(((1.38, 0.12, 0.1), (-0.2, -0.86, 0.08), (0.34, 0.86, 0.09), (1.42, -0.8, 0.09), (-0.32, 0.5, 0.08))): blob(s, (x, y, s * 0.55), 30 + i, (1.2, 1, 0.8), 0.2, G(0.4 + 0.05 * (i % 2)), True)
    W.finish('sp_lm_village', OUT)
#<< sp_lm_village

#>> sp_lm_cave
# ───────── 10. 동굴 입구 ─────────
def torch_post(x, y, h=0.6, s=1.0, cool=False):
    B.put(B.cyl(0.028 * s, h, (x, y, h / 2), verts=8, r2=0.022 * s), M('#6b4628', 0.85), False)
    o = B.lathe([(0.025 * s, h - 0.02), (0.06 * s, h + 0.02), (0.07 * s, h + 0.08), (0.055 * s, h + 0.085), (0.03 * s, h + 0.04)], 10, (x, y, 0)); B.put(o, IRON())
    for zz in (h * 0.35, h * 0.8): B.put(B.torus(0.03 * s, 0.008, (x, y, zz)), IRON())
    flame(x, y, h + 0.05, 0.7 * s, True, cool)

def sp_lm_cave():
    begin(); r = random.Random(101)
    rock(0.82, (0.0, 0.4, 0.55), 3, (1.6, 0.75, 1.35), 2, 0.2, G(0.44), bev=0.03, rz=0.3)
    rock(0.5, (-0.86, -0.1, 0.4), 4, (0.95, 1.0, 1.5), 2, 0.22, G(0.5), bev=0.03, rz=1.0)
    rock(0.52, (0.9, -0.08, 0.42), 5, (0.95, 0.95, 1.45), 2, 0.22, G(0.47), bev=0.03, rz=2.2)
    rock(0.44, (0.02, -0.16, 1.3), 6, (1.95, 0.95, 0.6), 2, 0.2, G(0.52), bev=0.03, rz=0.0)
    rock(0.4, (-0.45, 0.32, 1.66), 7, (1.1, 0.9, 0.95), 2, 0.22, G(0.5), bev=0.025)
    rock(0.32, (0.6, 0.4, 1.56), 8, (1.1, 0.9, 1.0), 2, 0.22, G(0.42), bev=0.025)
    rock(0.3, (-1.25, 0.3, 0.2), 9, (1.0, 1, 0.9), 2, 0.22, G(0.46), bev=0.02); rock(0.28, (1.28, 0.32, 0.2), 10, (1.0, 1, 1.0), 2, 0.22, G(0.5), bev=0.02)
    rock(0.2, (-1.25, -0.45, 0.12), 11, (1.1, 1, 0.8), 1, 0.22, G(0.52), bev=0.016); rock(0.16, (1.3, -0.5, 0.1), 12, (1.2, 1, 0.8), 1, 0.22, G(0.45), bev=0.016)
    # 굴 안의 어둠
    B.put(B.sphere(0.5, (0.0, 0.02, 0.0), (1.1, 0.9, 2.1), 24), M('#040404', 1.0))
    B.put(B.box((1.1, 0.5, 1.2), (0, 0.3, 0.6)), M('#040404', 1.0), False)
    # 이빨 같은 종유석
    st = Acc()
    for k, (x, ln) in enumerate(((-0.22, 0.16), (-0.06, 0.1), (0.12, 0.19), (0.27, 0.11))): st.cyl(0.05, ln * 1.2, (x * 1.3, -0.4, 1.1 - ln * 0.6), r2=0.004, n=6, rot=(PI, 0, 0))
    st.make(G(0.58), bev=0.006, seg=1, tint=True, ang=0.5)
    # 문턱 돌 · 자갈
    for i, (x, y, s) in enumerate(((-0.3, -0.72, 0.09), (0.34, -0.7, 0.08), (-0.52, -0.84, 0.06), (0.02, -0.92, 0.05), (0.75, -0.8, 0.07), (-0.95, -0.82, 0.07))): rock(s, (x, y, s * 0.4), 110 + i, (1.3, 1, 0.7), 1, 0.2, G(0.44 + 0.06 * (i % 3)), bev=0.012)
    # 횃불 · 뼈 · 이끼 · 풀
    torch_post(0.6, -0.7, 0.66); torch_post(-0.62, -0.68, 0.56, 0.9)
    bn = Acc(); rod(bn, (-0.14, -0.84, 0.02), (0.02, -0.78, 0.02), 0.014, 6); rod(bn, (-0.1, -0.76, 0.02), (-0.02, -0.88, 0.025), 0.013, 6)
    bn.ico(0.022, (-0.14, -0.84, 0.02), sub=1); bn.ico(0.022, (0.02, -0.78, 0.02), sub=1); bn.ico(0.045, (0.16, -0.86, 0.035), (1, 0.9, 0.85), 2)
    bn.make(M('#e6dfcc', 0.7), bev=0, smooth=True)
    leaves([(-0.62, -0.5, 0.95), (-0.7, -0.52, 0.7), (0.3, -0.56, 1.42), (0.75, -0.45, 1.0)], 9, 7, 0.04, 0.1, ('#5f8f48', '#4f7c3e', '#70a055'))
    for i, (x, y) in enumerate(((-1.42, -0.7), (1.42, -0.2), (-0.8, -0.95), (1.0, -0.92), (-1.45, 0.0))): tuft(x, y, 1.2, 40 + i, G(0.5))
    W.finish('sp_lm_cave', OUT)
#<< sp_lm_cave

#>> sp_lm_tower
# ───────── 11. 마법사의 탑 ─────────
def sp_lm_tower():
    begin(); r = random.Random(111)
    cx, cy = 0.0, 0.05; indigo = ('#4b4384', '#564d95', '#413a74')
    for i, (x, y, s, sc) in enumerate(((-0.56, -0.02, 0.22, (1.2, 1, 0.8)), (0.58, 0.05, 0.25, (1.2, 1, 0.75)), (0.0, 0.45, 0.3, (1.6, 0.9, 0.6)), (-0.4, -0.4, 0.13, (1.3, 1, 0.7)), (0.5, -0.36, 0.14, (1.3, 1, 0.7)), (-0.9, 0.25, 0.14, (1.2, 1, 0.8)), (0.95, -0.2, 0.12, (1.2, 1, 0.8)))):
        rock(s, (cx + x, cy + y, s * 0.3), 120 + i, sc, 2, 0.2, G(0.4 + 0.05 * (i % 3)), bev=0.02)
    stone_tower(cx, cy, 0.42, 1.42, r, n=12, bh=0.118, taper=0.2, z0=0.1)
    # 문 + 층계
    stp = Multi(mats(STONE), r)
    for k, (rr, zz) in enumerate(((0.3, 0.04), (0.22, 0.11))): stp.pick().cyl(rr, 0.08, (cx, cy - 0.42, zz), n=10, sc=(1, 0.7, 1))
    stp.make(bev=0.012)
    arch_panel(0.3, 0.52, cx, cy - 0.425, 0.14, M('#3b2a1c', 0.8), 0.05); plank_door(cx, cy - 0.455, 0.15, 0.22, 0.44, rnd=r, arch=True)
    # 창 (돌아 올라가며)
    for (an, z) in ((-PI / 2 + 0.75, 0.82), (-PI / 2 - 0.7, 1.12)):
        rr = 0.42 * (1 - 0.2 * (z - 0.1) / 1.42) + 0.005; x = cx + rr * math.cos(an); y = cy + rr * math.sin(an)
        with Grp((x, y, z), an + PI / 2): arch_panel(0.12, 0.2, 0, 0, -0.1, M('#3b2a1c', 0.8), 0.04); arch_panel(0.075, 0.15, 0, -0.012, -0.075, E('#ffd27a', 1.6), 0.04)
    # 옆에 붙은 작은 탑
    tx, ty = cx - 0.42, cy - 0.16
    B.put(B.cyl(0.05, 0.22, (tx, ty, 0.6), verts=12, r2=0.17), M('#857f75', 0.85))
    mu = Multi(mats(STONE), r); ring_blocks(mu, tx, ty, 0.17, 0.71, 1.1, 8, 0.09, 0.06); mu.make(bev=0.01); B.put(B.cyl(0.13, 0.4, (tx, ty, 0.9), verts=12), M('#6f6a62', 0.9))
    cone_roof(tx, ty, 1.1, 0.21, 0.4, indigo, rows=4, n=10)
    with Grp((tx, ty - 0.172, 0.93)): arch_panel(0.06, 0.13, 0, 0, -0.065, E('#ffd27a', 1.6), 0.03)
    # 윗방: 흰 벽 + 나무 뼈대, 밖으로 내민다
    z0 = 1.52; hh = 0.44; R = 0.47
    br = Acc()
    for k in range(12): an = 2 * PI * k / 12; rod(br, (cx + 0.34 * math.cos(an), cy + 0.34 * math.sin(an), z0 - 0.26), (cx + (R - 0.02) * math.cos(an), cy + (R - 0.02) * math.sin(an), z0 - 0.02), 0.03, 4)
    br.make(M('#5f3d24', 0.85), bev=0)
    B.put(B.cyl(R + 0.03, 0.07, (cx, cy, z0), verts=24, bev=0.012), M('#6b4628', 0.85), False)
    B.put(B.cyl(R - 0.02, hh, (cx, cy, z0 + hh / 2), verts=24), M('#eadcc0', 0.85))
    tb = Acc()
    for k in range(12):
        an = 2 * PI * (k + 0.5) / 12
        if math.sin(an) > 0.5: continue
        tb.box((0.045, 0.04, hh), (cx + (R - 0.01) * math.cos(an), cy + (R - 0.01) * math.sin(an), z0 + hh / 2), (0, 0, an + PI / 2))
    tb.make(M('#6b4628', 0.85), bev=0.006, seg=1)
    B.put(B.cyl(R + 0.02, 0.06, (cx, cy, z0 + hh), verts=24, bev=0.012), M('#6b4628', 0.85), False)
    with Grp((cx, cy - R + 0.01, z0 + 0.22)):      # 빛나는 큰 창
        arch_panel(0.24, 0.3, 0, 0, -0.15, M('#5f3d24', 0.8), 0.05); arch_panel(0.18, 0.24, 0, -0.016, -0.12, E('#ffd98a', 2.4), 0.04)
        a = Acc(); a.box((0.016, 0.02, 0.24), (0, -0.04, 0.0)); a.box((0.18, 0.02, 0.016), (0, -0.04, -0.02)); a.box((0.3, 0.07, 0.03), (0, -0.03, -0.16)); a.make(M('#5f3d24', 0.8), bev=0.003, seg=1)
    d = bpy.data.lights.new('w', 'POINT'); d.specular_factor = 0.0; d.energy = 5; d.color = (1.0, 0.75, 0.4); d.shadow_soft_size = 0.1; lo = bpy.data.objects.new('w', d); bpy.context.scene.collection.objects.link(lo); lo.location = (cx, cy - R - 0.25, z0 + 0.15)
    cone_roof(cx, cy, z0 + hh + 0.03, R + 0.08, 0.68, indigo, rows=6, n=16, p=1.2, finial=False)
    top = z0 + hh + 0.03 + 0.68
    B.put(B.cyl(0.016, 0.1, (cx, cy, top + 0.04), verts=8), GOLD()); B.put(B.sphere(0.06, (cx, cy, top + 0.13), seg=16), E('#59d8ff', 1.8)); B.put(B.torus(0.085, 0.01, (cx, cy, top + 0.13), (0.5, 0.3, 0)), GOLD())
    # 지붕 창 · 굴뚝
    B.put(B.cyl(0.04, 0.3, (cx + 0.28, cy + 0.05, z0 + hh + 0.26), verts=8), M('#857f75', 0.85), False); B.put(B.cyl(0.055, 0.04, (cx + 0.28, cy + 0.05, z0 + hh + 0.42), verts=8, bev=0.006), M('#6f6a62', 0.85), False)
    leaves([(cx + 0.36, cy - 0.3, 0.5), (cx + 0.4, cy - 0.24, 0.8), (cx + 0.3, cy - 0.33, 0.25), (cx + 0.36, cy - 0.22, 1.1), (cx + 0.3, cy - 0.34, 0.95)], 7, 9, 0.04, 0.09)
    # 등불 기둥 · 덤불
    B.put(B.cyl(0.018, 0.42, (cx + 0.34, cy - 0.6, 0.21), verts=7), M('#3b3e46', 0.6), False); B.put(B.box((0.07, 0.07, 0.09), (cx + 0.34, cy - 0.6, 0.46), bev=0.01), E('#ffd27a', 2.2), False); B.put(B.cyl(0.065, 0.05, (cx + 0.34, cy - 0.6, 0.53), verts=4, r2=0.01, rot=(0, 0, PI / 4)), M('#3b3e46', 0.6), False)
    for i, (x, y, s) in enumerate(((-0.8, -0.5, 0.11), (0.85, 0.3, 0.12), (-1.1, -0.2, 0.08), (0.75, -0.62, 0.08))): blob(s, (x, y, s * 0.55), 130 + i, (1.2, 1, 0.8), 0.2, G(0.42 + 0.05 * (i % 2)), True)
    for i, (x, y) in enumerate(((-1.3, 0.4), (1.3, -0.1), (-0.5, -0.85), (1.1, 0.6))): tuft(x, y, 1.2, 50 + i)
    W.finish('sp_lm_tower', OUT)
#<< sp_lm_tower

#>> sp_lm_statue
# ───────── 12. 영웅 석상 ─────────
def sp_lm_statue():
    begin(); r = random.Random(121)
    PL = ('#8d8980', '#7e7a72', '#9b978d', '#716d66'); mb = M('#c9c4b6', 0.5); mb2 = M('#b9b4a6', 0.5)
    st = Multi(mats(PL, rough=0.8), r)
    for k, (w, d) in enumerate(((1.7, 1.3), (1.36, 1.02))):
        n = 6 - k; ww = w / n
        for i in range(n): st.pick().box((ww - 0.012, d, 0.13), (-w / 2 + ww * (i + 0.5), 0, 0.065 + 0.13 * k))
    st.make(bev=0.014)
    B.put(B.box((0.96, 0.78, 0.08), (0, 0, 0.3), bev=0.02), M('#9b978d', 0.7), False); B.put(B.box((0.8, 0.64, 0.5), (0, 0, 0.59), bev=0.012), M('#8d8980', 0.7), False); B.put(B.box((0.98, 0.8, 0.09), (0, 0, 0.885), bev=0.025), M('#9b978d', 0.7), False)
    B.put(B.box((0.46, 0.03, 0.3), (0, -0.325, 0.59), bev=0.01), M('#6e4d2c', 0.4, 0.85), False); B.put(B.torus(0.1, 0.018, (0, -0.345, 0.59), (PI / 2, 0, 0)), GOLD())
    lf = Acc()
    for k in range(10): an = PI * 0.25 + k * PI * 1.5 / 9; lf.ico(0.026, (0.1 * math.cos(an), -0.352, 0.59 + 0.1 * math.sin(an)), (1.2, 0.5, 0.7), 1, (0, -an, 0))
    lf.make(GOLD(), bev=0)
    for sx in (-1, 1):      # 모서리 돌기둥
        for sy in (-1, 1):
            x, y = sx * 0.72, sy * 0.52; B.put(B.cyl(0.07, 0.3, (x, y, 0.15 + 0.0), verts=8, bev=0.01), M('#7e7a72', 0.8), False); B.put(B.sphere(0.075, (x, y, 0.36), seg=14), M('#9b978d', 0.7))
    # 사람 (옷자락이 긴 영웅)
    gx = 0.06; z0 = 0.93
    cape = B.lathe([(0.0, z0 + 0.02), (0.34, z0 + 0.02), (0.3, z0 + 0.3), (0.25, z0 + 0.7), (0.21, z0 + 1.0), (0.12, z0 + 1.13), (0.0, z0 + 1.14)], 14, (gx, 0.07, 0)); cape.scale = (1, 0.6, 1); B.put(cape, mb2, False)
    robe = B.lathe([(0.0, z0), (0.26, z0), (0.25, z0 + 0.04), (0.2, z0 + 0.35), (0.155, z0 + 0.72), (0.17, z0 + 0.86), (0.19, z0 + 1.0), (0.17, z0 + 1.08), (0.075, z0 + 1.15), (0.06, z0 + 1.22), (0.0, z0 + 1.22)], 12, (gx, 0, 0)); robe.scale = (1, 0.78, 1); B.put(robe, mb, False); B.bevel(robe, 0.008, 2, 0.5)
    fd = Acc()
    for k in range(7): an = -PI / 2 + (k - 3) * 0.32; rod(fd, (gx + 0.25 * math.cos(an), 0.78 * 0.25 * math.sin(an), z0 + 0.01), (gx + 0.15 * math.cos(an), 0.78 * 0.15 * math.sin(an), z0 + 0.7), 0.026, 5, 0.012)
    fd.make(mb, bev=0)
    B.put(B.torus(0.158, 0.022, (gx, 0, z0 + 0.73)), GOLD()); bpy.context.object.scale = (1, 0.78, 1)
    B.put(B.sphere(0.115, (gx, 0.0, z0 + 1.32), (1, 0.95, 1.08), 20), mb); B.put(B.sphere(0.125, (gx, 0.035, z0 + 1.35), (1, 0.95, 0.95), 20), mb2)
    B.put(B.torus(0.112, 0.016, (gx, 0.0, z0 + 1.38), (0.18, 0, 0)), GOLD())
    B.put(B.sphere(0.1, (gx - 0.2, 0.0, z0 + 1.04), (1, 0.9, 0.8), 14), mb2); B.put(B.sphere(0.1, (gx + 0.2, 0.0, z0 + 1.04), (1, 0.9, 0.8), 14), mb2)
    ar = Acc(); px = gx - 0.42; py = -0.1
    rod(ar, (gx - 0.21, 0, z0 + 1.03), (gx - 0.36, -0.06, z0 + 0.86), 0.055, 7, 0.05); rod(ar, (gx - 0.36, -0.06, z0 + 0.86), (px + 0.01, py, z0 + 1.1), 0.05, 7, 0.065)
    rod(ar, (gx + 0.21, 0, z0 + 1.03), (gx + 0.3, -0.08, z0 + 0.8), 0.055, 7, 0.05); rod(ar, (gx + 0.3, -0.08, z0 + 0.8), (gx + 0.26, -0.17, z0 + 0.6), 0.05, 7, 0.06)
    ar.make(mb, bev=0, smooth=True)
    B.put(B.sphere(0.055, (px, py, z0 + 1.12), seg=12), mb); B.put(B.sphere(0.055, (gx + 0.26, -0.18, z0 + 0.58), seg=12), mb)
    # 칼 (땅을 짚고)
    sw = Acc(); sw.box((0.05, 0.02, 0.5), (gx + 0.26, -0.19, z0 + 0.27)); sw.cyl(0.03, 0.06, (gx + 0.26, -0.19, z0 + 0.015), r2=0.004, n=4, rot=(PI, 0, 0)); sw.make(mb2, bev=0.006, seg=1)
    g = Acc(); g.box((0.17, 0.035, 0.03), (gx + 0.26, -0.19, z0 + 0.52)); g.ico(0.03, (gx + 0.26, -0.19, z0 + 0.66), sub=1); g.make(GOLD(), bev=0.006, seg=1)
    # 깃발 (돌)
    B.put(B.cyl(0.022, 1.74, (px, py, z0 + 0.87), verts=10), M('#6e4d2c', 0.4, 0.85)); B.put(B.sphere(0.04, (px, py, z0 + 1.76), seg=12), GOLD()); B.put(B.cyl(0.03, 0.15, (px, py, z0 + 1.86), verts=4, r2=0.003), GOLD())
    cloth(0.62, 0.42, (px - 0.02, py, z0 + 1.7), mb, 'fly', wave=0.05, nw=1.15, tail='v', rz=PI, thick=0.035, droop=0.12, ph=0.5)
    # 발치의 꽃다발 · 풀
    B.put(B.torus(0.11, 0.035, (-0.3, -0.56, 0.3), (1.1, 0, 0.2)), M('#4f8f45', 0.8))
    fl = Acc()
    for k in range(7): an = k * 0.9; fl.ico(0.024, (-0.3 + 0.11 * math.cos(an), -0.585 - 0.02, 0.3 + 0.1 * math.sin(an) * 0.5), sub=1)
    fl.make(M('#d9506a', 0.6), bev=0)
    fl2 = Acc()
    for (x, y) in ((0.3, -0.56), (0.38, -0.58), (0.34, -0.54)): fl2.ico(0.028, (x, y, 0.29), sub=1)
    fl2.make(M('#e8b23a', 0.6), bev=0)
    for i, (x, y) in enumerate(((-1.2, -0.7), (1.2, -0.75), (-1.25, 0.5), (1.2, 0.55), (0.0, -0.85))): tuft(x, y, 1.2, 60 + i)
    W.finish('sp_lm_statue', OUT)
#<< sp_lm_statue

#>> sp_lm_pyramid
# ───────── 13. 계단식 피라미드 ─────────
def sp_lm_pyramid():
    begin(); r = random.Random(131)
    gm = [G(0.37), G(0.42), G(0.47), G(0.33)]; mu = Multi(gm, r); th = 0.29; T = 6
    for k in range(T):
        hx_, hy_ = 1.12 - 0.165 * k, 0.94 - 0.14 * k; z = th * (k + 0.5); dp = 0.24
        o = B.box((hx_ * 2 - 0.06, hy_ * 2 - 0.06, th - 0.02), (0, 0, z - 0.01)); B.put(o, G(0.3), False); W.tint(o)
        n = max(2, round(hx_ * 2 / 0.27)); w = hx_ * 2 / n
        for i in range(n):
            if k == 0 and abs(-hx_ + w * (i + 0.5)) < 0.2: continue
            for sy in (-1, 1): mu.pick().box((w - 0.014, dp, th - 0.012 + r.uniform(-0.01, 0.01)), (-hx_ + w * (i + 0.5), sy * (hy_ - dp / 2), z))
        n2 = max(1, round((hy_ * 2 - dp * 2) / 0.27)); w2 = (hy_ * 2 - dp * 2) / n2
        for i in range(n2):
            for sx in (-1, 1): mu.pick().box((dp, w2 - 0.014, th - 0.012 + r.uniform(-0.01, 0.01)), (sx * (hx_ - dp / 2), -hy_ + dp + w2 * (i + 0.5), z))
    top = th * T
    # 문 (남쪽): 큰 돌로 짠 문틀 + 어두운 입구
    fy = -0.94
    for sx in (-1, 1): mu.pick().box((0.15, 0.34, 0.56), (sx * 0.235, fy - 0.02, 0.28))
    mu.pick().box((0.72, 0.38, 0.14), (0, fy - 0.03, 0.63)); mu.pick().box((0.5, 0.3, 0.07), (0, fy - 0.03, 0.735))
    for o in mu.make(bev=0.016): W.tint(o) if o else None
    B.put(B.box((0.34, 0.3, 0.56), (0, fy + 0.03, 0.28)), M('#050505', 1.0), False)
    B.put(B.box((0.16, 0.02, 0.05), (0, fy - 0.215, 0.63), (0, PI / 4, 0), bev=0.004), GOLD(), False)
    # 금빛 꼭대기 돌
    B.put(B.cyl(0.25, 0.26, (0, 0, top + 0.13), verts=4, r2=0.004, rot=(0, 0, PI / 4), bev=0.01), GOLD(), False); bpy.context.object.scale = (1, 0.86, 1)
    # 문 앞의 기둥 둘 · 무너진 돌 · 모래 더미
    for sx in (-1, 1):
        x = sx * 0.62; o = B.cyl(0.085, 0.5, (x, -1.08, 0.25), verts=4, r2=0.06, rot=(0, 0, PI / 4), bev=0.01); B.put(o, G(0.5), False); W.tint(o)
        B.put(B.cyl(0.062, 0.1, (x, -1.08, 0.55), verts=4, r2=0.004, rot=(0, 0, PI / 4)), GOLD(), False)
    for i, (x, y, s, rz) in enumerate(((1.3, -0.9, 0.16, 0.3), (-1.32, -0.78, 0.13, 0.8), (1.42, -0.55, 0.1, 1.2))):
        o = B.box((s * 1.5, s, s * 0.8), (x, y, s * 0.36), (0.1, 0.08, rz), bev=0.014); B.put(o, G(0.44), False); W.tint(o)
    for i, (x, y, s) in enumerate(((-1.12, -0.9, 0.2), (1.14, -0.86, 0.17), (-1.2, 0.6, 0.16), (1.22, 0.3, 0.15))): blob(s, (x, y, 0.0), 140 + i, (1.35, 1.0, 0.5), 0.16, G(0.36 + 0.04 * (i % 2)), True)
    W.finish('sp_lm_pyramid', OUT)
#<< sp_lm_pyramid

#>> sp_lm_portal
# ───────── 14. 돌 고리 관문 ─────────
def sp_lm_portal():
    begin(); r = random.Random(141)
    SL = ('#7c8190', '#6d7281', '#8b909e', '#626776'); ax, bz, zc = 0.82, 1.12, 1.36
    # 받침 (둥근 두 단)
    with Grp(sc=(1.0, 0.74, 1.0)):
        st = Multi(mats(STONE), r)
        for (R, z, n, dp) in ((1.16, 0.05, 18, 0.3), (0.88, 0.15, 14, 0.3)):
            for i in range(n):
                a = 2 * PI * (i + 0.5) / n; wd = 2 * (R - dp) * math.tan(PI / n)
                st.pick().box((dp, wd - 0.01, 0.1 + 0.005 * (i % 3)), ((R - dp / 2) * math.cos(a), (R - dp / 2) * math.sin(a), z), (0, 0, a))
        st.make(bev=0.014)
        B.put(B.cyl(1.12, 0.07, (0, 0, 0.035), verts=36), M('#6f6a62', 0.9), False); B.put(B.cyl(0.86, 0.17, (0, 0, 0.085), verts=28), M('#6f6a62', 0.9), False)
        B.put(B.cyl(0.6, 0.212, (0, 0, 0.106), verts=28, bev=0.01), M('#aaa497', 0.9), False)
        B.put(B.torus(0.42, 0.012, (0, 0, 0.214)), E('#8ff0ff', 1.6))
    # 고리: 같은 길이로 나눈 돌 16 개
    pts = [(ax * math.cos(2 * PI * i / 720), bz * math.sin(2 * PI * i / 720)) for i in range(721)]; cum = [0.0]
    for i in range(720): cum.append(cum[-1] + math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]))
    n = 16; seg = cum[-1] / n; mu = Multi(mats(SL, rough=0.7), r); mk = Acc(); j = 0
    for k in range(n):
        tgt = (k + 0.5) * seg - seg * 4.0
        tgt %= cum[-1]
        j = min(range(721), key=lambda q: abs(cum[q] - tgt)); th = 2 * PI * j / 720
        x, z = ax * math.cos(th), bz * math.sin(th); tx, tz = -ax * math.sin(th), bz * math.cos(th); ang = math.atan2(tz, tx)
        big = abs(th - PI / 2) < 0.2
        mu.pick().box((seg - 0.016, (0.3 if not big else 0.36) + 0.012 * (k % 3), 0.27 if not big else 0.34), (x, 0, zc + z), (0, -ang, 0))
        if z > -bz * 0.8 and not big:      # 빛나는 무늬 (글자가 아닌 선 · 점)
            kind = k % 3; c = Vector((x, -0.158 - 0.006 * (k % 3), zc + z)); t = Vector((math.cos(ang), 0, math.sin(ang))); nn = Vector((-math.sin(ang), 0, math.cos(ang)))
            if kind == 0: rod(mk, tuple(c - t * 0.1), tuple(c + t * 0.1), 0.014, 4)
            elif kind == 1: rod(mk, tuple(c - t * 0.08 - nn * 0.04), tuple(c + nn * 0.05), 0.013, 4); rod(mk, tuple(c + t * 0.08 - nn * 0.04), tuple(c + nn * 0.05), 0.013, 4)
            else: mk.ico(0.026, tuple(c - t * 0.06), sub=1); mk.ico(0.026, tuple(c + t * 0.06), sub=1)
    mu.make(bev=0.02); mk.make(E('#8ff0ff', 2.6), bev=0)
    B.put(B.cyl(0.07, 0.14, (0, -0.2, zc + bz + 0.02), verts=4, r2=0.004, rot=(0, 0, PI / 4)), E('#8ff0ff', 2.8), False); B.put(B.cyl(0.07, 0.1, (0, -0.2, zc + bz - 0.1), verts=4, r2=0.004, rot=(PI, 0, PI / 4)), E('#8ff0ff', 2.8), False)
    # 소용돌이치는 빛의 면
    o = B.extrude([((ax - 0.1) * math.cos(2 * PI * i / 48), (bz - 0.1) * math.sin(2 * PI * i / 48)) for i in range(48)], 0.03, 0.004, 1, loc=(0, 0.0, zc), rot=(PI / 2, 0, 0)); B.put(o, E('#2a2aa0', 1.3), False)
    o = B.extrude([((ax - 0.3) * math.cos(2 * PI * i / 40), (bz - 0.38) * math.sin(2 * PI * i / 40)) for i in range(40)], 0.03, 0.004, 1, loc=(0, -0.006, zc), rot=(PI / 2, 0, 0)); B.put(o, E('#3b46d0', 1.5), False)
    for (arm, col, es, wk, yo, turns) in ((0, '#59c8ff', 2.2, 1.0, -0.022, 1.5), (1, '#59c8ff', 2.2, 1.0, -0.022, 1.5), (2, '#59c8ff', 2.2, 1.0, -0.022, 1.5), (0.5, '#b8f4ff', 3.0, 0.45, -0.03, 1.3), (1.5, '#b8f4ff', 3.0, 0.45, -0.03, 1.3), (2.5, '#b8f4ff', 3.0, 0.45, -0.03, 1.3)):
        bm = bmesh.new(); prev = None; S = 40
        for s in range(S + 1):
            t = s / S; q = 0.06 + 0.9 * t; a = arm * 2 * PI / 3 + turns * 2 * PI * t; w = (0.012 + 0.07 * math.sin(PI * t) ** 0.8) * wk
            def EP(qq, aa): return ((ax - 0.12) * qq * math.cos(aa), yo, zc + (bz - 0.12) * qq * math.sin(aa))
            cur = [bm.verts.new(EP(q - w, a)), bm.verts.new(EP(q + w, a))]
            if prev: bm.faces.new((prev[0], prev[1], cur[1], cur[0]))
            prev = cur
        me = bpy.data.meshes.new('sw'); bm.to_mesh(me); bm.free(); so = B.obj('sw', me); md = so.modifiers.new('s', 'SOLIDIFY'); md.thickness = 0.01; B.put(so, E(col, es), False)
    B.put(B.sphere(0.13, (0, -0.02, zc), (1, 0.2, 1.3), 20), E('#e8fbff', 3.6))
    spk = Acc()
    for k in range(10): spk.ico(r.uniform(0.012, 0.024), (r.uniform(-0.7, 0.7), -0.25 - r.uniform(0, 0.25), r.uniform(0.4, 2.3)), sub=1)
    spk.make(E('#b8f4ff', 3.0), bev=0)
    d = bpy.data.lights.new('p', 'POINT'); d.specular_factor = 0.0; d.energy = 22; d.color = (0.45, 0.75, 1.0); d.shadow_soft_size = 0.3; lo = bpy.data.objects.new('p', d); bpy.context.scene.collection.objects.link(lo); lo.location = (0, -0.6, 0.9)
    # 양옆의 수정 기둥
    for sx in (-1, 1):
        x, y = sx * 1.22, -0.42; pm = Multi(mats(SL, rough=0.7), r)
        pm.pick().box((0.26, 0.26, 0.1), (x, y, 0.05)); pm.pick().cyl(0.11, 0.5, (x, y, 0.35), r2=0.09, n=6); pm.pick().box((0.22, 0.22, 0.07), (x, y, 0.63)); pm.make(bev=0.014, ang=0.9)
        c = Acc(); c.cyl(0.075, 0.2, (x, y, 0.86), r2=0.004, n=5); c.cyl(0.075, 0.1, (x, y, 0.71), r2=0.004, n=5, rot=(PI, 0, 0)); c.make(E('#59d8ff', 1.5), bev=0)
    for i, (x, y, s) in enumerate(((-1.3, 0.4, 0.14), (1.32, 0.42, 0.12), (-0.9, 0.7, 0.1), (0.95, 0.72, 0.11))): rock(s, (x, y, s * 0.45), 150 + i, (1.2, 1, 0.8), 1, 0.22, G(0.42 + 0.06 * (i % 2)), bev=0.014)
    for i, (x, y) in enumerate(((-1.4, -0.8), (1.42, -0.85), (-0.6, -0.95), (0.6, -0.97), (1.45, 0.05), (-1.45, 0.0))): tuft(x, y, 1.2, 70 + i)
    W.finish('sp_lm_portal', OUT)
#<< sp_lm_portal

#>> sp_lm_port
# ───────── 15. 작은 항구 ─────────
def boat(L=1.0, bw=0.2, hull='#6f4526', deck='#b08a58', trim='#8f1f1f'):
    """돛단배 (뱃머리는 +x, 가운데가 원점, 물 위 z=0 에 뜬다). Grp 으로 놓는다."""
    bm = bmesh.new(); S = 14; prev = None
    for s in range(S + 1):
        t = -1 + 2 * s / S; x = L / 2 * t; b = max(0.012, bw * (1 - abs(t) ** 2.6)); top = 0.2 + 0.1 * t * t + (0.05 * max(0, t - 0.5)); keel = 0.0 + 0.16 * abs(t) ** 2.4
        pts = [(-0.8 * b, top - 0.06), (-b, top), (-0.82 * b, keel + (top - keel) * 0.4), (0, keel), (0.82 * b, keel + (top - keel) * 0.4), (b, top), (0.8 * b, top - 0.06)]
        cur = [bm.verts.new((x, y, z)) for (y, z) in pts]
        if prev:
            for k in range(7):
                f = bm.faces.new((prev[k], prev[(k + 1) % 7], cur[(k + 1) % 7], cur[k])); f.material_index = 1 if k == 6 else 2 if k in (0, 5) else 0
        prev = cur
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('hull'); bm.to_mesh(me); bm.free(); o = B.obj('hull', me)
    for m in (M(hull, 0.7), M(deck, 0.8), M(trim, 0.7)): me.materials.append(m)
    shade(o, 50)
    a = Acc()
    for t in (-0.45, 0.0, 0.45): a.box((0.07, bw * 1.7 * (1 - abs(t) ** 2.6), 0.025), (L / 2 * t, 0, 0.19 + 0.1 * t * t))
    a.cyl(0.024, 1.3, (-0.03, 0, 0.14 + 0.65), n=8); a.cyl(0.016, 0.82, (-0.03, 0, 1.3), n=7, rot=(0, PI / 2, 0)); a.cyl(0.014, 0.74, (-0.03, 0, 0.5), n=7, rot=(0, PI / 2, 0))
    rod(a, (L / 2 - 0.02, 0, 0.3), (L / 2 + 0.16, 0, 0.42), 0.016, 6, 0.008)
    a.make(M('#8b5d37', 0.8), bev=0.005, seg=1, ang=0.9)
    cloth(0.7, 0.76, (-0.03, -0.01, 1.28), M('#e6dcc0', 0.85), 'hang', wave=0.05, nw=0.5, tail='flat', ph=0.2, n=10, m=10, thick=0.014)
    for zz in (0.22, 0.47): cloth(0.7, 0.09, (-0.03, -0.024 + 0.05 * math.sin(0.5 * 2 * PI * (zz + 0.045) / 0.76 + 0.2 + 0.6) * (zz + 0.045) / 0.76, 1.28 - zz), M(trim, 0.8), 'hang', wave=0.0, tail='flat', n=4, m=1, thick=0.012)
    rp = Acc(); rod(rp, (-0.03, 0, 1.42), (L / 2 - 0.04, 0, 0.3), 0.005, 4); rod(rp, (-0.03, 0, 1.42), (-L / 2 + 0.04, 0, 0.3), 0.005, 4); rp.make(M('#c9b07a', 0.9), bev=0)
    B.put(B.sphere(0.03, (-0.03, 0, 1.45), seg=10), GOLD()); cloth(0.24, 0.1, (-0.01, 0, 1.44), M(trim, 0.7), 'fly', wave=0.03, tail='flat', taper=0.05, n=8, m=3)

def sp_lm_port():
    begin(); r = random.Random(151)
    rf = lambda a: 1.14 * (1 + 0.06 * math.sin(2 * a + 0.4) + 0.045 * math.sin(3 * a + 2.0)); ys = 0.6; wx, wy = 0.12, 0.32
    o = ring_mesh(rf, [(-0.1, -0.02), (-0.02, 0.05), (0.07, 0.085), (0.18, 0.06), (0.3, 0.0)], ys, loc=(wx, wy, 0), seed=5, amp=0.3); B.put(o, G(0.36)); W.tint(o)
    water(rf, ys, 0.05, '#2f8cb4', '#6fc6d2', (wx, wy))
    # 돌 부두 (앞쪽)
    q = Multi(mats(STONE), r)
    for j in range(2):
        for i in range(10 + j):
            x0 = -1.34 + (i - 0.5 * j) * 0.252; x1 = x0 + 0.252; x0 = max(x0, -1.34); x1 = min(x1, 1.18)
            if x1 - x0 < 0.04: continue
            q.pick().box((x1 - x0 - 0.012, 0.21, 0.2 + r.uniform(0, 0.014)), ((x0 + x1) / 2, -0.66 + 0.222 * j, 0.1))
    q.make(bev=0.016)
    B.put(B.box((0.56, 0.12, 0.07), (-0.34, -0.83, 0.035), bev=0.012), M('#989285', 0.9), False); B.put(B.box((0.5, 0.1, 0.07), (-0.34, -0.8, 0.105), bev=0.012), M('#aaa497', 0.9), False)
    # 나무 잔교
    px = -0.34; pl = Multi(mats(WOODS[:3], rough=0.85), r)
    for k in range(14): pl.pick().box((0.4 + r.uniform(-0.02, 0.02), 0.068, 0.03 + 0.004 * (k % 3)), (px + r.uniform(-0.008, 0.008), -0.3 + 0.078 * k, 0.215), (0, 0, r.uniform(-0.02, 0.02)))
    pl.make(bev=0.006, seg=1)
    bmz = Acc()
    for sx in (-1, 1): bmz.box((0.05, 1.12, 0.06), (px + sx * 0.15, 0.22, 0.17))
    bmz.make(M('#5f3d24', 0.85), bev=0.006, seg=1)
    po = Acc(); cp = Acc(); rp = Acc(); posts = []
    for yy in (-0.12, 0.3, 0.76):
        for sx in (-1, 1): po.cyl(0.042, 0.5, (px + sx * 0.21, yy, 0.23), n=9); cp.cyl(0.05, 0.03, (px + sx * 0.21, yy, 0.49), n=9); posts.append((px + sx * 0.21, yy))
    for sx in (-1, 1):
        for (ya, yb) in ((-0.12, 0.3), (0.3, 0.76)):
            x = px + sx * 0.21; ym = (ya + yb) / 2; rod(rp, (x, ya, 0.42), (x, ym, 0.34), 0.008, 4); rod(rp, (x, ym, 0.34), (x, yb, 0.42), 0.008, 4)
    po.make(M('#74492a', 0.85), bev=0, smooth=True); cp.make(M('#3b3e46', 0.6), bev=0.006, seg=1, ang=0.9); rp.make(M('#c9b07a', 0.9), bev=0)
    for (x, y) in posts[:4]: ripple(x, y, 0.062, 0.07, th=0.006)
    # 배
    with Grp((0.52, 0.3, 0.035), 0.06, 1.15): boat()
    ripple(0.5, 0.3, 0.062, 0.6, ys=0.42, th=0.006)
    rp2 = Acc(); rod(rp2, (0.0, 0.3, 0.3), (-0.13, 0.3, 0.44), 0.007, 4); rp2.make(M('#c9b07a', 0.9), bev=0)
    # 부두 위: 상자 · 통 · 자루 · 등불 기둥 · 밧줄
    crate(0.55, -0.56, 0.2, 0.22, 0.15); crate(0.8, -0.6, 0.2, 0.18, -0.3); crate(0.6, -0.57, 0.42, 0.15, 0.5); barrel(1.0, -0.5, 0.2); barrel(0.36, -0.68, 0.2, 0.9)
    sk = Acc(); sk.ico(0.08, (-1.12, -0.52, 0.26), (1.2, 0.9, 0.8), 2); sk.ico(0.075, (-0.98, -0.6, 0.255), (1.1, 0.9, 0.75), 2); sk.ico(0.07, (-1.06, -0.55, 0.36), (1.1, 0.9, 0.7), 2); sk.make(M('#c9b68a', 0.95), bev=0, smooth=True)
    B.put(B.torus(0.07, 0.022, (0.05, -0.56, 0.222)), M('#c9b07a', 0.9)); B.put(B.torus(0.06, 0.02, (0.05, -0.56, 0.25)), M('#c9b07a', 0.9))
    for x in (-0.02, 1.08): B.put(B.cyl(0.04, 0.12, (x, -0.38, 0.26), verts=10, r2=0.03, bev=0.006), IRON(), False); B.put(B.cyl(0.05, 0.03, (x, -0.38, 0.33), verts=10, bev=0.006), IRON(), False)
    lx, ly = -0.72, -0.48
    B.put(B.cyl(0.024, 0.82, (lx, ly, 0.61), verts=8), M('#3b3e46', 0.6), False); B.put(B.cyl(0.05, 0.05, (lx, ly, 0.225), verts=8, bev=0.008), M('#3b3e46', 0.6), False)
    a = Acc(); a.box((0.22, 0.022, 0.022), (lx + 0.1, ly, 1.0)); rod(a, (lx, ly, 0.86), (lx + 0.14, ly, 1.0), 0.008, 4); a.cyl(0.004, 0.08, (lx + 0.19, ly, 0.96), n=4); a.make(M('#3b3e46', 0.6), bev=0)
    B.put(B.box((0.085, 0.085, 0.11), (lx + 0.19, ly, 0.86), bev=0.01), E('#ffb84a', 1.7), False)
    c = Acc(); c.cyl(0.075, 0.05, (lx + 0.19, ly, 0.94), r2=0.012, n=4, rot=(0, 0, PI / 4)); c.box((0.1, 0.1, 0.015), (lx + 0.19, ly, 0.8))
    for dx in (-1, 1):
        for dy in (-1, 1): c.box((0.012, 0.012, 0.12), (lx + 0.19 + dx * 0.043, ly + dy * 0.043, 0.86))
    c.make(M('#3b3e46', 0.6), bev=0)
    d = bpy.data.lights.new('l', 'POINT'); d.specular_factor = 0.0; d.energy = 5; d.color = (1.0, 0.7, 0.35); d.shadow_soft_size = 0.08; lo = bpy.data.objects.new('l', d); bpy.context.scene.collection.objects.link(lo); lo.location = (lx + 0.19, ly - 0.12, 0.8)
    reeds(1.22, 0.7, 6, 7, 0.4); reeds(-0.95, 0.72, 7, 6, 0.36, cat=False)
    for i, (x, y, s) in enumerate(((1.34, 0.2, 0.1), (-1.1, 0.35, 0.09), (0.3, 1.0, 0.08))): rock(s, (x, y, s * 0.4), 160 + i, (1.2, 1, 0.75), 1, 0.2, G(0.42 + 0.07 * (i % 2)), bev=0.012)
    W.finish('sp_lm_port', OUT)
#<< sp_lm_port

#>> sp_lm_obelisk
# ───────── 16. 검은 방첨탑 ─────────
def sp_lm_obelisk():
    begin(); r = random.Random(161)
    DK = ('#55566a', '#4a4b5e', '#606176', '#414253'); st = Multi(mats(DK, rough=0.75), r)
    for k, (w, d, h) in enumerate(((1.5, 1.2, 0.14), (1.16, 0.9, 0.14), (0.82, 0.62, 0.16))):
        n = 5 - k; ww = w / n; z = sum((0.14, 0.14, 0.16)[:k]) + h / 2
        for i in range(n):
            for (yy, dd) in ((-d / 4, d / 2), (d / 4, d / 2)): st.pick().box((ww - 0.012, dd - 0.012, h), (-w / 2 + ww * (i + 0.5), yy, z))
    st.make(bev=0.014)
    bas = M('#2b2b3a', 0.32, 0.0, Coat_Weight=0.6, Coat_Roughness=0.15); z0 = 0.44; hs = 1.86; r0 = 0.27; r1 = 0.17
    a = Acc(); a.cyl(r0, hs, (0, 0, z0 + hs / 2), r2=r1, n=4, rot=(0, 0, PI / 4)); a.cyl(r1, 0.34, (0, 0, z0 + hs + 0.17), r2=0.004, n=4, rot=(0, 0, PI / 4)); a.make(bas, bev=0.012)
    B.put(B.box((0.52, 0.52, 0.07), (0, 0, z0 + 0.02), bev=0.02), M('#414253', 0.6), False)
    # 은은히 빛나는 무늬 (글자가 아닌 선 · 고리 · 점)
    gl = E('#a48cff', 2.0); gl2 = E('#7fe0ff', 2.2); mk = Acc(); mk2 = Acc()
    def fy(z): return -((r0 + (r1 - r0) * (z - z0) / hs) * math.cos(PI / 4)) - 0.006
    def hw(z): return (r0 + (r1 - r0) * (z - z0) / hs) * math.cos(PI / 4)
    z = z0 + 0.22; k = 0
    while z < z0 + hs - 0.12:
        w = hw(z) * 0.62; y = fy(z); kind = k % 5
        if kind == 0: rod(mk, (-w, y, z), (w, y, z), 0.012, 4)
        elif kind == 1: rod(mk2, (-w, y, z - 0.05), (0, y, z + 0.05), 0.012, 4); rod(mk2, (w, y, z - 0.05), (0, y, z + 0.05), 0.012, 4)
        elif kind == 2: o = B.torus(w * 0.62, 0.011, (0, y, z), (PI / 2, 0, 0)); B.put(o, gl); mk2.ico(0.02, (0, y, z), sub=1)
        elif kind == 3: rod(mk, (-w, y, z + 0.04), (w, y, z + 0.04), 0.011, 4); rod(mk, (-w * 0.6, y, z - 0.04), (w * 0.6, y, z - 0.04), 0.011, 4)
        else:
            for dx in (-w * 0.7, 0, w * 0.7): mk2.ico(0.02, (dx, y, z), sub=1)
        z += 0.235; k += 1
    mk.make(gl, bev=0); mk2.make(gl2, bev=0)
    sm = Acc()
    for zz in (z0 + 0.1, z0 + hs - 0.03): sm.cyl((r0 + (r1 - r0) * (zz - z0) / hs) + 0.012, 0.022, (0, 0, zz), n=4, rot=(0, 0, PI / 4))
    sm.make(gl2, bev=0)
    B.put(B.cyl(0.045, 0.1, (0, 0, z0 + hs + 0.36), verts=4, r2=0.004, rot=(0, 0, PI / 4)), gl2, False)
    # 떠도는 조각 · 모서리 돌 · 바닥의 빛 고리
    sh = Acc()
    for (x, y, zz, s, t) in ((-0.42, -0.1, 2.05, 0.09, 0.4), (0.4, 0.05, 2.3, 0.07, -0.5), (0.34, -0.15, 1.7, 0.06, 0.8), (-0.36, 0.1, 1.45, 0.05, -0.3)):
        sh.cyl(s * 0.45, s * 1.6, (x, y, zz + s * 0.8), r2=0.004, n=4, rot=(t, t * 0.6, 0.5)); sh.cyl(s * 0.45, s * 0.9, (x, y, zz - s * 0.45), r2=0.004, n=4, rot=(PI + t, t * 0.6, 0.5))
    sh.make(bas, bev=0.006, seg=1)
    o = B.torus(0.36, 0.012, (0, 0, 0.445)); o.scale = (1, 0.78, 1); B.put(o, gl)
    for sx in (-1, 1):
        for sy in (-1, 1):
            x, y = sx * 0.62, sy * 0.47; c = Acc(); c.cyl(0.075, 0.26, (x, y, 0.27), r2=0.05, n=4, rot=(0, 0, PI / 4)); c.make(M('#414253', 0.6), bev=0.01)
            B.put(B.sphere(0.04, (x, y, 0.43), seg=10), gl2)
    d = bpy.data.lights.new('o', 'POINT'); d.specular_factor = 0.0; d.energy = 10; d.color = (0.6, 0.5, 1.0); d.shadow_soft_size = 0.2; lo = bpy.data.objects.new('o', d); bpy.context.scene.collection.objects.link(lo); lo.location = (0, -0.7, 1.0)
    for i, (x, y, s) in enumerate(((-1.15, 0.3, 0.16), (1.18, 0.2, 0.18), (-1.05, -0.62, 0.11), (1.1, -0.66, 0.12), (0.0, 0.85, 0.13))): rock(s, (x, y, s * 0.5), 170 + i, (1.0, 0.9, 1.5), 1, 0.22, G(0.4 + 0.06 * (i % 2)), bev=0.014)
    for i, (x, y) in enumerate(((-1.4, -0.2), (1.42, -0.3), (-0.5, -0.9), (0.6, -0.92), (0.6, 0.85), (-0.7, 0.8))): tuft(x, y, 1.2, 80 + i)
    W.finish('sp_lm_obelisk', OUT)
#<< sp_lm_obelisk

#>> sp_lm_lake
# ───────── 17. 신성한 못 ─────────
def lily(x, y, rad, rz, col, z=0.064, flower=None):
    pts = [(0, 0)] + [(rad * math.cos(a), rad * math.sin(a)) for a in [0.35 + (2 * PI - 0.7) * i / 14 for i in range(15)]]
    o = B.extrude(pts, 0.012, 0.003, 1, loc=(x, y, z), rot=(0, 0, rz)); o.scale = (1, 0.92, 1); B.put(o, M(col, 0.5), False)
    if flower:
        p = Acc(); p2 = Acc()
        for k in range(7): an = k * 2 * PI / 7; p.ico(0.03, (x + 0.032 * math.cos(an), y + 0.032 * math.sin(an), z + 0.03), (0.55, 1.1, 1.0), 1, (0.5, 0, an + PI / 2))
        for k in range(5): an = k * 2 * PI / 5 + 0.3; p2.ico(0.024, (x + 0.014 * math.cos(an), y + 0.014 * math.sin(an), z + 0.05), (0.55, 1.0, 1.2), 1, (0.2, 0, an + PI / 2))
        p.make(M(flower, 0.5), bev=0); p2.make(M('#fbe3ea', 0.5), bev=0); B.put(B.sphere(0.012, (x, y, z + 0.07), seg=8), M('#f0c040', 0.5))

def sp_lm_lake():
    begin(); r = random.Random(171)
    rf = lambda a: 1.0 * (1 + 0.08 * math.sin(2 * a + 1.0) + 0.05 * math.sin(3 * a + 0.3)); ys = 0.66
    o = ring_mesh(rf, [(-0.1, -0.02), (-0.02, 0.05), (0.07, 0.09), (0.18, 0.07), (0.3, 0.03), (0.38, 0.0)], ys, seed=7, amp=0.3); B.put(o, G(0.34)); W.tint(o)
    water(rf, ys, 0.05, '#2b86a8', '#74c9cc', rough=0.3)
    # 가운데 작은 섬 + 돌 등
    ix, iy = 0.12, 0.12
    for i, (dx, dy, s, sc) in enumerate(((0, 0, 0.2, (1.4, 1.1, 0.5)), (-0.2, 0.04, 0.12, (1.2, 1, 0.6)), (0.2, -0.04, 0.1, (1.2, 1, 0.6)), (0.05, 0.14, 0.11, (1.2, 1, 0.6)))): rock(s, (ix + dx, iy + dy, 0.05), 180 + i, sc, 2, 0.18, G(0.42 + 0.05 * (i % 2)), bev=0.016)
    SG = ('#928d83', '#847f76', '#a09b90'); ln = Multi(mats(SG, rough=0.85), r); lz = 0.13
    ln.pick().cyl(0.17, 0.07, (ix, iy, lz + 0.035), n=6); ln.pick().cyl(0.06, 0.36, (ix, iy, lz + 0.24), r2=0.05, n=8); ln.pick().cyl(0.08, 0.05, (ix, iy, lz + 0.43), r2=0.15, n=6); ln.pick().cyl(0.155, 0.04, (ix, iy, lz + 0.47), n=6)
    for k in range(4): an = PI / 4 + k * PI / 2; ln.pick().box((0.035, 0.035, 0.24), (ix + 0.1 * math.cos(an), iy + 0.1 * math.sin(an), lz + 0.61))
    ln.pick().cyl(0.225, 0.1, (ix, iy, lz + 0.78), r2=0.09, n=6); ln.pick().cyl(0.235, 0.03, (ix, iy, lz + 0.735), n=6); ln.pick().cyl(0.09, 0.07, (ix, iy, lz + 0.86), r2=0.03, n=6)
    ln.make(bev=0.012, ang=0.9)
    B.put(B.box((0.14, 0.14, 0.22), (ix, iy, lz + 0.6), bev=0.01), E('#ffc45a', 2.0), False); B.put(B.sphere(0.045, (ix, iy, lz + 0.93), seg=12), M('#928d83', 0.8))
    d = bpy.data.lights.new('l', 'POINT'); d.specular_factor = 0.0; d.energy = 6; d.color = (1.0, 0.72, 0.38); d.shadow_soft_size = 0.08; lo = bpy.data.objects.new('l', d); bpy.context.scene.collection.objects.link(lo); lo.location = (ix, iy - 0.22, lz + 0.6)
    leaves([(ix - 0.1, iy - 0.1, lz + 0.84), (ix + 0.12, iy - 0.02, lz + 0.82)], 8, 5, 0.03, 0.05)
    B.put(B.cyl(0.05, 0.03, (ix - 0.2, iy - 0.14, 0.155), verts=10, r2=0.065, bev=0.004), M('#b5653f', 0.6), False)      # 작은 그릇
    # 징검돌 (남쪽 둑에서 섬까지)
    sp = Multi(mats(SG, rough=0.85), r)
    for k, (x, y, s) in enumerate(((-0.12, -0.6, 0.1), (-0.2, -0.43, 0.09), (-0.12, -0.27, 0.1), (-0.02, -0.12, 0.085))): sp.pick().ico(s, (x, y, 0.045), (1.25, 1.0, 0.3), 2, rnd=r, amp=0.1, rot=(0, 0, r.random()))
    sp.make(bev=0.008)
    for (x, y) in ((-0.12, -0.6), (-0.2, -0.43), (-0.12, -0.27)): ripple(x, y, 0.062, 0.14, th=0.005)
    # 수련
    for i, (x, y, s, fl) in enumerate(((-0.62, 0.05, 0.1, '#f08aa8'), (-0.5, 0.2, 0.075, None), (-0.7, -0.14, 0.07, None), (0.55, -0.25, 0.1, '#f08aa8'), (0.68, -0.1, 0.07, None), (0.42, -0.36, 0.065, None), (0.6, 0.3, 0.085, None), (-0.3, 0.42, 0.09, '#f4b6c8'), (0.3, 0.45, 0.07, None), (-0.52, -0.3, 0.06, None), (0.8, 0.1, 0.06, None))):
        lily(x, y, s, r.uniform(0, 6.28), ('#4f9a50', '#3f8846', '#5fa85a')[i % 3], flower=fl)
    reeds(-0.92, 0.3, 11, 9, 0.48); reeds(0.95, 0.35, 12, 8, 0.44); reeds(0.5, 0.62, 13, 6, 0.36, cat=False); reeds(-0.86, -0.36, 14, 5, 0.3, cat=False)
    for i, (x, y, s) in enumerate(((0.45, -0.66, 0.1), (0.62, -0.6, 0.07), (-0.6, -0.62, 0.08), (-1.1, 0.0, 0.08), (1.14, -0.1, 0.09), (0.0, 0.74, 0.09))): rock(s, (x, y, s * 0.45), 190 + i, (1.2, 1, 0.75), 1, 0.2, G(0.44 + 0.07 * (i % 2)), bev=0.012)
    ff = Acc()
    for k in range(9): ff.ico(0.013, (r.uniform(-0.8, 0.8), r.uniform(-0.4, 0.4), r.uniform(0.25, 0.9)), sub=1)
    ff.make(E('#e8ff9a', 3.0), bev=0)
    fa = Acc(); fb = Acc()
    for k in range(10):
        an = r.uniform(0, 6.28); q = rf(an) + r.uniform(0.12, 0.3); (fa if k % 2 else fb).ico(0.024, (q * math.cos(an), q * math.sin(an) * ys, 0.1), sub=1)
    fa.make(M('#f2e6f0', 0.6), bev=0); fb.make(M('#e8b23a', 0.6), bev=0)
    for i, (x, y) in enumerate(((-1.35, -0.5), (1.38, -0.55), (-1.3, 0.6), (1.3, 0.62), (0.9, -0.82), (-0.85, -0.84))): tuft(x, y, 1.2, 90 + i, G(0.44))
    W.finish('sp_lm_lake', OUT)
#<< sp_lm_lake

# ───────── 실행 ─────────
JOBS = {k: v for k, v in list(globals().items()) if k.startswith('sp_lm_')}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k, flush=True)
