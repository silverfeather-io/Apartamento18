"""Blender em metros · peças intercambiáveis da Linha Palmeiras e da Torre Aurora."""
from pathlib import Path
exec(compile(Path(__file__).with_name('oficina.py').read_text(),'oficina.py','exec'),globals())
tile='ead7b9s'; enamel='134646'; edges='102e32'; alloy='c4c6b9'; tread='5c6968'; yellow='ffb836'; led='ffefd6l'
def piece(name,x=0,z=0,y=0,a=0):
 mesh(name,0,.001)
 put(name,x,z,a,y,group=section)
def pendant(x,y,z):
 cyl(iron,x,y+.31,z,.026,.56)
 cyl(iron,x,y,z,.32,.21,20,.14)
 cyl(brass,x,y-.107,z,.323,.021,20)
 cyl(light,x,y-.13,z,.26,.035,20)
def pot(x,z,s=1):
 profile(x,0,z,[(0,.23*s,wood),(.6*s,.33*s,trim),(.67*s,.36*s,walnut),(.68*s,.3*s,walnut)])
 for i in range(13):
  u=tau*i/13;h=s*(1+.75*r.random())
  dx,dz=s*cos(u),s*sin(u)
  tube(['4c783f','739241','315c3f'][i%3],(x,.63*s,z),(x+.42*dx,h,z+.42*dz),.071*s,.008,5)
  if i%4==0:tube('e68531',(x+.32*dx,h-.2,z+.32*dz),(x+.45*dx,h+.08,z+.45*dz),.062*s,.01)
def mould(x,y,z,w,h):
 box(enamel,x,y,z,w,h,.12);frame(brass,x,y,z+.064,w-.06,h-.06,.015,.02)
section='Acessos'
begin()
# Escadaria orientada ao leste. Dois lances, patamar, guia de latão e balaústres.
for i in range(36):
 x=-5.4+i*.28+(.72 if i>=18 else 0)
 y=-i/6
 box(tread,x+.14,y-.112,0,.28,.224,2.6)
 path(yellow,x+.251,0,.039,2.51,y+.008)
box(tread,0,-3.114,0,.72,.226,2.6)
for s in [-1,1]:
 z=s*1.31
 box(tile,0,-3,z,10.8,6,.12)
 box(enamel,0,.116,z,10.92,.23,.16)
 for j in range(19):
  cyl(enamel,-5.35+j*.59,.65,z,.031,1.08)
 tube(brass,(-5.39,1.18,z),(5.44,1.18,z),.05)
 for x0,x1,y0,y1 in [(-5.4,-.36,.94,-2.06),(-.36,.36,-2.06,-2.06),(.36,5.4,-2.06,-5.06)]:
  tube(iron,(x0,y0,z*.875),(x1,y1,z*.875),.046)
  tube(light,(x0,y0-.56,z*.93),(x1,y1-.56,z*.93),.022)
  for i in range(4):
   q=i/4;cyl(iron,x0+(x1-x0)*q,y0+(y1-y0)*q-.49,z*.875,.021,.98)
 box(enamel,5.39,.64,s*.64,.09,1.28,1.275)
 for y in [-1.63,-4.4]:box(led,-y*1.72-5.12,y+.76,s*1.235,.68,.11,.035)
box(tile,-5.44,-3.125,0,.08,5.75,2.6)
box(tile,5.47,-1.33,0,.14,2.66,2.6)
piece('Escadaria',0,22)
begin()
box(iron,0,-.101,0,.358,.2,1.36)
for j in range(18):box(tread,0,.008,j*.074-.63,.351,.015,.04)
box(yellow,-.154,.018,0,.034,.011,1.34)
piece('Degrau',-9,-2.72,-6)
begin()
# O rodapé triangular termina abaixo dos degraus. As faces externas fecham o vão lateral.
for s in [-1,1]:
 z=1.603*s
 face(enamel,(.65,.016,z),(4.81,.016,z),(4.81,2.285,z))
 tube(brass,(.69,.025,z),(4.76,2.24,z),.019)
 for i in range(8):
  u=1.5+i*.41
  box(iron,u,(u-.85)/3.6+.02,z,.056,(u-.85)/1.8,.046)
box(enamel,4.805,1.146,0,.036,2.285,3.21)
piece('Saia',-30.6,-1.92,-18)
section='Mezanino'
begin()
def laje(c,y,h,holes,w=18,d=18):
 for x,z,X,Z in retalhos((-w/2,-d/2,w/2,d/2),holes):
  box(c,(x+X)/2,y,(z+Z)/2,X-x,h,Z-z)
# Piso inteiriço, sem recorte de elevador ou remendo.
box(tile,0,-.11,0,18,.22,18)
box(cream,0,4.93,0,18,.24,18)
# Vãos livres para o corredor da rua e a dupla de escadas rolantes.
for x,z,a,tamanho in [(0,-9,0,18),(9,0,-pi/2,18),(-9,-6.26,pi/2,5.48),(-9,4.34,pi/2,9.32),(-5.3,9,pi,7.4),(5.3,9,pi,7.4)]:
 orient(x,z,a)
 box(tile,0,2.395,0,tamanho,4.83,.12)
 box(enamel,0,.46,.095,tamanho,.96,.07)
 for y in [1,3.55]:box(brass,0,y,.106,tamanho,.07,.088)
 box(enamel,0,3.72,.098,tamanho,.26,.076)
