# 4.5.0 장비 아이콘 (방어구 넷): 판금 · 가죽 조끼 · 법복 · 도복   (python gear_a.py <out dir> [계열[:빛깔] …])
#   heavy light robe gi  ×  gear_look.variants(계열)  →  <out dir>/gr_<계열>_<빛깔>.png (320x320 RGBA, 투명 배경)
#   계열마다 모형은 하나, 빛깔(재질 단계 다섯 + 전설의 색)만 바뀐다. 전설(L.legend)은 작은 꾸밈 하나가 더 붙는다.
#   옷은 "단면을 쌓은 겉면"(Surf) 위에 띠 · 끈 · 조각을 얹어 만든다: 몸통은 z 로, 소매는 팔 방향으로 쌓는다.
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import gear_look as GL
import bpy, bmesh
from mathutils import Matrix, Vector, Quaternion
OUT = sys.argv[1]; ARGS = sys.argv[2:]
R = 320; SMP = int(os.environ.get('GA_S', '96'))
rad = math.radians; PI = math.pi; TAU = 2 * PI

# ───────── 겉면: 단면(가운데 c, 두 축 u · v)을 t 를 따라 쌓고 사이를 부드럽게 잇는다 ─────────
class Surf:
    """keys: [(t, c, u, v[, 주름 깊이])].  P(th, t) = c + (u·sin th − v·cos th).  몸통이면 th = 0 이 앞(−y), th = 90° 가 +x."""
    def __init__(s, keys, p=2.0, k=0, ph=0.0):
        s.ts = [q[0] for q in keys]
        s.vs = [list(q[1]) + list(q[2]) + list(q[3]) + [q[4] if len(q) > 4 else 0.0] for q in keys]
        n = len(keys); s.ms = []
        for i in range(n):
            a = max(i - 1, 0); b = min(i + 1, n - 1); d = s.ts[b] - s.ts[a]
            s.ms.append([(y - x) / d for x, y in zip(s.vs[a], s.vs[b])])
        s.e = 2.0 / p; s.k = k; s.ph = ph
    def sec(s, t):
        ts = s.ts; t = min(max(t, ts[0]), ts[-1]); i = 0
        while i < len(ts) - 2 and t > ts[i + 1]: i += 1
        h = ts[i + 1] - ts[i]; x = (t - ts[i]) / h; x2 = x * x; x3 = x2 * x
        a = 2 * x3 - 3 * x2 + 1; b = x3 - 2 * x2 + x; c = -2 * x3 + 3 * x2; d = x3 - x2
        return [a * p0 + b * h * m0 + c * p1 + d * h * m1 for p0, m0, p1, m1 in zip(s.vs[i], s.ms[i], s.vs[i + 1], s.ms[i + 1])]
    def P(s, th, t):
        q = s.sec(t); sn = math.sin(th); cs = math.cos(th)
        a = math.copysign(abs(sn) ** s.e, sn); b = math.copysign(abs(cs) ** s.e, cs)
        if s.k and q[9]: r = 1 + q[9] * math.cos(s.k * th + s.ph); a *= r; b *= r
        return Vector((q[0] + q[3] * a - q[6] * b, q[1] + q[4] * a - q[7] * b, q[2] + q[5] * a - q[8] * b))
    def C(s, t): return Vector(s.sec(t)[:3])
    def D(s, th, t, e=2e-3): return (s.P(th + e, t) - s.P(th - e, t)) / (2 * e), (s.P(th, t + e) - s.P(th, t - e)) / (2 * e)
    def N(s, th, t):
        a, b = s.D(th, t); n = a.cross(b)
        return n.normalized() if n.length > 1e-9 else Vector((0, 0, 1))
    def Q(s, th, t, h=0.0):
        p = s.P(th, t); return p + s.N(th, t) * h if h else p

def torso(keys, p=2.0, k=0, ph=0.0):
    """keys: [(z, rx, ry[, 주름 깊이[, cy]])]"""
    return Surf([(q[0], (0, q[4] if len(q) > 4 else 0, q[0]), (q[1], 0, 0), (0, q[2], 0), q[3] if len(q) > 3 else 0) for q in keys], p, k, ph)

