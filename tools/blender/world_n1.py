# 5.0 3D 세계 조각 — 나무와 지형 (python world_n1.py <out dir> [이름 …])   WS=<samples> 로 시험 렌더의 표본 수를 낮출 수 있다
#   sp_tree0‥7 · sp_hill0/1 · sp_mount0/1/2 · sp_pillar · sp_bush · sp_rock0/1   — 모두 W.begin('small')
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector, Matrix, noise
import bl_lib as B, world_lib as W
OUT = sys.argv[1]; ONLY = sys.argv[2:]
SAMPLES = int(os.environ.get('WS', '96'))
PI = math.pi

# ───────────────────────── 도우미 ─────────────────────────
def G(v, rough=0.75, **kw): return B.mat('tint', (v, v, v, 1), 0.0, rough, **kw)
def C(r, g, b, rough=0.75, **kw): return B.mat('c', (r, g, b, 1), 0.0, rough, **kw)

def new_obj(bm, name='m', smooth=True, recalc=True, mats=None):
    if recalc: bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = B.obj(name, me)
    for p in me.polygons: p.use_smooth = smooth
    if mats:
        for m in (mats if isinstance(mats, (list, tuple)) else [mats]): me.materials.append(m)
    return o

def nz(p, f=1.0, s=0.0): return noise.noise(Vector(p) * f + Vector((s * 7.13, s * 3.71, s * 1.37)))

def smooth_path(pts, rad, n=4):
    P = [Vector(p) for p in pts]; out = []; R = []
    for i in range(len(P) - 1):
        p0 = P[max(i - 1, 0)]; p1 = P[i]; p2 = P[i + 1]; p3 = P[min(i + 2, len(P) - 1)]
        for k in range(n):
            t = k / n
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)); R.append(rad[i] + (rad[i + 1] - rad[i]) * t)
    out.append(P[-1]); R.append(rad[-1]); return out, R

def tube(bm, pts, rad, sides=10, ridge=0.0, twist=0.0, rfn=None, n=4, tip=0.6, round_end=False, namp=0.0, nf=6.0, seed=0, mat=0):
    """길을 따라가는 굵기 변하는 대롱 (나무 줄기 · 가지 · 뿌리). ridge: 한 칸 걸러 튀어나온 골 · rfn(t, k, a) → 반지름 배율"""
    P, R = smooth_path(pts, rad, n) if n > 1 else ([Vector(p) for p in pts], list(rad))
    if round_end:
        t = (P[-1] - P[-2]).normalized(); r = R[-1]; p = P[-1]
        for a in (0.35, 0.7, 1.0, 1.25, 1.45): P.append(p + t * r * math.sin(a)); R.append(r * math.cos(a))
        tip = 0.12
    N = len(P); T = []
    for i in range(N): T.append((P[min(i + 1, N - 1)] - P[max(i - 1, 0)]).normalized())
    nrm = T[0].orthogonal().normalized(); rings = []; new_faces = []
    for i in range(N):
        if i > 0: nrm = T[i - 1].rotation_difference(T[i]) @ nrm
        b = T[i].cross(nrm).normalized(); nrm = b.cross(T[i]).normalized(); ring = []
        for k in range(sides):
            a = 2 * PI * k / sides + twist * i; m = 1 + ridge * (1 if k % 2 == 0 else -1)
            if rfn: m *= rfn(i / (N - 1), k, a)
            v = P[i] + (nrm * math.cos(a) + b * math.sin(a)) * R[i] * m
            if namp: v += (v - P[i]) * namp * nz(v, nf, seed)
            ring.append(bm.verts.new(v))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for k in range(sides):
            j = (k + 1) % sides; new_faces.append(bm.faces.new((a[k], a[j], b[j], b[k])))
    c0 = bm.verts.new(P[0] - T[0] * 0.001); c1 = bm.verts.new(P[-1] + T[-1] * R[-1] * tip)
    for k in range(sides):
        j = (k + 1) % sides; new_faces.append(bm.faces.new((c0, rings[0][j], rings[0][k]))); new_faces.append(bm.faces.new((rings[-1][k], rings[-1][j], c1)))
    for f in new_faces: f.material_index = mat
    return P, R

def leafball(c, r, seed, sc=(1, 1, 1), g=0.78, n=40, leaf=0.3, low=-0.65, flat=0.42):
    """잎 뭉치: 울퉁불퉁한 속 공 + 겉에 비늘처럼 겹친 잎 덩이. 재질 0 = 속(조금 어둡게), 1‥2 = 잎"""
    rr = random.Random(seed); bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r * 0.9)
    for v in bm.verts: v.co *= 1 + 0.10 * nz(v.co, 1.6 / r, seed)
    for i in range(n):
        z = 1 - (i + 0.5) / n * (1 - low); a = i * 2.39996 + rr.random() * 0.5; q = math.sqrt(max(0, 1 - z * z))
        d = Vector((q * math.cos(a), q * math.sin(a), z)); up = Vector((0, 0, 1))
        td = (-up + d * d.dot(up))
        if td.length < 0.15: td = d.orthogonal()
        td.normalize(); y = d.cross(td).normalized()
        s = r * leaf * (0.8 + 0.5 * rr.random())
        M = Matrix(((td.x, y.x, d.x, 0), (td.y, y.y, d.y, 0), (td.z, y.z, d.z, 0), (0, 0, 0, 1)))
        M = Matrix.Translation(d * r * (0.9 + 0.08 * rr.random())) @ M @ Matrix.Rotation(-0.3 - 0.2 * rr.random(), 4, 'Y') @ Matrix.Rotation(rr.random() * 0.8 - 0.4, 4, 'Z') @ Matrix.Diagonal((s, s * 0.82, s * flat, 1))
        res = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1); mi = 1 if rr.random() < 0.6 else 2; fs = set()
        for v in res['verts']: v.co.y *= 1 - 0.5 * max(0.0, v.co.x) ** 1.5; v.co.x *= 1.0 + 0.3 * max(0.0, v.co.x); fs.update(v.link_faces)      # 끝이 갸름한 잎 꼴
        bmesh.ops.transform(bm, matrix=M, verts=res['verts'])
        for f in fs: f.material_index = mi
    S = Matrix.Translation(Vector(c)) @ Matrix.Diagonal((sc[0], sc[1], sc[2], 1))
    bmesh.ops.transform(bm, matrix=S, verts=bm.verts[:])
    return new_obj(bm, 'leaf', True, True, [G(max(0.5, g - 0.09)), G(g), G(min(0.95, g + 0.07))])

def foliage(clumps, seed, lo=0.6, hi=0.9, n=40, leaf=0.3, **kw):
    """clumps: [(x, y, z, r) 또는 (x, y, z, r, (sx, sy, sz))]. 높은 뭉치일수록 밝게 (겹이 살도록)"""
    zs = [c[2] for c in clumps]; z0, z1 = min(zs), max(zs); out = []
    for i, c in enumerate(clumps):
        t = 0.5 if z1 - z0 < 1e-6 else (c[2] - z0) / (z1 - z0)
        o = leafball(c[:3], c[3], seed * 31 + i, c[4] if len(c) > 4 else (1, 1, 1), lo + (hi - lo) * t, max(14, int(n * (c[3] / 0.35) ** 1.2)), leaf, **kw)
        W.tint(o); out.append(o)
    return out

def hull(bm, pts, mfn=None):
    vs = [bm.verts.new(p) for p in pts]; r = bmesh.ops.convex_hull(bm, input=vs)
    dead = list({e for e in r['geom_interior'] + r['geom_unused'] if isinstance(e, bmesh.types.BMVert) and e.is_valid})
    faces = [e for e in r['geom'] if isinstance(e, bmesh.types.BMFace)]
    if dead: bmesh.ops.delete(bm, geom=dead, context='VERTS')
    faces = [f for f in faces if f.is_valid]
    bmesh.ops.recalc_face_normals(bm, faces=faces)
    if mfn:
        for f in faces: f.material_index = mfn(f)
    return faces

