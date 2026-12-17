# 5.0 3D 세계: 땅 무늬(이어 붙는 잿빛 결 — 게임이 그 땅의 빛깔로 물들인다)와 지형 조각   (python world.py <out dir> [이름 …])
#   땅 무늬 tx_*: 바로 위에서 본 4×4 칸. 해 빛 하나(왼쪽 위)라 이어 붙여도 티가 없다. 물체를 3×3 으로 깔고 가운데만 찍는다.
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import bpy, bmesh
OUT = sys.argv[1]; ONLY = set(sys.argv[2:])
TX = 384

def sun(energy=3.2, elev=50, azim=-38, angle=14):
    d = bpy.data.lights.new('s', 'SUN'); d.energy = energy; d.angle = math.radians(angle)
    o = bpy.data.objects.new('s', d); bpy.context.scene.collection.objects.link(o); o.rotation_euler = (math.radians(90 - elev), 0, math.radians(azim)); return o

def top_setup(samples=64):
    B.reset(TX, samples, transparent=False); B.world((0.5, 0.5, 0.5, 1), 0.75); sun(); B.cam_ortho(1.0, 90)

def grey(v=0.5, rough=0.8): return B.mat('g', (v, v, v, 1), 0.0, rough)

def tiled(fn, n, seed):
    """fn(x, y, rnd) 를 [0,1)² 의 임의 자리 n 곳에 부르고, 가장자리 것은 맞은편에도 놓는다 (이어 붙도록)"""
    r = random.Random(seed)
    for i in range(n):
        x, y = r.random(), r.random(); st = r.getstate()
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                if -0.12 < x + dx < 1.12 and -0.12 < y + dy < 1.12:
                    r.setstate(st); fn(x + dx, y + dy, r)
        r.setstate(st); [r.random() for _ in range(8)]

def plane(z=0.0, v=0.5):
    bpy.ops.mesh.primitive_plane_add(size=3.4, location=(0.5, 0.5, z)); o = bpy.context.object; B.put(o, grey(v)); return o

def tx_grass():
    top_setup(); plane(0, 0.42)
    bm = bmesh.new()
    def tuft(x, y, r):
        s = 0.012 + r.random() * 0.012; a0 = r.random() * 6.28; k = 0.34 + r.random() * 0.3
        for j in range(3):
            a = a0 + j * 2.1 + r.random() * 0.5; h = s * (1.6 + r.random())
            dx, dy = math.cos(a) * s, math.sin(a) * s
            v1 = bm.verts.new((x - dy * 0.35, y + dx * 0.35, 0.001)); v2 = bm.verts.new((x + dy * 0.35, y - dx * 0.35, 0.001)); v3 = bm.verts.new((x + dx * 1.5, y + dy * 1.5, h))
            bm.faces.new((v1, v2, v3))
    tiled(tuft, 2600, 11)
    me = bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); o = B.obj('t', me); B.put(o, grey(0.56, 0.7), smooth=False)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_grass.png')

def tx_dirt():
    top_setup(); plane(0, 0.5)
    def peb(x, y, r):
        s = 0.005 + r.random() ** 2 * 0.016; o = B.sphere(s, (x, y, s * 0.1), (1 + r.random() * 0.6, 1, 0.42), 12); o.rotation_euler = (0, 0, r.random() * 3.1); B.put(o, grey(0.42 + r.random() * 0.2))
    tiled(peb, 110, 5)
    def lump(x, y, r):
        s = 0.05 + r.random() * 0.07; o = B.sphere(s, (x, y, -s * 0.86), (1.4, 1, 1), 16); B.put(o, grey(0.5))
    tiled(lump, 40, 9)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_dirt.png')

def tx_sand():
    top_setup()
    N = 150; bm = bmesh.new(); vs = {}
    def h(x, y):
        t = 2 * math.pi; return 0.007 * (math.sin(t * (3 * y + x) + 0.6 * math.sin(t * 2 * x)) + 0.5 * math.sin(t * (7 * y - x) + 1.0))
    for i in range(N + 1):
        for k in range(N + 1):
            x = -1 + 3 * i / N; y = -1 + 3 * k / N; vs[(i, k)] = bm.verts.new((x, y, h(x, y)))
    for i in range(N):
        for k in range(N): bm.faces.new((vs[(i, k)], vs[(i + 1, k)], vs[(i + 1, k + 1)], vs[(i, k + 1)]))
    me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); o = B.obj('s', me); B.put(o, grey(0.5, 0.9))
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_sand.png')

def tx_cobble():
    top_setup(); plane(-0.008, 0.24)
    n = 8; r = random.Random(4); jit = {}
    def J(i, k):
        key = (i % n, k % n)
        if key not in jit: jit[key] = (r.random() - 0.5, r.random() - 0.5, 0.44 + r.random() * 0.16, r.random())
        return jit[key]
    for i in range(-2, n + 2):
        for k in range(-2, n + 2):
            jx, jy, v, q = J(i, k); off = 0.5 if k % 2 else 0.0      # 줄마다 반 칸 엇갈린 돌
            w = (0.84 + q * 0.08) / n
            o = B.box((w, 0.86 / n, 0.022 + q * 0.006), ((i + 0.5 + off) / n + jx * 0.008, (k + 0.5) / n + jy * 0.006, 0), bev=0.01, seg=3); B.put(o, grey(v), False)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_cobble.png')