def sleeve(s0, d, ln, prof, p=2.0):
    """어깨 s0 에서 d 쪽으로 뻗는 소매. prof: [(t 0‥1, 옆 반지름, 위 반지름, 아래 반지름)].  th = 0 이 위, 180° 가 아래."""
    d = Vector(d).normalized(); dn = Vector((0, 0, -1)); dn = (dn - d * d.dot(dn)).normalized(); fw = dn.cross(d)
    return Surf([(t, Vector(s0) + d * ln * t + dn * (rd - ru) / 2, fw * rs, dn * (ru + rd) / 2) for (t, rs, ru, rd) in prof], p)

def _mesh(bm, mat, name):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return B.put(B.obj(name, me), mat)

def _rnd(x, p): x = min(abs(x), 1.0); return (1 - x ** p) ** (1.0 / p)

def grid(S, rows, mat, closed=False, name='grid'):
    """rows[i][j] = (th, t, 겉면에서 띄운 높이). i 는 길이 쪽, j 는 너비 쪽."""
    bm = bmesh.new(); V = [[bm.verts.new(S.Q(*q)) for q in row] for row in rows]; n = len(V)
    for i in range(n if closed else n - 1):
        a = V[i]; b = V[(i + 1) % n]
        for j in range(len(a) - 1): bm.faces.new((a[j], b[j], b[j + 1], a[j + 1]))
    return _mesh(bm, mat, name)

def shell(S, t0, t1, mat, nt=20, na=64, h=0.0, a0=-PI, a1=PI, cap0=False, cap1=False, hole=None, name='shell'):
    """겉면 그대로의 껍데기. hole(th, t) 가 참인 칸은 뚫는다."""
    full = abs(a1 - a0 - TAU) < 1e-6; bm = bmesh.new(); V = []
    for i in range(na if full else na + 1):
        th = a0 + (a1 - a0) * i / na; V.append([bm.verts.new(S.Q(th, t0 + (t1 - t0) * j / nt, h)) for j in range(nt + 1)])
    n = len(V)
    for i in range(n if full else n - 1):
        a = V[i]; b = V[(i + 1) % n]; thm = a0 + (a1 - a0) * (i + 0.5) / na
        for j in range(nt):
            if hole and hole(thm, t0 + (t1 - t0) * (j + 0.5) / nt): continue
            bm.faces.new((a[j], b[j], b[j + 1], a[j + 1]))
    if full:
        for (on, j, t, up) in ((cap0, 0, t0, False), (cap1, nt, t1, True)):
            if not on: continue
            c = bm.verts.new(S.C(t))
            for i in range(n):
                a = V[i][j]; b = V[(i + 1) % n][j]; bm.faces.new((a, b, c) if up else (b, a, c))
    return _mesh(bm, mat, name)

def solid(o, th, lining=None):
    """안쪽으로 두께를 준다. lining 이 있으면 안쪽 면은 그 재질(안감)."""
    md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = th; md.offset = -1
    if lining: o.data.materials.append(lining); md.material_offset = 1; md.material_offset_rim = 0
    return o

def band(S, lo, hi, h, mat, a0=-PI, a1=PI, na=72, m=8, p=6, prof=None, sink=0.012, ends=0.0, name='band'):
    """t 가 lo‥hi 인 띠를 겉면 위에 h 만큼 도드라지게 (lo · hi 는 th 의 함수여도 된다). 가장자리는 겉면 속으로 가라앉는다."""
    full = abs(a1 - a0 - TAU) < 1e-6; rows = []
    for i in range(na if full else na + 1):
        x = i / na; th = a0 + (a1 - a0) * x; l = lo(th) if callable(lo) else lo; u = hi(th) if callable(hi) else hi
        e = 1.0 if (full or not ends) else _rnd(max(0.0, 1 - min(x, 1 - x) * (a1 - a0) / ends), 4)
        row = []
        for j in range(m + 1):
            s = -math.cos(PI * j / m); f = prof(s) if prof else _rnd(s, p)
            row.append((th, l + (u - l) * (s + 1) / 2, f * e * (h + sink) - sink))
        rows.append(row)
    return grid(S, rows, mat, full, name)

