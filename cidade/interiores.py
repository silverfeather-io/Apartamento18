# Quatro térreos no lado sul da Avenida das Palmeiras, frente local Z = 0.
def chair(x,z,a):
 orient(x,z,a)
 for s in [-1,1]:
  for t in [-1,1]:tube(walnut,(s*.236,.04,t*.24),(s*.17,.46,t*.17),.026,.036)
  tube(wood,(s*.18,.45,.18),(s*.22,.98,.26),.028)
 cyl(oak,0,.46,0,.294,.067,18);cyl(teal,0,.5,0,.27,.032,18)
 for i in range(3):box(wood,0,.79+.081*i,.218+i*.02,.46,.069,.054)
 orient()
def flowerpot(x,z,a=1):
 profile(x,.045,z,[(0,.25*a,'a34e36'),(.55*a,.361*a,'db8451'),(.62*a,.38*a,'4c3224'),(.63*a,.32*a,wood)])
 put('Helicônia',cx+x,cz+z,y=.63*a,s=a*1.24)
 obst(x,z,.62*a,.62*a)
def obst(x,z,w,d):block(cx+x,cz+z,w,d)
def drum(c,x,y,z,rad,depth):tube(c,(x,y,z),(x,y,z-depth),rad,n=32)
# Camisas de linho com pregas, vista de botões, bolso, colarinho e bainha.
colors=['e5b773','3e897c','eb8064','edcbb8']
def linen(x,y,z,col):
 def L(u,v,d):return (x+u,y-v,z+d)
 for t in [-1,1]:
  tube(oak,L(0,0,0),L(t*.264,.113,0),.014,n=6)
 tube(brass,L(0,0,0),L(0,-.063,0),.008,n=6)
 for j in range(10):
  def hook(i):return L(0,-.061-.041*sin(i*.42),.041*cos(i*.42)-.041)
  tube(brass,hook(j),hook(j+1),.006,n=4)
 rings=[(.057,.088,.062),(.138,.249,.088),(.306,.218,.123),(.578,.206,.111),(.785,.23,.128),(.812,.235,.136)]
 def seam(k,i):
  h,w,d=rings[k];a=tau*i/24
  return L(w*sin(a),h+max(0,h-.44)*.026*cos(3*a),-d*cos(a)*(1+.083*sin(7*a)))
 for k in range(5):
  for i in range(24):face(col,seam(k,i),seam(k+1,i),seam(k+1,i+1),seam(k,i+1))
 for t in [-1,1]:
  tube(col,L(t*.188,.19,.006),L(t*.303,.397,.009),.09,.074,12)
  tube(col,L(t*.298,.39,.009),L(t*.312,.42,.009),.078,.079,12)
  face(white,L(0,.206,-.128),L(t*.074,.054,-.071),L(t*.141,.18,-.11),L(t*.096,.245,-.14))
  tube(white,L(t*.074,.054,-.068),L(0,.041,.05),.02,n=5)
 for k in range(1,5):
  h,w,d=rings[k];hh,ww,dd=rings[k+1]
  tube(col,L(0,h,-d),L(0,hh,-dd),.014,n=6)
  drum(brass,x,y-h-.03,z-d-.014,.009,.007)
 face(col,L(.05,.31,-.139),L(.147,.31,-.105),L(.142,.418,-.101),L(.099,.45,-.126),L(.05,.421,-.137))
 tube(cream,L(.05,.317,-.14),L(.147,.317,-.11),.004,n=5)
for i,c in enumerate(colors):
 begin();linen(0,0,0,c);mesh('Linho '+str(i))
begin()
box('918575',0,1.19,0,.795,2.38,.082)
for s in [-1,1]:box(brass,0,1.19,s*.044,.024,2.38,.01)
mesh('Cabine')
# Xícara de cerâmica torneada, pires, café e alça varrida.
begin()
profile(0,0,0,[(0,.074,teal),(.012,.109,teal),(.02,.106,cream),(.025,.058,white),(.043,.051,white),(.123,.074,teal),(.129,.075,walnut),(.132,.067,walnut)],32)
for i in range(14):
 def handle(t):return (.061+.051*sin(pi*t),.085+.037*cos(pi*t),0)
 tube(white,handle(i/14),handle((i+1)/14),.009)
for i in range(18):
 a=i*tau/18
 tube('ecbd83',(.049*cos(a),.133,.049*sin(a)),(.049*cos(a+.35),.133,.049*sin(a+.35)),.0025,n=5)
mesh('Porcelana');put('Porcelana',491.14,265.38,y=1.18,group='Café Brisa')
begin()
panel('658e95',0,1.56,0,4.89,2.15)
mesh('Vidraça')

