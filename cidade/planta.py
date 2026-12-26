# Partição exata da união dos retângulos. Asfalto, marcações e placas usam a mesma topologia.
roads=[(v['nome'],*[round(t,3) for t in v['retangulo_xz_m']]) for v in city['vias']]
xs=sorted({round(a,3) for _,x,z,w,d in roads for a in (x,x+w)})
zs=sorted({round(a,3) for _,x,z,w,d in roads for a in (z,z+d)})
def inside(x,z):return any(a<x<a+w and b<z<b+d for _,a,b,w,d in roads)
begin()
for a,b in zip(xs,xs[1:]):
 for u,v in zip(zs,zs[1:]):
  x,z=(a+b)/2,(u+v)/2
  if inside(x,z):path('56595cr',x,z,b-a,v-u,0)
# Cada célula de asfalto existe uma única vez. A planta já cobre o restante
# com quadras e parque. Não exportar um segundo piso sob as vias.
mesh('Rede viária');put('Rede viária',0,0,group='Infraestrutura')
begin()
profile(0,0,0,[(0,.097,grey),(.15,.097,iron),(.2,.0375,grey),(2.8,.0375,grey),(2.845,.014,grey)])
for a,y in [(0,2.62),(pi/2,2.21)]:
 orient(0,0,a);box('10418d',.49,y,0,.9,.36,.025)
 for h in [-.112,.112]:cyl(iron,0,y+h,0,.052,.032)
mesh('Placas',2)
def sign(x,z,hor,vert):
 put('Placas',x,z);block(x,z,.1,.1,'pole')
 for a,n,h in [(0,hor,2.62),(pi/2,vert,2.21)]:
  for i in [-1,1]:
   label(n,x+.49*cos(a)-i*.014*sin(a),h,z-.49*sin(a)-i*.014*cos(a),.9,.36,a+(pi if i>0 else 0),'street')
 data['crossings'].append([x,z,hor,vert])
begin()
for n,x,z,w,d in roads:
 vert=w<d or (w==d and n in ['Rua do Jardim','Rua das Oficinas'])
 if (n in ['Rua do Jardim','Rua das Oficinas'] and d==10):continue
 small=min(w,d);length=max(w,d)
 if small<10:continue
 for j in range(int(length/5)):
  a,b=(x+w/2,z+2+j*5) if vert else (x+2+j*5,z+d/2)
  if any((name!=n and (ww<hh)!=vert and xx-6<a<xx+ww+6 and zz-6<b<zz+hh+6) for name,xx,zz,ww,hh in roads):continue
  orient(a,b,pi/2 if vert else 0)

  for k in ([-7.5,7.5] if small==34 else [0]):
   path(white if small==34 else 'edbb64',0,k,2.35,.14,.018)
orient()
# Pares perpendiculares com extremidades comuns, inclusive entroncamentos da Vila.
for hn,u,v,l,t in roads:
 if l<=t or hn in ['Rua do Jardim','Rua das Oficinas']:continue
 for vn,x,z,w,d in roads:
  if w>=d or x>u+l+.01 or x+w<u-.01 or z>v+t+.01 or z+d<v-.01:continue
  if d<=10:continue
  options=[]
  for a,s in [(x,-1),(x+w,1)]:
   for b,k in [(v,-1),(v+t,1)]:
    px,pz=a+s*1.24,b+k*1.36
    if 0<px<1039 and 0<pz<467 and not inside(px,pz) and u-2<a<u+l+2 and z-2<b<z+d+2:
     options.append((px,pz))
  if not options:continue
  sign(*options[0],hn,vn)
  if len(options)==4:sign(*options[-1],hn,vn)
  for a in [x-2,x+w+2]:
   if u<a<u+l and t>=12:
    for j in range(1,int(t)):path(white,a,v+j,2.7,.46,.022)
  for b in [v-2,v+t+2]:
   if z<b<z+d and w>=12:
    for j in range(1,int(w)):path(white,x+j,b,.46,2.7,.022)
for a in [510.2]:
 for j in range(1,34):path(white,a,216.6+j,4,.48,.022)
# Canteiro central descontínuo, travessias livres
for i in range(9):
 x0=city['quadras']['origens_x'][i]
 for j in range(6):
  x=x0+8+15*j
  if abs(x-510.2)<6 or (i>=6 and abs(x-x0-46.65)<9):continue
  box('98a65av',x,.081,233.6,13,.19,3.6);tree(x,233.6,4,1.23)
  for s in [-1,1]:put('Helicônia',x+s*3,233.6,s=1.26)