def chaikin(path, n=2):
    for _ in range(n):
        out = [path[0]]
        for (a0, a1), (b0, b1) in zip(path, path[1:]):
            out.append((0.75 * a0 + 0.25 * b0, 0.75 * a1 + 0.25 * b1)); out.append((0.25 * a0 + 0.75 * b0, 0.25 * a1 + 0.75 * b1))
        out.append(path[-1]); path = out
    return path

def resample(path, n, rs=0.5):
    ls = [0.0]
    for (a0, a1), (b0, b1) in zip(path, path[1:]): ls.append(ls[-1] + math.hypot(rs * (b0 - a0), b1 - a1))
    out = []; k = 0
    for i in range(n + 1):
        d = ls[-1] * i / n
        while k < len(path) - 2 and ls[k + 1] < d: k += 1
        x = (d - ls[k]) / max(ls[k + 1] - ls[k], 1e-9); out.append((path[k][0] + (path[k + 1][0] - path[k][0]) * x, path[k][1] + (path[k + 1][1] - path[k][1]) * x))
    return out

def ribbon(S, path, w, h, mat, n=40, m=8, p=4, sink=0.012, closed=False, caps=True, smooth=2, name='ribbon'):
    """겉면 위의 길 path [(th, t), …] 를 따라 너비 w, 높이 h 의 끈을 얹는다. closed 면 path 를 그대로(촘촘히 준 것으로) 쓴다."""
    pts = list(path) if closed else resample(chaikin(path, smooth) if smooth and len(path) > 2 else path, n)
    N = len(pts); P = [S.P(th, t) for th, t in pts]; cum = [0.0]
    for a, b in zip(P, P[1:]): cum.append(cum[-1] + (b - a).length)
    rows = []
    for i, (th, t) in enumerate(pts):
        a = P[i - 1] if i > 0 else (P[-1] if closed else P[0]); b = P[i + 1] if i < N - 1 else (P[0] if closed else P[-1])
        T = (b - a).normalized(); Nn = S.N(th, t); Bv = Nn.cross(T).normalized()
        Pa, Pt = S.D(th, t); A = Pa.dot(Pa); Bq = Pa.dot(Pt); Cq = Pt.dot(Pt); r1 = Pa.dot(Bv); r2 = Pt.dot(Bv); det = A * Cq - Bq * Bq or 1e-9
        da = (r1 * Cq - r2 * Bq) / det; dt = (A * r2 - Bq * r1) / det
        ww = w(cum[i] / cum[-1]) if callable(w) else w; ef = 1.0; wf = 1.0
        if caps and not closed:
            x = max(0.0, 1 - min(cum[i], cum[-1] - cum[i]) / (ww / 2)); ef = _rnd(x, 4); wf = _rnd(x, 2)
        row = []
        for j in range(m + 1):
            s = -math.cos(PI * j / m); row.append((th + da * s * ww / 2 * wf, t + dt * s * ww / 2 * wf, _rnd(s, p) * ef * (h + sink) - sink))
        rows.append(row)
    return grid(S, rows, mat, closed, name)

def patch(S, ea, eb, h, mat, n=20, m=6, name='patch'):
    """두 가장자리 ea · eb [(th, t), …] 사이를 메우는 납작한 조각"""
    A = resample(ea, n); Bp = resample(eb, n)
    return grid(S, [[(a0 + (b0 - a0) * j / m, a1 + (b1 - a1) * j / m, h) for j in range(m + 1)] for (a0, a1), (b0, b1) in zip(A, Bp)], mat, False, name)

def ring(f, n=96): return [(-PI + TAU * i / n, f(-PI + TAU * i / n)) for i in range(n)]

def place(o, S, th, t, h=0.0, spin=0.0):
    """물체의 +z 를 겉면의 바깥쪽에 맞춰 붙인다 (+y 는 되도록 위)"""
    q = S.N(th, t).to_track_quat('Z', 'Y')
    if spin: q = q @ Quaternion((0, 0, 1), spin)
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q; o.location = S.Q(th, t, h); return o

