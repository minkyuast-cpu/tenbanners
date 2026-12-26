"""blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/blender/awaken_atlas.py
Build a turntable of original faceted ornaments. An orthographic software bake
keeps subpixel coverage and colours separate so the game can tint each pose.
"""
import bpy
import base64
import math
import struct
import zlib
from pathlib import Path
from math import cos, sin, tau
import numpy as np
from mathutils import Matrix

SIZE, STEPS, AA = 48, 16, 2
ROOT = Path(__file__).resolve().parents[2]
models = {}
bpy.ops.wm.read_factory_settings(use_empty=True)


def mesh(name, verts, faces, bevel=.028):
    m = bpy.data.meshes.new(name)
    m.from_pydata(verts, [], faces)
    m.update()
    ob = bpy.data.objects.new(name, m)
    bpy.context.scene.collection.objects.link(ob)
    if bevel:
        mod = ob.modifiers.new("Cut edges", 'BEVEL')
        mod.width, mod.segments = bevel, 2
    models.setdefault(name, []).append(ob)


def cut(name, pts, z=.26, inset=.70, center=(0, 0), lift=0):
    # Two bevel bands and a high central ridge. Tips are along +X.
    n = len(pts)
    x0, y0 = center
    verts, faces = [], []
    for r, h in [(.12,-1), (inset,-.78), (1,-.11), (1,.11), (inset,.78), (.12,1)]:
        verts.extend((x0+(x-x0)*r, y0+(y-y0)*r, h*z+lift) for x,y in pts)
    for j in range(5):
        for i in range(n):
            a, b = j*n+i, j*n+(i+1)%n
            faces.append((a,b,b+n,a+n))
    faces.extend([tuple(reversed(range(n))), tuple(range(5*n,6*n))])
    mesh(name, verts, faces, 0)


def rosette(name, n, lo, hi, z, cx=0, cy=0, lift=0, rot=0):
    pts = []
    for i in range(2*n):
        a, r = rot+tau*i/(2*n), lo if i%2 else hi
        pts.append((cx+r*cos(a),cy+r*sin(a)))
    cut(name, pts, z, .69, (cx,cy), lift)


def ring(name, r, w, n, z=0):
    verts, faces = [], []
    for i in range(n):
        a = tau*i/n
        for j in range(6):
            b = tau*j/6
            d = r+w*cos(b)
            verts.append((d*cos(a), d*sin(a), z+w*sin(b)))
            p, q = i*6+j, i*6+(j+1)%6
            faces.append((p, (p+6)%(6*n), (q+6)%(6*n), q))
    mesh(name, verts, faces, 0)


rosette('star',5,.423,.99,.37,rot=tau/20)
rosette('star',5,.142,.30,.145,lift=.32,rot=tau/20)
cut('blade',[(1,0),(.49,.21),(-.57,.18),(-.7,0),(-.57,-.18),(.49,-.21)],.16)
cut('blade',[(-.59,-.49),(-.47,0),(-.59,.49),(-.74,.21),(-.74,-.21)],.2,center=(-.61,0))
rosette('blade',4,.09,.14,.11,-.85)
cut('feather',[(.99,0),(.47,.24),(.24,.26),(.1,.14),(.13,.29),(-.34,.30),(-.6,.18),(-.57,.09),(-.79,0),(-.54,-.22),(-.16,-.32),(.02,-.13),(-.02,-.32),(.43,-.24)],.13,.64)
cut('feather',[(.82,0),(-.27,.05),(-.99,0),(-.27,-.05)],.075,lift=.11)
cut('flame',[(.55,-.06),(.87,.34),(.17,.28),(-.14,.58),(-.6,.45),(-.9,.08),(-.7,-.44),(-.1,-.66),(-.29,-.31),(.92,-.25)],.33,center=(-.28,0))
cut('flame',[(.45,.03),(-.29,.28),(-.69,.03),(-.37,-.17)],.14,lift=.29)
cut('tide',[(1,0),(.19,.31),(-.12,.55),(-.53,.52),(-.8,.32),(-.92,0),(-.8,-.32),(-.53,-.52),(-.12,-.55),(.19,-.31)],.51,center=(-.25,0))
ring('halo',.765,.113,24)
ring('halo',.535,.042,24)
for i in range(4):
    a = i*tau/4
    rosette('halo',4,.09,.23,.10,.72*cos(a),.72*sin(a),.02)
cut('chime',[(.68,-.65),(.69,.65),(.39,.43),(-.33,.39),(-.68,.17),(-.68,-.17),(-.33,-.39),(.39,-.43)],.38)
rosette('chime',6,.136,.16,.14,.78)
ring('chime',.12,.05,10)
for v in models['chime'][-1].data.vertices:
    v.co.x -= .78
cut('arrow',[(1,0),(.09,.46),(.22,.13),(-.78,.095),(-.98,0),(-.78,-.095),(.22,-.13),(.09,-.46)],.105,center=(.36,0))
for sign in [-1,1]:
    cut('arrow',[(-.36,0),(-.66,sign*.23),(-.96,sign*.25),(-.7,0)],.055,center=(-.68,sign*.11))