def rock(bm, c, size, seed, n=7, mfn=None, rot=0.0, lean=0.18):
    """깎인 바위: 층층이 줄어드는 고리의 점들을 감싼 볼록 껍질 (넓은 면이 또렷하다). 바닥은 땅에 살짝 묻힌다. n = 둘레의 모 수"""
    rr = random.Random(seed); pts = []; ca, sa = math.cos(rot), math.sin(rot); lx, ly = rr.uniform(-lean, lean), rr.uniform(-lean, lean)
    for li, (zf, rf) in enumerate(((0.0, 1.0), (0.36, 1.04), (0.74, 0.74), (1.0, 0.32))):
        m = n if li < 3 else max(3, n // 2); a0 = rr.random() * 6.28
        for k in range(m):
            a = a0 + 2 * PI * (k + rr.uniform(-0.3, 0.3)) / m; q = rf * rr.uniform(0.8, 1.0)
            z = -0.025 if li == 0 else (zf + rr.uniform(-0.1, 0.1)) * size[2]
            x, y = (q * math.cos(a) + lx * zf) * size[0], (q * math.sin(a) + ly * zf) * size[1]
            pts.append((c[0] + x * ca - y * sa, c[1] + x * sa + y * ca, c[2] + z))
    return hull(bm, pts, mfn)

def rock_mats(lo=0.62, mid=0.76, hi=0.9, rough=0.8): return [G(mid, rough), G(hi, rough), G(lo, rough), G((mid + hi) / 2, rough)]
def rock_mfn(seed, top=0.55, kd=0.3):
    rr = random.Random(seed)
    def f(face):
        if face.normal.z > top: return 1 if rr.random() < 0.8 else 3
        k = face.normal.x * 0.8 + face.normal.y * 0.4      # 해를 등진 면(오른쪽 · 뒤)은 어둡게, 해를 보는 면은 밝게: 깎인 면이 또렷해진다
        return 2 if k > kd else (3 if k < -0.45 else rr.choice((0, 0, 0, 2, 3)))
    return f

def tuft(bm, p, seed, h=0.12, n=6, w=0.022, spread=0.05):
    """풀 포기: 휘어 눕는 통통한 잎 몇 장"""
    rr = random.Random(seed); p = Vector(p)
    for i in range(n):
        a = 2 * PI * i / n + rr.random() * 0.8; d = Vector((math.cos(a), math.sin(a), 0)); hh = h * (0.7 + 0.6 * rr.random()); lean = spread * (0.6 + rr.random())
        tube(bm, [p + d * 0.01 + Vector((0, 0, -0.01)), p + d * lean * 0.35 + Vector((0, 0, hh * 0.55)), p + d * lean + Vector((0, 0, hh))], [w, w * 0.8, w * 0.25], sides=5, n=3, tip=1.5, mat=i % 2)

def edge_fade(name, px=26):
    """그림자가 틀 가장자리에서 칼로 자른 듯 끊기지 않게, 가장자리 몇 픽셀의 불투명도를 줄인다 (물체는 가장자리에 닿지 않는다)"""
    try:
        from PIL import Image
        p = os.path.join(OUT, name + '_b.png'); im = Image.open(p).convert('RGBA'); w, h = im.size; a = im.getchannel('A'); pa = a.load()
        for y in range(h):
            for x in range(w):
                d = min(x, w - 1 - x, y, h - 1 - y)
                if d < px and pa[x, y]: pa[x, y] = int(pa[x, y] * d / px)
        im.putalpha(a); im.save(p)
    except Exception as e: print('edge_fade', e)

def begin(): W.begin('small', SAMPLES)
def finish(name): W.finish(name, OUT); edge_fade(name)

BARK = (0.105, 0.052, 0.026)
def bark_mats(col=BARK, rough=0.85): return [C(*col, rough), C(col[0] * 1.5, col[1] * 1.45, col[2] * 1.4, rough)]

def trunk(bm, pts, rad, seed=0, sides=14, ridge=0.09, roots=5, root_len=0.14, root_r=0.055, twist=0.06, rfn=None, n=5, tip=0.2):
    """줄기 + 땅을 움켜쥔 짧고 굵은 뿌리"""
    rr = random.Random(seed)
    tube(bm, pts, rad, sides=sides, ridge=ridge, twist=twist, rfn=rfn, namp=0.06, nf=7, seed=seed, n=n, tip=tip)
    p0 = Vector(pts[0]); p0.z = 0; r0 = rad[0]; up = Vector((0, 0, 1))
    for i in range(roots):
        a = 2 * PI * (i + 0.2 + 0.5 * rr.random()) / roots; d = Vector((math.cos(a), math.sin(a), 0)); L = root_len * (0.8 + 0.45 * rr.random()); side = Vector((-d.y, d.x, 0)) * (rr.random() - 0.5) * 0.12
        tube(bm, [p0 + d * r0 * 0.25 + up * r0 * 2.1, p0 + d * r0 * 0.85 + up * r0 * 1.0, p0 + d * (r0 + L * 0.6) + side * 0.6 + up * root_r * 0.75, p0 + d * (r0 + L) + side - up * 0.02],
             [root_r * 1.8, root_r * 1.5, root_r * 1.0, root_r * 0.42], sides=8, ridge=0.06, n=4, tip=1.0)

# ───────────────────────── 나무 ─────────────────────────
def sp_tree0():
    begin(); bm = bmesh.new()
    trunk(bm, [(0.02, 0, -0.02), (-0.03, 0, 0.3), (0.02, 0, 0.62), (0.0, 0, 1.0)], [0.165, 0.125, 0.105, 0.08], seed=3, roots=5, root_len=0.15, root_r=0.06)
    tube(bm, [(0.0, 0, 0.5), (-0.2, -0.03, 0.74), (-0.38, -0.02, 0.94)], [0.075, 0.06, 0.04], sides=10, ridge=0.08)
    tube(bm, [(0.01, 0, 0.56), (0.2, -0.02, 0.78), (0.38, 0.0, 0.96)], [0.07, 0.055, 0.04], sides=10, ridge=0.08)
    o = new_obj(bm, 'trunk', True, True, bark_mats()); B.subsurf(o, 1)
    foliage([(0.0, 0.08, 1.2, 0.41), (-0.41, 0.0, 1.0, 0.26), (0.41, 0.02, 1.02, 0.26), (0.04, 0.05, 1.47, 0.24), (-0.2, -0.2, 1.12, 0.21), (0.21, -0.18, 1.1, 0.2), (-0.25, 0.08, 1.36, 0.21), (0.27, 0.06, 1.33, 0.2),
             (-0.22, 0.3, 1.05, 0.26), (0.24, 0.3, 1.05, 0.25), (0.0, -0.26, 1.24, 0.17)], 11, 0.58, 0.9)
    finish('sp_tree0')

def sp_tree1():
    begin(); bm = bmesh.new()
    trunk(bm, [(-0.2, 0.02, -0.02), (-0.22, 0.02, 0.3), (-0.18, 0.02, 0.62), (-0.2, 0.02, 1.0)], [0.1, 0.078, 0.065, 0.05], seed=5, roots=5, root_len=0.1, root_r=0.04)
    tube(bm, [(-0.2, 0.02, 0.44), (-0.32, 0.0, 0.58), (-0.4, 0.0, 0.72)], [0.04, 0.035, 0.022], sides=8, ridge=0.08)
    trunk(bm, [(0.46, -0.12, -0.02), (0.48, -0.12, 0.2), (0.45, -0.12, 0.42)], [0.048, 0.036, 0.028], seed=7, roots=4, root_len=0.06, root_r=0.02, sides=10)
    o = new_obj(bm, 'trunk', True, True, bark_mats((0.13, 0.07, 0.036))); B.subsurf(o, 1)
    foliage([(-0.2, 0.02, 0.92, 0.28, (1, 1, 1.05)), (-0.26, 0.0, 1.16, 0.28, (1, 1, 1.1)), (-0.14, 0.03, 1.4, 0.25, (1, 1, 1.15)), (-0.2, 0.02, 1.64, 0.19, (1, 1, 1.3)), (-0.42, -0.02, 0.8, 0.16), (-0.02, -0.08, 0.8, 0.17),
             (-0.2, -0.18, 1.06, 0.17), (-0.1, -0.16, 1.3, 0.15)], 21, 0.6, 0.9, n=38)
    foliage([(0.45, -0.12, 0.58, 0.2), (0.36, -0.14, 0.5, 0.13), (0.56, -0.1, 0.52, 0.13), (0.47, -0.12, 0.74, 0.13)], 27, 0.7, 0.92, n=34)
    finish('sp_tree1')

def tier(bm, z, r, h, n, seed, droop=0.14, inner=0.64, mat=0):
    """전나무 한 층: 끝이 처진 별꼴 치마 (갈래마다 능선)"""
    rr = random.Random(seed); a0 = rr.random() * 6.28; top = bm.verts.new((0, 0, z + h)); ring = []; mid = []; fs = []
    for i in range(n * 2):
        a = a0 + PI * i / n + (rr.random() - 0.5) * 0.12; out = i % 2 == 0; q = r * (1.0 + 0.14 * (rr.random() - 0.5)) if out else r * inner
        ring.append(bm.verts.new((q * math.cos(a), q * math.sin(a), z - (droop * r / 0.5 * (0.8 + 0.4 * rr.random()) if out else -0.02))))
        qm = q * (0.52 if out else 0.46); mid.append(bm.verts.new((qm * math.cos(a), qm * math.sin(a), z + h * (0.52 if out else 0.42))))
    cen = bm.verts.new((0, 0, z + 0.06))
    for i in range(n * 2):
        j = (i + 1) % (n * 2); fs.append(bm.faces.new((top, mid[i], mid[j]))); fs.append(bm.faces.new((mid[i], ring[i], ring[j], mid[j]))); f = bm.faces.new((cen, ring[j], ring[i])); f.material_index = mat + 1
    for f in fs: f.material_index = mat

def sp_tree2():
    begin(); bm = bmesh.new()
    trunk(bm, [(0, 0, -0.02), (0.01, 0, 0.25), (0, 0, 0.7)], [0.115, 0.09, 0.07], seed=9, roots=5, root_len=0.1, root_r=0.045)
    o = new_obj(bm, 'trunk', True, True, bark_mats((0.09, 0.045, 0.024))); B.subsurf(o, 1)
    tiers = [(0.42, 0.52, 0.44, 10), (0.66, 0.47, 0.42, 9), (0.89, 0.41, 0.4, 9), (1.1, 0.35, 0.37, 8), (1.3, 0.28, 0.34, 7), (1.48, 0.2, 0.3, 6), (1.62, 0.125, 0.26, 5)]
    for i, (z, r, h, n) in enumerate(tiers):
        bm = bmesh.new(); tier(bm, z, r, h, n, 40 + i); g = 0.58 + 0.32 * i / (len(tiers) - 1)
        o = new_obj(bm, 'tier', False, True, [G(g), G(g - 0.1)]); B.bevel(o, 0.02, 2, 0.35); W.tint(o)
    finish('sp_tree2')

def frond(bm, base, az, L, seed, a0=0.6, a1=-1.25, wmax=0.17, seg=11, mat=0):
    """야자 잎: 휘어 처지는 잎줄기 양쪽에 깃 모양 잎 조각"""
    rr = random.Random(seed); dh = Vector((math.cos(az), math.sin(az), 0)); up = Vector((0, 0, 1)); perp = Vector((-dh.y, dh.x, 0)); p = Vector(base); ds = L / seg; spine = [p.copy()]; tans = []
    for i in range(seg):
        th = a0 + (a1 - a0) * ((i + 0.5) / seg) ** 0.9; t = dh * math.cos(th) + up * math.sin(th); tans.append(t); p = p + t * ds; spine.append(p.copy())
    tans.append(tans[-1])
    tube(bm, spine, [0.02 * (1 - 0.75 * i / seg) for i in range(seg + 1)], sides=5, n=1, tip=1.0, mat=mat)
    for i in range(1, seg + 1):
        t = i / seg; w = wmax * (math.sin(PI * (0.1 + 0.86 * t)) ** 0.6) * (0.85 + 0.3 * rr.random()); tn = tans[i]; nrm = perp.cross(tn).normalized()
        if nrm.z < 0: nrm = -nrm
        for s in (-1, 1):
            ld = (perp * s * 0.86 + tn * 0.42 - nrm * 0.42).normalized(); a = spine[i] - tn * ds * 0.62 + nrm * 0.012; b = spine[i] + tn * ds * 0.62 + nrm * 0.012
            m = spine[i] + ld * w * 0.55 + tn * ds * 0.25 + nrm * 0.02; tipv = spine[i] + ld * w - nrm * w * 0.25
            va, vb, vm, vt = bm.verts.new(a), bm.verts.new(b), bm.verts.new(m + tn * ds * 0.5), bm.verts.new(tipv); vm2 = bm.verts.new(m - tn * ds * 0.5)
            for f in (bm.faces.new((va, vb, vm, vm2)), bm.faces.new((vm2, vm, vt))): f.material_index = mat

def sp_tree3():
    begin(); bm = bmesh.new()
    path = [(-0.2, -0.16, -0.02), (-0.3, -0.12, 0.34), (-0.25, -0.03, 0.74), (-0.1, 0.06, 1.1), (0.08, 0.1, 1.4)]
    def rings(t, k, a): return (1 + 0.2 * (1 - (t * 14) % 1.0)) * (1.0 + 0.55 * max(0, 1 - t * 8) ** 2)
    tube(bm, path, [0.095, 0.08, 0.07, 0.062, 0.058], sides=12, rfn=rings, n=24, tip=0.3)
    o = new_obj(bm, 'trunk', True, True, [C(0.2, 0.125, 0.065, 0.85)])
    top = Vector(path[-1])
    B.put(B.sphere(0.085, top, (1, 1, 1.1), 16), C(0.15, 0.09, 0.045, 0.8))
    nut = C(0.085, 0.045, 0.022, 0.5)
    for (dx, dy, dz, r) in ((-0.075, -0.07, -0.09, 0.06), (0.07, -0.085, -0.1, 0.058), (0.0, -0.11, -0.03, 0.05), (0.1, 0.03, -0.08, 0.052)): B.put(B.sphere(r, top + Vector((dx, dy, dz)), (1, 1, 1.08), 16), nut)
    rr = random.Random(4)
    lay = [(7, 0.68, 0.35, -1.35, 0.62, 0.25), (6, 0.56, 0.8, -1.0, 0.76, 0.6), (3, 0.36, 1.2, -0.4, 0.9, 0.9)]
    for li, (cnt, L, a0, a1, g, off) in enumerate(lay):
        for i in range(cnt):
            bm = bmesh.new(); az = 2 * PI * (i + off) / cnt + (rr.random() - 0.5) * 0.25
            frond(bm, top + Vector((0, 0, 0.03 + 0.02 * li)), az, L * (0.9 + 0.2 * rr.random()), 100 * li + i, a0 + (rr.random() - 0.5) * 0.2, a1 + (rr.random() - 0.5) * 0.25, wmax=0.19 if li < 2 else 0.14)
            gg = g + (rr.random() - 0.5) * 0.1
            o = new_obj(bm, 'frond', False, False, [G(gg, 0.6)]); md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = 0.022; md.offset = 0; W.tint(o)
    # 발밑의 작은 돌
    bm = bmesh.new(); rock(bm, (0.06, -0.22, 0), (0.075, 0.065, 0.06), 3, 6); rock(bm, (-0.42, -0.02, 0), (0.055, 0.05, 0.045), 5, 5)
    o = new_obj(bm, 'peb', False, False, [C(0.3, 0.28, 0.25, 0.85)]); B.bevel(o, 0.008, 2, 0.3)
    finish('sp_tree3')

def branch(bm, p, d, L, r, depth, rr, kink=0.35, shrink=0.7, lshrink=0.78, rmin=0.028, spread=0.75, sides=10, ridge=0.1, stub=0.0, up=0.25, flat=0.45, ends=None):
    """구불구불 갈라지는 가지 (죽은 나무 · 탄 나무). d: 방향 · L: 길이 · r: 굵기"""
    p = Vector(p); d = Vector(d).normalized(); pts = [p.copy()]; n = 3; cur = p.copy(); dd = d.copy()
    for i in range(n):
        dd = (dd + Vector((rr.uniform(-1, 1), rr.uniform(-1, 1) * flat, rr.uniform(-0.6, 1))) * kink + Vector((0, 0, up))).normalized(); cur = cur + dd * (L / n); pts.append(cur.copy())
    r1 = max(r * shrink, rmin * 0.8); last = depth <= 0 or r1 <= rmin
    broken = stub and rr.random() < stub
    rad = [r, r * 0.9, (r + r1) / 2 if not last else r * 0.68, r1 if not last else r * 0.36]
    if broken: pts = pts[:3]; rad = [r, r * 0.9, r * 0.8]
    tube(bm, pts, rad, sides=sides if r > 0.06 else 8, ridge=ridge, twist=0.1, n=4, tip=0.25 if broken else (1.6 if last else 0.3), namp=0.07, nf=8, seed=rr.random() * 9)
    if ends is not None and (last or broken): ends.append((pts[-1].copy(), dd.copy(), rad[-1]))
    if last or broken: return
    k = 2 if rr.random() < 0.8 else 3; side = rr.choice((-1, 1))
    for i in range(k):
        s = side * (1 if i % 2 == 0 else -1); ax = Vector((0, -1, 0)) if abs(dd.y) < 0.8 else Vector((1, 0, 0))
        nd = (Matrix.Rotation(s * spread * (0.6 + 0.6 * rr.random()), 3, ax) @ dd); nd.y = nd.y * 0.7 + rr.uniform(-0.3, 0.3) * flat * 2; nd.normalize()
        sc = 1.0 if i == 0 else 0.8
        branch(bm, pts[-1] - dd * r1 * 0.3, nd, L * lshrink * sc, r1 * (1.0 if i == 0 else 0.85), depth - 1, rr, kink, shrink, lshrink, rmin, spread, sides, ridge, stub, up, flat, ends)

def sp_tree4():
    begin(); bm = bmesh.new(); rr = random.Random(int(os.environ.get('SEED4', '17')))
    bark = (0.12, 0.104, 0.08)
    trunk(bm, [(0, 0, -0.02), (0.04, 0, 0.22), (-0.03, 0, 0.45), (0.02, 0, 0.68)], [0.16, 0.13, 0.115, 0.105], seed=4, roots=5, root_len=0.14, root_r=0.058, ridge=0.12, twist=0.12)
    branch(bm, (0.0, 0, 0.6), (-0.8, 0.0, 1), 0.5, 0.095, 3, rr, kink=0.4, spread=0.75, rmin=0.03)
    branch(bm, (0.03, 0, 0.62), (0.7, 0.05, 1), 0.52, 0.1, 3, rr, kink=0.4, spread=0.75, rmin=0.03)
    branch(bm, (0.0, -0.02, 0.62), (-0.05, -0.25, 1), 0.44, 0.08, 2, rr, kink=0.36, spread=0.7, rmin=0.03)
    # 부러진 옹이 가지
    tube(bm, [(0.08, -0.02, 0.36), (0.22, -0.06, 0.44), (0.3, -0.08, 0.48)], [0.06, 0.05, 0.042], sides=8, ridge=0.1, tip=0.15)
    o = new_obj(bm, 'dead', True, True, bark_mats(bark, 0.9)); B.subsurf(o, 1)
    # 옹이 구멍
    B.put(B.sphere(0.05, (-0.03, -0.118, 0.33), (0.8, 0.4, 1.2), 16), C(0.02, 0.014, 0.012, 0.9))
    t = B.torus(0.05, 0.022, (-0.03, -0.112, 0.33), (PI / 2, 0, 0)); t.scale = (0.85, 1, 1.25); B.put(t, C(bark[0] * 1.25, bark[1] * 1.2, bark[2] * 1.15, 0.9))
    finish('sp_tree4')

def crystal(bm, p, d, L, r, seed, sides=6, mat=0):
    """육각 기둥 수정: 끝이 뾰족하다"""
    rr = random.Random(seed); p = Vector(p); d = Vector(d).normalized(); n = d.orthogonal().normalized(); b = d.cross(n); a0 = rr.random() * 6.28; pts = []
    for (t, k) in ((0.0, 0.72), (0.74 + rr.random() * 0.08, 1.0)):
        for i in range(sides):
            a = a0 + 2 * PI * i / sides; pts.append(p + d * L * t + (n * math.cos(a) + b * math.sin(a)) * r * k * (0.9 + 0.2 * rr.random()))
    off = (n * (rr.random() - 0.5) + b * (rr.random() - 0.5)) * r * 0.5
    pts.append(p + d * L + off)
    for f in hull(bm, pts): f.material_index = mat

def sp_tree5():
    begin()
    # 그루터기 같은 바위 받침 (제 빛깔: 어두운 보랏빛 돌)
    bm = bmesh.new(); rm = [C(0.085, 0.078, 0.11, 0.8), C(0.14, 0.13, 0.175, 0.8), C(0.06, 0.055, 0.08, 0.8), C(0.11, 0.1, 0.14, 0.8)]
    rock(bm, (0, 0, 0), (0.3, 0.25, 0.3), 2, 8, mfn=rock_mfn(1)); rock(bm, (-0.27, -0.06, 0), (0.15, 0.13, 0.16), 3, 6, mfn=rock_mfn(2)); rock(bm, (0.26, 0.05, 0), (0.17, 0.14, 0.19), 4, 6, mfn=rock_mfn(3)); rock(bm, (0.1, -0.22, 0), (0.12, 0.1, 0.11), 6, 6, mfn=rock_mfn(4))
    o = new_obj(bm, 'base', False, False, rm); B.bevel(o, 0.012, 2, 0.3)
    cm = lambda g, e: G(g, 0.12, Coat_Weight=1.0, Coat_Roughness=0.05, Emission_Color=(g, g, g, 1), Emission_Strength=e)
    rr = random.Random(8)
    spec = [((0.0, 0.0, 0.2), (0.04, 0.0, 1), 1.38, 0.15), ((-0.1, -0.02, 0.2), (-0.42, -0.05, 1), 1.0, 0.115), ((0.12, 0.0, 0.2), (0.45, 0.02, 1), 1.08, 0.12), ((-0.02, -0.1, 0.18), (-0.1, -0.5, 1), 0.72, 0.1),
            ((-0.2, 0.0, 0.12), (-0.95, -0.1, 1), 0.66, 0.085), ((0.22, -0.02, 0.14), (1.0, -0.15, 1), 0.7, 0.09), ((0.08, -0.14, 0.14), (0.42, -0.75, 1), 0.5, 0.075), ((0.02, 0.1, 0.2), (0.12, 0.5, 1), 1.0, 0.11),
            ((-0.3, -0.1, 0.04), (-1.3, -0.4, 1), 0.36, 0.055), ((0.34, -0.08, 0.05), (1.4, -0.3, 1), 0.36, 0.055), ((-0.12, -0.2, 0.06), (-0.5, -1.1, 1), 0.34, 0.055), ((-0.14, 0.1, 0.2), (-0.5, 0.45, 1), 0.82, 0.09)]
    for i, (p, d, L, r) in enumerate(spec):
        bm = bmesh.new(); crystal(bm, p, d, L, r, 60 + i)
        o = new_obj(bm, 'cry', False, False, [cm(0.7 + 0.2 * rr.random(), 0.1 + 0.25 * rr.random())]); B.bevel(o, 0.01, 2, 0.3); W.tint(o)
    finish('sp_tree5')

def flower(c, r, petal, core, n=6):
    for i in range(n):
        a = 2 * PI * i / n; o = B.sphere(r * 0.62, (c[0] + math.cos(a) * r * 0.7, c[1] + math.sin(a) * r * 0.7, c[2] + r * 0.12), (1, 1, 0.5), 12); o.rotation_euler = (0, -0.5, a); o.scale = (1.15, 0.75, 0.42); B.put(o, petal)
    B.put(B.sphere(r * 0.42, (c[0], c[1], c[2] + r * 0.28), (1, 1, 0.8), 12), core)

def sp_tree6():
    begin(); rib = 0.15
    def col(path, rad, sides=20, n=6):
        bm = bmesh.new(); P, R = tube(bm, path, rad, sides=sides, ridge=rib, n=n, round_end=True)
        return new_obj(bm, 'cactus', True, True, [G(0.78, 0.6)]), P, R
    body, P, R = col([(0, 0, -0.02), (0, 0, 0.4), (0.0, 0, 0.9), (0, 0, 1.36)], [0.175, 0.2, 0.2, 0.185])
    arms = [([(-0.12, 0, 0.5), (-0.34, -0.02, 0.5), (-0.47, -0.02, 0.64), (-0.47, -0.02, 1.02)], [0.105, 0.115, 0.118, 0.11], 0.7),
            ([(0.12, 0, 0.74), (0.33, -0.01, 0.76), (0.45, -0.01, 0.9), (0.45, -0.01, 1.22)], [0.1, 0.108, 0.11, 0.102], 0.86),
            ([(0.0, -0.12, 0.3), (0.03, -0.27, 0.3), (0.04, -0.33, 0.4), (0.04, -0.33, 0.52)], [0.075, 0.08, 0.082, 0.078], 0.88)]
    objs = [(body, 0.78)]
    for path, rad, g in arms:
        o, _, _ = col(path, rad, 16, 6); o.data.materials.clear(); o.data.materials.append(G(g, 0.6)); objs.append((o, g))
    for o, g in objs: B.subsurf(o, 1); W.tint(o)
    # 가시 자리 (아이보리 점): 능선을 따라 드문드문
    iv = C(0.7, 0.64, 0.42, 0.6); dots = bmesh.new()
    def areoles(path, rad, sides, step=0.12):
        Pp, Rr = smooth_path(path, rad, 8); acc = 0; prev = Pp[0]; T0 = None; nrm = None
        N = len(Pp)
        for i in range(N):
            T = (Pp[min(i + 1, N - 1)] - Pp[max(i - 1, 0)]).normalized()
            nrm = T.orthogonal().normalized() if nrm is None else (T0.rotation_difference(T) @ nrm)
            b = T.cross(nrm).normalized(); nrm = b.cross(T).normalized(); T0 = T
            acc += (Pp[i] - prev).length; prev = Pp[i]
            if acc < step: continue
            acc = 0
            for k in range(0, sides, 2):
                a = 2 * PI * k / sides; v = Pp[i] + (nrm * math.cos(a) + b * math.sin(a)) * Rr[i] * (1 + rib) * 0.975
                bmesh.ops.create_icosphere(dots, subdivisions=1, radius=0.0095, matrix=Matrix.Translation(v))
    areoles([(0, 0, 0.1), (0, 0, 0.4), (0.0, 0, 0.9), (0, 0, 1.36)], [0.18, 0.2, 0.2, 0.185], 20)
    for path, rad, g in arms: areoles(path[1:], rad[1:], 16, 0.11)
    new_obj(dots, 'dots', True, True, [iv])
    pk = C(0.9, 0.2, 0.34, 0.5); yl = C(1.0, 0.62, 0.1, 0.5); wh = C(0.95, 0.82, 0.74, 0.5)
    flower((0.0, -0.02, 1.535), 0.09, pk, yl, 7); flower((-0.47, -0.03, 1.125), 0.055, wh, yl, 6); flower((0.45, -0.02, 1.318), 0.052, pk, yl, 6)
    bm = bmesh.new(); rock(bm, (0.26, -0.2, 0), (0.08, 0.065, 0.06), 3, 6); rock(bm, (-0.25, -0.14, 0), (0.06, 0.05, 0.045), 5, 5); rock(bm, (0.38, -0.12, 0), (0.045, 0.04, 0.04), 7, 5)
    o = new_obj(bm, 'peb', False, False, [C(0.32, 0.28, 0.23, 0.85)]); B.bevel(o, 0.008, 2, 0.3)
    finish('sp_tree6')

def sp_tree7():
    begin(); rr = random.Random(int(os.environ.get('SEED7', '23')))
    char = [C(0.02, 0.019, 0.021, 0.55, Coat_Weight=0.2, Coat_Roughness=0.35), C(0.05, 0.047, 0.05, 0.75)]
    ember = B.emit((1.0, 0.21, 0.02, 1), 1.8); outer = bmesh.new(); inner = bmesh.new()
    def cracks(seed, th=-0.04, depth=0.3):
        def f(t, k, a):
            if k % 3 != 0: return 1.0 + 0.04 * math.sin(k * 2.1 + t * 9)
            m = nz((math.cos(a) * 1.5, math.sin(a) * 1.5, t * 1.7), 1.0, seed)
            return 1.0 - (depth if m > th else 0.05)
        return f
    def charred(path, rad, seed, sides=24, n=7, tip=0.15, roots=0):
        if roots: trunk(outer, path, rad, seed=seed, sides=sides, ridge=0.0, roots=roots, root_len=0.09, root_r=0.05, twist=0.03, rfn=cracks(seed), n=n, tip=tip)
        else: tube(outer, path, rad, sides=sides, rfn=cracks(seed), twist=0.03, n=n, tip=tip, namp=0.05, nf=7, seed=seed)
        tube(inner, path, [r * 0.85 for r in rad], sides=12, n=n, tip=0.05)
    charred([(0.02, 0, -0.02), (0.05, 0, 0.25), (-0.04, 0, 0.52), (-0.02, 0, 0.82), (-0.06, 0.0, 1.12)], [0.185, 0.15, 0.13, 0.112, 0.09], 3, sides=24, roots=5)
    charred([(-0.02, 0, 0.56), (0.2, 0.02, 0.8), (0.42, 0.02, 0.98), (0.5, 0.02, 1.26)], [0.1, 0.09, 0.075, 0.058], 7, sides=24, n=5)
    charred([(-0.04, 0, 0.74), (-0.2, -0.02, 0.86), (-0.33, -0.03, 0.9)], [0.075, 0.066, 0.058], 5, sides=18, n=4)
    # 삐죽하게 부러진 줄기 꼭대기와 잔가지
    for (x, y, h, r) in ((0.02, 0.0, 0.24, 0.05), (-0.06, 0.02, 0.15, 0.045), (-0.02, -0.04, 0.11, 0.04)): tube(outer, [(-0.06 + x * 0.5, y, 1.1), (-0.06 + x, y, 1.1 + h * 0.5), (-0.06 + x * 1.7, y, 1.1 + h)], [r, r * 0.7, r * 0.2], sides=6, tip=1.2)
    branch(outer, (0.5, 0.02, 1.22), (0.35, 0.0, 1), 0.34, 0.056, 1, rr, kink=0.35, spread=0.8, rmin=0.03, stub=0.3)
    branch(outer, (0.3, 0.02, 0.9), (1, -0.1, 0.5), 0.26, 0.05, 0, rr, kink=0.3, rmin=0.03)
    branch(outer, (-0.02, 0.0, 0.95), (-1, 0.0, 1.2), 0.26, 0.045, 0, rr, kink=0.3, rmin=0.03)
    o = new_obj(outer, 'burnt', True, True, char); B.subsurf(o, 1)
    new_obj(inner, 'ember', True, True, [ember])
    # 발밑의 숯 조각과 불씨
    bm = bmesh.new()
    for i, (x, y, s) in enumerate(((0.32, -0.16, 0.06), (-0.3, -0.2, 0.05), (0.14, -0.3, 0.045), (-0.42, 0.02, 0.04))): rock(bm, (x, y, 0), (s, s * 0.8, s * 0.7), 30 + i, 5)
    o = new_obj(bm, 'coal', False, False, [C(0.03, 0.028, 0.03, 0.7)]); B.bevel(o, 0.006, 2, 0.3)
    for (x, y, r) in ((0.33, -0.17, 0.028), (-0.29, -0.215, 0.022)): B.put(B.sphere(r, (x, y, 0.04), (1, 1, 0.7), 10), B.emit((1.0, 0.22, 0.03, 1), 1.5))
    finish('sp_tree7')

# ───────────────────────── 지형 ─────────────────────────
def mound_mat(lo=0.62, hi=0.9, h=0.45, feather=0.04):
    """둔덕의 재질: 발치는 어둡고 마루는 밝게 (높이를 따라) · 맨 아래 가장자리는 투명하게 스며 땅과 이어진다"""
    m = B.mat('tint', (0.8, 0.8, 0.8, 1), 0.0, 0.85); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    geo = nt.nodes.new('ShaderNodeNewGeometry'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(geo.outputs['Position'], sep.inputs[0])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.interpolation_type = 'SMOOTHSTEP'; mr.inputs[1].default_value = 0.0; mr.inputs[2].default_value = h; mr.inputs[3].default_value = lo; mr.inputs[4].default_value = hi
    cx = nt.nodes.new('ShaderNodeCombineXYZ'); nt.links.new(sep.outputs['Z'], mr.inputs[0])
    # 그린 듯한 음영을 조금 보탠다: 오른쪽 뒤를 보는 비탈은 더 어둡게 (어느 쪽에서 보아도 둔덕의 볼륨이 읽히도록)
    dt = nt.nodes.new('ShaderNodeVectorMath'); dt.operation = 'DOT_PRODUCT'; nt.links.new(geo.outputs['Normal'], dt.inputs[0]); dt.inputs[1].default_value = (-0.62, -0.45, 0.64)
    ms = nt.nodes.new('ShaderNodeMapRange'); ms.inputs[1].default_value = 0.1; ms.inputs[2].default_value = 0.75; ms.inputs[3].default_value = 0.62; ms.inputs[4].default_value = 1.0; nt.links.new(dt.outputs['Value'], ms.inputs[0])
    mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; nt.links.new(mr.outputs[0], mu.inputs[0]); nt.links.new(ms.outputs[0], mu.inputs[1])
    for i in range(3): nt.links.new(mu.outputs[0], cx.inputs[i])
    nt.links.new(cx.outputs[0], b.inputs['Base Color'])
    ma = nt.nodes.new('ShaderNodeMapRange'); ma.interpolation_type = 'SMOOTHSTEP'; ma.inputs[1].default_value = 0.004; ma.inputs[2].default_value = feather; ma.inputs[3].default_value = 0.0; ma.inputs[4].default_value = 1.0
    nt.links.new(sep.outputs['Z'], ma.inputs[0]); nt.links.new(ma.outputs[0], b.inputs['Alpha'])
    return m

def mound(bumps, seed, nx=96, ny=64, x0=-0.92, x1=0.92, y0=-0.62, y1=0.62):
    """부드러운 둔덕: bumps = [(cx, cy, rx, ry, h)]. 가장자리는 기울기 0 으로 땅에 스민다. → (물체, 높이 함수)"""
    def hf(x, y):
        s = 0.0
        for (cx, cy, rx, ry, h) in bumps:
            a = math.atan2(y - cy, x - cx); k = 1 + 0.07 * math.sin(3 * a + seed) + 0.05 * math.sin(5 * a + seed * 2.3)
            q = math.hypot((x - cx) / (rx * k), (y - cy) / (ry * k))
            if q < 1: s += (h * (1 - q ** 2.0) ** 0.85) ** 6
        hh = s ** (1 / 6)
        return hh * (1 + 0.07 * nz((x, y, 0), 5.0, seed)) if hh > 0 else 0.0
    bm = bmesh.new(); vs = {}
    for i in range(nx + 1):
        for j in range(ny + 1):
            x = x0 + (x1 - x0) * i / nx; y = y0 + (y1 - y0) * j / ny; h = hf(x, y); vs[(i, j)] = (x, y, h)
    made = {}
    def V(k):
        if k not in made: x, y, h = vs[k]; made[k] = bm.verts.new((x, y, h if h > 1e-4 else -0.004))
        return made[k]
    for i in range(nx):
        for j in range(ny):
            ks = ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))
            if max(vs[k][2] for k in ks) > 1e-4: bm.faces.new([V(k) for k in ks])
    return new_obj(bm, 'mound', True, False), hf