def tx_rock():
    top_setup(); plane(-0.01, 0.3)
    n = 5; r = random.Random(8); jit = {}
    def J(i, k):
        key = (i % n, k % n)
        if key not in jit: jit[key] = (r.random() - 0.5, r.random() - 0.5, 0.4 + r.random() * 0.22, r.random())
        return jit[key]
    for i in range(-2, n + 2):
        for k in range(-2, n + 2):
            jx, jy, v, q = J(i, k); cx = (i + 0.5 + jx * 0.5) / n; cy = (k + 0.5 + jy * 0.5) / n
            bpy.ops.mesh.primitive_cylinder_add(vertices=5 + int(q * 3), radius=0.62 / n, depth=0.03 + q * 0.02, location=(cx, cy, 0), rotation=(0, 0, q * 6)); o = bpy.context.object; o.scale = (1 + jx * 0.3, 1 - jy * 0.3, 1); B.bevel(o, 0.01, 2); B.put(o, grey(v), False)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_rock.png')

def tx_snow():
    top_setup(); plane(0, 0.5)
    def lump(x, y, r):
        s = 0.05 + r.random() * 0.09; o = B.sphere(s, (x, y, -s * 0.8), (1.3, 1, 1), 20); B.put(o, grey(0.5, 0.95))
    tiled(lump, 46, 21)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_snow.png')

def tx_mud():
    B.reset(TX, 64, transparent=False); B.world((0.5, 0.5, 0.5, 1), 0.8); sun(2.6, 50, -38, 20); plane(0, 0.5)
    m = B.mat('mud', (0.5, 0.5, 0.5, 1), 0.0, 0.3, Coat_Weight=0.8, Coat_Roughness=0.1)
    def lump(x, y, r):
        s = 0.03 + r.random() * 0.07; o = B.sphere(s, (x, y, -s * 0.74), (1.5, 1, 1), 16); o.rotation_euler = (0, 0, r.random() * 3); B.put(o, m)
    tiled(lump, 70, 33)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_mud.png')

def tx_planks():
    B.reset(TX, 64, transparent=False); B.world((0.5, 0.5, 0.5, 1), 0.8); sun(); plane(-0.01, 0.15)
    r = random.Random(2)
    for k in range(-2, 10):
        v = 0.42 + r.random() * 0.16; w = 1.0 / 8
        for i in range(-1, 3):
            o = B.box((0.98, w * 0.9, 0.02), (i + 0.5 + (0.37 if k % 2 else 0), (k + 0.5) * w, 0), bev=0.006, seg=2); B.put(o, grey(v + (r.random() - 0.5) * 0.06), False)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_planks.png')

def tx_lava():
    B.reset(TX, 64, transparent=False); B.world((0.1, 0.05, 0.03, 1), 0.5); sun(1.2); 
    bpy.ops.mesh.primitive_plane_add(size=3.4, location=(0.5, 0.5, -0.012)); o = bpy.context.object; B.put(o, B.emit((1.0, 0.2, 0.02, 1), 1.5))
    n = 5; r = random.Random(13); jit = {}
    def J(i, k):
        key = (i % n, k % n)
        if key not in jit: jit[key] = (r.random() - 0.5, r.random() - 0.5, r.random())
        return jit[key]
    crust = B.mat('crust', (0.07, 0.035, 0.03, 1), 0.0, 0.8)
    for i in range(-2, n + 2):
        for k in range(-2, n + 2):
            jx, jy, q = J(i, k); cx = (i + 0.5 + jx * 0.5) / n; cy = (k + 0.5 + jy * 0.5) / n
            bpy.ops.mesh.primitive_cylinder_add(vertices=5 + int(q * 3), radius=(0.5 + q * 0.14) / n, depth=0.03, location=(cx, cy, 0), rotation=(0, 0, q * 6)); o = bpy.context.object; B.bevel(o, 0.008, 2); B.put(o, crust, False)
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/tx_lava.png')

