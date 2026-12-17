# 5.0 3D 세계 — 마을 소품 18가지 (가게 사이를 꾸미는 한 칸짜리 조각)   python world_b3.py <out dir> [이름 …]
#   공용 틀: world_lib (카메라 · 빛 · 물들일 부분) + bl_lib (도형 · 재질).  환경변수 WS = 샘플 수 (기본 96)
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector, Matrix, Euler
import bl_lib as B, world_lib as W
OUT = sys.argv[1]; ONLY = sys.argv[2:]
SAMPLES = int(os.environ.get('WS', '96'))
PI = math.pi

WOOD_L, WOOD_M, WOOD_D, WOOD_G = '#b98b56', '#96683b', '#6a4427', '#8f7d68'
STONE, STONE_D, STONE_L = '#a9a69c', '#87857d', '#c4c0b3'
IVORY = '#e2d8bf'

# ───────── 재질 ─────────
_MC = {}
def C(h):
    h = h.lstrip('#'); v = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in v) + (1,)

def M(h, rough=0.6, metal=0.0, **kw):
    k = ('M', h, rough, metal, tuple(sorted(kw.items())))
    if k not in _MC: _MC[k] = B.mat('m', C(h), metal, rough, **kw)
    return _MC[k]

def nat(h, rough=0.8, var=0.10, mott=0.08, scale=9.0, metal=0.0):
    """자연 재질: 물체마다 밝기가 조금씩 다르고(널빤지 · 돌 하나하나) 얼룩이 진다"""
    k = ('nat', h, rough, var, mott, scale, metal)
    if k in _MC: return _MC[k]
    m = B.mat('nat', C(h), metal, rough); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    oi = nt.nodes.new('ShaderNodeObjectInfo'); tc = nt.nodes.new('ShaderNodeTexCoord'); no = nt.nodes.new('ShaderNodeTexNoise')
    no.inputs['Scale'].default_value = scale; no.inputs['Detail'].default_value = 3.0
    nt.links.new(tc.outputs['Object'], no.inputs['Vector'])
    m1 = nt.nodes.new('ShaderNodeMapRange'); m1.inputs[3].default_value = 1 - var; m1.inputs[4].default_value = 1 + var; nt.links.new(oi.outputs['Random'], m1.inputs[0])
    m2 = nt.nodes.new('ShaderNodeMapRange'); m2.inputs[1].default_value = 0.3; m2.inputs[2].default_value = 0.7; m2.inputs[3].default_value = 1 - mott; m2.inputs[4].default_value = 1 + mott; nt.links.new(no.outputs[0], m2.inputs[0])
    mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; nt.links.new(m1.outputs[0], mu.inputs[0]); nt.links.new(m2.outputs[0], mu.inputs[1])
    hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value = C(h); nt.links.new(mu.outputs[0], hs.inputs['Value'])
    nt.links.new(hs.outputs[0], b.inputs['Base Color'])
    _MC[k] = m; return m

def streak(h1, h2, scale=(3, 45, 45), rough=0.9, bump=0.6):
    """한쪽으로 길게 결이 진 재질 (짚 · 이엉): 물체의 x 쪽으로 결이 흐른다"""
    k = ('streak', h1, h2, scale, rough, bump)
    if k in _MC: return _MC[k]
    m = B.mat('streak', C(h1), 0.0, rough); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale; no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1.0; no.inputs['Detail'].default_value = 2.0
    nt.links.new(tc.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], no.inputs['Vector'])
    cr = nt.nodes.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements; e[0].position = 0.32; e[0].color = C(h2); e[1].position = 0.68; e[1].color = C(h1); nt.links.new(no.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], b.inputs['Base Color'])
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = 0.02; nt.links.new(no.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], b.inputs['Normal'])
    _MC[k] = m; return m

def iron(): return M('#50535c', 0.42, 0.55)
def sgold(): return M('#d8a544', 0.36, 0.55)      # 새틴 금 (어느 쪽에서 봐도 금빛)
def gm(v):
    k = ('g', round(v, 2))
    if k not in _MC: _MC[k] = W.grey(v)
    return _MC[k]

def begin():
    _MC.clear(); W.begin('small', SAMPLES)

def P(o, m, smooth=False): return B.put(o, m, smooth)
def T(o, v=0.78, smooth=True): B.put(o, gm(v), smooth); W.tint(o); return o

# ───────── 도형 도우미 ─────────
class Grp:
    def __init__(s): s.snap = set(bpy.data.objects)
    def objs(s): return [o for o in bpy.data.objects if o not in s.snap]

def place(objs, loc=(0, 0, 0), rz=0.0, rx=0.0, ry=0.0, s=1.0):
    bpy.context.view_layer.update()
    mx = Matrix.Translation(loc) @ Euler((rx, ry, rz)).to_matrix().to_4x4() @ Matrix.Scale(s, 4)
    for o in objs: o.matrix_world = mx @ o.matrix_world
    bpy.context.view_layer.update(); return objs

def minz(objs):
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); m = 1e9
    for o in objs:
        if o.type != 'MESH': continue
        e = o.evaluated_get(dg); mw = e.matrix_world
        for c in e.bound_box: m = min(m, (mw @ Vector(c)).z)
    return m

def rest(objs, z=0.0):
    d = z - minz(objs)
    for o in objs: o.location.z += d
    bpy.context.view_layer.update(); return objs

def rod(p0, p1, r, r2=None, verts=14, bev=0.0):
    p0, p1 = Vector(p0), Vector(p1); d = p1 - p0
    o = B.cyl(r, d.length, (p0 + p1) / 2, verts=verts, r2=r2, bev=bev, seg=2)
    o.rotation_euler = Vector((0, 0, 1)).rotation_difference(d.normalized()).to_euler(); return o

def beam(p0, p1, w, d, bev=0.01, roll=0.0):
    """p0 → p1 로 놓인 네모 막대 (w, d = 단면)"""
    p0, p1 = Vector(p0), Vector(p1); v = p1 - p0
    q = Vector((0, 0, 1)).rotation_difference(v.normalized()); e = (q.to_matrix() @ Euler((0, 0, roll)).to_matrix()).to_euler()
    return B.box((w, d, v.length), (p0 + p1) / 2, rot=tuple(e), bev=bev, seg=2)

def spline(pts, k=8):
    """Catmull-Rom 으로 부드럽게 이은 점들"""
    p = [Vector(q) for q in pts]; p = [p[0]] + p + [p[-1]]; out = []
    for i in range(1, len(p) - 2):
        for j in range(k):
            t = j / k; t2 = t * t; t3 = t2 * t
            out.append(0.5 * ((2 * p[i]) + (-p[i - 1] + p[i + 1]) * t + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t2 + (-p[i - 1] + 3 * p[i] - 3 * p[i + 1] + p[i + 2]) * t3))
    out.append(p[-2]); return out

def tube(pts, r=0.012, cyclic=False, smooth=True, k=8, bres=3):
    if smooth and not cyclic: pts = spline(pts, k)
    cu = bpy.data.curves.new('tube', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = bres; cu.use_fill_caps = True
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for q, p in zip(sp.points, pts): q.co = (p[0], p[1], p[2], 1)
    sp.use_cyclic_u = cyclic
    o = bpy.data.objects.new('tube', cu); bpy.context.scene.collection.objects.link(o); B.active(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.object
    for f in o.data.polygons: f.use_smooth = True
    return o

def grid(fn, nu, nv, mats, fmat=None, solid=0.0, smooth=True, cap0=False, name='grid'):
    bm = bmesh.new(); vs = [[bm.verts.new(fn(i / nu, j / nv)) for j in range(nv + 1)] for i in range(nu + 1)]
    for i in range(nu):
        for j in range(nv):
            k = fmat((i + 0.5) / nu, (j + 0.5) / nv) if fmat else 0
            if k is None: continue
            f = bm.faces.new((vs[i][j], vs[i + 1][j], vs[i + 1][j + 1], vs[i][j + 1])); f.material_index = k; f.smooth = smooth
    if cap0: f = bm.faces.new(vs[0]); f.material_index = 0
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = B.obj(name, me)
    for m in mats: me.materials.append(m)
    if solid: md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = solid; md.offset = 0
    return o

def blob(r, loc, seed, sc=(1, 1, 1), lv=2, amp=0.2, sub=1):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=lv, radius=r, location=loc); o = bpy.context.object; o.scale = sc
    rr = random.Random(seed)
    for v in o.data.vertices: v.co *= 1 + (rr.random() - 0.5) * amp * 2
    if sub: B.subsurf(o, sub)
    for p in o.data.polygons: p.use_smooth = True
    return o

def rock(r, loc, seed, sc=(1, 1, 1), amp=0.16, bev=0.022, lv=1, rz=0.0):
    """깎인 면이 살아 있는 돌 (면마다 빛이 다르게 든다)"""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=lv, radius=r, location=(0, 0, 0)); o = bpy.context.object; rr = random.Random(seed)
    for v in o.data.vertices: k = 1 + (rr.random() - 0.5) * amp * 2; v.co = Vector((v.co.x * k * sc[0], v.co.y * k * sc[1], v.co.z * k * sc[2]))
    o.location = loc; o.rotation_euler = (0, 0, rz); B.bevel(o, bev, 2, 0.25)
    for p in o.data.polygons: p.use_smooth = False
    return o

def ball(r, loc, sc=(1, 1, 1), seg=14): return B.sphere(r, loc, sc, seg)