def hill(name, bumps, seed, tufts, stones, bushes):
    begin(); o, hf = mound(bumps, seed); o.data.materials.append(mound_mat(0.64, 0.94, max(b[4] for b in bumps))); W.tint(o)
    bm = bmesh.new(); rr = random.Random(seed)
    for i, (x, y, s) in enumerate(tufts): tuft(bm, (x, y, hf(x, y)), seed * 10 + i, h=0.15 * s, n=7, w=0.026 * s, spread=0.07 * s)
    t = new_obj(bm, 'tufts', True, True, [G(0.62, 0.7), G(0.86, 0.7)]); W.tint(t)
    for i, (x, y, r) in enumerate(bushes): W.tint(leafball((x, y, hf(x, y) + r * 0.45), r, seed * 3 + i, (1.15, 1.0, 0.8), 0.66 + 0.1 * (i % 2), 16, 0.4, low=-0.2))
    bm = bmesh.new(); sm = [C(0.3, 0.3, 0.285, 0.85), C(0.42, 0.42, 0.4, 0.85), C(0.22, 0.22, 0.21, 0.85), C(0.36, 0.36, 0.34, 0.85)]
    for i, (x, y, s) in enumerate(stones): rock(bm, (x, y, hf(x, y) - s * 0.1), (s, s * 0.85, s * 0.8), seed * 7 + i, 6, mfn=rock_mfn(seed + i), rot=rr.random() * 3)
    st = new_obj(bm, 'stones', False, False, sm); B.bevel(st, 0.01, 2, 0.3)
    finish(name)

