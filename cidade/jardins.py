# Copas em camadas, galhos bifurcados e flores de ipê.
trees=['Sibipiruna','Ipê-roxo','Ipê-amarelo','Pitangueira']
for name,pal in zip(trees,[['385d35f','568437f','8eb341f'],['605136f','a75999f','ec91bdf'],['618038f','e89923f','ffd558f'],['214f40f','327948f','67a445f']]):
 begin()
 tube(walnut,(0,0,0),(.11,2.4,.05),.24,.155,10)
 for i in range(7):
  a=i*2.4;dx,dz=cos(a),sin(a);h=3.55+i*.42
  p=(dx*1.1,h-.78,dz*1.1);q=(dx*(1.75-i*.16),h,dz*(1.75-i*.16))
  tube('65412b',(.1,1.68+i*.105,0),p,.127,.072,7);tube('704935',p,q,.085,.038,6)
  blob(pal[0],*q,1.57,1.04,1.46,6)
  blob(pal[1],q[0],h+.48,q[2],1.67,1.23,1.7,7)
  for j in [-1,1]:blob(pal[2],q[0]+j*.74,h+1.1,q[2]+.47*j,.97,.75,1.12,5)
 mesh(name,1)
begin()
for i in range(13):
 cyl('936849' if i%2 else '805938',0,.32+i*.61,0,.21-i*.005,.62,9,.186-i*.005)
for j in range(15):
 a=j*2.4;orient(0,0,a)
 h=7.8+j%3*.23;tip=5.95+j%5*.52
 for i in range(7):
  def frond(t,side):
   return (side*.48*sin(t*pi),h+(tip-h)*t+1.15*sin(t*pi)-abs(side)*.23,3.36*t)
  t=i/7;u=(i+1)/7
  for side in [-1,1]:face(['548836f','80a532f','356636f'][j%3],frond(t,0),frond(u,0),frond(u,side),frond(t,side))
mesh('Palmeira',1)
begin()
for j in range(19):
 orient(0,0,j*2.4);h=r.uniform(.38,1.06);w=r.uniform(.28,.64)
 for side in [-1,1]:face(['358044f','82a52ef','5d973bf'][j%3],(0,0,0),(.118*side,h*.62,w*.5),(0,h,w),(0,h*.7,w*.48))
for j in range(5):
 x=r.uniform(-.28,.28)
 tube('447137',(x,.05,0),(x,.77,.18),.012,n=4);blob(['db583a','ffae34'][j%2],x,.77,.18,.11,.12,.11,5)
mesh('Helicônia',2)
begin()
for i in range(5):box(wood,0,.455,-.245+.113*i,1.92,.058,.1)
for i in range(4):box(oak,0,.605+.12*i,.24+i*.026,1.92,.099,.054)
for x in [-.73,.73]:
 for z in [-.2,.2]:
  tube(iron,(x,.025,z),(x,.44,z*.82),.041)
  cyl(iron,x,.04,z,.077,.045)
 box(iron,x,.398,0,.08,.074,.56)
 tube(iron,(x,.37,.25),(x,1.02,.366),.032)
 tube(iron,(x,.415,-.16),(x,.677,-.16),.023)
 box(iron,x,.68,.046,.052,.04,.47)
 for i in range(4):tube(brass,(x,.605+.12*i,.21+i*.026),(x,.605+.12*i,.20+i*.026),.013)
mesh('Banco',2)
begin()
profile(0,0,0,[(0,.19,iron),(.14,.19,iron),(.22,.116,iron),(.63,.094,brass),(.69,.101,iron),(3.27,.046,iron),(3.36,.2,light),(3.85,.29,iron),(3.89,.35,iron),(4.07,.064,brass),(4.18,.012,brass)],8)
for i in range(4):
 orient(0,0,i*pi/2);tube(iron,(0,3.34,.2),(0,3.89,.29),.021)
mesh('Lampião',2)
begin()
profile(0,0,0,[(0,.225,iron),(.18,.225,iron),(.44,.12,iron),(6.46,.069,brass),(6.56,.1,iron),(6.65,.05,iron)])
for i in range(6):
 tube(iron,(0,6.42+.52*sin(i*pi/12),-.79*i/6),(0,6.42+.52*sin((i+1)*pi/12),-.79*(i+1)/6),.051)
box(iron,0,6.93,-1.16,.37,.108,1.05);box(light,0,6.863,-1.16,.31,.046,.89)
mesh('Luminária',1)
def tree(x,z,i=None,s=1):
 if i==None:i=r.choice([0,0,0,1,2,3,3])
 put((trees+['Palmeira'])[i],x,z,r.random()*tau,s=s);block(x,z,.42*s,.42*s,'tree')
def bench(x,z,a=0):
 put('Banco',x,z,a);block(x,z,*((.68,1.94) if abs(sin(a))>.5 else (1.94,.68)))
def lamp(x,z,a=0,tall=False):
 put('Luminária' if tall else 'Lampião',x,z,a);block(x,z,.34,.34,'pole')
def fence(x1,z1,x2,z2,h=1):
 length=hypot(x2-x1,z2-z1);n=math.ceil(length/2.7)
 for j in range(n):
  x=x1+(x2-x1)*j/n;z=z1+(z2-z1)*j/n
  box(cream,x,h*.5,z,.18,h,.18);box(trim,x,h,z,.22,.065,.22)
 for k in [.27,.55,.91]:tube(iron,(x1,h*k,z1),(x2,h*k,z2),.032,n=6)
