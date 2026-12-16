# 4.4.0 첫 화면의 3D 조각: 달 · 먼 성 · 구름   (python scene.py <out dir> [이름 …])
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import bpy
OUT = sys.argv[1]; ONLY = set(sys.argv[2:])

def sun(energy, rot, angle=2.0, col=(1, 1, 1)):
    d = bpy.data.lights.new('s', 'SUN'); d.energy = energy; d.angle = math.radians(angle); d.color = col
    o = bpy.data.objects.new('s', d); bpy.context.scene.collection.objects.link(o); o.rotation_euler = tuple(math.radians(a) for a in rot); return o

def moon():
    B.reset(384, 128); B.world((0.04, 0.045, 0.08, 1), 1.0)
    o = B.sphere(1.0, seg=128)
    m = bpy.data.materials.new('moon'); m.use_nodes = True; nt = m.node_tree; bs = nt.nodes['Principled BSDF']
    bs.inputs['Roughness'].default_value = 0.95; bs.inputs['Specular IOR Level'].default_value = 0.0
    tc = nt.nodes.new('ShaderNodeTexCoord')
    n1 = nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 1.7; n1.inputs['Detail'].default_value = 5; n1.inputs['Roughness'].default_value = 0.62
    cr = nt.nodes.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements; e[0].position = 0.40; e[0].color = (0.42, 0.39, 0.30, 1); e[1].position = 0.62; e[1].color = (0.86, 0.82, 0.66, 1)      # 바다(어두운 얼룩)와 밝은 땅
    nt.links.new(tc.outputs['Object'], n1.inputs['Vector']); nt.links.new(n1.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], bs.inputs['Base Color'])
    vo = nt.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 7.5; vo.feature = 'F1'
    cr2 = nt.nodes.new('ShaderNodeValToRGB'); e2 = cr2.color_ramp.elements; e2[0].position = 0.0; e2[0].color = (0, 0, 0, 1); e2[1].position = 0.22; e2[1].color = (1, 1, 1, 1)      # 분화구: 가운데가 꺼진다
    n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 14; n2.inputs['Detail'].default_value = 8
    mx = nt.nodes.new('ShaderNodeMath'); mx.operation = 'ADD'; mx.inputs[1].default_value = 0.0
    ml = nt.nodes.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = 0.35
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.55; bp.inputs['Distance'].default_value = 0.06
    nt.links.new(tc.outputs['Object'], vo.inputs['Vector']); nt.links.new(vo.outputs['Distance'], cr2.inputs[0]); nt.links.new(tc.outputs['Object'], n2.inputs['Vector'])
    nt.links.new(n2.outputs[0], ml.inputs[0]); nt.links.new(cr2.outputs[0], mx.inputs[0]); nt.links.new(ml.outputs[0], mx.inputs[1]); nt.links.new(mx.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], bs.inputs['Normal'])
    bs.inputs['Emission Color'].default_value = (0.9, 0.86, 0.7, 1); bs.inputs['Emission Strength'].default_value = 0.05
    B.put(o, m)
    sun(5.2, (78, 0, -24), 1.0, (1.0, 0.97, 0.88))      # 거의 정면 왼쪽 위에서: 보름달, 오른쪽 아래 가장자리만 살짝 어둡다
    sun(0.5, (80, 0, 150), 30.0, (0.6, 0.65, 1.0))
    B.cam_ortho(2.06, 0); B.render(OUT + '/sc_moon.png')

