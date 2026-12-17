# 5.0 세계 조각 B1 — 마을 건물 · 울타리 · 다리 (블렌더 3D → 스프라이트)
#   python world_b1.py <out dir> [names...]      (WS=<samples> 로 표본 수를 낮춰 빨리 볼 수 있다)
#   건물은 W.begin('big') : 자리 x -1.5..1.5, y -1.0..1.0, 문은 남쪽(앞) 가운데 x = 0.   울타리 · 다리는 W.begin('small') : 꼭 한 칸.
#   카메라가 정북을 보므로 보이는 것은 남쪽 면과 윗면뿐이다 → 공은 앞벽과 지붕에 들인다.
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
import world_lib as W, bl_lib as B

OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/bl/w'
ONLY = sys.argv[2:]
SMP = int(os.environ.get('WS', '96'))
PI = math.pi
R = random.Random(11)
rad = math.radians

# ───────────────────────── 빛깔 · 재질 ─────────────────────────
def lin(c):
    c /= 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def hx(h, k=1.0):
    h = h.lstrip('#'); return tuple(min(1.0, lin(int(h[i:i + 2], 16)) * k) for i in (0, 2, 4)) + (1,)

_MC = {}
def start(kind):
    global R
    W.begin(kind, SMP); _MC.clear(); R = random.Random(11)

def M(h, rough=0.75, var=0.0, metal=0.0, hue=0.0, ao=0.0):
    """빛깔 재질. var > 0 이면 조각(섬)마다 밝기가 조금씩 다르다 (기와 · 돌 · 널빤지가 한 장씩 살아난다). ao > 0 이면 틈이 어두워진다."""
    key = (h, rough, var, metal, hue, ao)
    if key in _MC: return _MC[key]
    m = B.mat('m', hx(h), metal, rough)
    if var or ao:
        nt = m.node_tree; b = nt.nodes['Principled BSDF']; hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value = hx(h); val = None
        g = nt.nodes.new('ShaderNodeNewGeometry')
        if var:
            mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[3].default_value = 1.0 - var; mr.inputs[4].default_value = 1.0 + var * 0.7
            nt.links.new(g.outputs['Random Per Island'], mr.inputs[0]); val = mr.outputs[0]
        if ao:
            an = nt.nodes.new('ShaderNodeAmbientOcclusion'); an.inputs['Distance'].default_value = 0.1; an.samples = 3
            ma = nt.nodes.new('ShaderNodeMapRange'); ma.inputs[1].default_value = 0.35; ma.inputs[2].default_value = 0.95; ma.inputs[3].default_value = 1.0 - ao; ma.inputs[4].default_value = 1.0
            nt.links.new(an.outputs['AO'], ma.inputs[0])
            if val is None: val = ma.outputs[0]
            else:
                mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; nt.links.new(val, mu.inputs[0]); nt.links.new(ma.outputs[0], mu.inputs[1]); val = mu.outputs[0]
        nt.links.new(val, hs.inputs['Value'])
        if hue and var:
            mm = nt.nodes.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = 7.31; ml = nt.nodes.new('ShaderNodeMath'); ml.operation = 'FRACT'
            mh = nt.nodes.new('ShaderNodeMapRange'); mh.inputs[3].default_value = 0.5 - hue; mh.inputs[4].default_value = 0.5 + hue
            nt.links.new(g.outputs['Random Per Island'], mm.inputs[0]); nt.links.new(mm.outputs[0], ml.inputs[0]); nt.links.new(ml.outputs[0], mh.inputs[0]); nt.links.new(mh.outputs[0], hs.inputs['Hue'])
        nt.links.new(hs.outputs[0], b.inputs['Base Color'])
    _MC[key] = m; return m

def EM(h, s=2.0):
    key = ('e', h, s)
    if key not in _MC: _MC[key] = B.emit(hx(h), s)
    return _MC[key]
def GOLD(): return M('#e2b254', 0.3, 0.0, 1.0)
def IRON(): return M('#3a3a42', 0.45, 0.0, 0.85)
def STEEL(): return M('#c6ccd6', 0.28, 0.0, 1.0)
TIMBER = '#553a26'

def P(o, m, smooth=False):
    B.put(o, m, smooth); return o

def basis(X, Y, Z, c):
    m = Matrix.Identity(4)
    for i, v in enumerate((X, Y, Z)): m[0][i], m[1][i], m[2][i] = v[0], v[1], v[2]
    m[0][3], m[1][3], m[2][3] = c[0], c[1], c[2]; return m

def TR(loc=(0, 0, 0), rot=(0, 0, 0), size=(1, 1, 1)):
    return Matrix.Translation(loc) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((size[0], size[1], size[2], 1))

def xf(objs, mx):
    bpy.context.view_layer.update()      # 방금 만든 물체의 자리(loc)가 행렬에 들어가게 한다
    for o in objs: o.matrix_world = mx @ o.matrix_world
    return objs

# ───────────────────────── 한 메시에 조각을 모으는 틀 ─────────────────────────
class MB:
    def __init__(s): s.bm = bmesh.new(); s.n = 0
    def box(s, size, loc, rot=(0, 0, 0), mx=None):
        m = TR(loc, rot, size); bmesh.ops.create_cube(s.bm, size=1.0, matrix=(mx @ m) if mx else m); s.n += 1; return s
    def boxm(s, mx):
        bmesh.ops.create_cube(s.bm, size=1.0, matrix=mx); s.n += 1; return s
    def cyl(s, r, h, loc=(0, 0, 0), rot=(0, 0, 0), verts=12, r2=None, smooth=True, mx=None, scale=(1, 1, 1)):
        m = TR(loc, rot, scale)
        ret = bmesh.ops.create_cone(s.bm, cap_ends=True, cap_tris=False, segments=verts, radius1=r, radius2=r if r2 is None else r2, depth=h, matrix=(mx @ m) if mx else m); s.n += 1
        if smooth and verts > 4:
            fs = set()
            for v in ret['verts']: fs.update(v.link_faces)
            for f in fs:
                if len(f.verts) == 4 or (r2 is not None and r2 < 1e-4 and len(f.verts) == 3): f.smooth = True
        return s
    def ball(s, r, loc=(0, 0, 0), scale=(1, 1, 1), seg=12, rot=(0, 0, 0), mx=None):
        m = TR(loc, rot, scale)
        ret = bmesh.ops.create_uvsphere(s.bm, u_segments=seg, v_segments=max(4, seg // 2 + 1), radius=r, matrix=(mx @ m) if mx else m); s.n += 1
        fs = set()
        for v in ret['verts']: fs.update(v.link_faces)
        for f in fs: f.smooth = True
        return s
    def prism(s, pts, mx):
        """2D 다각형(xy)을 z -0.5..0.5 로 세운 기둥을 mx 로 옮겨 넣는다."""
        lo = [s.bm.verts.new(mx @ Vector((x, y, -0.5))) for (x, y) in pts]; hi = [s.bm.verts.new(mx @ Vector((x, y, 0.5))) for (x, y) in pts]; n = len(pts)
        s.bm.faces.new(hi); s.bm.faces.new(lo[::-1]); s.n += 1
        for i in range(n):
            j = (i + 1) % n; s.bm.faces.new((lo[i], lo[j], hi[j], hi[i]))
        return s
    def wall(s, pts, y, t=0.05):
        """앞을 보는 판: 2D (x, z) 다각형을 남쪽 면 y 에 두께 t 로 세운다 (앞면이 y - t/2)."""
        return s.prism(pts, basis((1, 0, 0), (0, 0, 1), (0, t, 0), (0, y, 0)))
    def done(s, mat, bev=0.0, seg=2, name='mb'):
        if not s.n: s.bm.free(); return None
        bmesh.ops.recalc_face_normals(s.bm, faces=s.bm.faces)
        me = bpy.data.meshes.new(name); s.bm.to_mesh(me); s.bm.free(); o = B.obj(name, me)
        if bev: B.bevel(o, bev, seg)
        me.materials.append(mat); return o

def rect(cx, cy, w, h, ang=0.0):
    c, s = math.cos(ang), math.sin(ang)
    return [(cx + x * c - y * s, cy + x * s + y * c) for (x, y) in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))]
def rot2(pts, ang, cx=0.0, cy=0.0):
    c, s = math.cos(ang), math.sin(ang)
    return [(cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c) for (x, y) in pts]