def sp_hill0():
    hill('sp_hill0', [(-0.1, 0.04, 0.6, 0.42, 0.46), (0.36, -0.08, 0.34, 0.32, 0.3), (-0.44, 0.02, 0.27, 0.3, 0.26)], 3,
         [(-0.3, -0.2, 1.0), (0.12, -0.06, 1.1), (0.46, -0.24, 0.9), (-0.54, -0.06, 0.8), (0.22, 0.2, 1.0), (-0.2, 0.2, 0.9), (0.56, 0.0, 0.8)], [(0.2, -0.3, 0.075), (0.31, -0.33, 0.042), (-0.46, -0.24, 0.055)], [(-0.02, -0.26, 0.075), (0.42, 0.06, 0.06)])

def sp_hill1():
    hill('sp_hill1', [(0.12, 0.04, 0.58, 0.42, 0.42), (-0.36, -0.06, 0.36, 0.33, 0.34), (0.48, 0.04, 0.24, 0.28, 0.24)], 8,
         [(0.32, -0.18, 1.0), (-0.06, -0.04, 1.0), (-0.44, -0.24, 1.0), (0.54, -0.1, 0.8), (-0.28, 0.2, 0.9), (0.16, 0.22, 1.0), (-0.6, 0.0, 0.8)], [(-0.16, -0.3, 0.07), (0.44, -0.27, 0.055), (-0.05, -0.34, 0.038)], [(0.14, -0.27, 0.07), (-0.5, 0.08, 0.06)])

