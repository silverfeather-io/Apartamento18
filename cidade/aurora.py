section='Torre Aurora'
def aro(c,rad,y,h,w=.12,n=80):
 for j in range(n):
  a,b=j*tau/n,(j+1)*tau/n
  if rad==3.22 and abs((a+b)/2-pi)<.58:continue
  def pt(t,r,v):return (sin(t)*r,v,cos(t)*r)
  for r in [rad,rad-w]:face(c,pt(a,r,y),pt(a,r,y+h),pt(b,r,y+h),pt(b,r,y))
  for v in [y,y+h]:face(c,pt(a,rad,v),pt(a,rad-w,v),pt(b,rad-w,v),pt(b,rad,v))
def disco(c,r,y,h,n=80):cyl(c,0,y+h/2,0,r,h,n)
def shaft(c,r,y,h):
 for i in range(40):
  a=i*tau/40;b=(i+1)*tau/40
  face(c,(r*sin(a),y,r*cos(a)),(r*sin(b),y,r*cos(b)),(r*sin(b),y+h,r*cos(b)),(r*sin(a),y+h,r*cos(a)))
begin()
disco(enamel,2.78,0,180)
for j in range(24):
 a=tau*j/24
 if abs(a-pi)<.56:continue
 orient(0,0,a)
 # Costelas externas com pé largo e capitel curvo, seção afilada.
 def raio(y):return 3.18+1.75*math.exp(-y*.115)+11.7*math.exp((y-179)*.134)
 ys=[0,1,3,6,10,15,23,38,60,91,125,144,152]+list(range(156,180))
 for u,v in zip(ys,ys[1:]):
  r1,r2=raio(u),raio(v)
  for s in [-1,1]:
   face(cream,(s*.27,u,2.7),(s*.27,u,r1),(s*.27,v,r2),(s*.27,v,2.7))
  face(white,(-.27,u,r1),(.27,u,r1),(.27,v,r2),(-.27,v,r2))
  face(trim,(-.066,u,r1+.012),(.066,u,r1+.012),(.066,v,r2+.012),(-.066,v,r2+.012))
orient()
for y in [4,12,42,72,102,132,156,171]:aro(brass,3.22,y,.21)
for s in [-1,1]:
 for z in [-2.92,-5.6]:
  box(enamel,s*1.81,90,z,.26,180,.29)
  box(brass,s*1.81,90,z-.17,.064,180,.034)
 for y in range(5,178,6):box(trim,s*1.8,y,-4.25,.21,.09,2.5)
 box(iron,s*1.83,1.93,-5.81,.25,3.86,.49)
 box(brass,s*1.83,3.5,-5.81,.32,.21,.59)
 box(black,s*1.83,1.29,-6.08,.23,.43,.084)
 box(light,s*1.83,1.29,-6.13,.081,.11,.024)
 box(enamel,s*1.78,1.8,-4.32,.13,3.6,2.94)
box(enamel,0,3.47,-6.16,5.36,.94,1.12)
box(brass,0,3.98,-6.16,5.48,.11,1.22)
box(light,0,2.98,-6.16,4.82,.058,1.07)
for x in [-1.98,1.98]:
 for z in [-7.13,-9.5,-11.86]:
  cyl(enamel,x,.33,z,.079,.66)
  cyl(brass,x,.65,z,.083,.08)
  cyl(light,x,.71,z,.069,.05)
for j in range(9):
 box(tile,0,.008,-6.36-j*1.01,3.6,.016,1)
for x in [-2.8,2.8]:
 for z in [-7.2,-9.7]:pot(x,z,1.06)