def castle():
    B.reset(520, 128, resy=500); B.world((0.03, 0.03, 0.07, 1), 1.0)
    st = B.mat('stone', (0.035, 0.032, 0.07, 1), 0.0, 0.85); rf = B.mat('roof', (0.02, 0.018, 0.045, 1), 0.0, 0.6); win = B.emit((1.0, 0.62, 0.22, 1), 9.0)
    def tower(x, y, r, h, roof=True, cren=True):
        B.put(B.cyl(r, h, (x, y, h / 2), verts=24), st)
        B.put(B.cyl(r * 1.16, 0.16, (x, y, h + 0.02), verts=24), st)
        if cren:
            for i in range(8):
                a = 2 * math.pi * i / 8; B.put(B.box((0.13, 0.13, 0.16), (x + r * 1.1 * math.cos(a), y + r * 1.1 * math.sin(a), h + 0.17), (0, 0, a)), st, False)
        if roof: B.put(B.cyl(r * 1.12, r * 2.3, (x, y, h + 0.1 + r * 1.15), verts=24, r2=0.0), rf)
    # 본성(가운데 큰 탑) · 좌우 탑 · 성벽 · 문루
    tower(0.0, 0.3, 0.62, 3.3); tower(-1.9, 0, 0.42, 2.0); tower(1.9, 0, 0.42, 2.3); tower(-0.95, 0.5, 0.3, 2.7); tower(1.0, 0.6, 0.26, 3.0, True, False)
    B.put(B.box((3.8, 0.4, 1.25), (0, 0, 0.62)), st, False)
    for i in range(13): B.put(B.box((0.16, 0.42, 0.16), (-1.8 + i * 0.3, 0, 1.33)), st, False)
    B.put(B.box((0.9, 0.55, 1.6), (0, -0.2, 0.8)), st, False); B.put(B.box((0.42, 0.1, 0.7), (0, -0.48, 0.35)), B.mat('gate', (0.005, 0.005, 0.01, 1), 0, 0.9), False)
    for (x, y, z) in ((0.0, -0.33, 2.2), (-0.2, -0.3, 1.5), (1.9, -0.43, 1.5), (-1.9, -0.43, 1.2), (0.25, -0.29, 2.75)):
        B.put(B.box((0.09, 0.02, 0.15), (x, y, z)), win, False)
    B.put(B.cyl(0.02, 0.9, (0, 0.3, 5.3), verts=8), st); B.put(B.box((0.42, 0.02, 0.22), (0.23, 0.3, 5.6)), B.mat('flag', (0.10, 0.08, 0.2, 1), 0, 0.8), False)
    sun(5.5, (62, 0, 118), 3.0, (0.72, 0.76, 1.0))      # 달빛: 오른쪽 뒤에서 테두리만 스친다
    sun(0.35, (70, 0, -30), 20.0, (0.5, 0.5, 0.9))       # 앞의 옅은 푸른 빛 (실루엣이 뭉개지지 않게)
    B.cam_persp((0.0, -13.5, 1.2), (0, 0, 2.7), 62); B.render(OUT + '/sc_castle.png')

def cloud():
    B.reset(640, 96, resy=200); B.world((0.0, 0.0, 0.0, 1), 0.0)
    o = B.box((9.0, 2.4, 2.2), (0, 0, 0))
    m = bpy.data.materials.new('vol'); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != 'OUTPUT_MATERIAL': nt.nodes.remove(n)
    out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
    pv = nt.nodes.new('ShaderNodeVolumePrincipled'); pv.inputs['Color'].default_value = (0.82, 0.82, 1.0, 1); pv.inputs['Anisotropy'].default_value = 0.35
    tc = nt.nodes.new('ShaderNodeTexCoord'); nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.55; nz.inputs['Detail'].default_value = 7; nz.inputs['Roughness'].default_value = 0.62
    mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (0.42, 1.0, 1.6)      # 가로로 길게 늘어진 결
    gr = nt.nodes.new('ShaderNodeTexGradient'); gr.gradient_type = 'SPHERICAL'; mg = nt.nodes.new('ShaderNodeMapping'); mg.inputs['Scale'].default_value = (0.235, 0.9, 1.0)
    sub = nt.nodes.new('ShaderNodeMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = 0.47
    mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul2 = nt.nodes.new('ShaderNodeMath'); mul2.operation = 'MULTIPLY'; mul2.inputs[1].default_value = 16.0; mul2.use_clamp = True
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs[0], nz.inputs['Vector']); nt.links.new(nz.outputs[0], sub.inputs[0])
    nt.links.new(tc.outputs['Object'], mg.inputs['Vector']); nt.links.new(mg.outputs[0], gr.inputs['Vector']); nt.links.new(sub.outputs[0], mul.inputs[0]); nt.links.new(gr.outputs['Fac'], mul.inputs[1])
    nt.links.new(mul.outputs[0], mul2.inputs[0]); nt.links.new(mul2.outputs[0], pv.inputs['Density']); nt.links.new(pv.outputs[0], out.inputs['Volume'])
    o.data.materials.append(m)
    sun(7.0, (48, 0, 150), 6.0, (0.86, 0.88, 1.0)); sun(1.2, (60, 0, -30), 10.0, (0.7, 0.72, 1.0))
    bpy.context.scene.cycles.volume_bounces = 2
    B.cam_ortho(9.0, 0); B.render(OUT + '/sc_cloud.png')

JOBS = {'moon': moon, 'castle': castle, 'cloud': cloud}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k)