def tx_water(name='tx_water', ph=0.0):
    B.reset(TX, 64, transparent=False); B.world((0.5, 0.5, 0.5, 1), 0.9); sun(2.2, 58, -38, 30)
    N = 160; bm = bmesh.new(); vs = {}
    def h(x, y):
        t = 2 * math.pi
        return 0.006 * (math.sin(t * (2 * x + y) + ph) + math.sin(t * (x - 3 * y) + 1.3 + ph * 1.3) * 0.8 + math.sin(t * (4 * x + 3 * y) + 2.1 - ph) * 0.45 + math.sin(t * (5 * y - 2 * x) + 0.4 + ph * 0.7) * 0.35)
    for i in range(N + 1):
        for j in range(N + 1):
            x = -1 + 3 * i / N; y = -1 + 3 * j / N; vs[(i, j)] = bm.verts.new((x, y, h(x, y)))
    for i in range(N):
        for j in range(N): bm.faces.new((vs[(i, j)], vs[(i + 1, j)], vs[(i + 1, j + 1)], vs[(i, j + 1)]))
    me = bpy.data.meshes.new('w'); bm.to_mesh(me); bm.free(); o = B.obj('w', me); B.put(o, B.mat('w', (0.5, 0.5, 0.5, 1), 0.0, 0.18, Coat_Weight=1.0, Coat_Roughness=0.05))
    B.cam_ortho(1.0, 90, 0, (0.5, 0.5, 0)); B.render(OUT + '/' + name + '.png')

# ── 지형 조각 시험: 공용 틀(world_lib)로 ──
import world_lib as W
def blob(r, loc, seed, sc=(1, 1, 1), lv=2, amp=0.22):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=lv, radius=r, location=loc); o = bpy.context.object; o.scale = sc
    rr = random.Random(seed)
    for v in o.data.vertices: v.co *= 1 + (rr.random() - 0.5) * amp * 2
    B.subsurf(o, 1)
    for p in o.data.polygons: p.use_smooth = True
    return o

def sp_tree():
    W.begin('small')
    for (r, loc, sd, sc) in ((0.46, (0, 0, 0.95), 3, (1, 1, 0.9)), (0.32, (-0.3, -0.06, 0.78), 4, (1, 1, 1)), (0.3, (0.32, 0.02, 0.8), 5, (1, 1, 1)), (0.27, (0.04, -0.08, 1.3), 6, (1, 1, 1)), (0.22, (-0.14, -0.22, 1.02), 7, (1, 1, 1))):
        W.tint(blob(r, loc, sd, sc))
    B.put(B.cyl(0.1, 0.7, (0, 0, 0.35), verts=12, r2=0.07), B.mat('trunk', (0.2, 0.11, 0.05, 1), 0.0, 0.8))
    W.finish('sp_tree0', OUT)

def sp_cottage():
    W.begin('big')
    wall = B.mat('wall', (0.80, 0.74, 0.62, 1), 0.0, 0.8); roof = B.mat('roof', (0.42, 0.14, 0.10, 1), 0.0, 0.6); wood = B.mat('wood', (0.22, 0.12, 0.06, 1), 0.0, 0.7); glass = B.emit((1.0, 0.78, 0.38, 1), 1.6)
    B.put(B.box((1.7, 1.2, 0.9), (0, 0, 0.45), bev=0.03), wall, False)
    bm = bmesh.new(); pts = [(-1.0, -0.75, 0.9), (1.0, -0.75, 0.9), (1.0, 0.75, 0.9), (-1.0, 0.75, 0.9), (-1.0, 0, 1.6), (1.0, 0, 1.6)]
    v = [bm.verts.new(p) for p in pts]
    for f in ((0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)): bm.faces.new([v[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('r'); bm.to_mesh(me); bm.free(); ro = B.obj('r', me); B.bevel(ro, 0.03, 2); B.put(ro, roof, False)
    B.put(B.box((0.32, 0.06, 0.56), (0, -0.61, 0.28), bev=0.02), wood, False)
    for x in (-0.52, 0.52): B.put(B.box((0.3, 0.05, 0.3), (x, -0.61, 0.52), bev=0.01), glass, False)
    W.finish('sp_cottage', OUT)

def sp_hedge():
    """산울타리 한 칸: 이웃 칸과 이어지게 가로 1칸을 꽉 채운 둥근 잎 덩이 (물들인다)"""
    W.begin('small')
    r = random.Random(5)
    for i in range(7):
        x = -0.5 + i / 6.0; W.tint(B.put(blob(0.2 + r.random() * 0.05, (x, (r.random() - 0.5) * 0.1, 0.24 + r.random() * 0.06), 20 + i, (1.1, 1, 1)), B.mat('lf', (0.6 + r.random() * 0.25,) * 3 + (1,), 0.0, 0.75)))
    for i in range(6):
        x = -0.42 + i / 5.0 * 0.84; W.tint(B.put(blob(0.15, (x, -0.06, 0.44 + r.random() * 0.05), 40 + i), B.mat('lf2', (0.75 + r.random() * 0.15,) * 3 + (1,), 0.0, 0.7)))
    W.finish('sp_hedge', OUT)

JOBS = {'tx_grass': tx_grass, 'tx_dirt': tx_dirt, 'tx_sand': tx_sand, 'tx_cobble': tx_cobble, 'tx_rock': tx_rock, 'tx_snow': tx_snow, 'tx_mud': tx_mud, 'tx_planks': tx_planks, 'tx_lava': tx_lava, 'tx_water': lambda: tx_water('tx_water', 0.0), 'tx_water2': lambda: tx_water('tx_water2', 2.2), 'sp_tree': sp_tree, 'sp_cottage': sp_cottage, 'sp_hedge': sp_hedge}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k)
