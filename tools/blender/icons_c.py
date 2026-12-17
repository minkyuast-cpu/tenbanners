# 4.4.0 3D 아이콘 3: 마을 건물 · 상점 · 마을 기록   (python icons_c.py <out dir> [이름 …])
#   church shop_weapon shop_armor shop_item shop_merc tw_anvil tw_grave tw_museum tw_book tw_trophy tw_rings tw_medal
#   → <out dir>/ic_<이름>.png (320x320 RGBA, 투명 배경)
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import bpy, bmesh
from mathutils import Matrix, Vector
OUT = sys.argv[1]; ONLY = set(sys.argv[2:])
R = 320; S = 112
rad = math.radians; PI = math.pi

# ───────── 이 묶음에서만 쓰는 도우미 ─────────
def iron(): return B.mat('iron', (0.13, 0.13, 0.15, 1), 0.9, 0.33)                 # 검은 쇠 (검정 바탕에서도 윤곽이 남게 조금 밝다)
def stone(): return B.mat('stone', (0.15, 0.15, 0.17, 1), 0.0, 0.7)                  # 어두운 돌
def void(): return B.mat('void', (0.004, 0.004, 0.005, 1), 0.0, 0.9)                  # 투구 속
def blade_steel(): return B.mat('blade', (0.74, 0.76, 0.80, 1), 1.0, 0.26)

def chaikin(pts, n=2):
    """닫힌 다각형의 모서리를 둥글린다"""
    for _ in range(n):
        out = []
        for i, (x0, y0) in enumerate(pts):
            x1, y1 = pts[(i + 1) % len(pts)]
            out.append((0.75 * x0 + 0.25 * x1, 0.75 * y0 + 0.25 * y1)); out.append((0.25 * x0 + 0.75 * x1, 0.25 * y0 + 0.75 * y1))
        pts = out
    return pts

def mirror(half):
    """오른쪽 절반(x >= 0)을 받아 좌우 대칭 다각형으로"""
    return list(half) + [(-x, y) for (x, y) in reversed(half) if x > 1e-6]

def arch_pts(w, h, n=10, z0=0.0):
    """아치문: 너비 w, 높이 h (윗부분은 반원)"""
    r = w / 2
    return [(-r, z0), (r, z0)] + [(r * math.cos(PI * i / n), z0 + h - r + r * math.sin(PI * i / n)) for i in range(n + 1)]

def ext_front(pts, depth, bev=0.02, y=0.0, z=0.0, res=3):
    """(x, z) 옆그림을 y 쪽으로 두께를 준다 (정면을 보는 판)"""
    return B.extrude(pts, depth, bev, res, loc=(0, y, z), rot=(PI / 2, 0, 0))

def ext_side(pts, depth, bev=0.02, x=0.0, res=3):
    """(y, z) 옆그림을 x 쪽으로 두께를 준다"""
    return B.extrude(pts, depth, bev, res, loc=(x, 0, 0), rot=(PI / 2, 0, PI / 2))

def group(objs, name='grp'):
    e = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(e)
    for o in objs: o.parent = e
    return e

def blade(L=1.7, w=0.32, t=0.12, tip=0.42):
    """가운데 능선이 선 칼날: +y 쪽이 끝"""
    bm = bmesh.new()
    def ring(y): return [bm.verts.new(p) for p in [(-w / 2, y, 0), (0, y, t / 2), (w / 2, y, 0), (0, y, -t / 2)]]
    a = ring(0); b = ring(L - tip); c = bm.verts.new((0, L, 0))
    for i in range(4):
        j = (i + 1) % 4; bm.faces.new((a[i], a[j], b[j], b[i])); bm.faces.new((b[i], b[j], c))
    bm.faces.new(a); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('blade'); bm.to_mesh(me); bm.free(); return B.obj('blade', me)

