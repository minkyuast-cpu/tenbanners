# 4.4.0 3D 재질: 누빔 가죽 판(이어 붙는 무늬) · 모서리 보석   (python mats.py <out dir> [이름 …])
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import bpy, bmesh
OUT = sys.argv[1]; ONLY = set(sys.argv[2:])

def quilt(name='quilt', studs=False):
    """마름모 누빔: 한 칸(주기 1)을 바로 위에서. 해 빛 하나라 이어 붙여도 티가 없다. 3×3 칸을 깔고 가운데만 찍는다."""
    B.reset(192, 96, transparent=studs)
    B.world((0.5, 0.5, 0.5, 1), 0.55)
    if not studs:
        N = 150; bm = bmesh.new(); vs = {}
        def h(x, y):
            u = (x + y); v = (x - y)
            a = abs(math.sin(math.pi * u)); b = abs(math.sin(math.pi * v))
            return 0.085 * (a * b) ** 0.42 - 0.02 * math.exp(-min(a, b) * 14)      # 볼록한 누빔 + 박음질 골
        for i in range(N + 1):
            for j in range(N + 1):
                x = -1.5 + 3 * i / N; y = -1.5 + 3 * j / N; vs[(i, j)] = bm.verts.new((x, y, h(x, y)))
        for i in range(N):
            for j in range(N): bm.faces.new((vs[(i, j)], vs[(i + 1, j)], vs[(i + 1, j + 1)], vs[(i, j + 1)]))
        me = bpy.data.meshes.new('q'); bm.to_mesh(me); bm.free(); o = B.obj('q', me)
        m = B.mat('lea', (0.2, 0.2, 0.2, 1), 0.0, 0.42, Sheen_Weight=0.3, Coat_Weight=0.25, Coat_Roughness=0.3)
        nt = m.node_tree; bs = nt.nodes['Principled BSDF']; nz = nt.nodes.new('ShaderNodeTexNoise'); bp = nt.nodes.new('ShaderNodeBump')
        nz.inputs['Scale'].default_value = 90; nz.inputs['Detail'].default_value = 6; bp.inputs['Strength'].default_value = 0.12; bp.inputs['Distance'].default_value = 0.01
        nt.links.new(nz.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], bs.inputs['Normal'])      # 가죽 결
        B.put(o, m)
    else:
        g = B.gold(0.22)
        for cx in (-1, -0.5, 0, 0.5, 1):
            for cy in (-1, -0.5, 0, 0.5, 1):
                if abs((cx + cy) % 1.0) < 1e-6:      # 박음질이 만나는 자리
                    B.put(B.sphere(0.035, (cx, cy, 0.0), (1, 1, 0.55), 24), g)
    sun = bpy.data.lights.new('s', 'SUN'); sun.energy = 3.2; sun.angle = math.radians(18)
    so = bpy.data.objects.new('s', sun); bpy.context.scene.collection.objects.link(so); so.rotation_euler = (math.radians(52), 0, math.radians(-38))
    B.cam_ortho(1.0, 90); B.render(OUT + '/' + name + '.png')

def weave():
    """아이보리 단추의 짜임: 날실과 씨실이 한 올씩 엇갈리는 천 (2×2 올이 한 주기)"""
    B.reset(128, 96, transparent=False); B.world((0.5, 0.5, 0.5, 1), 0.7)
    N = 180; bm = bmesh.new(); vs = {}
    def h(x, y):
        X = x * 2; Y = y * 2; ix = math.floor(X); iy = math.floor(Y); fx = X - ix - 0.5; fy = Y - iy - 0.5
        pw = math.sqrt(max(0.0, 1 - (fx / 0.47) ** 2)); pf = math.sqrt(max(0.0, 1 - (fy / 0.47) ** 2))
        zw = 0.05 * math.cos(math.pi * Y + math.pi * ix) + 0.09 * pw      # 날실(세로): 한 칸 건너 위로
        zf = 0.05 * math.cos(math.pi * X + math.pi * iy + math.pi) + 0.09 * pf      # 씨실(가로): 엇갈려서
        return max(zw if pw > 0 else -1, zf if pf > 0 else -1, -0.02)
    for i in range(N + 1):
        for j in range(N + 1):
            x = -1.5 + 3 * i / N; y = -1.5 + 3 * j / N; vs[(i, j)] = bm.verts.new((x, y, h(x, y)))
    for i in range(N):
        for j in range(N): bm.faces.new((vs[(i, j)], vs[(i + 1, j)], vs[(i + 1, j + 1)], vs[(i, j + 1)]))
    me = bpy.data.meshes.new('w'); bm.to_mesh(me); bm.free(); o = B.obj('w', me)
    B.put(o, B.mat('yarn', (0.5, 0.5, 0.5, 1), 0.0, 0.7, Sheen_Weight=0.5))
    sun = bpy.data.lights.new('s', 'SUN'); sun.energy = 3.0; sun.angle = math.radians(25)
    so = bpy.data.objects.new('s', sun); bpy.context.scene.collection.objects.link(so); so.rotation_euler = (math.radians(48), 0, math.radians(-38))
    B.cam_ortho(1.0, 90); B.render(OUT + '/weave.png')

def jewel():
    """모서리 보석: 마름모 금 테에 아이보리 알 하나"""
    B.reset(256, 128); B.rig(1.0)
    d = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    B.put(B.extrude(d, 0.34, 0.1, 4, smooth=True), B.gold(0.2))
    B.put(B.extrude([(x * 0.74, y * 0.74) for x, y in d], 0.12, 0.03, 3, (0, 0, 0.14), smooth=True), B.lacquer(0.2))
    B.put(B.sphere(0.36, (0, 0, 0.2), (1, 1, 0.62)), B.mat('pearl', (0.93, 0.9, 0.82, 1), 0.0, 0.16, Coat_Weight=1.0, Coat_Roughness=0.05, Sheen_Weight=0.2))
    e = B.parent_all(); e.rotation_euler = (math.radians(72), 0, 0)
    B.cam_ortho(2.5, 0); B.render(OUT + '/jewel.png')

JOBS = {'quilt': lambda: quilt('quilt', False), 'quilt_studs': lambda: quilt('quilt_studs', True), 'jewel': jewel, 'weave': weave}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k)