def stud(S, th, t, r, mat, h=0.0):
    return place(B.put(B.sphere(r, scale=(1, 1, 0.7), seg=12), mat), S, th, t, h)

def jewel(S, th, t, r, L, h=0.0, trim=None):
    """금 테를 두른 빛나는 보석"""
    place(B.put(B.cyl(r * 1.28, r * 0.5, bev=r * 0.2, verts=32), trim or L.trim), S, th, t, h)
    place(B.put(B.sphere(r, scale=(1, 1, 0.62), seg=24), L.gem), S, th, t, h + r * 0.3)

def buckle(S, th, t, w, ht, h, frame, inner, gem=None):
    place(B.put(B.box((w, ht, 0.07), bev=0.022), frame), S, th, t, h)
    place(B.put(B.box((w * 0.46, ht * 0.46, 0.085), bev=0.01), inner), S, th, t, h)
    if gem: place(B.put(B.sphere(min(w, ht) * 0.2, scale=(1, 1, 0.7), seg=16), gem), S, th, t, h + 0.04)

# ───────── 빛깔 ─────────
def bc(m): return tuple(m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value)
def lum(c): return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def lift(c, ref, g=0.4):
    """어두운 색을 ref 쪽으로 조금 올린다 (서로의 밝기 차례는 그대로 남는다)"""
    l = max(lum(c), 1e-4)
    return c if l >= ref else tone(c, (ref / l) ** g)
def tone(c, k): return (min(c[0] * k, 1), min(c[1] * k, 1), min(c[2] * k, 1), 1)
def cloth(name, col, rough=0.6, sheen=0.4, coat=0.35):
    return B.mat(name, col, 0.0, rough, Coat_Weight=coat, Coat_Roughness=0.22, Sheen_Weight=sheen, Sheen_Roughness=0.45)
def void(): return B.mat('void', (0.004, 0.004, 0.005, 1), 0.0, 0.9)

def legend_cloth(L, r_main=0.13, r_dark=0.07):
    """전설의 몸 빛깔: 주색 · 어두운 쪽 · 덧색(깃 · 끈).  너무 어두운 색(shadow · dark · bomb)은 검은 판에서 사라지지 않게
    조금 올려 새로 만들고, 그때의 덧색은 어두운 쪽이 아니라 한결 밝은 쪽으로 잡는다 (어두운 몸 위에서 깃과 끈이 보이게)."""
    a = bc(L.cloth); d = bc(L.cloth_d); deep = lum(a) < r_main
    main = cloth('cloth_up', lift(a, r_main), 0.5, 0.6, 0.5) if deep else L.cloth
    dark = cloth('cloth_d_up', lift(d, r_dark), 0.55, 0.5, 0.4) if lum(d) < r_dark else L.cloth_d
    acc = cloth('cloth_acc', tone(lift(a, r_main), 2.3), 0.5, 0.6, 0.5) if deep else dark
    return main, dark, acc

def finish(cat, var, pitch=0.0, yaw=0.0, roll=0.0, fill=0.86):
    """모두 한 뿌리에 묶어 돌리고, 틀의 fill 만큼 차게 카메라를 맞춘다 (icons_c 와 같은 방식)"""
    sc = bpy.context.scene
    e = bpy.data.objects.new('root', None); sc.collection.objects.link(e)
    for o in sc.objects:
        if o is not e and o.parent is None and o.type in ('MESH', 'CURVE', 'EMPTY'): o.parent = e
    e.matrix_world = Matrix.Rotation(rad(roll), 4, 'Y') @ Matrix.Rotation(rad(pitch), 4, 'X') @ Matrix.Rotation(rad(yaw), 4, 'Z')
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    xs = []; zs = []
    for o in sc.objects:
        if o.type != 'MESH' or o.hide_render: continue
        ev = o.evaluated_get(dg); me = ev.to_mesh(); mw = ev.matrix_world
        for v in me.vertices:
            p = mw @ v.co; xs.append(p.x); zs.append(p.z)
        ev.to_mesh_clear()
    w = max(xs) - min(xs); h = max(zs) - min(zs)
    B.cam_ortho(max(w, h) / fill, 0, 0, ((max(xs) + min(xs)) / 2, 0, (max(zs) + min(zs)) / 2))
    B.render(OUT + '/gr_' + cat + '_' + var + '.png')