def sword(L=1.7, w=0.32, grip=0.46, g=None, bl=None, guard=1.0, grip_mat=None):
    """xy 평면에 누운 칼 (날 끝 +y, 손잡이 -y). 빈 물체에 묶어 돌려준다."""
    g = g or B.gold(0.24); bl = bl or blade_steel()
    o = [B.put(blade(L, w, 0.13), bl, smooth=False)]
    o.append(B.put(B.box((guard, 0.18, 0.2), (0, -0.07, 0), bev=0.06, seg=4), g))                     # 코등이
    o.append(B.put(B.box((w + 0.14, 0.16, 0.24), (0, 0.04, 0), bev=0.05, seg=3), g))                  # 날밑
    o.append(B.put(B.cyl(0.095, grip, (0, -0.16 - grip / 2, 0), (PI / 2, 0, 0), bev=0.01), grip_mat or B.lacquer()))
    for k in range(3):
        o.append(B.put(B.torus(0.1, 0.03, (0, -0.16 - grip * (0.2 + 0.3 * k), 0), (PI / 2, 0, 0)), g))  # 손잡이 금 고리
    o.append(B.put(B.sphere(0.17, (0, -0.16 - grip - 0.12, 0), (1, 1, 0.9)), g))                     # 칼머리
    return group(o, 'sword')

def finish(name, pitch=0.0, yaw=0.0, roll=0.0, fill=0.86):
    """모두 한 뿌리에 묶어 돌리고(yaw: z 축 → pitch: x 축, 위가 앞으로 → roll: 화면 안에서), 틀의 fill 만큼 차게 카메라를 맞춘다"""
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
    B.render(OUT + '/ic_' + name + '.png')

# ───────── 건물 ─────────
def church():
    B.reset(R, S); B.rig()
    iv = B.ivory(); lq = B.lacquer(0.2); g = B.gold(0.24); gh = B.gold_hi(0.26)
    B.put(ext_front([(-0.6, 0), (0.6, 0), (0.6, 0.72), (0, 1.67), (-0.6, 0.72)], 1.3, 0.02), iv, smooth=False)       # 몸채
    chev = [(-0.86, 0.56), (0, 1.94), (0.86, 0.56), (0.72, 0.52), (0, 1.68), (-0.72, 0.52)]
    B.put(ext_front(chev, 1.5, 0.02), lq, smooth=False)                                                             # 가파른 검은 지붕
    B.put(ext_front(chev, 0.09, 0.02, y=-0.78), g, smooth=False)                                                    # 앞 박공의 금 테
    B.put(ext_front(chev, 0.09, 0.02, y=0.78), g, smooth=False)
    B.put(B.box((0.12, 1.62, 0.12), (0, 0, 1.95), bev=0.03), g)                                                     # 용마루
    B.put(B.box((0.14, 0.14, 0.66), (0, -0.56, 2.26), bev=0.03), g)                                                 # 십자가
    B.put(B.box((0.48, 0.14, 0.14), (0, -0.56, 2.36), bev=0.03), g)
    B.put(ext_front(arch_pts(0.50, 0.70), 0.06, 0.015, y=-0.665), g, smooth=False)                                  # 문틀
    B.put(ext_front(arch_pts(0.36, 0.61), 0.06, 0.012, y=-0.69), lq, smooth=False)                                  # 문
    B.put(B.torus(0.14, 0.045, (0, -0.67, 1.08), (PI / 2, 0, 0)), g)                                                # 둥근 창
    B.put(B.cyl(0.13, 0.04, (0, -0.665, 1.08), (PI / 2, 0, 0)), lq)
    for yy in (-0.3, 0.3):                                                                                         # 옆 창
        B.put(ext_side([(yy + a, b) for (a, b) in arch_pts(0.2, 0.42, z0=0.2)], 0.05, 0.01, x=-0.62), lq, smooth=False)
        B.put(ext_side([(yy + a, b) for (a, b) in arch_pts(0.2, 0.42, z0=0.2)], 0.05, 0.01, x=0.62), lq, smooth=False)
    B.put(B.box((1.44, 1.54, 0.12), (0, 0, -0.06), bev=0.03), g)                                                    # 금 받침
    finish('church', 13, 30)