piece('Fuste',60,0)
begin()
# Piso contínuo, três bandas e forro radial
# Tesselar entre a borda circular e o retângulo do poço, incluindo os quatro cantos.
def coroa(c,rad,y,h):
 angles=sorted(set([tau*i/80 for i in range(80)]+[atan2(dx,dz)%tau for dx in [-1.7,1.7] for dz in [-1.54,1.54]]))
 def borda(a,Y,externa):
  x,z=sin(a),cos(a)
  d=4.32*z+sqrt(rad*rad-(4.32*x)**2) if externa else 1/max(abs(x)/1.7,abs(z)/1.54)
  return (x*d,Y,z*d-4.32)
 for i,a in enumerate(angles):
  b=angles[i-1]
  for v in [y,y+h]:face(c,borda(a,v,0),borda(b,v,0),borda(b,v,1),borda(a,v,1))
  for k in [0,1]:face(c,borda(a,y,k),borda(b,y,k),borda(b,y+h,k),borda(a,y+h,k))
coroa(iron,18.06,-1.28,1.244)
coroa(tile,17.98,-.035,.035)
for y,radius,h,c in [(-1.32,18.09,.12,brass),(-.95,18.12,.18,teal),(-.38,18.11,.12,light),(-.14,18.13,.25,enamel),(4.7,18.39,.61,enamel),(5.3,18.36,.15,brass),(5.45,17.83,.69,teal)]:
 aro(c,radius,y,h,.35)
for r0,w,c in [(6.45,.24,teal),(6.56,.054,brass),(13.16,.15,brass),(16.74,.58,oak),(17.4,.06,brass)]:
 aro(c,r0,.002,.006,w)
disco(cream,18.3,4.74,.23)
disco(enamel,17.68,5.34,.85)
disco(iron,6.35,6.18,1.12)
disco(brass,.34,7.3,4)
disco(light,.39,11.27,.47)
disco(oak,6.71,4.43,.3)
for rad in [3.32,6.62,12.72,16.85]:
 aro(light,rad,4.36,.12,.15)
 aro(enamel,rad+.09,4.48,.25,.39)
for i in range(96):
 orient(0,0,(i+.94)*tau/96)
 box(wood,0,4.61,14.78,.24,.22,3.66)
 if i%2==0:
  box(iron,0,2.42,17.81,.076,4.84,.091)
  box(brass,0,1,17.73,.14,.095,.065)
 if i%6==0:pendant(0,3.9,14.45)
orient()
for h in [.24,1.09,4.35]:aro(iron,17.76,h,.032,.05)
aro(brass,17.77,1.125,.028,.093)
disco(enamel,2.77,0,4.45)
for y in [.11,2.98,3.99]:aro(brass,2.81,y,.11)
for i in range(30):
 a=tau*i/30;orient(0,0,a)
 box(wood,0,2.04,2.79,.12,3.65,.071)
orient()
for s in [-1,1]:
 box(enamel,1.79*s,2.17,-4.3,.17,4.34,2.97)
 box(iron,s*1.83,2.21,-5.79,.24,4.42,.4)
 box(brass,s*1.83,2.91,-5.79,.25,.14,.48)
 box(light,s*1.83,1.32,-6.016,.08,.08,.06)
mould(0,3.42,-5.86,3.55,.84)
box(enamel,0,4,-5.76,3.55,.51,.26)
# Café e restaurante, balcões com borda de latão, vitrines, louças, máquinas e luminárias.
for s in [-1,1]:
 orient(8.25*s,.3,pi)
 for z in [-1.55,1.65]:
  box(enamel,0,.52,z,5,1.04,.95)
  for j in range(61):box(teal,j*.08-2.4,.52,z+.482,.041,.94,.047)
  box(brass,0,.99,z+.51,4.98,.042,.047)
  box(oak,0,1.096,z,5.07,.115,1.11)
  box(light,0,1.047,z+.55,4.9,.024,.018)
 for x in [-2.33,2.33]:
  cyl(iron,x,2.22,1.67,.054,2.23)
  cyl(brass,x,2.22,-1.97,.062,2.23)
 for y in [1.44,2.13,2.82]:
  box(walnut,0,y,-1.89,4.67,.079,.42)
  for i in range(14):
   x=-2.04+i*.31
   if s<0:
    cyl([white,teal,cream][i%3],x,y+.14,-1.89,.094,.2,12,.112)
    cyl(walnut,x,y+.246,-1.89,.096,.021)
   else:
    cyl([teal,wood,iron][i%3],x,y+.23,-1.87,.093,.36,10,.065)
    cyl(trim,x,y+.45,-1.87,.033,.102)
    cyl(cream,x,y+.19,-1.87,.095,.14)
 mould(0,3.22,1.74,4.97,.67)
 for x in [-1.98,0,1.98]:pendant(x,3.84,.56)
 for i in range(6):
  x=-1.97+.38*i
  cyl(white,x,1.178,1.74,.164,.039)
  if s>0:cyl(alloy,x,1.27,1.74,.157,.131,16,.065)
  else:
   cyl(cream,x,1.25,1.74,.083,.132,12,.096)
   cyl(walnut,x,1.319,1.74,.084,.008)
 if s<0:
  box(iron,1.41,1.53,1.51,1.29,.75,.72)
  box(alloy,1.41,1.77,1.85,1.32,.29,.16)
  for x in [1.06,1.41,1.76]:
   box(black,x,1.51,1.89,.12,.28,.12)
   box(light,x,1.79,1.94,.073,.033,.013)
 else:
  for j in range(4):box([wood,oak][j%2],1.31,1.19+j*.054,1.75,1.19,.051,.61)