def crag(bm, c, rx, ry, h, seed, sides=6, apex=(0.0, 0.0), prof=None, jit=0.07, cap=0.8, gully=0.68, zj=0.05):
    """깎인 바위 봉우리: 꼭대기에서 발치까지 능선과 골이 번갈아 내려오고 (별꼴 단면), 중간중간 턱이 진다.
       재질 0 = 보통, 1 = 밝은 턱/꼭대기, 2 = 어두운 절벽, 3 = 중간"""
    rr = random.Random(seed); prof = prof or ([(1.0, 0.0), (0.88, 0.22), (0.7, 0.25), (0.56, 0.52), (0.4, 0.55), (0.2, 0.84), (0.0, 1.0)] if h > 0.72 else [(1.0, 0.0), (0.84, 0.3), (0.64, 0.36), (0.3, 0.76), (0.0, 1.0)])
    n = sides * 2; a0 = rr.random() * 6.28; ang = [a0 + 2 * PI * (k + rr.uniform(-0.22, 0.22)) / n for k in range(n)]
    colr = [(1.0 if k % 2 == 0 else gully) * rr.uniform(0.9, 1.1) for k in range(n)]; colm = [rr.choice((0, 0, 3, 2)) for k in range(n)]; colz = [rr.uniform(-1, 1) * zj for k in range(n)]; rings = []
    for li, (pr, pz) in enumerate(prof[:-1]):
        ring = []
        for k in range(n):
            a = ang[k] + rr.uniform(-0.05, 0.05); g = colr[k] if k % 2 == 0 else colr[k] + (1 - colr[k]) * pz * 0.4
            q = pr * g * (1 + jit * rr.uniform(-1, 1)); z = -0.02 if li == 0 else h * (pz + 0.02 * rr.uniform(-1, 1) + colz[k] * math.sin(PI * pz))
            ring.append(bm.verts.new((c[0] + apex[0] * pz + rx * q * math.cos(a), c[1] + apex[1] * pz + ry * q * math.sin(a), c[2] + z)))
        rings.append(ring)
    top = bm.verts.new((c[0] + apex[0], c[1] + apex[1], c[2] + h)); fs = []
    for a, b in zip(rings, rings[1:]):
        for k in range(n):
            j = (k + 1) % n
            if k % 2 == 0: quad = [bm.faces.new((a[k], a[j], b[j])), bm.faces.new((a[k], b[j], b[k]))]
            else: quad = [bm.faces.new((a[k], a[j], b[k])), bm.faces.new((a[j], b[j], b[k]))]
            for f in quad: f.material_index = colm[k]
            fs += quad
    for k in range(n): f = bm.faces.new((rings[-1][k], rings[-1][(k + 1) % n], top)); f.material_index = colm[k]; fs.append(f)
    bmesh.ops.recalc_face_normals(bm, faces=fs)
    for f in fs:
        zc = (f.calc_center_median().z - c[2]) / h
        if zc > cap + (rr.random() - 0.5) * 0.08: f.material_index = 1
        elif f.normal.z > 0.7: f.material_index = 1 if rr.random() < 0.75 else 3
        else:
            k = f.normal.x * 0.8 + f.normal.y * 0.4
            if k > 0.35: f.material_index = 2
            elif k < -0.5 and f.material_index == 2: f.material_index = 3
    return fs

