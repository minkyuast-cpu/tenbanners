# 5.0 3D 세계: 빈 땅에 흩뿌리는 작은 꾸밈 30가지 (꽃 · 풀 · 조개 · 뼈 · 돌 · 그루터기 …)   python world_n2.py <out dir> [이름 …]
#   모두 W.begin('small') 한 칸짜리. 게임에서는 30~50px 로 보이므로 굵고 단순하게 빚는다. 땅 빛깔로 물드는 부분만 W.tint.
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector, noise
import bl_lib as B, world_lib as W
OUT = sys.argv[1]; ONLY = sys.argv[2:]
SAMPLES = int(os.environ.get('N2_SAMPLES', '64'))
PI = math.pi; Z = Vector((0, 0, 1))
cos, sin = math.cos, math.sin

# ───────────────────────── 도우미 ─────────────────────────
def M(c, rough=0.6, metallic=0.0, **kw): return B.mat('m', (c[0], c[1], c[2], 1), metallic, rough, **kw)

def nmat(c1, c2, scale=8.0, rough=0.7, bump=0.0, stretch=(1, 1, 1), metallic=0.0, lo=0.35, hi=0.65, detail=3.0, **kw):
    """두 빛깔이 얼룩지는 재질 (+ 오돌토돌한 결)"""
    m = B.mat('n', (c1[0], c1[1], c1[2], 1), metallic, rough, **kw); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch
    no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = scale; no.inputs['Detail'].default_value = detail
    cr = nt.nodes.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements
    e[0].position = lo; e[0].color = (c1[0], c1[1], c1[2], 1); e[1].position = hi; e[1].color = (c2[0], c2[1], c2[2], 1)
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], no.inputs['Vector'])
    nt.links.new(no.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], b.inputs['Base Color'])
    if bump:
        bn = nt.nodes.new('ShaderNodeBump'); bn.inputs['Strength'].default_value = bump; bn.inputs['Distance'].default_value = 0.02
        nt.links.new(no.outputs[0], bn.inputs['Height']); nt.links.new(bn.outputs['Normal'], b.inputs['Normal'])
    return m

def lavamat(scale=14.0, glow=2.0, crust=(0.035, 0.028, 0.028), w=0.14, hot=(1.0, 0.5, 0.1), warm=(1.0, 0.16, 0.02)):
    """검은 껍질에 금이 가서 속불이 비치는 재질"""
    m = B.mat('lava', (crust[0], crust[1], crust[2], 1), 0.0, 0.9); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); vo = nt.nodes.new('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = scale
    cr = nt.nodes.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements
    e[0].position = 0.0; e[0].color = (hot[0], hot[1], hot[2], 1); e[1].position = w; e[1].color = (0, 0, 0, 1)
    a = e.new(w * 0.45); a.color = (warm[0], warm[1], warm[2], 1)
    nt.links.new(tc.outputs['Object'], vo.inputs['Vector']); nt.links.new(vo.outputs['Distance'], cr.inputs[0])
    nt.links.new(cr.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = glow
    return m

def steammat(k=0.6):
    m = B.mat('steam', (0.95, 0.95, 0.95, 1), 0.0, 1.0); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Emission Color'].default_value = (1, 1, 1, 1); b.inputs['Emission Strength'].default_value = 0.35
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.5
    m1 = nt.nodes.new('ShaderNodeMath'); m1.operation = 'SUBTRACT'; m1.inputs[0].default_value = 1.0; nt.links.new(lw.outputs['Facing'], m1.inputs[1])
    m2 = nt.nodes.new('ShaderNodeMath'); m2.operation = 'POWER'; nt.links.new(m1.outputs[0], m2.inputs[0]); m2.inputs[1].default_value = 1.6
    m3 = nt.nodes.new('ShaderNodeMath'); m3.operation = 'MULTIPLY'; nt.links.new(m2.outputs[0], m3.inputs[0]); m3.inputs[1].default_value = k
    nt.links.new(m3.outputs[0], b.inputs['Alpha'])
    return m

def rustmat():
    m = B.mat('rust', (0.3, 0.2, 0.15, 1), 1.0, 0.5); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 9.0; no.inputs['Detail'].default_value = 5.0
    nt.links.new(tc.outputs['Object'], no.inputs['Vector'])
    c = nt.nodes.new('ShaderNodeValToRGB'); e = c.color_ramp.elements; e[0].position = 0.38; e[0].color = (0.30, 0.31, 0.34, 1); e[1].position = 0.6; e[1].color = (0.40, 0.15, 0.05, 1)
    x = e.new(0.5); x.color = (0.22, 0.12, 0.07, 1)
    mt = nt.nodes.new('ShaderNodeValToRGB'); e = mt.color_ramp.elements; e[0].position = 0.4; e[0].color = (1, 1, 1, 1); e[1].position = 0.52; e[1].color = (0.05, 0.05, 0.05, 1)
    ro = nt.nodes.new('ShaderNodeValToRGB'); e = ro.color_ramp.elements; e[0].position = 0.4; e[0].color = (0.38, 0.38, 0.38, 1); e[1].position = 0.55; e[1].color = (0.9, 0.9, 0.9, 1)
    for n_, inp in ((c, 'Base Color'), (mt, 'Metallic'), (ro, 'Roughness')):
        nt.links.new(no.outputs[0], n_.inputs[0]); nt.links.new(n_.outputs[0], b.inputs[inp])
    bn = nt.nodes.new('ShaderNodeBump'); bn.inputs['Strength'].default_value = 0.5; bn.inputs['Distance'].default_value = 0.02
    nt.links.new(no.outputs[0], bn.inputs['Height']); nt.links.new(bn.outputs['Normal'], b.inputs['Normal'])
    return m

def setm(o, m, smooth=None):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons:
        p.material_index = 0
        if smooth is not None: p.use_smooth = smooth
    return o

def nz(v, f=1.0, s=0.0): return noise.noise(Vector(v) * f + Vector((s * 3.17, s * 1.31, s * 0.77)))

def cr(pts, k=4):
    """점들을 부드럽게 잇는다 (Catmull-Rom)"""
    out = []; n = len(pts)
    for i in range(n - 1):
        p0 = pts[max(i - 1, 0)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[min(i + 2, n - 1)]
        for s in range(k):
            t = s / k
            out.append(tuple(0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t * t + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t ** 3) for d in range(len(p1))))
    out.append(tuple(pts[-1])); return out

def prof(pts, k=4): return [(max(0.0, r), z) for r, z in cr(pts, k)]

def tube(pts, rad, res=3, nurbs=True, caps=True, resu=8, m=None, name='tube'):
    """점들을 따라가는 대롱 (굵기는 점마다 달리 줄 수 있다)"""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1.0; cu.bevel_resolution = res; cu.use_fill_caps = caps; cu.resolution_u = resu; cu.twist_mode = 'MINIMUM'
    n = len(pts); kind = 'NURBS' if (nurbs and n > 2) else 'POLY'
    sp = cu.splines.new(kind); sp.points.add(n - 1)
    for i, p in enumerate(pts):
        sp.points[i].co = (p[0], p[1], p[2], 1); sp.points[i].radius = rad[i] if isinstance(rad, (list, tuple)) else rad
    if kind == 'NURBS': sp.use_endpoint_u = True; sp.order_u = min(4, n)
    o = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(o); B.active(o); bpy.ops.object.convert(target='MESH'); o = bpy.context.object
    for p in o.data.polygons: p.use_smooth = True
    if caps: md = o.modifiers.new('es', 'EDGE_SPLIT'); md.split_angle = math.radians(55)
    if m: o.data.materials.append(m)
    return o

def sph(r, loc, sc=(1, 1, 1), m=None, seg=16, rot=None):
    o = B.sphere(r, loc, sc, seg)
    if rot: o.rotation_euler = rot
    if m: o.data.materials.append(m)
    return o

def blob(r, loc=(0, 0, 0), sc=(1, 1, 1), seed=0, amp=0.15, f=1.5, lv=3, sub=1, m=None, rot=None):
    """울퉁불퉁한 둥근 덩어리"""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=lv, radius=1.0, location=loc); o = bpy.context.object
    for v in o.data.vertices:
        d = v.co.normalized(); k = r * (1 + amp * nz(d, f, seed)); v.co = Vector((d.x * sc[0] * k, d.y * sc[1] * k, d.z * sc[2] * k))
    if sub: B.subsurf(o, sub)
    for p in o.data.polygons: p.use_smooth = True
    if rot: o.rotation_euler = rot
    if m: o.data.materials.append(m)
    return o

def rock(r, loc=(0, 0, 0), sc=(1, 1, 1), seed=0, amp=0.22, lv=1, bev=0.012, m=None, rot=None):
    """모가 난 돌 (면마다 다른 빛)"""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=lv, radius=1.0, location=loc); o = bpy.context.object; rr = random.Random(seed)
    for v in o.data.vertices:
        k = r * (1 + rr.uniform(-amp, amp)); v.co = Vector((v.co.x * sc[0] * k, v.co.y * sc[1] * k, v.co.z * sc[2] * k))
    if bev: md = o.modifiers.new('bev', 'BEVEL'); md.width = bev; md.segments = 2; md.limit_method = 'ANGLE'; md.angle_limit = 0.2
    if rot: o.rotation_euler = rot
    if m: o.data.materials.append(m)
    return o

