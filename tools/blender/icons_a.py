# 4.4.0 3D 아이콘 1: 재화 · 별 · 물약   (python icons_a.py <out dir> [이름 …])
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bl_lib as B
import bpy
OUT = sys.argv[1]; ONLY = set(sys.argv[2:])
R = 320

def coin():
    B.reset(R); B.rig()
    g = B.gold(0.22); gh = B.gold_hi(0.3)
    body = B.cyl(1.0, 0.2, bev=0.045, seg=4); B.put(body, g)
    B.put(B.torus(0.80, 0.035, (0, 0, 0.1)), gh)                         # 안쪽 테
    s4 = B.facet_star(4, 0.6, 0.17, 0.12, 0.0); s4.location = (0, 0, 0.1); B.put(s4, gh, smooth=False)   # 네 갈래 별
    for i in range(28):                                                   # 테의 톱니
        a = 2 * math.pi * i / 28
        B.put(B.box((0.05, 0.03, 0.16), (1.0 * math.cos(a), 1.0 * math.sin(a), 0), (0, 0, a), 0.008, 2), gh)
    e = B.parent_all(); e.rotation_euler = (math.radians(64), math.radians(-16), math.radians(0))
    B.cam_ortho(2.35, 0); B.render(OUT + '/ic_coin.png')

def star(name='star', lit=True):
    B.reset(R); B.rig(1.1)
    if lit:
        s = B.facet_star(5, 1.0, 0.44, 0.36); B.bevel(s, 0.018, 2, 0.2); B.put(s, B.gold(0.17, (0.86, 0.62, 0.24, 1)), smooth=False)
    else:
        s = B.facet_star(5, 1.0, 0.44, 0.2); B.bevel(s, 0.018, 2, 0.2); B.put(s, B.mat('socket', (0.045, 0.045, 0.055, 1), 0.9, 0.42), smooth=False)
    e = B.parent_all(); e.rotation_euler = (math.radians(78), math.radians(0), math.radians(0))
    B.cam_ortho(2.25, 0); B.render(OUT + '/ic_' + name + '.png')

def bottle(name, col, shape='round'):
    B.reset(R, 128); B.rig(1.0)
    B.area((0, 0.5, -3), 300, 3.0, col[:3], (0, 0, 0.2))                 # 물약이 안에서 빛나 보이게 아래 뒤에서
    gl = B.glass((0.92, 0.96, 1.0, 1))
    if shape == 'round':
        prof = [(0.0, -0.95), (0.55, -0.95), (0.78, -0.78), (0.9, -0.4), (0.82, 0.0), (0.55, 0.32), (0.3, 0.5), (0.27, 0.9), (0.36, 0.96), (0.36, 1.04), (0.24, 1.04)]
        inner = [(0.0, -0.84), (0.5, -0.84), (0.7, -0.7), (0.8, -0.4), (0.74, -0.05), (0.6, 0.1), (0.0, 0.1)]
    else:
        prof = [(0.0, -0.95), (0.62, -0.95), (0.7, -0.86), (0.7, 0.1), (0.5, 0.36), (0.28, 0.5), (0.26, 0.9), (0.35, 0.96), (0.35, 1.04), (0.23, 1.04)]
        inner = [(0.0, -0.85), (0.56, -0.85), (0.61, -0.8), (0.61, -0.05), (0.0, -0.05)]
    o = B.lathe(prof); md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = 0.06; md.offset = -1; B.subsurf(o, 1); B.put(o, gl)
    B.put(B.lathe(inner), B.liquid(col, 1.2))
    B.put(B.cyl(0.25, 0.3, (0, 0, 1.16), bev=0.04), B.mat('cork', (0.42, 0.27, 0.14, 1), 0, 0.8))
    B.put(B.torus(0.3, 0.05, (0, 0, 0.62)), B.gold(0.25))                # 목의 금 고리
    e = B.parent_all(); e.rotation_euler = (math.radians(-12), math.radians(8), 0)
    B.cam_ortho(2.7, 0, 0, (0, 0, 0.08)); B.render(OUT + '/ic_' + name + '.png')

def lamp():
    """등불: 금 뚜껑과 받침, 유리 통 속의 따뜻한 불빛, 고리 손잡이"""
    B.reset(R, 128); B.rig(1.0)
    g = B.gold(0.24)
    B.put(B.cyl(0.62, 0.16, (0, 0, -0.78), bev=0.04), g); B.put(B.cyl(0.5, 0.1, (0, 0, -0.66), bev=0.03), B.lacquer())
    o = B.lathe([(0.46, -0.6), (0.56, -0.2), (0.56, 0.2), (0.42, 0.5)]); md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = 0.04; B.put(o, B.glass((1.0, 0.95, 0.85, 1)))
    B.put(B.sphere(0.3, (0, 0, -0.12), (0.8, 0.8, 1.35)), B.emit((1.0, 0.5, 0.1, 1), 4.5))                                   # 불빛
    B.area((0, -0.3, -0.1), 60, 0.6, (1.0, 0.6, 0.2), (0, -2, 0))
    B.put(B.lathe([(0.5, 0.5), (0.56, 0.58), (0.3, 0.8), (0.14, 0.86), (0.0, 0.86)]), g)                                        # 뚜껑
    for a in range(4):
        an = math.pi / 4 + a * math.pi / 2; B.put(B.cyl(0.035, 1.12, (0.56 * math.cos(an), 0.56 * math.sin(an), -0.05), verts=12), g)   # 살 네 개
    B.put(B.torus(0.22, 0.045, (0, 0, 1.02), (math.pi / 2, 0, 0)), g)                                                          # 고리
    e = B.parent_all(); e.rotation_euler = (math.radians(-12), 0, math.radians(18))
    B.cam_ortho(2.5, 0, 0, (0, 0, 0.1)); B.render(OUT + '/ic_it_lamp.png')

JOBS = {
    'coin': coin,
    'lamp': lamp,
    'star': lambda: star('star', True),
    'star_off': lambda: star('star_off', False),
    'mana': lambda: bottle('mana', (0.10, 0.36, 0.95, 1), 'round'),
    'stamina': lambda: bottle('stamina', (0.95, 0.66, 0.10, 1), 'tall'),
}
for k, f in JOBS.items():
    if not ONLY or k in ONLY: f(); print('DONE', k)