# ───────── 판금: 가슴판 · 어깨받이 · 허리 아래 겹판 ─────────
def heavy(L):
    vd = void()
    T = torso([(-1.04, .72, .49), (-0.80, .64, .43), (-0.50, .49, .34), (-0.22, .56, .39), (0.08, .70, .46), (0.34, .74, .49), (0.58, .66, .43),
               (0.76, .47, .33), (0.87, .33, .27), (0.95, .30, .25), (1.04, .34, .28)], p=2.2)
    shell(T, -1.0, 0.92, vd, h=-0.06, cap0=True, cap1=True, na=40)                                                   # 속 (목 구멍이 검게 보인다)
    shell(T, -0.56, 0.88, L.metal_d, nt=24)                                                                          # 속판 (배에서 드러난다)
    low = lambda th: -0.06 - 0.22 * math.exp(-(th / 0.42) ** 2)
    band(T, low, 0.86, 0.05, L.metal, p=14, m=16, na=96)                                                             # 가슴판 (아래가 가운데로 뾰족하다)
    ribbon(T, ring(lambda th: low(th) + 0.035, 120), 0.085, 0.088, L.trim, closed=True, p=3)                         # 가슴판 아랫단의 테
    ribbon(T, [(0, 0.82), (0, low(0) + 0.04)], 0.08, 0.095, L.trim, p=2.4, caps=False, n=30)                         # 가슴의 능선
    band(T, -0.58, -0.44, 0.06, L.trim, p=4)                                                                         # 허리띠
    lame = lambda s: (0.30 + 0.35 * (1 - s)) * (_rnd(s, 10) if s < 0 else 1.0)                                        # 아래로 갈수록 도드라지는 겹판
    band(T, -1.04, -0.74, 0.055, L.metal, prof=lame, m=12)
    band(T, -0.80, -0.52, 0.06, L.metal, prof=lame, m=12)
    band(T, -1.04, -0.965, 0.095, L.trim, p=3)                                                                       # 아랫단의 테
    for k in range(-4, 5): stud(T, k * 0.3, -0.72, 0.036, L.trim, 0.058)                                             # 겹판의 못
    o = shell(T, 0.85, 1.04, L.metal, nt=8); solid(o, 0.05, L.metal_d)                                               # 목가리개
    band(T, 0.975, 1.04, 0.04, L.trim, p=3)
    Dm = Surf([(i / 8, (0, 0, 0.33 * math.sin(rad(i * 11))), (0.43 * math.cos(rad(i * 11)), 0, 0), (0, 0.47 * math.cos(rad(i * 11)), 0)) for i in range(9)])
    for sx in (-1, 1):                                                                                               # 어깨받이: 겹친 판 둘
        for (sc, loc, tilt) in ((0.90, (sx * 0.23, 0, -0.14), 20), (1.0, (0, 0, 0), 0)):
            e = bpy.data.objects.new('pauldron', None); bpy.context.scene.collection.objects.link(e)
            parts = [shell(Dm, 0, 1, L.metal, nt=12, na=48, cap0=True, cap1=True), band(Dm, 0.0, 0.2, 0.03, L.trim, p=3, na=48)]
            if sc == 1.0: parts += [stud(Dm, a, 0.36, 0.034, L.trim) for a in (-0.9, -0.3, 0.3, 0.9)]
            for q in parts: q.parent = e
            e.matrix_world = Matrix.Translation((sx * 0.80, 0, 0.61)) @ Matrix.Rotation(sx * rad(36), 4, 'Y') @ Matrix.Translation(loc) @ Matrix.Rotation(sx * rad(tilt), 4, 'Y') @ Matrix.Scale(sc, 4)
    if L.legend: jewel(T, 0, 0.36, 0.1, L, 0.085)                                                                     # 전설: 가슴의 보석
    finish('heavy', L.name, 11, 24)