def arc_block(r0, r1, a0, a1, z0, z1, n=5, bev=0.018):
    bm = bmesh.new(); ring = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n; c, s = math.cos(a), math.sin(a)
        ring.append([bm.verts.new((r * c, r * s, z)) for (r, z) in ((r0, z0), (r1, z0), (r1, z1), (r0, z1))])
    for a, b in zip(ring, ring[1:]):
        for k in range(4): bm.faces.new((a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]))
    bm.faces.new(ring[0]); bm.faces.new(ring[-1][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('arc'); bm.to_mesh(me); bm.free(); o = B.obj('arc', me); B.bevel(o, bev, 2); return o

def stone_ring(r0, r1, z0, z1, n, mat, off=0.0, gap=0.012, seed=0, bev=0.018, jit=0.01):
    rr = random.Random(seed); out = []
    for i in range(n):
        a0 = off + 2 * PI * i / n + gap / r1; a1 = off + 2 * PI * (i + 1) / n - gap / r1
        o = arc_block(r0 - rr.random() * jit, r1 + rr.random() * jit, a0, a1, z0, z1 + (rr.random() - 0.5) * jit, bev=bev); P(o, mat, True); out.append(o)
    return out

def tufts(pts, seed=1, h=0.1, n=6):
    """발밑의 풀 포기 (그 땅의 빛깔로 물든다)"""
    r = random.Random(seed)
    for g, v in ((0, 0.88), (1, 0.7)):
        bm = bmesh.new()
        for (x, y) in pts:
            for j in range(n):
                a = r.random() * 6.28; lean = 0.2 + r.random() * 0.5; hh = h * (0.55 + r.random() * 0.75); w = 0.013 + r.random() * 0.006
                if j % 2 != g: continue
                bx, by = x + math.cos(a) * 0.022, y + math.sin(a) * 0.022
                tip = bm.verts.new((bx + math.cos(a) * hh * lean, by + math.sin(a) * hh * lean, hh))
                bs = [bm.verts.new((bx + math.cos(a + q) * w, by + math.sin(a + q) * w, 0)) for q in (0, 2.09, 4.19)]
                for q in range(3): bm.faces.new((bs[q], bs[(q + 1) % 3], tip))
        me = bpy.data.meshes.new('tuft'); bm.to_mesh(me); bm.free(); o = B.obj('tuft', me); T(o, v, False)

def leaf(loc, ln, a, tilt, v=0.78, wd=0.3):
    o = ball(1.0, (0, 0, 0), (ln / 2, ln * wd / 2, ln * 0.05), 10)
    o.rotation_euler = (0, -tilt, a); d = ln * 0.45
    o.location = (loc[0] + math.cos(a) * math.cos(tilt) * d, loc[1] + math.sin(a) * math.cos(tilt) * d, loc[2] + math.sin(tilt) * d); return T(o, v)

def leaves(loc, n, ln, seed, tilt=(0.5, 1.1), v=(0.64, 0.9), wd=0.34):
    r = random.Random(seed); a0 = r.random() * 6.28
    for i in range(n): leaf(loc, ln * (0.8 + r.random() * 0.4), a0 + i * 6.28 / n + r.random() * 0.4, tilt[0] + r.random() * (tilt[1] - tilt[0]), v[0] + r.random() * (v[1] - v[0]), wd)

def flower(x, y, z0, h, kind, col, seed):
    r = random.Random(seed); dx, dy = (r.random() - 0.5) * 0.04, (r.random() - 0.5) * 0.04 - 0.01
    top = (x + dx, y + dy, z0 + h); T(rod((x, y, z0), top, 0.007, verts=6), 0.62)
    m = M(col, 0.55)
    if kind == 0:      # 데이지: 꽃잎 여섯 + 노란 속
        k = 6; pr = 0.026 + r.random() * 0.006; g = Grp()
        for i in range(k):
            a = i * 6.28 / k; P(ball(pr * 0.72, (math.cos(a) * pr, math.sin(a) * pr, 0), (1, 1, 0.45), 10), m, True)
        P(ball(pr * 0.6, (0, 0, 0.006), (1, 1, 0.7), 10), M('#f0c13a', 0.5), True)
        place(g.objs(), top, 0, 0.35 + r.random() * 0.2, (r.random() - 0.5) * 0.3)
    elif kind == 1:    # 튤립: 봉오리
        P(ball(0.034, (top[0], top[1], top[2] + 0.02), (0.9, 0.9, 1.3), 12), m, True)
        P(ball(0.024, (top[0], top[1], top[2] + 0.045), (0.9, 0.9, 1.0), 10), M(col, 0.5), True)
    else:              # 꽃대: 작은 알이 줄줄이
        for i in range(5): P(ball(0.022 - i * 0.003, (top[0] + (r.random() - 0.5) * 0.008, top[1], top[2] - 0.03 + i * 0.026), (1, 1, 1.1), 8), m, True)

def staves(prof, h, n, mat, thick=0.018, gap=0.035, z0=0.0):
    out = []
    for i in range(n):
        a0 = 2 * PI * i / n + gap / 2; a1 = 2 * PI * (i + 1) / n - gap / 2
        def fn(u, v, a0=a0, a1=a1):
            a = a0 + (a1 - a0) * u; z = h * v; R = prof(z); return (R * math.cos(a), R * math.sin(a), z0 + z)
        o = grid(fn, 3, 8, [mat], solid=thick); o.modifiers['sol'].offset = -1; out.append(o)
    return out

def hoop(prof, z, w, mat, t=0.008):
    r0, r1 = prof(z - w / 2) + 0.002, prof(z + w / 2) + 0.002
    return P(B.lathe([(r0 - 0.012, z - w / 2), (r0 + t, z - w / 2), (r1 + t, z + w / 2), (r1 - 0.012, z + w / 2)], 40), mat, True)

def barrel(r, h, seed=0, lid=True):
    """원점에 선 통 (배가 부른 널 + 쇠 테)"""
    prof = lambda z: r * (0.83 + 0.17 * math.sin(PI * (0.1 + 0.8 * z / h)))
    wd = nat(WOOD_M, 0.8, 0.12, 0.08, 12); staves(prof, h, 12, wd)
    P(B.cyl(prof(0) - 0.012, h - 0.1, (0, 0, h / 2 - 0.02), verts=24), M('#2e2018', 0.9), True)
    if lid:
        P(B.cyl(prof(h) - 0.02, 0.02, (0, 0, h - 0.035), verts=24), nat(WOOD_L, 0.8, 0.0, 0.1, 12), True)
        for x in (-0.33, 0.33): P(B.box((0.006, prof(h) * 1.7, 0.004), (x * r, 0, h - 0.024)), M('#4a3220', 0.9))
    for z in (h * 0.13, h * 0.87): hoop(prof, z, 0.035, iron())
    hoop(prof, h * 0.5, 0.03, iron())

def crate(s, h=None, seed=0, brace=True):
    """원점에 놓인 나무 상자: 널빤지 벽 + 모서리 틀 + 빗장"""
    h = h or s; wl = nat(WOOD_L, 0.85, 0.11, 0.08, 14); wm = nat(WOOD_M, 0.85, 0.10, 0.08, 14); t = 0.048
    P(B.box((s - 0.04, s - 0.04, h - 0.03), (0, 0, h / 2)), M('#3a281a', 0.9))
    n = 4; pw = h / n
    for k in range(n):
        z = pw * (k + 0.5)
        for sg in (-1, 1):
            P(B.box((s - 0.02, 0.022, pw - 0.008), (0, sg * (s / 2 - 0.013), z), bev=0.005, seg=2), wl)
            P(B.box((0.022, s - 0.02, pw - 0.008), (sg * (s / 2 - 0.013), 0, z), bev=0.005, seg=2), wl)
    pw = (s - 0.02) / n
    for k in range(n): P(B.box((s - 0.02, pw - 0.008, 0.022), (0, -s / 2 + 0.01 + pw * (k + 0.5), h - 0.013), bev=0.005, seg=2), wl)
    e = s / 2 - t / 2 + 0.009
    for sx in (-1, 1):
        for sy in (-1, 1): P(B.box((t, t, h + 0.012), (sx * e, sy * e, h / 2), bev=0.008, seg=2), wm)
        for z in (t / 2 - 0.004, h - t / 2 + 0.006):
            P(B.box((s - 2 * t + 0.02, 0.02, t), (0, sx * (s / 2 + 0.0), z), bev=0.006, seg=2), wm)
            P(B.box((0.02, s - 2 * t + 0.02, t), (sx * (s / 2 + 0.0), 0, z), bev=0.006, seg=2), wm)
        P(B.box((t, s - 2 * t + 0.02, 0.02), (sx * e, 0, h + 0.002), bev=0.006, seg=2), wm)
    if brace:
        P(beam((-s / 2 + t, -s / 2 - 0.002, t * 0.8), (s / 2 - t, -s / 2 - 0.002, h - t * 0.8), 0.045, 0.018, 0.005), wm)
        P(beam((s / 2 + 0.002, -s / 2 + t, t * 0.8), (s / 2 + 0.002, s / 2 - t, h - t * 0.8), 0.018, 0.045, 0.005), wm)
    for sx in (-1, 1):
        for z in (t / 2, h - t / 2 + 0.004): P(ball(0.009, (sx * e, -s / 2 - 0.004, z), seg=8), iron(), True)

def sack(r, seed=0, open_=None, col='#c8ad80'):
    """원점에 선 자루. open_ = 안에 담긴 것의 빛깔(열린 자루)"""
    m = nat(col, 0.9, 0.08, 0.10, 30); h = r * 1.95
    blob(r, (0, 0, r * 1.05), seed, (1, 0.95, 1.12), 2, 0.07); P(bpy.context.object, m, True)
    if open_:
        P(B.torus(r * 0.62, r * 0.13, (0, 0, h * 0.99)), m, True)
        rr = random.Random(seed)
        for i in range(9):
            a = i * 6.28 / 7; q = r * (0.36 if i < 7 else 0.0)
            P(ball(r * 0.2, (math.cos(a) * q + (rr.random() - 0.5) * 0.01, math.sin(a) * q, h * (0.99 if i < 7 else 1.06)), seg=10), M(open_, 0.4), True)
    else:
        P(B.cyl(r * 0.55, r * 0.34, (0, 0, h - r * 0.22), verts=14, r2=r * 0.2), m, True)
        P(B.torus(r * 0.21, r * 0.075, (0, 0, h - r * 0.02)), M('#6f4a26', 0.8), True)
        for i in range(6):
            a = i * PI / 3 + seed; P(ball(r * 0.17, (math.cos(a) * r * 0.2, math.sin(a) * r * 0.2, h + r * 0.16), (1, 1, 0.8), 8), m, True)
        P(ball(r * 0.16, (0, 0, h + r * 0.14), seg=8), nat(col, 0.9, 0.0, 0.0, 30), True)

def foot(r, h, mat, verts=8, z=0.0, bev=0.015):
    o = B.cyl(r, h, (0, 0, z + h / 2), verts=verts, bev=bev, seg=2); o.rotation_euler.z = PI / verts; return P(o, mat)

def pebbles(pts, seed, r=0.045, mat=None):
    rr = random.Random(seed); mat = mat or nat(STONE, 0.85, 0.12, 0.08, 16)
    for (x, y) in pts:
        q = r * (0.7 + rr.random() * 0.6); o = blob(q, (x, y, q * 0.3), rr.randint(0, 999), (1.2, 0.95, 0.6), 1, 0.15); o.rotation_euler.z = rr.random() * 3; P(o, mat, True)

# ───────── 1. 건초 더미 ─────────
def sp_tp_hay():
    begin()
    hay = streak('#e2bb55', '#b98a2b', (2.5, 50, 50), 0.92, 0.7); hay_l = M('#f0d47e', 0.9); hay_d = M('#b4852a', 0.92); hay_m = M('#d9b04a', 0.9); tw = M('#6b421d', 0.8)
    def bale(L, Wd, H, seed):
        r = random.Random(seed); n = 5; fl = L / n; sm = (hay_l, hay_m, hay_d, hay_l, hay_m)
        for i in range(n):
            o = B.box((fl * 1.06, Wd * (0.97 + r.random() * 0.04), H * (0.97 + r.random() * 0.04)), (-L / 2 + fl * (i + 0.5), 0, H / 2), bev=0.05, seg=3); P(o, hay, True)
        for i in range(70):      # 윗면에 누운 짚
            x = (r.random() - 0.5) * L * 0.8; y = (r.random() - 0.5) * Wd * 0.84; ln = 0.05 + r.random() * 0.09; a = (r.random() - 0.5) * 0.5
            P(rod((x - math.cos(a) * ln, y - math.sin(a) * ln, H - 0.003), (x + math.cos(a) * ln, y + math.sin(a) * ln, H + 0.001 + r.random() * 0.01), 0.0055, verts=5), sm[i % 5], True)
        for i in range(50):      # 앞면에 누운 짚
            x = (r.random() - 0.5) * L * 0.8; z = H * (0.14 + r.random() * 0.72); ln = 0.05 + r.random() * 0.09; a = (r.random() - 0.5) * 0.5
            P(rod((x - math.cos(a) * ln, -Wd / 2 + 0.003, z - math.sin(a) * ln), (x + math.cos(a) * ln, -Wd / 2 - 0.004, z + math.sin(a) * ln), 0.0055, verts=5), sm[i % 5], True)
        for sg in (-1, 1):       # 양 끝에 삐져나온 짚 끝 (짧게, 촘촘히)
            for i in range(40):
                y = (r.random() - 0.5) * Wd * 0.86; z = H * (0.1 + r.random() * 0.82); ln = 0.012 + r.random() * 0.03
                P(rod((sg * (L / 2 - 0.02), y, z), (sg * (L / 2 + ln), y + (r.random() - 0.5) * 0.03, z + (r.random() - 0.4) * 0.03), 0.006, verts=5), sm[i % 5], True)
        for i in range(14):      # 윗모서리에 솟은 짚
            x = (r.random() - 0.5) * L * 0.9; y = (r.random() - 0.5) * Wd * 0.9; a = r.random() * 6.28
            P(rod((x, y, H - 0.01), (x + math.cos(a) * 0.025, y + math.sin(a) * 0.025, H + 0.02 + r.random() * 0.03), 0.005, verts=5), hay_l, True)
        for y in (-Wd * 0.23, Wd * 0.23):
            P(tube([(x, y, z + H / 2) for (x, z) in B.rrect_pts(L + 0.024, H + 0.016, 0.055, 5)], 0.009, cyclic=True), tw, True)
    g = Grp(); bale(0.8, 0.46, 0.36, 3); place(g.objs(), (0.0, 0.04, 0), 0.06)
    g = Grp(); bale(0.64, 0.44, 0.34, 8); place(g.objs(), (-0.07, 0.05, 0.355), -0.3)
    # 쇠스랑: 위 더미에 꽂혀 있다
    g = Grp(); ir = iron()
    P(rod((0, 0, 0.02), (0, 0, 0.74), 0.017, verts=10), nat(WOOD_L, 0.7, 0.0, 0.05), True); P(ball(0.024, (0, 0, 0.75), seg=10), nat(WOOD_L, 0.7, 0.0, 0.05), True)
    P(rod((0, 0, -0.03), (0, 0, 0.09), 0.022, 0.019, verts=10), ir, True); P(rod((-0.075, 0, -0.03), (0.075, 0, -0.03), 0.011, verts=8), ir, True)
    for x in (-0.07, 0, 0.07): P(tube([(x, 0, -0.03), (x, 0.012, -0.11), (x, 0.03, -0.21)], 0.009, k=4), ir, True)
    place(g.objs(), (0.13, -0.06, 0.86), 0.25, 0.3, 0.5)
    # 흩어진 건초
    r = random.Random(5)
    P(blob(0.16, (0.5, -0.28, 0.04), 4, (1.25, 0.9, 0.5), 2, 0.12), hay, True); P(blob(0.1, (0.54, -0.25, 0.1), 6, (1.2, 0.9, 0.6), 2, 0.12), hay, True)
    for i in range(60):
        a = r.random() * 6.28; q = r.random() * 0.2; x, y = 0.5 + math.cos(a) * q * 1.2, -0.28 + math.sin(a) * q * 0.85; b = r.random() * 3.14; ln = 0.03 + r.random() * 0.04; zz = 0.012 + 0.13 * max(0, 1 - q / 0.15)
        P(rod((x - math.cos(b) * ln, y - math.sin(b) * ln, zz * (0.6 + r.random() * 0.4)), (x + math.cos(b) * ln, y + math.sin(b) * ln, zz * (0.6 + r.random() * 0.5)), 0.0055, verts=5), (hay_l, hay_m, hay_d)[i % 3], True)
    tufts([(-0.5, -0.2), (-0.48, 0.3), (0.42, 0.34)], 2, 0.09)
    W.finish('sp_tp_hay', OUT)

# ───────── 2. 손수레 ─────────
def wheel(r, y):
    wm = nat(WOOD_M, 0.8, 0.08, 0.06, 12); wl = nat(WOOD_L, 0.8, 0.08, 0.06, 12); g = Grp()
    o = B.torus(r - 0.032, 0.03, (0, 0, 0), (PI / 2, 0, 0)); o.scale = (1, 1, 0.85); P(o, wm, True)
    o = B.torus(r - 0.006, 0.013, (0, 0, 0), (PI / 2, 0, 0)); o.scale = (1, 1, 2.0); P(o, iron(), True)
    for i in range(8):
        a = i * PI / 4 + 0.2; P(rod((math.cos(a) * 0.04, 0, math.sin(a) * 0.04), (math.cos(a) * (r - 0.04), 0, math.sin(a) * (r - 0.04)), 0.016, 0.013, verts=8), wl, True)
    P(B.cyl(0.058, 0.085, rot=(PI / 2, 0, 0), verts=16, bev=0.012, seg=2), wm, True); P(B.cyl(0.026, 0.11, rot=(PI / 2, 0, 0), verts=12, bev=0.006, seg=2), iron(), True)
    place(g.objs(), (0, y, r))

def sp_tp_cart():
    begin()
    wl = nat(WOOD_L, 0.85, 0.11, 0.08, 14); wm = nat(WOOD_M, 0.85, 0.10, 0.08, 14); wd = nat(WOOD_D, 0.85, 0.08, 0.08, 14)
    g = Grp(); R = 0.25; zb = 0.3
    wheel(R, -0.335); wheel(R, 0.335)
    P(B.cyl(0.022, 0.62, (0, 0, R), rot=(PI / 2, 0, 0), verts=10), iron(), True)
    for y in (-0.2, 0.2): P(B.box((0.12, 0.05, 0.07), (0, y, R + 0.025), bev=0.01, seg=2), wd)
    x0, x1 = -0.46, 0.36; L = x1 - x0; xc = (x0 + x1) / 2
    for k in range(5): P(B.box((L, 0.094, 0.03), (xc, -0.2 + 0.1 * k, zb + 0.015), bev=0.006, seg=2), wl)
    for y in (-0.22, 0.22): P(B.box((L + 0.5, 0.045, 0.045), (xc + 0.25, y, zb - 0.02), bev=0.012, seg=2), wm)      # 긴 채 (손잡이까지)
    for y in (-0.22, 0.22): P(B.cyl(0.027, 0.13, (x1 + 0.47, y, zb - 0.02), rot=(0, PI / 2, 0), verts=10, bev=0.006), wd, True)
    for sy in (-1, 1):
        for z in (zb + 0.075, zb + 0.16): P(B.box((L - 0.02, 0.022, 0.065), (xc, sy * 0.255, z), bev=0.006, seg=2), wl)
        for x in (x0 + 0.02, xc, x1 - 0.02): P(B.box((0.045, 0.04, 0.21), (x, sy * 0.262, zb + 0.105), bev=0.008, seg=2), wm)
    for z in (zb + 0.075, zb + 0.16): P(B.box((0.022, 0.5, 0.065), (x0 - 0.002, 0, z), bev=0.006, seg=2), wl)
    P(B.box((0.022, 0.5, 0.065), (x1 + 0.002, 0, zb + 0.075), bev=0.006, seg=2), wl)
    for y in (-0.2, 0.2): P(B.box((0.045, 0.045, zb - 0.03), (x1 + 0.1, y, (zb - 0.03) / 2), bev=0.01, seg=2), wm)      # 받침 다리
    P(B.box((0.035, 0.4, 0.035), (x1 + 0.1, 0, 0.1), bev=0.008, seg=2), wm)
    gs = Grp(); sack(0.135, 1); place(gs.objs(), (-0.3, 0.06, zb + 0.03), 0.4)
    gs = Grp(); sack(0.125, 2, open_='#cf4034'); place(gs.objs(), (-0.03, -0.07, zb + 0.03), 1.0)
    gs = Grp(); sack(0.13, 3, col='#bfa06f'); place(gs.objs(), (0.2, 0.07, zb + 0.03), 2.0)
    gs = Grp(); sack(0.1, 4, col='#d2ba90'); place(gs.objs(), (-0.2, -0.13, zb + 0.14), 0.3, 1.35, 0.0)
    place(g.objs(), (-0.12, 0.02, 0), 0.1)
    P(ball(0.035, (0.42, -0.36, 0.035), seg=12), M('#cf4034', 0.4), True); P(ball(0.033, (0.5, -0.3, 0.033), seg=12), M('#c9352e', 0.4), True)
    tufts([(-0.6, 0.3), (0.62, 0.3), (-0.62, -0.3), (0.25, 0.42)], 3, 0.09)
    W.finish('sp_tp_cart', OUT)

# ───────── 3. 꽃밭 ─────────
def sp_tp_bed():
    begin()
    wl = nat(WOOD_L, 0.85, 0.11, 0.08, 14); wm = nat(WOOD_M, 0.85, 0.10, 0.08, 14); Lx, Ly, H = 0.94, 0.56, 0.2
    for k in range(2):
        z = 0.05 + 0.1 * k
        for sy in (-1, 1): P(B.box((Lx - 0.04, 0.04, 0.092), (0, sy * (Ly / 2 - 0.02), z), bev=0.01, seg=2), wl)
        for sx in (-1, 1): P(B.box((0.04, Ly - 0.04, 0.092), (sx * (Lx / 2 - 0.02), 0, z), bev=0.01, seg=2), wl)
    for sx in (-1, 0, 1):
        for sy in (-1, 1):
            if sx == 0: P(B.box((0.06, 0.03, H + 0.01), (0, sy * (Ly / 2 + 0.005), H / 2), bev=0.008, seg=2), wm)
            else:
                P(B.box((0.075, 0.075, H + 0.05), (sx * (Lx / 2 - 0.02), sy * (Ly / 2 - 0.02), (H + 0.05) / 2), bev=0.012, seg=2), wm)
                P(B.cyl(0.05, 0.035, (sx * (Lx / 2 - 0.02), sy * (Ly / 2 - 0.02), H + 0.065), verts=4, r2=0.012, rot=(0, 0, PI / 4)), wm)
    P(B.box((Lx - 0.08, Ly - 0.08, 0.14), (0, 0, 0.085)), M('#4f3524', 0.95))
    r = random.Random(7)
    for i in range(16): P(blob(0.03 + r.random() * 0.025, ((r.random() - 0.5) * (Lx - 0.16), (r.random() - 0.5) * (Ly - 0.16), 0.15), i, (1, 1, 0.5), 1, 0.2, 0), M('#5d3f2a', 0.95), True)
    cols = ['#d9453d', '#f0c23f', '#f3eee0', '#e98aa8', '#9a6fc4', '#ef8f3a']; n = 0
    for ix in range(6):
        for iy in range(3):
            x = -0.36 + ix * 0.145 + (r.random() - 0.5) * 0.04 + (0.03 if iy % 2 else -0.03); y = -0.17 + iy * 0.17 + (r.random() - 0.5) * 0.04
            kind = (ix + iy * 2) % 3; col = cols[(ix * 2 + iy * 3) % len(cols)]
            if kind == 2: col = ['#9a6fc4', '#6f86cf', '#e98aa8'][(ix + iy) % 3]
            if kind == 1 and col == '#f3eee0': col = '#d9453d'
            leaves((x, y, 0.15), 5, 0.11 + r.random() * 0.03, n, (0.4, 1.0)); T(blob(0.045, (x, y, 0.18), n, (1, 1, 0.8), 1, 0.2), 0.7)
            h = (0.17, 0.2, 0.2)[kind] + r.random() * 0.06 + iy * 0.02
            flower(x, y, 0.16, h, kind, col, n); n += 1
            if kind != 1 and r.random() < 0.7: flower(x + 0.05, y + 0.03, 0.16, h * 0.8, kind, col, n + 50)
    tufts([(-0.55, -0.26), (0.56, 0.3), (0.5, -0.34), (-0.56, 0.2), (0.0, -0.36)], 4, 0.08)
    W.finish('sp_tp_bed', OUT)

# ───────── 4. 생선 말리는 덕장 ─────────
def fish(ln, col, belly, seed):
    """꼬리를 위로 매단 생선 (원점 = 꼬리 묶은 자리, 아래로 늘어진다)"""
    r = random.Random(seed); m = M(col, 0.38, 0.25); mb = M(belly, 0.45)
    P(ball(1.0, (0, 0, -ln * 0.58), (ln * 0.17, ln * 0.075, ln * 0.4), 14), m, True)
    P(ball(1.0, (ln * 0.05, -0.003, -ln * 0.6), (ln * 0.13, ln * 0.072, ln * 0.35), 12), mb, True)
    o = B.extrude([(0, 0.02 * ln), (-0.2 * ln, 0.26 * ln), (-0.05 * ln, 0.2 * ln), (0, 0.22 * ln), (0.05 * ln, 0.2 * ln), (0.2 * ln, 0.26 * ln)], 0.012, 0.004, 2, rot=(PI / 2, 0, 0)); o.location = (0, 0, -ln * 0.28); P(o, m)
    o = B.extrude([(0, 0), (-0.11 * ln, -0.04 * ln), (-0.05 * ln, -0.2 * ln), (0.02 * ln, -0.22 * ln)], 0.01, 0.003, 2, rot=(PI / 2, 0, 0)); o.location = (-ln * 0.13, 0, -ln * 0.45); P(o, m)
    P(ball(0.016 * ln / 0.26, (-0.02 * ln, -ln * 0.066, -ln * 0.86), seg=8), M('#f1ecdc', 0.3), True); P(ball(0.009 * ln / 0.26, (-0.02 * ln, -ln * 0.078, -ln * 0.865), seg=8), M('#22262c', 0.3), True)
    P(B.torus(ln * 0.11, 0.004, (0.0, -ln * 0.02, -ln * 0.76), (PI / 2 * 0, 0, 0)), M('#5f7686' if col[1] != 'c' else '#a8743c', 0.5), True)
    P(rod((0, 0, -ln * 0.12), (0, 0, 0.05), 0.005, verts=6), M('#8a6a42', 0.8), True)

def sp_tp_rack():
    begin()
    wm = nat('#8a6a48', 0.85, 0.10, 0.10, 14); wl = nat('#a98a62', 0.85, 0.10, 0.10, 14); rp = M('#c2a878', 0.85)
    zt = 0.98
    for x in (-0.42, 0.42):
        P(rod((x, -0.26, 0), (x + 0.0, 0.07, 1.12), 0.03, 0.022, verts=10), wm, True); P(rod((x + 0.02, 0.26, 0), (x + 0.02, -0.07, 1.12), 0.03, 0.022, verts=10), wm, True)
        for k in range(4): P(B.torus(0.05, 0.011, (x + 0.01, 0, zt - 0.045 + k * 0.02), (0.15 * (k % 2), PI / 2 * 0, 0)), rp, True)
        P(rod((x + 0.01, -0.21, 0.2), (x + 0.01, 0.21, 0.2), 0.018, verts=8), wl, True)
    P(rod((-0.56, 0, zt + 0.045), (0.56, 0, zt + 0.045), 0.027, 0.023, verts=10), wl, True)
    zl = 0.58; yl = -0.135
    P(rod((-0.52, yl, zl), (0.52, yl, zl + 0.01), 0.022, verts=10), wl, True)
    for x in (-0.42, 0.42):
        for k in range(3): P(B.torus(0.04, 0.01, (x, yl + 0.02, zl - 0.015 + k * 0.018), (PI / 2 * 0, 0, 0)), rp, True)
    r = random.Random(3); cols = [('#7f9db0', '#d8dccf'), ('#8aa5a0', '#dcdccb'), ('#6f8ea8', '#d5d9d0')]
    for i in range(5):
        g = Grp(); c = cols[i % 3]; fish(0.27 + r.random() * 0.04, c[0], c[1], i)
        place(g.objs(), (-0.3 + i * 0.15 + (r.random() - 0.5) * 0.02, 0.0, zt + 0.0), (r.random() - 0.5) * 0.5, (r.random() - 0.5) * 0.12, (r.random() - 0.5) * 0.12)
    for i in range(4):
        g = Grp(); fish(0.2 + r.random() * 0.03, '#c98f52', '#e3c08c', i + 10)
        place(g.objs(), (-0.24 + i * 0.16 + (r.random() - 0.5) * 0.02, yl, zl - 0.04), (r.random() - 0.5) * 0.5, (r.random() - 0.5) * 0.12, (r.random() - 0.5) * 0.12)
    # 바구니와 생선
    bk = nat('#b48a4e', 0.85, 0.0, 0.12, 40); g = Grp()
    P(B.lathe([(0.0, 0.0), (0.1, 0.0), (0.135, 0.13), (0.125, 0.13), (0.095, 0.02), (0, 0.02)], 28), bk, True)
    for z in (0.03, 0.065, 0.1): P(B.torus(0.103 + z * 0.27, 0.011, (0, 0, z)), M('#9c7238', 0.85), True)
    P(B.torus(0.133, 0.014, (0, 0, 0.132)), M('#8a6230', 0.85), True)
    for i in range(4):
        a = i * 1.5 + 0.3; o = ball(1.0, (math.cos(a) * 0.04, math.sin(a) * 0.04, 0.11 + i * 0.008), (0.085, 0.032, 0.02), 12); o.rotation_euler = (0, 0.15, a + 1.2); P(o, M('#7f9db0', 0.38, 0.25), True)
    place(g.objs(), (0.66, -0.3, 0))
    pebbles([(-0.62, -0.3), (-0.7, 0.2), (0.3, -0.42)], 5, 0.04); tufts([(-0.55, 0.36), (0.6, 0.34), (-0.2, -0.4)], 5, 0.09)
    W.finish('sp_tp_rack', OUT)

# ───────── 5. 상자와 통 ─────────
def sp_tp_crate():
    begin()
    g = Grp(); crate(0.44, 0.42, 1); place(g.objs(), (-0.22, 0.08, 0), 0.12)
    g = Grp(); crate(0.31, 0.29, 2); place(g.objs(), (-0.25, 0.07, 0.425), -0.35)
    g = Grp(); barrel(0.2, 0.5, 1); place(g.objs(), (0.3, 0.06, 0), 0.4)
    g = Grp(); crate(0.27, 0.22, 3, brace=False); place(g.objs(), (0.1, -0.3, 0), 0.5)
    # 작은 상자 위의 자루와 밧줄 사리
    g = Grp(); sack(0.085, 5); place(g.objs(), (0.1, -0.3, 0.22), 0.3)
    rp = M('#c2a878', 0.85)
    for k in range(3): P(B.torus(0.075 - k * 0.006, 0.016, (0.31, 0.06, 0.49 + k * 0.026)), rp, True)
    tufts([(-0.55, -0.2), (0.58, -0.12), (0.52, 0.34), (-0.5, 0.36), (-0.15, -0.36)], 6, 0.09)
    W.finish('sp_tp_crate', OUT)

# ───────── 6. 뭍에 올린 나룻배 ─────────
def sp_tp_boat():
    begin()
    L, Wm, D = 1.02, 0.24, 0.22
    def hw(t): return max(0.004, Wm * (0.7 + 0.3 * math.sin(PI / 2 * min(t / 0.42, 1))) if t < 0.42 else Wm * max(0.0, math.cos(PI / 2 * min(1.0, (t - 0.42) / 0.58))) ** 0.62)
    def zg(t): return D + 0.05 * (2 * t - 1) ** 2 + 0.06 * t ** 3
    def zk(t): return 0.0 if t < 0.55 else (zg(t) - 0.03) * ((t - 0.55) / 0.45) ** 2.4
    def shell(ins):
        def fn(u, v):
            t = ins * 1.2 + u * (1 - ins * 3.5); th = PI * v; c, s = math.cos(th), math.sin(th); w = max(0.003, hw(t) - ins); k = zk(t) + ins
            return (-L / 2 + L * t, w * (1 if c >= 0 else -1) * abs(c) ** 0.55, zg(t) - (zg(t) - k) * max(0.0, s) ** 0.8)
        return fn
    blue = M('#4c7ca3', 0.5); iv = M(IVORY, 0.55); red = M('#b5493c', 0.55); wl = nat(WOOD_L, 0.8, 0.08, 0.1, 14); wm = nat(WOOD_M, 0.8, 0.08, 0.1, 14); wd = nat(WOOD_D, 0.8, 0.08, 0.1, 14)
    g = Grp()
    grid(shell(0.0), 40, 28, [blue, iv, red], lambda u, v: (1 if min(v, 1 - v) < 0.1 else (2 if min(v, 1 - v) < 0.15 else 0)), cap0=True)
    grid(shell(0.022), 40, 28, [nat(WOOD_L, 0.85, 0.0, 0.12, 14)], cap0=True)
    for sg in (-1, 1):      # 뱃전
        P(tube([(-L / 2 + L * t, sg * (hw(t) - 0.008), zg(t) + 0.004) for t in [i / 30 for i in range(31)]], 0.017, smooth=False), wm, True)
    P(tube([(-L / 2, y, zg(0) + 0.004) for y in (-hw(0) + 0.008, hw(0) - 0.008)], 0.017, smooth=False), wm, True)
    P(tube([(-L / 2 + L * t, 0, zk(t) - 0.012) for t in [i / 30 for i in range(31)]], 0.014, smooth=False), wd, True)      # 용골
    for t, w_ in ((0.06, 0.1), (0.3, 0.075), (0.58, 0.075)):      # 가로 걸상
        P(B.box((w_, 2 * hw(t) - 0.03, 0.022), (-L / 2 + L * t + (0.03 if t < 0.1 else 0), 0, zg(t) - 0.065), bev=0.006, seg=2), wl)
    for k in (-1, 0, 1): P(B.box((L * 0.52, 0.07, 0.014), (-L * 0.1, k * 0.078, 0.045), bev=0.004, seg=2), wm)      # 바닥 널
    for t in (0.18, 0.44, 0.7):      # 갈비대
        def rib(v, t=t):
            c = math.cos(PI * v); return (-L / 2 + L * t, (hw(t) - 0.028) * (1 if c >= 0 else -1) * abs(c) ** 0.55, zg(t) - (zg(t) - zk(t) - 0.03) * max(0.0, math.sin(PI * v)) ** 0.8)
        P(tube([rib(0.04 + 0.92 * i / 16) for i in range(17)], 0.012, smooth=False), wm, True)
    # 노 하나는 배 안에
    def oar(ln):
        P(rod((0, 0, 0), (ln * 0.72, 0, 0), 0.014, verts=8), wl, True); P(rod((-0.05, 0, 0), (0.0, 0, 0), 0.018, verts=8), wd, True)
        o = B.extrude([(0, -0.012), (0.04, -0.04), (ln * 0.3, -0.045), (ln * 0.31, 0.045), (0.04, 0.04), (0, 0.012)], 0.016, 0.006, 2); o.location = (ln * 0.7, 0, 0); P(o, wl)
        o = B.box((0.03, 0.094, 0.018), (ln * 0.97, 0, 0), bev=0.004, seg=2); P(o, red)
    go = Grp(); oar(0.74); place(go.objs(), (-0.42, 0.09, zg(0.3) - 0.042), 0.03, 0.0, -0.02)
    hull = g.objs(); place(hull, (0, 0, 0), 0.0, -0.13, 0.0); rest(hull, 0.0); place(hull, (-0.06, 0.06, 0), 0.14)
    # 굄목
    P(B.box((0.1, 0.09, 0.07), (-0.34, -0.1, 0.035), rot=(0, 0, 0.3), bev=0.014, seg=2), wd); P(B.box((0.1, 0.09, 0.06), (0.14, -0.07, 0.03), rot=(0, 0, -0.2), bev=0.014, seg=2), wd)
    # 노 하나는 뱃전에 걸쳐 땅에
    go = Grp(); oar(0.7); place(go.objs(), (-0.28, 0.1, 0.33), -1.0, 0.0, 0.5)
    if minz(go.objs()) < 0.004: rest(go.objs(), 0.004)
    # 말뚝과 밧줄
    P(rod((0.72, -0.2, 0), (0.72, -0.2, 0.3), 0.04, 0.034, verts=10, bev=0.008), wd, True)
    rp = M('#c9b083', 0.85)
    for k in range(3): P(B.torus(0.048, 0.012, (0.72, -0.2, 0.17 + k * 0.022)), rp, True)
    P(tube([(0.69, -0.17, 0.19), (0.62, -0.1, 0.06), (0.52, -0.02, 0.03), (0.44, 0.06, 0.12), (0.4, 0.09, 0.26)], 0.011), rp, True)
    pebbles([(-0.66, -0.3), (0.3, -0.4), (0.78, 0.2)], 3, 0.04); tufts([(-0.6, 0.36), (0.7, 0.36), (-0.3, -0.42), (0.5, -0.38)], 7, 0.09)
    W.finish('sp_tp_boat', OUT)

# ───────── 7. 장작더미와 도끼 ─────────
def sp_tp_logs():
    begin()
    bark = nat('#6b4a31', 0.9, 0.12, 0.12, 20); end = nat('#dbb77e', 0.8, 0.08, 0.06, 20); ring = M('#b98c52', 0.85); wm = nat(WOOD_M, 0.85, 0.1, 0.08, 14)
    r = random.Random(4)
    def log(x, z, rad, ln, y=0.0, split=False):
        y += (r.random() - 0.5) * 0.04
        o = B.cyl(rad, ln, (x, y, z), rot=(PI / 2, 0, r.random() * 0.06 - 0.03), verts=14, bev=0.008, seg=2); P(o, bark, True)
        for sg in (-1, 1):
            P(B.cyl(rad * 0.86, 0.012, (x, y + sg * ln / 2, z), rot=(PI / 2, 0, 0), verts=14), end, True)
            P(B.torus(rad * 0.5, 0.005, (x, y + sg * (ln / 2 + 0.005), z), (PI / 2, 0, 0)), ring, True); P(B.torus(rad * 0.22, 0.005, (x, y + sg * (ln / 2 + 0.005), z), (PI / 2, 0, 0)), ring, True)
    R = 0.088; x0 = -0.5; ln = 0.46; rows = [4, 3, 2]
    for j, n in enumerate(rows):
        for i in range(n): log(x0 + R + (i + j * 0.5) * 2 * R * 1.01, R + j * R * 1.74, R * (0.92 + r.random() * 0.1), ln * (0.92 + r.random() * 0.1))
    for sx in (x0 - 0.02, x0 + 8 * R * 1.01 + 0.02):
        for y in (-0.14, 0.14): P(rod((sx, y, 0), (sx + (0.02 if sx < -0.3 else -0.02), y, 0.34), 0.024, 0.02, verts=8), wm, True)
    # 그루터기
    cx, cy = 0.44, 0.0; g = Grp()
    def sp(u, v):
        a = 2 * PI * u; flare = 1 + 0.5 * (1 - v) ** 3 * (0.6 + 0.4 * math.cos(a * 5 + 0.5)); rad = 0.15 * flare * (1 + 0.04 * math.sin(a * 9)); return (rad * math.cos(a), rad * math.sin(a), 0.27 * v)
    grid(sp, 40, 8, [bark])
    P(B.cyl(0.152, 0.02, (0, 0, 0.265), verts=28, bev=0.006, seg=2), end, True)
    for q in (0.045, 0.085, 0.12): P(B.torus(q, 0.005, (0, 0, 0.276)), ring, True)
    place(g.objs(), (cx, cy, 0))
    # 도끼: 날이 그루터기에 박혀 있다
    g = Grp(); ir = iron()
    P(rod((0, 0, -0.03), (0, 0, 0.42), 0.021, 0.018, verts=8), nat(WOOD_L, 0.7, 0.0, 0.06), True); P(ball(0.027, (0, 0, 0.42), (1, 1, 0.8), 10), nat(WOOD_L, 0.7, 0.0, 0.06), True)
    o = B.extrude([(-0.045, -0.03), (0.03, -0.045), (0.13, -0.085), (0.145, 0.0), (0.13, 0.085), (0.03, 0.045), (-0.045, 0.03)], 0.045, 0.012, 2, rot=(PI / 2, 0, 0)); o.location = (0, 0, 0.02); P(o, ir)
    P(B.box((0.012, 0.048, 0.15), (0.14, 0, 0.02), bev=0.005, seg=2), M('#c9ccd2', 0.25, 0.8))
    place(g.objs(), (cx - 0.05, cy - 0.02, 0.375), -0.55, 0.0, 1.12)
    # 쪼갠 장작 · 나무 부스러기
    for (x, y, a) in ((0.12, -0.36, 1.25), (0.3, -0.4, 1.8)):
        q = 0.062; half = [(math.cos(t) * q, math.sin(t) * q) for t in [-PI * i / 10 for i in range(11)]]
        o = B.extrude(half, 0.22, 0.006, 2, rot=(PI / 2, 0, a)); o.location = (x, y, q + 0.004); P(o, end)
        band = [(math.cos(t) * (q + 0.007), math.sin(t) * (q + 0.007)) for t in [-PI * i / 10 for i in range(11)]] + [(math.cos(t) * (q - 0.004), math.sin(t) * (q - 0.004) - 0.004) for t in [-PI * i / 10 for i in range(10, -1, -1)]]
        o = B.extrude(band, 0.21, 0.003, 1, rot=(PI / 2, 0, a)); o.location = (x, y, q + 0.004); P(o, bark)
    for i in range(9): P(B.box((0.035, 0.018, 0.008), (0.36 + r.random() * 0.36, -0.36 + r.random() * 0.16, 0.006), rot=(0, 0, r.random() * 3), bev=0.002, seg=1), end)
    tufts([(-0.6, -0.26), (-0.58, 0.32), (0.72, 0.26), (0.0, -0.36), (0.7, -0.24)], 8, 0.09)
    W.finish('sp_tp_logs', OUT)

# ───────── 8. 돌탑 ─────────
def sp_tp_cairn():
    begin()
    cols = [nat('#a8a59c', 0.88, 0.05, 0.08, 14), nat('#8d8b86', 0.88, 0.05, 0.08, 14), nat('#b9b09c', 0.88, 0.05, 0.08, 14), nat('#989da2', 0.88, 0.05, 0.08, 14)]
    r = random.Random(11); z = 0.0; x = y = 0.0
    spec = [(0.31, 0.2), (0.26, 0.17), (0.22, 0.16), (0.175, 0.15), (0.135, 0.13), (0.1, 0.12), (0.065, 0.11)]
    for i, (rad, th) in enumerate(spec):
        x += (r.random() - 0.5) * 0.05; y += (r.random() - 0.5) * 0.03
        o = rock(rad, (x, y, z + th * 0.5), 20 + i, (1.0, 0.86, th / rad / 2 * 1.08), 0.14, 0.03 if i < 4 else 0.02, rz=r.random() * 3); P(o, cols[(i * 3 + 1) % 4])
        z += th * 0.86
    for i, (mx_, my_, mz_, q) in enumerate(((-0.2, -0.17, 0.2, 0.045), (-0.14, -0.2, 0.2, 0.035), (-0.24, -0.11, 0.2, 0.03), (0.13, -0.13, 0.36, 0.032), (0.17, -0.09, 0.36, 0.024), (-0.02, 0.16, 0.5, 0.03))): T(blob(q, (mx_, my_, mz_), 40 + i, (1.2, 1.0, 0.5), 1, 0.25), 0.7 + 0.06 * (i % 3))
    for (px, py, q, k) in ((-0.5, -0.1, 0.11, 0), (0.46, -0.2, 0.09, 1), (0.5, 0.16, 0.12, 2), (-0.36, 0.28, 0.08, 3), (0.24, -0.36, 0.065, 2), (-0.3, -0.34, 0.06, 0)):
        P(rock(q, (px, py, q * 0.42), 60 + k + int(px * 10), (1.15, 0.9, 0.7), 0.14, 0.018, rz=r.random() * 3), cols[k])
    P(rock(0.06, (0.5, 0.15, 0.2), 77, (1.1, 0.9, 0.7), 0.14, 0.014), cols[0])
    for i, (px, py) in enumerate(((-0.56, 0.1), (0.36, 0.34), (-0.12, -0.42), (0.6, -0.06))):
        flower(px, py, 0, 0.1 + 0.02 * (i % 2), 0, ('#f3eee0', '#f0c23f')[i % 2], 30 + i)
    tufts([(-0.58, 0.14), (0.34, 0.36), (-0.14, -0.4), (0.62, -0.04), (-0.4, -0.26), (0.1, 0.42)], 9, 0.1)
    W.finish('sp_tp_cairn', OUT)

# ───────── 9. 큰 옹기 ─────────
def sp_tp_pot():
    begin()
    tc = nat('#c26c44', 0.7, 0.0, 0.08, 9); tc2 = nat('#a9573a', 0.7, 0.0, 0.08, 9); tc3 = nat('#d08a58', 0.7, 0.0, 0.08, 9); band = M(IVORY, 0.5); blue = M('#4c7ca3', 0.45); dark = M('#2a1c14', 0.9)
    # 큰 독 (나무 뚜껑)
    g = Grp()
    P(B.lathe([(0, 0), (0.14, 0), (0.17, 0.02), (0.235, 0.16), (0.262, 0.3), (0.25, 0.4)], 48), tc, True)
    P(B.lathe([(0.25, 0.4), (0.243, 0.44), (0.232, 0.47)], 48), band, True)
    P(B.lathe([(0.232, 0.47), (0.2, 0.54), (0.165, 0.585), (0.16, 0.62), (0.185, 0.645), (0.19, 0.66), (0.165, 0.665), (0.14, 0.64), (0, 0.64)], 48), tc, True)
    for k in range(10):
        a = k * 2 * PI / 10; o = B.cyl(0.024, 0.012, (math.cos(a) * 0.249, math.sin(a) * 0.249, 0.437), rot=(PI / 2, 0, a + PI / 2), verts=4); P(o, blue)
    P(B.torus(0.262, 0.012, (0, 0, 0.3)), tc2, True)
    for sg in (-1, 1):
        o = B.torus(0.05, 0.016, (sg * 0.215, 0, 0.55), (PI / 2, 0, 0)); o.scale = (0.8, 1, 1.1); P(o, tc2, True)
    P(B.cyl(0.175, 0.03, (0.02, 0, 0.675), verts=28, bev=0.008, seg=2), nat(WOOD_L, 0.8, 0.0, 0.1, 14), True); P(B.cyl(0.03, 0.05, (0.02, 0, 0.705), verts=12, bev=0.008, seg=2), nat(WOOD_M, 0.8, 0.0, 0.1, 14), True)
    for x in (-0.06, 0.06): P(B.box((0.005, 0.3, 0.004), (0.02 + x, 0, 0.691)), M('#5a3d24', 0.9))
    place(g.objs(), (-0.25, 0.08, 0), 0.5)
    # 화분으로 쓰는 옹기
    g = Grp()
    P(B.lathe([(0, 0), (0.12, 0), (0.14, 0.02), (0.2, 0.18), (0.215, 0.3), (0.2, 0.345), (0.215, 0.365), (0.225, 0.385), (0.2, 0.39), (0.185, 0.36), (0, 0.36)], 44), tc3, True)
    P(B.torus(0.208, 0.012, (0, 0, 0.24)), tc2, True); P(B.torus(0.214, 0.01, (0, 0, 0.275)), band, True)
    P(B.cyl(0.185, 0.02, (0, 0, 0.365), verts=28), M('#4f3524', 0.95), True)
    place(g.objs(), (0.26, 0.02, 0))
    c = (0.26, 0.02, 0.37); leaves(c, 7, 0.3, 3, (0.25, 0.6), wd=0.36); leaves((c[0], c[1], c[2] + 0.03), 6, 0.26, 4, (0.7, 1.15), wd=0.34); leaves((c[0], c[1], c[2] + 0.06), 4, 0.2, 5, (1.1, 1.4), wd=0.34)
    for i, (dx, dy, h) in enumerate(((0.04, -0.05, 0.3), (-0.07, 0.02, 0.36), (0.07, 0.06, 0.4))): flower(c[0] + dx, c[1] + dy, c[2], h, 1, ('#d9453d', '#e98aa8', '#d9453d')[i], 20 + i)
    # 눕혀 둔 작은 단지
    g = Grp()
    P(B.lathe([(0, 0), (0.07, 0), (0.085, 0.015), (0.115, 0.1), (0.118, 0.16), (0.09, 0.215), (0.08, 0.235), (0.095, 0.25), (0.085, 0.255), (0.068, 0.235), (0.075, 0.21), (0.1, 0.16), (0.097, 0.1), (0.07, 0.03), (0, 0.03)], 36), tc2, True)
    P(B.torus(0.119, 0.008, (0, 0, 0.14)), band, True); P(B.cyl(0.07, 0.005, (0, 0, 0.2), verts=20), dark, True)
    place(g.objs(), (0.0, 0, 0.0), 0.0, 0.0, 1.42); rest(g.objs(), 0.0); place(g.objs(), (-0.02, -0.33, 0), -0.5)
    pebbles([(0.52, -0.26), (-0.6, -0.14)], 6, 0.035); tufts([(-0.6, 0.3), (0.58, 0.28), (0.44, -0.34), (-0.5, -0.3)], 10, 0.09)
    W.finish('sp_tp_pot', OUT)

# ───────── 10. 깃발 ─────────
def sp_tp_banner():
    begin()
    st = nat(STONE, 0.85, 0.08, 0.08, 12); wd = nat(WOOD_D, 0.75, 0.0, 0.08, 14); g = sgold(); iv = M('#ddd2b6', 0.7, 0.0, Sheen_Weight=0.3); iv2 = M('#c9bd9d', 0.7)
    foot(0.2, 0.09, nat(STONE_D, 0.85, 0.08, 0.08, 12)); foot(0.145, 0.09, st, z=0.085); foot(0.09, 0.06, st, z=0.17)
    P(rod((0, 0, 0.2), (0, 0, 1.7), 0.03, 0.025, verts=12), wd, True)
    P(B.torus(0.034, 0.012, (0, 0, 0.26)), g, True)
    P(B.lathe([(0, 1.69), (0.04, 1.7), (0.045, 1.715), (0.025, 1.73), (0.045, 1.76), (0.05, 1.79), (0.03, 1.83), (0.0, 1.9)], 24), g, True)
    zb_, hw, yb = 1.56, 0.25, -0.05
    P(rod((-hw - 0.06, yb, zb_), (hw + 0.06, yb, zb_), 0.021, verts=12), wd, True)
    for sg in (-1, 1): P(ball(0.034, (sg * (hw + 0.075), yb, zb_), seg=14), g, True); P(B.torus(0.024, 0.008, (sg * (hw + 0.045), yb, zb_), (0, PI / 2, 0)), g, True)
    P(B.torus(0.036, 0.012, (0, -0.015, zb_), (PI / 2, 0, 0)), g, True)
    # 천: 아이보리 바탕 · 금 테 · 마름모 무늬 · 제비꼬리 끝
    zt, z0, notch, tr = zb_ - 0.0, 0.66, 0.14, 0.036; zc = 1.14
    def zbot(x): return z0 + notch * (1 - abs(x) / hw)
    def wave(x, z):
        d = (zt - z) / (zt - z0); return yb - 0.012 - 0.02 * d + 0.028 * d * math.sin(x * 9.0 + z * 5.0 + 0.6) + 0.012 * d * math.sin(x * 21 - z * 3)
    def fn(u, v):
        x = -hw + 2 * hw * u; z = zbot(x) + (zt - zbot(x)) * v; return (x, wave(x, z), z)
    def fm(u, v):
        x = -hw + 2 * hw * u; z = zbot(x) + (zt - zbot(x)) * v
        if hw - abs(x) < tr or (z - zbot(x)) < tr * 1.25 or (zt - 0.075 < z < zt - 0.04): return 1
        d = abs(x) / 0.125 + abs(z - zc) / 0.185
        if d < 0.34: return 1
        if 0.62 < d < 1.0: return 1
        if abs(z - (z0 + notch + 0.12)) < 0.012 and abs(x) < hw - tr - 0.03: return 1
        return 0
    grid(fn, 110, 190, [iv, g], fm, solid=0.008)
    # 고리와 술
    for x in (-0.19, -0.065, 0.065, 0.19): P(B.box((0.05, 0.012, 0.075), (x, yb - 0.022, zt - 0.005), bev=0.004, seg=2), iv2)
    for sg in (-1, 1):
        x = sg * (hw + 0.045); P(tube([(x, yb, zb_ - 0.02), (x + sg * 0.004, yb - 0.004, zb_ - 0.12)], 0.006, smooth=False), g, True)
        P(ball(0.018, (x + sg * 0.004, yb - 0.004, zb_ - 0.13), seg=10), g, True); P(B.cyl(0.022, 0.09, (x + sg * 0.004, yb - 0.004, zb_ - 0.185), verts=10, r2=0.012), M('#b5493c', 0.7), True)
    pebbles([(0.26, -0.14), (-0.27, 0.06)], 2, 0.04); tufts([(-0.3, -0.12), (0.3, 0.12), (0.2, -0.24), (-0.18, 0.22)], 11, 0.09)
    W.finish('sp_tp_banner', OUT)

# ───────── 11. 우물 ─────────
def bucket(rb=0.075, rt=0.095, h=0.14):
    prof = lambda z: rb + (rt - rb) * z / h
    staves(prof, h, 10, nat(WOOD_L, 0.8, 0.12, 0.08, 14), 0.014, 0.03)
    P(B.cyl(rb - 0.006, 0.02, (0, 0, 0.012), verts=20), nat(WOOD_M, 0.8, 0.0, 0.08, 14), True)
    for z in (h * 0.22, h * 0.8): hoop(prof, z, 0.02, iron(), 0.006)
    P(B.cyl(rt - 0.016, 0.01, (0, 0, h * 0.72), verts=20), M('#3f7fa6', 0.15), True)
    P(tube([(-rt, 0, h * 0.9), (-rt * 0.75, 0, h + 0.07), (0, 0, h + 0.1), (rt * 0.75, 0, h + 0.07), (rt, 0, h * 0.9)], 0.007), iron(), True)

def shingle_roof(w, d, z0, z1, rows, mat, under, ncol=6):
    th = math.atan2(z1 - z0, d / 2); Ls = math.hypot(d / 2, z1 - z0); sl = Ls / rows * 1.45; sw = w / ncol; r = random.Random(2)
    for side in (-1, 1):
        P(beam((0, side * d / 2 * 0.98, z0 - 0.012), (0, 0, z1 - 0.012), w - 0.03, 0.02, 0.004), under)
        for j in range(rows):
            f = (j + 0.5) / rows; yc = side * d / 2 * (1 - f); zc = z0 + (z1 - z0) * f
            n = ncol + (j % 2)
            for i in range(n):
                x = -w / 2 + sw * (i + 0.5) - (sw / 2 if j % 2 else 0); ww = sw - 0.008
                if j % 2 and i in (0, n - 1): ww = sw / 2 - 0.004; x = (-w / 2 + sw / 4) if i == 0 else (w / 2 - sw / 4)
                P(B.box((ww, sl * (0.94 + r.random() * 0.1), 0.022), (x, yc - side * 0.012, zc + 0.012 + j * 0.004), rot=(-side * (th - 0.1), 0, 0), bev=0.006, seg=2), mat)

def sp_tp_well():
    begin()
    st = nat(STONE, 0.88, 0.12, 0.08, 12); sl = nat(STONE_L, 0.88, 0.08, 0.08, 12); wm = nat(WOOD_M, 0.85, 0.08, 0.08, 14); wd = nat(WOOD_D, 0.85, 0.08, 0.08, 14)
    R0, R1 = 0.23, 0.36
    stone_ring(R0, R1 + 0.03, 0.0, 0.1, 9, nat(STONE_D, 0.88, 0.12, 0.08, 12), 0.1, seed=1)
    stone_ring(R0, R1, 0.1, 0.25, 8, st, 0.3, seed=2); stone_ring(R0, R1, 0.25, 0.4, 8, st, 0.3 + PI / 8, seed=3)
    stone_ring(R0 - 0.02, R1 + 0.035, 0.4, 0.47, 10, sl, 0.0, seed=4, bev=0.022)
    P(B.cyl(R0 + 0.01, 0.3, (0, 0, 0.15), verts=32), M('#22303a', 0.9), True); P(B.cyl(R0 + 0.01, 0.01, (0, 0, 0.3), verts=32), M('#2f6f93', 0.1), True)
    zr0, zr1 = 1.22, 1.44; px = 0.31
    for sg in (-1, 1):
        P(B.box((0.07, 0.075, zr0 - 0.44), (sg * px, 0, 0.45 + (zr0 - 0.44) / 2), bev=0.012, seg=2), wm)
        P(B.box((0.1, 0.1, 0.05), (sg * px, 0, 0.49), bev=0.012, seg=2), wd)
        P(beam((sg * px, -0.2, zr0 - 0.0), (sg * px, 0, zr1 - 0.02), 0.05, 0.045, 0.008), wd); P(beam((sg * px, 0.2, zr0 - 0.0), (sg * px, 0, zr1 - 0.02), 0.05, 0.045, 0.008), wd)
        P(B.box((0.05, 0.44, 0.045), (sg * px, 0, zr0 - 0.01), bev=0.008, seg=2), wd)
    # 도르래 굴대 · 손잡이 · 밧줄
    zw = 0.8; rp = M('#c9b083', 0.85)
    P(B.cyl(0.04, 2 * px + 0.16, (0.02, 0, zw), rot=(0, PI / 2, 0), verts=14, bev=0.008, seg=2), wd, True)
    for k in range(7): P(B.torus(0.05, 0.013, (-0.07 + k * 0.024, 0, zw), (0, PI / 2, 0)), rp, True)
    ir = iron(); xe = px + 0.1
    P(rod((xe, 0, zw), (xe + 0.03, 0, zw), 0.014, verts=8), ir, True); P(rod((xe + 0.03, 0, zw + 0.01), (xe + 0.03, -0.02, zw - 0.13), 0.012, verts=8), ir, True); P(rod((xe + 0.02, -0.02, zw - 0.13), (xe + 0.12, -0.02, zw - 0.13), 0.016, verts=8), wm, True)
    g = Grp(); bucket(); place(g.objs(), (-0.1, -0.31, 0.47), 0.4)
    P(tube([(0.0, -0.05, zw), (0.0, -0.065, 0.74), (-0.03, -0.14, 0.62), (-0.08, -0.26, 0.66), (-0.1, -0.31, 0.71)], 0.011), rp, True)
    # 지붕
    shingle_roof(0.86, 0.52, zr0, zr1, 3, nat('#5f7f94', 0.75, 0.14, 0.08, 14), wd)
    P(B.box((0.9, 0.05, 0.045), (0, 0, zr1 + 0.028), bev=0.012, seg=2), nat('#4f6c80', 0.75, 0.0, 0.08, 14))
    for sg in (-1, 1): P(ball(0.028, (sg * 0.47, 0, zr1 + 0.03), seg=12), sgold(), True)
    pebbles([(-0.5, -0.24), (0.52, 0.2), (0.44, -0.32)], 8, 0.04); tufts([(-0.46, 0.2), (0.5, -0.2), (-0.36, -0.36), (0.3, 0.38)], 12, 0.1)
    W.finish('sp_tp_well', OUT)

# ───────── 12. 가로등 ─────────
def halo_mat(col, k):
    m = bpy.data.materials.new('halo'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); mix = nt.nodes.new('ShaderNodeMixShader'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); em = nt.nodes.new('ShaderNodeEmission'); lw = nt.nodes.new('ShaderNodeLayerWeight')
    lw.inputs['Blend'].default_value = 0.5; s1 = nt.nodes.new('ShaderNodeMath'); s1.operation = 'SUBTRACT'; s1.inputs[0].default_value = 1.0; nt.links.new(lw.outputs['Facing'], s1.inputs[1])
    pw = nt.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.6; nt.links.new(s1.outputs[0], pw.inputs[0])
    ge = nt.nodes.new('ShaderNodeNewGeometry'); mb = nt.nodes.new('ShaderNodeMath'); mb.operation = 'MULTIPLY'; nt.links.new(pw.outputs[0], mb.inputs[0]); nt.links.new(ge.outputs['Backfacing'], mb.inputs[1])
    ml = nt.nodes.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = k; nt.links.new(mb.outputs[0], ml.inputs[0])
    em.inputs['Color'].default_value = col; em.inputs['Strength'].default_value = 1.6
    nt.links.new(ml.outputs[0], mix.inputs[0]); nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], out.inputs['Surface']); return m

