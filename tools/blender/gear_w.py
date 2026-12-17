# 4.5.0 3D 장비 아이콘 — 무기 여섯 계열 (python gear_w.py <out dir> [계열[:빛깔] …])
#   sword lance bow wand staff fist  ×  gear_look 의 빛깔(iron steel gild star gold l_<이름>)
#   → <out dir>/gr_<계열>_<빛깔>.png (320x320 RGBA, 투명 배경).  계열마다 모형은 하나이고 빛깔만 바뀐다.
#   인자가 없으면 모두, 'sword' 면 검의 모든 빛깔, 'sword:l_ember' 면 하나.
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import gear_look as GL
import bpy, bmesh
from mathutils import Matrix, Vector
OUT = sys.argv[1]; ARGS = sys.argv[2:]
R = 320; S = int(os.environ.get('GW_S', '96'))
rad = math.radians; PI = math.pi

# ───────── 도우미 ─────────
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

def spline(pts, n=8):
    """열린 꺾은선을 캐트멀-롬 곡선으로 촘촘히"""
    P = [pts[0]] + list(pts) + [pts[-1]]; out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            t = k / n; t2 = t * t; t3 = t2 * t
            out.append(tuple(0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in range(len(p1))))
    out.append(tuple(pts[-1])); return out

def ribbon(cl, width):
    """가운데 줄(cl: [(x, y)])을 따라 너비 width(i/len → 온 너비)인 띠의 닫힌 다각형"""
    n = len(cl); L = []; Rr = []
    for i, (x, y) in enumerate(cl):
        x0, y0 = cl[max(0, i - 1)]; x1, y1 = cl[min(n - 1, i + 1)]
        dx, dy = x1 - x0, y1 - y0; d = math.hypot(dx, dy) or 1; nx, ny = -dy / d, dx / d
        h = width(i / (n - 1)) / 2
        L.append((x + nx * h, y + ny * h)); Rr.append((x - nx * h, y - ny * h))
    return L + Rr[::-1]

def loft(secs, tip=None, tail=None, name='loft'):
    """secs: [(y, [(x, z), …]), …] 같은 점 수의 단면을 y 를 따라 잇는다. tip/tail: 끝을 모으는 점 (x, y, z)"""
    bm = bmesh.new(); rings = [[bm.verts.new((x, y, z)) for (x, z) in sec] for (y, sec) in secs]; n = len(rings[0])
    for a, b in zip(rings, rings[1:]):
        for i in range(n):
            j = (i + 1) % n; bm.faces.new((a[i], a[j], b[j], b[i]))
    if tip is not None:
        c = bm.verts.new(tip)
        for i in range(n): bm.faces.new((rings[-1][i], rings[-1][(i + 1) % n], c))
    else: bm.faces.new(rings[-1])
    if tail is not None:
        c = bm.verts.new(tail)
        for i in range(n): bm.faces.new((rings[0][(i + 1) % n], rings[0][i], c))
    else: bm.faces.new(rings[0][::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return B.obj(name, me)

def hexsec(w, t, fw):
    """칼날 단면: 가운데가 평평하고(너비 fw) 양쪽으로 날이 선다"""
    return [(-w / 2, 0), (-fw / 2, t / 2), (fw / 2, t / 2), (w / 2, 0), (fw / 2, -t / 2), (-fw / 2, -t / 2)]

def diasec(w, t):
    """가운데 능선이 선 마름모 단면"""
    return [(-w / 2, 0), (0, t / 2), (w / 2, 0), (0, -t / 2)]

def ycyl(r, y0, y1, m, r2=None, verts=40, bev=0.0):
    """y 축을 따라 선 원기둥 (y0 → y1). r2 를 주면 y1 쪽 반지름이 r2."""
    if r2 is None: o = B.cyl(r, y1 - y0, (0, (y0 + y1) / 2, 0), (-PI / 2, 0, 0), verts=verts, bev=bev)
    else: o = B.cyl(r, y1 - y0, (0, (y0 + y1) / 2, 0), (-PI / 2, 0, 0), verts=verts, bev=bev, r2=r2)
    return B.put(o, m)

def yring(Rr, r, y, m):
    return B.put(B.torus(Rr, r, (0, y, 0), (PI / 2, 0, 0)), m)

def rod(p0, p1, r, m, verts=12):
    """두 점을 잇는 가는 막대"""
    a = Vector(p0); b = Vector(p1); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, vertices=verts, location=(a + b) / 2); o = bpy.context.object
    o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); return B.put(o, m)

