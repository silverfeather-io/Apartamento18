# Variantes de longa distância para a vista da torre. Os pivôs e as instâncias
# continuam sendo os de jardins.py. Não sobrepor as duas versões no .blend.
def distante(nome):
 chave=nome+' · panorama'
 mesh(chave,1)
 assets[nome]['distante']=assets.pop(chave)

for nome in ['Sibipiruna','Ipê-roxo','Ipê-amarelo','Pitangueira']:
 pal=[m.name for m in meshes[nome].materials if m.name.endswith('f')]
 assert len(pal)==3
 begin()
 tube(walnut,(0,0,0),(.11,4,.05),.24,.13,4)
 # As sete copas e a mesma disposição helicoidal da árvore próxima.
 for i in range(7):
  a=i*2.4;x,z=(1.75-i*.16)*cos(a),(1.75-i*.16)*sin(a)
  y=4.03+i*.42
  anel=[(x+1.75*cos(a+j*tau/6),y+.25*sin(j*2.7),z+1.77*sin(a+j*tau/6)) for j in range(6)]
  for j in range(6):
   face(pal[0],anel[j-1],anel[j],(x,y-1.44,z))
   face(pal[1+j%2],anel[j],anel[j-1],(x+.24,y+1.43,z+.12))
 distante(nome)
begin()
tube('805938',(0,0,0),(0,7.9,0),.21,.15,5)
for j in range(15):
 orient(0,0,j*2.4)
 h=7.8+j%3*.23
 cor=['548836f','80a532f','356636f'][j%3]
 for lado in [-1,1]:
  ponta=(0,5.95+j%5*.52,3.36)
  face(cor,(0,h,0),(0,h+.84,1.45),(lado*.49,h+.53,1.54))
  face(cor,(0,h+.84,1.45),ponta,(lado*.49,h+.53,1.54))
distante('Palmeira')
begin()
tube(iron,(0,0,0),(0,6.53,0),.152,.08,4)
tube(iron,(0,6.44,0),(0,6.9,-.83),.066,n=3)
box(light,0,6.93,-1.16,.37,.108,1.05)
distante('Luminária')