def mountain(name, crags, rocks, seed):
    begin(); bm = bmesh.new()
    for i, cr in enumerate(crags): crag(bm, cr[0], cr[1], cr[2], cr[3], seed * 13 + i, **(cr[4] if len(cr) > 4 else {}))
    o = new_obj(bm, 'mount', False, False, rock_mats(0.56, 0.7, 0.9, 0.82)); B.bevel(o, 0.014, 2, 0.25); W.tint(o)
    bm = bmesh.new()
    for i, (x, y, s) in enumerate(rocks): rock(bm, (x, y, 0), (s, s * 0.85, s * 0.9), seed * 5 + i, 6, mfn=rock_mfn(seed + i), rot=i * 1.3)
    o = new_obj(bm, 'scree', False, False, rock_mats(0.6, 0.74, 0.9, 0.82)); B.bevel(o, 0.01, 2, 0.3); W.tint(o)
    finish(name)

def sp_mount0():
    mountain('sp_mount0', [((0.0, 0.06, 0), 0.5, 0.4, 1.68, {'apex': (-0.05, 0.0), 'sides': 6}), ((-0.42, 0.0, 0), 0.32, 0.33, 0.95, {'apex': (0.05, 0.0), 'sides': 5, 'cap': 0.84}), ((0.42, 0.02, 0), 0.32, 0.33, 0.78, {'apex': (-0.04, 0.0), 'sides': 5, 'cap': 0.88}),
                           ((0.14, -0.22, 0), 0.3, 0.22, 0.55, {'sides': 5, 'cap': 2}), ((-0.22, -0.24, 0), 0.24, 0.2, 0.42, {'sides': 4, 'cap': 2})],
             [(-0.56, -0.3, 0.1), (0.5, -0.32, 0.09), (0.02, -0.42, 0.07), (-0.36, -0.4, 0.055), (0.66, -0.16, 0.06)], 2)