def sp_tp_lamp():
    begin()
    st = nat(STONE, 0.85, 0.08, 0.08, 12); ir = M('#3b3e46', 0.45, 0.5); g = sgold()
    foot(0.2, 0.1, nat(STONE_D, 0.85, 0.08, 0.08, 12)); foot(0.145, 0.1, st, z=0.095)
    P(B.lathe([(0.085, 0.19), (0.09, 0.22), (0.06, 0.26), (0.045, 0.34), (0.055, 0.36), (0.055, 0.39), (0.036, 0.42), (0.03, 0.7), (0.027, 1.0), (0.04, 1.02), (0.04, 1.05), (0.028, 1.07), (0.028, 1.13), (0.06, 1.17), (0.0, 1.17)], 20), ir, True)
    P(B.torus(0.05, 0.012, (0, 0, 0.375)), g, True); P(B.torus(0.036, 0.01, (0, 0, 1.035)), g, True)
    P(rod((-0.15, 0, 1.0), (0.15, 0, 1.0), 0.012, verts=8), ir, True)
    for sg in (-1, 1): P(ball(0.02, (sg * 0.155, 0, 1.0), seg=10), ir, True); P(tube([(sg * 0.03, 0, 0.9), (sg * 0.07, 0, 0.93), (sg * 0.1, 0, 0.985)], 0.008), ir, True)
    # 등: 아래 좁고 위 넓은 네모 등 · 뾰족 지붕
    z0, z1, a0, a1 = 1.18, 1.45, 0.07, 0.11
    P(B.box((a0 * 2 + 0.03, a0 * 2 + 0.03, 0.025), (0, 0, z0), bev=0.008, seg=2), ir)
    glow = B.emit((1.0, 0.58, 0.17, 1), 1.75)
    o = B.cyl(a0 * 1.414 - 0.006, z1 - z0, (0, 0, (z0 + z1) / 2), verts=4, r2=a1 * 1.414 - 0.006, rot=(0, 0, PI / 4)); P(o, glow)
    o = B.cyl(a0 * 1.414 * 0.55, (z1 - z0) * 0.62, (0, 0, z0 + (z1 - z0) * 0.42), verts=4, r2=a1 * 1.414 * 0.6, rot=(0, 0, PI / 4)); o.scale = (1.5, 1.5, 1); P(o, B.emit((1.0, 0.86, 0.5, 1), 1.5))
    for sx in (-1, 1):
        for sy in (-1, 1): P(rod((sx * a0, sy * a0, z0), (sx * a1, sy * a1, z1), 0.011, verts=6), ir, True)
    for (zz, aa) in ((z1, a1), ((z0 + z1) / 2, (a0 + a1) / 2)):
        t = 0.02 if zz == z1 else 0.012
        for sg in (-1, 1): P(B.box((aa * 2 + 0.02, t, t), (0, sg * aa, zz), bev=0.004, seg=1), ir); P(B.box((t, aa * 2 + 0.02, t), (sg * aa, 0, zz), bev=0.004, seg=1), ir)
    o = B.cyl((a1 + 0.035) * 1.414, 0.05, (0, 0, z1 + 0.03), verts=4, r2=(a1 + 0.005) * 1.414, rot=(0, 0, PI / 4), bev=0.006, seg=2); P(o, ir)
    o = B.cyl((a1 + 0.005) * 1.414, 0.24, (0, 0, z1 + 0.17), verts=4, r2=0.02, rot=(0, 0, PI / 4), bev=0.006, seg=2); P(o, M('#3f5266', 0.5, 0.3))
    P(B.cyl(0.024, 0.03, (0, 0, z1 + 0.295), verts=10), ir, True); P(ball(0.028, (0, 0, z1 + 0.33), seg=12), g, True)
    h = ball(0.3, (0, 0, (z0 + z1) / 2), seg=32); P(h, halo_mat((1.0, 0.72, 0.32, 1), 0.5), True); h.visible_shadow = False
    try: h.visible_diffuse = False; h.visible_glossy = False
    except Exception: pass
    pebbles([(0.26, -0.12), (-0.25, 0.1)], 4, 0.04); tufts([(-0.28, -0.12), (0.28, 0.14), (0.16, -0.24), (-0.14, 0.24)], 13, 0.09)
    W.finish('sp_tp_lamp', OUT)

