from pathlib import Path
exec(compile(Path(__file__).with_name('oficina.py').read_text(),'oficina.py','exec'),globals())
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
build('distancia.py')
(root.parent/'jogo'/'malhas.js').write_text('/* Gerado em Blender por cidade/modelar.py */\nconst plantaV3='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
print('Blender:',len(bpy.data.meshes),'meshes,',len(scene.objects),'objects,',len(data['blocks']),'colliders',flush=True)