def gem(L, r, loc, scale=(1, 1, 1), bezel=True, rot=(0, 0, 0)):
    """보석 알과 그 둘레의 금 테 (테는 xy 평면에 눕는다)"""
    o = B.put(B.sphere(r, loc, scale, 24), L.gem)
    if bezel: B.put(B.torus(r * 1.02, r * 0.3, (loc[0], loc[1], loc[2] - r * scale[2] * 0.45), rot), L.trim)
    return o

def flourish(objs, on):
    """전설만 더하는 꾸밈: 전설이 아니면 그리지 않되, 틀을 맞출 때는 늘 셈에 넣어 계열 안의 자세가 같게 한다"""
    for o in (objs if isinstance(objs, (list, tuple)) else [objs]):
        o['fit'] = 1
        if not on: o.hide_render = True
    return objs

def finish(cat, v, pitch=0.0, yaw=0.0, roll=0.0, fill=0.86):
    """모두 한 뿌리에 묶어 돌리고(yaw: z 축 → pitch: x 축 → roll: 화면 안에서), 틀의 fill 만큼 차게 카메라를 맞춘다"""
    sc = bpy.context.scene
    e = bpy.data.objects.new('root', None); sc.collection.objects.link(e)
    for o in sc.objects:
        if o is not e and o.parent is None and o.type in ('MESH', 'CURVE', 'EMPTY'): o.parent = e
    e.matrix_world = Matrix.Rotation(rad(roll), 4, 'Y') @ Matrix.Rotation(rad(pitch), 4, 'X') @ Matrix.Rotation(rad(yaw), 4, 'Z')
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    xs = []; zs = []
    for o in sc.objects:
        if o.type != 'MESH' or (o.hide_render and not o.get('fit')): continue
        ev = o.evaluated_get(dg); me = ev.to_mesh(); mw = ev.matrix_world
        for p in me.vertices:
            q = mw @ p.co; xs.append(q.x); zs.append(q.z)
        ev.to_mesh_clear()
    w = max(xs) - min(xs); h = max(zs) - min(zs)
    B.cam_ortho(max(w, h) / fill, 0, 0, ((max(xs) + min(xs)) / 2, 0, (max(zs) + min(zs)) / 2))
    B.render(OUT + '/gr_' + cat + '_' + v + '.png')

def begin(v):
    B.reset(R, S); B.rig(); return GL.look(v)

# ───────── 검: 날 끝이 오른쪽 위 ─────────
def sword(v):
    L = begin(v)
    BL = 2.4; W = 0.48; T = 0.15; FW = 0.2
    bl = loft([(0.0, hexsec(W, T, FW)), (BL - 0.5, hexsec(W * 0.86, T, FW * 0.8))], tip=(0, BL, 0)); B.put(bl, L.metal, smooth=False)
    y0 = 0.52                                                                                      # 날 골은 금 혀(전설) 자리 위에서 시작한다
    B.put(B.extrude(B.rrect_pts(FW * 0.62, BL - 0.62 - y0, 0.055), T + 0.012, 0.012, loc=(0, y0 + (BL - 0.62 - y0) / 2, 0)), L.metal_d, smooth=False)
    B.put(B.extrude([(-0.07, 0.06), (0.07, 0.06), (0.07, 0.44), (0, 0.5), (-0.07, 0.44)], T + 0.012, 0.012), L.metal_d, smooth=False)
    gd = chaikin(mirror([(0, -0.1), (0.3, -0.1), (0.52, -0.08), (0.66, 0.0), (0.7, 0.13), (0.6, 0.17), (0.5, 0.08), (0.28, 0.07), (0, 0.08)]), 2)
    B.put(B.extrude(gd, 0.22, 0.06, 4, smooth=True), L.trim)                                       # 코등이 (끝이 날 쪽으로 살짝 휜다)
    B.put(B.box((W + 0.1, 0.12, 0.27), (0, 0.1, 0), bev=0.04), L.trim)                             # 날밑
    gem(L, 0.115, (0, -0.01, 0.13), (1, 1, 0.8))
    gem(L, 0.115, (0, -0.01, -0.13), (1, 1, 0.8), bezel=False)
    G = 0.52
    ycyl(0.1, -0.13 - G, -0.1, L.leather if not L.legend else L.black, verts=24)                   # 손잡이
    for k in range(3): yring(0.1, 0.03, -0.13 - G * (0.2 + 0.3 * k), L.trim)
    B.put(B.sphere(0.19, (0, -0.13 - G - 0.13, 0), (1, 1, 0.85)), L.trim)                          # 칼머리
    yring(0.11, 0.04, -0.13 - G + 0.0, L.trim)
    # 전설: 날 뿌리를 감싸는 금 혀
    lg = B.put(B.extrude([(-0.16, 0.1), (0.16, 0.1), (0.16, 0.36), (0, 0.6), (-0.16, 0.36)], T + 0.05, 0.02), L.trim, smooth=False)
    lg2 = B.put(B.extrude([(-0.075, 0.2), (0.075, 0.2), (0.075, 0.33), (0, 0.45), (-0.075, 0.33)], T + 0.09, 0.02), L.gem, smooth=False)
    flourish([lg, lg2], L.legend)
    finish('sword', v, 66, 0, 45)

