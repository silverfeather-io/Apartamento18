# Envelopes do catálogo. Base e ornamentos independentes para reduzir custo à distância.
services={133:('Residencial 18','214b44'),134:('Café Brisa','ad4c35'),135:('Lavanderia Nuvem','2b698d'),136:('Ateliê de Linho','784459')}
def window(x,y,z,w,h,color,kind=0,pane=True):
 c=r.choice([glass,'355667g','52798ag','466472g'])
 if pane:panel(c,x,y,z,w,h)
 frame(color,x,y,z-.05,w+.12,h+.12,.088,.135)
 box(iron,x,y,z-.078,.047,h,.047)
 box(cream,x,y-h*.5-.07,z-.095,w+.31,.113,.32)
 if kind==1:
  for j in [-1,1]:
   for k in range(4):box(teal,x+j*(w*.5+.168+.062*k),y,z-.04,.047,h,.1)
 elif kind==2:
  box(color,x,y+h*.19,z-.07,w,.044,.06)
  for i in [-1,1]:box(color,x+i*w*.25,y,z-.078,.045,h,.061)
def balcony(x,y,z,w,color):
 box(cream,x,y,z-.345,w,.166,.82)
 box(color,x,y+.915,z-.714,w,.066,.071)
 box(color,x,y+.19,z-.714,w,.047,.046)
 n=math.ceil(w/.23)
 for j in range(n+1):box(color,x-w/2+j*w/n,y+.51,z-.714,.031,.81,.034)
 for j in [-1,1]:
  box(color,x+j*w/2,y+.915,z-.36,.069,.066,.72)
  for i in range(3):box(color,x+j*w/2,y+.5,z-.19*i,.039,.798,.042)
 if r.random()<.7:
  box('b56140',x+.33,y+.75,z-.76,.91,.25,.28)
  for i in range(4):blob(leaf,x+i*.23,y+.93,z-.82,.205,.25,.195,4)
def doorway(z,col):
 panel(walnut,0,1.21,z-.025,1.48,2.42)
 frame(col,0,1.21,z-.09,1.65,2.54,.125,.22)
 for i in range(8):box(wood,-.59+i*.165,1.16,z-.068,.148,2.24,.049)
 box(brass,.44,1.19,z-.135,.061,.51,.088)
 box(light,1.08,1.94,z-.136,.151,.31,.168)
def roof(w,d,h,k,color):
 e=h-.91;u=w/2+.15;v=d/2+.15;t=(.35*d if k else 0)
 for s in [-1,1]:
  face(color,(s*u,e,-v),(s*u,e,v),(0,h,v-t),(0,h,-v+t))
  if k:face(color,(-u,e,v*s),(u,e,v*s),(0,h,(v-t)*s))
  else:face(cream,(-u,e,v*s),(u,e,v*s),(0,h,v*s))
  box(walnut,s*u,e,0,.13,.16,v*2)
  box(walnut,0,e,s*v,u*2,.14,.12)
 tube(color,(0,h,-v+t),(0,h,v-t),.101,n=7)
def roof_tiles(w,d,h,k,color):
 u=w/2+.15;v=d/2+.15;t=(.35*d if k else 0)
 for s in [-1,1]:
  for i in range(int(v*7)):
   z=-v+i/3.5;f=min(1,(v-abs(z))/t) if t else 1
   if f>.01:tube(color,(s*u,h-.91,z),(s*u*(1-f),h-.91+.91*f,z),.058,n=4)
  if k:
   for i in range(1,int(u*7)):
    x=-u+i/3.5;f=1-abs(x)/u
    tube(color,(x,h-.91,s*v),(x,h-.91+.91*f,s*(v-t*f)),.047,n=4)
