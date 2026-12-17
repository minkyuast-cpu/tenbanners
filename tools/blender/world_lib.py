# 5.0 3D 세계의 조각(나무 · 바위 · 건물 · 소품)을 찍는 공용 틀.  단위: 1 = 지도 한 칸.  물체의 발밑 가운데 = 원점 (0, 0, 0), +y 가 화면 안쪽(북쪽), +z 가 위.
#   import world_lib as W
#   W.begin('small')            # 'small' = 한 칸짜리(나무 · 소품): 가로 2칸을 384px 에 · 'big' = 건물 · 명소(3×2 칸 자리): 가로 4칸을 640px 에
#   ...물체를 만든다 (B.* 도우미)... 그 땅의 빛깔로 물들일 부분은 W.tint(obj) 로 표시하고 밝은 잿빛(W.GREY) 재질을 입힌다
#   W.finish('sp_tree0')        # → sp_tree0_b.png (제 빛깔 부분 + 땅 그림자) 와, 물들일 부분이 있으면 sp_tree0_t.png (잿빛 부분만)
#   카메라는 늘 같은 자리: 수평에서 52도 위, 남쪽에서 북쪽을 본다 (정면과 윗면이 함께 보인다). 원점은 그림의 (가운데, 위에서 78% — big 은 72%) 에 찍힌다.
#   빛도 늘 같다: 왼쪽 위 앞의 큰 빛. 그림자는 오른쪽 뒤로 진다 (땅 그림자는 _b 에 반투명으로 들어간다).
import bpy, math, os
from mathutils import Vector
import bl_lib as B

ELEV = 52.0
FRAME = {'small': (2.0, 384, 0.78), 'big': (4.0, 640, 0.72), 'wide': (6.0, 768, 0.70)}      # (가로 칸 수, 픽셀, 원점의 세로 자리)
_S = {}

def grey(v=0.78, rough=0.75): return B.mat('tint', (v, v, v, 1), 0.0, rough)
GREY = None      # begin() 뒤에 W.GREY = 물들일 부분의 기본 재질

def begin(kind='small', samples=96):
    global GREY
    units, px, oy = FRAME[kind]
    B.reset(px, samples); B.studio(top=(1.0, 0.96, 0.9, 1), mid=(0.2, 0.22, 0.26, 1), bot=(0.1, 0.1, 0.12, 1), strength=0.55)
    sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 3.4; sun.angle = math.radians(16); sun.color = (1.0, 0.96, 0.9)
    so = bpy.data.objects.new('sun', sun); bpy.context.scene.collection.objects.link(so); so.rotation_euler = (math.radians(32), 0, math.radians(-36))      # 왼쪽 위 앞에서 (그림자는 짧게 오른쪽 뒤로)
    B.area((4.0, -3.0, 2.5), 60 * units * units / 4, 4.0, (0.72, 0.82, 1.0))      # 오른쪽의 찬 보조빛
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = units
    cam = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(cam)
    e = math.radians(ELEV); d = 20.0
    cam.location = Vector((0, -d * math.cos(e), d * math.sin(e))); cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.view_layer.update()
    up = cam.matrix_world.to_3x3() @ Vector((0, 1, 0)); cam.location += up * (units * (oy - 0.5))      # 원점이 위에서 oy 자리에 오도록 카메라를 올린다
    bpy.context.scene.camera = cam
    _S.clear(); _S.update(kind=kind, tint=[], units=units)
    GREY = grey()
    return cam

def tint(o):
    """이 물체는 그 땅의 빛깔로 물들일 부분 (잿빛으로 찍혀 _t 그림에 들어간다). 재질이 없으면 W.GREY 를 입힌다."""
    if o.type == 'MESH' and not o.data.materials: B.put(o, GREY)
    _S['tint'].append(o); return o

def _meshes(): return [o for o in bpy.context.scene.objects if o.type == 'MESH']

def finish(name, out, shadow=True):
    sc = bpy.context.scene; tints = [o for o in _S['tint'] if o.name in sc.objects]; base = [o for o in _meshes() if o not in tints]
    cat = None
    if shadow:
        bpy.ops.mesh.primitive_plane_add(size=_S['units'] * 6, location=(0, 0, 0)); cat = bpy.context.object; cat.is_shadow_catcher = True; cat.name = 'catcher'
    for o in tints: o.is_holdout = True
    for o in base: o.is_holdout = False
    B.render(os.path.join(out, name + '_b.png'))
    if tints:
        if cat: cat.hide_render = True
        for o in tints: o.is_holdout = False
        for o in base: o.is_holdout = True
        B.render(os.path.join(out, name + '_t.png'))
    return name