# ───────── 창: 날 끝이 오른쪽 위 ─────────
def lance(v):
    L = begin(v)
    Y0 = -1.28; YH = 0.72                                                                          # 자루 끝 · 날 뿌리
    ycyl(0.085, Y0, YH, L.wood, verts=24)
    hd = loft([(YH - 0.02, diasec(0.2, 0.16)), (YH + 0.2, diasec(0.56, 0.17)), (YH + 0.4, diasec(0.68, 0.17)), (YH + 0.8, diasec(0.5, 0.14))], tip=(0, YH + 1.3, 0))
    B.put(hd, L.metal, smooth=False)                                                               # 잎 꼴 창날
    B.put(loft([(YH + 0.12, diasec(0.12, 0.2)), (YH + 0.4, diasec(0.16, 0.2)), (YH + 0.75, diasec(0.1, 0.16))], tip=(0, YH + 1.0, 0)), L.metal_d, smooth=False)   # 가운데 등줄
    ycyl(0.105, YH - 0.34, YH + 0.04, L.trim, r2=0.14, verts=32)                                   # 물미
    yring(0.115, 0.04, YH - 0.34, L.trim); yring(0.145, 0.045, YH + 0.03, L.trim)
    for sx in (-1, 1):                                                                             # 날개 (창날 아래 가로 돌기)
        B.put(B.extrude(chaikin([(sx * 0.08, YH - 0.22), (sx * 0.34, YH - 0.2), (sx * 0.42, YH - 0.02), (sx * 0.3, YH - 0.1), (sx * 0.08, YH - 0.1)], 1), 0.12, 0.03), L.trim, smooth=True)
    gem(L, 0.1, (0, YH + 0.3, 0.1), (1, 1.5, 0.7), bezel=False)
    gem(L, 0.1, (0, YH + 0.3, -0.1), (1, 1.5, 0.7), bezel=False)
    ycyl(0.1, -0.62, -0.12, L.leather if not L.legend else L.black, verts=24)                      # 손 감개
    yring(0.1, 0.035, -0.62, L.trim); yring(0.1, 0.035, -0.12, L.trim)
    ycyl(0.11, Y0 - 0.02, Y0 + 0.14, L.trim, verts=24); yring(0.11, 0.035, Y0 + 0.14, L.trim)       # 물미 끝
    B.put(loft([(Y0 - 0.02, [(0.11 * math.cos(a), 0.11 * math.sin(a)) for a in [2 * PI * i / 16 for i in range(16)]])], tail=(0, Y0 - 0.3, 0)), L.trim)
    # 전설: 물미에 맨 제비꼬리 기
    pn = chaikin([(-0.06, YH - 0.4), (-0.06, YH - 0.66), (-0.4, YH - 0.72), (-0.72, YH - 0.92), (-0.52, YH - 0.66), (-0.74, YH - 0.48), (-0.4, YH - 0.46)], 1)
    rb = [B.put(B.extrude(pn, 0.05, 0.018, loc=(0, 0, 0.0)), L.cloth, smooth=True)]
    flourish(rb, L.legend)
    finish('lance', v, 66, 0, 45)