# ───────── 가죽 조끼 ─────────
def light(L):
    vd = void(); leg = L.name.startswith('l_')
    if leg: body, dark, acc = legend_cloth(L)
    else:
        k = {'iron': 0.8, 'steel': 0.95, 'gild': 1.05, 'star': 0.95, 'gold': 1.12}[L.name]; br = GL.lin('#8a5a36')
        body = cloth('leather', tone(br, k), 0.5, 0.25, 0.45); dark = cloth('leather_d', tone(GL.lin('#4a2c18'), k), 0.55, 0.2, 0.4)
    J = torso([(-1.06, .62, .43), (-0.80, .57, .40), (-0.45, .47, .34), (-0.10, .53, .37), (0.30, .60, .40), (0.54, .60, .39), (0.72, .44, .31),
               (0.84, .27, .23), (0.93, .26, .22), (1.02, .30, .25)], p=2.3)
    shell(J, -1.02, 0.9, vd, h=-0.06, cap0=True, cap1=True, na=40)
    shell(J, -1.06, 0.86, body, nt=44, na=96)
    patch(J, [(0, -0.60), (-0.25, -1.058)], [(0, -0.60), (0.25, -1.058)], 0.004, vd)                                 # 앞자락의 트임
    for sg in (-1, 1): ribbon(J, [(0, -0.585), (sg * 0.27, -1.05)], 0.045, 0.04, L.trim, n=20, p=3)
    ylo = lambda th: 0.47 - 0.13 * math.exp(-(th / 0.5) ** 2) - 0.06 * math.exp(-((abs(th) - PI) / 0.6) ** 2)
    band(J, ylo, 0.87, 0.028, dark, p=14, m=14, na=96)                                                               # 어깨 덧판
    ribbon(J, ring(lambda th: ylo(th) + 0.02, 120), 0.05, 0.062, L.trim, closed=True, p=3)                           # 덧판의 테
    for k in range(-5, 6):
        if k: stud(J, k * 0.27, ylo(k * 0.27) + 0.115, 0.03, L.trim, 0.03)
    o = shell(J, 0.84, 1.02, dark, nt=8); solid(o, 0.045, dark)                                                      # 선 깃
    band(J, 0.965, 1.02, 0.03, L.trim, p=3)
    for sx in (-1, 1):                                                                                               # 짧은 어깨 날개와 쇠 테
        Sl = sleeve((sx * 0.48, 0, 0.50), (sx * 0.90, 0, -0.44), 0.44, [(0, .22, .22, .22), (0.5, .26, .24, .26), (1, .31, .27, .31)])
        o = shell(Sl, 0, 1, body, nt=10, na=40); solid(o, 0.035, dark)
        shell(Sl, 0, 0.45, vd, h=-0.05, cap1=True, na=32)
        band(Sl, 0.6, 1.0, 0.035, L.metal, p=5, na=48)
        band(Sl, 0.56, 0.66, 0.05, L.trim, p=3, na=48)
    for z in (0.22, -0.02, -0.24):                                                                                   # 앞을 여미는 끈과 죔쇠
        ribbon(J, [(-0.46, z), (0.46, z)], 0.095, 0.035, dark, n=24)
        buckle(J, 0, z, 0.17, 0.15, 0.04, L.trim if leg else L.metal, dark)
    ribbon(J, [(0, 0.36), (0, -0.40)], 0.035, 0.016, dark, p=2, n=20)                                                # 앞섶의 이음
    band(J, -0.55, -0.37, 0.045, L.black if not leg else dark, p=5)                                                  # 허리띠
    buckle(J, -0.42, -0.46, 0.26, 0.24, 0.05, L.metal, L.trim if L.trim is not L.metal else dark, L.gem)
    band(J, -1.06, -0.985, 0.04, L.trim, p=3, na=96)                                                                 # 아랫단
    for k in range(-6, 7):
        if abs(k) > 0: stud(J, k * 0.24 + (0.12 if k > 0 else -0.12), -0.90, 0.03, L.trim)
    if L.legend: jewel(J, 0, 0.80, 0.085, L, 0.02)                                                                    # 전설: 목의 보석
    finish('light', L.name, 11, 24)