orient()
# A galeria tem 3,40 m de pé-direito. Fechar a diferença até o teto a 4,81 m.
box(tile,0,4.105,9,3.2,1.41,.12)
box(enamel,0,3.72,8.902,3.2,.26,.076)
box(brass,0,3.55,8.894,3.2,.07,.088)
box(iron,0,3.412,9,3.192,.064,.245)
for s in [-1,1]:box(brass,1.18*s,3.202,9.075,.044,.4,.036)
box(enamel,0,2.91,9.075,3.02,.52,.044)
for z in [-7,-3.5,0,3.5,7]:
 box(enamel,0,4.53,z,18,.29,.24)
 for x in [-5,-2,2,5]:pendant(x,3.84,z)
for x in [-4,4]:
 box(enamel,x,4.52,0,.28,.38,18)
 box(enamel,x,2.2,0,.36,4.4,.36)
 for y in [.32,3.96]:box(brass,x,y,0,.45,.09,.45)
for x in [-7.8,7.8]:
 for z in [-7.75,7.75]:pot(x,z,1.26)
# Guichê. O recorte lateral termina no fundo do tampo (z=3,26).
# Atrás da bancada a parede vai do rodapé à cobertura sem fresta.
for x in [-8.65,-3.95]:
 box(enamel,x,1.609,2.4025,.21,3.266,1.715)
 box(enamel,x,.503,3.5775,.21,1.054,.635)
 box(enamel,x,2.196,3.5775,.21,2.092,.635)
 box(brass,x,1.196,3.905,.185,.044,.022)
box(enamel,-6.3,.505,3.67,4.49,1.05,.55)
for j in range(36):box(iron,-8.4+j*.12,.5,3.961,.065,.92,.032)
box(oak,-6.3,1.09,3.72,4.99,.12,.92)
box(brass,-6.3,1.081,4.19,4.94,.027,.02)
box(wood,-6.3,1.64,1.66,4.49,3.32,.12)
mould(-6.3,2.97,3.87,4.93,.73)
for s in [-1,1]:
 box(brass,-6.3+s*1.26,1.895,3.83,.04,1.49,.055)
box(black,-5.17,1.39,3.89,.57,.46,.2)
panel(glass,-5.17,1.4,4.008,.49,.35)
box(iron,-5.17,1.156,3.89,.48,.012,.25)
# Catracas e corredor de acesso livre.
orient(0,.86)
mould(0,3.15,0,6.5,.81)
for x in [-3,-1,1,3]:
 box(alloy,x,.51,0,.45,1.06,1.53);box(tread,x,1.06,0,.48,.13,1.57)
 box(enamel,x,.8,.78,.32,.33,.045)
 box(light,x,.82,.814,.11,.11,.02)
 for i in range(5):box(iron,x,.25+.06*i,.77,.25,.017,.021)
for x,w in [(-6,5.94),(3.5,1),(7.28,3.44)]:
 box(brass,x,1,0,w,.07,.07)
 for i in range(int(w*6)):cyl(iron,x-w/2+i/6,.49,0,.028,.98)
piece('Mezanino',0,0,-6)
begin()
tube(iron,(-.18,0,0),(.18,0,0),.14,n=16)
for i in range(3):
 u=i*tau/3
 tube(alloy,(0,0,0),(.97,.64*cos(u),.64*sin(u)),.038)
 tube(brass,(.92,.606*cos(u),.606*sin(u)),(.99,.653*cos(u),.653*sin(u)),.044)
piece('Catraca',-2.75,.86,-5.24)
section='Plataforma'
begin()
box(tile,0,-.56,0,75,1.12,8)
laje(tread,5.43,.26,[(-27,-3.6,-8.81,-.24)],75,16)
for i in [-1,1]:
 path(yellow,0,i*3.54,75,.55,.018)
 path(white,0,i*3.09,75,.092,.019)
 box(iron,0,-.15,i*4.011,75,.26,.042)
 box(tile,0,2.12,i*7.72,75,6.5,.22)
 for y in [.45,3.1]:box(enamel,0,y,i*7.58,75,.32,.115)
 for j in range(6):
  u=pi*j/12;v=pi*(j+1)/12
  face(tile,*[(x,3.32+1.98*sin(t),i*(5.6+1.98*cos(t)))for x,t in [(-37.5,u),(37.5,u),(37.5,v),(-37.5,v)]])
 box(enamel,18.75,4.93,i*1.35,34,.45,.26)
 for z in [2.3,2.6,2.9]:tube(tread,(1.5,5,i*z),(37.5,5,i*z),.082)