for a in [.38,.92,1.42,1.8,2.22,2.75,-.38,-.92,-1.42,-1.8,-2.22,-2.75]:
 x,z=11.62*sin(a),11.62*cos(a)
 orient(x,z,a)
 cyl(enamel,0,.044,0,.46,.07,24)
 cyl(brass,0,.42,0,.067,.79)
 cyl(walnut,0,.8,0,.806,.091,32)
 cyl(oak,0,.86,0,.81,.046,32)
 cyl(teal,0,1.024,0,.1,.28,16,.065)
 for j in [-1,0,1]:
  tube(leaf,(0,1.11,0),(.14*j,1.47,.07*j),.013)
  blob('fb9451',.14*j,1.48,.07*j,.066,.11,.05,n=5)
 for s in [-1,1]:
  for dx in [-.235,.235]:
   for dz in [-.21,.21]:cyl(walnut,s*1.16+dx,.24,dz,.038,.48)
  box(oak,s*1.16,.49,0,.62,.09,.59)
  box(teal,s*1.16,.558,0,.59,.071,.55)
  box(iron,s*1.428,.806,0,.084,.61,.59)
  box(brass,s*1.428,1.112,0,.087,.033,.6)
  cyl(white,s*.49,.899,0,.195,.024,18)
  cyl(glass,s*.37,1.003,.29,.076,.21)
  for dz in [-.249,.249]:box(alloy,s*.49,.895,dz,.255,.019,.032)
for a in [.06,pi/2,-pi/2,pi]:
 orient(0,0,a);pot(0,15.92,1.65)
piece('Mirante',60,0,180)
begin()
shaft('90c5c5',17.795,.13,4.55)
piece('Vidro circular',60,0,180)
begin()
box(iron,0,-.14,0,3.32,.205,2.94)
box(tile,0,-.019,0,3.32,.038,3.06)
box(teal,0,2.91,0,3.38,.22,2.99)
cyl(light,0,2.78,0,.81,.063,32)
for i in [-1,1]:
 for s in [-1,1]:cyl(brass,1.52*i,1.4,1.32*s,.055,2.8)
 for y in [.22,.99,2.63]:box(enamel,1.55*i,y,0,.132,.12,2.84)
 box(brass,i*1.4,1.01,0,.061,.061,2.71)
box(walnut,0,1.42,1.4,3.12,2.84,.086)
box(iron,1.113,1.11,1.308,.24,.47,.05)
for j in [-1,1]:tube(light,(1.113,1.11+j*.083,1.25),(1.113,1.11+j*.083,1.29),.045)
box(brass,0,.007,-1.495,3.28,.012,.046)
box(enamel,0,1.52,1.34,2.38,1.17,.05)
piece('Panorâmico',60,-4.32)
begin()
for x in [-.71,.71]:box(enamel,x,1.41,0,.065,2.82,.075)
for y in [.12,.93,2.69]:box(brass,0,y,0,1.42,.052,.066)
piece('Porta panorâmica',60.75,-5.72)