def tw_museum():
    B.reset(R, S); B.rig()
    iv = B.ivory(); lq = B.lacquer(0.2); g = B.gold(0.24); gh = B.gold_hi(0.26)
    B.put(B.box((2.3, 1.2, 0.15), (0, 0, 0.075), bev=0.025), g)                                                     # 금 기단
    B.put(B.box((2.08, 1.02, 0.14), (0, 0, 0.22), bev=0.025), iv)                                                   # 계단
    B.put(B.box((1.84, 0.5, 1.0), (0, 0.2, 0.79), bev=0.01), lq)                                                    # 기둥 뒤의 검은 벽
    for x in (-0.75, -0.25, 0.25, 0.75):                                                                           # 기둥 넷
        B.put(B.cyl(0.125, 0.86, (x, -0.3, 0.79), verts=20), iv)
        B.put(B.box((0.32, 0.32, 0.08), (x, -0.3, 0.33), bev=0.02), g)
        B.put(B.box((0.32, 0.32, 0.08), (x, -0.3, 1.25), bev=0.02), g)
    B.put(B.box((2.08, 1.02, 0.17), (0, 0, 1.375), bev=0.025), iv)                                                  # 보
    B.put(B.box((2.2, 1.12, 0.08), (0, 0, 1.5), bev=0.02), g)                                                       # 금 띠
    B.put(ext_front([(-1.08, 0), (1.08, 0), (0, 0.6)], 1.02, 0.03, z=1.56), iv, smooth=False)                       # 박공
    B.put(ext_front([(-0.66, 0), (0.66, 0), (0, 0.36)], 0.06, 0.02, y=-0.52, z=1.66), g, smooth=False)              # 박공 속의 금 삼각
    finish('tw_museum', 13, 27)

def shop_item():
    B.reset(R, S); B.rig()
    lq = B.lacquer(0.2); g = B.gold(0.24); gh = B.gold_hi(0.26)
    W = 1.7; D = 1.1; H = 0.72; LH = 0.42
    def lid(d, hh, n=16): return [(d / 2 * math.cos(PI * i / n), H + hh * math.sin(PI * i / n)) for i in range(n + 1)]
    B.put(B.box((W, D, H), (0, 0, H / 2), bev=0.04), lq)                                                            # 궤짝 몸
    B.put(ext_side(lid(D - 0.04, LH), W - 0.04, 0.02), lq, smooth=False)                                            # 둥근 뚜껑
    B.put(B.box((W + 0.07, D + 0.07, 0.1), (0, 0, H), bev=0.025), g)                                                # 뚜껑 이음 금 테
    B.put(B.box((W + 0.07, D + 0.07, 0.12), (0, 0, 0.06), bev=0.025), g)                                            # 바닥 금 테
    for x in (-0.52, 0.52):                                                                                        # 금 띠 둘
        B.put(B.box((0.2, D + 0.06, H), (x, 0, H / 2), bev=0.02), g)
        B.put(ext_side(lid(D + 0.03, LH + 0.03), 0.2, 0.015, x=x), g, smooth=False)
    for x in (-W / 2, W / 2):                                                                                      # 양 끝 금 테
        B.put(ext_side(lid(D + 0.03, LH + 0.03), 0.09, 0.015, x=x), g, smooth=False)
        B.put(B.box((0.09, D + 0.06, H), (x, 0, H / 2), bev=0.02), g)
    B.put(B.box((0.3, 0.1, 0.36), (0, -D / 2 - 0.03, H - 0.04), bev=0.04), gh)                                      # 자물쇠 판
    B.put(B.cyl(0.055, 0.04, (0, -D / 2 - 0.09, H - 0.02), (PI / 2, 0, 0)), lq)
    finish('shop_item', 20, 30)

# ───────── 무기 · 갑옷 ─────────
def shop_weapon():
    B.reset(R, S); B.rig()
    sword(2.0, 0.34, 0.46)
    finish('shop_weapon', 66, 0, 45)