for x in range(-34,37,7):
 if -29<=x<3:continue
 box(iron,x,4.65,0,.28,.26,14.2)
 for s in [-1,1]:
  box(edges,x,4.44,2.32*s,2.31,.14,.64);box(led,x,4.35,2.32*s,2.16,.052,.49)
 if x<-26:continue
 for s in [-1,1]:
  z=s*1.26
  box(enamel,x,2.33,z,.23,4.66,.23)
  box(iron,x,.31,z,.39,.66,.39)
  for y in [.66,4.06]:box(brass,x,y,z,.36,.082,.36)
  for a in [-1,1]:
   tube(enamel,(x,3.72,z),(x+a,4.57,z),.092)
   for y in [.8,2,3.4]:box(trim,x+a*.119,y,z,.013,.053,.053)
piece('Ilha',0,0,-18)
begin()
for j in range(20):
 for z in [-.15,0,.15]:cyl('d8921f',.075+j*.15,.006,z,.036,.014,6)
piece('Tátil',0,3.54,-17.98)
section='Material rodante'
begin()
box(tread,0,-.184,0,18,.29,2.97);path('b89f7es',0,0,18,2.92,0)
box(cream,0,2.68,0,17.98,.14,2.94)
for s in [-1,1]:
 for i in range(5):
  u=pi*i/10;v=pi*(i+1)/10
  face(alloy,*[(x,2.457+.49*sin(t),s*(1.024+.48*cos(t))) for x,t in [(-9,u),(9,u),(9,v),(-9,v)]])
 box(iron,0,2.359,1.50*s,17.988,.156,.026)
 box(led,0,2.59,.79*s,17.84,.04,.13)
 for x,w in [(-7.5,3),(0,9),(7.5,3)]:
  box(cream,x,.62,s*1.44,w,1.24,.11)
  panel(enamel,x,.413,s*1.503,w-.014,.815)
  panel(yellow,x,.9,s*1.505,w-.014,.134)
  box(alloy,x,2.298,s*1.44,w,.307,.11)
  n=round(w/1.5)
  for j in range(n):
   u=x-w*.5+.75+1.5*j
   box(cream,u-.736,1.69,s*1.44,.029,.91,.096)
   frame(iron,u,1.69,s*1.44,1.46,1.03,.072,.136)
   frame(brass,u,1.69,s*1.44,1.314,.89,.024,.11)
  for j in range(round(w/.75)-1):
   u=x-w/2+.75+.75*j
   box(iron,u,.28,s*1.16,.69,.38,.47)
   box(teal,u,.497,s*1.14,.73,.105,.49)
   box(enamel,u,.8,s*1.329,.73,.58,.071)
   box(trim,u,.99,s*1.278,.68,.035,.019)
 for x in [-6.05,-4.45,4.45,6.05]:
  box(iron,x,1.14,s*1.435,.08,2.28,.116)
  cyl(brass,x,1.3,s*.85,.029,2.59)
 tube(brass,(-8.6,2.22,s*.85),(8.6,2.22,s*.85),.034)
 for j in range(17):
  u=-8+j
  cyl(walnut,u,2.12,s*.85,.023,.21)
  tube(iron,(u-.096,2.01,s*.85),(u+.096,2.01,s*.85),.027)
 for x in [-6.6,6.6]:
  if s>0:box(iron,x,-.52,0,2.52,.51,1.92)
  for u in [-.85,.85]:
   tube(black,(x+u,-.71,s*.63),(x+u,-.71,s*.99),.41,n=14)
 for k in [-1,1]:box(enamel,s*8.962,1.18,k*1.039,.069,2.36,.702)
 box(iron,s*8.958,2.505,0,.078,.41,2.21)
 box(tread,s*9.126,-.28,0,.25,.21,.26)
piece('Carro',0,5.56,-18)
begin()
box(cream,0,.61,0,.74,1.22,.083);box(cream,0,2.21,0,.74,.22,.083)
frame(iron,0,1.665,0,.74,.91,.065,.087)
for s in [-1,1]:
 panel(enamel,0,.411,s*.052,.728,.818)
 panel(yellow,0,.9,s*.052,.729,.134)
box(tread,.362,1.15,0,.022,2.3,.115)
piece('Folha',4.875,7.126,-18)
begin()
for i in [-1,1]:
 box(alloy,0,1.26,i*.72,.14,2.49,1.41)
 box(iron,.082,1.7,i*.7,.08,1.21,1.21)
 box(glass,.13,1.7,i*.7,.026,1.05,1.08)
 box(brass,.151,1.2,i*.7,.04,.026,.97)
 tube(light,(.086,.61,i*1.02),(.159,.61,i*1.02),.13,n=16)
 box(black,-.129,1.12,i*.7,.112,2.27,1.37)
box(iron,.115,.2,0,.17,.26,2.92)
box(enamel,0,2.6,0,.22,.59,2.17)
piece('Cabine',9,5.56,-18)
build('aurora.py')
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   area.spaces.active.shading.color_type='MATERIAL'
   area.spaces.active.region_3d.view_location=(0,0,-12)
   area.spaces.active.region_3d.view_distance=42
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Horizonte.blend'),compress=True)
(root.parent/'jogo'/'pecas.js').write_text('// Gerado por cidade/horizonte.py\nconst pecas='+json.dumps(assets,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(meshes),'peças',sum(len(m.polygons) for m in meshes.values()),'faces')