def sp_mount1():
    mountain('sp_mount1', [((-0.26, 0.05, 0), 0.43, 0.38, 1.46, {'apex': (0.05, 0.0), 'sides': 6}), ((0.3, 0.04, 0), 0.41, 0.37, 1.14, {'apex': (0.06, 0.0), 'sides': 5, 'cap': 0.82}), ((0.02, -0.16, 0), 0.34, 0.27, 0.7, {'sides': 5, 'cap': 2}),
                           ((-0.52, -0.14, 0), 0.2, 0.24, 0.5, {'sides': 4, 'cap': 2}), ((0.54, -0.16, 0), 0.19, 0.22, 0.42, {'sides': 4, 'cap': 2})],
             [(-0.2, -0.4, 0.09), (0.3, -0.38, 0.075), (0.62, -0.3, 0.055), (-0.6, -0.34, 0.06)], 5)

def sp_mount2():
    mountain('sp_mount2', [((0.12, 0.05, 0), 0.5, 0.4, 1.56, {'apex': (0.12, 0.0), 'sides': 6, 'prof': [(1.0, 0.0), (0.9, 0.16), (0.76, 0.19), (0.66, 0.4), (0.52, 0.43), (0.4, 0.66), (0.26, 0.69), (0.13, 0.9), (0.0, 1.0)]}),
                           ((-0.36, 0.02, 0), 0.36, 0.35, 1.1, {'apex': (-0.04, 0.0), 'sides': 5, 'cap': 0.84}), ((0.52, -0.04, 0), 0.2, 0.26, 0.6, {'sides': 4, 'cap': 2}), ((-0.06, -0.22, 0), 0.32, 0.24, 0.52, {'sides': 5, 'cap': 2}),
                           ((-0.58, -0.1, 0), 0.14, 0.2, 0.4, {'sides': 4, 'cap': 2})],
             [(0.34, -0.36, 0.09), (-0.44, -0.36, 0.08), (0.6, -0.3, 0.05), (-0.04, -0.44, 0.05)], 9)