def blade(base, az, L, w, lean=0.2, curl=1.0, m=None, n=8, crease=0.25, thick=0.012, pf=None, name='blade'):
    """잎 한 장: 밑동에서 az 쪽으로 휘며 자란다. pf(t) = 너비의 생김새"""
    bm = bmesh.new(); ha = Vector((cos(az), sin(az), 0)); side = Vector((-sin(az), cos(az), 0)); p = Vector(base); th = lean; rows = []
    for i in range(n + 1):
        t = i / n; wd = w * max(0.04, pf(t) if pf else (1 - t) ** 0.7)
        d = ha * sin(th) + Z * cos(th); nr = ha * cos(th) - Z * sin(th)
        rows.append((bm.verts.new(p - side * wd / 2), bm.verts.new(p + nr * wd * crease), bm.verts.new(p + side * wd / 2)))
        p = p + d * (L / n); th += curl / n
    for a, b in zip(rows, rows[1:]):
        bm.faces.new((a[0], a[1], b[1], b[0])); bm.faces.new((a[1], a[2], b[2], b[1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = B.obj(name, me)
    md = o.modifiers.new('sol', 'SOLIDIFY'); md.thickness = thick; md.offset = 0
    for q in me.polygons: q.use_smooth = True
    if m: o.data.materials.append(m)
    return o

def leafpf(t): return sin(PI * (0.08 + 0.92 * t)) ** 0.8

def revolve(fn, nj, steps=48, cap_top=True, mat_of=None, cap_mat=0, name='rev'):
    """fn(j, θ) → (r, z) 를 돌려 만든 통 (둘레가 고르지 않아도 된다)"""
    bm = bmesh.new(); rings = []
    for j in range(nj):
        ring = []
        for i in range(steps):
            th = 2 * PI * i / steps; r, z = fn(j, th); ring.append(bm.verts.new((r * cos(th), r * sin(th), z)))
        rings.append(ring)
    for j in range(nj - 1):
        for i in range(steps):
            k = (i + 1) % steps; f = bm.faces.new((rings[j][i], rings[j][k], rings[j + 1][k], rings[j + 1][i])); f.smooth = True
            if mat_of: f.material_index = mat_of(j)
    if cap_top: f = bm.faces.new(rings[-1]); f.material_index = cap_mat
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return B.obj(name, me)

def spike(n, r, L, seed=0, shoulder=0.72, rs=1.0, rb=0.85, jit=0.0, tip=(0, 0), bev=0.005, m=None):
    """모난 기둥 조각: 밑 고리 → 어깨 고리 → 뾰족한 끝 (수정 · 흑요석)"""
    rr = random.Random(seed); bm = bmesh.new(); off = rr.uniform(0, 2 * PI); aj = [rr.uniform(-jit, jit) * 1.2 for _ in range(n)]
    def ring(rad, z, k=0.0):
        return [bm.verts.new((rad * (1 + rr.uniform(-jit, jit)) * cos(2 * PI * i / n + off + aj[i]) + tip[0] * k, rad * (1 + rr.uniform(-jit, jit)) * sin(2 * PI * i / n + off + aj[i]) + tip[1] * k, z)) for i in range(n)]
    a = ring(r * rb, 0); b = ring(r * rs, L * shoulder, shoulder * 0.6); t = bm.verts.new((tip[0], tip[1], L))
    for i in range(n):
        k = (i + 1) % n; bm.faces.new((a[i], a[k], b[k], b[i])); bm.faces.new((b[i], b[k], t))
    bm.faces.new(a)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('spike'); bm.to_mesh(me); bm.free(); o = B.obj('spike', me)
    if bev: md = o.modifiers.new('bev', 'BEVEL'); md.width = bev; md.segments = 2; md.limit_method = 'ANGLE'; md.angle_limit = 0.3
    if m: o.data.materials.append(m)
    return o

def group(parts, name='grp'):
    """여러 조각을 하나로 (원점은 (0,0,0)) — 뒤에 통째로 돌리고 옮긴다"""
    for p in parts:
        if p.modifiers: B.active(p); bpy.ops.object.convert(target='MESH')
    o = B.obj(name, bpy.data.meshes.new(name)); return B.join([o] + list(parts), name)

def aim(o, d): o.rotation_euler = Vector(d).to_track_quat('Z', 'Y').to_euler(); return o

def ground(o, sink=0.0):
    """가장 낮은 점이 땅(z=0)에 닿도록 내려놓는다"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); ev = o.evaluated_get(dg); me = ev.to_mesh()
    mz = min((ev.matrix_world @ v.co).z for v in me.vertices); ev.to_mesh_clear(); o.location.z -= mz + sink; return o

def fin(name, k=1.0):
    """모든 조각의 수정자를 굳히고 땅 밑(z<0)을 잘라낸 뒤 찍는다 (물드는 그림에는 땅이 없어 밑이 비치므로). k = 통째로 줄이는 배율"""
    for o in [o for o in bpy.context.scene.objects if o.type == 'MESH']:
        B.active(o); bpy.ops.object.convert(target='MESH'); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        me = o.data
        if k != 1.0:
            for v in me.vertices: v.co *= k
        if len(me.vertices) and min(v.co.z for v in me.vertices) < -1e-4:
            bm = bmesh.new(); bm.from_mesh(me)
            bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-5, plane_co=(0, 0, 0), plane_no=(0, 0, 1), clear_inner=True)
            bm.to_mesh(me); bm.free()
    W.finish(name, OUT); print('DONE', name, flush=True)

def flowerhead(c, d, r, pm, cm, n=5, pw=0.9, pl=0.55, pt=0.2, cup=0.4, dist=0.45, cr_=0.26, layers=1, dots=None):
    """꽃 한 송이: 가운데 + 둥근 꽃잎 n 장 (d 쪽을 본다)"""
    parts = [sph(r * cr_, (0, 0, r * 0.1), (1, 1, 0.6), cm, 14)]
    for l_ in range(layers):
        k = 1 - 0.3 * l_
        for i in range(n):
            a = 2 * PI * (i + 0.5 * l_) / n
            p = sph(r * pl * k, (cos(a) * r * dist * k, sin(a) * r * dist * k, r * (0.05 + 0.1 * l_)), (1, pw, pt), pm[l_ % len(pm)] if isinstance(pm, list) else pm, 14)
            p.rotation_euler = (0, -(cup + 0.3 * l_), a); parts.append(p)
    if dots:
        for i in range(7): parts.append(sph(r * 0.07, (cos(i * 0.9) * r * 0.25, sin(i * 0.9) * r * 0.25, r * 0.2), m=dots, seg=8))
    g = group(parts); aim(g, d); g.location = c; return g

GREEN_D = (0.045, 0.17, 0.045); GREEN = (0.09, 0.28, 0.06); GREEN_L = (0.19, 0.40, 0.09)
BONE = (0.64, 0.58, 0.45); BONE_D = (0.44, 0.38, 0.27)
def gmat(v1, v2, scale=14.0, rough=0.8, bump=0.3): return nmat((v1, v1, v1), (v2, v2, v2), scale, rough, bump=bump)      # 물드는 부분의 얼룩진 잿빛 (0.6~0.9)
def bonemat(): return nmat(BONE_D, BONE, 7, 0.55, bump=0.12, lo=0.3, hi=0.6)
def stonemat(a=(0.30, 0.31, 0.33), b=(0.50, 0.50, 0.48), s=9): return nmat(a, b, s, 0.85, bump=0.35)

def bone(p0, p1, r=0.024, m=None, knob=1.75):
    p0 = Vector(p0); p1 = Vector(p1); L = (p1 - p0).length
    sh = tube([(-L / 2, 0, 0), (-L / 4, 0, 0), (0, 0, 0), (L / 4, 0, 0), (L / 2, 0, 0)], [r * 1.3, r, r * 0.9, r, r * 1.3], caps=False)
    ks = [sph(r * knob, (sx * L / 2, sy * r * 0.95, 0), (1.15, 1, 0.9), None, 12) for sx in (-1, 1) for sy in (-1, 1)]
    g = group([sh] + ks, 'bone'); setm(g, m or bonemat(), True)
    g.location = (p0 + p1) / 2; g.rotation_euler = (p1 - p0).to_track_quat('X', 'Z').to_euler(); return g

# ───────────────────────── 조각 ─────────────────────────
def sp_flower0():
    W.begin('small', SAMPLES); rr = random.Random(1)
    reds = [M((0.52, 0.022, 0.022), 0.6), M((0.62, 0.07, 0.03), 0.6)]; dark = M((0.04, 0.02, 0.03), 0.6); yel = M((0.85, 0.55, 0.06), 0.5)
    stem = M(GREEN_D, 0.6); lf = [M(GREEN, 0.5), M(GREEN_L, 0.5), M(GREEN_D, 0.5)]
    specs = [((-0.16, 0.05), 0.46, 0.15, (-0.25, -0.5, 0.8)), ((0.16, 0.08), 0.37, 0.135, (0.3, -0.45, 0.8)), ((0.0, -0.13), 0.25, 0.125, (0.05, -0.6, 0.75))]
    for k, ((x, y), h, r, d) in enumerate(specs):
        d = Vector(d).normalized(); c = Vector((x + d.x * 0.1, y + d.y * 0.1, h))
        tube([(x, y, 0), (x - d.x * 0.03, y - d.y * 0.03, h * 0.55), tuple(c - d * 0.02)], [0.022, 0.018, 0.016], m=stem)
        flowerhead(c, d, r, reds[k % 2], dark, 5, 0.95, 0.56, 0.2, 0.42, 0.45, 0.27, dots=yel)
        for j in range(3):
            az = rr.uniform(0, 2 * PI); blade((x, y, 0), az, rr.uniform(0.17, 0.26), rr.uniform(0.09, 0.12), 0.6, 1.2, lf[(k + j) % 3], pf=leafpf)
    fin('sp_flower0')

def sp_flower1():
    W.begin('small', SAMPLES); rr = random.Random(2)
    wh = M((0.62, 0.62, 0.59), 0.55); yel = M((0.88, 0.58, 0.05), 0.5); stem = M(GREEN_D, 0.6); lf = [M(GREEN, 0.5), M(GREEN_L, 0.5), M(GREEN_D, 0.5)]
    specs = [((-0.17, 0.06), 0.40, 0.145, (-0.3, -0.5, 0.8)), ((0.13, 0.1), 0.45, 0.13, (0.25, -0.4, 0.85)), ((0.2, -0.1), 0.24, 0.12, (0.3, -0.6, 0.75)), ((-0.05, -0.14), 0.22, 0.13, (-0.1, -0.6, 0.75))]
    for k, ((x, y), h, r, d) in enumerate(specs):
        d = Vector(d).normalized(); c = Vector((x + d.x * 0.08, y + d.y * 0.08, h))
        tube([(x, y, 0), (x - d.x * 0.02, y - d.y * 0.02, h * 0.55), tuple(c - d * 0.02)], [0.02, 0.016, 0.014], m=stem)
        flowerhead(c, d, r, wh, yel, 10, 0.36, 0.5, 0.16, 0.12, 0.55, 0.36)
        for j in range(3):
            az = rr.uniform(0, 2 * PI); blade((x, y, 0), az, rr.uniform(0.14, 0.22), rr.uniform(0.06, 0.08), 0.6, 1.1, lf[(k + j) % 3], pf=leafpf)
    fin('sp_flower1')

def sp_tuft():
    W.begin('small', SAMPLES); rr = random.Random(3)
    for (x, y, h, dx) in ((-0.03, 0.03, 0.66, -0.1), (0.05, 0.05, 0.58, 0.12), (0.0, 0.0, 0.5, 0.02)):
        T = Vector((x + dx, y + 0.03, h)); W.tint(tube([(x, y, 0), (x + dx * 0.3, y, h * 0.55), tuple(T)], [0.014, 0.012, 0.009], 2, m=W.grey(0.7, 0.6)))
        o = sph(1.0, tuple(T), (0.03, 0.03, 0.075), W.grey(0.92, 0.7), 12); aim(o, T - Vector((x + dx * 0.3, y, h * 0.55))); W.tint(o)
    for i in range(23):
        a = rr.uniform(0, 2 * PI); q = rr.uniform(0, 0.08); L = rr.uniform(0.3, 0.6)
        o = blade((cos(a) * q, sin(a) * q * 0.7, 0), a + rr.uniform(-0.5, 0.5), L, rr.uniform(0.075, 0.105), rr.uniform(0.05, 0.3) + (0.62 - L) * 0.8, rr.uniform(0.5, 1.4), W.grey(rr.uniform(0.6, 0.9), 0.6), 10, thick=0.014)
        W.tint(o)
    fin('sp_tuft')

def sp_heather():
    W.begin('small', SAMPLES); rr = random.Random(4)
    gd = nmat((0.04, 0.13, 0.05), (0.09, 0.22, 0.07), 14, 0.7, bump=0.4); st = M((0.12, 0.16, 0.06), 0.7)
    pur = [M((0.24, 0.08, 0.34), 0.6), M((0.36, 0.13, 0.44), 0.6), M((0.52, 0.28, 0.58), 0.6)]
    blob(0.17, (0, 0, 0.03), (1.25, 0.9, 0.8), 1, 0.3, 2.6, m=gd); blob(0.11, (0.18, -0.04, 0.03), (1.1, 0.9, 0.85), 2, 0.3, 2.6, m=gd); blob(0.1, (-0.19, 0.02, 0.03), (1.1, 0.9, 0.85), 3, 0.3, 2.6, m=gd)
    n = 17
    for i in range(n):
        a = 2.39996 * i; q = math.sqrt((i + 0.5) / n); base = Vector((cos(a) * q * 0.24, sin(a) * q * 0.16, 0.05))
        d = Vector((cos(a) * q * 0.75, sin(a) * q * 0.5, 1)).normalized(); L = rr.uniform(0.24, 0.33) * (1.12 - 0.35 * q)
        tube([tuple(base), tuple(base + d * L * 0.5)], 0.012, nurbs=False, m=st)
        for j in range(6):
            t = 0.32 + 0.68 * j / 5; p = base + d * L * t + Vector((rr.uniform(-1, 1), rr.uniform(-1, 1), 0)) * 0.006
            sph(0.04 * (1 - 0.55 * j / 5), tuple(p), m=pur[min(2, (j >= 2) + (j >= 4))] if rr.random() > 0.2 else pur[1], seg=10)
    fin('sp_heather')

def sp_reed():
    W.begin('small', SAMPLES); rr = random.Random(5)
    stm = M((0.22, 0.32, 0.09), 0.6); hd = nmat((0.11, 0.05, 0.025), (0.22, 0.11, 0.05), 45, 0.9, bump=0.4); tip = M((0.55, 0.46, 0.22), 0.6)
    lf = [M((0.12, 0.30, 0.07), 0.5), M((0.20, 0.38, 0.09), 0.5), M((0.07, 0.20, 0.05), 0.5)]
    specs = [(-0.1, 0.03, 0.86, (-0.08, 0.03)), (0.07, 0.07, 0.74, (0.07, 0.05)), (0.15, -0.05, 0.58, (0.12, -0.02)), (-0.03, -0.09, 0.47, (-0.1, -0.06))]
    for (x, y, h, (dx, dy)) in specs:
        T = Vector((x + dx, y + dy, h)); mid = Vector((x + dx * 0.25, y + dy * 0.25, h * 0.5)); d = (T - mid).normalized()
        tube([(x, y, 0), tuple(mid), tuple(T)], [0.024, 0.019, 0.015], m=stm)
        o = sph(1.0, tuple(T - d * 0.14), (0.058, 0.058, 0.125), hd, 16); aim(o, d)
        tube([tuple(T - d * 0.03), tuple(T + d * 0.07)], [0.011, 0.004], nurbs=False, m=tip)
    for i in range(8):
        a = rr.uniform(0, 2 * PI); q = rr.uniform(0.02, 0.1)
        blade((cos(a) * q, sin(a) * q * 0.6, 0), a + rr.uniform(-0.6, 0.6), rr.uniform(0.35, 0.68), rr.uniform(0.045, 0.06), rr.uniform(0.1, 0.35), rr.uniform(0.4, 1.0), lf[i % 3], 10, thick=0.012)
    fin('sp_reed')

def sp_shell():
    W.begin('small', SAMPLES)
    cream = nmat((0.56, 0.42, 0.29), (0.64, 0.55, 0.42), 12, 0.35, Coat_Weight=0.5, Coat_Roughness=0.15); band = M((0.46, 0.15, 0.09), 0.35, Coat_Weight=0.5); pink = M((0.62, 0.28, 0.24), 0.3)
    turns = 2.7; N = 110; pts = []; rad = []; p2 = []; r2 = []
    for i in range(N + 1):
        t = i / N; a = 2 * PI * turns * t; g = math.exp(2.3 * (t - 1)); R = 0.135 * g; r = 0.115 * g; p = Vector((R * cos(a), R * sin(a), 0.2 * (1 - g)))
        pts.append(tuple(p)); rad.append(r)
        e = Vector((cos(a) * 0.55, sin(a) * 0.55, 0.83)); p2.append(tuple(p + e * r * 0.74)); r2.append(r * 0.36)
    a = tube(pts, rad, 4, nurbs=False, caps=True, m=cream); b = tube(p2, r2, 3, nurbs=False, caps=False, m=band)
    ae = 2 * PI * turns; tg = Vector((-sin(ae), cos(ae), 0)); pe = Vector(pts[-1])
    lip = B.torus(0.115, 0.022, tuple(pe)); lip.rotation_euler = tg.to_track_quat('Z', 'Y').to_euler(); lip.data.materials.append(cream)
    mouth = sph(0.105, tuple(pe + tg * 0.004), (1, 1, 0.25), pink, 20); mouth.rotation_euler = tg.to_track_quat('Z', 'Y').to_euler()
    apex = sph(0.016, pts[0], m=band, seg=10)
    g = group([a, b, lip, mouth, apex]); aim(g, (0.25, -0.5, 0.8)); ground(g, 0.004)
    fin('sp_shell')

def sp_star():
    W.begin('small', SAMPLES); rr = random.Random(7)
    body = nmat((0.72, 0.22, 0.08), (0.85, 0.36, 0.13), 10, 0.55, bump=0.2); dot = M((0.78, 0.52, 0.32), 0.5)
    parts = []; dots = []; sz = 0.6
    def R(t): return 0.088 - 0.062 * min(1.0, t) ** 0.8
    for k in range(5):
        a = 2 * PI * k / 5 + 0.35; cu = rr.uniform(-0.3, 0.3); pts = []; rads = []
        for i in range(8):
            t = i / 6; ang = a + cu * t * t; q = 0.28 * t; r = R(t) if i < 7 else 0.008
            pts.append((cos(ang) * q, sin(ang) * q, R(min(t, 1.0)))); rads.append(r)
            if 1 <= i <= 5: dots.append((cos(ang) * q, sin(ang) * q, sz * 2 * R(t), 0.02 - 0.0022 * i))
        parts.append(tube(pts, rads, 4, caps=False))
    parts.append(sph(0.1, (0, 0, 0.1), seg=24))
    g = group(parts); setm(g, body, True); g.scale = (1, 1, sz)
    for (x, y, z, r) in dots: sph(r, (x, y, z - r * 0.3), m=dot, seg=10)
    for i in range(5): a = 2 * PI * (i + 0.5) / 5 + 0.35; sph(0.016, (cos(a) * 0.05, sin(a) * 0.05, sz * 0.19), m=dot, seg=10)
    fin('sp_star')

def sp_drift():
    W.begin('small', SAMPLES)
    wood = nmat((0.34, 0.28, 0.22), (0.62, 0.55, 0.45), 26, 0.8, bump=0.6, stretch=(0.18, 1, 1), lo=0.3, hi=0.7); cut = M((0.70, 0.62, 0.50), 0.8)
    tube([(-0.36, 0.04, 0.062), (-0.2, -0.03, 0.07), (-0.02, 0.02, 0.078), (0.14, -0.03, 0.068), (0.3, 0.03, 0.055), (0.38, 0.1, 0.07)], [0.066, 0.076, 0.072, 0.064, 0.052, 0.036], 4, m=wood)
    tube([(-0.02, 0.02, 0.08), (0.06, 0.12, 0.15), (0.08, 0.22, 0.25), (0.15, 0.27, 0.33)], [0.045, 0.036, 0.026, 0.014], 4, m=wood)
    tube([(0.08, 0.2, 0.23), (0.0, 0.26, 0.3)], [0.02, 0.01], nurbs=False, m=wood)
    tube([(-0.17, -0.02, 0.08), (-0.2, -0.11, 0.13)], [0.034, 0.024], nurbs=False, m=wood)
    tube([(0.2, 0.0, 0.07), (0.25, -0.08, 0.1)], [0.026, 0.018], nurbs=False, m=wood)
    tube([(0.3, 0.03, 0.055), (0.36, -0.04, 0.05), (0.4, -0.07, 0.07)], [0.04, 0.028, 0.012], 3, m=wood)
    dk = M((0.10, 0.075, 0.055), 0.9)
    sph(0.022, (-0.2, -0.115, 0.132), (1, 1, 0.5), cut, 12); sph(0.034, (0.05, -0.045, 0.1), (1, 0.6, 1), wood, 12); sph(0.016, (0.05, -0.066, 0.1), (1, 0.4, 1), dk, 10)
    sph(0.045, (-0.368, 0.043, 0.062), (0.3, 1, 1), cut, 14, rot=(0, 0, -0.45)); sph(0.022, (-0.375, 0.046, 0.062), (0.3, 1, 1), dk, 12, rot=(0, 0, -0.45))
    for (x, y, z, a) in ((-0.1, -0.055, 0.1, 0.2), (0.16, -0.08, 0.085, -0.3), (-0.26, -0.04, 0.1, -0.5)): sph(0.045, (x, y, z), (1, 0.12, 0.1), dk, 10, rot=(0, 0, a))
    fin('sp_drift', 0.85)

def ribbed(r, ribs=10, depth=0.13, zs=0.95, steps=80, nj=22):
    def fn(j, th):
        ph = PI * (1 - (j + 0.5) / nj) if j < nj - 1 else 0.03
        k = 1 - depth * (1 - abs(cos(ribs * th / 2)))
        return (r * sin(ph) * k, r * zs * cos(ph))
    return revolve(fn, nj, steps)

def sp_cactus():
    W.begin('small', SAMPLES)
    gm = nmat((0.07, 0.24, 0.08), (0.16, 0.38, 0.11), 6, 0.55); sp = M((0.68, 0.64, 0.5), 0.5); pk = [M((0.85, 0.20, 0.36), 0.45), M((0.92, 0.42, 0.52), 0.45)]; yel = M((0.9, 0.62, 0.08), 0.5)
    def body(r, loc, ribs, zs=0.95):
        o = ribbed(r, ribs, 0.13, zs); o.location = loc; o.data.materials.append(gm); parts = []
        for k in range(ribs):
            th = 2 * PI * k / ribs
            for ph in (0.35, 0.68, 1.02, 1.36, 1.7):
                n = Vector((sin(ph) * cos(th), sin(ph) * sin(th), cos(ph) * zs)); p = Vector(loc) + n * r
                parts.append(sph(r * 0.075, tuple(p), seg=8))
                for s in (-1, 0, 1):
                    d = (n + Vector((-sin(th), cos(th), 0)) * 0.7 * s + Vector((0, 0, 0.25))).normalized()
                    parts.append(tube([tuple(p), tuple(p + d * r * 0.3)], [r * 0.035, r * 0.008], 1, nurbs=False, caps=False))
        g = group(parts, 'spines'); setm(g, sp, True)
    body(0.2, (0, 0, 0.175), 10); body(0.1, (0.21, -0.1, 0.08), 8)
    flowerhead(Vector((0.0, -0.01, 0.37)), Vector((0, -0.3, 1)), 0.1, pk, yel, 7, 0.6, 0.55, 0.22, 0.45, 0.48, 0.3, 2)
    flowerhead(Vector((0.21, -0.11, 0.175)), Vector((0.1, -0.3, 1)), 0.05, pk, yel, 6, 0.6, 0.55, 0.22, 0.45, 0.48, 0.3, 1)
    fin('sp_cactus')

def sp_skull():
    W.begin('small', SAMPLES)
    bm_ = bonemat(); dark = M((0.035, 0.025, 0.02), 0.9); horn = nmat((0.25, 0.20, 0.15), (0.62, 0.56, 0.44), 5, 0.45, lo=0.4, hi=0.6)
    parts = [sph(1.0, (0, 0.06, 0.035), (0.13, 0.115, 0.09), bm_, 24)]
    sn = tube([(0, 0.03, 0.02), (0, -0.09, 0.02), (0, -0.2, 0.005), (0, -0.275, 0.0), (0, -0.3, 0.0)], [0.105, 0.088, 0.066, 0.056, 0.03], 4, caps=False, m=bm_); sn.scale = (1, 1, 0.78); parts.append(sn)
    for s in (-1, 1):
        parts.append(sph(0.052, (s * 0.092, 0.0, 0.062), (1.25, 1, 0.75), bm_, 14))
        parts.append(sph(0.045, (s * 0.1, -0.045, 0.045), (0.95, 1.25, 0.9), dark, 14))
        parts.append(sph(1.0, (s * 0.024, -0.245, 0.03), (0.017, 0.05, 0.025), dark, 12))
        parts.append(sph(0.03, (s * 0.06, -0.14, 0.045), (1, 1.6, 0.7), bm_, 12))
        parts.append(tube([(s * 0.08, 0.08, 0.03), (s * 0.2, 0.11, 0.045), (s * 0.31, 0.09, 0.1), (s * 0.37, 0.01, 0.19), (s * 0.36, -0.04, 0.27)], [0.05, 0.045, 0.034, 0.02, 0.006], 4, caps=False, m=horn))
        parts.append(B.put(B.torus(0.048, 0.012, (s * 0.125, 0.092, 0.035), (0, PI / 2 - 0.25 * s, 0.25 * s)), bm_))
    g = group(parts); g.scale = (0.92, 0.92, 0.92); g.rotation_euler = (0.38, 0, 0.22); ground(g, 0.006)
    fin('sp_skull')

def sp_bone():
    W.begin('small', SAMPLES); m = bonemat()
    bone((-0.22, -0.13, 0.046), (0.22, 0.13, 0.046), 0.027, m); bone((-0.21, 0.15, 0.05), (0.21, -0.12, 0.155), 0.025, m)
    fin('sp_bone')

def sp_drybush():
    W.begin('small', SAMPLES); rr = random.Random(12)
    ms = [M((0.46, 0.33, 0.18), 0.8), M((0.33, 0.22, 0.12), 0.8), M((0.60, 0.46, 0.27), 0.8)]
    C = Vector((0, 0, 0.26)); R = 0.26
    def fix(p): return (p.x, p.y * 0.92, max(0.012, p.z * 0.9))
    for i in range(46):
        ax = Vector((rr.gauss(0, 1), rr.gauss(0, 1), rr.gauss(0, 1))).normalized(); u = ax.orthogonal().normalized(); v = ax.cross(u)
        rad = R * rr.uniform(0.6, 1.0); a0 = rr.uniform(0, 2 * PI); span = rr.uniform(1.6, 4.4); n = 9; pts = []
        for k in range(n):
            a = a0 + span * k / (n - 1); pts.append(fix(C + (u * cos(a) + v * sin(a)) * rad * (1 + rr.uniform(-0.1, 0.1)) + ax * rr.uniform(-0.03, 0.03)))
        w = rr.uniform(0.011, 0.017); tube(pts, [w, w, w, w, w * 0.9, w * 0.8, w * 0.7, w * 0.55, w * 0.35], 2, m=ms[i % 3])
    for i in range(12):
        d = Vector((rr.gauss(0, 1), rr.gauss(0, 1), rr.gauss(0, 1))).normalized(); q = d.orthogonal().normalized() * 0.07
        tube([fix(C + d * 0.03), fix(C + d * R * 0.55 + q), fix(C + d * R * 1.02)], [0.018, 0.014, 0.007], 2, m=ms[1])
    tube([(0.0, 0.0, 0.0), (0.01, 0.0, 0.12)], [0.022, 0.018], nurbs=False, m=ms[1])
    fin('sp_drybush')

def arch(w, h, y0=0.0, n=14):
    pts = [(-w / 2, y0), (w / 2, y0)]
    for i in range(n + 1):
        a = PI * i / n; pts.append((cos(a) * w / 2, y0 + h - w / 2 + sin(a) * w / 2))
    return pts

def sp_grave():
    W.begin('small', SAMPLES); rr = random.Random(13)
    st = stonemat(); st2 = stonemat((0.24, 0.25, 0.27), (0.42, 0.42, 0.41)); moss = nmat((0.07, 0.18, 0.05), (0.16, 0.30, 0.08), 20, 0.9, bump=0.5); dirt = nmat((0.14, 0.09, 0.05), (0.24, 0.16, 0.09), 14, 0.9, bump=0.5)
    slab = B.extrude(arch(0.38, 0.54), 0.11, 0.025, 3, rot=(PI / 2, 0, 0)); slab.data.materials.append(st)
    fr = B.extrude(arch(0.31, 0.46, 0.04), 0.135, 0.008, 2, rot=(PI / 2, 0, 0), holes=[arch(0.235, 0.385, 0.078)]); fr.data.materials.append(st2)
    em = B.extrude([(0, 0.075), (0.055, 0), (0, -0.075), (-0.055, 0)], 0.135, 0.008, 2, loc=(0, 0, 0.28), rot=(PI / 2, 0, 0), holes=[[(0, 0.035), (0.026, 0), (0, -0.035), (-0.026, 0)]]); em.data.materials.append(st2)
    em2 = em
    m1 = blob(0.085, (-0.12, -0.01, 0.47), (1.1, 0.75, 0.6), 4, 0.25, 2.5, m=moss); m2 = blob(0.06, (0.15, -0.03, 0.14), (0.7, 0.8, 1.2), 5, 0.25, 2.5, m=moss)
    g = group([slab, fr, em, m1, m2]); g.rotation_euler = (-0.13, 0.07, 0.1); g.location = (0.0, 0.14, -0.03)
    blob(0.2, (0.0, -0.1, 0), (0.95, 1.0, 0.5), 6, 0.3, 2.4, m=dirt); blob(0.09, (0.1, -0.24, 0), (1.1, 0.9, 0.5), 8, 0.3, 2.4, m=dirt); rock(0.04, (-0.1, -0.27, 0.01), (1, 1, 0.7), 4, m=st)
    rock(0.09, (-0.21, 0.1, 0.02), (1.1, 0.9, 0.7), 1, m=st2, rot=(0, 0, 0.4)); rock(0.07, (0.22, 0.08, 0.015), (1, 0.9, 0.7), 2, m=st, rot=(0, 0, 1.0)); rock(0.045, (0.26, -0.06, 0.01), (1, 1, 0.7), 3, m=st2)
    blob(0.07, (-0.14, 0.0, 0.03), (1.2, 0.9, 0.6), 7, 0.25, 2.5, m=moss)
    fin('sp_grave')

def sp_twig():
    W.begin('small', SAMPLES)
    bk = nmat((0.15, 0.09, 0.05), (0.32, 0.21, 0.12), 30, 0.85, bump=0.5, stretch=(0.3, 1, 1)); bk2 = nmat((0.20, 0.13, 0.08), (0.40, 0.28, 0.17), 30, 0.85, bump=0.5); cut = M((0.72, 0.56, 0.34), 0.8)
    lfs = [M((0.55, 0.28, 0.07), 0.6), M((0.42, 0.17, 0.05), 0.6), M((0.62, 0.42, 0.10), 0.6)]
    tube([(-0.32, -0.05, 0.03), (-0.12, 0.0, 0.035), (0.08, 0.06, 0.03), (0.3, 0.03, 0.05), (0.36, 0.05, 0.07)], [0.032, 0.03, 0.026, 0.02, 0.012], 3, m=bk)
    tube([(0.0, 0.035, 0.035), (0.08, 0.14, 0.05), (0.13, 0.25, 0.09)], [0.022, 0.018, 0.009], 3, m=bk)
    tube([(0.14, 0.05, 0.035), (0.2, -0.04, 0.05), (0.27, -0.09, 0.075)], [0.018, 0.014, 0.007], 3, m=bk)
    tube([(-0.2, 0.2, 0.025), (-0.06, 0.07, 0.075), (0.06, -0.1, 0.04), (0.16, -0.24, 0.02)], [0.026, 0.024, 0.02, 0.012], 3, m=bk2)
    tube([(-0.02, 0.02, 0.07), (-0.12, -0.06, 0.09), (-0.16, -0.14, 0.12)], [0.016, 0.013, 0.006], 3, m=bk2)
    tube([(-0.3, -0.22, 0.022), (-0.1, -0.2, 0.024)], [0.022, 0.018], nurbs=False, m=bk)
    sph(0.03, (-0.322, -0.051, 0.03), (0.3, 1, 1), cut, 12, rot=(0, 0, 0.25)); sph(0.02, (-0.302, -0.22, 0.022), (0.3, 1, 1), cut, 12)
    blade((0.22, 0.2, 0.012), 0.5, 0.16, 0.1, 1.35, 0.5, lfs[0], pf=leafpf); blade((-0.25, 0.02, 0.012), 2.6, 0.15, 0.09, 1.3, 0.6, lfs[1], pf=leafpf); blade((0.0, -0.3, 0.012), -0.3, 0.14, 0.085, 1.4, 0.3, lfs[2], pf=leafpf)
    fin('sp_twig')

def sp_mush():
    W.begin('small', SAMPLES); rr = random.Random(15)
    red = M((0.58, 0.035, 0.028), 0.35, Coat_Weight=0.4, Coat_Roughness=0.2); iv = M((0.66, 0.62, 0.52), 0.6); gill = M((0.55, 0.48, 0.36), 0.7); wh = M((0.72, 0.70, 0.65), 0.5)
    def mush(loc, h, R, ch, d, seed):
        r_ = random.Random(seed)
        stem = B.lathe(prof([(0, 0), (R * 0.36, 0), (R * 0.4, h * 0.14), (R * 0.27, h * 0.5), (R * 0.23, h)], 4), 24); stem.data.materials.append(iv)
        cp = [(R * 0.2, h - 0.004), (R * 0.9, h - 0.012), (R * 1.0, h + ch * 0.1)] + [(R * sin(a), h + ch * 0.1 + ch * 0.9 * cos(a)) for a in [PI / 2 * (1 - i / 9) for i in range(1, 10)]]
        cap = B.lathe(cp, 40); cap.data.materials.append(red)
        und = B.lathe([(R * 0.2, h - 0.006), (R * 0.93, h - 0.014)], 40); und.data.materials.append(gill)
        sk = B.torus(R * 0.3, R * 0.07, (0, 0, h * 0.68)); sk.scale = (1, 1, 0.6); sk.data.materials.append(iv)
        parts = [stem, cap, und, sk]
        for k in range(9):
            ph = r_.uniform(0.2, 1.25); th = 2.4 * k + r_.uniform(-0.3, 0.3); q = R * r_.uniform(0.12, 0.2)
            n = Vector((sin(ph) * cos(th), sin(ph) * sin(th), cos(ph)))
            s = sph(q, (R * n.x * 0.97, R * n.y * 0.97, h + ch * 0.1 + ch * 0.9 * n.z * 0.97), (1, 1, 0.45), wh, 10); aim(s, Vector((n.x / R, n.y / R, n.z / (ch * 0.9)))); parts.append(s)
        g = group(parts); aim(g, d); g.location = loc; return g
    mush((-0.06, 0.04, -0.01), 0.3, 0.2, 0.15, (-0.12, -0.1, 1), 1); mush((0.19, -0.04, -0.01), 0.19, 0.13, 0.11, (0.3, -0.15, 1), 2); mush((-0.2, -0.13, -0.005), 0.11, 0.085, 0.08, (-0.3, -0.25, 1), 3); mush((0.04, -0.2, -0.005), 0.075, 0.06, 0.06, (0.1, -0.3, 1), 4)
    fin('sp_mush')

def sp_crystal():
    W.begin('small', SAMPLES)
    rk = stonemat((0.16, 0.16, 0.18), (0.30, 0.30, 0.32))
    specs = [((0.0, 0.03), (0.05, 0.1, 1), 0.56, 0.105, 0.88), ((-0.14, 0.0), (-0.45, 0.05, 1), 0.38, 0.078, 0.74), ((0.14, 0.03), (0.5, 0.15, 1), 0.43, 0.082, 0.80),
             ((0.04, -0.11), (0.15, -0.55, 1), 0.27, 0.066, 0.92), ((-0.09, -0.1), (-0.4, -0.5, 1), 0.22, 0.055, 0.66), ((0.19, -0.08), (0.85, -0.3, 1), 0.21, 0.05, 0.70), ((-0.04, 0.14), (-0.25, 0.55, 1), 0.32, 0.066, 0.62)]
    for i, ((x, y), d, L, r, v) in enumerate(specs):
        d = Vector(d).normalized(); o = spike(6, r, L + 0.04, i, 0.74, 1.0, 0.88, 0.0, bev=0.006, m=W.grey(v, 0.22)); aim(o, d); o.location = Vector((x, y, 0)) - d * 0.04; W.tint(o)
    rock(0.085, (-0.24, -0.07, 0.01), (1.1, 0.9, 0.6), 1, m=rk); rock(0.07, (0.26, 0.05, 0.01), (1, 0.9, 0.6), 2, m=rk); rock(0.06, (0.12, -0.2, 0.008), (1.1, 0.9, 0.55), 3, m=rk); rock(0.05, (-0.17, 0.15, 0.008), (1, 1, 0.6), 4, m=rk)
    fin('sp_crystal')

def sp_rune():
    W.begin('small', SAMPLES); rr = random.Random(17)
    st = stonemat((0.27, 0.28, 0.31), (0.47, 0.47, 0.46)); glow = B.emit((0.08, 0.62, 0.58, 1), 1.5); moss = nmat((0.07, 0.18, 0.05), (0.16, 0.30, 0.08), 20, 0.9, bump=0.5)
    xs = [(-0.13, -0.08), (0.13, -0.08), (0.18, -0.03), (0.175, 0.05), (0.09, 0.095), (-0.09, 0.095), (-0.175, 0.05), (-0.18, -0.03)]
    lv = [(0.0, 1.03), (0.22, 1.0), (0.44, 0.9), (0.6, 0.7), (0.68, 0.4)]; bm = bmesh.new(); rings = []
    for (z, s) in lv:
        ring = []
        for i, (x, y) in enumerate(xs):
            fy = y * (0.55 + 0.45 * s) if i < 2 else y * s + rr.uniform(-0.012, 0.012)
            ring.append(bm.verts.new((x * s + 0.03 * z + (0 if i < 2 else rr.uniform(-0.012, 0.012)), fy, z + (rr.uniform(-0.02, 0.02) if 0 < z else 0))))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for i in range(8): k = (i + 1) % 8; bm.faces.new((a[i], a[k], b[k], b[i]))
    bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('stone'); bm.to_mesh(me); bm.free(); o = B.obj('stone', me); o.data.materials.append(st); B.bevel(o, 0.02, 2, 0.25)
    yf = -0.074; pts = []
    for i in range(40):
        t = i / 39; a = 2 * PI * 1.6 * t + 1.2; q = 0.012 + 0.075 * t; pts.append((0.012 + q * cos(a), yf - 0.004 * t, 0.37 + q * sin(a)))
    tube(pts, 0.014, 3, nurbs=False, m=glow)
    for x in (-0.06, 0.012, 0.085): sph(0.017, (x + 0.005, yf - 0.003, 0.2), m=glow, seg=12)
    blob(0.09, (-0.17, -0.06, 0.01), (1.2, 0.9, 0.6), 2, 0.25, 2.5, m=moss); blob(0.06, (0.2, 0.06, 0.01), (1.2, 0.9, 0.7), 3, 0.25, 2.5, m=moss)
    rock(0.07, (0.21, -0.09, 0.01), (1.1, 0.9, 0.65), 5, m=st); rock(0.045, (-0.25, 0.08, 0.008), (1, 1, 0.7), 6, m=st)
    fin('sp_rune')

def sp_stump():
    W.begin('small', SAMPLES)
    bark = nmat((0.09, 0.055, 0.03), (0.24, 0.15, 0.08), 16, 0.9, bump=0.7, stretch=(1, 1, 0.25)); wood = M((0.74, 0.56, 0.32), 0.7); ring = M((0.47, 0.30, 0.14), 0.7); gl = M(GREEN_L, 0.5); moss = nmat((0.07, 0.18, 0.05), (0.16, 0.30, 0.08), 20, 0.9, bump=0.5)
    H = 0.27; rt = 0.165; zs = [0, 0.02, 0.05, 0.09, 0.14, 0.19, 0.24, 0.262, H]
    def fn(j, th):
        z = zs[j]; r0 = rt * (1 + 0.42 * (1 - z / H) ** 2.4); k = 1 + 0.04 * cos(17 * th + 4 * sin(z * 22)) + 0.025 * cos(6 * th + 1)
        if j == len(zs) - 1: r0 *= 0.97
        return (r0 * k, z)
    t = revolve(fn, len(zs), 96); t.data.materials.append(bark)
    for k in range(5):
        a = 2 * PI * k / 5 + 0.5 + 0.2 * sin(k * 3.1); c, s = cos(a), sin(a)
        tube([(c * 0.1, s * 0.1, 0.13), (c * 0.24, s * 0.24, 0.065), (c * 0.33, s * 0.33, 0.02), (c * 0.4, s * 0.4, -0.03)], [0.062, 0.052, 0.036, 0.02], 4, caps=False, m=bark)
    B.put(B.cyl(rt * 0.9, 0.02, (0, 0, H - 0.004), verts=48, bev=0.006, seg=2), wood, False)
    for R in (0.042, 0.085, 0.122):
        o = B.torus(R, 0.0065, (0.008, 0.004, H + 0.006)); o.scale = (1, 0.96, 0.4); o.data.materials.append(ring)
    sph(0.012, (0.008, 0.004, H + 0.006), (1, 1, 0.4), ring, 10)
    B.put(B.box((0.1, 0.01, 0.006), (0.085, -0.03, H + 0.006), (0, 0, -0.35)), ring, False)
    tube([(-0.07, 0.07, H), (-0.075, 0.075, H + 0.06), (-0.07, 0.08, H + 0.1)], [0.01, 0.008, 0.006], 2, m=gl)
    blade((-0.07, 0.08, H + 0.09), 0.3, 0.09, 0.06, 0.9, 0.6, gl, pf=leafpf); blade((-0.07, 0.08, H + 0.09), 3.3, 0.08, 0.055, 0.9, 0.6, M(GREEN, 0.5), pf=leafpf)
    blob(0.075, (-0.2, -0.14, 0.02), (1.2, 0.9, 0.7), 2, 0.25, 2.5, m=moss); blob(0.05, (0.12, -0.2, 0.06), (1, 0.7, 0.9), 3, 0.25, 2.5, m=moss)
    fin('sp_stump')

def sp_ashpile():
    W.begin('small', SAMPLES); rr = random.Random(19)
    ash = nmat((0.17, 0.17, 0.18), (0.50, 0.49, 0.47), 13, 0.95, bump=0.7, lo=0.3, hi=0.7); char = nmat((0.018, 0.018, 0.018), (0.10, 0.095, 0.09), 34, 0.9, bump=0.7, stretch=(0.3, 1, 1)); wa = M((0.52, 0.52, 0.5), 0.95); em = B.emit((1.0, 0.22, 0.03, 1), 1.6)
    blob(0.25, (0, 0.02, 0), (1.1, 0.9, 0.68), 2, 0.25, 2.6, m=ash); blob(0.15, (0.2, -0.09, 0), (1.1, 0.9, 0.55), 3, 0.25, 2.6, m=ash); blob(0.13, (-0.22, -0.04, 0), (1.1, 0.9, 0.55), 4, 0.25, 2.6, m=ash); blob(0.08, (-0.02, -0.2, 0), (1.2, 0.9, 0.5), 5, 0.25, 2.6, m=ash)
    tube([(-0.36, -0.14, 0.03), (-0.14, -0.04, 0.12), (0.1, 0.08, 0.24)], [0.034, 0.032, 0.026], 3, m=char)
    tube([(0.34, 0.1, 0.03), (0.14, 0.0, 0.14), (-0.04, -0.07, 0.21)], [0.03, 0.028, 0.022], 3, m=char)
    tube([(-0.05, -0.27, 0.03), (0.22, -0.24, 0.035)], [0.028, 0.024], nurbs=False, m=char)
    tube([(0.02, 0.2, 0.05), (0.14, 0.26, 0.12)], [0.024, 0.02], nurbs=False, m=char)
    sph(0.026, (0.1, 0.08, 0.24), (1, 1, 1), em, 10); sph(0.022, (-0.04, -0.07, 0.21), (1, 1, 1), em, 10); sph(0.024, (0.222, -0.24, 0.035), (0.4, 1, 1), wa, 10)
    for (x, y, z) in ((-0.2, -0.075, 0.095), (0.0, 0.025, 0.185), (0.24, 0.05, 0.085)): sph(0.036, (x, y, z), (0.5, 1, 1), wa, 10, rot=(0, -0.4, 0.4))
    for i in range(8):
        a = rr.uniform(0, 2 * PI); q = rr.uniform(0.3, 0.4); rock(rr.uniform(0.014, 0.024), (cos(a) * q, sin(a) * q * 0.75, 0.006), (1, 1, 0.6), i, bev=0.0, m=char)
    fin('sp_ashpile')

def sp_embers():
    W.begin('small', SAMPLES); rr = random.Random(20)
    rk = nmat((0.03, 0.03, 0.035), (0.10, 0.095, 0.10), 10, 0.8, bump=0.5); lava = lavamat(15, 1.7, w=0.2, hot=(1.0, 0.4, 0.06)); bed = lavamat(9, 1.5, crust=(0.12, 0.03, 0.01), w=0.4, hot=(1.0, 0.3, 0.04)); hot = B.emit((1.0, 0.28, 0.04, 1), 1.8)
    rock(0.21, (-0.14, 0.06, 0), (1.2, 1, 0.36), 1, m=rk, rot=(0, 0, 0.3)); rock(0.19, (0.18, 0.02, 0), (1.1, 1, 0.42), 2, m=rk, rot=(0, 0, 1.1)); rock(0.15, (0.0, -0.17, 0), (1.25, 0.9, 0.36), 3, m=rk, rot=(0, 0, 0.7)); rock(0.11, (0.06, 0.2, 0), (1.1, 0.9, 0.4), 4, m=rk)
    blob(0.17, (0.01, -0.01, 0), (1.1, 0.85, 0.5), 5, 0.1, m=bed)
    for i in range(10):
        a = 2.4 * i; q = 0.03 + 0.021 * i; r = rr.uniform(0.05, 0.075)
        blob(r, (cos(a) * q * 1.1, sin(a) * q * 0.8, 0.085 + r * 0.3 - q * 0.15), (1.1, 1, 0.8), i, 0.3, 2.5, 2, 1, lava if i % 4 else rk)
    for i in range(7):
        a = 2.4 * i + 1.1; q = 0.05 + 0.028 * i; sph(rr.uniform(0.014, 0.022), (cos(a) * q, sin(a) * q * 0.8, 0.11 + rr.uniform(0, 0.03)), m=hot, seg=8)
    fin('sp_embers')

def sp_shard():
    W.begin('small', SAMPLES)
    obs = M((0.035, 0.03, 0.055), 0.1, Coat_Weight=1.0, Coat_Roughness=0.04); obs2 = M((0.06, 0.05, 0.09), 0.16, Coat_Weight=1.0, Coat_Roughness=0.05)
    specs = [((0.0, 0.04), (0.12, 0.1, 1), 0.56, 0.11, 5, (0.03, 0.0)), ((-0.15, -0.01), (-0.55, -0.1, 1), 0.38, 0.09, 4, (-0.02, 0.01)), ((0.15, 0.0), (0.65, 0.0, 1), 0.34, 0.08, 4, (0.01, 0.02)),
             ((0.03, -0.13), (0.2, -0.7, 1), 0.23, 0.07, 5, (0.0, 0.0)), ((-0.06, 0.15), (-0.3, 0.6, 1), 0.3, 0.07, 4, (0.0, 0.0))]
    for i, ((x, y), d, L, r, n, tp) in enumerate(specs):
        d = Vector(d).normalized(); o = spike(n, r, L + 0.05, 30 + i, 0.42, 0.82, 1.0, 0.22, tp, 0.007, obs if i % 2 == 0 else obs2); aim(o, d); o.location = Vector((x, y, 0)) - d * 0.05
    for i, (x, y, a) in enumerate(((-0.28, -0.14, 0.5), (0.27, -0.13, 2.2), (0.22, 0.16, 4.0))):
        o = spike(4, 0.04, 0.16, 40 + i, 0.4, 0.9, 0.8, 0.25, bev=0.005, m=obs2); o.rotation_euler = (PI / 2 - 0.15, 0, a); o.location = (x, y, 0.025)
    fin('sp_shard')

def sp_vent():
    W.begin('small', SAMPLES); rr = random.Random(22)
    rk = nmat((0.09, 0.08, 0.075), (0.25, 0.22, 0.20), 9, 0.9, bump=0.5); apron = lavamat(6.0, 1.5, crust=(0.10, 0.09, 0.085), w=0.045, hot=(1.0, 0.3, 0.04)); hot = B.emit((1.0, 0.3, 0.04, 1), 1.9); inner = lavamat(16, 1.8, crust=(0.2, 0.04, 0.01), w=0.3, hot=(1.0, 0.36, 0.05)); steam = steammat(0.62)
    blob(0.34, (0, 0, 0), (1.05, 0.8, 0.15), 3, 0.3, 2.2, m=apron)
    for k in range(8):
        a = 2 * PI * k / 8 + rr.uniform(-0.15, 0.15); R = 0.2
        rock(rr.uniform(0.095, 0.125), (cos(a) * R, sin(a) * R * 0.85, 0.035), (1, 1, rr.uniform(0.85, 1.15)), 50 + k, m=rk, rot=(rr.uniform(-0.3, 0.3), rr.uniform(-0.3, 0.3), rr.uniform(0, 3)))
    o = B.lathe([(0.03, 0.03), (0.2, 0.13)], 32); o.scale = (1, 0.85, 1); o.data.materials.append(inner)
    o = B.cyl(0.1, 0.02, (0, 0, 0.045), verts=24); o.scale = (1, 0.85, 1); o.data.materials.append(hot)
    for (x, y, z, r) in ((0.0, 0.0, 0.2, 0.085), (0.03, 0.01, 0.33, 0.105), (0.07, 0.02, 0.48, 0.09), (0.03, 0.0, 0.62, 0.07), (-0.05, 0.0, 0.4, 0.06), (0.1, 0.02, 0.6, 0.045)):
        blob(r, (x, y, z), (1, 1, 0.9), int(z * 100), 0.18, 2.0, 2, 1, steam)
    fin('sp_vent')

def sp_arrow():
    W.begin('small', SAMPLES)
    wood = M((0.50, 0.34, 0.17), 0.7); bind = M((0.16, 0.05, 0.03), 0.7); dirt = nmat((0.14, 0.09, 0.05), (0.24, 0.16, 0.09), 14, 0.9, bump=0.5)
    def arrow(base, d, L, fm, yaw):
        parts = [B.put(B.cyl(0.017, L, (0, 0, L / 2), verts=12), wood), B.put(B.cyl(0.022, 0.03, (0, 0, L - 0.275), verts=12), bind), B.put(B.cyl(0.022, 0.035, (0, 0, L - 0.012), verts=12), bind)]
        bm = bmesh.new()
        for k in range(3):
            a = 2 * PI * k / 3 + yaw; c, s = cos(a), sin(a)
            vs = [bm.verts.new((c * q, s * q, z)) for (q, z) in ((0.012, L - 0.27), (0.058, L - 0.2), (0.066, L - 0.075), (0.04, L - 0.04), (0.012, L - 0.05))]; bm.faces.new(vs)
        me = bpy.data.meshes.new('vane'); bm.to_mesh(me); bm.free(); v = B.obj('vane', me); md = v.modifiers.new('sol', 'SOLIDIFY'); md.thickness = 0.014; md.offset = 0; B.bevel(v, 0.004, 2); v.data.materials.append(fm); parts.append(v)
        g = group(parts); d = Vector(d).normalized(); aim(g, d); g.location = Vector((base[0], base[1], 0)) - d * 0.06
        blob(0.055, (base[0], base[1], 0), (1.2, 1, 0.5), int(L * 100), 0.25, 2.5, 2, m=dirt)
    arrow((-0.1, 0.02), (-0.42, 0.3, 1), 0.66, M((0.62, 0.05, 0.04), 0.6), 0.3); arrow((0.1, -0.08), (0.5, 0.12, 1), 0.58, M((0.64, 0.61, 0.52), 0.6), 1.2)
    fin('sp_arrow')

def sp_helm():
    W.begin('small', SAMPLES)
    rust = rustmat(); dark = M((0.03, 0.025, 0.022), 0.9); band = nmat((0.16, 0.10, 0.07), (0.30, 0.24, 0.20), 12, 0.6, metallic=0.6, bump=0.3)
    pf = prof([(0.212, 0.0), (0.214, 0.03), (0.208, 0.1), (0.185, 0.18), (0.14, 0.25), (0.07, 0.292), (0.0, 0.3)], 5)
    dome = B.lathe(pf, 48); dome.data.materials.append(rust); inn = B.lathe([(r * 0.95, z * 0.95) for r, z in pf], 48); inn.data.materials.append(dark)
    rim = B.torus(0.214, 0.021, (0, 0, 0.012)); rim.data.materials.append(band)
    parts = [dome, inn, rim]
    for k in range(10): a = 2 * PI * (k + 0.5) / 10; parts.append(sph(0.016, (cos(a) * 0.212, sin(a) * 0.212, 0.06), m=band, seg=10))
    cr_pts = [(0, -r - 0.004, z) for r, z in pf[::2]] + [(0, r + 0.004, z) for r, z in reversed(pf[::2])][1:]
    parts.append(tube(cr_pts[2:-2], 0.017, 3, m=band)); parts.append(B.put(B.cyl(0.03, 0.05, (0, 0, 0.31), verts=16, r2=0.008), band))
    parts.append(B.put(B.box((0.05, 0.018, 0.2), (0, -0.215, -0.045), bev=0.008, seg=2), band, False))
    g = group(parts); g.rotation_euler = (-0.7, 0.25, 0.45); ground(g, 0.035)
    fin('sp_helm')

def sp_snowmound():
    W.begin('small', SAMPLES)
    snow = M((0.54, 0.57, 0.63), 0.6); straw = [M((0.62, 0.50, 0.24), 0.7), M((0.48, 0.38, 0.18), 0.7)]
    blob(0.27, (-0.05, 0.03, 0), (1.2, 0.85, 0.72), 3, 0.16, 1.4, 3, 2, snow); blob(0.18, (0.19, -0.08, 0), (1.15, 0.9, 0.62), 4, 0.16, 1.5, 3, 2, snow); blob(0.13, (-0.28, -0.09, 0), (1.1, 0.9, 0.6), 5, 0.16, 1.5, 3, 2, snow)
    blob(0.07, (0.02, -0.24, 0), (1.2, 0.9, 0.6), 6, 0.14, 1.3, 2, 2, snow); blob(0.05, (0.34, 0.07, 0), (1.1, 0.9, 0.6), 7, 0.14, 1.3, 2, 2, snow)
    for i, (az, L, ln) in enumerate(((0.3, 0.26, 0.5), (1.2, 0.2, 0.3), (-0.4, 0.22, 0.7), (2.4, 0.16, 0.4))):
        blade((0.25 + 0.012 * i, 0.02, 0.03), az, L, 0.035, ln, 0.6, straw[i % 2], thick=0.012)
    fin('sp_snowmound', 0.8)

def sp_crater():
    W.begin('small', SAMPLES); rr = random.Random(26)
    pr = [(0.31, 0.0), (0.285, 0.035), (0.25, 0.09), (0.225, 0.14), (0.2, 0.155), (0.18, 0.13), (0.16, 0.06), (0.13, 0.026), (0.06, 0.02)]
    def fn(j, th):
        r, z = pr[j]; d = (cos(th), sin(th), 0.3)
        return (r * (1 + 0.07 * nz(d, 1.6, 3)), z * (1 + 0.35 * nz(d, 2.6, 5)))
    o = revolve(fn, len(pr), 64, True, lambda j: 0 if j < 4 else 1, 1); o.scale = (1, 0.8, 1)
    o.data.materials.append(gmat(0.62, 0.8, 16, 0.85, 0.4)); o.data.materials.append(gmat(0.6, 0.66, 16, 0.9, 0.4)); B.subsurf(o, 1); W.tint(o)
    for i in range(7):
        a = 2 * PI * i / 7 + rr.uniform(-0.3, 0.3); q = rr.uniform(0.35, 0.42)
        W.tint(rock(rr.uniform(0.025, 0.05), (cos(a) * q, sin(a) * q * 0.8, 0.01), (1.1, 1, 0.7), i, bev=0.006, m=W.grey(rr.uniform(0.62, 0.8), 0.8)))
    for i in range(4):
        a = 2 * PI * i / 4 + 0.6; W.tint(rock(0.025, (cos(a) * 0.07, sin(a) * 0.055, 0.025), (1, 1, 0.6), 20 + i, bev=0.005, m=W.grey(0.72, 0.8)))
    fin('sp_crater', 0.85)

def sp_pot():
    W.begin('small', SAMPLES)
    clay = nmat((0.50, 0.21, 0.10), (0.66, 0.32, 0.16), 9, 0.7, bump=0.12); dk = M((0.20, 0.07, 0.04), 0.7); iv = M((0.66, 0.60, 0.46), 0.7); ins = M((0.05, 0.025, 0.015), 0.9)
    base = [(0, 0), (0.105, 0), (0.118, 0.015), (0.2, 0.14), (0.225, 0.24), (0.185, 0.36), (0.108, 0.43), (0.1, 0.47), (0.135, 0.505), (0.142, 0.52), (0.115, 0.528), (0.095, 0.5)]
    pf = prof(base, 5); B.lathe(pf, 56).data.materials.append(clay)
    B.put(B.cyl(0.097, 0.01, (0, 0, 0.49), verts=32), ins)
    def R(z):
        body = pf[:pf.index(max(pf, key=lambda p: p[1])) + 1]
        for (r0, z0), (r1, z1) in zip(body, body[1:]):
            if z0 <= z <= z1 and z1 > z0: return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
        return 0.1
    for z0, z1, m in ((0.2, 0.225, dk), (0.225, 0.305, iv), (0.305, 0.33, dk), (0.44, 0.465, dk)):
        B.lathe([(R(z0 + (z1 - z0) * i / 5) + 0.004, z0 + (z1 - z0) * i / 5) for i in range(6)], 56).data.materials.append(m)
    for k in range(12):
        a = 2 * PI * k / 12; z = 0.265; q = R(z) + 0.004; o = sph(0.022, (cos(a) * q, sin(a) * q, z), (1, 1, 1.2), dk, 10)
    for s in (-1, 1):
        tube([(s * 0.17, 0, 0.37), (s * 0.25, 0, 0.4), (s * 0.24, 0, 0.47), (s * 0.13, 0, 0.475)], [0.026, 0.024, 0.022, 0.022], 3, m=clay)
    fin('sp_pot')

def sp_pebble():
    W.begin('small', SAMPLES)
    specs = [(-0.08, 0.04, 0.14, 0.72, 0.3), (0.13, 0.07, 0.105, 0.62, 1.2), (0.06, -0.11, 0.09, 0.80, 2.0), (-0.21, -0.09, 0.065, 0.60, 0.7), (0.24, -0.07, 0.055, 0.70, 2.6), (-0.03, 0.2, 0.06, 0.64, 1.6), (-0.07, -0.2, 0.04, 0.68, 0.2)]
    for i, (x, y, r, v, a) in enumerate(specs):
        W.tint(blob(r, (x, y, r * 0.45), (1.2, 0.95, 0.7), i + 1, 0.16, 1.3, 2, 2, gmat(v - 0.0 if v < 0.62 else v - 0.02, min(0.9, v + 0.1), 22, 0.6, 0.25), rot=(0, 0, a)))
    fin('sp_pebble')

def sp_puddle():
    W.begin('small', SAMPLES)
    mud = nmat((0.10, 0.065, 0.04), (0.17, 0.115, 0.07), 14, 0.28, bump=0.3, Coat_Weight=0.6, Coat_Roughness=0.1); water = M((0.07, 0.24, 0.36), 0.05, Coat_Weight=1.0, Coat_Roughness=0.03); hi = M((0.50, 0.72, 0.84), 0.2); lf = M((0.62, 0.36, 0.08), 0.6)
    def outline(R, shrink=0.0, n=56):
        pts = []
        for i in range(n):
            a = 2 * PI * i / n; q = R * (1 + 0.2 * nz((cos(a), sin(a), 0.4), 1.4, 2) + 0.07 * nz((cos(a), sin(a), 0.1), 3.5, 4)) - shrink; pts.append((q * cos(a), q * sin(a) * 0.68))
        return pts
    B.extrude(outline(0.33), 0.036, 0.017, 3, loc=(0, 0, 0.016)).data.materials.append(mud)
    B.extrude(outline(0.33, 0.05), 0.02, 0.005, 2, loc=(0, 0, 0.03)).data.materials.append(water)
    for (cx, cy, R, a0, a1) in ((-0.03, 0.0, 0.15, 2.0, 3.0), (-0.03, 0.0, 0.095, 2.2, 2.9), (0.05, -0.02, 0.13, 5.3, 6.0)):
        o = tube([(cx + R * cos(a0 + (a1 - a0) * i / 7), (cy + R * sin(a0 + (a1 - a0) * i / 7)) * 0.68, 0.04) for i in range(8)], [0.004, 0.012, 0.014, 0.014, 0.014, 0.014, 0.012, 0.004], 2, caps=False, m=hi); o.scale = (1, 1, 0.25); o.location.z = 0.031
    o = B.torus(0.05, 0.007, (0.12, 0.03, 0.04)); o.scale = (1, 0.68, 0.3); o.data.materials.append(hi)
    blade((-0.17, -0.06, 0.044), 0.5, 0.11, 0.07, 1.45, 0.25, lf, pf=leafpf, thick=0.008)
    for (x, y, r, s) in ((0.32, -0.18, 0.035, 1), (-0.36, 0.1, 0.03, 2), (0.26, 0.22, 0.025, 3)): blob(r, (x, y, r * 0.3), (1.2, 1, 0.6), s, 0.2, 1.5, 2, 1, mud)
    fin('sp_puddle', 0.88)

def sp_bonepile():
    W.begin('small', SAMPLES)
    m = bonemat(); dark = M((0.035, 0.025, 0.02), 0.9)
    bone((-0.3, -0.05, 0.042), (0.1, -0.2, 0.042), 0.024, m); bone((-0.2, 0.15, 0.042), (0.28, 0.0, 0.06), 0.024, m); bone((-0.04, -0.25, 0.04), (0.3, -0.14, 0.1), 0.022, m); bone((-0.28, 0.02, 0.09), (0.02, 0.2, 0.14), 0.022, m)
    for k in range(3):
        c = Vector((0.13 + 0.07 * k, 0.13 - 0.035 * k, 0)); u = Vector((-0.5, 0.86, 0)); nn = Vector((0.86, 0.5, 0)); Hh = 0.21 - 0.03 * k
        tube([tuple(c + u * cos(0.88 * PI * i / 8) * 0.11 + Z * (sin(0.88 * PI * i / 8) * Hh + 0.01) + nn * sin(0.88 * PI * i / 8) * 0.07) for i in range(9)], [0.022, 0.02, 0.019, 0.018, 0.017, 0.016, 0.015, 0.013, 0.008], 3, m=m)
    parts = [sph(0.112, (0, 0.025, 0.105), (1, 1.12, 0.95), m, 24), B.put(B.box((0.125, 0.08, 0.085), (0, -0.06, 0.035), bev=0.028, seg=3), m)]
    for s in (-1, 1):
        parts.append(sph(0.036, (s * 0.07, -0.058, 0.07), (1, 1, 0.9), m, 12)); parts.append(sph(0.038, (s * 0.046, -0.088, 0.1), (1, 0.6, 1.1), dark, 14))
    parts.append(sph(0.02, (0, -0.103, 0.058), (0.7, 0.5, 1.1), dark, 10)); parts.append(B.put(B.box((0.1, 0.01, 0.03), (0, -0.098, 0.008)), dark, False))
    for i in range(5): parts.append(B.put(B.box((0.017, 0.016, 0.032), (-0.04 + 0.02 * i, -0.103, 0.008), bev=0.004, seg=2), m, False))
    g = group(parts, 'skull'); g.rotation_euler = (-0.3, 0.08, 0.3); g.location = (-0.05, -0.04, 0.115)
    fin('sp_bonepile')

PIECES = [sp_flower0, sp_flower1, sp_tuft, sp_heather, sp_reed, sp_shell, sp_star, sp_drift, sp_cactus, sp_skull, sp_bone, sp_drybush, sp_grave, sp_twig, sp_mush,
          sp_crystal, sp_rune, sp_stump, sp_ashpile, sp_embers, sp_shard, sp_vent, sp_arrow, sp_helm, sp_snowmound, sp_crater, sp_pot, sp_pebble, sp_puddle, sp_bonepile]
if __name__ == '__main__':
    for fn in PIECES:
        if not ONLY or fn.__name__ in ONLY: fn()