# ───────── 13. 용사의 석상 ─────────
def sp_tp_statue():
    begin()
    st = nat(STONE, 0.88, 0.07, 0.08, 12); sd = nat(STONE_D, 0.88, 0.07, 0.08, 12); fg = nat('#cdc8b9', 0.62, 0.0, 0.07, 16); fd = nat('#b5b0a2', 0.65, 0.0, 0.07, 16); g = sgold(); dk = M('#4a4842', 0.8)
    P(B.box((0.7, 0.58, 0.09), (0, 0, 0.045), bev=0.02, seg=2), sd); P(B.box((0.6, 0.48, 0.07), (0, 0, 0.125), bev=0.02, seg=2), st)
    P(B.box((0.48, 0.38, 0.24), (0, 0, 0.28), bev=0.015, seg=2), st); P(B.box((0.6, 0.48, 0.07), (0, 0, 0.435), bev=0.024, seg=2), nat(STONE_L, 0.88, 0.05, 0.08, 12))
    P(B.box((0.26, 0.014, 0.12), (0, -0.192, 0.285), bev=0.006, seg=2), g); P(B.box((0.2, 0.014, 0.07), (0, -0.196, 0.285), bev=0.004, seg=2), M('#b98a34', 0.4, 0.55))
    for sx in (-1, 1): P(B.box((0.04, 0.39, 0.25), (sx * 0.2, 0, 0.28), bev=0.012, seg=2), sd)
    zf = 0.47
    for sg in (-1, 1):
        x = sg * 0.08
        P(B.box((0.095, 0.15, 0.065), (x, -0.02, zf + 0.032), bev=0.024, seg=3), fd, True)
        P(B.cyl(0.052, 0.29, (x, 0, zf + 0.19), verts=16, r2=0.066), fg, True); P(ball(0.046, (x, -0.04, zf + 0.2), (1, 0.8, 1.1), 12), fd, True)
        P(ball(0.082, (sg * 0.175, 0, zf + 0.625), (1.15, 1.05, 0.85), 16), fd, True); P(B.torus(0.07, 0.014, (sg * 0.185, 0, zf + 0.59), (0, sg * 0.35, 0)), fg, True)
        sh, el, hd = (sg * 0.185, 0, zf + 0.6), (sg * 0.2, -0.085, zf + 0.49), (sg * 0.04, -0.175, zf + 0.455)
        P(rod(sh, el, 0.045, verts=12), fg, True); P(ball(0.05, el, seg=12), fd, True); P(rod(el, hd, 0.044, 0.04, verts=12), fg, True); P(ball(0.046, hd, seg=12), fd, True)
    o = B.lathe([(0.11, zf + 0.26), (0.165, zf + 0.27), (0.17, zf + 0.3), (0.12, zf + 0.43), (0, zf + 0.43)], 28); o.scale = (1, 0.8, 1); P(o, fd, True)
    o = B.torus(0.118, 0.024, (0, 0, zf + 0.43)); o.scale = (1, 0.8, 1); P(o, fg, True)
    o = B.lathe([(0.105, zf + 0.42), (0.125, zf + 0.48), (0.152, zf + 0.57), (0.148, zf + 0.63), (0.1, zf + 0.675), (0.06, zf + 0.69), (0, zf + 0.69)], 28); o.scale = (1, 0.8, 1); P(o, fg, True)
    P(B.cyl(0.062, 0.05, (0, 0, zf + 0.7), verts=16), fd, True)
    hz = zf + 0.79
    P(ball(0.092, (0, 0, hz), (1, 1, 1.05), 20), fg, True)
    P(B.box((0.105, 0.02, 0.02), (0, -0.086, hz + 0.005)), dk); P(B.box((0.02, 0.02, 0.075), (0, -0.088, hz - 0.035)), dk)
    P(B.torus(0.092, 0.012, (0, 0, hz + 0.03), (0.12, 0, 0)), fd, True)
    o = B.extrude([(math.cos(a) * 0.115, math.sin(a) * 0.075) for a in [PI * i / 12 for i in range(13)]] + [(-0.09, 0.0), (0.09, 0.0)][::-1] * 0, 0.028, 0.008, 2, rot=(PI / 2, 0, PI / 2)); o.location = (0, 0.01, hz + 0.065); P(o, fd)
    # 칼: 끝을 아래로 짚고 섰다
    sy = -0.185
    o = B.cyl(0.036, 0.37, (0, sy, zf + 0.19), verts=4, r2=0.008, rot=(PI, 0, 0)); o.scale = (1.0, 0.38, 1.0); P(o, g)
    P(B.box((0.21, 0.034, 0.03), (0, sy, zf + 0.385), bev=0.01, seg=2), g); P(ball(0.022, (-0.105, sy, zf + 0.385), seg=10), g, True); P(ball(0.022, (0.105, sy, zf + 0.385), seg=10), g, True)
    P(B.cyl(0.016, 0.1, (0, sy, zf + 0.44), verts=10), fd, True); P(ball(0.03, (0, sy, zf + 0.5), seg=12), g, True)
    # 망토
    def cape(u, v):
        a = (-1.75 + 3.5 * u); R = 0.15 + 0.1 * v + 0.014 * v * math.sin(a * 6); return (R * math.sin(a) * 1.12, 0.03 + R * math.cos(a) * 0.8, zf + 0.66 - 0.6 * v)
    grid(cape, 28, 12, [fd], solid=0.02)
    leaves((-0.36, -0.27, 0.01), 6, 0.14, 3, (0.5, 1.1)); leaves((-0.28, -0.31, 0.01), 5, 0.1, 4, (0.6, 1.2)); leaves((0.37, 0.24, 0.01), 6, 0.14, 5, (0.5, 1.1))
    flower(-0.4, -0.3, 0.0, 0.13, 0, '#f3eee0', 5); flower(-0.3, -0.34, 0.0, 0.1, 0, '#f0c23f', 6)
    tufts([(-0.42, -0.2), (0.42, -0.26), (0.4, 0.3), (-0.4, 0.3), (0.1, -0.34)], 14, 0.09)
    W.finish('sp_tp_statue', OUT)