cut('scale',[(.97,0),(.16,.61),(-.46,.62),(-.73,.34),(-.73,-.34),(-.46,-.62),(.16,-.61)],.34,.83)
cut('scale',[(.78,0),(-.43,.28),(-.59,0),(-.43,-.28)],.17,lift=.26)
cut('prism',[(1,0),(.28,.49),(-.53,.4),(-.96,0),(-.53,-.4),(.28,-.49)],.48,.56)
cut('leaf',[(.98,.08),(.48,.36),(-.16,.47),(-.65,.22),(-.9,-.24),(-.35,-.42),(.3,-.32)],.20)
cut('leaf',[(.88,.08),(-.15,.04),(-.96,-.27),(-.17,-.055)],.05,lift=.19)
cut('spike',[(1,0),(-.41,.28),(-.8,0),(-.41,-.28)],.25,center=(-.25,0))
for sign in [-1,1]:
    cut('spike',[(.2,sign*.47),(-.42,sign*.42),(-.82,0),(-.45,0)],.16,center=(-.39,sign*.22))
cut('ward',[(.97,0),(.56,.53),(-.27,.72),(-.71,.47),(-.78,0),(-.71,-.47),(-.27,-.72),(.56,-.53)],.27,.86)
rosette('ward',4,.21,.47,.23,lift=.22)
cut('petal',[(.95,0),(.34,.31),(-.31,.56),(-.74,.41),(-.85,.17),(-.63,0),(-.85,-.17),(-.74,-.41),(-.31,-.56),(.34,-.31)],.27)
cut('claw',[(.83,-.43),(.47,.12),(-.22,.5),(-.78,.47),(-.88,.09),(-.29,.09),(.27,-.08)],.26,center=(-.14,.24))
ring('rune',.725,.10,6)
rosette('rune',6,.23,.56,.34,rot=tau/12)
for i in range(3):
    a=i*tau/3
    rosette('rune',4,.07,.16,.10,.76*cos(a),.76*sin(a),.04,a)


def render(parts, phase):
    s = SIZE*AA
    depth = np.full((s,s), -np.inf)
    grey = np.zeros((s,s))
    rotation = Matrix.Rotation(.92*sin(phase),3,'X') @ Matrix.Rotation(.56*cos(phase),3,'Y')
    key = np.array([-.46,.71,.53])
    half = (key+[0,0,1])/np.linalg.norm(key+[0,0,1])
    for ob in parts:
        data = ob.data
        data.calc_loop_triangles()
        vertices = np.array([rotation @ v.co for v in data.vertices])
        faces = vertices[[tuple(t.vertices) for t in data.loop_triangles]]
        normals = np.cross(faces[:,1]-faces[:,0],faces[:,2]-faces[:,0])
        normals /= np.maximum(1e-9,np.linalg.norm(normals,axis=1))[:,None]
        normals[normals[:,2]<0] *= -1
        highlight = np.maximum(0,normals @ half)**14
        luma = np.clip(96+95*(normals @ key)+134*highlight+135*(1-normals[:,2])**4,30,255)
        faces[:,:,:2] = faces[:,:,:2]*[s*.465,-s*.465]+(s-1)*.5
        for t, light in zip(faces, luma):
            x,y,z = t[0]
            a,b,c = t[1]-t[0]
            d,e,h = t[2]-t[0]
            det = a*e-b*d
            if abs(det)<1e-7:
                continue
            x0,y0 = np.maximum(0,np.ceil(t[:,:2].min(axis=0)).astype(int))
            x1,y1 = np.minimum(s,np.floor(t[:,:2].max(axis=0)).astype(int)+1)
            if x0>=x1 or y0>=y1:
                continue
            yy,xx = np.ogrid[y0:y1,x0:x1]
            u = ((xx-x)*e-(yy-y)*d)/det
            v = ((yy-y)*a-(xx-x)*b)/det
            zz = z+u*c+v*h
            buf = depth[y0:y1,x0:x1]
            mask = (u>=-1e-6)&(v>=-1e-6)&(u+v<=1.000001)&(zz>buf)
            buf[mask] = zz[mask]
            grey[y0:y1,x0:x1][mask] = light
    def down(arr):
        return arr.reshape(SIZE,AA,SIZE,AA).mean(axis=(1,3))
    coverage = down(grey>0)
    return np.stack([down(grey)/np.maximum(.001,coverage),coverage*255],axis=2).round().astype('uint8')


def chunk(tag, data):
    return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data))


atlas = np.vstack([np.hstack([render(parts,tau*i/STEPS) for i in range(STEPS)])
                   for parts in models.values()])
png = (b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR', struct.pack('>IIBBBBB',SIZE*STEPS,SIZE*len(models),8,4,0,0,0))
       +chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in atlas),9))+chunk(b'IEND',b''))
(ROOT/'src/stellar_atlas.js').write_text(
    '// Generated by tools/blender/awaken_atlas.py\nvar DS = globalThis.DS = globalThis.DS || {};\n'
    f'DS.starAtlas = {{names:{list(models)}, size:{SIZE}, steps:{STEPS},\n'
    f'png:"data:image/png;base64,{base64.b64encode(png).decode()}"}};\n',encoding='utf8')
print(list(models), len(png))