# ───────── 활: 시위를 살짝 당긴 활과 화살 하나, 살촉이 오른쪽 위 ─────────
def bow(v):
    L = begin(v)
    limb = L.wood if not L.legend else (L.metal_d if v == 'gold' else L.cloth)             # 금 단계는 활대도 금 (어두운 금: 밝은 금은 허옇게 뜬다)
    up = [(0.62, 0.0), (0.6, 0.32), (0.47, 0.74), (0.22, 1.12), (0.03, 1.36), (-0.02, 1.5), (0.07, 1.66)]
    cl = spline([(x, -y) for (x, y) in up[:0:-1]] + up, 8)
    wd = lambda t: 0.04 + 0.2 * (1 - abs(2 * t - 1) ** 1.5)                                         # (곡선의 모깎기가 바깥으로 0.095 씩 더 부푼다)
    B.put(B.extrude(ribbon(cl, wd), 0.2, 0.095, 5), limb, smooth=True)                              # 활대
    rs = chaikin(mirror_y([(0.5, 0.0), (0.46, 0.2), (0.5, 0.36), (0.46, 0.58), (0.56, 0.6), (0.74, 0.4), (0.8, 0.22), (0.76, 0.0)]), 2)
    B.put(B.extrude(rs, 0.3, 0.1, 5), L.metal, smooth=True)                                       # 줌통 (금속)
    for yy in (-0.14, 0.0, 0.14):                                                                  # 줌 감개
        B.put(B.box((0.56, 0.085, 0.34), (0.63, yy, 0), bev=0.035), L.trim)
    for sy in (-1, 1):                                                                             # 고자 (활 끝 금속 마개)
        tp = spline([(x, sy * y) for (x, y) in up[4:]], 6)
        B.put(B.extrude(ribbon(tp, lambda t: 0.08 - 0.03 * t), 0.25, 0.1, 5), L.trim, smooth=True)
        B.put(B.extrude(ribbon(spline([(x, sy * y) for (x, y) in up[2:4]], 8)[3:6], lambda t: 0.3), 0.25, 0.06, 4), L.trim, smooth=True)   # 활대 가운데의 띠
        gem(L, 0.09, (0.62, sy * 0.38, 0.185), (1, 1, 0.8))
    NX = -0.3; TIPS = [(0.0, 1.48, 0.0), (0.0, -1.48, 0.0)]; NZ = 0.2
    for tpt in TIPS: rod(tpt, (NX, 0, NZ), 0.028, L.ivory)                                         # 시위
    B.put(B.cyl(0.048, 1.5, ((NX + 1.2) / 2, 0, NZ), (0, PI / 2, 0), verts=16), L.ivory)             # 화살대
    ah = loft([(1.12, diasec(0.12, 0.1)), (1.24, diasec(0.4, 0.12))], tip=(0, 1.72, 0)); ah.rotation_euler = (0, 0, -PI / 2); ah.location = (0, 0, NZ)
    B.put(ah, L.metal if not L.legend else L.trim, smooth=False)                                    # 살촉
    B.put(B.cyl(0.055, 0.1, (1.1, 0, NZ), (0, PI / 2, 0), verts=16), L.trim)
    for sy in (-1, 1):                                                                             # 깃
        B.put(B.extrude([(NX + 0.06, sy * 0.03), (NX + 0.42, sy * 0.03), (NX + 0.3, sy * 0.2), (NX - 0.04, sy * 0.2)], 0.035, 0.012, loc=(0, 0, NZ)), L.cloth if not L.legend else L.trim, smooth=False)
    # 전설: 줌통 위아래의 금 날개
    wg = []
    for sy in (-1, 1):
        wg.append(B.put(B.extrude(chaikin([(0.76, sy * 0.44), (1.04, sy * 0.54), (1.16, sy * 0.82), (0.92, sy * 0.74), (0.7, sy * 0.66)], 1), 0.12, 0.035), L.trim, smooth=True))
    flourish(wg, L.legend)
    finish('bow', v, 68, 0, -45)

def mirror_y(half):
    """위쪽 절반(y >= 0)을 받아 위아래 대칭 다각형으로"""
    return list(half) + [(x, -y) for (x, y) in reversed(half) if y > 1e-6]