# ───────── 법복: 두건 · 넓은 소매 · 허리끈 ─────────
def robe(L):
    vd = void(); leg = L.name.startswith('l_')
    if leg: body, lining, sash = legend_cloth(L)
    else:
        body = cloth('robe', GL.lin('#4b2a96'), 0.55, 0.5, 0.4); lining = cloth('robe_d', GL.lin('#28154f'), 0.6, 0.4, 0.3); sash = L.cloth
    trim = L.metal if L.name == 'gold' else L.trim                                                                   # 금 단계: 밝은 금은 천 위에서 은빛으로 보여 짙은 금을 쓴다
    Rb = torso([(-1.50, .80, .62, .07), (-1.20, .68, .52, .05), (-0.70, .52, .40, .02), (-0.20, .40, .31), (0.15, .47, .34), (0.45, .52, .35),
                (0.62, .46, .32), (0.76, .30, .25), (0.84, .24, .21)], p=2.0, k=10)
    shell(Rb, -1.46, 0.8, vd, h=-0.06, cap0=True, cap1=True, na=40)
    shell(Rb, -1.50, 0.84, body, nt=44, na=120)
    band(Rb, -1.50, -1.36, 0.03, trim, p=4, na=120)                                                                # 아랫단
    ribbon(Rb, [(0, 0.74), (0, -1.40)], 0.13, 0.026, trim, p=6, n=60, caps=False)                                  # 앞 가운데의 띠
    band(Rb, -0.33, -0.09, 0.045, sash, p=4)                                                                         # 허리끈
    for (a, z) in ((-0.62, -1.0), (-0.36, -0.88)):                                                                   # 늘어진 끈 두 가닥
        ribbon(Rb, [(-0.5, -0.24), (a, z)], 0.115, 0.036, sash, n=30)
        ribbon(Rb, [(a - (a + 0.5) * 0.2, z + 0.15), (a, z)], 0.118, 0.046, trim, n=10, caps=False, p=6)
    place(B.put(B.cyl(0.125, 0.06, bev=0.025, verts=32), trim), Rb, -0.5, -0.21, 0.05)                              # 끈 고리
    for sx in (-1, 1):                                                                                               # 아래로 늘어지는 넓은 소매
        Sl = sleeve((sx * 0.36, 0, 0.50), (sx * 0.86, -0.20, -0.50), 1.12,
                    [(0, .20, .20, .20), (0.3, .22, .20, .26), (0.6, .25, .20, .42), (0.85, .28, .20, .62), (1, .30, .20, .74)])
        o = shell(Sl, 0, 1, body, nt=20, na=48); solid(o, 0.03, lining)
        shell(Sl, 0, 0.5, vd, h=-0.05, cap1=True, na=32)
        band(Sl, 0.87, 1.0, 0.03, trim, p=4, na=64)
    Hd = torso([(0.70, .25, .22, 0, 0), (0.84, .34, .31, 0, .02), (1.02, .41, .40, 0, .05), (1.22, .38, .39, 0, .09), (1.38, .27, .30, 0, .14), (1.50, .10, .12, 0, .20)])
    face = lambda th, z: (th / 0.80) ** 2 + ((z - 1.10) / 0.25) ** 2 < 1
    o = shell(Hd, 0.70, 1.50, body, nt=40, na=96, hole=face, cap1=True); solid(o, 0.035, lining)                     # 두건
    ribbon(Hd, [(0.80 * math.cos(TAU * i / 64), 1.10 + 0.25 * math.sin(TAU * i / 64)) for i in range(64)], 0.10, 0.04, trim, closed=True)
    if L.legend:                                                                                                      # 전설: 금 목걸이 깃
        ribbon(Rb, [(-1.25, 0.70), (-0.6, 0.60), (0, 0.46), (0.6, 0.60), (1.25, 0.70)], 0.085, 0.05, trim, n=40, smooth=1)
    jewel(Rb, 0, 0.50, 0.085, L, 0.03, trim)                                                                                # 가슴의 보석
    finish('robe', L.name, 10, 24)