def lake(x,z,w,d,id):
 # Mesma linha poligonal para a margem, a grade e o teste de travessia.
 pts=[];begin()
 for j in range(88):
  a=j*tau/88;f=1+.072*sin(3*a)+.055*cos(7*a)+.034*sin(11*a)
  pts.append((w*f*cos(a),d*f*sin(a)))
 data['lakes'].append([[x+a,z+b] for a,b in pts])
 for j,(a,b) in enumerate(pts):
  u,v=pts[j-1]
  face(water,(0,.045,0),(a,.045,b),(u,.045,v))
  face(stone,(u,.057,v),(a,.057,b),(1.055*a,.057,1.055*b),(1.055*u,.057,1.055*v))
  fence(a,b,u,v)
  if j%3==0:
   blob('978672',a*.962,.12,b*.953,1.1,.66,1,6)
   for k in range(3):put('Helicônia',x+a*.973+k*.4,z+b*.977,s=1.46)
 mesh(id,0,.005);put(id,x,z)
park=city['parque']
for key in ['lago_principal','lago_menor']:
 l=park[key];lake(*l['centro_xz_m'],*l['raios_xz_m'],key)
def pond(x,z):
 for key in ['lago_principal','lago_menor']:
  l=park[key];a,b=l['centro_xz_m'];w,d=l['raios_xz_m']
  if hypot((x-a)/w,(z-b)/d)<1.15:return True
 return False
fx,fz=park['fonte']['centro_xz_m']
begin()
for radius,c,y in [(17,walk,.042),(14,'b47759',.05),(13.5,cream,.058),(7,stone,.064)]:
 cyl(c,0,y-.08,0,radius,.16,64)
profile(0,0,0,[(.064,5.3,stone),(.18,5.3,cream),(.25,5.09,stone),(.58,5.09,cream),(.64,5.18,cream),(.71,5.18,water),(.718,4.86,cream)],64)
for i in range(12):
 a=tau*i/12;cyl(brass,cos(a)*3,.75,sin(a)*3,.128,.1)
profile(0,.72,0,[(0,.96,cream),(.22,.86,stone),(.45,.43,cream),(1.02,.24,cream),(1.32,1.53,brass),(1.41,1.55,water),(1.42,1.48,brass)],36)
mesh('Chafariz');put('Chafariz',fx,fz);block(fx,fz,10.55,10.55,'oval')
for i in range(8):
 a=i*tau/8+.32;bench(fx+sin(a)*10,fz+cos(a)*10,a)
 lamp(fx+sin(a)*15,fz+cos(a)*15)
# Parque e caminhos. Pista acompanha as curvas do passeio.
begin()
def loop(inset,width,c,y,dash=False):
 pts=[]
 for cx,cz,ang in [(28,28,pi),(291.9,28,1.5*pi),(291.9,178.6,0),(28,178.6,.5*pi)]:
  for j in range(13):
   a=ang+j*pi/24;pts.append([(cx+cos(a)*(28-inset+k),y,cz+sin(a)*(28-inset+k))for k in [-width/2,width/2]])
 for j,(p,q) in enumerate(pts):
  u,v=pts[j-1];n=math.ceil(math.dist(p,u)/4) if dash else 1
  for k in range(n):
   def mix(a,b,t):return tuple(i+(j-i)*t/n for i,j in zip(a,b))
   t=k+(.5 if dash else 1)
   face(c,mix(p,u,k),mix(q,v,k),mix(q,v,t),mix(p,u,t))
path(grass,159.95,103.3,319.9,206.6,.012,aberturas(359.9,10))
loop(9,5,walk,.034);loop(15,2.55,cream,.035);loop(15,2.2,'248983',.04);loop(15,.085,white,.048,True)
for x,z,w,d in [(39,103,78,5),(294,103,52,5),(150,182,6,50),(255,37,5,57)]:
 path(walk,x,z,w,d,.03)
# Trilha sinuosa sul e ligação com a fonte
trail=[(9,103),(48,103),(59,123),(85,146),(111,154),(150,157),(189,172),(229,178),(263,175),(288,160),(293,132),(286,103),(255,62)]
for (x,z),(a,b) in zip(trail,trail[1:]):
 orient((x+a)/2,(z+b)/2,-atan2(b-z,a-x));path(walk,0,0,hypot(x-a,z-b)+1.6,4,.029)
orient()
mesh('Parque',0,.001);put('Parque',359.9,10)
for i in range(14):
 for z,a in [(15,pi),(211,0)]:
  x=391+i*20
  if abs(x-510)<5 or abs(x-fx)<5:continue
  tree(x,z,4 if z>100 else None,1.1);lamp(x+6,z);bench(x-5,z,a)
for x,a in [(365,-pi/2),(675,pi/2)]:
 for z in range(39,197,18):
  if abs(z-113)>6:tree(x,z);bench(x,z+4,a);lamp(x,z-5)
def segdist(x,z,u,v):
 a,b=u;h,k=v[0]-a,v[1]-b;t=min(1,max(0,((x-a)*h+(z-b)*k)/(h*h+k*k)))
 return hypot(x-a-t*h,z-b-t*k)
planted=[]
for _ in range(600):
 x=r.uniform(382,658);z=r.uniform(31,195)
 if pond(x,z) or hypot(x-fx,z-fz)<19 or (abs(x-510)<6 and z>160) or (abs(x-fx)<6 and z<72):continue
 if min(segdist(x-359.9,z-10,p,q) for p,q in zip(trail,trail[1:]))<5:continue
 if min((hypot(x-a,z-b)for a,b in planted),default=42)<6:continue
 planted.append((x,z));tree(x,z,r.choice([0,0,1,2,3,4,4]),r.uniform(.73,1.44))
 for j in range(3):put('Helicônia',x+cos(j*2)*1.28,z+sin(j*2)*1.28,s=r.uniform(.7,1.6))