# ───────── 철퇴(지팡이 칸): 날개 달린 머리가 오른쪽 위 ─────────
def wand(v):
    L = begin(v)
    Y0 = -1.3; HY = 0.8                                                                           # 자루 끝 · 머리 가운데
    ycyl(0.095, Y0, HY, L.wood, verts=24)
    ycyl(0.115, Y0 + 0.1, Y0 + 0.74, L.leather if not L.legend else L.black, verts=24)              # 손잡이
    for yy in (Y0 + 0.1, Y0 + 0.42, Y0 + 0.74): yring(0.115, 0.035, yy, L.trim)
    B.put(B.sphere(0.17, (0, Y0 - 0.02, 0), (1, 0.85, 1)), L.trim)                                  # 자루 끝 구슬
    ycyl(0.13, HY - 0.7, HY - 0.4, L.trim, r2=0.22, verts=32); yring(0.135, 0.04, HY - 0.7, L.trim)   # 머리 받침
    RB = 0.46
    B.put(B.sphere(RB, (0, HY, 0)), L.metal)                                                        # 쇠 공
    dirs = [(math.cos(k * PI / 3), 0.0, math.sin(k * PI / 3)) for k in range(6)]                    # 가시: 가운데 둘레 여섯 · 위쪽 둘레 여섯 · 꼭대기 하나 (금 가시가 별 꼴 윤곽을 만든다)
    dirs += [(math.cos(rad(48)) * math.cos(k * PI / 3 + PI / 6), math.sin(rad(48)), math.cos(rad(48)) * math.sin(k * PI / 3 + PI / 6)) for k in range(6)]
    dirs += [(math.cos(rad(-46)) * math.cos(k * PI / 3 + PI / 6), math.sin(rad(-46)), math.cos(rad(-46)) * math.sin(k * PI / 3 + PI / 6)) for k in range(6)]
    for d in dirs + [(0, 1, 0)]:
        dv = Vector(d); top = d == (0, 1, 0); h = 0.44 if top else 0.34
        bpy.ops.mesh.primitive_cone_add(radius1=0.15 if top else 0.13, radius2=0.0, depth=h, vertices=24, location=Vector((0, HY, 0)) + dv * (RB - 0.03 + h / 2)); o = bpy.context.object
        o.rotation_euler = dv.to_track_quat('Z', 'Y').to_euler(); B.put(o, L.trim)
    gem(L, 0.16, (0, HY, RB - 0.05), (1, 1, 0.7))                                                   # 앞의 보석
    # 전설: 머리 받침의 금 날개 한 쌍
    wg = []
    for sx in (-1, 1):
        wg.append(B.put(B.extrude(chaikin([(sx * 0.1, HY - 0.74), (sx * 0.4, HY - 0.88), (sx * 0.5, HY - 1.12), (sx * 0.3, HY - 1.0), (sx * 0.1, HY - 0.96)], 1), 0.1, 0.03), L.trim, smooth=True))
    flourish(wg, L.legend)
    finish('wand', v, 66, 0, 45)

# ───────── 지팡이: 구슬을 품은 초승달 머리가 오른쪽 위 ─────────
def staff(v):
    L = begin(v)
    Y0 = -1.7; CY = 1.12; RO = 0.66                                            # 자루 끝 · 구슬 가운데 · 초승달 바깥/안 반지름
    head = L.cloth if not L.legend else (L.metal if v != 'gold' else L.metal)
    ycyl(0.09, Y0, CY - RO + 0.05, L.wood, verts=24)
    RC = 0.56; a0 = rad(44); n = 48                                                                # 초승달: 아래가 두껍고 뿔 끝이 뭉툭한 띠
    arc = [(RC * math.cos(a), CY + RC * math.sin(a)) for a in [PI / 2 + a0 + (2 * PI - 2 * a0) * i / n for i in range(n + 1)]]
    B.put(B.extrude(ribbon(arc, lambda t: 0.1 + 0.24 * math.sin(PI * t) ** 1.5), 0.24, 0.045, 4), head, smooth=True)
    for sx in (-1, 1):
        B.put(B.sphere(0.1, (sx * RC * math.sin(a0), CY + RC * math.cos(a0), 0)), L.trim)                          # 뿔 끝 구슬
    gem(L, 0.33, (0, CY + 0.03, 0), bezel=False)                                                    # 구슬
    ycyl(0.11, CY - RO - 0.34, CY - RO + 0.06, L.trim, r2=0.2, verts=32)                            # 머리 받침
    yring(0.115, 0.04, CY - RO - 0.34, L.trim); yring(0.2, 0.045, CY - RO + 0.05, L.trim)
    ycyl(0.105, -0.72, -0.2, L.leather if not L.legend else L.black, verts=24)                      # 손 감개
    yring(0.105, 0.035, -0.72, L.trim); yring(0.105, 0.035, -0.2, L.trim)
    ycyl(0.11, Y0 - 0.02, Y0 + 0.16, L.trim, verts=24); B.put(B.sphere(0.13, (0, Y0 - 0.05, 0)), L.trim)
    # 전설: 구슬을 도는 금 고리
    rg = B.put(B.torus(0.42, 0.03, (0, CY + 0.03, 0), (rad(-50), rad(25), 0)), L.trim)
    flourish(rg, L.legend)
    finish('staff', v, 66, 0, 45)