def shop_armor():
    B.reset(R, S); B.rig()
    st = B.steel(0.34); g = B.gold(0.24); gh = B.gold_hi(0.26)
    SY = 0.64
    prof = [(0.66, -1.0), (0.6, -0.86), (0.5, -0.62), (0.47, -0.46), (0.56, -0.2), (0.7, 0.08), (0.74, 0.32), (0.68, 0.56), (0.52, 0.74), (0.34, 0.84), (0.3, 0.92)]
    o = B.lathe(prof); md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = 0.06; md.offset = -1; B.subsurf(o, 1); o.scale = (1, SY, 1); B.put(o, st)   # 몸통
    B.put(B.cyl(0.29, 0.02, (0, 0, 0.86)), void()).scale = (1, SY, 1)
    for (rr, z, r) in ((0.31, 0.93, 0.07), (0.475, -0.5, 0.075), (0.67, -1.0, 0.07)):                                 # 목 · 허리 · 아랫단의 금 테
        B.put(B.torus(rr, r, (0, 0, z)), g).scale = (1, SY, 1)
    keel = [(-(r * SY + 0.035), z) for (r, z) in prof[3:9]] + [(-(r * SY - 0.05), z) for (r, z) in reversed(prof[3:9])]
    B.put(ext_side(keel, 0.1, 0.03), g, smooth=False)                                                               # 가슴의 금 능선
    for sx in (-1, 1):                                                                                             # 금 어깨받이
        p = B.sphere(1.0, (sx * 0.74, 0, 0.56), (0.4, 0.44, 0.26)); p.rotation_euler = (0, sx * rad(38), 0); B.put(p, g)
    finish('shop_armor', 12, 24)

def shop_merc():
    B.reset(R, S); B.rig()
    st = B.steel(0.28); g = B.gold(0.24); gh = B.gold_hi(0.26)
    dome = [(0.68 * math.cos(rad(a)), 0.2 + 0.68 * math.sin(rad(a))) for a in range(0, 91, 6)]
    prof = [(0.76, -0.84), (0.65, -0.62), (0.66, -0.3)] + dome
    def shell(dr, th, m):
        h = B.lathe([(r + dr, z) for (r, z) in prof]); md = h.modifiers.new('sol', 'SOLIDIFY'); md.thickness = th; md.offset = -1; return B.put(h, m)
    def cutter(sz, lc):
        c = B.box(sz, lc); c.hide_render = True; c.display_type = 'WIRE'; return c
    def boo(h, c, op='DIFFERENCE'):
        bo = h.modifiers.new('cut', 'BOOLEAN'); bo.operation = op; bo.object = c
    eye = cutter((0.96, 0.9, 0.2), (0, -0.5, 0.08)); nose = cutter((0.2, 0.9, 0.66), (0, -0.5, -0.22))               # T 꼴 눈구멍
    h = shell(0, 0.07, st); boo(h, eye); boo(h, nose)
    for big in (cutter((1.12, 0.9, 0.36), (0, -0.5, 0.08)), cutter((0.36, 0.9, 0.74), (0, -0.5, -0.2))):           # 눈구멍 둘레의 금 테
        f = shell(0.025, 0.06, g); boo(f, big, 'INTERSECT'); boo(f, eye); boo(f, nose)
    B.put(B.cyl(0.56, 1.2, (0, 0, -0.1)), void())
    B.put(B.torus(0.76, 0.065, (0, 0, -0.84)), g)                                                                   # 아래 금 테
    plume = chaikin([(-0.1, 0.8), (-0.14, 1.12), (0.1, 1.3), (0.5, 1.28), (0.9, 1.0), (1.12, 0.45), (1.0, 0.2), (0.86, 0.62), (0.6, 0.86), (0.3, 0.9), (0.14, 0.8)], 2)
    B.put(ext_side(plume, 0.2, 0.06, res=4), g, smooth=True)                                                        # 뒤로 흐르는 금 깃
    finish('shop_merc', 12, 42)

