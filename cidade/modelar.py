"""Blender background → cena editável e malhas para o HTML offline. Unidade = metro."""
import bpy, os, json, math, random, gzip, base64, struct, sys
from math import pi, sin, cos, sqrt, atan2, hypot, tau
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parent
sys.path.insert(0,str(root))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
bpy.context.preferences.filepaths.save_version=0
scene.unit_settings.system='METRIC'
r=random.Random(1803)
city=json.loads((root/'geometria-urbana.json').read_text())
lots=json.loads((root/'geometria.json').read_text())['colliders']
data=dict(city=city,lots=lots,objects={},blocks=[],names=[],lakes=[],groups=[],crossings=[],shops=[])
assets=data['objects']
mats={}; meshes={}; collections={}
# Cores sRGB, sufixo de superfície para o shader urbano.
cream='f2dfbf'; white='fff2db'; trim='b79767'; iron='28434a'; brass='d49a51'; glass='477282g'
wood='a85c34w'; oak='c88b53w'; walnut='683e2bw'; light='ffe3a1l'; teal='225556'; grey='959da1'; stone='d4b79fs'
grass='8daa52v'; walk='e1c7a4s'; water='2b9697a'; black='152731'; leaf='649334f'
roles='-glawsfvr'
def mat(c):
 if c not in mats:
  m=bpy.data.materials.new(c);m.diffuse_color=tuple((int(c[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,);mats[c]=m
 return mats[c]
def begin():
 global vs,fs,cs,xf
 vs=[];fs=[];cs=[];xf=(0,0,1,0)
def orient(x=0,z=0,a=0):
 global xf
 xf=(x,z,cos(a),sin(a))
def pos(p):
 x,y,z=p;ox,oz,c,s=xf
 return (ox+c*x+s*z,y,oz+c*z-s*x)
def face(c,*points):
 n=len(vs);vs.extend(pos(p) for p in points);fs.append(tuple(range(n,n+len(points))));cs.append(c)
def solid(c,points,polys):
 n=len(vs);vs.extend(pos(p) for p in points)
 for q in polys:fs.append(tuple(n+i for i in q));cs.append(c)
def box(c,x,y,z,w,h,d):
 a,b,t=w*.5,h*.5,d*.5
 solid(c,[(x+i*a,y+j*b,z+k*t) for k in (-1,1) for j in (-1,1) for i in (-1,1)],
       [(0,2,3,1),(4,5,7,6),(0,4,6,2),(1,3,7,5),(0,1,5,4),(2,6,7,3)])
def panel(c,x,y,z,w,h):
 face(c,(x-w/2,y-h/2,z),(x-w/2,y+h/2,z),(x+w/2,y+h/2,z),(x+w/2,y-h/2,z))
def frame(c,x,y,z,w,h,k=.07,d=.09):
 for i in (-1,1):
  box(c,x+i*(w-k)/2,y,z,k,h,d);box(c,x,y+i*(h-k)/2,z,w-2*k,k,d)
def path(c,x,z,w,d,y=.025):
 face(c,(x-w/2,y,z-d/2),(x-w/2,y,z+d/2),(x+w/2,y,z+d/2),(x+w/2,y,z-d/2))
def tube(c,a,b,r1,r2=None,n=8):
 if r2 is None:r2=r1
 v=(Vector(b)-Vector(a)).normalized()
 u=v.cross(Vector((1,0,0) if abs(v.x)<.8 else (0,1,0))).normalized();w=v.cross(u)
 ring=[cos(tau*i/n)*u+sin(tau*i/n)*w for i in range(n)]
 solid(c,[Vector(p)+d*s for p,s in [(a,r1),(b,r2)] for d in ring],
       [tuple(reversed(range(n))),tuple(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n)for i in range(n)])
def cyl(c,x,y,z,rad,h,n=12,top=None):tube(c,(x,y-h/2,z),(x,y+h/2,z),rad,top,n)
def profile(x,y,z,points,n=16):
 for (a,b,c),(u,v,_) in zip(points,points[1:]):tube(c,(x,y+a,z),(x,y+u,z),b,v,n)
def blob(c,x,y,z,w,h,d,n=7):
 rings=[]
 for k,rad in [(-.85,.58),(-.15,1),(.55,.83),(.92,.4)]:
  rings.append([(x+w*rad*cos(i*tau/n+k*.47)*r.uniform(.82,1.14),y+(k+r.uniform(-.1,.1))*h,z+d*rad*sin(i*tau/n+k*.47)*r.uniform(.82,1.14))for i in range(n)])
 for j in range(3):
  for i in range(n):
   u,v=rings[j:j+2];face(c,u[i-1],v[i-1],v[i],u[i])
 face(c,*rings[-1][::-1]);face(c,*rings[0])
def mesh(name,detail=0,step=.001):
 m=bpy.data.meshes.new(name);m.from_pydata([(x,-z,y) for x,y,z in vs],[],fs)
 palette=list(dict.fromkeys(cs));idx={c:i for i,c in enumerate(palette)}
 for c in palette:m.materials.append(mat(c))
 m.polygons.foreach_set('material_index',[idx[c] for c in cs]);m.update();m.calc_loop_triangles()
 # Exportação dos triângulos tessellados pelo Blender, relativa ao pivô do objeto.
 buf=bytearray();wide=any(abs(coord/step)>32767 for v in m.vertices for coord in v.co)
 pack=struct.Struct('<iii' if wide else '<hhh').pack
 vertices=[pack(round(v.co.x/step),round(v.co.z/step),round(-v.co.y/step)) for v in m.vertices]
 colors=[bytes.fromhex(c[:6])+bytes([roles.index(c[6:] or '-')]) for c in palette]
 for t in m.loop_triangles:
  buf+=colors[t.material_index]
  for i in t.vertices:buf+=vertices[i]
 assets[name]=dict(wide=wide,lod=detail,step=step,instances=[],geo=base64.b64encode(gzip.compress(buf,5,mtime=0)).decode())
 meshes[name]=m
def put(name,x,z,a=0,y=0,s=1,group='Jardins'):
 if group not in collections:
  col=bpy.data.collections.new(group);scene.collection.children.link(col);collections[group]=col
 o=bpy.data.objects.new(name,meshes[name]);collections[group].objects.link(o)
 o.location=(x,-z,y);o.rotation_euler.z=a;o.scale=(s,s,s)
 assets[name]['instances'].append([round(k,5) for k in (x,y,z,a,s)])
def block(x,z,w,d,kind='box'):
 data['blocks'].append([round(i,4) for i in (x,z,w,d)]+[kind])
def label(text,x,y,z,w,h,a=0,style='shop'):
 data['names'].append([text,x,y,z,w,h,a,style])
def build(script):
 print(script,flush=True);exec(compile((root/script).read_text(),script,'exec'),globals())
for script in ['jardins.py','planta.py','fachadas.py','interiores.py','lavadora.py']:build(script)
# Alas de um mesmo conjunto conservam seus IDs e pivôs locais para inspeção.
for pair in data['groups']:
 group=bpy.data.objects.new('Conjunto '+ ' + '.join(pair),None)
 collections['Mirante'].objects.link(group)
 for member in pair:
  for suffix in ['', ' • detalhe']:
   bpy.data.objects[member+suffix].parent=group
for k,m in meshes.items():assert assets[k]['instances'],k
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   space=area.spaces.active;space.clip_end=4000;space.shading.color_type='MATERIAL'
   space.region_3d.view_location=(510,-252,6);space.region_3d.view_distance=55
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Santa Aurora.blend'),compress=True)
(root.parent/'jogo'/'malhas.js').write_text('/* Gerado em Blender por cidade/modelar.py */\nconst plantaV3='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print('Blender:',len(bpy.data.meshes),'meshes,',len(scene.objects),'objects,',len(data['blocks']),'colliders',flush=True)
