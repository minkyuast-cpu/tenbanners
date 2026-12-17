# 4.4.0 3D 아이콘 4: 들판 소모품 · 해골 · 큰 장면 조각(우편 · 보물 상자 · 월계관)   (python icons_d.py <out dir> [이름 …])
#   소모품과 해골은 ic_<이름>.png (320), 큰 조각은 set_<이름>.png (512). 모두 투명 배경.
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import bpy, bmesh
from mathutils import Vector, Matrix
OUT = sys.argv[1]; ONLY = set(sys.argv[2:])
R = 320; RS = 512
PI = math.pi
EL, AZ = 20, -22                                  # 서 있는 물건을 보는 눈높이와 옆 돌림 (이 묶음 모두 같게)
rad = math.radians

# ───────── 이 묶음에서만 쓰는 도우미 ─────────
def span(cam):
    """카메라 화면에서 모든 메시가 차지하는 범위 (x0, x1, y0, y1). 이름이 _ 로 시작하면 뺀다."""
    bpy.context.view_layer.update()
    m3 = cam.matrix_world.to_3x3(); rv = m3.col[0].copy(); uv = m3.col[1].copy()
    dg = bpy.context.evaluated_depsgraph_get(); xs = []; ys = []
    for o in bpy.context.scene.objects:
        if o.type != 'MESH' or o.name.startswith('_'): continue
        ev = o.evaluated_get(dg); me = ev.to_mesh(); M = ev.matrix_world
        for v in me.vertices:
            p = M @ v.co; xs.append(p.dot(rv)); ys.append(p.dot(uv))
        ev.to_mesh_clear()
    return (min(xs), max(xs), min(ys), max(ys))

def fit(elev=EL, azim=AZ, fill=0.86, also=None):
    """모든 메시가 화면의 fill 만큼 차고 한가운데에 오도록 직교 카메라를 맞춘다. also: 함께 담을 다른 범위 (두 그림의 자리를 맞출 때)"""
    cam = B.cam_ortho(2.6, elev, azim); b = span(cam)
    if also: b = (min(b[0], also[0]), max(b[1], also[1]), min(b[2], also[2]), max(b[3], also[3]))
    m3 = cam.matrix_world.to_3x3(); rv = m3.col[0].copy(); uv = m3.col[1].copy()
    cx = (b[0] + b[1]) / 2; cy = (b[2] + b[3]) / 2
    cam.location += rv * (cx - cam.location.dot(rv)) + uv * (cy - cam.location.dot(uv))
    cam.data.ortho_scale = max(b[1] - b[0], b[3] - b[2]) / fill
    return cam

