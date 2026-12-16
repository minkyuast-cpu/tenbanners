# 따끄쎄이버 — 4.4.0 블렌더 렌더 공용 틀 (bpy 5.x, Cycles CPU, 머리 없는 환경)
#   재질: 샴페인 금 · 아이보리 칠 · 검정 옻/가죽 · 유리 · 물약 · 붉은 밀랍   (고급 차림의 세 빛깔: 검정 · 아이보리 · 샴페인 금)
#   조명: 왼쪽 위 큰 부드러운 빛 + 오른쪽 찬 보조빛 + 뒤쪽 테두리 빛. 배경은 투명.
#   쓰는 법: import bl_lib as B; B.reset(256); ...물체 만들기...; B.cam_ortho(2.4); B.render('/path/x.png')
import bpy, bmesh, math, os, warnings
from mathutils import Vector, Matrix
warnings.filterwarnings('ignore', category=DeprecationWarning)
import addon_utils

CH = (0.78, 0.57, 0.27, 1)      # 샴페인 금 (선형)
CH_HI = (0.92, 0.84, 0.62, 1)
IV = (0.90, 0.86, 0.76, 1)      # 아이보리
INK = (0.012, 0.012, 0.014, 1)  # 검정
RG = (0.42, 0.012, 0.035, 1)    # 깊은 붉은빛