def cut(o, co, no):
    """평면 너머를 잘라 내고 단면을 메운다 (부러진 꼭대기 · 떨어져 나간 모서리)"""
    bm = bmesh.new(); bm.from_mesh(o.data)
    r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=Vector(co), plane_no=Vector(no).normalized(), clear_outer=True)
    es = [e for e in r['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
    if es:
        try: bmesh.ops.holes_fill(bm, edges=es, sides=0)
        except Exception: pass
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free(); return o

def fluted(z0, z1, r0, r1, flutes=10, depth=0.12, steps=60, lip=0.014):
    bm = bmesh.new(); rings = []; prof = [(r0 - lip, z0), (r0, z0 + lip), (r1, z1 - lip), (r1 - lip, z1)]
    def fr(r, i): return r * (1 - depth * (0.5 + 0.5 * math.cos(flutes * 2 * PI * i / steps)) ** 1.5)
    for (r, z) in prof: rings.append([bm.verts.new((fr(r, i) * math.cos(2 * PI * i / steps), fr(r, i) * math.sin(2 * PI * i / steps), z)) for i in range(steps)])
    for a, b in zip(rings, rings[1:]):
        for i in range(steps): j = (i + 1) % steps; bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    return new_obj(bm, 'drum', False, True)

def sp_pillar():
    begin(); m = [G(0.68, 0.8), G(0.8, 0.8), G(0.88, 0.8), G(0.74, 0.8), G(0.62, 0.8)]
    p1 = B.box((0.46, 0.46, 0.13), (0, 0, 0.065), bev=0.02); cut(p1, (0.2, -0.2, 0.1), (1, -1, 0.9)); B.put(p1, m[0], False); B.bevel(p1, 0.012, 2)
    p2 = B.box((0.39, 0.39, 0.08), (0, 0, 0.17), bev=0.018); B.put(p2, m[3], False)
    t1 = B.torus(0.172, 0.036, (0, 0, 0.24)); t1.scale = (1, 1, 0.9); B.put(t1, m[1])
    t2 = B.torus(0.158, 0.022, (0, 0, 0.285)); B.put(t2, m[2])
    drums = [(0.29, 0.66, 0.16, 0.156, m[1]), (0.668, 1.02, 0.156, 0.15, m[2]), (1.028, 1.5, 0.15, 0.142, m[3])]
    parts = [p1, p2, t1, t2]
    for i, (z0, z1, r0, r1, mm) in enumerate(drums):
        d = fluted(z0, z1, r0, r1); d.rotation_euler = (0, 0, i * 0.11)
        if i == 2: cut(d, (0, 0, 1.36), (0.5, -0.25, 1)); cut(d, (0.02, 0, 1.47), (-0.9, 0.3, 1)); cut(d, (-0.06, -0.05, 1.3), (-0.6, -0.9, 0.55))
        if i == 1: cut(d, (0.14, -0.085, 0.98), (1, -0.6, 1.1))
        d.data.materials.append(mm)
        for p in d.data.polygons: p.use_smooth = abs(p.normal.z) < 0.5 and p.area < 0.004
        B.bevel(d, 0.006, 2, 0.5); parts.append(d)
    # 떨어진 조각
    bm = bmesh.new(); rock(bm, (0.36, -0.14, 0), (0.1, 0.085, 0.11), 4, 6, mfn=rock_mfn(1)); rock(bm, (-0.34, -0.2, 0), (0.07, 0.06, 0.07), 6, 5, mfn=rock_mfn(2)); rock(bm, (0.26, -0.3, 0), (0.045, 0.04, 0.045), 8, 5, mfn=rock_mfn(3))
    rb = new_obj(bm, 'rubble', False, False, rock_mats(0.62, 0.74, 0.88)); B.bevel(rb, 0.008, 2, 0.3); parts.append(rb)
    for o in parts: W.tint(o)
    finish('sp_pillar')

def sp_bush():
    begin(); bm = bmesh.new()
    for (x, y) in ((-0.1, -0.02), (0.1, 0.0), (0.0, -0.08)): tube(bm, [(x * 0.3, y * 0.3, -0.02), (x, y, 0.1), (x * 1.8, y * 1.8, 0.2)], [0.03, 0.024, 0.016], sides=6)
    new_obj(bm, 'stems', True, True, bark_mats((0.1, 0.055, 0.03)))
    foliage([(0.0, 0.03, 0.27, 0.2), (-0.18, -0.02, 0.17, 0.155), (0.18, 0.0, 0.18, 0.155), (0.02, -0.15, 0.15, 0.14), (-0.1, 0.12, 0.2, 0.14), (0.12, 0.12, 0.2, 0.13), (0.07, -0.02, 0.38, 0.12), (-0.1, -0.05, 0.32, 0.11)],
            51, 0.6, 0.92, n=34, leaf=0.34)
    finish('sp_bush')

def rocks(name, spec, seed, chips=()):
    begin(); bm = bmesh.new()
    for i, (c, size, n, rot) in enumerate(spec): rock(bm, c, size, seed * 11 + i, n, mfn=rock_mfn(seed * 3 + i, 0.5, 0.1), rot=rot)
    o = new_obj(bm, 'rock', False, False, rock_mats(0.56, 0.74, 0.9, 0.8)); B.bevel(o, 0.016, 3, 0.25); W.tint(o)
    if chips:
        bm = bmesh.new()
        for i, (x, y, s) in enumerate(chips): rock(bm, (x, y, 0), (s, s * 0.8, s * 0.8), seed * 17 + i, 5, mfn=rock_mfn(seed + i))
        o = new_obj(bm, 'chips', False, False, rock_mats(0.6, 0.75, 0.9, 0.8)); B.bevel(o, 0.007, 2, 0.3); W.tint(o)
    finish(name)

def sp_rock0():
    rocks('sp_rock0', [((0.02, 0.03, 0), (0.29, 0.25, 0.46), 8, 0.3), ((-0.22, -0.1, 0), (0.17, 0.15, 0.24), 6, 1.0), ((0.24, -0.12, 0), (0.13, 0.12, 0.16), 6, 2.0)], 4, [(0.36, -0.24, 0.05), (-0.38, -0.22, 0.04), (0.04, -0.3, 0.04)])

def sp_rock1():
    rocks('sp_rock1', [((-0.16, 0.06, 0), (0.2, 0.18, 0.3), 7, 0.2), ((0.15, 0.0, 0), (0.17, 0.15, 0.22), 6, 1.4), ((-0.02, -0.18, 0), (0.12, 0.11, 0.13), 6, 2.6)], 7, [(0.3, -0.2, 0.045), (-0.32, -0.14, 0.04)])

JOBS = {'sp_tree0': sp_tree0, 'sp_tree1': sp_tree1, 'sp_tree2': sp_tree2, 'sp_tree3': sp_tree3, 'sp_tree4': sp_tree4, 'sp_tree5': sp_tree5, 'sp_tree6': sp_tree6, 'sp_tree7': sp_tree7,
        'sp_hill0': sp_hill0, 'sp_hill1': sp_hill1, 'sp_mount0': sp_mount0, 'sp_mount1': sp_mount1, 'sp_mount2': sp_mount2, 'sp_pillar': sp_pillar, 'sp_bush': sp_bush, 'sp_rock0': sp_rock0, 'sp_rock1': sp_rock1}
if __name__ == '__main__':
    for k, f in JOBS.items():
        if not ONLY or k in ONLY:
            f(); print('DONE', k, flush=True)
            mk = os.environ.get('WMARK')
            if mk: open(os.path.join(mk, k + '.done'), 'w').write('ok')
