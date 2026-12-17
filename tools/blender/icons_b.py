# 4.4.0 3D 아이콘 2: 머리띠 · 소지품 · 영지   (python icons_b.py <out dir> [이름 …])
#   ticket herb potion crown lock heart drop tick bag scroll map party house  →  <out dir>/ic_<이름>.png
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import bpy, bmesh
from math import sin, cos, pi, radians
OUT = sys.argv[1]; ONLY = set(sys.argv[2:])
R = 320; S = 112

# ── 이 파일에서만 쓰는 도우미 ──────────────────────────────────────────────
def mesh(verts, faces, name='m'):
    bm = bmesh.new(); vs = [bm.verts.new(v) for v in verts]
    for f in faces: bm.faces.new([vs[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    return B.obj(name, me)

def grid(fn, nu, nv, wrap=False, name='grid'):
    """fn(u, v) → (x, y, z), u·v 는 0‥1. wrap 이면 u 쪽을 닫는다."""
    cols = nu if wrap else nu + 1
    verts = [fn(i / nu, j / nv) for i in range(cols) for j in range(nv + 1)]
    faces = []
    for i in range(nu):
        k = (i + 1) % cols
        for j in range(nv): faces.append((i * (nv + 1) + j, k * (nv + 1) + j, k * (nv + 1) + j + 1, i * (nv + 1) + j + 1))
    return mesh(verts, faces, name)

def solid(o, t, offset=0.0):
    md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = t; md.offset = offset; return o

def tube(pts, r, name='tube', cyclic=False):
    """점들을 잇는 둥근 줄 (곡선 → 메시)"""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for p, c in zip(sp.points, pts): p.co = (c[0], c[1], c[2], 1)
    sp.use_cyclic_u = cyclic
    cu.bevel_depth = r; cu.bevel_resolution = 6; cu.use_fill_caps = True
    o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o)
    B.active(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.object
    for p in o.data.polygons: p.use_smooth = True
    return o

def arc(cx, cy, r, a0, a1, n=10):
    return [(cx + r * cos(radians(a0 + (a1 - a0) * i / n)), cy + r * sin(radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]

def offset_pts(pts, d):
    """닫힌 다각형을 안쪽으로 d 만큼 줄인다 (d < 0 이면 키운다)"""
    n = len(pts); a = sum(pts[i][0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * pts[i][1] for i in range(n))
    sg = 1 if a > 0 else -1; out = []
    for i in range(n):
        p0 = pts[i - 1]; p1 = pts[i]; p2 = pts[(i + 1) % n]
        def nrm(p, q):
            dx = q[0] - p[0]; dy = q[1] - p[1]; l = math.hypot(dx, dy) or 1; return (-dy / l * sg, dx / l * sg)
        n1 = nrm(p0, p1); n2 = nrm(p1, p2); mx = n1[0] + n2[0]; my = n1[1] + n2[1]; l = math.hypot(mx, my) or 1
        mx /= l; my /= l; c = max(0.5, mx * n1[0] + my * n1[1])
        cr = ((p1[0] - p0[0]) * (p2[1] - p1[1]) - (p1[1] - p0[1]) * (p2[0] - p1[0])) * sg
        if (cr < 0) == (d > 0): c = 1.0                                  # 오목한 꼭짓점은 뾰족하게 늘이지 않는다
        out.append((p1[0] + mx * d / c, p1[1] + my * d / c))
    return out

def frame(fill=0.86):
    """보이는 모든 메시가 틀의 fill 만큼 차도록 정면 직교 사진기를 맞춘다"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); xs = []; zs = []
    for o in bpy.context.scene.objects:
        if o.type != 'MESH': continue
        ev = o.evaluated_get(dg); me = ev.to_mesh(); mw = ev.matrix_world
        for v in me.vertices:
            w = mw @ v.co; xs.append(w.x); zs.append(w.z)
        ev.to_mesh_clear()
    cx = (min(xs) + max(xs)) / 2; cz = (min(zs) + max(zs)) / 2; ext = max(max(xs) - min(xs), max(zs) - min(zs))
    B.cam_ortho(ext / fill, 0, 0, (cx, 0, cz))

def fin(name, rot=(0, 0, 0), fill=0.86):
    """rot: (앞으로 눕힘, 화면 안 기울임, 옆으로 돌림) 도"""
    e = B.parent_all(); e.rotation_euler = tuple(radians(a) for a in rot)
    frame(fill); B.render(OUT + '/ic_' + name + '.png')

def pillow(pts, c, h, back=0.06, p=2.2, nr=10, name='pillow'):
    """닫힌 테두리를 가운데 c 에서 부풀린 볼록한 판 (칠보 · 옻 판). 테두리는 c 에서 모두 보여야 한다."""
    n = len(pts); verts = [(c[0], c[1], h)]; faces = []
    for j in range(1, nr + 1):
        q = sin(pi / 2 * j / nr); z = h * max(0.0, 1 - q ** p) ** (1 / p)
        verts += [(c[0] + (x - c[0]) * q, c[1] + (y - c[1]) * q, z) for (x, y) in pts]
    verts += [(x, y, -back) for (x, y) in pts]; verts.append((c[0], c[1], -back)); last = len(verts) - 1
    for i in range(n):
        k = (i + 1) % n; faces.append((0, 1 + i, 1 + k))
        for j in range(nr): faces.append((1 + j * n + i, 1 + (j + 1) * n + i, 1 + (j + 1) * n + k, 1 + j * n + k))
        faces.append((1 + nr * n + i, last, 1 + nr * n + k))
    o = mesh(verts, faces, name)
    for f in o.data.polygons: f.use_smooth = True
    return o

def glass2(col=(0.95, 0.97, 1.0, 1)):
    """그림자를 드리우지 않는 유리 (안에 든 것이 빛을 받는다)"""
    m = B.glass(col); nt = m.node_tree; b = nt.nodes.get('Principled BSDF'); out = [x for x in nt.nodes if x.type == 'OUTPUT_MATERIAL'][0]
    lp = nt.nodes.new('ShaderNodeLightPath'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); nt.links.new(b.outputs[0], mx.inputs[1]); nt.links.new(tr.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs['Surface']); return m

FLAT = (72, -10, -6)           # xy 평면에 만든 납작한 것의 기본 자세 (금 면이 주 조명을 바로 비추지 않는 각)
def enamel(col=(0.50, 0.012, 0.035, 1)): return B.mat('enamel', col, 0.0, 0.16, Coat_Weight=1.0, Coat_Roughness=0.05)
def gold_m(rough=0.3): return B.gold(rough, (0.84, 0.66, 0.36, 1))      # 금과 밝은 금 사이 (넓은 면이 하얗게 타지 않게)
def paper(): return B.mat('paper', (0.88, 0.80, 0.63, 1), 0.0, 0.55, Coat_Weight=0.15, Coat_Roughness=0.4)

# ── 영입권 ────────────────────────────────────────────────────────────────
def ticket_pts(W, H, nr, r, d=0.0):
    W -= 2 * d; H -= 2 * d; r = max(0.03, r - d); e = d
    return arc(W / 2 - r, -H / 2 + r, r, -90, 0, 6) + arc(W / 2 + e, 0, nr + d, -90 - 8, -270 + 8, 14) + arc(W / 2 - r, H / 2 - r, r, 0, 90, 6) \
        + arc(-W / 2 + r, H / 2 - r, r, 90, 180, 6) + arc(-W / 2 - e, 0, nr + d, 90 - 8, -90 + 8, 14) + arc(-W / 2 + r, -H / 2 + r, r, 180, 270, 6)

def ticket():
    B.reset(R, S); B.rig()
    W, H, nr, r = 2.2, 1.3, 0.21, 0.13
    B.put(B.extrude(ticket_pts(W, H, nr, r), 0.16, 0.04), B.gold(0.26))
    B.put(B.extrude(ticket_pts(W, H, nr, r, 0.1), 0.06, 0.02, holes=[ticket_pts(W, H, nr, r, 0.2)], loc=(0, 0, 0.09)), gold_m())
    s = B.facet_star(5, 0.4, 0.17, 0.13, 0.0); s.location = (-0.36, 0, 0.08); B.put(s, B.gold_hi(0.2), smooth=False)
    lq = B.lacquer()
    for y in (-0.3, 0.0, 0.3): B.put(B.box((0.09, 0.17, 0.06), (0.48, y, 0.08), bev=0.02), lq)   # 뜯는 금
    fin('ticket', (76, -16, -4))

# ── 약초 ──────────────────────────────────────────────────────────────────
def leaf(L, w, fold=0.5, curl=0.1):
    def fn(u, v):
        s = 0.012 + 0.976 * u; hw = w * (s ** 0.5) * ((1 - s) ** 0.9) / 0.401; x = hw * (2 * v - 1)
        return (x, L * s, fold * abs(x) + curl * sin(pi * s))
    o = grid(fn, 26, 10, name='leaf'); solid(o, 0.07); B.subsurf(o, 1)
    for p in o.data.polygons: p.use_smooth = True; p.material_index = 0 if p.index % 10 < 5 else 1   # 잎맥을 사이에 둔 두 빛
    return o

def herb(name='herb', c1=(0.018, 0.19, 0.042, 1), c2=(0.04, 0.36, 0.07, 1), c3=(0.05, 0.26, 0.08, 1)):      # 약초(초록) · 마나초(푸른 잎) · 기운초(누런 잎): 같은 잎, 빛깔만 다르다
    B.reset(R, S); B.rig()
    g = B.mat('leaf', c1, 0.0, 0.4, Coat_Weight=0.3, Coat_Roughness=0.2)
    gl = B.mat('leaf_hi', c2, 0.0, 0.36, Coat_Weight=0.3, Coat_Roughness=0.2)
    g2 = B.mat('stem', c3, 0.0, 0.4)
    bx, by = -0.5, -0.7
    a = leaf(2.0, 0.62); a.location = (bx, by, 0); a.rotation_euler = (0, 0, radians(-42)); a.data.materials.append(g); a.data.materials.append(gl)
    b = leaf(1.0, 0.38); b.location = (bx, by, 0.02); b.rotation_euler = (0, 0, radians(58)); b.data.materials.append(g); b.data.materials.append(gl)
    B.put(tube([(bx + 0.2, by + 0.2, 0.03), (bx, by, 0.03), (bx - 0.5, by - 0.5, 0.03)], 0.09), g2)
    for k in (0.14, 0.3):
        B.put(B.torus(0.12, 0.075, (bx - k, by - k, 0.03), (pi / 2, 0, -pi / 4)), B.gold(0.28))
    fin(name, (72, 0, -6))

# ── 물약 (붉은 것, 깎은 세모 병) ──────────────────────────────────────────
def potion():
    B.reset(R, 128); B.rig(1.0)
    col = (0.55, 0.006, 0.02, 1)
    B.area((0, 0.5, -3), 220, 3.0, col[:3], (0, 0, 0.2))
    prof = [(0.0, -0.95), (0.84, -0.95), (0.95, -0.82), (0.92, -0.62), (0.34, 0.42), (0.28, 0.86), (0.37, 0.93), (0.37, 1.02), (0.25, 1.02)]
    inner = [(0.0, -0.85), (0.78, -0.85), (0.85, -0.78), (0.83, -0.62), (0.56, -0.12), (0.0, -0.12)]
    o = B.lathe(prof, 8); solid(o, 0.06, -1); B.bevel(o, 0.02, 2); B.put(o, B.glass((0.92, 0.96, 1.0, 1)), smooth=False)
    B.put(B.lathe(inner, 8), B.liquid(col, 0.6), smooth=False)
    B.put(B.cyl(0.26, 0.3, (0, 0, 1.14), bev=0.04), B.mat('cork', (0.42, 0.27, 0.14, 1), 0, 0.8))
    B.put(B.torus(0.33, 0.055, (0, 0, 0.6)), B.gold(0.25))
    fin('potion', (-12, 8, 22))

# ── 군주의 관 ─────────────────────────────────────────────────────────────
def crown():
    B.reset(R, S); B.rig()
    P = 5
    def top(th):
        f = ((th + pi / 2) / (2 * pi / P)) % 1.0; d = abs(f - 0.5) * 2; return 0.5 + 0.85 * d ** 1.5
    def rad(z): return 0.76 + 0.07 * z
    def fn(u, v):
        th = 2 * pi * u; z = top(th) * v; r = rad(z); return (r * cos(th), r * sin(th), z)
    w = grid(fn, 120, 8, wrap=True, name='crown'); solid(w, 0.09); B.put(w, B.gold(0.36))
    band = [(0.70, -0.04), (0.81, -0.04), (0.85, 0.03), (0.86, 0.22), (0.83, 0.3), (0.72, 0.3)]
    B.put(B.lathe(band, 96), B.gold(0.26))
    iv = B.ivory(0.22)
    for k in range(P):
        th = -pi / 2 + 2 * pi * k / P; z = top(th) + 0.09; r = rad(z)
        B.put(B.sphere(0.15, (r * cos(th), r * sin(th), z)), iv)
    fin('crown', (15, 6, 0))

# ── 자물쇠 ────────────────────────────────────────────────────────────────
def lock():
    B.reset(R, S); B.rig()
    B.put(B.extrude(B.rrect_pts(1.56, 1.22, 0.22), 0.56, 0.11, loc=(0, -0.42, 0)), B.gold(0.26))
    B.put(B.extrude(B.rrect_pts(1.2, 0.86, 0.14), 0.04, 0.015, holes=[B.rrect_pts(1.02, 0.68, 0.1)], loc=(0, -0.42, 0.29)), gold_m())
    sh = [(-0.44, 0.0, 0), (-0.44, 0.46, 0)] + [(x, y, 0) for (x, y) in arc(0, 0.46, 0.44, 180, 0, 24)] + [(0.44, 0.0, 0)]
    B.put(tube(sh, 0.125), B.steel(0.28))
    key = arc(0, -0.3, 0.15, -55, 235, 16) + [(-0.13, -0.68), (0.13, -0.68)]
    B.put(B.extrude(key, 0.06, 0.015, loc=(0, -0.02, 0.29)), B.lacquer())
    fin('lock', (78, -8, -20))

# ── 심장 ──────────────────────────────────────────────────────────────────
def heart_pts(n=96, s=1 / 16.5):
    pts = []
    for i in range(n):
        t = -2 * pi * i / n
        pts.append((16 * sin(t) ** 3 * s, (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t) + 2.5) * s))
    return pts

def heart():
    B.reset(R, S); B.rig()
    pts = heart_pts(); c = (0, 0.12)
    B.put(pillow(pts, c, 0.16, 0.1, 2.0), B.gold(0.24))
    ip = [q for q, o in zip(offset_pts(pts, 0.14), pts) if q[0] * o[0] > 1e-5 or abs(o[0]) < 1e-9 and q[1] > 0]   # 끝에서 서로 넘어간 점은 버린다
    e = pillow(ip, c, 0.36, 0.0, 2.2, 14); e.location = (0, 0, 0.05); B.put(e, enamel())
    fin('heart', FLAT)

# ── 물방울 ────────────────────────────────────────────────────────────────
def drop():
    B.reset(R, 128); B.rig()
    col = (0.10, 0.36, 0.95, 1)
    B.area((0, 0.5, -3), 260, 3.0, col[:3], (0, 0, 0))
    prof = []
    for i in range(41):
        t = pi * i / 40; prof.append((max(0.0, 0.94 * sin(t) * cos(t / 2) ** 1.25), -cos(t) * 1.02))
    prof[0] = (0.0, -1.02); prof[-1] = (0.0, 1.02)
    m = B.mat('drop', col, 0.0, 0.04, Transmission_Weight=0.7, IOR=1.33, Coat_Weight=1.0, Coat_Roughness=0.03)
    b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Emission Color'].default_value = col; b.inputs['Emission Strength'].default_value = 0.55
    B.put(B.lathe(prof, 72), m)
    fin('drop', (-6, 10, 0))

# ── 모래시계 (차례) ───────────────────────────────────────────────────────
def tick():
    B.reset(R, 128); B.rig()
    g = B.gold(0.24)
    for z in (-1.0, 1.0):
        B.put(B.cyl(0.78, 0.17, (0, 0, z), bev=0.05, seg=3), g)
        B.put(B.cyl(0.6, 0.1, (0, 0, z * 0.9), bev=0.03), B.gold_hi(0.3))
    for x in (-0.64, 0.64): B.put(B.cyl(0.085, 1.9, (x, 0, 0), verts=24), g)
    gp = [(0.0, -0.88), (0.46, -0.88), (0.55, -0.74), (0.5, -0.45), (0.22, -0.13), (0.1, 0.0), (0.22, 0.13), (0.5, 0.45), (0.55, 0.74), (0.46, 0.88), (0.0, 0.88)]
    o = B.lathe(gp, 48); solid(o, 0.04, -1); B.subsurf(o, 2); B.put(o, glass2())
    sand = B.mat('sand', (0.92, 0.86, 0.70, 1), 0.0, 0.7)
    B.put(B.lathe([(0.0, -0.84), (0.44, -0.84), (0.5, -0.72), (0.46, -0.52), (0.0, -0.28)], 48), sand)
    B.put(B.lathe([(0.0, 0.0), (0.06, 0.03), (0.2, 0.17), (0.4, 0.4), (0.0, 0.4)], 48), sand)
    fin('tick', (12, 8, 0))

# ── 주머니 (소지품) ───────────────────────────────────────────────────────
def bag():
    B.reset(R, S); B.rig()
    prof = [(0.03, -0.98, 0), (0.5, -0.97, 0), (0.84, -0.78, 0), (0.99, -0.4, 0), (0.92, 0.0, 0.02), (0.68, 0.36, 0.06), (0.42, 0.6, 0.12),
            (0.3, 0.72, 0.15), (0.36, 0.84, 0.17), (0.52, 0.98, 0.19), (0.6, 1.1, 0.19)]
    n = len(prof) - 1
    def fn(u, v):
        r, z, gt = prof[round(v * n)]; th = 2 * pi * u; r *= 1 + gt * cos(9 * th); return (r * cos(th), 0.82 * r * sin(th), z)
    o = grid(fn, 108, n, wrap=True, name='bag'); solid(o, 0.06, -1); B.subsurf(o, 2)
    B.put(o, B.mat('leather', (0.028, 0.027, 0.03, 1), 0.0, 0.42, Sheen_Weight=0.4, Coat_Weight=0.25, Coat_Roughness=0.3))
    g = B.gold(0.26)
    t = B.torus(0.34, 0.075, (0, 0, 0.72)); t.scale = (1, 0.82, 1); B.put(t, g)
    for sx in (-1, 1):
        pts = [(sx * 0.06, -0.3, 0.72)] + [(sx * (0.06 + 0.26 * k / 8), -0.3 - 0.36 * sin(pi / 2 * k / 8), 0.72 - 0.5 * (k / 8) ** 1.4) for k in range(1, 9)]
        B.put(tube(pts, 0.06), g); B.put(B.sphere(0.115, pts[-1]), B.gold_hi(0.22))
    d = B.extrude([(0, 0.3), (-0.24, 0), (0, -0.3), (0.24, 0)], 0.12, 0.04, loc=(0, -0.775, -0.06), rot=(radians(68), 0, 0)); B.put(d, g)
    fin('bag', (12, -6, 0))

# ── 두루마리 ──────────────────────────────────────────────────────────────
def scroll():
    B.reset(R, S); B.rig()
    pp = paper(); g = B.gold(0.24)
    sh = grid(lambda u, v: (-0.64 + 1.28 * u, -0.82 + 1.64 * v, 0.06 * cos(pi * (u - 0.5))), 12, 8, name='sheet'); solid(sh, 0.05); B.subsurf(sh, 1); B.put(sh, pp)
    for y in (-0.86, 0.86):
        B.put(B.cyl(0.19, 1.42, (0, y, 0.13), (0, pi / 2, 0), bev=0.03), pp)
        for sx in (-1, 1):
            B.put(B.cyl(0.14, 0.16, (sx * 0.78, y, 0.13), (0, pi / 2, 0), bev=0.03), g)
            B.put(B.sphere(0.16, (sx * 0.92, y, 0.13)), g)
    for y, w in ((0.42, 0.86), (0.18, 0.86)): B.put(B.box((w, 0.12, 0.04), (0, y, 0.09), bev=0.015), g)
    B.put(B.cyl(0.27, 0.1, (0.0, -0.3, 0.1), bev=0.04, seg=4), B.wax())
    s = B.facet_star(4, 0.17, 0.06, 0.05, 0.0); s.location = (0.0, -0.3, 0.15); B.put(s, B.wax(), smooth=False)
    fin('scroll', FLAT)

# ── 지도 (세 번 접은 것) ──────────────────────────────────────────────────
def map_():
    B.reset(R, S); B.rig()
    xs = [-1.14, -0.38, 0.38, 1.14]; zs = [0.0, 0.4, 0.0, 0.4]; hy = 0.8
    verts = []; faces = []
    for i in range(4): verts += [(xs[i], -hy, zs[i]), (xs[i], hy, zs[i])]
    for i in range(3): faces.append((2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1))
    o = mesh(verts, faces, 'map'); solid(o, 0.06); B.bevel(o, 0.012, 2, 0.2); B.put(o, paper(), smooth=False)
    def on(x):
        i = 0 if x < xs[1] else (1 if x < xs[2] else 2); sl = (zs[i + 1] - zs[i]) / (xs[i + 1] - xs[i])
        return zs[i] + sl * (x - xs[i]), -math.atan(sl)
    g = B.gold(0.26)
    route = [(-0.82, -0.46), (-0.55, -0.3), (-0.22, -0.28), (0.08, -0.12), (0.3, 0.12)]
    for (x, y) in route:
        z, a = on(x); B.put(B.cyl(0.085, 0.05, (x, y, z + 0.04), (0, a, 0), verts=24, bev=0.015), g)
    x, y = 0.72, 0.34; z, a = on(x)
    for q in (45, -45): B.put(B.box((0.48, 0.13, 0.05), (x, y, z + 0.045), (0, a, radians(q)), bev=0.015), B.wax())
    x, y = -0.74, 0.36; z, a = on(x)
    B.put(B.extrude(B.star_pts(4, 0.3, 0.1), 0.06, 0.02, loc=(x, y, z + 0.04), rot=(0, a, 0)), g)
    fin('map', (70, -8, -8))

# ── 깃발 (부대) ───────────────────────────────────────────────────────────
def party():
    B.reset(R, S); B.rig()
    g = B.gold(0.24); px = -0.86
    B.put(B.cyl(0.085, 2.1, (px, 0, 0.0), verts=24), g)
    B.put(B.sphere(0.15, (px, 0, 1.12)), B.gold_hi(0.2)); B.put(B.cyl(0.12, 0.1, (px, 0, -1.05), bev=0.03), g)
    nu, nv = 40, 14; L, H = 1.95, 1.3
    def fn(u, v):
        ln = L - 0.44 * (1 - abs(2 * v - 1)) ** 1.0; x = px + 0.03 + u * ln
        y = 0.17 * sin(2 * pi * 1.1 * u - 0.5) * min(1.0, u * 3.5) - 0.02
        z = 1.0 - (1 - v) * H - 0.13 * u + 0.05 * sin(2 * pi * 1.1 * u + 1.0) * u
        return (x, y, z)
    c = grid(fn, nu, nv, name='cloth'); solid(c, 0.055); B.subsurf(c, 1)
    c.data.materials.append(B.ivory(0.45)); c.data.materials.append(g)
    for p in c.data.polygons:
        j = p.index % nv; p.use_smooth = True; p.material_index = 1 if (j < 2 or j >= nv - 2) else 0
    u0, v0 = 0.36, 0.5; x, y, z = fn(u0, v0)
    x2, y2, z2 = fn(u0 + 0.05, v0); x1, y1, z1 = fn(u0 - 0.05, v0); th = math.atan2(y2 - y1, x2 - x1)     # 천의 물결을 따라 붙인다
    B.put(B.extrude([(0, 0.3), (-0.23, 0), (0, -0.3), (0.23, 0)], 0.06, 0.02, loc=(x + 0.08 * sin(th), y - 0.08 * cos(th), z), rot=(radians(90), 0, th)), B.lacquer())
    fin('party', (0, 6, -10))

# ── 가문 방패 ─────────────────────────────────────────────────────────────
def shield_pts(d=0.0, hw=0.86, top=1.0, sh=0.25, tip=-1.1, cr=0.08):
    cx = (hw ** 2 - (sh - tip) ** 2) / (2 * hw); rr = hw - cx - d; a = -math.degrees(math.acos(-cx / rr)); cr = max(0.02, cr - d); hw -= d; top -= d
    return arc(cx, sh, rr, a, 0, 20) + arc(hw - cr, top - cr, cr, 0, 90, 4) + arc(-hw + cr, top - cr, cr, 90, 180, 4) + arc(-cx, sh, rr, 180, 180 - a, 20)[:-1]

def house():
    B.reset(R, S); B.rig()
    B.put(B.extrude(shield_pts(), 0.26, 0.07, holes=[shield_pts(0.17)]), B.gold(0.24))
    f = pillow(shield_pts(0.13), (0, 0.1), 0.13, 0.08, 2.4); B.put(f, B.lacquer(0.18))
    ch = [(-0.5, 0.2), (0, 0.6), (0.5, 0.2), (0.5, -0.06), (0, 0.34), (-0.5, -0.06)]
    B.put(B.extrude(ch, 0.08, 0.02, loc=(0, 0.06, 0.13)), B.ivory(0.3))
    s = B.facet_star(5, 0.29, 0.125, 0.06, 0.0); s.location = (0, -0.38, 0.125); B.put(s, B.gold_hi(0.2), smooth=False)
    fin('house', (75, -10, -8))

JOBS = {'ticket': ticket, 'herb': herb, 'potion': potion, 'crown': crown, 'lock': lock, 'heart': heart, 'drop': drop, 'tick': tick,
        'bag': bag, 'scroll': scroll, 'map': map_, 'party': party, 'house': house,
        'it_mana': lambda: herb('it_mana', (0.012, 0.07, 0.36, 1), (0.04, 0.2, 0.62, 1), (0.03, 0.12, 0.42, 1)),
        'it_endo': lambda: herb('it_endo', (0.42, 0.26, 0.012, 1), (0.72, 0.5, 0.05, 1), (0.5, 0.33, 0.03, 1))}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k)