def reset(res=256, samples=96, transparent=True, resy=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    addon_utils.enable('cycles')
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = samples
    s.cycles.use_denoising = True; s.cycles.max_bounces = 8; s.cycles.transparent_max_bounces = 12
    s.cycles.caustics_reflective = False; s.cycles.caustics_refractive = False
    s.render.resolution_x = res; s.render.resolution_y = resy or res; s.render.resolution_percentage = 100
    s.render.film_transparent = transparent
    s.cycles.filter_width = 1.5
    try: s.view_settings.view_transform = 'Standard'
    except Exception: pass
    try: s.view_settings.look = 'None'
    except Exception: pass
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.10, 0.105, 0.13, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
    return s

def world(col=(0.10, 0.105, 0.13, 1), strength=0.6):
    n = bpy.context.scene.world.node_tree.nodes['Background']; n.inputs[0].default_value = col; n.inputs[1].default_value = strength

def studio(top=(1.0, 0.93, 0.8, 1), mid=(0.05, 0.05, 0.065, 1), bot=(0.012, 0.012, 0.016, 1), strength=1.0, band=0.62):
    """금속이 비출 것: 아래는 검정, 위쪽에 따뜻한 밝은 띠가 있는 둘레 (촬영실의 큰 천장 조명)"""
    nt = bpy.context.scene.world.node_tree; bg = nt.nodes['Background']
    tc = nt.nodes.new('ShaderNodeTexCoord'); sx = nt.nodes.new('ShaderNodeSeparateXYZ'); mp = nt.nodes.new('ShaderNodeMapRange'); cr = nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'], sx.inputs[0]); nt.links.new(sx.outputs['Z'], mp.inputs[0])
    mp.inputs[1].default_value = -1; mp.inputs[2].default_value = 1; nt.links.new(mp.outputs[0], cr.inputs[0])
    e = cr.color_ramp.elements; e[0].position = 0.0; e[0].color = bot; e[1].position = 1.0; e[1].color = top
    a = cr.color_ramp.elements.new(0.5); a.color = mid; b = cr.color_ramp.elements.new(band); b.color = mid; c = cr.color_ramp.elements.new(min(0.98, band + 0.14)); c.color = top
    nt.links.new(cr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength

def mat(name, base, metallic=0.0, rough=0.4, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = base; b.inputs['Metallic'].default_value = metallic; b.inputs['Roughness'].default_value = rough
    for k, v in kw.items():
        key = k.replace('_', ' ')
        if key in b.inputs: b.inputs[key].default_value = v
    return m

def gold(rough=0.24, col=CH): return mat('gold', col, 1.0, rough)
def gold_hi(rough=0.16): return mat('gold_hi', CH_HI, 1.0, rough)
def ivory(rough=0.28): return mat('ivory', IV, 0.0, rough, Coat_Weight=0.6, Coat_Roughness=0.12)
def lacquer(rough=0.22, col=INK): return mat('lacquer', col, 0.0, rough, Coat_Weight=1.0, Coat_Roughness=0.08)
def leather(col=(0.016, 0.016, 0.019, 1), rough=0.55): return mat('leather', col, 0.0, rough, Sheen_Weight=0.25)
def wax(col=RG): return mat('wax', col, 0.0, 0.32, Coat_Weight=0.5, Coat_Roughness=0.2, Subsurface_Weight=0.15)
def steel(rough=0.3): return mat('steel', (0.62, 0.64, 0.68, 1), 1.0, rough)
def glass(col=(1, 1, 1, 1), rough=0.02):
    return mat('glass', col, 0.0, rough, Transmission_Weight=1.0, IOR=1.45)
def liquid(col, emit=0.6):
    m = mat('liquid', col, 0.0, 0.1, Transmission_Weight=0.55, IOR=1.33)
    b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Emission Color'].default_value = col; b.inputs['Emission Strength'].default_value = emit
    return m
def emit(col, strength=3.0):
    m = bpy.data.materials.new('emit'); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value = col; b.inputs['Emission Color'].default_value = col; b.inputs['Emission Strength'].default_value = strength
    return m

def put(o, m, smooth=True):
    o.data.materials.clear(); o.data.materials.append(m)
    if smooth and hasattr(o.data, 'polygons'):
        for p in o.data.polygons: p.use_smooth = True
    return o

def obj(name, mesh):
    o = bpy.data.objects.new(name, mesh); bpy.context.scene.collection.objects.link(o); return o

def active(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o

def bevel(o, width=0.03, seg=3, angle=0.6):
    md = o.modifiers.new('bev', 'BEVEL'); md.width = width; md.segments = seg; md.limit_method = 'ANGLE'; md.angle_limit = angle; return o

def subsurf(o, lv=2):
    md = o.modifiers.new('sub', 'SUBSURF'); md.levels = lv; md.render_levels = lv; return o

def box(size=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0), bev=0.0, seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bev: bevel(o, bev, seg)
    return o

def cyl(r=1, h=1, loc=(0, 0, 0), rot=(0, 0, 0), verts=64, bev=0.0, seg=3, r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=verts, location=loc, rotation=rot)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=h, vertices=verts, location=loc, rotation=rot)
    o = bpy.context.object
    if bev: bevel(o, bev, seg)
    return o

def sphere(r=1, loc=(0, 0, 0), scale=(1, 1, 1), seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=seg, ring_count=seg // 2, location=loc); o = bpy.context.object; o.scale = scale
    for p in o.data.polygons: p.use_smooth = True
    return o

def torus(R=1, r=0.1, loc=(0, 0, 0), rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=72, minor_segments=18, location=loc, rotation=rot); o = bpy.context.object
    for p in o.data.polygons: p.use_smooth = True
    return o

def lathe(profile, steps=64, loc=(0, 0, 0), name='lathe', close=True):
    """profile: [(r, z), ...] 아래에서 위로. z 축을 돌려 만든다."""
    bm = bmesh.new(); rings = []
    for (r, z) in profile:
        ring = []
        if r < 1e-6: ring = [bm.verts.new((0, 0, z))]
        else:
            for i in range(steps):
                a = 2 * math.pi * i / steps; ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        if len(a) == 1 and len(b) == 1: continue
        for i in range(steps):
            j = (i + 1) % steps
            if len(a) == 1: bm.faces.new((a[0], b[i], b[j]))
            elif len(b) == 1: bm.faces.new((a[i], a[j], b[0]))
            else: bm.faces.new((a[i], a[j], b[j], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = obj(name, me); o.location = loc
    for p in me.polygons: p.use_smooth = True
    return o

def extrude(points, depth=0.2, bev=0.03, res=3, loc=(0, 0, 0), rot=(0, 0, 0), holes=(), name='ext', smooth=False):
    """2D 다각형(xy)을 z 로 두께를 주고 모서리를 깎는다 (곡선 물체 → 메시). points: [(x, y), ...]"""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'
    try: cu.fill_mode = 'BOTH'
    except Exception: pass
    for pts in [points] + list(holes):
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for p, (x, y) in zip(sp.points, pts): p.co = (x, y, 0, 1)
        sp.use_cyclic_u = True
    cu.extrude = max(0.0, depth / 2 - bev); cu.bevel_depth = bev; cu.bevel_resolution = res
    o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o)
    active(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.object
    o.location = loc; o.rotation_euler = rot
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    return o

def facet_star(n=5, R=1.0, r=0.45, h=0.34, back=0.12, rot=math.pi / 2, name='fstar'):
    """깎은 별: 가운데가 솟고 갈래마다 능선이 선다 (면마다 다른 빛을 받는다)"""
    bm = bmesh.new(); top = bm.verts.new((0, 0, h)); bot = bm.verts.new((0, 0, -back)); ring = []
    for i in range(n * 2):
        q = R if i % 2 == 0 else r; a = rot + i * math.pi / n; ring.append(bm.verts.new((q * math.cos(a), q * math.sin(a), 0)))
    for i in range(n * 2):
        j = (i + 1) % (n * 2); bm.faces.new((top, ring[i], ring[j])); bm.faces.new((bot, ring[j], ring[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return obj(name, me)

def star_pts(n=5, R=1.0, r=0.45, rot=math.pi / 2):
    return [((R if i % 2 == 0 else r) * math.cos(rot + i * math.pi / n), (R if i % 2 == 0 else r) * math.sin(rot + i * math.pi / n)) for i in range(n * 2)]

def circle_pts(R=1.0, n=64, cx=0, cy=0):
    return [(cx + R * math.cos(2 * math.pi * i / n), cy + R * math.sin(2 * math.pi * i / n)) for i in range(n)]

def rrect_pts(w, h, r, n=8):
    pts = []
    for (cx, cy, a0) in [(w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)]:
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts

def join(objs, name='joined'):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; return o

def parent_all(name='root'):
    e = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(e)
    for o in bpy.context.scene.objects:
        if o is not e and o.parent is None and o.type in ('MESH', 'CURVE'): o.parent = e
    return e

def area(loc, energy, size=4.0, col=(1, 1, 1), target=(0, 0, 0), sy=None):
    d = bpy.data.lights.new('a', 'AREA'); d.energy = energy; d.size = size; d.color = col
    if sy: d.shape = 'RECTANGLE'; d.size_y = sy
    o = bpy.data.objects.new('a', d); bpy.context.scene.collection.objects.link(o); o.location = loc
    v = Vector(target) - Vector(loc); o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler(); return o

def rig(k=1.0, warm=True):
    """아이콘용 조명: 왼쪽 위 앞의 큰 빛(따뜻함) · 오른쪽의 찬 보조빛 · 뒤 위의 테두리 빛 · 아래 받침빛"""
    studio()
    area((-3.2, -3.4, 4.6), 330 * k, 3.2, (1.0, 0.95, 0.86) if warm else (1, 1, 1))
    area((4.2, -2.4, 1.6), 70 * k, 3.0, (0.75, 0.82, 1.0))
    area((2.0, 4.5, 4.0), 260 * k, 2.6, (1.0, 0.9, 0.74))
    area((0.0, -4.0, -2.5), 30 * k, 4.0, (0.9, 0.9, 1.0))

def cam_ortho(scale=2.6, elev=62, azim=0, target=(0, 0, 0), dist=10):
    """elev: 수평에서 올려다본 각(90 = 바로 위에서). 아이콘은 정면(-Y 쪽)에서 조금 위."""
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = scale
    o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o)
    e = math.radians(elev); a = math.radians(azim)
    o.location = Vector(target) + Vector((dist * math.cos(e) * math.sin(a), -dist * math.cos(e) * math.cos(a), dist * math.sin(e)))
    v = Vector(target) - o.location; o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = o; return o

def cam_persp(loc, target=(0, 0, 0), lens=50, dof=None, fstop=2.8):
    c = bpy.data.cameras.new('c'); c.lens = lens
    o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o); o.location = loc
    v = Vector(target) - Vector(loc); o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler()
    if dof is not None: c.dof.use_dof = True; c.dof.focus_distance = dof; c.dof.aperture_fstop = fstop
    bpy.context.scene.camera = o; return o

def render(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True); return path