def tube(pts, radii, seg=28, name='tube', cap=True):
    """점들을 따라가는 굵기가 변하는 대롱"""
    P = [Vector(p) for p in pts]; n = len(P)
    if not hasattr(radii, '__len__'): radii = [radii] * n
    T = [(P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized() for i in range(n)]
    ref = Vector((0, 1, 0)) if abs(T[0].y) < 0.9 else Vector((1, 0, 0))
    N = (ref - T[0] * ref.dot(T[0])).normalized()
    bm = bmesh.new(); rings = []
    for i in range(n):
        N = (N - T[i] * N.dot(T[i])).normalized(); Bn = T[i].cross(N)
        rings.append([bm.verts.new(P[i] + (N * math.cos(2 * PI * k / seg) + Bn * math.sin(2 * PI * k / seg)) * radii[i]) for k in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for k in range(seg):
            j = (k + 1) % seg; bm.faces.new((a[k], a[j], b[j], b[k]))
    if cap: bm.faces.new(rings[0]); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = B.obj(name, me)
    for p in me.polygons: p.use_smooth = True
    return o

def aim(o, d):
    """물체의 +Z 를 d 방향으로"""
    o.rotation_euler = Vector(d).to_track_quat('Z', 'Y').to_euler(); return o

def drop(h=1.0, w=0.4, bend=0.0, loc=(0, 0, 0), m=1.3, rings=30, steps=40, name='drop'):
    """불꽃 한 갈래: 아래가 둥글고 위가 뾰족한 물방울. bend 만큼 끝이 옆으로 휜다."""
    prof = []
    for i in range(rings + 1):
        t = PI * (1 - i / rings); prof.append((max(0.0, w * 1.38 * math.sin(t) * math.sin(t / 2) ** m), h * (math.cos(t) + 1) / 2))
    o = B.lathe(prof, steps, name=name)
    for v in o.data.vertices: v.co.x += bend * h * (v.co.z / h) ** 2
    o.location = loc; return o

def fire_mat(core=(1.0, 0.4, 0.035, 1), mid=(1.0, 0.2, 0.02, 1), edge=(0.7, 0.06, 0.01, 1), strength=1.2):
    """불꽃: 정면은 노랗고 가장자리로 갈수록 붉다 (제 빛을 낸다)"""
    m = bpy.data.materials.new('fire'); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != 'OUTPUT_MATERIAL': nt.nodes.remove(n)
    out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.45
    cr = nt.nodes.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements
    e[0].position = 0.08; e[0].color = core; e[1].position = 0.95; e[1].color = edge; a = e.new(0.55); a.color = mid
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = strength
    nt.links.new(lw.outputs['Facing'], cr.inputs[0]); nt.links.new(cr.outputs[0], em.inputs['Color']); nt.links.new(em.outputs[0], out.inputs['Surface'])
    return m

def gold2(): return B.gold(0.2, (0.86, 0.66, 0.34, 1))                     # 밝은 쪽 금 (하얗게 뜨지 않게 따뜻한 빛)

def fire_in(): return fire_mat((1.0, 0.82, 0.32, 1), (1.0, 0.6, 0.1, 1), (1.0, 0.36, 0.04, 1), 1.3)   # 노란 속불

def glow(loc, energy, col, r=0.3):
    """물건 안에서 나오는 빛 (불 · 보물)"""
    d = bpy.data.lights.new('g', 'POINT'); d.energy = energy; d.color = col; d.shadow_soft_size = r
    o = bpy.data.objects.new('g', d); bpy.context.scene.collection.objects.link(o); o.location = loc; return o

def carve(o, cutters, dark):
    """o 에서 cutters 를 파내고, 파인 속은 dark 재질이 된다 (파는 물체의 재질이 옮겨 온다)"""
    for c in cutters:
        B.put(c, dark, smooth=False)
        md = o.modifiers.new('cut', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = c; md.solver = 'EXACT'; md.material_mode = 'TRANSFER'
        B.active(o); bpy.ops.object.modifier_apply(modifier=md.name)
    for c in cutters: bpy.data.objects.remove(c)
    return o

def leaf(L=0.42, w=0.1, h=0.05, n=10, name='leaf'):
    """월계수 잎: +X 로 뻗고 가운데 능선이 솟은 깎은 잎"""
    bm = bmesh.new(); st = []
    for i in range(n + 1):
        t = i / n; s = math.sin(PI * t ** 0.8); x = L * t
        if i == 0 or i == n: v = bm.verts.new((x, 0, 0)); st.append((v, v, v, v))
        else:
            ww = w * s ** 0.85; st.append((bm.verts.new((x, 0, h * s ** 0.7)), bm.verts.new((x, ww, 0)), bm.verts.new((x, -ww, 0)), bm.verts.new((x, 0, -h * 0.5 * s ** 0.7))))
    def face(*vs):
        f = []
        for v in vs:
            if v not in f: f.append(v)
        if len(f) >= 3: bm.faces.new(f)
    for a, b in zip(st, st[1:]):
        face(a[0], a[1], b[1], b[0]); face(a[0], b[0], b[2], a[2]); face(a[3], b[3], b[1], a[1]); face(a[3], a[2], b[2], b[3])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return B.obj(name, me)

def apply_scale(o):
    B.active(o); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True); return o

def done(name, big=False, **kw):
    fit(**kw); B.render(OUT + '/' + ('set_' if big else 'ic_') + name + '.png')

# ───────── 들판 소모품 ─────────
def it_camp():
    B.reset(R, 112); B.rig()
    wood = B.mat('wood', (0.085, 0.045, 0.026, 1), 0, 0.5, Coat_Weight=0.3, Coat_Roughness=0.3); cut = B.mat('cut', (0.86, 0.72, 0.5, 1), 0, 0.5)
    for (ang, y) in ((20, -0.16), (-20, 0.2)):                               # 엇갈린 통나무 둘
        a = rad(ang); d = Vector((math.cos(a), 0, math.sin(a)))
        lg = B.cyl(0.25, 2.5, (0, y, -0.72), verts=40, bev=0.03); aim(lg, d); B.put(lg, wood)
        for s in (-1, 1):
            c = B.cyl(0.2, 0.03, Vector((0, y, -0.72)) + d * (1.25 * s), verts=40); aim(c, d); B.put(c, cut)
            B.put(aim(B.torus(0.2, 0.035, Vector((0, y, -0.72)) + d * (1.25 * s)), d), B.gold(0.3))
    f = fire_mat()
    B.put(drop(2.0, 0.6, 0.12, (0.0, 0.05, -0.75), 1.4), f)                  # 큰 불꽃
    B.put(drop(1.2, 0.38, -0.26, (-0.5, 0.0, -0.7), 1.3), f)
    B.put(drop(1.0, 0.34, 0.3, (0.54, 0.0, -0.7), 1.3), f)
    B.put(drop(1.1, 0.34, 0.1, (0.02, -0.36, -0.55), 1.4), fire_in())        # 속불
    glow((0, -0.9, -0.2), 40, (1.0, 0.5, 0.15))
    done('it_camp', elev=14, azim=-14)

def it_smoke():
    B.reset(R, 112); B.rig()
    puff = B.mat('puff', (0.4, 0.4, 0.44, 1), 0, 0.75, Sheen_Weight=0.5)
    for (x, y, z, r) in ((0.0, 0.0, 0.5, 0.66), (-0.7, 0.05, 0.3, 0.5), (0.72, 0.05, 0.32, 0.52), (-0.32, 0.1, 0.98, 0.46), (0.38, 0.1, 0.92, 0.42), (0.05, -0.38, 0.22, 0.4)):
        B.put(B.sphere(r, (x, y, z)), puff)
    B.put(B.sphere(0.56, (0.0, -0.1, -0.78)), B.lacquer(0.2))                 # 검은 연막탄
    B.put(B.torus(0.555, 0.06, (0.0, -0.1, -0.84)), B.gold(0.26))
    B.put(B.cyl(0.24, 0.22, (0.0, -0.1, -0.26), bev=0.03), B.gold(0.26))
    done('it_smoke', elev=14)

def it_drum():
    B.reset(R, 112); B.rig()
    g = B.gold(0.26)
    body = B.lathe([(0, -0.72), (0.8, -0.72), (0.93, -0.42), (0.99, 0.0), (0.93, 0.42), (0.8, 0.72), (0, 0.72)]); B.subsurf(body, 1); B.put(body, B.lacquer(0.2))
    B.put(B.cyl(0.8, 0.12, (0, 0, 0.74), bev=0.03), B.ivory(0.4))            # 북면
    for z in (-0.7, 0.7): B.put(B.torus(0.83, 0.085, (0, 0, z)), g)
    for i in range(10):                                                       # 징
        a = 2 * PI * i / 10 + 0.2
        for z in (-0.42, 0.42): B.put(B.sphere(0.085, (0.955 * math.cos(a), 0.955 * math.sin(a), z), seg=20), gold2())
    for s in (-1, 1):                                                         # 북채 둘
        p0 = Vector((0.22 * s, -0.5, 0.92)); p1 = Vector((-0.62 * s, 0.5, 1.3))
        B.put(tube([p0, p1], [0.085, 0.07], 20), B.ivory(0.3)); B.put(B.sphere(0.17, p0, seg=24), g)
    done('it_drum', elev=30)

def it_hush():
    B.reset(R, 112); B.rig()
    prof = [(0, -0.85), (0.45, -0.85), (0.8, -0.66), (0.97, -0.22), (0.86, 0.24), (0.5, 0.6), (0.3, 0.74), (0.28, 0.84), (0.42, 1.0), (0.6, 1.14), (0.5, 1.12), (0.2, 0.9), (0, 0.9)]
    o = B.lathe(prof, 64)
    for v in o.data.vertices:                                                 # 목 위쪽의 주름
        a = math.atan2(v.co.y, v.co.x); k = max(0.0, min(1.0, (v.co.z + 0.1) / 0.9)); f = 1 + 0.09 * k * math.sin(8 * a)
        v.co.x *= f; v.co.y *= f
    B.subsurf(o, 1); B.put(o, B.mat('sack', (0.055, 0.053, 0.06, 1), 0, 0.36, Coat_Weight=0.5, Coat_Roughness=0.25, Sheen_Weight=0.5))
    g = B.gold(0.26)
    B.put(B.torus(0.33, 0.085, (0, 0, 0.78)), g)                              # 금 끈
    ca = rad(AZ); fr = Vector((math.sin(ca), -math.cos(ca), 0)); sd = Vector((math.cos(ca), math.sin(ca), 0))
    for s in (-1, 1):                                                         # 늘어진 끈과 구슬
        p = [Vector((0, 0, 0.78)) + fr * 0.36 + sd * 0.05 * s, Vector((0, 0, 0.5)) + fr * 0.66 + sd * 0.2 * s, Vector((0, 0, 0.2)) + fr * 0.9 + sd * 0.34 * s]
        B.put(tube(p, 0.06, 16), g); B.put(B.sphere(0.13, p[-1], seg=24), gold2())
    tag = B.extrude(B.rrect_pts(0.72, 0.24, 0.11), 0.08, 0.03); tag.location = Vector((0, 0, -0.34)) + fr * 0.93; tag.rotation_euler = (rad(90), 0, ca); B.put(tag, B.ivory())   # 조용함의 줄 표시
    done('it_hush')

def it_flag():
    B.reset(R, 112); B.rig()
    g = B.gold(0.26); px = -0.8
    B.put(B.cyl(0.1, 2.4, (px, 0, -0.05), verts=32), g)                     # 깃대
    B.put(B.sphere(0.22, (px, 0, 1.27)), gold2())
    B.put(B.cyl(0.14, 0.1, (px, 0, 1.05), bev=0.02), g)
    B.put(B.cyl(0.5, 0.2, (px, 0, -1.25), bev=0.04), B.lacquer(0.2)); B.put(B.torus(0.5, 0.065, (px, 0, -1.2)), g)
    W, H, nx, nz = 1.75, 1.08, 28, 12; z0 = -0.02                             # 제비꼬리 깃발
    bm = bmesh.new(); grid = []
    for j in range(nz + 1):
        v = j / nz; xr = W - 0.5 * (1 - abs(2 * v - 1)); row = []
        for i in range(nx + 1):
            u = i / nx; row.append(bm.verts.new((px + 0.06 + u * xr, 0.17 * u ** 0.7 * math.sin(u * 2 * PI * 1.15 + v * 0.8), z0 + v * H - 0.1 * u * u)))
        grid.append(row)
    for j in range(nz):
        for i in range(nx): bm.faces.new((grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('cloth'); bm.to_mesh(me); bm.free(); o = B.obj('cloth', me)
    md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = 0.07; md.offset = 0; B.subsurf(o, 1)
    B.put(o, B.mat('cloth', (0.5, 0.016, 0.04, 1), 0, 0.5, Sheen_Weight=0.5, Coat_Weight=0.2, Coat_Roughness=0.4))
    for v in (0.0, 1.0):                                                      # 위아래 금 선
        pts = [(px + 0.06 + (i / nx) * W, 0.17 * (i / nx) ** 0.7 * math.sin((i / nx) * 2 * PI * 1.15 + v * 0.8) , z0 + v * H - 0.1 * (i / nx) ** 2) for i in range(nx + 1)]
        B.put(tube(pts, 0.05, 12), g)
    done('it_flag', elev=10, azim=-12)

def it_salve():
    B.reset(R, 112); B.rig()
    g = B.gold(0.26)
    jar = B.lathe([(0, -0.8), (0.7, -0.8), (0.95, -0.58), (1.03, -0.15), (0.95, 0.22), (0.8, 0.38), (0, 0.38)]); B.subsurf(jar, 1); B.put(jar, B.ivory())
    B.put(B.cyl(0.84, 0.16, (0, 0, 0.44), bev=0.035), g)                      # 금 띠
    lid = B.lathe([(0, 0.5), (0.9, 0.5), (0.93, 0.56), (0.93, 0.76), (0.82, 0.88), (0.45, 0.95), (0, 0.97)]); B.subsurf(lid, 1); B.put(lid, B.lacquer(0.18))
    B.put(B.torus(0.93, 0.04, (0, 0, 0.56)), g)
    B.put(B.sphere(0.19, (0, 0, 1.04)), gold2())
    ca = rad(AZ); fr = Vector((math.sin(ca), -math.cos(ca), 0))               # 앞의 금 더하기표 (약)
    for sz in ((0.56, 0.2), (0.2, 0.56)):
        p = B.extrude(B.rrect_pts(sz[0], sz[1], 0.05), 0.12, 0.03); p.location = Vector((0, 0, -0.2)) + fr * 0.99; p.rotation_euler = (rad(90), 0, ca); B.put(p, g)
    done('it_salve', elev=24)

def it_horn():
    B.reset(R, 112); B.rig()
    g = B.gold(0.26); n = 48; pts = []; rr = []
    for i in range(n + 1):
        t = i / n; th = rad(205 + 160 * t); Rr = 1.0 + 0.1 * t
        pts.append((Rr * math.cos(th), -0.35 * t * t, Rr * math.sin(th))); rr.append(0.13 + 0.5 * t ** 1.35 + 0.1 * max(0, t - 0.9) / 0.1)
    B.put(tube(pts, rr, 40), B.mat('hornbone', (0.84, 0.78, 0.64, 1), 0, 0.3, Coat_Weight=0.6, Coat_Roughness=0.12))
    P = [Vector(p) for p in pts]
    def band(i, w, extra=0.035):
        d = (P[min(i + 1, n)] - P[max(i - 1, 0)]).normalized(); c = B.cyl(rr[i] + extra, w, P[i], verts=48, bev=0.02); aim(c, d); B.put(c, g); return d
    band(n // 2 - 4, 0.22); band(n - 6, 0.22); band(4, 0.26, 0.045)
    d = (P[n] - P[n - 1]).normalized()
    B.put(aim(B.torus(rr[n] - 0.01, 0.06, P[n]), d), g)                       # 나팔 끝 금 테와 어두운 속
    B.put(aim(B.cyl(rr[n] - 0.03, 0.02, P[n] + d * 0.012, verts=48), d), B.mat('hollow', (0.012, 0.009, 0.007, 1), 0, 0.9, Specular_IOR_Level=0.0))
    B.put(B.sphere(0.19, P[0], seg=24), gold2())                       # 부는 쪽
    e = B.parent_all(); e.rotation_euler = (0, rad(-30), 0)
    done('it_horn', elev=6, azim=-10)

def it_ward():
    B.reset(R, 112); B.rig()
    g = B.gold(0.26)
    def shape(k):
        w, top, sh, tip = 0.66 * k, 0.98 * k, -0.62 * k - (1 - k) * 0.1, -1.08 * k
        return [(-w, top), (w, top), (w, sh), (0, tip), (-w, sh)]
    B.put(B.extrude(shape(1.0), 0.18, 0.045), B.ivory())                      # 패
    fr = B.extrude(shape(0.88), 0.07, 0.025, holes=[shape(0.72)], loc=(0, -0.04, 0.09)); B.put(fr, g)
    d = B.facet_star(4, 0.3, 0.15, 0.09, 0.0); d.location = (0, -0.04, 0.09); B.put(d, gold2(), smooth=False)   # 가운데 표
    for y in (0.5, -0.5): B.put(B.extrude(B.rrect_pts(0.42 if y > 0 else 0.3, 0.12, 0.05), 0.08, 0.025, loc=(0, y - 0.04, 0.09)), g)
    B.put(B.torus(0.17, 0.06, (0, 1.12, 0), (0, 0, 0)), g)                    # 고리와 붉은 매듭
    B.put(B.sphere(0.15, (0, 1.36, 0), (1, 1, 0.8)), B.wax((0.5, 0.016, 0.04, 1)))
    e = B.parent_all(); e.rotation_euler = (rad(68), rad(-16), 0)
    done('it_ward', elev=0, azim=0)

def it_firepot():
    B.reset(R, 112); B.rig()
    g = B.gold(0.26)
    pot = B.lathe([(0, -0.9), (0.45, -0.9), (0.85, -0.66), (1.04, -0.18), (0.96, 0.28), (0.66, 0.6), (0.52, 0.7), (0.52, 0.8), (0.66, 0.9), (0.66, 0.97), (0.5, 0.97), (0.5, 0.86), (0, 0.86)])
    B.subsurf(pot, 1); B.put(pot, B.mat('clay', (0.022, 0.02, 0.022, 1), 0, 0.3, Coat_Weight=0.8, Coat_Roughness=0.15))
    B.put(B.torus(0.56, 0.075, (0, 0, 0.72)), g)                              # 목의 금 고리
    B.put(B.torus(1.045, 0.05, (0, 0, -0.16)), g)                             # 배의 금 띠
    B.put(B.cyl(0.5, 0.04, (0, 0, 0.9), verts=48), B.emit((1.0, 0.36, 0.04, 1), 1.6))   # 불씨
    f = fire_mat()
    B.put(drop(1.15, 0.4, 0.16, (0.02, 0, 0.8), 1.5), f)
    B.put(drop(0.62, 0.24, -0.3, (-0.26, -0.02, 0.84), 1.3), f)
    B.put(drop(0.6, 0.2, 0.08, (0.04, -0.22, 0.88), 1.4), fire_in())
    glow((0, -0.5, 1.35), 25, (1.0, 0.45, 0.1))
    done('it_firepot', elev=22)

def skull():
    B.reset(R, 112); B.rig()
    iv = B.ivory(0.34); dark = B.mat('socket', (0.006, 0.006, 0.008, 1), 0, 0.9)
    cr = B.sphere(1.0, (0, 0, 0.24), (1.0, 1.04, 0.9), 64); apply_scale(cr); B.put(cr, iv)          # 머리통
    cuts = []
    for s in (-1, 1):                                                         # 눈구멍
        c = B.sphere(0.3, (0.39 * s, -0.9, 0.06), (1.0, 1.0, 1.12), 40); c.rotation_euler = (0, rad(-12 * s), 0); apply_scale(c); cuts.append(c)
    def nose(): return B.cyl(0.18, 0.7, (0, -0.95, -0.38), (rad(90), 0, 0), 3)     # 코 (세모)
    carve(cr, cuts + [nose()], dark)
    jaw = B.box((1.6, 1.3, 1.16), (0, -0.36, -0.62)); B.subsurf(jaw, 3); B.active(jaw); bpy.ops.object.modifier_apply(modifier='sub'); B.put(jaw, iv)   # 광대와 윗턱
    cuts = [nose()]
    for x in (-0.19, 0.19): cuts.append(B.box((0.1, 0.6, 0.44), (x, -0.85, -1.1)))     # 이 사이
    carve(jaw, cuts, dark)
    e = B.parent_all(); e.rotation_euler = (rad(-6), 0, rad(-20))
    done('skull', elev=8, azim=0)

# ───────── 큰 장면 조각 ─────────
def set_mail():
    B.reset(RS, 128); B.rig()
    g = B.gold(0.26); W, H = 2.3, 1.56
    paper = B.mat('paper', (0.8, 0.75, 0.64, 1), 0, 0.5, Coat_Weight=0.25, Coat_Roughness=0.3)
    B.put(B.extrude(B.rrect_pts(W, H, 0.08), 0.16, 0.04), paper)               # 봉투
    B.put(B.extrude([(-W / 2 + 0.05, -H / 2 + 0.05), (W / 2 - 0.05, -H / 2 + 0.05), (0.0, 0.02)], 0.05, 0.02, loc=(0, 0, 0.085)), paper)   # 아래 접힌 곳
    tip = (0.0, -0.2); a = (-W / 2 + 0.04, H / 2 - 0.04); b = (W / 2 - 0.04, H / 2 - 0.04)
    B.put(B.extrude([a, b, (0.1, tip[1] + 0.03), (0.0, tip[1]), (-0.1, tip[1] + 0.03)], 0.07, 0.028, loc=(0, 0, 0.12)), B.mat('paper2', (0.86, 0.81, 0.7, 1), 0, 0.45, Coat_Weight=0.3, Coat_Roughness=0.3))   # 덮개
    for p in (a, b): B.put(tube([(p[0], p[1], 0.155), (tip[0], tip[1] + 0.02, 0.155)], 0.024, 12), g)    # 덮개 금 선
    wx = B.wax((0.3, 0.008, 0.022, 1)); c = (0.0, tip[1])
    blob = [(c[0] + 0.4 * (1 + 0.07 * math.sin(5 * t + 1.0) + 0.05 * math.sin(3 * t + 2.0)) * math.cos(t), c[1] + 0.4 * (1 + 0.07 * math.sin(5 * t + 1.0) + 0.05 * math.sin(3 * t + 2.0)) * math.sin(t)) for t in [2 * PI * i / 72 for i in range(72)]]
    B.put(B.extrude(blob, 0.14, 0.06, loc=(0, 0, 0.2), smooth=True), wx)      # 붉은 밀랍
    B.put(B.cyl(0.25, 0.06, (c[0], c[1], 0.28), bev=0.02), wx)
    B.put(B.torus(0.25, 0.034, (c[0], c[1], 0.3)), g)                         # 금 도장 테
    s = B.facet_star(4, 0.17, 0.065, 0.05, 0.0); s.location = (c[0], c[1], 0.31); B.put(s, gold2(), smooth=False)
    e = B.parent_all(); e.rotation_euler = (rad(64), rad(-10), 0)
    done('mail', True, elev=0, azim=0)

def set_chest(opened=False):
    B.reset(RS, 128); B.rig()
    g = B.gold(0.26); gh = gold2(); lac = B.lacquer(0.18)
    W, D, H, HL = 2.2, 1.4, 0.95, 0.62
    def rect(w, d): return [(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)]
    B.put(B.extrude(rect(W, D), H, 0.04, holes=[rect(W - 0.24, D - 0.24)], loc=(0, 0, H / 2)), lac)      # 몸통 (속이 빈)
    B.put(B.box((W - 0.1, D - 0.1, 0.1), (0, 0, 0.06)), lac)
    B.put(B.extrude(rect(W + 0.07, D + 0.07), 0.13, 0.03, holes=[rect(W - 0.2, D - 0.2)], loc=(0, 0, H - 0.07)), g)   # 몸통 위 금 테
    B.put(B.extrude(rect(W + 0.07, D + 0.07), 0.14, 0.03, holes=[rect(W - 0.2, D - 0.2)], loc=(0, 0, 0.07)), g)        # 바닥 금 테
    for x in (-0.62, 0.62): B.put(B.extrude(rect(0.24, D + 0.07), H - 0.1, 0.02, holes=[rect(0.5, D - 0.2)], loc=(x, 0, H / 2)), g)   # 몸통 금 띠 (앞뒤)
    for x in (-1, 1):
        for y in (-1, 1): B.put(B.sphere(0.13, (x * (W / 2 - 0.1), y * (D / 2 - 0.1), -0.02), seg=24), g)   # 발
    B.put(B.extrude(B.rrect_pts(0.42, 0.5, 0.1), 0.1, 0.03, loc=(0, -D / 2 - 0.03, H - 0.28), rot=(rad(90), 0, 0)), gold2())   # 자물쇠 판
    B.put(B.cyl(0.07, 0.05, (0, -D / 2 - 0.075, H - 0.26), (rad(90), 0, 0), 24), B.mat('key', (0.01, 0.008, 0.006, 1), 0, 0.6))
    B.put(B.box((0.06, 0.05, 0.16), (0, -D / 2 - 0.075, H - 0.36)), B.mat('key', (0.01, 0.008, 0.006, 1), 0, 0.6))
    # 뚜껑: 뒤쪽 위 모서리의 경첩에 매단다
    hinge = bpy.data.objects.new('hinge', None); bpy.context.scene.collection.objects.link(hinge); hinge.location = (0, D / 2, H)
    M = Matrix(((0, 0, 1), (1, 0, 0), (0, 1, 0)))                             # 곡선의 x → 세계 y, y → 세계 z, 두께(z) → 세계 x
    def arch(d, hl, n=28): return [(d / 2 * math.cos(PI * i / n), hl * math.sin(PI * i / n)) for i in range(n + 1)]
    lid = []
    def lidpart(o, m, loc):
        o.rotation_euler = M.to_euler(); o.location = loc; B.put(o, m); lid.append(o); return o
    lidpart(B.extrude(arch(D, HL), W, 0.04, smooth=True), lac, (0, 0, H))
    for x in (-0.62, 0.62): lidpart(B.extrude(arch(D + 0.07, HL + 0.035), 0.24, 0.02, smooth=True), g, (x, 0, H))
    for x in (-W / 2, W / 2): lidpart(B.extrude(arch(D + 0.07, HL + 0.035), 0.1, 0.02, smooth=True, holes=[arch(D - 0.3, HL - 0.15)]), g, (x, 0, H))   # 옆 끝 금 테
    r = B.extrude(rect(W + 0.07, D + 0.07), 0.1, 0.03, holes=[rect(W - 0.2, D - 0.2)], loc=(0, 0, H + 0.05)); B.put(r, g); lid.append(r)   # 뚜껑 아래 금 테
    hp = B.extrude(B.rrect_pts(0.26, 0.3, 0.06), 0.1, 0.03, loc=(0, -D / 2 - 0.07, H + 0.02), rot=(rad(90), 0, 0)); B.put(hp, g); lid.append(hp)   # 걸쇠
    for x in (-0.62, 0.62):                                                   # 띠 위의 징
        for a in (35, 90, 145):
            s = B.sphere(0.065, (x, -(D / 2 + 0.04) * math.cos(rad(a)), H + (HL + 0.04) * math.sin(rad(a))), seg=20); B.put(s, gh); lid.append(s)
    lining = B.box((W - 0.4, D - 0.4, 0.06), (0, 0, H - 0.06)); B.put(lining, B.mat('lining', (0.42, 0.2, 0.05, 1), 0.0, 0.6, Sheen_Weight=0.4)); lid.append(lining)   # 뚜껑 속
    bpy.context.view_layer.update()
    for o in lid: o.parent = hinge; o.matrix_parent_inverse = hinge.matrix_world.inverted()
    hinge.rotation_euler = (rad(-98), 0, 0); c0 = B.cam_ortho(2.6, 22, -28); both = span(c0); bpy.data.objects.remove(c0)   # 열린 모습의 범위
    hinge.rotation_euler = (0, 0, 0); c0 = B.cam_ortho(2.6, 22, -28); b2 = span(c0); bpy.data.objects.remove(c0)
    both = (min(both[0], b2[0]), max(both[1], b2[1]), min(both[2], b2[2]), max(both[3], b2[3]))                            # 닫힌 그림과 열린 그림이 같은 자리 · 같은 크기
    if opened:
        hinge.rotation_euler = (rad(-98), 0, 0)
        B.put(B.box((W - 0.22, D - 0.22, 0.04), (0, 0, H - 0.16)), B.emit((1.0, 0.55, 0.12, 1), 1.5))    # 속의 금빛
        B.put(B.extrude(rect(W - 0.33, D - 0.33), 0.3, 0.0, holes=[rect(W - 0.4, D - 0.4)], loc=(0, 0, H - 0.16)), B.mat('lining', (0.42, 0.2, 0.05, 1), 0.0, 0.6))   # 속 벽
        import random; rnd = random.Random(11); cg = B.gold(0.22, (0.9, 0.66, 0.28, 1))
        for i in range(22):                                                   # 금화 더미
            x = rnd.uniform(-0.82, 0.82); y = rnd.uniform(-0.44, 0.44); z = H - 0.12 + 0.2 * (1 - (x / 0.95) ** 2) * (1 - (y / 0.55) ** 2) + rnd.uniform(-0.02, 0.04)
            B.put(B.cyl(0.2, 0.055, (x, y, z), (rnd.uniform(-0.45, 0.45), rnd.uniform(-0.45, 0.45), 0), 32, bev=0.018), cg)
        glow((0, -0.25, H + 0.45), 45, (1.0, 0.7, 0.3), 0.4)
        glow((0, 0.3, H + 0.55), 30, (1.0, 0.7, 0.3), 0.4)
    done('chest_open' if opened else 'chest', True, elev=22, azim=-28, also=both)

def set_laurel():
    B.reset(880, 128); B.rig()      # 4.5.0: 결과 창에서 268px 로 크게 보이므로 880px 로 렌더
    g = B.gold(0.3, (0.76, 0.52, 0.18, 1)); gh = B.gold(0.27, (0.84, 0.6, 0.21, 1))                # 깎인 면이 하얗게 뜨지 않게 조금 거친 금
    R0 = 1.0
    for side in (-1, 1):
        def pos(phi): a = rad(-90 + side * phi); return Vector((R0 * math.cos(a), R0 * math.sin(a), 0))
        def tan(phi): a = rad(-90 + side * phi); return Vector((-math.sin(a) * side, math.cos(a) * side, 0))
        n = 40; ph = [-9 + (150 + 9) * i / n for i in range(n + 1)]
        B.put(tube([pos(p) + Vector((0, 0, -0.02 if side < 0 or p > 0 else 0.03)) for p in ph], [0.05 - 0.022 * i / n for i in range(n + 1)], 14), g)   # 줄기
        K = 9
        for k in range(K + 1):
            phi = 12 + k * 15.2; t = k / K; L = 0.5 - 0.12 * t
            base = pos(phi); tg = tan(phi); ang = math.atan2(tg.y, tg.x)
            for io in ((1, -1) if k < K else (0,)):                           # 바깥 잎 · 안쪽 잎 (맨 끝은 하나)
                lf = leaf(L * (1.0 if io >= 0 else 0.86), 0.105 - 0.02 * t, 0.06)
                out = -side * io                                              # 바깥쪽으로 벌어지는 방향 (z 돌림의 부호)
                lf.rotation_euler = (rad(14) * io * side, rad(-6), ang + rad(40) * out)
                lf.location = base + Vector((0, 0, 0.03)); B.put(lf, gh if io >= 0 else g, smooth=False)
    B.put(B.sphere(0.1, (0, -R0, 0.02), (1.3, 1, 0.8), 24), gh)               # 아래 매듭
    e = B.parent_all(); e.rotation_euler = (rad(78), 0, 0)
    done('laurel', True, elev=0, azim=0, fill=0.92)

JOBS = {
    'it_camp': it_camp, 'it_smoke': it_smoke, 'it_drum': it_drum, 'it_hush': it_hush, 'it_flag': it_flag,
    'it_salve': it_salve, 'it_horn': it_horn, 'it_ward': it_ward, 'it_firepot': it_firepot, 'skull': skull,
    'set_mail': set_mail, 'set_chest': lambda: set_chest(False), 'set_chest_open': lambda: set_chest(True), 'set_laurel': set_laurel,
}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k)