# ───────── 권갑: 불끈 쥔 쇠 장갑 ─────────
def fist(v):
    L = begin(v)
    SY = 0.86
    c = B.lathe([(0.0, -1.3), (0.66, -1.3), (0.7, -1.22), (0.56, -0.8), (0.47, -0.5), (0.45, -0.36), (0.0, -0.36)], 48); c.scale = (1, SY, 1); B.put(c, L.metal)   # 토시
    B.put(B.torus(0.69, 0.07, (0, 0, -1.24)), L.trim).scale = (1, SY, 1)
    b = B.put(B.cyl(0.5, 0.22, (0, 0, -0.5), verts=48), L.leather if not L.legend else L.black); b.scale = (1, SY, 1)   # 손목 끈
    B.put(B.box((0.2, 0.1, 0.28), (0.0, -0.46, -0.5), bev=0.03), L.trim)                            # 끈의 죔쇠
    hb = B.box((1.08, 0.8, 0.84), (0, 0.02, 0.08), bev=0.2, seg=5); B.put(hb, L.metal_d)             # 손등 몸
    B.put(B.box((0.98, 0.5, 0.12), (0, 0.16, 0.5), bev=0.05), L.metal)                              # 손등 판
    xs = (-0.405, -0.135, 0.135, 0.405); hs = (-0.05, 0.03, 0.04, -0.02)
    for x, h in zip(xs, hs):                                                                       # 손가락 넷: 위 마디 · 아래 마디 · 너클의 징
        B.put(B.box((0.25, 0.42, 0.34), (x, -0.3, 0.33 + h), bev=0.09, seg=4), L.metal)
        B.put(B.box((0.235, 0.34, 0.36), (x, -0.3, 0.04 + h * 0.5), bev=0.08, seg=4), L.metal)
        s = B.cyl(0.085, 0.12, (x, -0.42, 0.5 + h), (rad(40), 0, 0), verts=20, r2=0.02); B.put(s, L.trim)
    th = B.box((0.66, 0.3, 0.29), (-0.2, -0.52, -0.2), (0, rad(14), rad(-6)), bev=0.12, seg=5); B.put(th, L.metal)   # 엄지
    B.put(B.box((0.2, 0.31, 0.3), (0.02, -0.535, -0.245), (0, rad(14), rad(-6)), bev=0.06), L.trim)  # 엄지 마디의 금 띠
    gem(L, 0.13, (0, 0.2, 0.55), (1, 1, 0.7))
    g2 = gem(L, 0.12, (0, -0.56, -0.92), (1, 0.6, 1), bezel=False)
    B.put(B.torus(0.125, 0.04, (0, -0.545, -0.92), (PI / 2, 0, 0)), L.trim)
    # 전설: 토시 옆에 선 금 깃
    fn = []
    for sx in (-1, 1):
        fn.append(B.put(B.extrude(chaikin([(sx * 0.5, -1.12), (sx * 0.74, -1.02), (sx * 0.86, -0.6), (sx * 0.66, -0.74), (sx * 0.5, -0.7)], 1), 0.1, 0.03, rot=(PI / 2, 0, 0)), L.trim, smooth=True))
    flourish(fn, L.legend)
    finish('fist', v, 16, -28, 14)

JOBS = {'sword': sword, 'lance': lance, 'bow': bow, 'wand': wand, 'staff': staff, 'fist': fist}
todo = []
for a in (ARGS or list(JOBS)):
    cat, _, v = a.partition(':')
    todo += [(cat, v)] if v else [(cat, x) for x in GL.variants(cat)]
for cat, v in todo:
    JOBS[cat](v); print('DONE', cat, v, flush=True)