def sc2(pts, k, dx=0.0, dy=0.0): return [(x * k + dx, y * k + dy) for (x, y) in pts]
def arc(cx, cy, rx, ry, a0, a1, n): return [(cx + rx * math.cos(rad(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(rad(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]

# ───────────────────────── 지붕 ─────────────────────────
SCALLOP = [(-0.5, -0.5), (0.5, -0.5)] + arc(0, 0.12, 0.5, 0.38, 0, 180, 8)
POINT = [(-0.5, -0.5), (0.5, -0.5), (0.5, 0.18), (0.0, 0.5), (-0.5, 0.18)]
ARCH = arc(0, 0, 0.5, 1.0, 0, 180, 6)

def _cut(poly, f):
    """볼록 다각형을 f(p) >= 0 인 쪽만 남긴다."""
    out = []
    for i in range(len(poly)):
        a = poly[i]; b = poly[(i + 1) % len(poly)]; fa = f(a); fb = f(b)
        if fa >= 0: out.append(a)
        if (fa >= 0) != (fb >= 0):
            t = fa / (fa - fb); out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    return out

def tiles(mb, p0, u, d, Wd, L, tw=0.18, step=0.2, th=0.035, style='slate', jit=0.0, gap=0.93, stagger=True, clip=0.0):
    """비탈 한 면에 기와를 줄줄이 겹쳐 깐다. p0 = 용마루 쪽 왼쪽 끝, u = 용마루 방향, d = 비탈을 내려가는 방향. clip = 우진각(네 면 지붕)의 귀마루 깎기."""
    p0 = Vector(p0); u = Vector(u).normalized(); d = Vector(d).normalized(); n = u.cross(d)
    if n.z < 0: n = -n
    rows = max(1, round(L / step)); step = L / rows
    a = math.asin(min(0.9, th / step)); dp = d * math.cos(a) + n * math.sin(a); nq = n * math.cos(a) - d * math.sin(a); Lt = step * 1.5
    cols = max(1, round(Wd / tw)); w = Wd / cols
    if style == 'barrel': stagger = False
    for i in range(rows):
        off = 0.5 if (stagger and i % 2) else 0.0
        if style == 'thatch':      # 짚: 켜마다 두툼한 한 장(아래 끝이 들쭉날쭉) + 그 위에 돋은 짚 가닥
            s1 = (i + 1) * step; c = p0 + u * (Wd / 2) + d * s1 + n * (th * 1.5) - dp * (Lt / 2); k = max(6, int(Wd / 0.07)); pts = [(-Wd / 2, -Lt / 2), (Wd / 2, -Lt / 2)]
            for q in range(k + 1): pts.append((Wd / 2 - q * Wd / k, Lt / 2 + (0.03 if q % 2 else -0.025) + R.uniform(-0.02, 0.02)))
            mb.prism(pts, basis(u, dp, nq * th, c))
            for j in range(cols):
                if R.random() < 0.38: continue
                ll = Lt * R.uniform(0.35, 0.8); cc = p0 + u * ((j + 0.5 + R.uniform(-0.2, 0.2)) * w) + d * (s1 + R.uniform(-0.03, 0.02)) + n * (th * 1.5) - dp * (ll / 2) + nq * (th * 0.42)
                mb.cyl(0.5, 1.0, mx=basis(u * w * 0.8, nq * th * 0.5, dp * ll, cc), verts=6, r2=0.35)
            continue
        for j in range(cols + (1 if off else 0)):
            xa = max(0.0, (j - off) * w); xb = min(Wd, (j - off + 1) * w)
            if xb - xa < 0.035: continue
            s1 = (i + 1) * step + R.uniform(-jit, jit) * step; ww = (xb - xa) * gap; lt = Lt * (1 + R.uniform(-jit, jit) * 0.3)
            c = p0 + u * ((xa + xb) / 2) + d * s1 + n * (th * 1.5) - dp * (lt / 2)
            if clip:
                uc = (xa + xb) / 2; sm = s1 - lt / 2; g = (xb - xa) * (1 - gap) / 2
                poly = [(xa + g, s1 - lt), (xb - g, s1 - lt), (xb - g, s1), (xa + g, s1)]
                fl = lambda q: q[0] - clip * (1 - q[1] / L) - 0.004; fr = lambda q: (Wd - clip * (1 - q[1] / L)) - q[0] - 0.004
                if min(fl(q) for q in poly) < 0 or min(fr(q) for q in poly) < 0:
                    poly = _cut(_cut(poly, fl), fr)
                    if len(poly) >= 3 and max(q[0] for q in poly) - min(q[0] for q in poly) > 0.02:
                        mb.prism([(q[0] - uc, q[1] - sm) for q in poly], basis(u, dp, nq * th, c))
                    continue
            if style == 'scallop': mb.prism(SCALLOP, basis(u * ww, dp * lt, nq * th, c))
            elif style == 'point': mb.prism(POINT, basis(u * ww, dp * lt, nq * th, c))
            elif style == 'barrel': mb.prism(ARCH, basis(u * (xb - xa) * 0.96, nq * th * 2.0, dp * lt, c - nq * th * 0.5))
            else: mb.boxm(basis(u * ww, dp * lt, nq * th, c))

def prism6(x0, x1, y0, y1, z0, rise, axis, mat, hip=0.0):
    """지붕 밑의 속 (삼각기둥). hip > 0 이면 용마루 양 끝을 안으로 들인다 (우진각)."""
    bm = bmesh.new()
    if axis == 'x': yc = (y0 + y1) / 2; pts = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0 + hip, yc, z0 + rise), (x1 - hip, yc, z0 + rise)]; fs = ((0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1))
    else: xc = (x0 + x1) / 2; pts = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (xc, y0 + hip, z0 + rise), (xc, y1 - hip, z0 + rise)]; fs = ((0, 4, 5, 3), (1, 2, 5, 4), (0, 1, 4), (2, 3, 5), (0, 3, 2, 1))
    v = [bm.verts.new(p) for p in pts]
    for f in fs: bm.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('und'); bm.to_mesh(me); bm.free(); o = B.obj('und', me); me.materials.append(mat); return o

def cap_line(mc, a, b, r=0.06, seg=0.2):
    a = Vector(a); b = Vector(b); v = b - a; n = max(1, round(v.length / seg)); q = v.to_track_quat('Z', 'Y').to_matrix().to_4x4(); s = v.length / n
    for i in range(n): mc.cyl(r, s * 1.14, mx=Matrix.Translation(a + v * ((i + 0.5) / n)) @ q, verts=10, r2=r * 0.84)

def roof_mat(col, rough=0.7, var=0.13, hue=0.012): return M(col, rough, var, 0.0, hue, 0.45)

def gable_roof(x0, x1, y0, y1, z0, rise, axis, col, style='slate', tw=0.18, step=0.2, th=0.035, jit=0.0, var=0.13, cap=True, capcol=None, under='#33251e', rough=0.7, hue=0.012, capr=0.062, gap=0.93, front=None):
    """맞배지붕. front = 앞 박공벽의 y (속을 거기서부터 채워 처마 밑의 벽이 보이게 한다). (x0..x1, y0..y1) = 처마 끝까지의 네모, z0 = 처마 높이, rise = 용마루까지의 높이. axis 'x' = 용마루가 동서로."""
    mb = MB(); kw = dict(tw=tw, step=step, th=th, style=style, jit=jit, gap=gap)
    if axis == 'x':
        yc = (y0 + y1) / 2; half = (y1 - y0) / 2; L = math.hypot(half, rise)
        tiles(mb, (x0, yc, z0 + rise), (1, 0, 0), (0, -half, -rise), x1 - x0, L, **kw); tiles(mb, (x0, yc, z0 + rise), (1, 0, 0), (0, half, -rise), x1 - x0, L, **kw)
    else:
        xc = (x0 + x1) / 2; half = (x1 - x0) / 2; L = math.hypot(half, rise)
        tiles(mb, (xc, y0, z0 + rise), (0, 1, 0), (-half, 0, -rise), y1 - y0, L, **kw); tiles(mb, (xc, y0, z0 + rise), (0, 1, 0), (half, 0, -rise), y1 - y0, L, **kw)
    o = mb.done(roof_mat(col, rough, var, hue), 0.009, 2, 'tiles')
    e = 0.035
    if axis == 'x': prism6(x0 + e, x1 - e, y0, y1, z0, rise, axis, M(under, 0.9))
    else: prism6(x0, x1, (front if front is not None else y0 + e), y1 - e, z0, rise, axis, M(under, 0.9))
    if cap:
        mc = MB(); zr = z0 + rise + th * 1.6
        if axis == 'x': cap_line(mc, (x0 - 0.01, (y0 + y1) / 2, zr), (x1 + 0.01, (y0 + y1) / 2, zr), capr)
        else: cap_line(mc, ((x0 + x1) / 2, y0 - 0.01, zr), ((x0 + x1) / 2, y1 + 0.01, zr), capr)
        mc.done(M(capcol or col, rough, 0.08), 0.006, 2, 'ridge')
    return o

def hip_roof(x0, x1, y0, y1, z0, rise, col, style='scallop', tw=0.17, step=0.19, th=0.035, jit=0.0, var=0.13, capcol=None, under='#33251e', rough=0.7, hue=0.012, capr=0.058, gap=0.93):
    """우진각지붕 (네 면이 모두 비탈). 용마루는 동서로, 네 귀마루가 모서리로 내려간다."""
    hw = (y1 - y0) / 2; yc = (y0 + y1) / 2; zr = z0 + rise; L = math.hypot(hw, rise); mb = MB(); kw = dict(tw=tw, step=step, th=th, style=style, jit=jit, gap=gap, clip=hw)
    tiles(mb, (x0, yc, zr), (1, 0, 0), (0, -hw, -rise), x1 - x0, L, **kw); tiles(mb, (x0, yc, zr), (1, 0, 0), (0, hw, -rise), x1 - x0, L, **kw)
    tiles(mb, (x0 + hw, y0, zr), (0, 1, 0), (-hw, 0, -rise), y1 - y0, L, **kw); tiles(mb, (x1 - hw, y0, zr), (0, 1, 0), (hw, 0, -rise), y1 - y0, L, **kw)
    o = mb.done(roof_mat(col, rough, var, hue), 0.009, 2, 'tiles')
    prism6(x0, x1, y0, y1, z0, rise, 'x', M(under, 0.9), hip=hw)
    mc = MB(); zc = zr + th * 1.6; e1 = (x0 + hw, yc, zc); e2 = (x1 - hw, yc, zc)
    if x1 - x0 - 2 * hw > 0.05: cap_line(mc, e1, e2, capr)
    for (e, cx, cy) in ((e1, x0, y0), (e1, x0, y1), (e2, x1, y0), (e2, x1, y1)): cap_line(mc, e, (cx, cy, z0 + th * 1.5), capr)
    mc.done(M(capcol or col, rough, 0.08), 0.006, 2, 'ridge')
    return o

def shed_roof(p0, u, d, Wd, L, col, style='slate', under='#33251e', **kw):
    """외쪽 지붕 한 면 (달개 · 차양)."""
    mb = MB(); tiles(mb, p0, u, d, Wd, L, style=style, **kw); o = mb.done(roof_mat(col), 0.009, 2, 'tiles')
    p0 = Vector(p0); u = Vector(u).normalized(); d = Vector(d).normalized(); n = u.cross(d)
    if n.z < 0: n = -n
    ms = MB(); ms.boxm(basis(u * (Wd - 0.04), d * (L - 0.02), n * 0.05, p0 + u * Wd / 2 + d * L / 2 - n * 0.02)); ms.done(M(under, 0.9), 0.0)
    return o

def gable_wall(xa, xb, y, zlow, x0, x1, z0, rise, mat, t=0.06, drop=0.03):
    """앞 박공벽 (용마루가 남북으로 놓인 지붕의 앞 세모). 지붕(x0..x1, z0, rise) 밑을 xa..xb 너비로 채운다."""
    xc = (x0 + x1) / 2; half = (x1 - x0) / 2
    zr = lambda x: z0 + rise * (1 - abs(x - xc) / half) - drop
    mb = MB(); mb.wall([(xa, zlow), (xb, zlow), (xb, zr(xb)), (xc, zr(xc)), (xa, zr(xa))], y, t); return mb.done(mat, 0.0)

def barge(x0, x1, y, z0, rise, col=TIMBER, wdt=0.1, t=0.06, finial=0.24, drop=0.0):
    """박공널 (앞 세모 지붕 끝의 널) + 꼭대기 장식."""
    xc = (x0 + x1) / 2; half = (x1 - x0) / 2; L = math.hypot(half, rise) + 0.04; p = math.atan2(rise, half); mb = MB()
    for sgn in (-1, 1): mb.box((L, t, wdt), (xc + sgn * half / 2, y, z0 + rise / 2 - drop), (0, sgn * p, 0))
    if finial: mb.box((0.07, 0.07, finial), (xc, y, z0 + rise + finial * 0.2 - drop))
    return mb.done(M(col, 0.8), 0.012, 2, 'barge')

# ───────────────────────── 벽 · 돌 · 나무 ─────────────────────────
def stones(mb, x0, x1, y, z0, z1, bh=0.14, bw=0.28, dep=0.06, holes=(), gap=0.014, back=0.04):
    """남쪽 면(y)에 돌을 줄눈 있게 쌓는다. holes = [(xa, xb, za, zb)] 는 비운다 (문 · 창)."""
    rows = max(1, round((z1 - z0) / bh)); h = (z1 - z0) / rows
    for i in range(rows):
        za, zb = z0 + i * h, z0 + (i + 1) * h; segs = [(x0, x1)]
        for (ha, hb, hza, hzb) in holes:
            if hzb > za + 0.02 and hza < zb - 0.02:
                ns = []
                for (a, b) in segs:
                    if hb <= a or ha >= b: ns.append((a, b))
                    else:
                        if ha - a > 0.04: ns.append((a, ha))
                        if b - hb > 0.04: ns.append((hb, b))
                segs = ns
        for (a, b) in segs:
            x = a; first = True
            while x < b - 1e-4:
                w = bw * R.uniform(0.7, 1.3) * (0.55 if (first and i % 2) else 1.0)
                if b - (x + w) < bw * 0.45: w = b - x
                d = dep * R.uniform(0.7, 1.2)
                mb.box((w - gap, d + back, h - gap), (x + w / 2, y - d / 2 + back / 2, (za + zb) / 2)); x += w; first = False

def stone_mat(col='#8e8a84', var=0.14): return M(col, 0.85, var, 0.0, 0.01, 0.35)
def stone_wall(x0, x1, y, z0, z1, col='#8e8a84', var=0.14, bev=0.016, **kw):
    mb = MB(); stones(mb, x0, x1, y, z0, z1, **kw); return mb.done(stone_mat(col, var), bev, 2, 'stones')

def arch_stones(mb, x, y, zc, r, n=7, w=0.09, dep=0.1, a0=0, a1=180, sy=1.0):
    """홍예돌: (x, zc) 를 중심으로 반지름 r 의 활 위에 돌을 돌려 놓는다."""
    for i in range(n):
        a = rad(a0 + (a1 - a0) * (i + 0.5) / n); L = rad(abs(a1 - a0)) * r / n * 1.04
        mb.box((L, dep, w), (x + r * math.cos(a), y, zc + r * sy * math.sin(a)), (0, PI / 2 - a, 0))

def foundation(x0, x1, y0, y1, h=0.16, col='#8a867f', out=0.05):
    P(B.box((x1 - x0 + out, y1 - y0 + out, h), ((x0 + x1) / 2, (y0 + y1) / 2, h / 2 - 0.01)), M('#57534e', 0.9))
    mb = MB(); stones(mb, x0 - out, x1 + out, y0 - out / 2, 0.0, h, bh=h, bw=0.3, dep=0.05); return mb.done(stone_mat(col), 0.018, 2, 'found')

def plaster(x0, x1, y0, y1, z0, z1, col='#e6d8b8'):
    return P(B.box((x1 - x0, y1 - y0, z1 - z0), ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), bev=0.012), M(col, 0.9))

def beams(specs, col=TIMBER, bev=0.012, var=0.07):
    """specs: [(size, loc, rot?)] — 나무 뼈대를 한 메시로."""
    mb = MB()
    for s in specs: mb.box(s[0], s[1], s[2] if len(s) > 2 else (0, 0, 0))
    return mb.done(M(col, 0.8, var), bev, 2, 'beams')

def brace(xa, za, xb, zb, y, w=0.07, t=0.07):
    """벽 앞면의 빗살 나무 (xa, za) → (xb, zb)."""
    L = math.hypot(xb - xa, zb - za); a = math.atan2(zb - za, xb - xa)
    return ((L, t, w), ((xa + xb) / 2, y, (za + zb) / 2), (0, -a, 0))

def plank_door(x, y, w=0.46, h=0.72, wood='#7a4f2c', frame='#3e2a1e', arch=False, bands=True, double=False, z=0.0, n=4, knob=True, stone=None):
    """널문: 테(앞으로 조금 나온다) · 세로 널 · 쇠띠 · 고리. y = 벽의 앞면. stone = 돌 테의 빛깔 (홍예문)."""
    mb = MB(); pw = w / n; r = w / 2
    for i in range(n):
        xa = -w / 2 + i * pw; xb = xa + pw
        if arch:
            f = lambda q: h - r + math.sqrt(max(0.0, r * r - q * q))
            mb.wall([(x + xa + 0.006, z), (x + xb - 0.006, z), (x + xb - 0.006, z + f(xb)), (x + (xa + xb) / 2, z + f((xa + xb) / 2)), (x + xa + 0.006, z + f(xa))], y - 0.012, 0.05)
        else: mb.box((pw - 0.012, 0.05, h), (x + (xa + xb) / 2, y - 0.012, z + h / 2))
    mb.done(M(wood, 0.8, 0.1), 0.008, 2, 'door')
    mf = MB(); fw = 0.07; hs = (h - r) if arch else h
    if stone:
        for sx in (-1, 1): stones(mf, x + sx * (w / 2 + fw / 2) - fw / 2, x + sx * (w / 2 + fw / 2) + fw / 2, y - 0.01, z, z + hs, bh=0.13, bw=0.3, dep=0.05)
    else:
        for sx in (-1, 1): mf.box((fw, 0.1, hs + 0.02), (x + sx * (w / 2 + fw / 2), y - 0.03, z + hs / 2))
    if arch: arch_stones(mf, x, y - 0.03, z + h - r, r + fw / 2, 7, fw, 0.1)
    else: mf.box((w + fw * 2 + 0.04, 0.11, fw), (x, y - 0.035, z + h + fw / 2))
    mf.done(stone_mat(stone, 0.1) if stone else M(frame, 0.8, 0.06), 0.012, 2, 'dframe')
    mi = MB()
    if bands:
        for zz in (0.16, hs - (0.06 if arch else 0.16)):
            for sx in ((-1, 1) if double else (1,)):
                bw = (w / 2 - 0.03) if double else (w - 0.05)
                mi.box((bw, 0.02, 0.045), (x + (sx * (w / 4) if double else 0), y - 0.045, z + zz))
    if double: mi.box((0.016, 0.02, h - 0.03), (x, y - 0.04, z + h / 2))
    mi.done(IRON(), 0.006, 2, 'dband')
    if knob:
        for sx in ((-1, 1) if double else (1,)):
            P(B.torus(0.032, 0.011, (x + sx * (0.055 if double else w * 0.3), y - 0.06, z + hs * 0.55), (PI / 2, 0, 0)), GOLD(), True)

def window(x, y, z, w=0.36, h=0.36, frame='#3e2a1e', shut=None, glow='#ffc864', gs=2.2, sill=True, box=False, bars=(1, 1), fw=0.05):
    """창: 따뜻한 불빛 유리 · 창틀 · 창살 · 덧문 · 창턱(· 꽃 상자). (x, z) = 창 아래 가운데, y = 벽의 앞면."""
    P(B.box((w, 0.03, h), (x, y - 0.012, z + h / 2)), EM(glow, gs))
    mf = MB()
    for sx in (-1, 1): mf.box((fw, 0.08, h + fw), (x + sx * (w / 2 + fw / 2 - 0.01), y - 0.03, z + h / 2))
    mf.box((w + fw * 2, 0.08, fw), (x, y - 0.03, z + h + fw / 2 - 0.01)); mf.box((w + fw * 2, 0.08, fw * 0.8), (x, y - 0.03, z - fw * 0.3))
    for i in range(bars[0]): mf.box((0.022, 0.05, h), (x - w / 2 + w * (i + 1) / (bars[0] + 1), y - 0.03, z + h / 2))
    for i in range(bars[1]): mf.box((w, 0.05, 0.022), (x, y - 0.03, z + h * (i + 1) / (bars[1] + 1)))
    mf.done(M(frame, 0.8, 0.05), 0.01, 2, 'wframe')
    if shut:
        ms = MB(); sw = w * 0.46
        for sx in (-1, 1):
            cx = x + sx * (w / 2 + fw + sw / 2 - 0.005)
            for k in range(2): ms.box((sw / 2 - 0.008, 0.035, h + 0.02), (cx + (k - 0.5) * sw / 2, y - 0.02, z + h / 2))
        ms.done(M(shut, 0.75, 0.1), 0.008, 2, 'shut')
        mi = MB()
        for sx in (-1, 1):
            cx = x + sx * (w / 2 + fw + sw / 2 - 0.005)
            for zz in (0.22, 0.78): mi.box((sw, 0.02, 0.03), (cx, y - 0.042, z + h * zz))
        mi.done(M(frame, 0.8), 0.005, 2)
    if sill: P(B.box((w + fw * 2 + 0.08, 0.12, 0.045), (x, y - 0.05, z - fw * 0.75), bev=0.012), M('#9a948a', 0.85))
    if box: flower_box(x, y - 0.1, z - 0.02, w + 0.06)

def arch_window(x, y, z, w=0.2, h=0.4, glow='#ffd070', gs=2.4, stone='#cfc6b0', ring=True, mull=True):
    """홍예창 (교회): 위가 둥근 긴 창 + 돌 테."""
    r = w / 2; P(B.extrude([(-r, 0), (r, 0)] + arc(0, h - r, r, r, 0, 180, 10), 0.03, 0.004, 2, loc=(x, y - 0.012, z), rot=(PI / 2, 0, 0)), EM(glow, gs))
    mf = MB(); fw = 0.05
    for sx in (-1, 1): mf.box((fw, 0.08, h - r), (x + sx * (r + fw / 2), y - 0.03, z + (h - r) / 2))
    arch_stones(mf, x, y - 0.03, z + h - r, r + fw / 2, 5, fw, 0.08); mf.box((w + fw * 2 + 0.05, 0.11, 0.045), (x, y - 0.04, z - 0.02))
    if mull: mf.box((0.02, 0.05, h - 0.02), (x, y - 0.03, z + h / 2 - 0.01))
    mf.done(stone_mat(stone, 0.08), 0.01, 2, 'awin')

def flower_box(x, y, z, w, cols=('#d8483e', '#f2c84a', '#f4eee0', '#e07aa0')):
    P(B.box((w, 0.1, 0.09), (x, y, z - 0.06), bev=0.015), M('#6a4428', 0.8))
    ml = MB(); n = max(3, int(w / 0.07))
    for i in range(n): ml.ball(0.05 * R.uniform(0.85, 1.15), (x - w / 2 + w * (i + 0.5) / n, y + R.uniform(-0.01, 0.01), z + 0.0), (1, 0.9, 0.75), 8)
    ml.done(M('#4a8a3a', 0.8, 0.15), 0)
    for ci, c in enumerate(cols):
        mf = MB()
        for i in range(n * 2):
            if i % len(cols) != ci: continue
            mf.ball(0.027, (x - w / 2 + w * (i + 0.5) / (n * 2), y - 0.02 + R.uniform(-0.025, 0.02), z + 0.038 + R.uniform(-0.008, 0.012)), (1, 1, 0.8), 8)
        mf.done(M(c, 0.6), 0)

def chimney(x, y, z0, z1, w=0.26, d=0.24, col='#9a5440', pot=True, cap='#8a857e'):
    """벽돌 굴뚝 (앞면에 벽돌 줄눈) + 덮개돌 + 연통."""
    P(B.box((w - 0.02, d - 0.02, z1 - z0), (x, y, (z0 + z1) / 2)), M('#5a3a30', 0.9))
    mb = MB(); stones(mb, x - w / 2, x + w / 2, y - d / 2 + 0.03, z0, z1, bh=0.075, bw=0.13, dep=0.03, gap=0.01)
    for i in range(int((z1 - z0) / 0.075)):      # 윗면이 보이는 옆 · 뒤는 한 켜씩 통으로
        pass
    mb.done(M(col, 0.85, 0.16, 0.0, 0.012), 0.008, 2, 'brick')
    P(B.box((w + 0.07, d + 0.07, 0.06), (x, y, z1 + 0.02), bev=0.015), M(cap, 0.85))
    if pot:
        P(B.lathe([(0, 0), (0.07, 0), (0.06, 0.1), (0.07, 0.12), (0.05, 0.12), (0.045, 0.02), (0, 0.02)], 14, (x, y, z1 + 0.05)), M('#b0623c', 0.8), True)
        P(B.cyl(0.045, 0.01, (x, y, z1 + 0.1), verts=12), M('#1a1614', 0.9))

# ───────────────────────── 소품 ─────────────────────────
def barrel(x, y, r=0.12, h=0.3, wood='#8a5a34', z=0.0, lid=True):
    pr = [(0, 0), (r * 0.8, 0), (r * 0.95, h * 0.22), (r, h * 0.5), (r * 0.95, h * 0.78), (r * 0.8, h), (r * 0.68, h)] + ([(r * 0.68, h - 0.025), (0, h - 0.025)] if lid else [(r * 0.7, 0.03), (0, 0.03)])
    o = P(B.lathe(pr, 20, (x, y, z)), M(wood, 0.75), True)
    mh = MB()
    for zz in (0.2, 0.8): mh.cyl(r * 0.955 + 0.004, 0.03, (x, y, z + h * zz), verts=20)
    mh.done(IRON(), 0.004, 1, 'hoop'); return o

def crate(x, y, s=0.22, rz=0.0, z=0.0, wood='#a47a48', h=None):
    h = h or s; mx = TR((x, y, z + h / 2), (0, 0, rz))
    mb = MB(); mb.boxm(mx @ TR(size=(s * 0.94, s * 0.94, h * 0.94))); mb.done(M(wood, 0.8), 0.006, 2, 'crate')
    mf = MB(); e = s * 0.13
    for sx in (-1, 1):
        for sy in (-1, 1): mf.boxm(mx @ TR((sx * (s - e) / 2, sy * (s - e) / 2, 0), size=(e, e, h)))
        for zz in (-1, 1):
            mf.boxm(mx @ TR((0, sx * (s - e) / 2, zz * (h - e) / 2), size=(s, e, e))); mf.boxm(mx @ TR((sx * (s - e) / 2, 0, zz * (h - e) / 2), size=(e, s, e)))
    mf.boxm(mx @ TR((0, -(s - e * 0.5) / 2, 0), (0, math.atan2(h, s), 0), (math.hypot(s, h) * 0.86, e * 0.5, e * 0.9)))
    mf.boxm(mx @ TR((0, 0, (h - e * 0.5) / 2), (0, 0, PI / 4), (s * 1.2, e * 0.9, e * 0.5)))
    mf.done(M('#7a5630', 0.8, 0.08), 0.008, 2, 'cframe')

def sack(x, y, s=0.12, col='#c8a878', z=0.0, rz=0.0):
    o = P(B.lathe([(0, 0), (s * 0.85, 0.02 * s), (s * 1.05, s * 0.5), (s * 0.95, s * 1.1), (s * 0.5, s * 1.55), (s * 0.3, s * 1.7), (s * 0.42, s * 1.9), (s * 0.3, s * 1.95), (0, s * 1.9)], 14, (x, y, z)), M(col, 0.9), True)
    o.rotation_euler = (0, 0, rz); o.scale = (1, 0.85, 1)
    P(B.torus(s * 0.33, s * 0.07, (x, y, z + s * 1.7)), M('#7a5a36', 0.8), True); return o

def bottle(x, y, z, col='#d83a5a', s=1.0):
    P(B.lathe([(0, 0), (0.03 * s, 0), (0.042 * s, 0.03 * s), (0.036 * s, 0.065 * s), (0.014 * s, 0.085 * s), (0.014 * s, 0.11 * s), (0.02 * s, 0.115 * s), (0, 0.115 * s)], 12, (x, y, z)), EM(col, 0.9), True)
    P(B.cyl(0.013 * s, 0.025 * s, (x, y, z + 0.125 * s), verts=8), M('#9a6a3a', 0.8))

def anvil(x, y, z=0.0, s=1.0, rz=0.0):
    mx = TR((x, y, z), (0, 0, rz), (s, s, s)); mb = MB()
    mb.boxm(mx @ TR((0, 0, 0.03), size=(0.2, 0.15, 0.06))); mb.boxm(mx @ TR((0, 0, 0.09), size=(0.11, 0.1, 0.08))); mb.boxm(mx @ TR((0.01, 0, 0.165), size=(0.25, 0.14, 0.08)))
    mb.cyl(0.06, 0.16, mx=mx @ TR((-0.19, 0, 0.165), (0, -PI / 2, 0), (0.62, 1.0, 1.0)), verts=10, r2=0.012)
    return mb.done(M('#4a4c56', 0.38, 0.0, 0.9), 0.012 * s, 2, 'anvil')

def stump(x, y, r=0.13, h=0.16):
    P(B.cyl(r, h, (x, y, h / 2), verts=12, bev=0.015, r2=r * 0.9), M('#6e4a2c', 0.85))
    P(B.cyl(r * 0.84, 0.01, (x, y, h + 0.002), verts=12), M('#c8a070', 0.85))

def hammer(x, y, z, rz=0.0, s=1.0):
    mx = TR((x, y, z), (0, 0, rz), (s, s, s))
    mb = MB(); mb.boxm(mx @ TR(size=(0.2, 0.025, 0.025))); mb.done(M('#8a5a34', 0.8), 0.005, 1)
    mh = MB(); mh.boxm(mx @ TR((0.1, 0, 0), size=(0.055, 0.1, 0.055))); mh.done(M('#55575f', 0.35, 0.0, 0.9), 0.008, 2)

def sword(x, y, z, rot=(0, 0, 0), L=0.5, bw=0.05, old=False, grip='#5a3520', gold=None, steel=None):
    """칼: 원점 = 칼끝, +z 로 자루 쪽. rot 로 기울인다 (땅에 꽂거나 통에 꽂는다)."""
    mx = TR((x, y, z), rot); gm = gold or (M('#9a8050', 0.5, 0.0, 0.85) if old else GOLD()); sm = steel or (M('#9aa0a8', 0.42, 0.0, 0.9) if old else STEEL())
    mb = MB(); mb.prism([(0, 0), (bw / 2, bw * 0.9), (bw / 2, L), (-bw / 2, L), (-bw / 2, bw * 0.9)], mx @ basis((1, 0, 0), (0, 0, 1), (0, 0.016, 0), (0, 0, 0)))
    mb.boxm(mx @ TR((0, 0, L / 2 + bw * 0.5), size=(bw * 0.25, 0.024, L - bw))); mb.done(sm, 0.004, 1, 'blade')
    mg = MB(); mg.boxm(mx @ TR((0, 0, L + 0.016), size=(bw * 3.6, 0.036, 0.032))); mg.ball(bw * 0.52, mx=mx @ TR((0, 0, L + 0.05 + L * 0.26)), seg=10); mg.done(gm, 0.006, 2, 'guard')
    mh = MB(); mh.cyl(bw * 0.3, L * 0.26, mx=mx @ TR((0, 0, L + 0.03 + L * 0.13)), verts=8); mh.done(M(grip, 0.8), 0, 1, 'grip')
    return mx

def spear(x, y, z, rot=(0, 0, 0), L=0.9, old=False, wood='#7a5a3a'):
    """창: 원점 = 자루 끝(아래), +z 로 창날."""
    mx = TR((x, y, z), rot)
    mb = MB(); mb.cyl(0.013, L, mx=mx @ TR((0, 0, L / 2)), verts=8); mb.done(M(wood, 0.8), 0, 1, 'shaft')
    ms = MB(); ms.cyl(0.03, 0.13, mx=mx @ TR((0, 0, L + 0.055), size=(1, 0.4, 1)), verts=4, r2=0.002, smooth=False); ms.cyl(0.02, 0.03, mx=mx @ TR((0, 0, L - 0.01)), verts=8)
    ms.done(M('#9aa0a8', 0.42, 0.0, 0.9) if old else STEEL(), 0.003, 1, 'tip'); return mx

def shield_round(x, y, z, r=0.15, col='#3d5fa0', tilt=10, rz=0.0, deco='#f0e6c8', rim=None):
    mx = TR((x, y, z), (rad(90 - tilt), 0, 0)) @ TR(rot=(0, 0, rz))
    mb = MB(); mb.cyl(r, 0.035, mx=mx, verts=24); mb.done(M(col, 0.6), 0.008, 2, 'shield')
    md = MB(); md.boxm(mx @ TR((0, 0, 0.012), size=(r * 1.84, r * 0.2, 0.02))); md.boxm(mx @ TR((0, 0, 0.012), size=(r * 0.2, r * 1.84, 0.02))); md.done(M(deco, 0.6), 0.003, 1)
    o = P(B.torus(r, 0.017, (0, 0, 0.01)), rim or STEEL(), True); xf([o], mx)
    mg = MB(); mg.ball(r * 0.27, mx=mx @ TR((0, 0, 0.02), size=(1, 1, 0.7)), seg=10); mg.done(GOLD(), 0)

def shield_heater(x, y, z, s=0.2, col='#a8302c', tilt=10, rz=0.0, band='#f0e6c8', rim=None, kind='chevron'):
    mx = TR((x, y, z), (rad(90 - tilt), 0, 0)) @ TR(rot=(0, 0, rz)); objs = []
    objs.append(P(B.extrude(sc2(SHIELD, s * 1.1), 0.04, 0.008, 2), rim or GOLD())); objs.append(P(B.extrude(sc2(SHIELD, s * 0.95), 0.04, 0.008, 2, loc=(0, 0, 0.012)), M(col, 0.6)))
    if kind == 'chevron': objs.append(P(B.extrude(sc2([(-0.56, 0.3), (0, -0.1), (0.56, 0.3), (0.56, 0.02), (0, -0.4), (-0.56, 0.02)], s * 0.95), 0.03, 0.004, 2, loc=(0, 0, 0.03)), M(band, 0.6)))
    else: objs.append(P(B.extrude(sc2(rect(0, 0.0, 0.24, 1.5), s * 0.95), 0.03, 0.004, 2, loc=(0, 0, 0.03)), M(band, 0.6)))
    xf(objs, mx)

def lantern(x, y, z, s=1.0):
    P(B.box((0.07 * s, 0.07 * s, 0.09 * s), (x, y, z)), EM('#ffc860', 4.0))
    mb = MB(); mb.box((0.1 * s, 0.1 * s, 0.02 * s), (x, y, z + 0.055 * s)); mb.box((0.09 * s, 0.09 * s, 0.018 * s), (x, y, z - 0.052 * s)); mb.cyl(0.045 * s, 0.05 * s, (x, y, z + 0.085 * s), verts=4, r2=0.004 * s, smooth=False, rot=(0, 0, PI / 4))
    for sx in (-1, 1):
        for sy in (-1, 1): mb.box((0.012 * s, 0.012 * s, 0.1 * s), (x + sx * 0.037 * s, y + sy * 0.037 * s, z))
    mb.done(IRON(), 0.004, 1, 'lantern')

def banner(x, y, ztop, w=0.24, L=0.8, col='#3d5fa0', tilt=0.12, emblem='diamond', pole=True, tail=True, trim=None):
    """긴 걸개 깃발 (벽 앞에 드리운다). 아래로 갈수록 앞으로 조금 나온다."""
    mx = TR((x, y, ztop), (PI / 2 - tilt, 0, 0)); gm = trim or GOLD(); objs = []      # 평면 xy → 세운 면, 아래 = -y
    notch = [(0, -L + w * 0.42)] if tail else []
    objs.append(P(B.extrude([(-w / 2, 0), (w / 2, 0), (w / 2, -L)] + notch + [(-w / 2, -L)], 0.022, 0.006, 2), M(col, 0.85)))
    objs.append(P(B.extrude(rect(0, -0.04, w + 0.012, 0.05), 0.032, 0.005, 2), gm))
    objs.append(P(B.extrude(rect(0, -L * 0.78, w + 0.006, 0.035), 0.03, 0.005, 2), gm))
    if emblem == 'diamond': e = B.extrude(rect(0, -L * 0.42, w * 0.42, w * 0.42, PI / 4), 0.034, 0.006, 2)
    elif emblem == 'circle': e = B.extrude(B.circle_pts(w * 0.26, 20, 0, -L * 0.42), 0.034, 0.006, 2)
    else: e = B.extrude(sc2(B.star_pts(5, 1.0, 0.45), w * 0.34, 0, -L * 0.42), 0.034, 0.005, 2)
    objs.append(P(e, gm)); xf(objs, mx)
    if pole:
        mb = MB(); mb.cyl(0.02, w + 0.12, (x, y, ztop + 0.015), (0, PI / 2, 0), 8); mb.ball(0.035, (x - w / 2 - 0.06, y, ztop + 0.015), seg=8); mb.ball(0.035, (x + w / 2 + 0.06, y, ztop + 0.015), seg=8)
        mb.done(gm, 0, 1, 'bpole')

# ───────────────────────── 그림 간판 ─────────────────────────
ANVIL = [(-0.95, 0.28), (-0.45, 0.42), (0.62, 0.42), (0.62, 0.12), (0.22, 0.02), (0.16, -0.22), (0.48, -0.4), (0.48, -0.62), (-0.48, -0.62), (-0.48, -0.4), (-0.16, -0.22), (-0.22, 0.02), (-0.5, 0.12)]
SHIELD = [(-0.62, 0.72), (0.0, 0.82), (0.62, 0.72), (0.62, 0.05), (0.45, -0.42), (0, -0.88), (-0.45, -0.42), (-0.62, 0.05)]
def sign(kind, x, y, z, r=0.25, tilt=26, board='#3b2a20', ink='#f4e6ba', hang=0.1, post=None):
    """그림 간판: 둥근 널에 돋을새김 그림 (글자 없음). 위가 뒤로 조금 누워 카메라에 잘 보인다. (x, y, z) = 널의 가운데."""
    objs = []; inkm = M(ink, 0.45)
    def ex(pts, depth, zz, mat, bev=0.008):
        o = P(B.extrude(pts, depth, bev, 2, loc=(0, 0, zz)), mat); objs.append(o); return o
    if kind == 'shield':
        ex(sc2(SHIELD, r * 1.2), 0.06, 0, GOLD(), 0.012); ex(sc2(SHIELD, r * 1.04), 0.05, 0.02, M(board, 0.6), 0.01)
    else:
        ex(B.circle_pts(r, 40), 0.06, 0, M(board, 0.7), 0.012); objs.append(P(B.torus(r, 0.026, (0, 0, 0.02)), GOLD(), True))
    k = r * 0.66
    if kind == 'anvil':
        ex(sc2(ANVIL, k * 0.98, 0.03 * r, -0.3 * r), 0.045, 0.045, inkm)
        ex(sc2(rect(0.34, 0.86, 0.56, 0.34, -0.6), k, 0, -0.12 * r), 0.045, 0.045, inkm); ex(sc2(rect(-0.14, 1.18, 0.9, 0.13, -0.6), k, 0, -0.12 * r), 0.04, 0.045, inkm, 0.005)
    elif kind == 'shield':
        helm = arc(0, 0.12, 0.46, 0.5, 0, 180, 12) + [(-0.46, -0.52), (-0.16, -0.52), (-0.16, -0.12), (0.16, -0.12), (0.16, -0.52), (0.46, -0.52)]
        ex(sc2(helm, k * 1.1, 0, 0.0), 0.045, 0.06, inkm)
        ex(sc2(rect(0, 0.02, 0.64, 0.12), k * 1.1), 0.03, 0.085, M('#2a2228', 0.6), 0.004)
        ex(sc2(arc(0, 0.12, 0.6, 0.8, 30, 150, 8) + arc(0, 0.12, 0.46, 0.52, 150, 30, 8), k * 1.1), 0.05, 0.065, M('#d8a838', 0.5), 0.006)
    elif kind == 'swords':
        for sg in (-1, 1):
            a = sg * rad(40); c = (0, 0.02); zz = 0.012 * (sg + 1)
            ex(sc2(rot2([(-0.1, -0.3), (0.1, -0.3), (0.1, 0.78), (0, 1.0), (-0.1, 0.78)], a, *c), k), 0.04, 0.045 + zz, M('#f2f4f8', 0.3, 0.0, 0.5), 0.006)
            ex(sc2(rot2(rect(0, -0.33, 0.56, 0.12), a, *c), k), 0.05, 0.05 + zz, GOLD(), 0.006)
            ex(sc2(rot2(rect(0, -0.54, 0.12, 0.32), a, *c), k), 0.045, 0.045 + zz, M('#7a4a2a', 0.6), 0.005)
            ex(sc2(rot2(B.circle_pts(0.11, 12, 0, -0.74), a, *c), k), 0.05, 0.05 + zz, GOLD(), 0.006)
    elif kind == 'potion':
        ex(sc2(B.circle_pts(0.56, 28, 0, -0.26), k), 0.05, 0.045, inkm)
        ex(sc2(rect(0, 0.42, 0.3, 0.5), k), 0.05, 0.045, inkm); ex(sc2(rect(0, 0.66, 0.46, 0.12), k), 0.055, 0.045, inkm); ex(sc2(rect(0, 0.84, 0.24, 0.2), k), 0.05, 0.045, M('#b07a40', 0.7), 0.005)
        ex(sc2(arc(0, -0.26, 0.43, 0.43, 200, 340, 14) + [(0.4, -0.16), (-0.4, -0.16)], k), 0.03, 0.075, M('#d8304e', 0.35), 0.005)
        ex(sc2(B.circle_pts(0.085, 10, -0.2, -0.0), k), 0.02, 0.078, M('#ffffff', 0.3), 0.003)
    if hang:
        mb = MB(); top = r * (1.2 * 0.76 if kind == 'shield' else 0.95)
        for sx in (-1, 1): mb.box((0.02, hang + 0.06, 0.02), (sx * r * 0.5, top + hang / 2, 0.0))
        mb.box((r * 1.7, 0.04, 0.045), (0, top + hang + 0.03, 0.0)); objs.append(mb.done(IRON(), 0.006, 1, 'hang'))
    xf(objs, TR((x, y, z), (rad(90 - tilt), 0, 0))); return objs

# ═════════════════════════ 대장간 ═════════════════════════
def sp_shop_forge():
    start('big')
    yF = -0.72; xa, xb = -0.9, 1.35
    foundation(xa, xb, yF, 0.85, 0.14)
    P(B.box((xb - xa, 0.85 - yF, 1.1), ((xa + xb) / 2, (yF + 0.85) / 2, 0.55)), M('#55504b', 0.9))
    stone_wall(xa, xb, yF, 0.14, 1.04, col='#9a968f', holes=[(-0.3, 0.3, 0, 0.82), (0.55, 1.03, 0.36, 0.84)], bh=0.15, bw=0.3)
    beams([((0.1, 0.1, 1.06), (xa + 0.03, yF - 0.035, 0.53)), ((0.1, 0.1, 1.06), (xb - 0.03, yF - 0.035, 0.53)), ((xb - xa + 0.06, 0.1, 0.1), ((xa + xb) / 2, yF - 0.04, 1.03)),
           ((0.09, 0.1, 1.0), (-0.42, yF - 0.04, 0.5)), ((0.09, 0.1, 1.0), (0.42, yF - 0.04, 0.5))])
    plank_door(0, yF, 0.5, 0.72)
    P(B.box((0.74, 0.2, 0.07), (0, yF - 0.14, 0.035), bev=0.02), M('#8d8983', 0.85))
    window(0.79, yF, 0.42, 0.38, 0.34, glow='#ffb04a', gs=2.6, bars=(2, 1))
    # 지붕: 슬레이트 맞배 + 문 위의 작은 박공(간판 자리)
    gable_roof(-1.0, 1.48, -0.88, 0.98, 1.0, 0.92, 'x', '#46515f', 'slate', tw=0.155, step=0.165, th=0.04, jit=0.14, capcol='#39424e', var=0.2)
    gable_roof(-0.58, 0.58, -0.94, 0.02, 1.2, 0.62, 'y', '#46515f', 'slate', tw=0.15, step=0.16, th=0.04, jit=0.14, capcol='#39424e', var=0.2, front=yF - 0.04)
    gable_wall(-0.46, 0.46, yF - 0.06, 1.0, -0.58, 0.58, 1.2, 0.62, M('#8a6038', 0.8))
    barge(-0.58, 0.58, -0.93, 1.2, 0.62, '#4a3020', 0.1, 0.07, drop=0.01)
    # 간판: 모루와 망치
    P(B.box((0.07, 0.22, 0.07), (0, -0.96, 1.84), bev=0.012), M('#4a3020', 0.8))
    sign('anvil', 0, -0.97, 1.5, 0.25, 26, board='#27313c', hang=0.05)
    # 큰 굴뚝과 화덕 (왼쪽 바깥)
    cx0, cx1 = -1.5, -0.9; cyF = -0.74; cyB = -0.1; cx = -1.2; cy = -0.42; mo = M('#4a4541', 0.9); sm = stone_mat('#8f8a84', 0.16)
    for xx in (cx0 + 0.06, cx1 - 0.06): P(B.box((0.12, cyB - cyF, 0.86), (xx, (cyF + cyB) / 2, 0.43)), mo)
    P(B.box((cx1 - cx0, 0.14, 0.86), (cx, cyB - 0.07, 0.43)), mo); P(B.box((cx1 - cx0, cyB - cyF, 0.2), (cx, (cyF + cyB) / 2, 0.1)), mo); P(B.box((cx1 - cx0, cyB - cyF, 0.3), (cx, (cyF + cyB) / 2, 0.75)), mo)
    mb = MB(); stones(mb, cx0 - 0.02, cx1 + 0.02, cyF, 0.0, 0.9, bh=0.15, bw=0.24, dep=0.06, holes=[(-1.38, -1.02, 0.2, 0.6)])
    arch_stones(mb, cx, cyF - 0.03, 0.5, 0.2, 5, 0.1, 0.1, sy=0.75)
    # 어깨: 위로 좁아지는 돌단 (윗면이 보이므로 통돌로 덮는다)
    mb.box((0.66, 0.68, 0.09), (cx, (cyF + cyB) / 2 - 0.01, 0.93)); mb.box((0.54, 0.54, 0.12), (cx, cy, 1.03)); mb.box((0.47, 0.47, 0.1), (cx, cy, 1.14))
    stones(mb, cx - 0.2, cx + 0.2, cy - 0.2 + 0.03, 1.19, 2.3, bh=0.14, bw=0.2, dep=0.04)
    mb.done(sm, 0.016, 2, 'chim')
    P(B.box((0.39, 0.39, 1.14), (cx, cy + 0.01, 1.74)), mo)
    mc = MB()
    for (w, zz, hh, t) in ((0.56, 2.34, 0.09, 0.14), (0.46, 2.42, 0.08, 0.1)):
        for s in (-1, 1): mc.box((w, t, hh), (cx, cy + s * (w - t) / 2, zz)); mc.box((t, w - 2 * t, hh), (cx + s * (w - t) / 2, cy, zz))
    mc.done(stone_mat('#7d7872', 0.1), 0.018, 2, 'cap')
    P(B.box((0.26, 0.26, 0.02), (cx, cy, 2.31)), EM('#ff4a10', 2.4)); P(B.box((0.34, 0.34, 0.3), (cx, cy, 2.14)), M('#1a1512', 0.9))
    me = MB()
    for (dx, dy, dz, rr) in ((-0.05, 0.0, 0.12, 0.026), (0.07, 0.03, 0.24, 0.02), (0.0, -0.05, 0.36, 0.014)): me.ball(rr, (cx + dx, cy + dy, 2.46 + dz), seg=8)
    me.done(EM('#ffb040', 9.0), 0)
    # 화덕 속: 숯과 불꽃
    P(B.box((0.4, 0.36, 0.03), (cx, -0.5, 0.215)), M('#2a2422', 0.9))
    mf = MB()
    for i in range(9): mf.ball(R.uniform(0.035, 0.055), (cx + R.uniform(-0.13, 0.13), -0.56 + R.uniform(-0.08, 0.08), 0.25 + R.uniform(0, 0.03)), (1, 1, 0.7), 8)
    mf.done(EM('#ff5a1a', 6.0), 0)
    mf = MB()
    for (dx, h, r) in ((-0.07, 0.2, 0.05), (0.03, 0.27, 0.06), (0.1, 0.16, 0.04)): mf.cyl(r, h, (cx + dx, -0.52, 0.27 + h / 2), verts=8, r2=0.004)
    mf.done(EM('#ffc040', 8.0), 0)
    P(B.box((0.52, 0.12, 0.05), (cx, cyF - 0.03, 0.185), bev=0.015), M('#77726c', 0.85))
    # 앞의 살림: 모루(그루터기 위) · 망치 · 물통 · 칼 다발 통 · 숯
    stump(0.62, -0.98, 0.13, 0.15); anvil(0.63, -0.98, 0.155, 0.95); hammer(0.66, -0.99, 0.37, 0.5, 0.9)
    barrel(1.17, -0.93, 0.125, 0.3, lid=False)
    for (dx, dy, rx, ry, L) in ((-0.03, 0.0, 0.1, -0.12, 0.5), (0.04, 0.02, -0.08, 0.14, 0.46), (0.0, -0.03, 0.14, 0.03, 0.42)): sword(1.17 + dx, -0.93 + dy, 0.06, (rx, ry, 0), L, 0.045)
    barrel(-0.62, -0.93, 0.11, 0.2, wood='#6e4a2c'); P(B.cyl(0.085, 0.01, (-0.62, -0.93, 0.185), verts=16), M('#4a8ab0', 0.15))
    mcoal = MB()
    for i in range(12): mcoal.ball(R.uniform(0.03, 0.05), (-0.88 + R.uniform(-0.09, 0.09), -0.95 + R.uniform(-0.05, 0.05), R.uniform(0.02, 0.07)), (1, 1, 0.8), 6)
    mcoal.done(M('#26242a', 0.6), 0)
    W.finish('sp_shop_forge', OUT)

# ═════════════════════════ 방어구점 ═════════════════════════
def armor_stand(x, y):
    mb = MB(); mb.cyl(0.025, 0.56, (x, y, 0.28), verts=8); mb.box((0.28, 0.05, 0.04), (x, y, 0.02)); mb.box((0.05, 0.22, 0.04), (x, y, 0.02)); mb.box((0.36, 0.03, 0.03), (x, y, 0.6))
    mb.done(M('#7a5630', 0.8), 0.006, 1)
    o = P(B.lathe([(0, 0.28), (0.09, 0.28), (0.1, 0.36), (0.12, 0.5), (0.135, 0.6), (0.1, 0.67), (0.05, 0.69), (0, 0.69)], 16, (x, y, 0)), STEEL(), True); o.scale = (1, 0.72, 1)
    mg = MB(); mg.cyl(0.103, 0.03, (x, y, 0.33), verts=16, scale=(1, 0.74, 1)); mg.box((0.03, 0.02, 0.3), (x, y - 0.09, 0.5)); mg.done(GOLD(), 0.004, 1)
    ms = MB()
    for sx in (-1, 1): ms.ball(0.06, (x + sx * 0.14, y, 0.62), (1.1, 0.9, 0.8), 10)
    ms.ball(0.078, (x, y, 0.79), (1, 1, 1.05), 12); ms.box((0.022, 0.03, 0.08), (x, y - 0.075, 0.77)); ms.done(STEEL(), 0)
    P(B.box((0.11, 0.02, 0.022), (x, y - 0.07, 0.79)), M('#22202a', 0.6))
    mp = MB(); mp.ball(0.05, (x, y + 0.01, 0.89), (0.5, 1.6, 1.0), 10); mp.done(M('#c8382e', 0.7), 0)

def sp_shop_armor():
    start('big')
    yF = -0.7; xa, xb = -1.02, 1.02; pl = '#e8dabb'
    foundation(xa, xb, yF, 0.85, 0.15)
    plaster(xa, xb, yF, 0.85, 0.1, 1.12, pl)
    stone_wall(xa, xb, yF, 0.15, 0.36, col='#9a948c', holes=[(-0.32, 0.32, 0, 0.8)], bh=0.105, bw=0.24, dep=0.05)
    R0 = dict(x0=-1.2, x1=1.2, z0=1.0, rise=1.0)
    gable_wall(xa + 0.01, xb - 0.01, yF, 1.0, R0['x0'], R0['x1'], R0['z0'], R0['rise'], M(pl, 0.9), t=0.04, drop=0.05)
    yb = yF - 0.035
    beams([((0.1, 0.1, 1.1), (xa + 0.04, yb, 0.6)), ((0.1, 0.1, 1.1), (xb - 0.04, yb, 0.6)), ((xb - xa, 0.11, 0.1), (0, yb - 0.01, 1.03)), ((xb - xa, 0.09, 0.07), (0, yb, 0.39)),
           ((0.08, 0.1, 0.62), (-0.36, yb, 0.72)), ((0.08, 0.1, 0.62), (0.36, yb, 0.72)),
           brace(-0.94, 0.98, -0.62, 0.62, yb),
           ((0.08, 0.09, 0.78), (0, yb, 1.5)), ((1.1, 0.09, 0.075), (0, yb, 1.52)), brace(-0.55, 1.08, -0.12, 1.5, yb, 0.065), brace(0.55, 1.08, 0.12, 1.5, yb, 0.065),
           ((0.07, 0.09, 0.36), (-0.6, yb, 1.22)), ((0.07, 0.09, 0.36), (0.6, yb, 1.22))], '#4e3423')
    plank_door(0, yF, 0.48, 0.72, wood='#6e452a', frame='#3a281c')
    P(B.box((0.7, 0.2, 0.07), (0, yF - 0.14, 0.035), bev=0.02), M('#8d8983', 0.85))
    window(0.67, yF, 0.48, 0.32, 0.32, bars=(1, 1), glow='#ffc468')
    gable_roof(-1.2, 1.2, -0.84, 0.98, 1.0, 1.0, 'y', '#8a2a28', 'scallop', tw=0.15, step=0.17, th=0.04, capcol='#6e2020', var=0.16, front=yF + 0.02)
    barge(-1.2, 1.2, -0.86, 1.0, 1.0, '#4e3423', 0.11, 0.07, finial=0.3, drop=0.015)
    chimney(-0.62, 0.36, 1.2, 1.86, 0.26, 0.24, col='#8f8a84', pot=True)
    # 간판: 방패와 투구
    P(B.box((0.06, 0.26, 0.06), (0, yF - 0.13, 1.78), bev=0.01), IRON())
    sign('shield', 0, yF - 0.2, 1.45, 0.24, 24, board='#8a2a28', hang=0.05)
    # 오른쪽 달개 진열대 (외쪽 지붕)
    shed_roof((1.08, -0.84, 1.0), (0, 1, 0), (0.42, 0, -0.25), 1.3, math.hypot(0.42, 0.25), '#8a2a28', 'scallop', tw=0.15, step=0.17, th=0.04)
    beams([((0.07, 0.07, 0.78), (1.44, -0.78, 0.39)), ((0.07, 0.07, 0.78), (1.44, 0.36, 0.39)), ((0.07, 1.22, 0.07), (1.44, -0.21, 0.76)), ((0.44, 0.06, 0.06), (1.24, -0.8, 0.86), (0, rad(30.5), 0))], '#4e3423')
    P(B.box((0.42, 1.1, 0.04), (1.25, -0.2, 0.02), bev=0.01), M('#8a6a48', 0.85, 0.05))
    armor_stand(1.25, -0.9)
    # 왼쪽 벽: 방패 걸이
    beams([((0.56, 0.05, 0.05), (-0.67, yF - 0.05, 0.93))], '#4e3423')
    shield_round(-0.82, yF - 0.09, 0.68, 0.16, '#35589a', 8)
    shield_heater(-0.5, yF - 0.09, 0.7, 0.17, '#a8302c', 8)
    shield_heater(-0.84, yF - 0.2, 0.2, 0.16, '#3d7a4a', 18, rz=0.12, kind='pale')
    # 창 아래 궤와 투구
    crate(0.68, -0.9, 0.2, 0.08, wood='#8a6238')
    mh = MB(); mh.ball(0.07, (0.68, -0.9, 0.25), (1, 1, 1.0), 12); mh.box((0.02, 0.03, 0.07), (0.68, -0.965, 0.235)); mh.cyl(0.076, 0.02, (0.68, -0.9, 0.22), verts=14); mh.done(STEEL(), 0)
    W.finish('sp_shop_armor', OUT)

# ═════════════════════════ 용사의 전당 ═════════════════════════
def dummy(x, y):
    mb = MB(); mb.cyl(0.03, 0.7, (x, y, 0.35), verts=8); mb.box((0.3, 0.06, 0.04), (x, y, 0.02)); mb.box((0.06, 0.24, 0.04), (x, y, 0.02)); mb.cyl(0.022, 0.52, (x, y, 0.56), (0, PI / 2, 0), 8)
    mb.done(M('#7a5630', 0.8), 0.006, 1)
    o = P(B.lathe([(0, 0.28), (0.09, 0.28), (0.12, 0.36), (0.125, 0.52), (0.1, 0.62), (0.05, 0.64), (0, 0.64)], 14, (x, y, 0)), M('#d6b468', 0.9), True)
    P(B.sphere(0.075, (x, y, 0.72), (1, 1, 1), 16), M('#d6b468', 0.9), True)
    mr = MB()
    for zz in (0.36, 0.52): mr.cyl(0.127, 0.022, (x, y, zz), verts=14)
    mr.cyl(0.06, 0.02, (x, y, 0.655), verts=10); mr.done(M('#7a4a2a', 0.8), 0.003, 1)
    shield_round(x - 0.2, y - 0.04, 0.5, 0.1, '#a8302c', 6)

def sp_shop_merc():
    start('big')
    yF = -0.72; xa, xb = -1.35, 1.35; pl = '#ebdfc4'; blue = '#2d4a8e'; tim = '#4a3324'
    foundation(xa, xb, yF, 0.85, 0.16)
    plaster(xa, xb, yF, 0.85, 0.1, 1.15, pl)
    stone_wall(xa, xb, yF, 0.16, 0.42, col='#a29c92', holes=[(-0.7, 0.7, 0, 1.0)], bh=0.13, bw=0.27, dep=0.05)
    mq = MB()      # 모서리 귓돌
    for sx in (-1, 1):
        for i in range(5): mq.box((0.2 if i % 2 else 0.14, 0.1, 0.11), (sx * (1.35 - (0.1 if i % 2 else 0.07)), yF - 0.03, 0.49 + i * 0.118))
    mq.done(stone_mat('#a29c92'), 0.014, 2)
    # 가운데 앞으로 나온 정면 (큰 박공) — 돌 기둥 · 홍예문
    yC = yF - 0.1; cw = 0.8
    plaster(-cw, cw, yC, yF + 0.1, 0.1, 1.2, pl)
    G = dict(x0=-0.96, x1=0.96, z0=1.12, rise=0.88)
    gable_wall(-cw, cw, yC, 1.1, G['x0'], G['x1'], G['z0'], G['rise'], M(pl, 0.9), t=0.05, drop=0.05)
    mp = MB()
    for sx in (-1, 1):
        stones(mp, sx * 0.74 - 0.09, sx * 0.74 + 0.09, yC - 0.02, 0.0, 1.08, bh=0.12, bw=0.4, dep=0.07)
        mp.box((0.24, 0.16, 0.07), (sx * 0.74, yC - 0.05, 1.1))
    stones(mp, -0.65, 0.65, yC, 0.0, 0.16, bh=0.16, bw=0.3, dep=0.05, holes=[(-0.36, 0.36, 0, 1)])
    mp.done(stone_mat('#aaa398', 0.1), 0.016, 2, 'pil')
    yb = yC - 0.03
    beams([((1.56, 0.1, 0.09), (0, yb, 1.18)), ((0.075, 0.09, 0.7), (0, yb, 1.56)), brace(-0.62, 1.24, -0.06, 1.7, yb, 0.06), brace(0.62, 1.24, 0.06, 1.7, yb, 0.06)], tim)
    plank_door(0, yC, 0.54, 0.82, wood='#6a4226', arch=True, double=True, stone='#b4ad9f', n=6)
    for (w, d, zz) in ((1.1, 0.16, 0.035), (0.86, 0.12, 0.1)): P(B.box((w, d, 0.07), (0, yC - 0.02 - d / 2 - (0.1 if zz < 0.05 else 0.0), zz), bev=0.018), M('#9a958c', 0.85))
    # 옆 벽: 창과 나무 뼈대
    ybw = yF - 0.035
    bs = [((xb - xa, 0.1, 0.09), (0, ybw - 0.005, 1.04))]
    for sx in (-1, 1): bs += [((0.08, 0.09, 0.6), (sx * 0.88, ybw, 0.73)), ((0.36, 0.08, 0.06), (sx * 1.03, ybw, 0.455))]
    beams(bs, tim)
    for sx in (-1, 1): window(sx * 1.05, yF, 0.5, 0.2, 0.3, bars=(1, 1), glow='#ffca70')
    # 지붕: 푸른 기와 맞배 + 가운데 큰 박공
    gable_roof(-1.5, 1.5, -0.85, 0.98, 1.02, 1.0, 'x', blue, 'point', tw=0.15, step=0.17, th=0.04, capcol='#263f7c', var=0.15)
    gable_roof(G['x0'], G['x1'], -0.95, 0.04, G['z0'], G['rise'], 'y', blue, 'point', tw=0.15, step=0.17, th=0.04, capcol='#263f7c', var=0.15, front=yC + 0.02)
    barge(G['x0'], G['x1'], -0.965, G['z0'], G['rise'], tim, 0.11, 0.07, finial=0, drop=0.015)
    mg = MB(); mg.cyl(0.02, 0.2, (0, -0.96, 2.12), verts=8); mg.ball(0.05, (0, -0.96, 2.24), seg=12); mg.cyl(0.03, 0.03, (0, -0.96, 2.04), verts=8)
    # 용마루 끝의 깃대와 삼각기
    for sx in (-1, 1): mg.cyl(0.016, 0.6, (sx * 1.42, 0.065, 2.3), verts=8); mg.ball(0.032, (sx * 1.42, 0.065, 2.62), seg=10)
    mg.done(GOLD(), 0)
    for sx in (-1, 1):
        o = P(B.extrude([(0, 0), (0.3, -0.09), (0, -0.18)], 0.016, 0.004, 2, loc=(sx * 1.42 + 0.012, 0.065, 2.57), rot=(PI / 2, 0, 0)), M('#c8382e', 0.8))
    # 간판: 엇갈린 두 칼
    P(B.box((0.06, 0.2, 0.06), (0, yC - 0.12, 1.9), bev=0.01), IRON())
    sign('swords', 0, yC - 0.17, 1.56, 0.235, 24, board='#1f3468', hang=0.05)
    # 문 양옆의 긴 깃발
    for sx in (-1, 1): banner(sx * 0.5, yC - 0.06, 1.1, 0.2, 0.8, col='#3257b0', tilt=0.1, emblem='star')
    # 앞마당: 창 걸이 · 허수아비 과녁
    beams([((0.04, 0.04, 0.5), (-1.28, -0.9, 0.25)), ((0.04, 0.04, 0.5), (-0.9, -0.9, 0.25)), ((0.44, 0.04, 0.04), (-1.09, -0.9, 0.44)), ((0.44, 0.04, 0.04), (-1.09, -0.9, 0.12))], '#7a5630', 0.008)
    for (dx, a) in ((-0.12, -0.05), (0.0, 0.03), (0.12, -0.02)): spear(-1.09 + dx, -0.93, 0.0, (rad(-9), a, 0), 0.86)
    dummy(1.1, -0.93)
    W.finish('sp_shop_merc', OUT)

# ═════════════════════════ 잡화점 ═════════════════════════
def awning(x0, x1, y, z, proj=0.24, drop=0.14, c1='#d8582e', c2='#f4ead0', n=7):
    L = math.hypot(proj, drop); a = math.atan2(drop, proj); w = (x1 - x0) / n
    for k, c in enumerate((c1, c2)):
        mb = MB()
        for i in range(n):
            if i % 2 != k: continue
            cx = x0 + (i + 0.5) * w
            mb.box((w * 0.985, L, 0.022), (cx, y - proj / 2, z - drop / 2), (a, 0, 0))
            mb.wall([(cx - w * 0.49, z - drop + 0.012), (cx + w * 0.49, z - drop + 0.012)] + arc(cx, z - drop - 0.03, w * 0.49, 0.05, 0, -180, 6), y - proj - 0.004, 0.02)
        mb.done(M(c, 0.85), 0.004, 1, 'awn')
    mi = MB()
    for xx in (x0 + 0.02, x1 - 0.02): mi.box((0.02, L * 1.0, 0.02), (xx, y - proj / 2, z - drop / 2 - 0.02), (a, 0, 0)); mi.box((0.02, proj, 0.02), (xx, y - proj / 2, z - drop - 0.02))
    mi.done(IRON(), 0.004, 1)

def sp_shop_item():
    start('big')
    yF = -0.7; xa, xb = -1.25, 1.25; pl = '#eadcbc'; green = '#3c7a3e'; tim = '#5a3d28'
    foundation(xa, xb, yF, 0.85, 0.15)
    plaster(xa, xb, yF, 0.85, 0.1, 1.12, pl)
    stone_wall(xa, xb, yF, 0.15, 0.34, col='#a09a90', holes=[(-0.3, 0.3, 0, 0.8)], bh=0.095, bw=0.22, dep=0.045)
    yb = yF - 0.035
    beams([((0.1, 0.1, 0.95), (xa + 0.04, yb, 0.52)), ((0.1, 0.1, 0.95), (xb - 0.04, yb, 0.52)), ((xb - xa, 0.1, 0.09), (0, yb - 0.005, 0.97)), ((xb - xa, 0.09, 0.06), (0, yb, 0.365)),
           ((0.08, 0.1, 0.6), (-0.34, yb, 0.67)), ((0.08, 0.1, 0.6), (0.34, yb, 0.67)), brace(1.17, 0.92, 0.95, 0.4, yb, 0.06), brace(0.42, 0.92, 0.62, 0.4, yb, 0.06)], tim)
    plank_door(0, yF, 0.46, 0.72, wood='#7c5230', frame='#3e2a1e')
    P(B.box((0.7, 0.2, 0.07), (0, yF - 0.14, 0.035), bev=0.02), M('#8d8983', 0.85))
    # 왼쪽: 판매 창구 (줄무늬 차양 · 선반 위의 물약)
    window(-0.8, yF, 0.42, 0.62, 0.42, bars=(2, 0), sill=False, glow='#ffcf78', gs=2.0)
    P(B.box((0.8, 0.2, 0.05), (-0.8, yF - 0.1, 0.4), bev=0.014), M('#9a6e40', 0.8))
    beams([((0.05, 0.05, 0.14), (-1.12, yF - 0.14, 0.31), (rad(-35), 0, 0)), ((0.05, 0.05, 0.14), (-0.48, yF - 0.14, 0.31), (rad(-35), 0, 0))], tim, 0.008)
    for (dx, c, s) in ((-0.26, '#e0364e', 1.1), (-0.12, '#3a8ae0', 0.95), (0.02, '#4ac06a', 1.05), (0.17, '#e8b83a', 0.9), (0.28, '#a050d0', 1.0)): bottle(-0.8 + dx, yF - 0.14, 0.425, c, s)
    awning(-1.2, -0.4, yF - 0.02, 1.0, 0.25, 0.14)
    # 오른쪽: 작은 창 + 꽃 상자, 궤짝 · 자루 · 통
    window(0.8, yF, 0.52, 0.3, 0.3, shut='#3c7a3e', box=True)
    crate(0.62, -0.92, 0.24, 0.1); crate(0.9, -0.9, 0.2, -0.15, wood='#b08850'); crate(0.7, -0.9, 0.17, 0.4, z=0.24, wood='#b08850')
    sack(1.16, -0.9, 0.11, rz=0.3); sack(1.0, -1.0, 0.085, '#d4b888', rz=1.0)
    barrel(-0.47, -0.95, 0.1, 0.24);
    ma = MB()
    for i in range(7): ma.ball(0.032, (-0.47 + R.uniform(-0.05, 0.05), -0.95 + R.uniform(-0.05, 0.05), 0.235 + R.uniform(0, 0.02)), seg=8)
    ma.done(M('#d8402e', 0.5, 0.15), 0)
    # 지붕: 초록 비늘 기와 우진각 + 굴뚝
    hip_roof(-1.4, 1.4, -0.84, 0.98, 1.02, 0.86, green, 'scallop', tw=0.15, step=0.165, th=0.04, capcol='#2c5e30', var=0.17)
    chimney(0.78, 0.42, 1.3, 2.1, 0.26, 0.24)
    # 간판: 지붕 위에 기대 세운 물약 그림
    sign('potion', 0, -0.66, 1.3, 0.25, 40, board='#2a4a34', hang=0)
    beams([((0.6, 0.06, 0.06), (0, -0.84, 1.08))], tim, 0.008)
    lantern(0.42, yF - 0.12, 0.8, 1.0)
    W.finish('sp_shop_item', OUT)

# ═════════════════════════ 예배당 ═════════════════════════
def sp_shop_church():
    start('big')
    iv = '#d3c8ac'; ivd = '#bdb092'; plum = '#56487a'; sm = stone_mat(iv, 0.12); smd = stone_mat(ivd, 0.06)
    yN = -0.34; nx = 0.95      # 본당 앞벽 · 반 너비
    yT = -0.76; tw_ = 0.44; tz = 1.6      # 종탑 앞면 · 반 너비 · 높이
    N = dict(x0=-1.1, x1=1.1, z0=0.78, rise=0.88)
    P(B.box((nx * 2, 0.9 - yN, 0.9), (0, (yN + 0.9) / 2, 0.45)), M('#b0a68e', 0.9))
    P(B.box((tw_ * 2, 0.7, tz), (0, yT + 0.35, tz / 2)), M('#b0a68e', 0.9))
    mb = MB()
    for sx in (-1, 1):      # 본당 앞벽 (종탑 양옆)
        stones(mb, (tw_ if sx > 0 else -nx), (nx if sx > 0 else -tw_), yN, 0.0, 0.9, bh=0.15, bw=0.3, dep=0.04, holes=[(sx * 0.7 - 0.12, sx * 0.7 + 0.12, 0.2, 0.62)])
        for i in range(3):
            za = 0.9 + i * 0.15; xr = 1.1 * (1 - (za + 0.15 - 0.78) / 0.88) - 0.03
            if xr > tw_ + 0.08: stones(mb, (tw_ if sx > 0 else -xr), (xr if sx > 0 else -tw_), yN, za, za + 0.15, bh=0.15, bw=0.3, dep=0.04)
    # 종탑 앞면
    stones(mb, -tw_, tw_, yT, 0.0, 1.16, bh=0.145, bw=0.3, dep=0.045, holes=[(-0.29, 0.29, 0, 0.8), (-0.17, 0.17, 0.84, 1.15)])
    stones(mb, -tw_, tw_, yT, 1.24, tz, bh=0.12, bw=0.3, dep=0.045, holes=[(-0.17, 0.17, 1.24, 1.56)])
    mb.done(sm, 0.014, 2, 'ash')
    md = MB()
    md.box((tw_ * 2 + 0.1, 0.14, 0.08), (0, yT - 0.02, 1.2)); md.box((tw_ * 2 + 0.14, 0.84, 0.08), (0, yT + 0.35, tz + 0.03))      # 띠돌 · 처마돌
    for sx in (-1, 1):      # 버팀벽
        md.box((0.15, 0.2, 0.66), (sx * (tw_ - 0.02), yT - 0.07, 0.33)); md.box((0.13, 0.14, 0.46), (sx * (tw_ - 0.02), yT - 0.04, 0.9)); md.box((0.19, 0.24, 0.05), (sx * (tw_ - 0.02), yT - 0.07, 0.68))
        md.box((0.15, 0.18, 0.62), (sx * (nx - 0.04), yN - 0.06, 0.31)); md.box((0.19, 0.22, 0.05), (sx * (nx - 0.04), yN - 0.06, 0.64))
        md.box((nx - tw_ + 0.1, 0.09, 0.1), (sx * (nx + tw_) / 2, yN - 0.02, 0.05))
        for sy in (-1, 1):      # 탑 꼭대기 네 귀의 작은 뾰족돌
            md.box((0.1, 0.1, 0.1), (sx * (tw_ + 0.02), yT + 0.35 + sy * 0.38, tz + 0.1)); md.cyl(0.075, 0.2, (sx * (tw_ + 0.02), yT + 0.35 + sy * 0.38, tz + 0.25), verts=4, r2=0.004, smooth=False, rot=(0, 0, PI / 4))
    md.box((tw_ * 2 + 0.06, 0.1, 0.1), (0, yT - 0.02, 0.05))
    md.done(smd, 0.014, 2, 'trim')
    # 홍예문 · 장미창 · 종
    plank_door(0, yT, 0.44, 0.72, wood='#6a4428', arch=True, stone='#b9ad90', n=4)
    for (w, d, zz, yc) in ((0.86, 0.14, 0.03, yT - 0.17), (0.66, 0.12, 0.085, yT - 0.1)): P(B.box((w, d, 0.06), (0, yc, zz), bev=0.016), M('#bdb39c', 0.85))
    zr = 0.995; rr = 0.125
    P(B.cyl(rr, 0.03, (0, yT - 0.02, zr), (PI / 2, 0, 0), 28), EM('#ffd27a', 2.6))
    for i, c in enumerate(('#4a90e0', '#e04a5e', '#4a90e0', '#e04a5e')):
        a = PI / 4 + i * PI / 2; P(B.cyl(0.04, 0.034, (rr * 0.55 * math.cos(a), yT - 0.024, zr + rr * 0.55 * math.sin(a)), (PI / 2, 0, 0), 12), EM(c, 1.8))
    mr = MB(); arch_stones(mr, 0, yT - 0.04, zr, rr + 0.03, 12, 0.065, 0.08, 0, 360)
    for a in (0, PI / 2): mr.box((rr * 2, 0.04, 0.022), (0, yT - 0.045, zr), (0, a, 0))
    mr.cyl(0.03, 0.05, (0, yT - 0.045, zr), (PI / 2, 0, 0), 10)
    # 종루의 홍예 틀
    for sx in (-1, 1): mr.box((0.05, 0.09, 0.2), (sx * 0.145, yT - 0.035, 1.35))
    arch_stones(mr, 0, yT - 0.035, 1.45, 0.145, 5, 0.05, 0.09, sy=0.8); mr.box((0.4, 0.12, 0.04), (0, yT - 0.04, 1.255))
    mr.done(stone_mat('#b9ad90', 0.07), 0.008, 2, 'rose')
    P(B.box((0.26, 0.03, 0.34), (0, yT + 0.03, 1.4)), M('#2a2632', 0.9))
    P(B.lathe([(0, 0.2), (0.012, 0.2), (0.025, 0.17), (0.055, 0.07), (0.085, 0.02), (0.09, 0.0), (0, 0.0)], 14, (0, yT - 0.0, 1.29)), GOLD(), True)
    for sx in (-1, 1): arch_window(sx * 0.7, yN, 0.2, 0.18, 0.4, stone='#b9ad90')
    # 지붕: 본당 맞배 (종탑 뒤로) + 종탑 뾰족지붕 + 금 십자가
    gable_roof(N['x0'], N['x1'], yN - 0.1, 0.98, N['z0'], N['rise'], 'y', plum, 'point', tw=0.13, step=0.15, th=0.036, capcol='#443862', var=0.15, front=yN + 0.03)
    mb2 = MB(); L = math.hypot(1.1, 0.88) + 0.04; p = math.atan2(0.88, 1.1)      # 돌 박공 테
    for sgn in (-1, 1): mb2.box((L, 0.08, 0.09), (sgn * 0.55, yN - 0.11, N['z0'] + N['rise'] / 2 - 0.005), (0, sgn * p, 0))
    mb2.done(smd, 0.014, 2)
    hip_roof(-tw_ - 0.05, tw_ + 0.05, yT + 0.35 - tw_ - 0.05, yT + 0.35 + tw_ + 0.05, tz + 0.07, 0.74, plum, 'point', tw=0.1, step=0.12, th=0.032, capcol='#443862', capr=0.034)
    mg = MB(); zt = tz + 0.07 + 0.74; mg.ball(0.045, (0, yT + 0.35, zt + 0.02), seg=10); mg.box((0.04, 0.04, 0.22), (0, yT + 0.35, zt + 0.13)); mg.box((0.16, 0.04, 0.04), (0, yT + 0.35, zt + 0.16))
    mg.ball(0.035, (0, 0.96, N['z0'] + N['rise'] + 0.1), seg=10); mg.cyl(0.012, 0.1, (0, 0.96, N['z0'] + N['rise'] + 0.05), verts=6)
    mg.done(GOLD(), 0.006, 1)
    for sx in (-1, 1): lantern(sx * 0.34, yT - 0.09, 0.66, 0.85)
    W.finish('sp_shop_church', OUT)

# ═════════════════════════ 영주의 집 ═════════════════════════
def sp_shop_house():
    start('big')
    yF = -0.66; yU = -0.74; xa, xb = -1.2, 1.2; pl = '#efe2c4'; tim = '#4e3524'; terra = '#a04a2c'
    foundation(xa, xb, yF, 0.85, 0.15)
    plaster(xa, xb, yF, 0.85, 0.1, 0.84, '#e6d6b4'); plaster(xa - 0.04, xb + 0.04, yU, 0.88, 0.8, 1.62, pl)
    stone_wall(xa, xb, yF, 0.15, 0.36, col='#a39c90', holes=[(-0.3, 0.3, 0, 0.8)], bh=0.105, bw=0.24, dep=0.045)
    yb = yF - 0.03; yu = yU - 0.03
    bs = [((0.1, 0.1, 0.5), (xa + 0.04, yb, 0.6)), ((0.1, 0.1, 0.5), (xb - 0.04, yb, 0.6)), ((0.08, 0.1, 0.46), (-0.34, yb, 0.6)), ((0.08, 0.1, 0.46), (0.34, yb, 0.6)), ((xb - xa, 0.08, 0.06), (0, yb, 0.385)),
          ((xb - xa + 0.1, 0.12, 0.1), (0, yu, 0.84)), ((xb - xa + 0.1, 0.1, 0.09), (0, yu, 1.52)), ((xb - xa + 0.1, 0.08, 0.055), (0, yu, 1.0))]
    for x in (-1.2, -0.44, 0.44, 1.2): bs.append(((0.09, 0.1, 0.62), (x, yu, 1.18)))
    for x in (-1.0, -0.82, -0.64, -0.2, 0.0, 0.2): bs.append(((0.05, 0.08, 0.12), (x, yu, 0.93)))
    for i in range(9): bs.append(((0.07, 0.14, 0.07), (-1.12 + i * 0.28, yF - 0.07, 0.775)))      # 내민 층을 받치는 장선 끝
    beams(bs, tim)
    plank_door(0, yF, 0.46, 0.7, wood='#5e3a24', frame='#3a281c')
    P(B.box((0.72, 0.22, 0.07), (0, yF - 0.15, 0.035), bev=0.02), M('#8d8983', 0.85))
    window(-0.78, yF, 0.46, 0.3, 0.26, shut='#3f6f8a', box=True)
    # 위층: 창 셋 (꽃 상자)
    window(-0.82, yU, 1.08, 0.3, 0.3, shut='#3f6f8a', box=True); window(0, yU, 1.08, 0.3, 0.3, box=True)
    # 오른쪽: 발코니 (기둥 · 난간 · 유리문)
    P(B.box((0.34, 0.03, 0.44), (0.82, yU - 0.012, 1.26)), EM('#ffc864', 2.2))
    beams([((0.05, 0.08, 0.5), (0.63, yu, 1.26)), ((0.05, 0.08, 0.5), (1.01, yu, 1.26)), ((0.43, 0.08, 0.05), (0.82, yu, 1.5)), ((0.022, 0.05, 0.44), (0.82, yu, 1.26)), ((0.34, 0.05, 0.022), (0.82, yu, 1.3))], '#3a281c', 0.008)
    bx0, bx1, by = 0.42, 1.22, -1.0
    mbk = MB(); mbk.box((bx1 - bx0, 0.28, 0.05), ((bx0 + bx1) / 2, -0.87, 1.0))
    for x in (bx0 + 0.04, bx1 - 0.04): mbk.box((0.07, 0.07, 1.0), (x, by + 0.045, 0.5)); mbk.box((0.07, 0.07, 0.3), (x, by + 0.045, 1.15))
    n = 8
    for i in range(1, n): mbk.box((0.03, 0.03, 0.2), (bx0 + (bx1 - bx0) * i / n, by + 0.04, 1.12))
    mbk.box((bx1 - bx0, 0.05, 0.045), ((bx0 + bx1) / 2, by + 0.04, 1.24)); mbk.box((bx1 - bx0, 0.04, 0.03), ((bx0 + bx1) / 2, by + 0.04, 1.05))
    for x in (bx0 + 0.04, bx1 - 0.04): mbk.box((0.05, 0.05, 0.3), (x + (0.1 if x < 0.8 else -0.1), by + 0.045, 0.88), (0, rad(40) if x < 0.8 else rad(-40), 0))
    mbk.done(M('#6a4a30', 0.8, 0.08), 0.01, 2, 'balc')
    flower_box(0.82, by - 0.01, 1.26, 0.6)
    # 발코니 아래: 긴 걸상과 화분
    mbn = MB(); mbn.box((0.5, 0.14, 0.035), (0.82, -0.86, 0.2)); mbn.box((0.5, 0.03, 0.2), (0.82, -0.79, 0.32), (rad(-8), 0, 0))
    for x in (0.61, 1.03): mbn.box((0.04, 0.13, 0.2), (x, -0.86, 0.1))
    mbn.done(M('#8a6238', 0.8, 0.08), 0.008, 2)
    for (x, y) in ((-0.36, -0.95), (0.36, -0.95)):
        P(B.lathe([(0, 0), (0.06, 0), (0.085, 0.13), (0.095, 0.15), (0.07, 0.15), (0.06, 0.12), (0, 0.12)], 14, (x, y, 0)), M('#b0623c', 0.8), True)
        mt = MB(); mt.ball(0.085, (x, y, 0.24), seg=10); mt.ball(0.06, (x, y, 0.35), seg=10); mt.done(M('#3f7f3a', 0.85), 0)
    # 지붕: 붉은 둥근 기와 우진각 + 지붕창 + 굴뚝
    hip_roof(-1.4, 1.4, -0.88, 1.0, 1.58, 0.8, terra, 'barrel', tw=0.115, step=0.2, th=0.034, capcol='#93401f', var=0.16, capr=0.062)
    # 지붕창
    dz = 1.58 + (0.88 - 0.5) * 0.8 / 0.94
    plaster(-0.2, 0.2, -0.6, 0.0, 1.6, dz + 0.2, pl)
    window(0, -0.6, dz - 0.03, 0.2, 0.2, sill=False, fw=0.04)
    gable_roof(-0.3, 0.3, -0.68, 0.14, dz + 0.16, 0.24, 'y', terra, 'barrel', tw=0.1, step=0.18, th=0.03, capcol='#93401f', capr=0.045, front=-0.58)
    barge(-0.3, 0.3, -0.675, dz + 0.16, 0.24, tim, 0.06, 0.05, finial=0, drop=0.01)
    chimney(-0.78, 0.34, 1.7, 2.52, 0.3, 0.26)
    lantern(-0.38, yF - 0.1, 0.78, 0.9)
    W.finish('sp_shop_house', OUT)

# ═════════════════════════ 칼의 무덤 ═════════════════════════
def tuft(x, y, s=1.0, n=5):
    for i in range(n):
        a = R.uniform(0, 2 * PI); t = R.uniform(0.15, 0.45); h = s * R.uniform(0.1, 0.17)
        o = B.cyl(0.022 * s, h, (x + math.cos(a) * 0.03 * s, y + math.sin(a) * 0.03 * s, h * 0.45), (t * math.sin(a), -t * math.cos(a) * 0 + t * 0.5, a), verts=5, r2=0.002)
        P(o, W.grey(R.uniform(0.62, 0.9))); W.tint(o)

def ribbon(mx, col, L=0.3, side=1, w=0.05):
    """칼자루에 묶은 해진 천: 매듭에서 옆으로 조금 날리다 아래로 늘어진다."""
    mb = MB(); p = Vector((0, -0.02, 0)); n = 5
    for i in range(n):
        seg = L / n; d2 = Vector((side * (0.75 - 0.16 * i), -0.25, -0.35 - 0.3 * i + (0.25 if i % 2 else 0))).normalized(); c = p + d2 * seg / 2
        q = d2.to_track_quat('X', 'Z').to_matrix().to_4x4()
        mb.boxm(mx @ Matrix.Translation(c) @ q @ Matrix.Diagonal((seg * 1.12, 0.012, w * (1 - 0.1 * i), 1))); p = p + d2 * seg
    mb.ball(w * 0.42, mx=mx @ TR((0, -0.02, 0)), seg=8)
    return mb.done(M(col, 0.9), 0.003, 1, 'ribbon')

def sp_blades():
    start('big')
    ax, ay, hz = 1.22, 0.82, 0.46
    def zs(x, y):
        q = 1 - (x / ax) ** 2 - (y / ay) ** 2
        return hz * math.sqrt(q) if q > 0 else 0.0
    P(B.sphere(1.0, (0, 0, 0), (ax, ay, hz), 48), M('#6a4e36', 0.95), True)
    # 흙더미의 결: 흙덩이 · 돌
    for (col, cnt, lo, hi) in (('#7e6044', 40, 0.02, 0.95), ('#5c4330', 22, 0.3, 0.98)):
        mcl = MB()
        for i in range(cnt):
            a = R.uniform(0, 2 * PI); q = math.sqrt(R.uniform(lo, hi)); x = ax * q * math.cos(a); y = ay * q * math.sin(a); s = R.uniform(0.06, 0.14)
            mcl.ball(s, (x, y, zs(x, y) - s * 0.42), (1.3, 1.1, 0.55), 8, (0, 0, a))
        mcl.done(M(col, 0.95, 0.14), 0)
    mst = MB()
    for i in range(16):
        a = R.uniform(0, 2 * PI); q = R.uniform(0.72, 1.03); x = ax * q * math.cos(a); y = ay * q * math.sin(a); s = R.uniform(0.05, 0.1)
        mst.ball(s, (x, y, zs(x, y) + s * 0.2), (1.2, 1.0, 0.7), 6, (R.uniform(0, 1), 0, a))
    mst.done(stone_mat('#8f8a82', 0.16), 0)
    # 꼭대기의 큰 칼 (붉은 천)
    mx = sword(0.0, 0.08, hz - 0.16, (rad(3), rad(-5), 0), 1.12, 0.15, grip='#3a2a3a')
    ribbon(mx @ TR((0.03, 0, 1.15)), '#b8322c', 0.6, 1, 0.08); ribbon(mx @ TR((0.0, 0, 1.13)), '#9a2824', 0.36, 1, 0.07)
    # 꽂힌 헌 칼들 (녹슨 것도 섞여 있다)
    spots = [(-0.92, -0.2, 0.6, -4, -22), (-0.7, 0.32, 0.66, -8, -12), (-0.52, -0.46, 0.58, -10, 10), (-0.36, 0.1, 0.72, -2, -15), (-0.2, -0.52, 0.62, -12, 16), (0.3, -0.5, 0.64, -8, -9),
             (0.42, 0.06, 0.74, -3, 15), (0.64, -0.3, 0.64, -6, 20), (0.8, 0.3, 0.6, -10, 18), (0.98, -0.1, 0.56, -4, 26), (-0.12, 0.5, 0.62, -16, 5), (0.36, 0.5, 0.56, -14, -10), (0.04, -0.64, 0.54, -14, -4), (-1.04, 0.12, 0.5, 0, -28)]
    rust = M('#8a6a52', 0.6, 0.0, 0.7); cols = ('#d0cab8', '#b8322c', '#3a5a9a', '#d0cab8')
    for i, (x, y, L, rx, ry) in enumerate(spots):
        mx = sword(x, y, zs(x, y) - 0.12, (rad(rx), rad(ry), R.uniform(-0.4, 0.4)), L, R.uniform(0.07, 0.085), old=True, steel=rust if i % 5 == 2 else None)
        if i % 3 == 1: ribbon(mx @ TR((0, 0, L + 0.03)), cols[(i // 3) % 4], 0.26, 1 if x < 0 else -1, 0.05)
    for (x, y, L, rx, ry) in ((-0.84, 0.04, 1.05, -3, -14), (0.72, 0.02, 1.0, -4, 12), (0.2, 0.34, 1.15, -6, 6), (-0.48, 0.44, 0.95, -8, -6)):
        mx = spear(x, y, zs(x, y) - 0.12, (rad(rx), rad(ry), 0), L, old=True)
        if x > 0: ribbon(mx @ TR((0, 0, L - 0.05)), '#d0cab8', 0.3, 1, 0.05)
    # 반쯤 묻힌 방패와 투구
    shield_round(0.8, -0.5, zs(0.8, -0.5) + 0.03, 0.16, '#566884', 50, 0.3, deco='#a49e90', rim=M('#8f959c', 0.5, 0.0, 0.9))
    shield_heater(-0.64, -0.56, zs(-0.64, -0.56) + 0.06, 0.15, '#8a4038', 48, -0.35, band='#a49e90', rim=M('#8f959c', 0.5, 0.0, 0.9))
    # 둘레의 풀 포기 (그 땅의 빛깔로 물든다)
    for i in range(24):
        a = 2 * PI * i / 24 + R.uniform(-0.1, 0.1); q = R.uniform(0.99, 1.1); tuft(ax * q * math.cos(a), ay * q * math.sin(a), R.uniform(0.85, 1.3))
    k0 = len(W._S['tint'])
    for (x, y) in ((-0.3, -0.22), (0.56, 0.36), (-0.72, -0.02), (0.18, -0.34), (0.9, 0.1), (-0.3, 0.6)): tuft(x, y, 0.95, 4)
    for o in W._S['tint'][k0:]: o.location.z += zs(o.location.x, o.location.y) * 0.92
    W.finish('sp_blades', OUT)

# ═════════════════════════ 시골집 셋 ═════════════════════════
def woodpile(x, y, n=3):
    mb = MB(); k = 0
    for row in range(n):
        for i in range(n - row):
            mb.cyl(0.045, 0.2, (x + (i - (n - row - 1) / 2) * 0.092, y, 0.045 + row * 0.078), (PI / 2, 0, 0), 8)
    mb.done(M('#8a6238', 0.85, 0.14), 0.004, 1, 'logs')
    me = MB()
    for row in range(n):
        for i in range(n - row): me.cyl(0.034, 0.005, (x + (i - (n - row - 1) / 2) * 0.092, y - 0.101, 0.045 + row * 0.078), (PI / 2, 0, 0), 8)
    me.done(M('#d2b07a', 0.85, 0.08), 0)

def sp_cottage0():
    """초가집: 두툼한 짚 지붕 · 회벽과 나무 뼈대."""
    start('big')
    yF = -0.58; xa, xb = -0.78, 0.78; pl = '#eadcbc'; tim = '#5a3d28'
    foundation(xa, xb, yF, 0.7, 0.12)
    plaster(xa, xb, yF, 0.7, 0.08, 0.8, pl)
    yb = yF - 0.03
    beams([((0.09, 0.09, 0.56), (xa + 0.035, yb, 0.4)), ((0.09, 0.09, 0.56), (xb - 0.035, yb, 0.4)), ((xb - xa, 0.09, 0.08), (0, yb, 0.66)), ((0.07, 0.09, 0.52), (0.04, yb, 0.38)), ((xb - xa, 0.08, 0.06), (0, yb, 0.15))], tim)
    plank_door(-0.3, yF, 0.36, 0.56, wood='#7c5230', frame='#3e2a1e', n=3)
    P(B.box((0.5, 0.16, 0.05), (-0.3, yF - 0.11, 0.025), bev=0.015), M('#8d8983', 0.85))
    window(0.36, yF, 0.3, 0.24, 0.24, shut='#4f7f86', box=True)
    # 짚 지붕
    th_ = '#a2874e'
    gable_roof(-0.96, 0.96, -0.72, 0.84, 0.7, 0.72, 'x', th_, 'thatch', tw=0.06, step=0.3, th=0.095, jit=0.0, gap=1.0, capcol='#8c7036', var=0.14, capr=0.12, hue=0.012, rough=0.95, under='#7c6230')
    mr = MB()
    for x in (-0.7, -0.35, 0.0, 0.35, 0.7):
        for s in (-1, 1): mr.box((0.035, 0.42, 0.03), (x, s * 0.14 + 0.06, 1.47), (s * rad(-46), 0, 0))
    mr.done(M(tim, 0.85), 0.006, 1, 'pegs')
    chimney(0.5, 0.36, 0.9, 1.62, 0.24, 0.22, col='#8f8a84', pot=False)
    woodpile(0.52, -0.82, 3)
    barrel(-0.66, -0.78, 0.09, 0.22)
    W.finish('sp_cottage0', OUT)

def sp_cottage1():
    """널집: 나무 널벽 · 너와 지붕 (앞 박공)."""
    start('big')
    yF = -0.56; xa, xb = -0.72, 0.72; tim = '#4e3524'
    foundation(xa, xb, yF, 0.72, 0.12)
    P(B.box((xb - xa - 0.02, 0.72 - yF - 0.02, 0.72), (0, (yF + 0.72) / 2, 0.36)), M('#4a3424', 0.9))
    Rf = dict(x0=-0.92, x1=0.92, z0=0.6, rise=0.8)
    mb = MB(); n = 12; w = (xb - xa) / n; xc = 0; half = 0.92
    for i in range(n):
        x0 = xa + i * w; x1 = x0 + w; zt = lambda x: Rf['z0'] + Rf['rise'] * (1 - abs(x) / half) - 0.05
        mb.wall([(x0 + 0.006, 0.12), (x1 - 0.006, 0.12), (x1 - 0.006, zt(x1)), (x0 + 0.006, zt(x0))] if (x0 >= 0 or x1 <= 0) else [(x0 + 0.006, 0.12), (x1 - 0.006, 0.12), (x1 - 0.006, zt(x1)), (0, zt(0)), (x0 + 0.006, zt(x0))], yF, 0.05)
    mb.done(M('#a07446', 0.85, 0.14, 0.0, 0.01), 0.006, 1, 'planks')
    yb = yF - 0.035
    beams([((0.09, 0.09, 0.6), (xa + 0.03, yb, 0.4)), ((0.09, 0.09, 0.6), (xb - 0.03, yb, 0.4)), ((xb - xa + 0.04, 0.09, 0.08), (0, yb, 0.68)), ((xb - xa + 0.04, 0.08, 0.07), (0, yb, 0.14))], tim)
    plank_door(0, yF, 0.38, 0.56, wood='#6a452a', frame='#3a281c', n=3)
    P(B.box((0.52, 0.16, 0.05), (0, yF - 0.11, 0.025), bev=0.015), M('#8d8983', 0.85))
    window(0, yF, 0.84, 0.2, 0.2, sill=False, fw=0.045)
    window(-0.48, yF, 0.3, 0.18, 0.2, fw=0.04)
    gable_roof(Rf['x0'], Rf['x1'], -0.7, 0.88, Rf['z0'], Rf['rise'], 'y', '#7a5434', 'shingle', tw=0.12, step=0.16, th=0.035, jit=0.22, capcol='#5c3e26', var=0.24, hue=0.02, gap=0.9, front=yF + 0.02)
    barge(Rf['x0'], Rf['x1'], -0.715, Rf['z0'], Rf['rise'], tim, 0.09, 0.06, finial=0.2, drop=0.012)
    # 연통
    chimney(0.46, 0.34, 0.9, 1.4, 0.22, 0.2, col='#8f8a84', pot=False)
    barrel(0.5, -0.78, 0.1, 0.24);
    mbk = MB(); mbk.cyl(0.07, 0.11, (-0.5, -0.8, 0.055), verts=12, r2=0.085); mbk.done(M('#8a6238', 0.8), 0.006, 1)
    P(B.cyl(0.07, 0.008, (-0.5, -0.8, 0.1), verts=12), M('#4a8ab0', 0.15))
    W.finish('sp_cottage1', OUT)

def sp_cottage2():
    """돌집: 막돌 벽 · 두꺼운 돌판 우진각 지붕 · 이끼."""
    start('big')
    yF = -0.56; xa, xb = -0.76, 0.76
    P(B.box((xb - xa - 0.04, 0.7 - yF - 0.04, 0.8), (0, (yF + 0.7) / 2, 0.4)), M('#56514a', 0.9))
    mb = MB(); stones(mb, xa, xb, yF, 0.0, 0.76, bh=0.115, bw=0.2, dep=0.07, holes=[(-0.24, 0.24, 0, 0.58), (0.36, 0.6, 0.3, 0.52)], gap=0.016)
    mb.done(stone_mat('#b3a78f', 0.2), 0.024, 3, 'field')
    plank_door(0, yF, 0.36, 0.56, wood='#6a452a', arch=True, stone='#8a8274', n=3)
    P(B.box((0.5, 0.16, 0.05), (0, yF - 0.1, 0.025), bev=0.015), M('#8d8983', 0.85))
    window(0.48, yF, 0.32, 0.18, 0.18, sill=True, fw=0.035)
    hip_roof(-0.92, 0.92, -0.7, 0.84, 0.72, 0.6, '#5d6868', 'slate', tw=0.2, step=0.2, th=0.05, jit=0.12, capcol='#4a5454', var=0.24, capr=0.065, gap=0.95)
    mm = MB()      # 이끼
    for (x, y, s) in ((-0.5, -0.5, 0.1), (-0.38, -0.56, 0.07), (0.6, -0.3, 0.09), (0.2, -0.64, 0.06), (-0.7, -0.1, 0.07), (0.45, 0.2, 0.08)):
        z = min(0.72 + (0.77 - abs(y - 0.07)) * 0.6 / 0.77, 0.72 + (0.92 - abs(x)) * 0.6 / 0.77)
        mm.ball(s, (x, y, z + 0.05), (1.2, 1.2, 0.45), 8)
    mm.done(M('#5f8a4a', 0.95, 0.15), 0)
    chimney(-0.4, 0.3, 0.9, 1.55, 0.24, 0.22, col='#8f8a84', pot=False)
    # 앞의 살림: 쌓아 둔 돌 · 질항아리
    ms = MB()
    for (x, y, z, s) in ((-0.6, -0.8, 0.05, 0.08), (-0.47, -0.82, 0.045, 0.07), (-0.54, -0.8, 0.13, 0.065)): ms.ball(s, (x, y, z), (1.2, 1, 0.75), 6)
    ms.done(stone_mat('#a39a8a', 0.2), 0)
    P(B.lathe([(0, 0), (0.05, 0), (0.09, 0.08), (0.085, 0.15), (0.05, 0.19), (0.06, 0.21), (0.045, 0.21), (0.04, 0.19), (0, 0.19)], 14, (0.6, -0.8, 0)), M('#b0623c', 0.8), True)
    W.finish('sp_cottage2', OUT)

# ═════════════════════════ 울타리 · 다리 (한 칸) ═════════════════════════
def q2(axis, a, b, z=0.0): return (a, b, z) if axis == 'h' else (b, a, z)
def s2(axis, a, b, z): return (a, b, z) if axis == 'h' else (b, a, z)

def fence(axis, name):
    start('small')
    mp = MB()
    for a in (-0.5, 0.5):
        mp.box((0.1, 0.1, 0.47), q2(axis, a, 0, 0.235)); mp.cyl(0.074, 0.07, q2(axis, a, 0, 0.5), verts=4, r2=0.014, smooth=False, rot=(0, 0, PI / 4))
    mp.box((0.07, 0.07, 0.37), q2(axis, 0.0, 0, 0.185))
    mp.done(M('#6b4a2c', 0.85, 0.1), 0.014, 2, 'posts')
    mr = MB()
    for (z, tl) in ((0.33, 0.012), (0.16, -0.01)):
        for (a0, a1) in ((-0.5, 0.0), (0.0, 0.5)):
            dz = R.uniform(-0.012, 0.012); t = R.uniform(-0.025, 0.025); hh = R.uniform(0.068, 0.082)
            if axis == 'h': mr.box((a1 - a0, 0.042, hh), ((a0 + a1) / 2, -0.058, z + dz), (0, t, 0))
            else: mr.box((0.046, a1 - a0, hh), (-0.06, (a0 + a1) / 2, z + dz), (t, 0, 0))
    mr.done(M('#a07a4a', 0.85, 0.18, 0.0, 0.012), 0.012, 2, 'rails')
    mn = MB()
    for a in (-0.455, -0.045, 0.045, 0.455):
        for z in (0.33, 0.16):
            if axis == 'h': mn.cyl(0.013, 0.02, (a, -0.082, z), (PI / 2, 0, 0), 6)
            else: mn.cyl(0.013, 0.02, (-0.086, a, z), (0, PI / 2, 0), 6)
    mn.done(IRON(), 0)
    W.finish(name, OUT)

def bridge(axis, name):
    start('small')
    mst = MB()
    for b in (-0.33, 0.0, 0.33): mst.box(s2(axis, 1.0, 0.08, 0.05), q2(axis, 0, b, 0.025))
    mst.done(M('#5a3d28', 0.85), 0.006, 1, 'stringer')
    mp = MB(); n = 8; w = 1.0 / n
    for i in range(n):
        a = -0.5 + (i + 0.5) * w; L = 0.84 + R.uniform(-0.0, 0.03); dz = R.uniform(-0.004, 0.004)
        mp.box(s2(axis, w - 0.01, L, 0.034), q2(axis, a, R.uniform(-0.008, 0.008), 0.063 + dz))
    mp.done(M('#a07a4a', 0.85, 0.2, 0.0, 0.012, 0.3), 0.008, 2, 'planks')
    mn = MB()
    for i in range(n):
        a = -0.5 + (i + 0.5) * w
        for b in (-0.33, 0.33): mn.cyl(0.011, 0.012, q2(axis, a, b, 0.082), verts=6)
    mn.done(IRON(), 0)
    mr = MB()
    for b in (-0.42, 0.42):
        for a in (-0.5, 0.0, 0.5):
            mr.box((0.07, 0.07, 0.34), q2(axis, a, b, 0.17)); mr.cyl(0.052, 0.045, q2(axis, a, b, 0.36), verts=4, r2=0.012, smooth=False, rot=(0, 0, PI / 4))
        mr.box(s2(axis, 1.0, 0.045, 0.055), q2(axis, 0, b, 0.275)); mr.box(s2(axis, 1.0, 0.035, 0.04), q2(axis, 0, b, 0.16))
    mr.done(M('#7a5630', 0.85, 0.1), 0.012, 2, 'rail')
    W.finish(name, OUT)

JOBS = {'sp_shop_forge': sp_shop_forge, 'sp_shop_armor': sp_shop_armor, 'sp_shop_merc': sp_shop_merc, 'sp_shop_item': sp_shop_item, 'sp_shop_church': sp_shop_church, 'sp_shop_house': sp_shop_house,
        'sp_blades': sp_blades, 'sp_cottage0': sp_cottage0, 'sp_cottage1': sp_cottage1, 'sp_cottage2': sp_cottage2,
        'sp_fence_h': lambda: fence('h', 'sp_fence_h'), 'sp_fence_v': lambda: fence('v', 'sp_fence_v'), 'sp_bridge_h': lambda: bridge('h', 'sp_bridge_h'), 'sp_bridge_v': lambda: bridge('v', 'sp_bridge_v')}
if __name__ == '__main__':
    for k, f in JOBS.items():
        if not ONLY or k in ONLY:
            f(); print('DONE', k, flush=True)
            open(os.path.join('/tmp/claude-0/bl/agB1', k + '.ok'), 'w').write('ok')
