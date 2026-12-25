# A cena de edição mostra exatamente as peças do jogo em repouso.
# O visor e a física são aplicados em tempo real em jogo/lavanderia.js.
import bmesh
def appliance(name,pieces,positions):
 vertices=[];faces=[];slots=[];palette=[]
 for component in pieces:
  base=len(vertices);vertices.extend(component['vertices'])
  c=component['color']
  if c not in palette:palette.append(c)
  ids=component['indices']
  for i in range(0,len(ids),3):
   faces.append(tuple(base+k for k in ids[i:i+3]));slots.append(palette.index(c))
 geo=bpy.data.meshes.new(name)
 geo.from_pydata(vertices,[],faces)
 for c in palette:geo.materials.append(mat(c))
 geo.polygons.foreach_set('material_index',slots)
 bm=bmesh.new();bm.from_mesh(geo)
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.000005)
 bm.to_mesh(geo);bm.free();geo.update()
 for i,(x,y,z) in enumerate(positions):
  obj=bpy.data.objects.new(f'{name} {i+1:02}',geo)
  collections['Lavanderia Nuvem'].objects.link(obj)
  obj.location=(x,-z,y);obj.rotation_euler.z=pi
washerParts,basketParts=json.loads(gzip.decompress((root/'lavadora.json.gz').read_bytes()))
appliance('Nuvem • lavadora',washerParts,data['laundry']['machines'])
appliance('Nuvem • cesto',basketParts,[data['laundry']['basket']])