# ───────── 14. 잔치 깃발 줄 ─────────
def sp_tp_bunting():
    begin()
    wd = nat(WOOD_M, 0.8, 0.06, 0.08, 14); st = nat(STONE, 0.85, 0.08, 0.08, 12); g = sgold(); px, ht = 0.56, 1.08
    for sg in (-1, 1):
        gp = Grp(); foot(0.11, 0.08, st); P(rod((0, 0, 0.06), (0, 0, ht), 0.03, 0.024, verts=10), wd, True); P(B.torus(0.031, 0.011, (0, 0, 0.16)), g, True)
        P(B.lathe([(0, ht - 0.01), (0.034, ht), (0.036, ht + 0.015), (0.02, ht + 0.03), (0.036, ht + 0.06), (0.03, ht + 0.085), (0, ht + 0.1)], 16), g, True)
        for k in range(3): P(B.torus(0.028, 0.009, (0, 0, ht - 0.07 - k * 0.016)), M('#c9b083', 0.85), True)
        place(gp.objs(), (sg * px, 0, 0))
    def sx_(t): return -px + 2 * px * t
    def sz_(t): return ht - 0.085 - 0.13 * (1 - (2 * t - 1) ** 2)
    P(tube([(sx_(i / 30), -0.012, sz_(i / 30)) for i in range(31)], 0.008, smooth=False), M('#c9b083', 0.85), True)
    cols = ['#cf463d', '#e6b53c', '#3f93a0', IVORY, '#5a78bd', '#e0863a']
    r = random.Random(6); n = 6
    for i in range(n):
        t = (i + 0.6) / (n + 0.2); x, z = sx_(t), sz_(t); sl = math.atan2(sz_(t + 0.01) - sz_(t - 0.01), sx_(t + 0.01) - sx_(t - 0.01)); w, h = 0.17, 0.25
        o = B.extrude([(-w / 2, 0), (w / 2, 0), (0.006, -h), (-0.006, -h)], 0.012, 0.004, 2); P(o, M(cols[i], 0.65))
        o2 = B.box((w + 0.006, 0.02, 0.014), (0, -0.004, 0)); P(o2, M(IVORY if cols[i] != IVORY else '#d8a544', 0.6))
        place([o, o2], (0, 0, 0), 0, PI / 2, 0); place([o, o2], (x, -0.016, z - 0.004), (r.random() - 0.5) * 0.25, -0.5 + (r.random() - 0.5) * 0.25, -sl)
    pebbles([(-0.42, -0.1), (0.44, 0.08)], 9, 0.035); tufts([(-0.68, 0.08), (0.68, -0.08), (-0.5, 0.16), (0.48, -0.16), (0.0, 0.1), (-0.2, -0.2), (0.24, 0.24)], 15, 0.09)
    W.finish('sp_tp_bunting', OUT)