# ───────── 도복: 엇여민 깃 · 띠 ─────────
def gi(L):
    vd = void(); leg = L.name.startswith('l_')
    if leg: body, fold, lapel = legend_cloth(L); belt = L.trim
    else:
        body = cloth('gi', GL.lin('#efe9da'), 0.7, 0.3, 0.15); fold = cloth('gi_d', GL.lin('#b3a88f'), 0.75, 0.3, 0.1)
        belt = L.metal if L.name == 'gold' else L.trim                                                               # 금 단계의 밝은 금(L.trim)은 아이보리 옷 위에서 은빛으로 보여 짙은 금(L.metal)을 쓴다
        lapel = {'iron': L.cloth_d, 'steel': L.cloth_d, 'gild': L.black, 'star': L.cloth, 'gold': L.metal}[L.name]
    G = torso([(-1.00, .66, .46, .04), (-0.75, .60, .42, .02), (-0.38, .47, .34), (-0.05, .52, .36), (0.30, .58, .38), (0.52, .58, .37), (0.70, .42, .30),
               (0.82, .25, .22), (0.96, .235, .21)], p=2.2, k=8)
    top = [(PI, .875), (2.2, .875), (1.5, .87), (0.85, .83), (0.44, .56), (0.10, .16), (-0.40, -0.32)]                # 겉깃 (입은 이의 왼쪽이 위)
    und = [(-PI, .875), (-2.2, .875), (-1.5, .87), (-0.85, .83), (-0.44, .56), (-0.10, .16), (0.10, -0.02)]            # 속깃
    def vneck(th, z):                                                                                                # 두 깃 사이는 뚫는다
        if z < 0.20: return False
        a = 0.10 + (z - 0.18) * (0.44 - 0.10) / (0.56 - 0.18) if z < 0.56 else (0.44 + (z - 0.56) * (0.85 - 0.44) / (0.83 - 0.56) if z < 0.83 else 0.85 + (z - 0.83) * 5)
        return abs(th) < a
    shell(G, -0.96, 0.80, vd, h=-0.06, cap0=True, cap1=True, na=40)
    shell(G, -1.00, 0.94, body, nt=50, na=96, hole=vneck)
    for sx in (-1, 1):                                                                                               # 넓고 짧은 소매
        Sl = sleeve((sx * 0.44, 0, 0.40), (sx * 0.88, -0.12, -0.46), 0.86, [(0, .22, .22, .24), (0.5, .25, .23, .29), (1, .28, .24, .34)])
        o = shell(Sl, 0, 1, body, nt=14, na=48); solid(o, 0.03, fold)
        shell(Sl, 0, 0.5, vd, h=-0.05, cap1=True, na=32)
        band(Sl, 0.84, 1.0, 0.022, lapel, p=6, na=64)
    ribbon(G, und, 0.16, 0.035, lapel, n=60, p=5, caps=False)
    ribbon(G, top, 0.16, 0.06, lapel, n=60, p=5, caps=False)
    ribbon(G, [(-0.46, -0.44), (-0.60, -0.98)], 0.045, 0.02, fold, n=16, p=2)                                        # 겉자락의 끝선
    band(G, -1.00, -0.93, 0.016, fold, p=4, na=96)                                                                   # 아랫단
    band(G, -0.48, -0.29, 0.05, belt, p=4)                                                                           # 띠
    for (a, z) in ((-0.22, -0.92), (0.20, -0.86)):                                                                   # 띠의 두 끝
        ribbon(G, [(0, -0.40), (a, z)], 0.125, 0.04, belt, n=24)
    place(B.put(B.box((0.22, 0.2, 0.11), bev=0.045, seg=4), belt), G, 0, -0.385, 0.06)                                # 매듭
    if L.legend: jewel(G, 0, -0.385, 0.075, L, 0.12)                                                                  # 전설: 매듭의 보석
    finish('gi', L.name, 10, 24)

JOBS = {'heavy': heavy, 'light': light, 'robe': robe, 'gi': gi}
todo = []
for a in (ARGS or list(JOBS)):
    c, _, v = a.partition(':')
    todo += [(c, x) for x in ([v] if v else GL.variants(c))]
for c, v in todo:
    B.reset(R, SMP); B.rig(); JOBS[c](GL.look(v)); print('DONE', c, v, flush=True)