for num,(name,paint) in services.items():
 b=lots[num-1];assert b['id']==f'E{num}'
 cx=b['x'];cz=b['z']-b['d']/2;W=b['w'];w=W/2;D=b['d'];lobby=num==133
 for side in [-1,1]:put('Vidraça',cx+side*(w+1.3)/2,cz+.113,group=name)
 data['shops'].append([num,name,cx,cz,W])
 begin()
 def wallbox(c,x,z,u,v,h=3.4):
  box(c,x,h/2,z,u,h,v);obst(x,z,u,v)
 for side in [-1,1]:
  wallbox(cream,side*(w-.11),(D+.34)/2,.22,D-.34)
  wallbox(paint,side*(w-.45),.17,.9,.34)
  wallbox(paint,side*1.44,.14,.23,.28)
  obst(side*(w+1.28)/2,.1,w-1.28,.15)
  for i in range(1,4):box(iron,side*(1.4+(w-2.2)*i/4),1.62,.082,.065,3.21,.093)
  box(paint,side*(w+1.4)/2,.22,.126,w-1.4,.44,.236)
  box(brass,side*(w+1.4)/2,.45,.126,w-1.4,.049,.32)
  flowerpot(side*(w-1.18),-.94,1.31)
  for i in range(10):box(wood,side*(w-.238),1.65,.8+.38*i,.086,3.3,.121)
 wallbox(stone,0,(D+9.9)/2,W-.44,D-9.9)
 for side in [-1,1]:
  wallbox(teal if lobby else paint,side*(w-.22+.81)/2,7.61,w-.22-.81,.26)
 if not lobby:wallbox(paint,0,7.61,1.62,.26)
 else:
  for side in [-1,1]:wallbox('9c927c',side*.93,8.74,.19,2.38)
  for s in [-1,1]:put('Cabine',cx+s*.402,cz+7.61,group=name)
  wallbox('b39c7e',0,9.78,1.8,.16)
  for i in [-1,1]:box(brass,i*.834,1.19,7.45,.08,2.38,.14)
  box(brass,0,2.4,7.45,1.75,.105,.14);box(iron,0,2.872,7.6,1.75,.88,.28)
  box(black,1.134,1.35,7.434,.216,.45,.09);drum(light,1.134,1.35,7.38,.063,.02)
  label('↑   18',cx,2.73,cz+7.44,1.14,.374,0,'dark')
  label('AV. DAS PALMEIRAS   ↑',cx,2.753,cz+.34,3.1,.353,pi,'dark')
 box('efe1ca',0,3.332,D/2,W-.44,.162,D-.72)
 box('e9cfacs' if num!=134 else 'b77a4ew',0,.009,D/2,W-.44,.079,D-.018)
 box(paint,0,2.96,.109,W+.032,.802,.404)
 box(brass,0,3.31,-.14,W,.066,.093)
 if lobby:label(name,cx,2.945,cz-.105,5.42,.674,0,'title')
 else:
  box(paint,0,2.73,-1.87,4.2,.72,.136)
  frame(brass,0,2.73,-1.959,4.19,.71,.036,.051)
  label(name,cx,2.736,cz-1.967,3.98,.61,0,'title')
 if lobby:
  for x in [-4,4]:
   for i in range(24):box(oak,x+(i-11.5)*.18,1.616,7.42,.11,3.23,.151)
   box(cream,x,1.05,6.89,4.25,.091,.94)
   for j in range(20):box(walnut,x+(j-9.5)*.2,.55,6.89,.179,1,.817)
   obst(x,6.87,4.27,.98)
   for i in [-1,1]:flowerpot(x+i*2.47,6.44,1.46)
  for k in range(3):
   for i in range(6):
    box('c59a61',-5.4+.56*i,1.5+.363*k,7.308,.53,.341,.119)
    box(iron,-5.4+.56*i,1.55+.363*k,7.237,.32,.035,.022)
  label('RESIDENCIAL   •   18',cx+4,2,cz+7.25,3.78,.64,0,'dark')
  path('275352',0,3.86,3.35,7.17,.056)
  for side in [-1,1]:
   path(brass,side*1.59,3.86,.038,7,.061)
   for k in [-1,1]:chair(side*5+k*.79,2.68,pi)
   obst(side*5,2.68,2.45,.62)
   cyl(oak,side*5,.428,3.71,.562,.11,26);cyl(brass,side*5,.23,3.71,.072,.38)
   obst(side*5,3.71,1.12,1.12)
 else:
  for side in [-1,1]:
   for i in range(10):
    x=side*(1.23+(i+.5)*.53);c=paint if i%2==0 else white
    face(c,(x-.265,3.055,-.084),(x+.265,3.055,-.084),(x+.265,2.62,-1.81),(x-.265,2.62,-1.81))
    box(c,x,2.544,-1.81,.53,.18,.06)
    drum(c,x,2.46,-1.799,.266,.039)
  label(name,cx,2.58,cz+7.431,4.42,.55,0,'dark')
  for s in [-1,1]:
   for i in range(3):
    frame(brass,s*(3.03+i*1.025),2.58,7.419,.841,.86,.046,.062)
    panel(cream,s*(3.03+i*1.025),2.58,7.45,.79,.83)
    drum([paint,teal,brass][i],s*(3.03+i*1.025),2.58,7.44,.274,.028)
   flowerpot(s*6.06,4.67,1.04)
 for i in [-1,-.48,.48,1]:
  for j in [2.11,5.555]:
   x=i*4.41;cyl(iron,x,2.99,j,.015,.56);cyl(brass,x,2.69,j,.104,.101)
   cyl(paint,x,2.54,j,.331,.223,18,.097);cyl(light,x,2.421,j,.298,.032,18)
 if num==134:
  wallbox(walnut,0,5.64,7,.94,1.081)
  box(stone,0,1.12,5.64,7.25,.12,1.18)
  for j in range(46):box(oak,-3.38+j*.15,.59,5.14,.074,.95,.076)
  for j in [1.35,1.86]:
   box(oak,0,j,7.187,7.1,.074,.52)
   for i in range(17):
    a=i*.39-3.2;cyl(r.choice([brass,iron,white]),a,j+.176,7.129,.118,.283);cyl(walnut,a,j+.337,7.129,.13,.043)
  box(iron,1.19,1.58,5.72,1.39,.81,.67);box('cd6447',1.19,1.823,5.433,1.427,.351,.28)
  for x in [.81,1.15,1.49]:
   cyl(white,x,1.264,5.377,.097,.16);cyl(black,x,1.358,5.377,.083,.026);drum(brass,x,1.85,5.27,.056,.033)
  for i in [-1,1]:
   for j in [1.97,4.17]:
    x=4.68*i
    cyl(wood,x,.846,j,.777,.101,28);cyl(iron,x,.46,j,.073,.78);cyl(iron,x,.086,j,.44,.08,18)
    cyl(cream,x,1.001,j,.095,.21)
    put('Helicônia',cx+x,cz+j,y=1.09,s=.28)
    for u in [-1,1]:chair(x+u*1.104,j,u*pi/2)
    obst(x,j,2.96,1.55)
 if num==135:
  # As posições das oito lavadoras e do cesto são exportadas com a loja.
  line=6.42;deck=.28
  data['laundry']=dict(basket=[cx,deck,cz+line],machines=[])
  wallbox('315268',0,6.64,9.86,1.66,deck-.052)
  box(cream,0,deck-.027,6.64,9.88,.054,1.66)
  box('89b3bd',0,1.04,7.24,9.85,1.52,.4)
  box(iron,0,1.78,7.19,9.89,.064,.52)
  for n,x in enumerate([-4.29,-3.21,-2.13,-1.05,1.05,2.13,3.21,4.29],1):
   data['laundry']['machines'].append([round(cx+x,3),deck,round(cz+line,3)])
   box('215067',x,1.564,7.018,.56,.268,.04)
   label(f'{n:02}',cx+x,1.565,cz+6.984,.45,.2,0,'title')
  for j in [-1,1]:
   wallbox(wood,j*4,2.69,3,1,.868)
   box(white,j*4,.88,2.69,3.1,.12,1.093)
   for k in range(4):
    for h in range(3):box([teal,cream,'cb704e'][h],j*(3+k*.626),1.02+.134*h,2.69,.555,.123,.71)
  for i in range(3):chair(-5+i,1.187,pi)
  obst(-4,1.187,2.82,.6)
 if num==136:
  for j in [-1,1]:
   for k in [1.361,5.369]:
    x=j*4.02
    for u in [-1,1]:
     cyl(brass,x+u*1.649,1.19,k,.033,2.34)
     cyl(iron,x+u*1.649,.083,k,.253,.086)
    box(brass,x,2.349,k,3.36,.052,.059)
    for i in range(4):put('Linho '+str(i),cx+x-1.183+i*.779,cz+k,y=2.31,group=name)
    obst(x,k,3.35,.688)
  wallbox(oak,0,6.58,2.777,.816,1.03)
  box(cream,0,1.044,6.58,2.86,.083,.94)
  for u in [-.72,.38]:
   for k in range(3):box([teal,cream,'b85336'][k],u,1.145+k*.103,6.58,.70,.102,.52)
  path('ba836es',0,3.62,4.88,4.22,.056)
 mesh(name);put(name,cx,cz,group=name)