# ───────── 15. 이정표 ─────────
def sp_tp_sign():
    begin()
    wl = nat(WOOD_L, 0.85, 0.08, 0.1, 14); wm = nat(WOOD_M, 0.85, 0.08, 0.1, 14); wd = nat(WOOD_D, 0.85, 0.06, 0.1, 14); pn = nat('#d6bb8a', 0.85, 0.0, 0.08, 14)
    g = Grp()
    P(B.box((0.085, 0.085, 1.2), (0, 0, 0.6), bev=0.014, seg=2), wd)
    P(B.cyl(0.08, 0.07, (0, 0, 1.235), verts=4, r2=0.015, rot=(0, 0, PI / 4), bev=0.006, seg=2), wm); P(B.box((0.12, 0.12, 0.03), (0, 0, 1.195), bev=0.008, seg=2), wm)
    place(g.objs(), (0, 0, 0), 0.0, 0.0, 0.03)
    def board(ln, h, d):      # d = +1 오른쪽을 가리킨다
        pts = [(-ln * 0.45, -h / 2), (ln * 0.3, -h / 2), (ln * 0.55, 0), (ln * 0.3, h / 2), (-ln * 0.45, h / 2), (-ln * 0.38, 0)]
        k = 0.72; pin = [(x * 0.9 + 0.005, y * k) for (x, y) in pts[:5]] + [(-ln * 0.33, 0)]
        if d < 0: pts = [(-x, y) for (x, y) in pts][::-1]; pin = [(-x, y) for (x, y) in pin][::-1]
        o = B.extrude(pts, 0.04, 0.008, 2, rot=(PI / 2, 0, 0)); P(o, wl); o2 = B.extrude(pin, 0.012, 0.004, 2, rot=(PI / 2, 0, 0)); o2.location = (0, -0.022, 0); P(o2, pn)
        n1 = P(ball(0.012, (-0.03, -0.03, 0), seg=8), iron(), True); n2 = P(ball(0.012, (0.03, -0.03, 0), seg=8), iron(), True); return [o, o2, n1, n2]
    place(board(0.62, 0.19, 1), (0.1, -0.068, 1.0), 0.18, 0.0, -0.06)
    place(board(0.56, 0.17, -1), (-0.07, -0.068, 0.76), 0.14, 0.0, -0.05)
    # 발치의 돌무더기
    st = [nat(STONE, 0.88, 0.1, 0.08, 14), nat(STONE_D, 0.88, 0.1, 0.08, 14), nat(STONE_L, 0.88, 0.1, 0.08, 14)]
    for i, (x, y, q) in enumerate(((-0.1, -0.08, 0.085), (0.1, -0.06, 0.075), (0.02, 0.1, 0.08), (-0.14, 0.06, 0.06), (0.14, 0.07, 0.055), (0.0, -0.15, 0.05))):
        o = blob(q, (x, y, q * 0.45), 30 + i, (1.15, 0.95, 0.7), 2, 0.12, 2); o.rotation_euler.z = i * 1.3; P(o, st[i % 3], True)
    # 참새 한 마리
    b = M('#8a6a4a', 0.7); gb = Grp()
    P(ball(0.045, (0, 0, 0.04), (1.25, 1, 1), 12), b, True); P(ball(0.032, (0.045, 0, 0.075), seg=12), M('#7a5a3c', 0.7), True); P(ball(0.03, (0.01, 0, 0.03), (1.2, 0.9, 0.8), 10), M('#d9cdb4', 0.7), True)
    P(B.cyl(0.011, 0.03, (0.082, 0, 0.072), rot=(0, PI / 2, 0), verts=6, r2=0.001), M('#d8a544', 0.5), True)
    P(B.box((0.06, 0.03, 0.01), (-0.065, 0, 0.06), rot=(0, -0.5, 0), bev=0.004, seg=1), M('#5f4630', 0.7))
    place(gb.objs(), (0.03, -0.0, 1.265), -0.6)
    tufts([(-0.24, -0.1), (0.25, 0.1), (0.2, -0.2), (-0.2, 0.2), (0.0, 0.24)], 16, 0.1)
    W.finish('sp_tp_sign', OUT)