def curve(w,d,h,n,detail):
 a=w/2;b=d/2;step=(h-3.45)/n
 if not detail:
  for j in range(32):
   t=j*tau/32;u=t+tau/32
   for k in range(n+1):
    y=0 if k==0 else 3.45+step*(k-1);H=(3.45 if k==0 else step)
    for rad,base,height,c in [(.84 if k==0 else .925,y,H,glass if j%5 else '314e5cg'),(1,y+H-.83,.83,cream)]:
     def pt(angle,dy):return (a*rad*cos(angle),base+dy,b*rad*sin(angle))
     face(c,pt(t,0),pt(t,height),pt(u,height),pt(u,0))
     if rad==1:
      for dy in [0,height]:face(c,pt(t,dy),pt(u,dy),(0,base+dy,0))
 else:
  for i in range(32):
   t=i*tau/32
   box(iron,a*.927*cos(t),h*.5,b*.927*sin(t),.105,h,.105)
   if i%4==2:
    for side in [-1,1]:tube(cream,(a*.92*cos(t),0,b*.92*sin(t)),(a*.95*cos(t+side*.095),3.35,b*.95*sin(t+side*.095)),.18,.28)
  doorway(-b*.848,brass)
def add_building(lot):
 x,z,w,d,h=[lot[k]for k in 'xzwdh'];name=lot['id'];num=int(name[1:])
 col=lot['coluna'];row=lot['linha'];villa=col>=6;modern=col<3;curved=lot['round']
 dx=x-X[col];dz=z-Z[row];q=num%4
 south=dz>46 if not villa else dz%50.65>21
 a=pi if south else 0
 wall=r.choice(['de885d','e3c99d','88a590','d29b82','f4e4cc','87a8b4','e9b268']) if not modern else [cream,'cd7958','eae4d3','8ba2a2'][q]
 edge=r.choice([cream,iron,teal,white]);tile=r.choice(['b54c2a','cf6a38','903d2b','9a6041'])
 n=max(1,round((h-.18)/3.1)) if villa else max(1,round((h-3.48)/3.15))
 H=(h-.89)/n if villa else (h-3.45)/n
 base=-d/2;portico=modern and q%2==0
 if num not in services:
  block(x,z,w,d,'oval' if curved else 'box')
 if villa:distance=(42.65-dz%50.65 if south else dz%50.65)-d/2
 else:distance=(93.3-dz if south else dz)-d/2
 if not villa and not modern and d>20:
  a=pi/2 if dx<46 else -pi/2
  distance=min(dx,93.3-dx)-w/2;w,d=d,w;base=-d/2
 assert distance>0,name
 for detail in [False,True]:
  begin()
  if not detail:
   path(walk,0,base-distance/2,2.1 if villa else 5.2,distance+.1,.033)
  if curved:curve(w,d,h,n,detail)
  elif not detail:
   if villa:
    box(wall,0,(h-.91)/2,0,w,h-.91,d)
    roof(w,d,h,q%2,tile)
   else:
    if num not in services:box(glass if modern else wall,0,1.72,0,w-(1.4 if portico else .03),3.44,d-(1.4 if portico else .03))
    box(cream,0,3.44,0,w,.24,d)
    box(glass if modern and q in [1,3] else wall,0,3.45+(h-3.65)/2,0,w-.16,h-3.65,d-.16)
    box(cream,0,h-.126,0,w,.252,d)
    if modern:
     # Manter o revestimento recuado dos frisos e da platibanda.
     for u in [-1,1]:box(wall,u*(w*.5-.91),h*.5+1.7,0,1.77,h-3.52,d-.05)
   for side in range(4):
    orient(0,0,side*pi/2);W,D=(d,w) if side%2 else (w,d)
    count=max(2,round(W/(3.32 if q!=1 else 2.65)))
    for k in range(n):
     y=(0 if villa else 3.45)+k*H
     if not villa and (q!=1 or modern):box(cream,0,y+.2,-D/2,W,.36,.33)
     for b in range(count):
      px=(b+.5-count/2)*W/count
      if villa and side==0:
       # Duas aberturas alinhadas às esquadrias detalhadas em ambos os LODs.
       if b<2:panel(glass,(2*b-1)*w*.305,H*(k+.55),base-.06,w*.194,min(H*.53,1.55))
       continue
      if modern and q in [1,3]:continue
      panel(glass,px,y+H*.55,-D/2-.017,W/count*.66,H*.56)
  elif villa:
   roof_tiles(w,d,h,q%2,tile)
   doorway(base,edge)
   for k in range(n):
    for t in [-1,1]:
     window(t*w*.305,H*(k+.55),base-.06,w*.194,min(H*.53,1.55),edge,q%3,False)
    if k and q!=2:balcony(0,H*k,base,w*.76,edge)
   if q in (0,2):
    box(cream,0,2.24,base-.55,3.1,.22,1.3)
    for i in [-1,1]:cyl(cream,i*1.31,1.12,base-.95,.114,2.21)
   # Mureta, portão de lâminas e faixa de acesso sem obstáculo.
   f=base-min(2.35,distance-.86)
   for t in [-1,1]:
    box(wall,t*(w*.25+.45),.408,f,w*.5-.9,.81,.2);box(cream,t*(w*.25+.45),.854,f,w*.5-.9,.095,.24)
    for u in [1,w/2]:box(cream,t*u,.775,f,.24,1.55,.24)
    for j in range(int((w/2-1)*8)):box(iron,t*(1+j*.125),1.1,f,.04,.44,.042)
    box(iron,t*(w*.25+.45),1.345,f,w*.5-.9,.055,.071)
    block(x+t*(w*.25+.45),z+f*cos(a),w*.5-.82,.24)
   put('Helicônia',x+w*.296,z+(f+.6)*cos(a),s=1.17)
   tree(x-w/2-.65,z+(base-.55)*cos(a),r.choice([0,1,3]),.61)
  else:
   for side in range(4):
    orient(0,0,side*pi/2);W,D=(d,w) if side%2 else (w,d)
    count=max(2,round(W/(3.32 if q!=1 else 2.65)))
    if num not in services:
     if side==0:doorway(-D/2+(.67 if portico else 0),brass)
     for j in range(count+1):
      px=W*(j/count-.5)
      if abs(px)<1.12 and side==0:continue
      if portico:
       for t in [-1,1]:tube(cream,(px,0,-D/2+.31),(px+t*.62,3.34,-D/2+.31),.115,.195)
      else:box(cream,px,1.69,-D/2,.237,3.37,.31)
     if not portico and not modern:
      for t in [-1,1]:window(t*W*.275,1.65,-D/2,W*.29,2.43,iron,2)
    if modern:
     for j in range(2*count+1):
      px=(j/count*.5-.5)*W
      box(wall if q==1 else cream,px,h*.5+1.69,-D/2,.158,h-3.5,.52 if q%2 else .16)
     if q==3:
      for k in range(n*3):box(cream,0,3.45+k*H/3,-D/2-.19,W,.093,.28)
    else:
     for k in range(n):
      y=3.45+k*H
      for j in range(count):
       px=(j+.5-count/2)*W/count
       if side<2:window(px,y+H*.55,-D/2-.017,W/count*.66,H*.56,edge,2 if q==1 else 0,False)
      if side==0 and q!=0:
       balcony((k%2-.5)*W*.34 if q==2 else 0,y+.16,-D/2,W*(.49 if q==2 else .8),iron if q!=3 else cream)
  key=name+(' • detalhe' if detail else '')
  mesh(key,2 if detail else 0,.003 if h>32 or distance+d/2>32 else .001)
  put(key,x,z,a,group=lot['distrito'])
for b in lots:
 add_building(b)
 for u in lots:
  if b['id']<u['id'] and abs(b['x']-u['x'])*2<b['w']+u['w'] and abs(b['z']-u['z'])*2<b['d']+u['d']:
   data['groups'].append([b['id'],u['id']])