def tw_anvil():
    B.reset(R, S); B.rig()
    ir = B.mat('iron_l', (0.3, 0.31, 0.34, 1), 1.0, 0.34); g = B.gold(0.24); gh = B.gold_hi(0.26); iv = B.ivory()      # 모루는 밝은 쇠 (검은 판 위에서 몸통이 사라지지 않게)
    side = [(-0.8, 0.55), (0.45, 0.55), (1.15, 0.46), (1.12, 0.36), (0.5, 0.2), (0.32, 0.04), (0.32, -0.25), (0.62, -0.42), (0.72, -0.75),
            (-0.72, -0.75), (-0.62, -0.42), (-0.32, -0.25), (-0.32, 0.04), (-0.5, 0.2), (-0.8, 0.26)]
    B.put(ext_front(side, 0.72, 0.035), ir, smooth=False)
    B.put(B.box((1.3, 0.76, 0.07), (-0.16, 0, 0.6), bev=0.02), g)                                                   # 윗면 금 판
    hm = [B.put(B.box((0.62, 0.34, 0.34), (0, 0, 0), bev=0.05, seg=3), gh),                                         # 금 망치
          B.put(B.cyl(0.075, 1.15, (0, 0, -0.6), bev=0.01), iv)]
    e = group(hm, 'hammer'); e.location = (-0.5, -0.05, 1.42); e.rotation_euler = (0, rad(-52), 0)
    finish('tw_anvil', 14, 28)

def tw_grave():
    B.reset(R, S); B.rig()
    sn = stone(); g = B.gold(0.3, (0.6, 0.44, 0.22, 1))
    m = B.lathe([(0, 0), (1.05, 0), (1.02, 0.1), (0.86, 0.26), (0.56, 0.4), (0.25, 0.47), (0, 0.49)]); m.scale = (0.9, 0.72, 1); B.put(m, sn)
    B.put(B.sphere(0.2, (-0.56, -0.42, 0.14), (1.2, 1, 0.8), 16), sn)
    B.put(B.sphere(0.15, (0.62, -0.36, 0.1), (1.1, 1, 0.8), 16), sn)
    s = sword(1.6, 0.36, 0.42, g, B.mat('oldblade', (0.6, 0.62, 0.66, 1), 1.0, 0.32), 1.0)
    s.location = (0.05, 0, 1.78); s.rotation_euler = (rad(-90), rad(9), 0)
    finish('tw_grave', 12, 0)

# ───────── 마을 기록 ─────────
def tw_book():
    B.reset(R, S); B.rig()
    iv = B.ivory(0.4); lq = B.lacquer(0.2); g = B.gold(0.24); gh = B.gold_hi(0.26); ink = B.mat('ink', (0.03, 0.03, 0.035, 1), 0, 0.5)
    B.put(B.extrude(B.rrect_pts(2.2, 1.56, 0.08), 0.09, 0.03, loc=(0, 0, 0.045)), lq, smooth=False)                 # 검은 표지
    B.put(B.extrude(B.rrect_pts(2.04, 1.4, 0.04), 0.1, 0.02, loc=(0, 0, 0.13)), g, smooth=False)                    # 금박 책배
    top = [(0.0, 0.2), (0.08, 0.3), (0.3, 0.37), (0.6, 0.33), (0.85, 0.27), (1.0, 0.22)]
    for sgn in (1, -1):
        pg = [(sgn * x, z) for (x, z) in ([(0.0, 0.17)] + top + [(1.0, 0.17)])]
        B.put(ext_front(pg, 1.36, 0.008), iv, smooth=False)                                                         # 쪽
    B.put(B.box((0.05, 1.38, 0.05), (0, 0, 0.2)), ink)                                                              # 가운데 골
    for k, yy in enumerate((0.34, 0.06, -0.22)):                                                                     # 왼쪽 글줄
        B.put(B.box((0.6 if k < 2 else 0.38, 0.085, 0.02), (-0.54 - (0 if k < 2 else 0.11), yy, 0.345), (0, rad(-9), 0)), ink)
    s = B.facet_star(5, 0.32, 0.14, 0.07, 0.0); s.location = (0.54, 0.02, 0.34); s.rotation_euler = (0, rad(9), 0); B.put(s, g, smooth=False)
    B.put(B.box((0.13, 0.5, 0.03), (0.0, -0.86, 0.1), bev=0.01), B.wax())                                           # 붉은 갈피끈
    finish('tw_book', 56, 0, -8)