# ───────── 16. 긴 의자 ─────────
def sp_tp_bench():
    begin()
    wl = nat(WOOD_L, 0.85, 0.12, 0.08, 14); wm = nat(WOOD_M, 0.85, 0.08, 0.08, 14); wd = nat(WOOD_D, 0.85, 0.06, 0.08, 14); ir = iron()
    Lx = 0.96; zs = 0.3
    for k in range(4): P(B.box((Lx, 0.082, 0.032), (0, -0.17 + k * 0.092, zs + (0.008 if k == 0 else 0.0)), bev=0.01, seg=2), wl)
    for k in range(3):
        z = zs + 0.14 + k * 0.105; y = 0.2 + k * 0.025
        P(B.box((Lx, 0.03, 0.088), (0, y, z), rot=(-0.22, 0, 0), bev=0.01, seg=2), wl)
    for sg in (-1, 1):
        x = sg * (Lx / 2 - 0.09)
        P(B.box((0.06, 0.065, zs + 0.1), (x, -0.17, (zs + 0.1) / 2), bev=0.012, seg=2), wd)
        P(beam((x, 0.15, 0), (x, 0.275, zs + 0.42), 0.06, 0.06, 0.012), wd)
        P(B.box((0.05, 0.4, 0.045), (x, 0.0, zs - 0.035), bev=0.01, seg=2), wd); P(B.box((0.045, 0.34, 0.04), (x, 0.0, 0.1), bev=0.01, seg=2), wd)
        o = B.box((0.075, 0.44, 0.035), (x, 0.01, zs + 0.115), bev=0.012, seg=2); P(o, wm)
        P(ball(0.03, (x, 0.28, zs + 0.44), (1, 1, 0.9), 12), wm, True)
        for (y, z) in ((-0.175, zs + 0.02), (0.2, zs + 0.15), (0.245, zs + 0.355)): P(ball(0.012, (x, y - 0.03 if z > zs + 0.1 else y, z + (0.0 if z > zs + 0.1 else 0.0)), seg=8), ir, True)
    P(B.box((Lx - 0.2, 0.035, 0.04), (0, 0.0, 0.1), bev=0.01, seg=2), wd)
    # 놓고 간 것: 꽃다발과 바구니
    g = Grp(); bk = nat('#b48a4e', 0.85, 0.0, 0.12, 40)
    P(B.lathe([(0, 0), (0.06, 0), (0.08, 0.075), (0.072, 0.075), (0.055, 0.012), (0, 0.012)], 20), bk, True); P(B.torus(0.078, 0.009, (0, 0, 0.076)), M('#8a6230', 0.85), True)
    P(tube([(-0.075, 0, 0.07), (-0.05, 0, 0.14), (0, 0, 0.165), (0.05, 0, 0.14), (0.075, 0, 0.07)], 0.007), M('#8a6230', 0.85), True)
    for i, c in enumerate(('#cf4034', '#e6b53c', '#cf4034', '#e98aa8')): P(ball(0.028, (math.cos(i * 1.7) * 0.03, math.sin(i * 1.7) * 0.03, 0.07 + (i % 2) * 0.012), seg=10), M(c, 0.45), True)
    place(g.objs(), (0.26, -0.06, zs + 0.016), 0.5)
    tufts([(-0.56, -0.16), (0.56, 0.22), (-0.5, 0.3), (0.52, -0.24), (0.0, -0.32)], 17, 0.09)
    flower(-0.58, -0.1, 0, 0.11, 0, '#f3eee0', 3); flower(0.6, 0.16, 0, 0.12, 0, '#f0c23f', 4)
    W.finish('sp_tp_bench', OUT)

