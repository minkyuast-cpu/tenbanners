# 세계 조각 B4 — 전민동의 네 곳(대화공단 · 엑스포코아 · 중앙광장 연무장 · 근린공원)과 거리의 깃발 · 깃대 · 연못 둘레
#   python world_b4.py <out dir> [이름 …]      (WS=<표본 수> · RS=<해상도 %> 로 빨리 볼 수 있다)
#   world_b1.py 의 도우미와 재질을 그대로 쓴다: 영웅관 · 성당 · 민가와 같은 손, 같은 빛, 같은 카메라.
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector, Matrix, Euler, noise
import bl_lib as B, world_lib as W
import world_b1 as Q
from world_b1 import *

OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/w4'
ONLY = sys.argv[2:]
RS = int(os.environ.get('RS', '100'))
W.FRAME['tall'] = (3.0, 480, 0.90)      # 깃대: 가로 3칸, 원점은 위에서 90%
U = lambda a, b: Q.R.uniform(a, b)

def begin(kind='big'):
    start(kind); bpy.context.scene.render.resolution_percentage = RS

# ───────────────────────── 함석 (골함석) ─────────────────────────
def tin_mat(zinc=('#8d9aa6', '#9fabb4', '#7c8a97'), rust='#9a5a36', k=0.45, odd=0.1):
    """골함석: 장마다 빛깔이 조금 다르고, 군데군데 녹이 번진다. odd = 통째로 녹슨 장의 몫"""
    m = B.mat('tin', hx(zinc[0]), 0.35, 0.5); nt = m.node_tree; b = nt.nodes['Principled BSDF']; L = nt.links
    g = nt.nodes.new('ShaderNodeNewGeometry'); cr = nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'CONSTANT'
    e = cr.color_ramp.elements; cols = list(zinc) + [zinc[1], zinc[0]]; e[0].color = hx(cols[0]); e[1].position = 1 - odd; e[1].color = hx(rust, 0.85)
    for i in range(1, 5): q = e.new(i * (1 - odd) / 5); q.color = hx(cols[i])
    L.new(g.outputs['Random Per Island'], cr.inputs[0])
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (5, 2.2, 2.2); no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1.0; no.inputs['Detail'].default_value = 4
    L.new(tc.outputs['Object'], mp.inputs[0]); L.new(mp.outputs[0], no.inputs['Vector'])
    r2 = nt.nodes.new('ShaderNodeMapRange'); r2.inputs[1].default_value = 0.52; r2.inputs[2].default_value = 0.68; r2.inputs[4].default_value = k; L.new(no.outputs[0], r2.inputs[0])
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(r2.outputs[0], mx.inputs[0]); L.new(cr.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = hx(rust)
    L.new(mx.outputs[2], b.inputs['Base Color']); return m

def tin(p0, u, d, Wd, L, mat, sw=0.44, sl=0.6, amp=0.018, waves=6, under=True):
    """비탈 한 면에 골함석을 겹쳐 깐다 (골은 비탈을 따라 내려간다). waves = 한 장의 골 수"""
    p0 = Vector(p0); u = Vector(u).normalized(); d = Vector(d).normalized(); n = u.cross(d)
    if n.z < 0: n = -n
    cols = max(1, round(Wd / sw)); rows = max(1, round(L / sl)); w = Wd / cols; h = L / rows; bm = bmesh.new()
    for j in range(rows):
        for i in range(cols):
            k = waves * 6; lift = 0.02 * ((rows - j) % 2) + U(0, 0.006); ov = 0.05
            a = p0 + u * (i * w) + d * (j * h); top = []; bot = []; e = U(-0.012, 0.014) if j == rows - 1 else 0
            for q in range(k + 1):
                x = q / k * (w + 0.012); z = amp * math.cos(2 * PI * q / 6)
                top.append(bm.verts.new(a + u * x + n * (z + lift))); bot.append(bm.verts.new(a + u * x + d * (h + (ov if j < rows - 1 else e)) + n * (z + 0.028 + lift)))
            t2 = [bm.verts.new(v.co - n * 0.014) for v in bot]
            for q in range(k):
                f = bm.faces.new((top[q], top[q + 1], bot[q + 1], bot[q])); f.smooth = True; bm.faces.new((bot[q], bot[q + 1], t2[q + 1], t2[q]))
    me = bpy.data.meshes.new('tin'); bm.to_mesh(me); bm.free(); o = B.obj('tin', me); me.materials.append(mat)
    if under:
        ms = MB(); ms.boxm(basis(u * (Wd - 0.02), d * (L - 0.03), n * 0.05, p0 + u * Wd / 2 + d * L / 2 - n * 0.045)); ms.done(M('#33302e', 0.9), 0)
    return o

def tin_wall(spans, y, mat, wave=0.062, amp=0.012, sheet=6):
    """앞을 보는 골함석 벽. spans = [(x0, x1, z0, 함수 x→윗높이)]"""
    bm = bmesh.new()
    for (x0, x1, z0, top) in spans:
        nw = max(1, round((x1 - x0) / wave)); w = (x1 - x0) / nw; i = 0
        while i < nw:
            m = min(sheet, nw - i); prev = None; lift = U(0, 0.008)
            for q in range(m * 6 + 1):
                x = x0 + (i + q / 6) * w; yy = y - lift - amp * (1 + math.cos(2 * PI * q / 6)); v = (bm.verts.new((x, yy, z0)), bm.verts.new((x, yy, max(z0 + 0.005, top(min(x, x1 - 1e-4))))))
                if prev: f = bm.faces.new((prev[0], v[0], v[1], prev[1])); f.smooth = True
                prev = v
            i += m
    me = bpy.data.meshes.new('tinw'); bm.to_mesh(me); bm.free(); o = B.obj('tinw', me); me.materials.append(mat); return o

def brick(mb, x0, x1, y, z0, z1, holes=()): stones(mb, x0, x1, y, z0, z1, bh=0.085, bw=0.18, dep=0.03, gap=0.012, holes=holes)
def brick_mat(col='#ab5a40', var=0.2): return M(col, 0.88, var, 0.0, 0.014, 0.3)

def ring_stack(mb, cx, cy, r, z0, z1, bh, n, dep=0.05, taper=0.0):
    """둥근 굴뚝: 벽돌을 켜마다 엇갈려 두른다."""
    rows = max(1, round((z1 - z0) / bh)); h = (z1 - z0) / rows
    for j in range(rows):
        rr = r * (1 - taper * (j + 0.5) / rows); L = 2 * PI * rr / n
        for i in range(n):
            a = 2 * PI * (i + (0.5 if j % 2 else 0)) / n; mb.box((L - 0.011, dep, h - 0.011), (cx + rr * math.cos(a), cy + rr * math.sin(a), z0 + (j + 0.5) * h), (0, 0, a + PI / 2))

# ═════════════════════════ 대화공단 (대장간) ═════════════════════════
def sp_shop_forge():
    """톱니 지붕의 작은 공장: 벽돌 밑벽 · 골함석 벽 · 활짝 연 큰 문 안의 붉은 화로와 모루 · 벽돌 굴뚝"""
    begin(); yF = -0.72; yB = 0.86; xa, xb = -0.98, 1.4; steel = '#36404c'; mo = M('#4a3b36', 0.95)
    NT = 3; tw = (xb - xa) / NT; zE = 1.06; rise = 0.54; lean = 0.2      # 톱니: 왼쪽에서 오르다 오른쪽 유리창으로 뚝 떨어진다
    def ztop(x):
        t = ((x - xa) % tw); r = tw - lean
        return zE + rise * (t / r if t <= r else (tw - t) / lean)
    foundation(xa, xb, yF, yB, 0.1, col='#8d8983'); dx = 0.5; dz = 0.96
    # 속: 문만 뚫어 놓는다 (안쪽 화로의 빛이 새어 나온다)
    for (a, b) in ((xa, -dx), (dx, xb)): P(B.box((b - a, yB - yF, zE), ((a + b) / 2, (yF + yB) / 2, zE / 2)), mo)
    P(B.box((2 * dx, yB - yF, zE - dz), (0, (yF + yB) / 2, (dz + zE) / 2)), mo); P(B.box((2 * dx, 0.1, 1.0), (0, 0.28, 0.5)), M('#3c2a25', 0.95)); P(B.box((2 * dx, 1.1, 0.03), (0, -0.2, 0.105)), M('#544a46', 0.9))
    mb = MB(); mb.wall([(xa, zE - 0.02)] + [p for i in range(NT) for p in ((xa + i * tw + tw - lean, zE + rise), (xa + (i + 1) * tw, zE))][::1], yF + 0.03, 0.05); mb.done(mo, 0)
    mb = MB(); brick(mb, xa, xb, yF, 0.1, 0.5, holes=[(-dx, dx, 0, 1)]); mb.done(brick_mat(), 0.007, 2, 'brick')
    mt = MB(); mt.box((-dx - xa, 0.09, 0.05), ((xa - dx) / 2, yF - 0.03, 0.52)); mt.box((xb - dx, 0.09, 0.05), ((xb + dx) / 2, yF - 0.03, 0.52)); mt.done(stone_mat('#c9c0ad', 0.08), 0.01, 2)
    wt = tin_mat(('#7ba0a0', '#89acab', '#6c9192'), '#a0603c', 0.4, 0.0)
    tin_wall([(xa, -dx, 0.54, ztop), (-dx, dx, dz, ztop), (dx, xb, 0.54, ztop)], yF, wt)
    # 톱니마다: 왼쪽에서 오르는 골함석 비탈 + 오른쪽으로 기운 유리창 (안의 불빛)
    roof = tin_mat(('#929da5', '#a2acb2', '#828e98'), '#9a5a36', 0.5, 0.14); my = MB(); y0, y1 = yF - 0.12, yB + 0.1; tins = []
    for i in range(NT):
        x0 = xa + i * tw; xr = x0 + tw - lean; L = math.hypot(tw - lean, rise); tins.append(tin((xr, y0, zE + rise + 0.03), (0, 1, 0), (-(tw - lean), 0, -rise), y1 - y0, L, roof, sw=0.36, sl=0.9, under=False))
        mb = MB(); mb.prism([(x0, zE - 0.03), (xr, zE + rise - 0.03), (x0 + tw, zE - 0.03)], basis((1, 0, 0), (0, 0, 1), (0, -(yB - yF - 0.02), 0), (0, (yF + yB) / 2 + 0.02, 0))); mb.done(M('#33302e', 0.9), 0)
        p = Vector((xr + 0.02, 0, zE + rise)); q = Vector((x0 + tw + 0.01, 0, zE + 0.05)); d = (q - p); dl = d.length; d.normalize(); nn = Vector((-d.z, 0, d.x)); nn = nn if nn.x > 0 else -nn; mid = (p + q) / 2
        mg = MB(); mg.boxm(basis(d * dl, (0, yB - yF - 0.02, 0), nn * 0.02, Vector((mid.x, (yF + yB) / 2, mid.z)) + nn * 0.0)); mg.done(EM('#ffb955', 1.25), 0)
        for k in range(6): my.boxm(basis(d * dl, (0, 0.035, 0), nn * 0.05, Vector((mid.x, yF + 0.02 + (yB - yF - 0.04) * k / 5, mid.z))))
        for e in (0.0, 1.0): c = p + (q - p) * e; my.boxm(basis(d * 0.05, (0, yB - yF + 0.08, 0), nn * 0.06, Vector((c.x, (yF + yB) / 2, c.z))))
        # 앞 박공의 테 (톱니 윤곽) · 삼각 창
        a = math.atan2(rise, tw - lean); my.box((L + 0.06, 0.05, 0.07), ((x0 + xr) / 2, y0 + 0.0, zE + rise / 2 + 0.01), (0, -a, 0)); a2 = math.atan2(rise, lean); my.box((math.hypot(lean, rise), 0.05, 0.06), ((xr + x0 + tw) / 2 + 0.01, y0 + 0.02, zE + rise / 2), (0, a2, 0))
    B.join(tins, 'roof'); my.done(M(steel, 0.55, 0.0, 0.3), 0.008, 1, 'steel')
    for i in (2,):      # 격자창 (왼쪽은 밀어 연 문짝, 가운데는 간판)
        x0 = xa + i * tw; x = x0 + tw * 0.52; window(x, yF - 0.02, 0.66, 0.34, 0.3, frame=steel, bars=(2, 1), glow='#ffb450', gs=2.2, fw=0.04, sill=False)
    # 큰 문: 강철 문틀 · 레일 · 양옆으로 밀어 연 함석 문짝
    mf = MB()
    for s in (-1, 1): mf.box((0.07, 0.12, dz - 0.05), (s * (dx + 0.01), yF - 0.02, 0.08 + dz / 2))
    mf.box((2 * dx + 0.16, 0.13, 0.09), (0, yF - 0.03, dz + 0.04)); mf.box((2.0, 0.05, 0.035), (0.05, yF - 0.1, dz + 0.0)); mf.done(M(steel, 0.5, 0.0, 0.4), 0.01, 2, 'frame')
    dm = tin_mat(('#c9583a', '#d2633f', '#bf5136'), '#7d4a30', 0.3, 0.0); tin_wall([(-0.86, -0.5, 0.14, lambda x: dz - 0.06), (0.5, 0.74, 0.14, lambda x: dz - 0.06)], yF - 0.07, dm, 0.06, 0.01); mi = MB()
    for (a, b) in ((-0.86, -0.5), (0.5, 0.74)):
        for zz in (0.16, 0.52, dz - 0.09): mi.box((b - a, 0.025, 0.045), ((a + b) / 2, yF - 0.105, zz))
        for x in (a, b): mi.box((0.035, 0.03, dz - 0.2), (x, yF - 0.1, 0.52))
    mi.done(M(steel, 0.5, 0.0, 0.4), 0.005, 1); P(B.box((1.06, 0.2, 0.05), (0, yF - 0.12, 0.025), bev=0.018), M('#8d8983', 0.85))
    # 문 안: 벽돌 화로와 숯불, 문턱의 큰 모루
    mh = MB(); stones(mh, -0.44, 0.06, -0.56, 0.1, 0.32, bh=0.072, bw=0.14, dep=0.03, back=0.36); mh.done(M('#a04f38', 0.9, 0.15), 0.006, 1); P(B.box((0.56, 0.42, 0.05), (-0.19, -0.41, 0.335), bev=0.012), stone_mat('#b9b0a0', 0.08)); mc = MB()
    for i in range(26): mc.ball(U(0.035, 0.055), (U(-0.38, 0.0), U(-0.54, -0.3), 0.37 + U(0, 0.03)), (1, 1, 0.7), 8)
    mc.done(EM('#ff4210', 6.0), 0); mc = MB()
    for (x, y, h, r) in ((-0.32, -0.4, 0.17, 0.055), (-0.2, -0.42, 0.27, 0.075), (-0.08, -0.4, 0.19, 0.055)): mc.cyl(r, h, (x, y, 0.37 + h / 2), verts=8, r2=0.004)
    mc.done(EM('#ffb634', 9.0), 0); B.area((-0.1, -0.3, 0.88), 16, 0.4, (1.0, 0.36, 0.1), (0.05, -0.5, 0.1)); stump(0.28, -0.72, 0.13, 0.15); anvil(0.3, -0.73, 0.15, 1.2); hammer(0.33, -0.73, 0.415, 0.4, 0.95)
    mb = MB()
    for i in range(7): mb.ball(0.012, (0.12 + U(-0.12, 0.14), -0.6, 0.45 + U(0, 0.2)), seg=6)
    mb.done(EM('#ffd060', 9.0), 0)
    sign('anvil', 0.12, yF - 0.17, 1.52, 0.235, 28, board='#27313c', hang=0); P(B.box((0.05, 0.12, 0.3), (0.12, yF - 0.08, 1.4)), IRON())
    # 벽돌 굴뚝 (왼쪽 뒤에서 솟는다) · 흰 띠 둘 · 불빛 새는 아가리
    cx, cy = -1.22, -0.12; mb = MB(); brick(mb, cx - 0.27, cx + 0.27, cy - 0.25, 0.0, 0.62); mb.done(brick_mat('#9c4f39'), 0.007, 2); P(B.box((0.52, 0.5, 0.62), (cx, cy, 0.31)), mo); P(B.box((0.6, 0.56, 0.07), (cx, cy - 0.01, 0.65), bev=0.014), stone_mat('#c9c0ad', 0.08))
    P(B.box((0.3, 0.04, 0.26), (cx, cy - 0.275, 0.26)), EM('#ff5a1a', 4.0)); mg = MB()
    for k in range(5): mg.box((0.024, 0.04, 0.28), (cx - 0.12 + k * 0.06, cy - 0.3, 0.26))
    for zz in (0.11, 0.41): mg.box((0.38, 0.05, 0.045), (cx, cy - 0.3, zz))
    mg.done(IRON(), 0.005, 1); P(B.cyl(0.175, 2.1, (cx, cy, 1.7), verts=24, r2=0.13), mo, True); ms = MB(); ring_stack(ms, cx, cy, 0.2, 0.68, 2.86, 0.085, 10, 0.05, 0.24); ms.done(brick_mat(), 0.007, 2, 'stack')
    for zz, rr in ((2.3, 0.193), (2.56, 0.187)): P(B.cyl(rr, 0.12, (cx, cy, zz), verts=32, bev=0.006), M('#e9e0cc', 0.85), True)
    mk = MB(); ring_stack(mk, cx, cy, 0.175, 2.84, 2.95, 0.11, 9, 0.11); mk.done(stone_mat('#c9c0ad', 0.08), 0.014, 2); P(B.cyl(0.11, 0.02, (cx, cy, 2.9), verts=20), EM('#ff5a18', 2.6))
    # 앞마당: 칼 담은 통 · 담금질 통 · 숯더미 · 쇠막대 · 톱니바퀴
    barrel(1.16, -0.96, 0.13, 0.3, lid=False)
    for (ex, ey, rx, ry, LL) in ((-0.03, 0.0, 0.1, -0.14, 0.56), (0.05, 0.02, -0.06, 0.16, 0.5), (0.0, -0.04, 0.14, 0.03, 0.46)): sword(1.16 + ex, -0.96 + ey, 0.06, (rx, ry, 0), LL, 0.05)
    barrel(0.76, -0.98, 0.115, 0.21, wood='#6e4a2c'); P(B.cyl(0.09, 0.01, (0.76, -0.98, 0.198), verts=16), M('#4a8ab0', 0.15)); mb = MB()
    for i in range(24): mb.ball(U(0.03, 0.06), (-1.2 + U(-0.17, 0.17), -0.8 + U(-0.08, 0.08), U(0.02, 0.1)), (1, 1, 0.8), 6)
    mb.done(M('#2a282e', 0.55), 0); gp = []
    for i in range(36): a = 2 * PI * i / 36; r = 0.17 if i % 4 < 2 else 0.135; gp += [(r * math.cos(a), r * math.sin(a))]
    o = P(B.extrude(gp, 0.05, 0.008, 2, holes=[B.circle_pts(0.055, 16)]), M('#8a6a4a', 0.4, 0.0, 0.8)); xf([o], TR((-0.72, -0.9, 0.17), (rad(66), 0, 0.15))); mp = MB()
    for i in range(6): mp.cyl(0.017, 0.8, (1.36 + (i % 3) * 0.036, -0.79 + (i // 3) * 0.03, 0.4), (rad(-9), rad(5), 0), 8)
    mp.done(M('#8d97a3', 0.35, 0.15, 0.9), 0); W.finish('sp_shop_forge', OUT)

# ═════════════════════════ 엑스포코아 (잡화점) ═════════════════════════
def fruit_bin(x, y, w, cols, z=0.2, d=0.24, tilt=26, r=0.042, seed=3):
    """앞으로 기운 과일 칸: 칸마다 한 가지 과일을 쌓는다."""
    rr = random.Random(seed); n = len(cols); cw = w / n; mx = TR((x, y, z), (rad(tilt), 0, 0)); mb = MB()
    mb.boxm(mx @ TR((0, 0, 0), size=(w, d, 0.03)))
    for s in (-1, 1): mb.boxm(mx @ TR((0, s * d / 2, 0.045), size=(w + 0.03, 0.026, 0.1)))
    for i in range(n + 1): mb.boxm(mx @ TR((-w / 2 + i * cw, 0, 0.045), size=(0.026, d, 0.1)))
    mb.done(M('#a8743f', 0.8, 0.1), 0.006, 2, 'bin'); ml = MB()
    for s in (-1, 1): ml.box((0.04, 0.04, z), (x + s * (w / 2 - 0.04), y - 0.07, z / 2)); ml.box((0.04, 0.04, z + 0.1), (x + s * (w / 2 - 0.04), y + 0.09, (z + 0.1) / 2))
    ml.done(M('#7a5230', 0.8), 0.006, 1)
    for i, c in enumerate(cols):
        mf = MB(); x0 = -w / 2 + (i + 0.5) * cw; nx = max(2, int((cw - 0.04) / (r * 1.9))); ny = max(2, int((d - 0.03) / (r * 1.9)))
        for ky in range(ny):
            for kx in range(nx): mf.ball(r * rr.uniform(0.92, 1.06), mx=mx @ TR((x0 + (kx - (nx - 1) / 2) * r * 1.95, (ky - (ny - 1) / 2) * r * 1.95, 0.055)), seg=12)
        for ky in range(ny - 1):
            for kx in range(nx - 1): mf.ball(r, mx=mx @ TR((x0 + (kx - (nx - 2) / 2) * r * 1.95, (ky - (ny - 2) / 2) * r * 1.95, 0.055 + r * 1.3)), seg=12)
        mf.done(M(c, 0.4, 0.12, 0.0, 0.012), 0, 1, 'fruit')

def potion(x, y, z, col, s=1.0):
    """둥근 물약병 (빛나는 물 · 코르크)"""
    P(B.lathe([(0, 0), (0.045 * s, 0), (0.066 * s, 0.035 * s), (0.066 * s, 0.07 * s), (0.045 * s, 0.1 * s), (0.02 * s, 0.115 * s), (0.02 * s, 0.15 * s), (0.028 * s, 0.155 * s), (0, 0.16 * s)], 16, (x, y, z)), EM(col, 0.75), True)
    P(B.cyl(0.018 * s, 0.035 * s, (x, y, z + 0.172 * s), verts=8), M('#a8743f', 0.8)); P(B.sphere(0.014 * s, (x - 0.028 * s, y - 0.052 * s, z + 0.07 * s), (1, 0.5, 1.4), 8), EM('#ffffff', 1.0))

def sp_shop_item():
    begin(); yF = -0.7; xa, xb = -1.28, 1.28; pl = '#efe2c6'; teal = '#2b8a8c'; deep = '#1f6468'
    foundation(xa, xb, yF, 0.85, 0.14, col='#a39d92'); plaster(xa, xb, yF, 0.85, 0.1, 1.14, pl)
    yb = yF - 0.03; mq = MB()
    for s in (-1, 1):
        for i in range(8): mq.box((0.2 if i % 2 else 0.14, 0.09, 0.11), (s * (1.29 - (0.1 if i % 2 else 0.07)), yF - 0.02, 0.2 + i * 0.118))
    mq.done(stone_mat('#cfc5b0', 0.08), 0.014, 2, 'quoin')
    beams([((xb - xa + 0.04, 0.09, 0.09), (0, yb, 1.07)), ((0.09, 0.1, 0.94), (-0.36, yb, 0.56)), ((0.09, 0.1, 0.94), (0.36, yb, 0.56))], deep)
    # 가운데: 유리 든 쌍여닫이문 (안의 불빛)
    P(B.box((0.62, 0.03, 0.8), (0, yF - 0.01, 0.5)), EM('#ffcf7a', 1.7)); md = MB()
    for s in (-1, 1):
        for xx in (0.03, 0.29): md.box((0.05, 0.05, 0.8), (s * xx, yF - 0.03, 0.5))
        for zz, hh in ((0.2, 0.2), (0.55, 0.035), (0.88, 0.06)): md.box((0.28, 0.045, hh), (s * 0.16, yF - 0.03, zz))
    md.box((0.72, 0.1, 0.08), (0, yF - 0.03, 0.94)); md.done(M(teal, 0.6, 0.05), 0.01, 2, 'door')
    for s in (-1, 1): P(B.cyl(0.013, 0.16, (s * 0.075, yF - 0.075, 0.48), verts=8), GOLD(), True)
    P(B.box((0.86, 0.26, 0.05), (0, yF - 0.16, 0.025), bev=0.018), M('#9a958c', 0.85)); P(B.box((0.66, 0.16, 0.05), (0, yF - 0.1, 0.075), bev=0.018), M('#aaa49a', 0.85))
    # 양쪽 진열창
    for s in (-1, 1): window(s * 0.82, yF, 0.44, 0.7, 0.42, frame=deep, bars=(2, 0), sill=False, glow='#ffd488', gs=1.9)
    # 왼쪽: 과일 진열대 두 단
    fruit_bin(-0.84, -0.86, 0.8, ('#d8372b', '#f0a424', '#7fb53a'), 0.33, 0.2, 30, seed=2)
    fruit_bin(-0.84, -1.07, 0.86, ('#f4c93a', '#c8324a', '#e8762a'), 0.14, 0.2, 30, seed=5)
    # 오른쪽: 물약 선반 두 단
    ms = MB()
    for (yy, zz, dd) in ((-0.83, 0.42, 0.16), (-0.99, 0.2, 0.18)): ms.box((0.84, dd, 0.035), (0.84, yy, zz))
    for s in (-1, 1): ms.box((0.04, 0.36, 0.05), (0.84 + s * 0.38, -0.92, 0.17)); ms.box((0.045, 0.045, 0.42), (0.84 + s * 0.38, -0.83, 0.21)); ms.box((0.045, 0.045, 0.2), (0.84 + s * 0.38, -1.03, 0.1))
    ms.done(M('#a8743f', 0.8, 0.08), 0.008, 2, 'shelf')
    for i, c in enumerate(('#e0364e', '#3a8ae0', '#46c46e', '#a050d0', '#f0b02e')): potion(0.84 + (i - 2) * 0.16, -0.84, 0.438, c, 1.12 if i % 2 else 1.25)
    for i, c in enumerate(('#46c46e', '#f0b02e', '#e0364e', '#3a8ae0')): potion(0.84 + (i - 1.5) * 0.19, -1.0, 0.218, c, 1.3 if i % 2 else 1.15)
    # 청록 · 아이보리 줄무늬 차양: 두 쪽
    for s in (-1, 1): awning(s * 0.84 - 0.5, s * 0.84 + 0.5, yF - 0.0, 1.04, 0.3, 0.16, '#2f9a9a', '#f6ecd4', 9)
    # 지붕: 청록 비늘 기와 우진각 · 위에 유리 등롱탑
    hip_roof(-1.42, 1.42, -0.86, 0.98, 1.08, 0.8, teal, 'scallop', tw=0.15, step=0.165, th=0.04, capcol=deep, var=0.17)
    chimney(0.86, 0.42, 1.35, 2.02, 0.24, 0.22, col='#b06a4c')
    zc = 1.76; yc = -0.02; P(B.cyl(0.24, 0.2, (0, yc, zc), verts=8, bev=0.012), M('#efe2c6', 0.85)); P(B.cyl(0.16, 0.5, (0, yc, zc + 0.3), verts=8), EM('#ffb648', 1.3)); mc = MB()
    for i in range(8): a = 2 * PI * (i + 0.5) / 8; mc.box((0.026, 0.026, 0.46), (0.17 * math.cos(a), yc + 0.17 * math.sin(a), zc + 0.32), (0, 0, a))
    mc.cyl(0.19, 0.03, (0, yc, zc + 0.3), verts=8, smooth=False); mc.cyl(0.205, 0.04, (0, yc, zc + 0.12), verts=8, smooth=False); mc.done(M(deep, 0.7), 0.005, 1)
    P(B.cyl(0.215, 0.34, (0, yc, zc + 0.71), verts=8, r2=0.02, bev=0.01), M(teal, 0.6)); mg = MB(); mg.cyl(0.014, 0.2, (0, yc, zc + 0.94), verts=8); mg.ball(0.04, (0, yc, zc + 0.92), seg=12); mg.ball(0.022, (0, yc, zc + 1.04), seg=10); mg.done(GOLD(), 0)
    # 간판: 지붕 앞에 세운 물약 그림
    sign('potion', 0, -0.7, 1.36, 0.27, 38, board='#17474c', hang=0); beams([((0.66, 0.06, 0.06), (0, -0.88, 1.12))], deep, 0.008)
    for s in (-1, 1): lantern(s * 0.42, yF - 0.1, 0.84, 1.0)
    # 문가의 콩 자루 · 화분
    sack(-0.44, -1.03, 0.1, rz=0.3); x, c = 0.41, '#f2c84a'
    P(B.lathe([(0, 0), (0.07, 0), (0.095, 0.13), (0.105, 0.14), (0.105, 0.16), (0.08, 0.16), (0.08, 0.13), (0, 0.13)], 16, (x, -1.03, 0)), M('#b96a44', 0.8), True); ml = MB()
    for i in range(14): a = U(0, 6.28); ml.ball(0.045, (x + 0.06 * math.cos(a), -1.03 + 0.05 * math.sin(a), 0.19 + U(0, 0.07)), (1, 1, 0.8), 8)
    ml.done(M('#4a8a3a', 0.8, 0.15), 0); mf = MB()
    for i in range(8): a = U(0, 6.28); mf.ball(0.022, (x + 0.08 * math.cos(a), -1.05 + 0.05 * math.sin(a), 0.24 + U(0, 0.05)), seg=8)
    mf.done(M(c, 0.6), 0); W.finish('sp_shop_item', OUT)

# ═════════════════════════ 중앙광장 연무장 ═════════════════════════
SQ = 0.74      # 둥근 무대를 앞뒤로 눌러 3×2 칸에 앉힌다
def esq(pts, cy=0.0): return [(x, y * SQ + cy) for (x, y) in pts]
def ering(mb, r0, r1, z0, z1, a0, a1, n, cy=0.0, gap=0.012, skip=()):
    """누른 고리의 한 도막들 (돌 하나하나)"""
    for i in range(n):
        if i in skip: continue
        b0 = rad(a0 + (a1 - a0) * i / n); b1 = rad(a0 + (a1 - a0) * (i + 1) / n); g = gap / ((r0 + r1) / 2) / 2; q = 4; out = []; inn = []
        for k in range(q + 1): b = b0 + g + (b1 - b0 - 2 * g) * k / q; out.append((r1 * math.cos(b), r1 * math.sin(b) * SQ + cy)); inn.append((r0 * math.cos(b), r0 * math.sin(b) * SQ + cy))
        mb.prism(out + inn[::-1], Matrix.Translation((0, 0, (z0 + z1) / 2)) @ Matrix.Diagonal((1, 1, z1 - z0, 1)))
def edisc(r, z0, z1, mat, cy=0.0, n=72):
    mb = MB(); mb.prism([(r * math.cos(2 * PI * i / n), r * math.sin(2 * PI * i / n) * SQ + cy) for i in range(n)], Matrix.Translation((0, 0, (z0 + z1) / 2)) @ Matrix.Diagonal((1, 1, z1 - z0, 1))); return mb.done(mat, 0)
def cheer(x, y, zt, col):
    """응원 깃대: 긴 걸개와 금 구슬"""
    mb = MB(); mb.cyl(0.026, zt, (x, y, zt / 2), verts=10); mb.done(M('#6a4428', 0.75), 0); P(B.cyl(0.07, 0.1, (x, y, 0.05), verts=12, bev=0.012), M('#8d8983', 0.85)); P(B.sphere(0.05, (x, y, zt + 0.03), seg=14), GOLD(), True)
    banner(x, y - 0.04, zt - 0.1, 0.36, 0.98, col=col, tilt=0.08, emblem='star')

def sp_shop_arena():
    begin(); cy = 0.02; st = '#cdc3ae'; bk = '#b4674a'
    edisc(1.46, -0.01, 0.1, M('#6d655c', 0.95), cy); mb = MB(); ering(mb, 1.3, 1.49, 0.0, 0.14, 0, 360, 40, cy, skip=(29, 30)); mb.done(stone_mat('#a39d92', 0.12), 0.016, 2, 'rim')
    mb = MB(); ering(mb, 0.98, 1.3, 0.05, 0.115, 0, 360, 30, cy); mb.done(stone_mat('#b8ae9b', 0.1), 0.01, 2, 'floor')
    # 관람석 세 단 (뒤쪽 반원). 돌 윗면과 벽돌 앞면
    for t in range(3):
        r0 = 0.93 + 0.17 * t; zt = 0.3 + 0.19 * t; mb = MB(); ering(mb, r0, r0 + 0.19, 0.08, zt - 0.05, -8, 188, 26 + 3 * t, cy); mb.done(M(bk, 0.88, 0.16, 0.0, 0.012, 0.25), 0.008, 2, 'riser')
        mb = MB(); ering(mb, r0 - 0.02, r0 + 0.185, zt - 0.05, zt, -8, 188, 17 + 2 * t, cy); mb.done(stone_mat(st, 0.09), 0.012, 2, 'seat')
    # 뒷담: 기둥과 도리의 아케이드
    n = 11; a0, a1 = -4, 184; rW = 1.44; mb = MB(); mk = MB(); mg = MB()
    for i in range(n + 1):
        a = rad(a0 + (a1 - a0) * i / n); x = rW * math.cos(a); y = rW * math.sin(a) * SQ + cy; tang = math.atan2(math.cos(a) * SQ, -math.sin(a)); mb.box((0.14, 0.13, 1.06), (x, y, 0.53), (0, 0, tang)); mk.box((0.18, 0.17, 0.06), (x, y, 1.08), (0, 0, tang)); mk.box((0.165, 0.155, 0.05), (x, y, 0.72), (0, 0, tang))
    ering(mb, rW - 0.05, rW + 0.05, 0.94, 1.1, a0, a1, 44, cy); ering(mk, rW - 0.085, rW + 0.085, 1.1, 1.16, a0, a1, 22, cy)
    mb.done(M(bk, 0.88, 0.16, 0.0, 0.012, 0.25), 0.01, 2, 'arcade'); mk.done(stone_mat(st, 0.08), 0.012, 2, 'cornice'); mb = MB(); ering(mb, rW - 0.03, rW + 0.03, 0.6, 0.72, a0, a1, 44, cy); mb.done(M('#8d4d38', 0.9, 0.12), 0.006, 1)
    # 담 위의 작은 삼각기들
    cols = ('#cf3b34', '#e8b23a', '#3a66c0')
    for i in range(1, n):
        a = rad(a0 + (a1 - a0) * i / n); x = rW * math.cos(a); y = rW * math.sin(a) * SQ + cy; mg.cyl(0.011, 0.34, (x, y, 1.3), verts=6); mg.ball(0.022, (x, y, 1.48), seg=8)
        P(B.extrude([(0, 0), (0.17, -0.06), (0, -0.12)], 0.014, 0.003, 1, loc=(x + 0.01, y, 1.46), rot=(PI / 2, 0, 0)), M(cols[i % 3], 0.8))
    mg.done(GOLD(), 0)
    # 가운데 둥근 돌 무대
    r = 0.84; cz = -0.06; edisc(r, 0.08, 0.27, M('#8f8779', 0.9), cz); mb = MB(); ering(mb, r - 0.05, r + 0.03, 0.09, 0.2, 0, 360, 34, cz); mb.done(stone_mat('#b3a994', 0.12), 0.012, 2); mb = MB(); ering(mb, r - 0.16, r + 0.05, 0.2, 0.29, 0, 360, 26, cz); mb.done(stone_mat('#ddd3bd', 0.08), 0.014, 2, 'edge')
    mb = MB(); ering(mb, 0.42, r - 0.17, 0.2, 0.275, 0, 360, 16, cz); mb.done(stone_mat('#cbb38c', 0.1), 0.008, 2); edisc(0.41, 0.2, 0.278, M('#e2cfa6', 0.85), cz)
    mb = MB(); ering(mb, 0.4, 0.44, 0.2, 0.287, 0, 360, 48, cz, 0); ering(mb, r - 0.2, r - 0.165, 0.2, 0.285, 0, 360, 48, cz, 0); mb.done(M('#d8a544', 0.38, 0.0, 0.6), 0)
    for sg in (-1, 1):
        a = sg * rad(42)
        for (pts, zz, m) in (([(-0.033, -0.16), (0.033, -0.16), (0.033, 0.27), (0, 0.35), (-0.033, 0.27)], 0.0, M('#6d7f9c', 0.45, 0.0, 0.2)), (rect(0, -0.17, 0.17, 0.045), 0.004, M('#c98f2c', 0.4, 0.0, 0.6)), (rect(0, -0.25, 0.045, 0.13), 0.002, M('#8a3a30', 0.7))): P(B.extrude(esq(rot2(pts, a), cz), 0.02, 0.004, 1, loc=(0, 0, 0.285 + zz + 0.004 * (sg + 1))), m)
    # 앞의 계단 세 단과 난간돌
    for i, (w, z) in enumerate(((0.74, 0.255), (0.74, 0.195), (0.74, 0.156))): P(B.box((w, 0.17, z), (0, cz - 0.64 - 0.11 * (i + 0.5), z / 2), bev=0.016), M(('#d9cfb8', '#cdc2aa', '#c0b59d')[i], 0.85))
    for s in (-1, 1): P(B.box((0.13, 0.42, 0.24), (s * 0.42, cz - 0.79, 0.12), bev=0.02), M('#b3a994', 0.85)); P(B.box((0.17, 0.17, 0.33), (s * 0.42, cz - 0.99, 0.165), bev=0.02), M('#d9cfb8', 0.85)); P(B.sphere(0.075, (s * 0.42, cz - 0.99, 0.39), seg=16), GOLD(), True)
    # 양쪽 화로 · 응원 걸개
    for s in (-1, 1):
        x, y = s * 0.98, -0.66; mb = MB(); mb.cyl(0.05, 0.3, (x, y, 0.27), verts=10); mb.cyl(0.1, 0.05, (x, y, 0.12), verts=12); mb.cyl(0.07, 0.1, (x, y, 0.45), verts=14, r2=0.14); mb.done(IRON(), 0.006, 1); mf = MB()
        for i in range(7): mf.ball(0.045, (x + U(-0.07, 0.07), y + U(-0.06, 0.06), 0.5), (1, 1, 0.7), 8)
        mf.done(EM('#ff6a1e', 6.0), 0); mf = MB()
        for (dx, h, q) in ((-0.05, 0.17, 0.045), (0.02, 0.26, 0.06), (0.07, 0.14, 0.04)): mf.cyl(q, h, (x + dx, y, 0.5 + h / 2), verts=8, r2=0.004)
        mf.done(EM('#ffc646', 8.5), 0)
    cheer(-1.4, -0.36, 1.72, '#c8342c'); cheer(1.4, -0.36, 1.72, '#2f59b8')
    W.finish('sp_shop_arena', OUT)

# ═════════════════════════ 근린공원 ═════════════════════════
def _n1():
    """나무 도우미 (world_n1 은 불러오면 곧바로 그리기 때문에 그릴 것이 없는 이름을 넘긴다)"""
    if 'N1' not in globals():
        a = sys.argv; sys.argv = [a[0], OUT, '-none-']
        import world_n1 as N; sys.argv = a; globals()['N1'] = N
    return globals()['N1']

def cherry(x, y, s, seed, f=1):
    N = _n1(); bm = bmesh.new(); old = set(o.name for o in bpy.context.scene.objects)
    N.trunk(bm, [(0.02, 0, -0.02), (-0.05 * f, 0, 0.28), (0.05 * f, 0, 0.56), (0.0, 0, 0.92)], [0.14, 0.1, 0.085, 0.06], seed=seed, roots=5, root_len=0.12, root_r=0.05)
    N.tube(bm, [(0.02 * f, 0, 0.42), (-0.2 * f, -0.04, 0.68), (-0.42 * f, -0.03, 0.86)], [0.066, 0.052, 0.034], sides=10, ridge=0.08); N.tube(bm, [(0.03 * f, 0, 0.5), (0.24 * f, -0.03, 0.72), (0.42 * f, 0.0, 0.9)], [0.06, 0.046, 0.032], sides=10, ridge=0.08)
    o = N.new_obj(bm, 'trunk', True, True, N.bark_mats((0.09, 0.045, 0.035))); B.subsurf(o, 1)
    N.foliage([(0.0, 0.08, 1.12, 0.36), (-0.4 * f, 0.0, 0.95, 0.26), (0.4 * f, 0.02, 0.98, 0.27), (0.04 * f, 0.05, 1.36, 0.25), (-0.2 * f, -0.2, 1.03, 0.2), (0.2 * f, -0.2, 1.02, 0.2), (-0.26 * f, 0.08, 1.24, 0.22), (0.27 * f, 0.06, 1.22, 0.22), (0.0, -0.27, 1.16, 0.17)], seed, 0.7, 0.98, n=46, leaf=0.25)
    xf([q for q in bpy.context.scene.objects if q.name not in old and q.type == 'MESH'], TR((x, y, 0), (0, 0, 0), (s, s, s)))

def bench(x, y, rz=0.0, w=0.74):
    mx = TR((x, y, 0), (0, 0, rz)); mb = MB(); z = 0.24
    for k in range(3): mb.boxm(mx @ TR((0, -0.1 + k * 0.085, z), size=(w, 0.074, 0.032)))
    for k in range(2): mb.boxm(mx @ TR((0, 0.13 + k * 0.03, z + 0.13 + k * 0.115), (-0.22, 0, 0), (w, 0.03, 0.095)))
    mb.done(M('#c08a50', 0.8, 0.1), 0.01, 2, 'slat'); mi = MB()
    for s in (-1, 1):
        xx = s * (w / 2 - 0.08); mi.boxm(mx @ TR((xx, -0.1, z / 2), size=(0.05, 0.05, z))); mi.boxm(mx @ TR((xx, 0.13, 0.22), (-0.2, 0, 0), (0.05, 0.05, 0.54))); mi.boxm(mx @ TR((xx, 0.0, z - 0.035), size=(0.045, 0.3, 0.04))); mi.boxm(mx @ TR((xx, -0.02, z + 0.12), size=(0.055, 0.28, 0.03)))
    mi.done(IRON(), 0.008, 2, 'biron')

def street_lamp(x, y, h=1.0):
    P(B.cyl(0.08, 0.09, (x, y, 0.045), verts=12, bev=0.012), M('#8d8983', 0.85)); mb = MB(); mb.cyl(0.026, h, (x, y, h / 2), verts=10); mb.ball(0.042, (x, y, 0.13), seg=10); mb.cyl(0.05, 0.05, (x, y, h), verts=12, r2=0.075); mb.cyl(0.05, 0.03, (x, y, h + 0.2), verts=12, r2=0.02); mb.done(IRON(), 0.005, 1)
    P(B.sphere(0.1, (x, y, h + 0.11), seg=20), EM('#ffe0a0', 1.6), True); P(B.sphere(0.024, (x, y, h + 0.225), seg=10), GOLD(), True)

def green_tuft(x, y, s=1.0, n=6, col='#5f9a48'):
    mb = MB()
    for i in range(n): a = U(0, 6.28); t = U(0.1, 0.45); h = s * U(0.09, 0.16); mb.cyl(0.018 * s, h, (x + math.cos(a) * 0.035 * s, y + math.sin(a) * 0.035 * s, h * 0.45), (t * math.sin(a), t * math.cos(a), a), 5, r2=0.002)
    mb.done(M(col, 0.85, 0.18), 0)

def flower_bed(x0, x1, y, cols, d=0.15):
    mb = MB(); stones(mb, x0, x1, y - d / 2, 0, 0.08, bh=0.08, bw=0.14, dep=0.05); mb.done(stone_mat('#b0a898', 0.12), 0.014, 2); P(B.box((x1 - x0, d, 0.07), ((x0 + x1) / 2, y, 0.035)), M('#5a4030', 0.95)); ml = MB(); n = int((x1 - x0) / 0.05)
    for i in range(n * 2): ml.ball(U(0.035, 0.055), (U(x0 + 0.03, x1 - 0.03), y + U(-d / 2 + 0.02, d / 2), 0.09 + U(0, 0.02)), (1, 1, 0.8), 8)
    ml.done(M('#4f8f42', 0.8, 0.18), 0)
    for ci, c in enumerate(cols):
        mf = MB()
        for i in range(n):
            if i % len(cols) == ci: mf.ball(0.032, (x0 + 0.04 + (x1 - x0 - 0.08) * (i + 0.5) / n, y + U(-d / 2 + 0.01, d / 2 - 0.02), 0.145 + U(-0.01, 0.02)), (1, 1, 0.75), 8)
        mf.done(M(c, 0.55, 0.08), 0)

def park(name, blade):
    """근린공원: 벚나무 두 그루 · 벤치 · 가로등 · 꽃밭 · 바위에 꽂힌 칼. blade=False 는 뽑기 연출에 쓰는 빈 바위"""
    begin(); mp = MB()
    for i, (y, w) in enumerate(((-0.98, 0.7), (-0.83, 0.64), (-0.69, 0.58))):
        for j in range(3): ww = w / 3; mp.box((ww - 0.02, 0.13, 0.05), ((j - 1) * ww + U(-0.008, 0.008), y, 0.02), (0, 0, U(-0.03, 0.03)))
    mp.done(stone_mat('#c9bfa9', 0.13), 0.014, 2, 'path')
    # 가운데: 둥근 돌단 두 켜와 칼 꽂힌 바위
    by = -0.2; edisc(0.52, 0.0, 0.1, M('#8f8779', 0.9), by); mb = MB(); ering(mb, 0.4, 0.56, 0.0, 0.12, 0, 360, 18, by); mb.done(stone_mat('#c4baa5', 0.12), 0.016, 2); edisc(0.41, 0.1, 0.13, M('#b3a994', 0.9), by); mb = MB(); ering(mb, 0.22, 0.4, 0.1, 0.2, 0, 360, 11, by); mb.done(stone_mat('#d6ccb6', 0.1), 0.016, 2)
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1.0); bmesh.ops.transform(bm, matrix=Matrix.Diagonal((0.27, 0.23, 0.27, 1)), verts=bm.verts[:])
    for v in bm.verts: v.co *= 1 + 0.16 * noise.noise(v.co * 5.0); v.co.z = min(v.co.z, 0.2 + 0.03 * noise.noise(v.co * 9))
    me = bpy.data.meshes.new('rock'); bm.to_mesh(me); bm.free(); o = B.obj('rock', me); o.location = (0, by, 0.24); P(o, M('#8b8f98', 0.8, 0.0, 0.0, 0.0, 0.4)); dc = o.modifiers.new('d', 'DECIMATE'); dc.ratio = 0.16
    zt = 0.44; P(B.box((0.17, 0.06, 0.02), (0, by, zt), bev=0.008), M('#17171d', 0.9))
    if blade:
        mx = sword(0.0, by, zt - 0.14, (rad(2), rad(-3), 0), 1.06, 0.17, grip='#4a3070', steel=M('#9cc4e6', 0.3, 0.0, 0.45))
        mg = MB(); mg.ball(0.062, mx=mx @ TR((0, -0.03, 1.076), size=(1, 0.6, 1)), seg=14); mg.done(EM('#2fd8b4', 1.6), 0)
    # 벚나무 둘 (잎은 철마다 물들인다) · 벤치 · 가로등 · 꽃밭
    cherry(-0.92, 0.46, 1.1, 5, 1); cherry(0.96, 0.5, 1.02, 9, -1)
    bench(-0.93, -0.52); street_lamp(0.6, -0.42, 1.0); bench(1.08, -0.5, 0.0, 0.6)
    flower_bed(-1.36, -0.5, -0.86, ('#e2564e', '#fff3da', '#f2c84a')); flower_bed(0.5, 1.36, -0.86, ('#f2c84a', '#e2564e', '#fff3da'))
    for (x, y) in ((-1.4, -0.2), (-0.5, 0.25), (0.45, 0.3), (1.42, 0.05), (-0.55, -0.35), (-1.38, 0.35), (0.2, 0.55), (-0.25, 0.6), (1.4, -0.6)): green_tuft(x, y, U(0.9, 1.3))
    mb = MB()      # 떨어진 꽃잎 (같은 빛깔로 물든다)
    for i in range(70):
        s = -1 if i % 2 else 1; mb.cyl(U(0.014, 0.024), 0.006, (s * 0.94 + U(-0.5, 0.5), U(-0.72, 0.3), 0.008), verts=6, smooth=False)
    o = mb.done(W.grey(0.95), 0); W.tint(o); W.finish(name, OUT)

# ═════════════════════════ 거리의 깃발 · 깃대 · 연못 ═════════════════════════
def cloth_grid(x0, x1, z1, zbot, wave, mat, nu=60, nv=70, solid=0.01, hole=None):
    bm = bmesh.new(); V = []
    for j in range(nv + 1):
        row = []
        for i in range(nu + 1): x = x0 + (x1 - x0) * i / nu; zb = zbot(x); z = zb + (z1 - zb) * j / nv; row.append(bm.verts.new((x, wave(x, z), z)))
        V.append(row)
    for j in range(nv):
        for i in range(nu):
            if hole and hole((V[j][i].co + V[j + 1][i + 1].co) / 2): continue
            f = bm.faces.new((V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i])); f.smooth = True
    for v in [v for v in bm.verts if not v.link_faces]: bm.verts.remove(v)
    me = bpy.data.meshes.new('cloth'); bm.to_mesh(me); bm.free(); o = B.obj('cloth', me); me.materials.append(mat); md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = solid; md.offset = 0; return o
def cord(f, mat, w=0.02, n=60):
    """길 f(0..1) 을 따라가는 둥근 끈 (천의 금 테)"""
    cu = bpy.data.curves.new('s', 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('POLY'); sp.points.add(n)
    for i in range(n + 1): p = f(i / n); sp.points[i].co = (p[0], p[1], p[2], 1)
    cu.bevel_depth = w; q = bpy.data.objects.new('s', cu); bpy.context.scene.collection.objects.link(q); B.active(q); bpy.ops.object.convert(target='MESH'); return P(bpy.context.object, mat, True)
def SATIN(): return M('#f0bd4c', 0.45, 0.0, 0.12)

HB = 1.62; HW = 0.3      # 거리 깃발: 가로대의 높이 · 천의 반너비
def fwave(x, z): d = (HB - z) / 1.0; return -0.055 - 0.02 * d + 0.03 * d * math.sin(x * 8.0 + z * 4.6 + 0.6)
def fbot(x): return 0.66 + 0.15 * (1 - abs(x) / HW)
def sp_flagpole():
    """거리 깃발의 기둥만 (돌 받침 · 금 구슬 · 가로대 · 발치의 꽃)"""
    begin('small'); st = stone_mat('#a9a193', 0.12); wd = M('#7a4a2c', 0.75)
    P(B.cyl(0.17, 0.09, (0, 0, 0.045), verts=8, bev=0.018), st); P(B.cyl(0.115, 0.08, (0, 0, 0.125), verts=8, bev=0.015), st); P(B.cyl(0.032, 1.66, (0, 0, 0.86), verts=14, r2=0.027), wd, True)
    P(B.torus(0.04, 0.014, (0, 0, 0.2)), GOLD(), True); P(B.lathe([(0, 1.67), (0.045, 1.68), (0.05, 1.7), (0.026, 1.72), (0.052, 1.76), (0.056, 1.79), (0.034, 1.84), (0, 1.92)], 20), GOLD(), True)
    P(B.cyl(0.024, 2 * HW + 0.12, (0, -0.05, HB), (0, PI / 2, 0), verts=12), wd, True)
    for s in (-1, 1): P(B.sphere(0.04, (s * (HW + 0.075), -0.05, HB), seg=14), GOLD(), True)
    P(B.torus(0.04, 0.013, (0, -0.02, HB), (PI / 2, 0, 0)), GOLD(), True); ml = MB(); mf = {}
    for i in range(14):
        a = 2 * PI * i / 14 + U(-0.1, 0.1); r = U(0.2, 0.27); x, y = r * math.cos(a), r * math.sin(a) * 0.9; ml.ball(U(0.04, 0.06), (x, y, 0.035), (1, 1, 0.8), 8)
        if i % 2 == 0 or y < 0: mf.setdefault(i % 3, MB()).ball(0.03, (x, y - 0.03, 0.085), (1, 1, 0.8), 8)
    ml.done(M('#4f8f42', 0.8, 0.18), 0)
    for k, m in mf.items(): m.done(M(('#e2564e', '#fff3da', '#f2c84a')[k], 0.55), 0)
    W.finish('sp_flagpole', OUT)
def sp_flagcloth():
    """거리 깃발의 천만: 바탕은 철마다 물들이고(_t) 금 테 · 별은 제 빛깔(_b)"""
    begin('small'); o = cloth_grid(-HW, HW, HB, fbot, fwave, W.grey(0.8, 0.85)); W.tint(o); g = SATIN(); at = lambda x, z: (x, fwave(x, z) - 0.006, z)
    for s in (-1, 1): cord(lambda k, s=s: at(s * HW, HB - (HB - 0.66) * k), g); cord(lambda k, s=s: at(s * HW * (1 - k), fbot(s * HW * (1 - k))), g)
    cord(lambda k: at(-HW + 2 * HW * k, HB - 0.035), g); cord(lambda k: at(-HW + 2 * HW * k, 1.0), g, 0.012)
    e = P(B.extrude(sc2(B.star_pts(4, 1.0, 0.36), 0.155, 0, 0), 0.03, 0.007, 2), g); xf([e], TR((0, fwave(0, 1.26) - 0.012, 1.27), (PI / 2, 0, 0)))
    for x in (-0.22, -0.075, 0.075, 0.22): P(B.box((0.05, 0.062, 0.07), (x, -0.05, HB - 0.004), bev=0.006), M('#e9dcbc', 0.7))
    W.finish('sp_flagcloth', OUT, shadow=False)

PZ = 3.2      # 깃대 꼭대기 높이
def mast(name, old):
    begin('tall'); st = stone_mat('#a9a193' if not old else '#8f8a82', 0.12); wd = M('#a87c4c' if not old else '#7a6248', 0.8); gd = GOLD() if not old else M('#a08a58', 0.5, 0.0, 0.6)
    P(B.cyl(0.26, 0.1, (0, 0, 0.05), verts=8, bev=0.02), st); P(B.cyl(0.19, 0.11, (0, 0, 0.15), verts=8, bev=0.018), st); P(B.cyl(0.12, 0.1, (0, 0, 0.25), verts=8, bev=0.015), st); P(B.cyl(0.044, PZ - 0.2, (0, 0, 0.2 + (PZ - 0.2) / 2), verts=16, r2=0.032), wd, True)
    for z in (0.33, 0.62, PZ - 0.16, PZ - 1.02): P(B.torus(0.044, 0.014, (0, 0, z)), gd, True)
    if old:
        for i in range(9): P(B.torus(0.045, 0.012, (0, 0, 0.9 + i * 0.021)), M('#b9a784', 0.9), True)      # 갈라진 자루를 동여맨 끈
        P(B.sphere(0.055, (0, 0, PZ + 0.03), (1, 1, 0.8), 16), gd, True)
    else: P(B.lathe([(0, PZ - 0.01), (0.05, PZ), (0.055, PZ + 0.02), (0.03, PZ + 0.04), (0.06, PZ + 0.09), (0.065, PZ + 0.13), (0.04, PZ + 0.19), (0, PZ + 0.3)], 20), gd, True)
    for (x, y) in ((-0.26, -0.12), (0.27, -0.1), (0.12, -0.27), (-0.15, 0.24)): green_tuft(x, y, 0.95, 5)
    W.finish(name, OUT)
FX0, FX1, FZ0, FZ1 = 0.05, 1.12, PZ - 0.98, PZ - 0.2
def pwave(x, z): k = (x - FX0) / (FX1 - FX0); return -0.02 + 0.075 * k * math.sin(k * 6.6 + (z - FZ0) * 1.6)
def flagcloth(name, old):
    """마을 한가운데 깃대의 천. old = 해지고 기운 옛 깃발(제 빛깔), 아니면 병과 빛깔로 물들일 새 깃발"""
    begin('tall')
    if old:
        def jag(p):
            e = FX1 - 0.1 - 0.13 * abs(math.sin(p.z * 17)) - 0.09 * noise.noise(Vector((p.z * 9, 3, 1))); bz = FZ0 + 0.05 * abs(math.sin(p.x * 13)) + 0.03
            return p.x > e or p.z < bz or ((p.x - 0.78) / 0.09) ** 2 + ((p.z - 2.42) / 0.1) ** 2 < 1 + 0.5 * noise.noise(p * 14) or ((p.x - 0.34) / 0.05) ** 2 + ((p.z - 2.84) / 0.06) ** 2 < 1
        cloth_grid(FX0, FX1, FZ1, lambda x: FZ0, pwave, M('#9a8568', 0.95), 150, 110, 0.012, jag)
        for (x, z, w, h, a, c) in ((0.32, 2.5, 0.2, 0.19, 0.12, '#b9a47e'), (0.62, 2.8, 0.17, 0.15, -0.2, '#7d6a54'), (0.58, 2.36, 0.13, 0.12, 0.3, '#a8604c')):
            o = P(B.extrude(rot2(rect(0, 0, w, h), a), 0.012, 0.003, 1), M(c, 0.95)); xf([o], TR((x, pwave(x, z) - 0.014, z), (PI / 2, 0, 0))); ms = MB()
            for i in range(10):
                t = i / 10 * 4; k = int(t); f = t - k; q = rot2([[(-w / 2 + w * f, -h / 2), (w / 2, -h / 2 + h * f), (w / 2 - w * f, h / 2), (-w / 2, h / 2 - h * f)][k]], a)[0]; ms.box((0.022, 0.012, 0.008), (x + q[0], pwave(x + q[0], z + q[1]) - 0.026, z + q[1]), (0, U(0, 3), 0))
            ms.done(M('#e6d9b8', 0.9), 0)
    else:
        o = cloth_grid(FX0, FX1, FZ1, lambda x: FZ0, pwave, W.grey(0.82, 0.85), 80, 50, 0.012); W.tint(o); g = SATIN(); at = lambda x, z: (x, pwave(x, z) - 0.004, z)
        for z in (FZ0, FZ1): cord(lambda k, z=z: at(FX0 + (FX1 - FX0) * k, z), g)
        cord(lambda k: at(FX1, FZ0 + (FZ1 - FZ0) * k), g); zc = (FZ0 + FZ1) / 2; e = P(B.extrude(sc2(B.star_pts(5, 1.0, 0.45), 0.24), 0.03, 0.007, 2), g); xf([e], TR((0.56, pwave(0.56, zc) - 0.02, zc), (PI / 2, 0, 0.0)))
    for z in (FZ0 + 0.06, FZ1 - 0.05): P(B.torus(0.05, 0.012, (0, 0, z)), M('#d8cba8', 0.8), True)
    W.finish(name, OUT, shadow=False)

def sp_tp_pond():
    """연못 둘레 (2×2 칸): 둥근 물가 돌 · 부들 · 연잎과 연꽃. 가운데는 비워 물이 비친다"""
    begin(); mb = MB(); r = 1.1; YK = 1.27      # 지도의 땅은 눌리지 않은 바둑판이라, 카메라가 누르는 만큼 앞뒤로 늘려 둔다
    def rr(a, k=4.0): c, s = abs(math.cos(a)), abs(math.sin(a)); return r / (c ** k + s ** k) ** (1 / k)
    for ring, (dr, sz, cnt) in enumerate(((0.0, 0.115, 38), (0.13, 0.075, 32))):
        for i in range(cnt):
            a = 2 * PI * (i + U(-0.2, 0.2)) / cnt; q = rr(a) + dr + U(-0.02, 0.02); s = sz * U(0.8, 1.2)
            if ring and Q.R.random() < 0.45: continue
            mb.ball(s, (q * math.cos(a), q * math.sin(a) * YK, s * 0.25), (1.25, 0.95, 0.62), 10, (U(-0.1, 0.1), U(-0.1, 0.1), a + PI / 2))
    mb.done(stone_mat('#a7a196', 0.16), 0.0, 2, 'bank'); mp = MB()
    for (x, y, s, a) in ((-0.55, 0.42, 0.15, 0.4), (-0.32, 0.56, 0.11, 2.0), (-0.66, 0.18, 0.1, 3.3), (0.5, -0.46, 0.14, 1.2), (0.7, -0.26, 0.1, 5.0)): mp.prism([(0, 0)] + [(s * math.cos(a + 0.25 + t * 0.29), s * math.sin(a + 0.25 + t * 0.29)) for t in range(21)], Matrix.Translation((x, y * YK, 0.012)) @ Matrix.Diagonal((1, 1, 0.014, 1)))
    mp.done(M('#4f9a56', 0.55, 0.14), 0.003, 1)
    for (x, y, c) in ((-0.5, 0.45 * YK, '#f7b7cb'), (0.53, -0.43 * YK, '#fff1e6')):
        for ring, (n, t, q) in enumerate(((7, 0.95, 0.075), (5, 0.5, 0.06))):
            m2 = MB()
            for i in range(n): a = 2 * PI * i / n + ring * 0.4; m2.ball(q, (x + math.cos(a) * 0.05 * (1 - ring * 0.5), y + math.sin(a) * 0.05 * (1 - ring * 0.5), 0.05 + ring * 0.03), (0.42, 0.26, 1.0), 8, (0, t, a))
            m2.done(M(c, 0.6, 0.06), 0)
        P(B.sphere(0.022, (x, y, 0.08), seg=8), M('#f2c23a', 0.6), True)
    for (x, y) in ((0.9, 0.95), (1.03, 0.66), (-1.0, -0.88)):
        mm = MB()
        for i in range(7): a = U(0, 6.28); t = U(0.03, 0.22); h = U(0.32, 0.55); mm.cyl(0.013, h, (x + math.cos(a) * 0.06, y + math.sin(a) * 0.05, h / 2), (t * math.sin(a), t * math.cos(a), 0), 5, r2=0.003)
        for i in range(2): xx = x + U(-0.07, 0.07); P(B.cyl(0.024, 0.12, (xx, y, 0.52 + i * 0.06), verts=8, bev=0.01), M('#7a4a2a', 0.85), True); mm.cyl(0.007, 0.5, (xx, y, 0.26), verts=5)
        mm.done(M('#6a9a48', 0.8, 0.12), 0)
    bpy.context.scene.camera.location += Vector((0, -0.62, 0))      # 아래 물가가 그림틀에 잘리지 않게: 원점을 0.49칸 올려 찍는다 (world3d.js 가 oy 0.598 로 놓는다)
    W.finish('sp_tp_pond', OUT)

JOBS = {'sp_shop_forge': sp_shop_forge, 'sp_shop_item': sp_shop_item, 'sp_shop_arena': sp_shop_arena, 'sp_shop_park': lambda: park('sp_shop_park', True), 'sp_shop_parkx': lambda: park('sp_shop_parkx', False),
        'sp_flagpole': sp_flagpole, 'sp_flagcloth': sp_flagcloth, 'sp_pole': lambda: mast('sp_pole', False), 'sp_poleold': lambda: mast('sp_poleold', True), 'sp_polecloth': lambda: flagcloth('sp_polecloth', False), 'sp_polerag': lambda: flagcloth('sp_polerag', True), 'sp_tp_pond': sp_tp_pond}
if __name__ == '__main__':
    for k, f in JOBS.items():
        if not ONLY or k in ONLY: f(); print('DONE', k, flush=True)