def tw_trophy():
    B.reset(R, S); B.rig()
    g = B.gold(0.22); gh = B.gold_hi(0.26); lq = B.lacquer(0.2)
    cup = [(0, -0.68), (0.36, -0.68), (0.33, -0.6), (0.14, -0.48), (0.1, -0.3), (0.17, -0.2), (0.12, -0.1), (0.22, -0.04), (0.5, 0.1), (0.64, 0.36),
           (0.68, 0.7), (0.7, 0.98), (0.75, 1.02), (0.7, 1.06), (0.62, 0.98), (0.58, 0.6), (0.44, 0.3), (0.2, 0.16), (0, 0.14)]
    o = B.lathe(cup); B.subsurf(o, 1); B.put(o, g)
    for sx in (-1, 1):                                                                                             # 손잡이
        B.put(B.torus(0.27, 0.085, (sx * 0.84, 0, 0.58), (PI / 2, 0, 0)), g)
    B.put(B.cyl(0.6, 0.3, (0, 0, -0.84), bev=0.04), lq)                                                             # 검은 받침
    B.put(B.torus(0.6, 0.045, (0, 0, -0.7)), gh)
    B.put(B.torus(0.6, 0.045, (0, 0, -0.98)), gh)
    finish('tw_trophy', 14, 0)

def tw_rings():
    B.reset(R, S); B.rig()
    g = B.gold(0.2); gh = B.gold_hi(0.24); iv = B.ivory(0.2)
    RR = 0.6; rr = 0.125
    a = B.torus(RR, rr); B.put(a, g)
    a.matrix_world = Matrix.Translation((-0.4, 0, 0)) @ Matrix.Rotation(rad(-22), 4, 'Z') @ Matrix.Rotation(rad(90 + 20), 4, 'X')
    b = B.torus(RR, rr); B.put(b, B.gold(0.26, (0.84, 0.6, 0.26, 1)))
    b.matrix_world = Matrix.Translation((0.4, 0, 0)) @ Matrix.Rotation(rad(-22), 4, 'Z') @ Matrix.Rotation(rad(90 - 20), 4, 'X')
    c = B.cyl(0.15, 0.16, (0, RR + rr + 0.02, 0), (PI / 2, 0, 0), bev=0.03, r2=0.21); B.put(c, g); c.parent = a      # 알 받침
    p = B.sphere(0.2, (0, RR + rr + 0.2, 0)); B.put(p, iv); p.parent = a                                             # 아이보리 알
    finish('tw_rings', 10, 0)

def tw_medal():
    B.reset(R, S); B.rig()
    g = B.gold(0.24); gh = B.gold_hi(0.24); rd = B.mat('ribbon', (0.2, 0.002, 0.012, 1), 0.0, 0.6, Specular_IOR_Level=0.25)
    B.put(B.cyl(0.74, 0.18, (0, -0.56, 0), bev=0.05, seg=4), g)
    B.put(B.torus(0.62, 0.04, (0, -0.56, 0.09)), gh)
    s = B.facet_star(5, 0.5, 0.21, 0.13, 0.0); s.location = (0, -0.56, 0.09); B.put(s, gh, smooth=False)
    B.put(B.torus(0.15, 0.055, (0, 0.24, 0)), g)                                                                    # 고리
    B.put(B.extrude([(-0.74, 1.32), (-0.22, 1.32), (0.27, 0.3), (-0.25, 0.3)], 0.07, 0.02, loc=(0, 0, -0.03)), rd, smooth=False)   # 리본
    B.put(B.extrude([(0.74, 1.32), (0.22, 1.32), (-0.27, 0.3), (0.25, 0.3)], 0.07, 0.02, loc=(0, 0, -0.1)), rd, smooth=False)
    finish('tw_medal', 66, 0, -10)

JOBS = {
    'church': church, 'shop_weapon': shop_weapon, 'shop_armor': shop_armor, 'shop_item': shop_item, 'shop_merc': shop_merc,
    'tw_anvil': tw_anvil, 'tw_grave': tw_grave, 'tw_museum': tw_museum, 'tw_book': tw_book, 'tw_trophy': tw_trophy, 'tw_rings': tw_rings, 'tw_medal': tw_medal,
}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k)