# ───────── 17. 작은 가게 좌판 ─────────
def sp_tp_stall():
    begin()
    wl = nat(WOOD_L, 0.85, 0.11, 0.08, 14); wm = nat(WOOD_M, 0.85, 0.08, 0.08, 14); wd = nat(WOOD_D, 0.85, 0.06, 0.08, 14)
    red = M('#c5493d', 0.7); iv = M('#e6dcc3', 0.7); g = sgold()
    X = 0.5; yf, yb = -0.4, 0.3; zc = 0.42
    # 좌판
    for k in range(4): P(B.box((2 * X + 0.06, 0.105, 0.035), (0, yf + 0.03 + k * 0.109, zc - 0.018), bev=0.008, seg=2), wl)
    for i in range(9): P(B.box((0.105, 0.022, zc - 0.09), (-X + 0.06 + i * 0.11, yf + 0.035, (zc - 0.09) / 2 + 0.04), bev=0.006, seg=2), wl)
    P(B.box((2 * X, 0.03, 0.05), (0, yf + 0.03, 0.035), bev=0.008, seg=2), wm); P(B.box((2 * X, 0.03, 0.05), (0, yf + 0.03, zc - 0.06), bev=0.008, seg=2), wm)
    for sx in (-1, 1):
        for i in range(4): P(B.box((0.022, 0.1, zc - 0.09), (sx * (X - 0.01), yf + 0.09 + i * 0.105, (zc - 0.09) / 2 + 0.04), bev=0.006, seg=2), wl)
    # 기둥과 틀
    zf_, zb2 = 1.0, 1.3; ycf, ycb = yf - 0.0, yb + 0.06
    for sx in (-1, 1):
        P(B.box((0.055, 0.055, zf_), (sx * X, yf + 0.03, zf_ / 2), bev=0.01, seg=2), wd); P(B.box((0.055, 0.055, zb2), (sx * X, yb, zb2 / 2), bev=0.01, seg=2), wd)
        P(beam((sx * X, ycf + 0.03, zf_ - 0.03), (sx * X, ycb - 0.06, zb2 - 0.03), 0.045, 0.045, 0.008), wd)
    P(B.box((2 * X + 0.05, 0.045, 0.045), (0, yb, zb2 - 0.02), bev=0.008, seg=2), wd); P(B.box((2 * X + 0.05, 0.045, 0.045), (0, yf + 0.03, zf_ - 0.02), bev=0.008, seg=2), wd)
    P(B.box((2 * X, 0.03, 0.2), (0, yb + 0.01, 0.75), bev=0.008, seg=2), wl); P(B.box((2 * X, 0.03, 0.2), (0, yb + 0.01, 0.53), bev=0.008, seg=2), wl)
    # 줄무늬 차양
    ns = 8; xw = X + 0.07; y0, z0c, y1, z1c = ycb, zb2 + 0.04, ycf - 0.02, zf_ + 0.03
    def cn(u, v):
        x = -xw + 2 * xw * u; return (x, y0 + (y1 - y0) * v, z0c + (z1c - z0c) * v - 0.035 * math.sin(PI * v) + 0.014 * abs(math.sin(PI * ns * u)))
    grid(cn, ns * 8, 12, [red, iv], lambda u, v: int(u * ns) % 2, solid=0.014)
    sw = 2 * xw / ns
    for k in range(ns):
        xc = -xw + sw * (k + 0.5); pts = [(-sw / 2 + 0.003, 0.01), (sw / 2 - 0.003, 0.01), (sw / 2 - 0.003, -0.05)] + [(math.cos(a) * (sw / 2 - 0.003), -0.05 + math.sin(a) * (sw / 2 - 0.003) * 0.75) for a in [-PI * i / 10 for i in range(1, 10)]] + [(-sw / 2 + 0.003, -0.05)]
        o = B.extrude(pts, 0.014, 0.005, 2, rot=(PI / 2 - 0.12, 0, 0)); o.location = (xc, y1 - 0.004, z1c - 0.004); P(o, iv if k % 2 else red)
    for sx in (-1, 1): P(ball(0.03, (sx * X, yf + 0.03, zf_ + 0.075), seg=12), g, True)
    # 과일 상자 셋
    fr = [('#cf3f36', 0.036), ('#eb9a2e', 0.038), ('#9dbb4a', 0.04)]
    for bi, bx in enumerate((-0.32, 0.0, 0.32)):
        gb = Grp(); s = 0.27; col, fr_ = fr[bi]
        P(B.box((s, s * 0.9, 0.02), (0, 0, 0.01), bev=0.004, seg=1), wm)
        for sg in (-1, 1): P(B.box((s, 0.02, 0.075), (0, sg * (s * 0.45 - 0.01), 0.045), bev=0.005, seg=2), wl); P(B.box((0.02, s * 0.9, 0.075), (sg * (s / 2 - 0.01), 0, 0.045), bev=0.005, seg=2), wl)
        rr = random.Random(bi)
        for ix in range(3):
            for iy in range(3): P(ball(fr_, ((ix - 1) * 0.078 + (rr.random() - 0.5) * 0.01, (iy - 1) * 0.07, 0.06 + rr.random() * 0.008), seg=12), M(col, 0.4), True)
        for (ax, ay) in ((-0.04, -0.035), (0.04, 0.035), (0.04, -0.035), (-0.04, 0.04)): P(ball(fr_, (ax, ay, 0.11), seg=12), M(col, 0.4), True)
        P(ball(fr_, (0.0, 0.0, 0.15), seg=12), M(col, 0.4), True)
        ob = gb.objs(); place(ob, (0, 0, 0), 0, 0.42, 0); rest(ob, zc); place(ob, (bx, yf + 0.17, 0))
    # 뒤에 매단 마늘 타래 · 저울
    for i, x in enumerate((-0.3, -0.22, 0.26)):
        P(rod((x, yb - 0.03, zb2 - 0.05), (x, yb - 0.03, zb2 - 0.2), 0.005, verts=6), M('#8a6a42', 0.8), True)
        for k in range(4): P(ball(0.03, (x + (k % 2 - 0.5) * 0.03, yb - 0.04, zb2 - 0.22 - k * 0.04), seg=10), M(('#e9e2cf', '#b5493c', '#e6b53c')[i], 0.6), True)
    tufts([(-0.62, -0.2), (0.62, 0.1), (0.6, -0.36), (-0.6, 0.3)], 18, 0.09)
    W.finish('sp_tp_stall', OUT)

# ───────── 18. 분수 ─────────
def sp_tp_fountain():
    begin()
    st = nat(STONE, 0.88, 0.12, 0.08, 12); sd = nat(STONE_D, 0.88, 0.10, 0.08, 12); sl = nat(STONE_L, 0.86, 0.06, 0.08, 12); smooth = nat('#bdb9ad', 0.7, 0.0, 0.06, 14)
    wat = M('#4fb2d6', 0.08, 0.0, Coat_Weight=1.0, Coat_Roughness=0.05); wat.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = C('#4fb2d6'); wat.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0.35
    wl_ = B.emit(C('#d6f1fa'), 0.9); wl_.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.1
    stone_ring(0.2, 0.47, 0.0, 0.05, 12, sd, 0.0, seed=1, bev=0.014)
    stone_ring(0.3, 0.42, 0.05, 0.2, 11, st, 0.15, seed=2); stone_ring(0.285, 0.44, 0.2, 0.265, 14, sl, 0.0, seed=3, bev=0.022)
    P(B.cyl(0.31, 0.2, (0, 0, 0.1), verts=40), M('#2c5d78', 0.6), True); P(B.cyl(0.305, 0.01, (0, 0, 0.205), verts=40), wat, True)
    # 가운데 기둥과 윗그릇
    P(B.lathe([(0.13, 0.05), (0.14, 0.2), (0.12, 0.24), (0.075, 0.28), (0.06, 0.36), (0.085, 0.42), (0.08, 0.45), (0.055, 0.48), (0.07, 0.52), (0.0, 0.52)], 28), smooth, True)
    P(B.lathe([(0.0, 0.5), (0.07, 0.505), (0.16, 0.55), (0.215, 0.6), (0.225, 0.625), (0.205, 0.63), (0.19, 0.61), (0.12, 0.575), (0, 0.57)], 36), sl, True)
    P(B.cyl(0.2, 0.01, (0, 0, 0.607), verts=32), wat, True)
    P(B.lathe([(0.05, 0.57), (0.04, 0.66), (0.06, 0.69), (0.065, 0.72), (0.04, 0.76), (0.0, 0.76)], 20), smooth, True)
    P(ball(0.03, (0, 0, 0.775), seg=12), sgold(), True)
    rip = M('#9bdcf0', 0.1)
    P(ball(0.04, (0, 0, 0.815), (1, 1, 1.25), 12), wl_, True); P(B.torus(0.05, 0.012, (0, 0, 0.775)), wl_, True)
    for i in range(5):      # 꼭대기에서 윗그릇으로
        a = i * 2 * PI / 5 + 0.3; c, s = math.cos(a), math.sin(a)
        P(tube([(c * 0.02, s * 0.02, 0.8), (c * 0.05, s * 0.05, 0.84), (c * 0.095, s * 0.095, 0.8), (c * 0.13, s * 0.13, 0.7), (c * 0.14, s * 0.14, 0.615)], 0.011, k=5), wl_, True)
        P(B.torus(0.028, 0.006, (c * 0.14, s * 0.14, 0.613)), rip, True)
    for q in (0.09, 0.17): P(B.torus(q, 0.004, (0, 0, 0.612)), rip, True)
    for i in range(7):      # 윗그릇에서 아래 못으로 (굵은 물줄기)
        a = i * 2 * PI / 7 + 0.1; c, s = math.cos(a), math.sin(a)
        P(tube([(c * 0.195, s * 0.195, 0.622), (c * 0.232, s * 0.232, 0.625), (c * 0.258, s * 0.258, 0.54), (c * 0.266, s * 0.266, 0.36), (c * 0.268, s * 0.268, 0.21)], 0.016, k=5), wl_, True)
        P(ball(0.032, (c * 0.268, s * 0.268, 0.212), (1, 1, 0.5), 10), wl_, True); P(B.torus(0.05, 0.005, (c * 0.268, s * 0.268, 0.211)), rip, True)
    for q in (0.2, 0.235): P(B.torus(q, 0.004, (0, 0, 0.211)), rip, True)
    pebbles([(0.5, -0.24), (-0.52, 0.2)], 12, 0.035); tufts([(-0.5, -0.24), (0.52, 0.22), (0.4, -0.38), (-0.38, 0.38)], 19, 0.09)
    W.finish('sp_tp_fountain', OUT)

JOBS = {f.__name__: f for f in (sp_tp_hay, sp_tp_cart, sp_tp_bed, sp_tp_rack, sp_tp_crate, sp_tp_boat, sp_tp_logs, sp_tp_cairn, sp_tp_pot, sp_tp_banner, sp_tp_well, sp_tp_lamp, sp_tp_statue, sp_tp_bunting, sp_tp_sign, sp_tp_bench, sp_tp_stall, sp_tp_fountain)}
for k in (ONLY or list(JOBS)):
    JOBS[k](); print('DONE', k, flush=True)
