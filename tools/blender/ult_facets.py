"""blender -b --factory-startup -t 2 --python-exit-code 1 -P tools/blender/ult_facets.py

Bake turntables for the battle renderer. Orthographic, 1/32 radius per unit.
The browser needs only lit, visible polygons, never a 3D context or textures.
"""
import bpy
import json
import math
from mathutils import Vector
from pathlib import Path

scene = bpy.context.scene
sun = Vector((-0.38, 0.78, 0.49)).normalized()
steps = 12


def lathe(tip, foot, ring):
    faces = []
    for i in range(len(ring)):
        j = (i + 1) % len(ring)
        faces.extend([(0, i+2, j+2), (1, j+2, i+2)])
    return [tip, foot] + ring, faces


def bake(name, mesh, tilt, sheet=False):
    data = bpy.data.meshes.new(name)
    data.from_pydata(mesh[0], [], mesh[1])
    data.update()
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    for i in range(steps):
        phase = math.tau * i / steps
        obj.rotation_euler = (phase, tilt * math.cos(phase), .22 * math.sin(phase))
        obj.keyframe_insert(data_path='rotation_euler', frame=i+1)
    frames = []
    for i in range(steps):
        scene.frame_set(i+1)
        basis = obj.matrix_world.to_3x3()
        points = [basis @ v.co for v in data.vertices]
        faces = []
        for face in data.polygons:
            normal = basis @ face.normal
            if sheet and normal.z < 0:
                normal.negate()
            if normal.z < .015:
                continue
            tone = sum(normal.dot(sun) > b for b in (-.1, .36, .72))
            coords = [tone]
            for idx in face.vertices:
                v = points[idx]
                coords.extend([round(32 * v.x), -round(32 * v.y)])
            faces.append(((basis @ face.center).z, coords))
        assert faces
        frames.append([f[1] for f in sorted(faces)])
    return frames


models = [
    bake('Pinion', ([(1, .15, 0), (-.95, -.08, .03), (.1, 0, .19),
                      (-.47, .28, -.05), (.32, .31, 0), (-.65, -.24, 0),
                      (-.03, -.19, .05), (-.17, -.33, 0), (.52, -.2, 0)],
                     [(1, 3, 2), (2, 3, 4, 0), (1, 2, 6, 5), (2, 0, 8, 7)]), .28, True),
    bake('Basalt', lathe((.87, .23, .19), (-.73, -.1, -.19),
                         [(-.3, .55, 0), (.13, .39, .6), (.3, -.45, .51),
                          (-.21, -.61, -.38), (.22, .31, -.57)]), .72),
    bake('Spray', lathe((.95, 0, 0), (-.67, 0, 0),
                        [(-.27, .36, 0), (-.27, 0, .36), (-.27, -.36, 0), (-.27, 0, -.36)]), .45),
    bake('Prism', lathe((1, 0, 0), (-.94, 0, 0),
                        [(.2, .29, 0), (.2, 0, .22), (.2, -.29, 0), (.2, 0, -.22)]), .68)
]
target = Path(__file__).resolve().parents[2] / 'src' / 'ultfx.js'
a, b = '// BEGIN ult_facets.py', '// END ult_facets.py'
src = target.read_text()
chunk = 'var facets = [\n' + ',\n'.join(
    '  ' + json.dumps(model, separators=(',', ':')) for model in models) + '\n];'
target.write_text(src.split(a)[0] + a + '\n' + chunk + '\n' + b + src.split(b)[1])