mesh('Faixas',0,.001);put('Faixas',0,0,group='Infraestrutura')
furos=aberturas()
X=city['quadras']['origens_x'];Z=city['quadras']['origens_z']
begin()
for i,x in enumerate(X):
 for j,z in enumerate(Z):
  if 3<=i<=5 and j<2:continue
  plaza=next((name for code,name in city['pracas'] if code==f'{i},{j}'),None)
  rects=[(x,z,93.3,93.3)] if i<6 or plaza else [(x+a,z+b,40.65,42.65)for a in [0,52.65]for b in [0,50.65]]
  for a,b,w,d in rects:
   # Calçada recortada ao redor do gramado, sem placas empilhadas.
   for t in [2,d-2]:path('dfc5a8s',a+w/2,b+t,w,4,0,furos)
   for t in [2,w-2]:path('dfc5a8s',a+t,b+d/2,4,d-8,0,furos)
   path(grass,a+w/2,b+d/2,w-8,d-8,0,furos)
   for q in [a+w*.28,a+w*.72]:
    lamp(q,b+.85,0,True);lamp(q,b+d-.85,pi,True)
  cx=x+46.65;cz=z+46.65
  if plaza:
   path(walk,cx,cz,5,93.3,.027);path(walk,cx,cz,93.3,5,.028)
   path('e2ae76s',cx-19,cz-19,28,28,.024)
   for q in [-1,1]:
    bench(cx+q*6,cz,pi/2*q);lamp(cx+q*4,cz+5)
    for v in range(6):
     tree(cx+q*38,cz-33+13*v)
     tree(cx-31+13*v,cz+q*38)
   # Cachorródromo com portão aberto, saltos e slalom
   for a,b,u,v in [(5,5,17,5),(20,5,33,5),(33,5,33,33),(33,33,5,33),(5,33,5,5)]:
    fence(cx+a,cz+b,cx+u,cz+v);block(cx+(a+u)/2,cz+(b+v)/2,abs(a-u)+.2,abs(b-v)+.2)
   for v in range(6):
    cyl('e07a42',cx+12,.52,cz+10+3*v,.098,1);block(cx+12,cz+10+3*v,.2,.2)
   for v in [12,21]:
    for u in [20,23]:cyl(teal,cx+u,.48,cz+v,.11,.92)
    box(white,cx+21.5,.48,cz+v,3,.16,.15);block(cx+21.5,cz+v,3,.23)
   for a,b,s in [(-19,-6,'Parquinho'),(12,5,'Cachorródromo')]:
    box(teal,cx+a,1.24,cz+b,2.3,.47,.12);label(s,cx+a,1.24,cz+b-.066,2.22,.42)
    for u in [-.94,.94]:cyl(walnut,cx+a+u,.54,cz+b,.052,1.08)
    block(cx+a,cz+b,2.3,.14)
   for a in [-27,-21]:
    for b in [-25,-21]:tube(teal,(cx+a,0,cz+b),(cx+a,3.35,cz-23),.093)
   box('d55d31',cx-24,3.34,cz-23,6.42,.18,.19)
   for a in [-25.5,-22.5]:
    for u in [-.43,.43]:cyl(iron,cx+a+u,1.97,cz-23,.023,2.61)
    box('e5b142',cx+a,.65,cz-23,1.02,.11,.57)
   block(cx-24,cz-23,6.4,4)
   for a in [-14,-12]:
    cyl(wood,cx+a,1.25,cz-22,.09,2.5)
    tube('ba472a',(cx+a,2,cz-22),(cx+a,.25,cz-17),.14)
   for k in range(7):box(wood,cx-13,.3+k*.273,cz-22,2,.088,.25)
   for k in range(15):box('fea838',cx-13,1.91-k*.117,cz-21.82+k/3,2,.13,.36)
   block(cx-13,cz-19.5,2.25,5.6)
  elif i<6:
   for u in [-1,1]:
    for v in [-1,1]:
     tree(cx+u*7,cz+v*8);put('Helicônia',cx+u*8,cz+v*9)
    tree(cx+u*30,z+2.75);tree(cx+u*30,z+90.55)
   path(walk,cx,cz,82,3,.026)
   bench(cx-6,cz+3);lamp(cx+6,cz+3)
mesh('Quadras e praças',0,.001);put('Quadras e praças',0,0,group='Infraestrutura')
