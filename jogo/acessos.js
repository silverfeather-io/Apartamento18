'use strict'
// X cresce na descida da escadaria. Z local aponta para a rua, inclusive no lado do parque.
function construirAcessos(sim,rua,sub,{group,box,piece,sign,interior,geos}){
 const H=-horizonte.metro.mezanino,P=-horizonte.metro.plataforma
 const luz=new T.MeshBasicMaterial({color:0xffe9b6})
 const latão=0xb47a3a,verde=0x124848,azulejo=0xe5d6bb
 // Os três trechos se encontram dentro do cotovelo. Tesselamos a união sem pisos repetidos.
 function galeria(g,r){
  const {b,h,v,curva:c,min,max}=r
  const ret=[[b,c,b+3.1,v+1.3],[min,c-1.55,max,c+1.55],[-1.6,9,1.6,c]]
  const pontos=i=>[...new Set(ret.flatMap(a=>[a[i],a[i+2]]).concat(i?[v-1.3]:[]))].sort((a,b)=>a-b)
  const xs=pontos(0),zs=pontos(1)
  const dentro=(x,z)=>ret.some(([a,b,u,v])=>a<x&&x<u&&b<z&&z<v)
  const cores=new Map()
  function placa(c,...args){
   const obj=box(g,c,...args)
   if(!cores.has(c))cores.set(c,new T.MeshBasicMaterial({color:c}))
   obj.material=cores.get(c)
  }
  function parede(x,z,w,d){
   placa(0xb4b7a4,x,1.7,z,w,3.4,d)
   placa(0x22544f,x,.46,z,w+.009,.92,d+.01)
   placa(latão,x,1,z,w+.018,.042,d+.02)
   placa(0x39615a,x,3.12,z,w+.018,.37,d+.02)
  }
  for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
   const x=(xs[i]+xs[i-1])/2,z=(zs[j]+zs[j-1])/2,w=xs[i]-xs[i-1],d=zs[j]-zs[j-1]
   if(!dentro(x,z))continue
   placa(0x827c6e,x,-.1,z,w,.2,d)
   placa(0x50635b,x,3.44,z,w,.08,d)
   for(const s of [-1,1]){
    const a=x+s*w/2,k=z+s*d/2
    if(!dentro(a+s*.01,z)&&!(Math.abs(a-b)<.001&&z>v-1.3))parede(a+s*.054,z,.108,d)
    if(!dentro(x,k+s*.01)&&k>9.001)parede(x,k+s*.054,w,.108)
   }
  }
  // Caminho de latão, arandelas e placas nos dois sentidos.
  for(let z=10;z<c;z+=2.5)placa(0xffdf9d,0,3.36,z,1.16,.08,.24)
  for(let x=min+1;x<max;x+=3)placa(0xffdf9d,x,3.36,c,.26,.08,1.06)
  placa(0xffdf9d,h,3.36,v,1.26,.08,.23)
  placa(0xebbb69,0,.008,(c+9)/2,.105,.016,c-9)
  placa(0xebbb69,h,.008,(v+c)/2,.105,.016,v-c)
  placa(0xebbb69,h/2,.008,c,Math.abs(h)-.1,.015,.103)
  if(Math.abs(h)>2){
   sign(g,h,2.37,c-1.48,2.02,.42,0,()=>tr('Mezanino')+'   '+(r.s>0?'←':'→'))
   sign(g,0,2.37,c+1.47,2.02,.42,pi,()=>tr('Saída')+'   '+(r.s>0?'←':'→'))
  }
  sign(g,0,2.91,9.11,2.98,.48,0,()=>tr('Mezanino')+'   /   '+tr('Catraca'))
  sign(g,0,2.91,9.04,2.98,.48,pi,()=>tr('Rua')+'   ↑')
 }
 function rolantes(g){
  const matriz=new T.Matrix4()
  const degraus=new T.InstancedMesh(geos.get('Degrau'),interior,120)
  degraus.instanceMatrix.setUsage(T.DynamicDrawUsage);degraus.frustumCulled=false;g.add(degraus)
  const inclinado=group(g,-19.8,(H+P)/2,-1.92)
  inclinado.rotation.z=Math.atan(1/1.8)
  const len=Math.hypot(21.6,12)
  box(inclinado,verde,0,-.37,0,len,.38,3.22)
  for(const z of [-1.58,0,1.58]){
   box(inclinado,0x64817b,.32,.35,z,len,.98,.173)
   box(inclinado,0x1c302e,.49,.85,z,len,.1,.188)
   box(inclinado,latão,.43,.73,z,len,.035,.19)
  }
  for(const s of [-1,1]){
   const z=-1.92+s*1.67
   box(g,azulejo,-17.94,H-.98,z,17.9,11.45,.1)
   for(let k=0;k<7;k++){
    const x=-10-k*2,y=H+(x+9)/1.8
    box(g,verde,x,y+2.05,z-s*.066,1.8,.3,.07)
    box(g,0xffe0b4,x,y+2.05,z-s*.115,1.56,.104,.04).material=luz
   }
  }
  box(g,verde,-8.94,H+3.67,-1.92,.094,2.27,3.34)
  box(inclinado,0x294544,4.21,3.51,0,20.26,.24,3.32)
  for(let i=0;i<7;i++)box(inclinado,0xffffff,12.25-2.65*i,3.346,0,.24,.09,2.48).material=luz
  // Guarda-corpo sob o último lance, acima do piso da ilha.
  piece(g,'Saia',-30.6,P,-1.92)
  for(const d of [-1,1]){
   const v=-1.92-d*.8
   sign(g,-8.88,H+2.77,v,1.49,.43,pi/2,()=>d>0?'↓  '+tr('Plataforma'):'×')
   sign(g,-30.69,P+2.77,v,1.49,.43,-pi/2,()=>d<0?'↑  '+tr('Mezanino'):'×')
   for(const x of [-30.65,-8.82])box(g,latão,x,(x<-20?P:H)+.012,v,.09,.022,1.44)
  }
  return ()=>{
   for(let j=0;j<120;j++){
    const d=j<60?1:-1,r=(j%60)*.36+(.36+d*sim.tempo*1.35%.36)%.36
    degraus.setMatrixAt(j,matriz.makeTranslation(-9-r,H-r/1.8,-1.92-d*.8))
   }
   degraus.instanceMatrix.needsUpdate=true
  }
 }
 const estacoes=horizonte.estacoes.map((e,i)=>{
  const r=sim.acessos[i],g=group(rua,e.x,0,e.z),hall=group(g,0,H)
  g.scale.z=r.s
  piece(g,'Escadaria',(r.a+r.b)/2,0,r.v)
  const marca=group(g,r.a+.45,0,r.v+1.31)
  box(marca,verde,0,1.5,0,.12,3,.12)
  box(marca,verde,0,2.73,0,.174,.85,2.38)
  for(const s of [-1,1])sign(marca,s*.098,2.73,0,2.35,.8,s*pi/2,()=>tr('Metrô')+'   ↓\n'+sim.nome(i))
  sign(g,r.b-.074,.79,r.v,2.44,.46,-pi/2,()=>tr('Mezanino')+'  ↓')
  galeria(hall,r)
  piece(hall,'Mezanino')
  const rotors=[-3,-1,1].map(x=>piece(hall,'Catraca',x+.27,.76,.86))
  sign(hall,-6.3,2.97,3.97,4.76,.585,0,()=>tr('Guichê')+'   /   '+tr('Acesso livre'))
  sign(hall,0,3.15,.954,6.37,.7,0,()=>sim.nome(i)+'    ·    '+tr('Plataforma')+'  ↓')
  sign(hall,0,3.15,.766,6.37,.7,pi,()=>sim.nome(i)+'    ·    '+tr('Saída')+'  ↑')
  sign(hall,4.78,2.65,.86,1.62,.41,0,()=>tr('Acesso livre')+'  ↑')
  sign(hall,0,2.42,-8.82,4.23,.61,0,()=>(r.s>0?'←':'→')+'    '+tr('Escada rolante')+'    /    '+tr('Plataforma'))
  const fundo=group(g)
  const esc=rolantes(fundo)
  return subterraneo=>{
   const ativo=i===sim.estacao
   const cena=ativo&&subterraneo?sub:rua
   if(g.parent!==cena)cena.add(g)
   g.visible=ativo||!subterraneo&&Math.hypot(cam.position.x-e.x,cam.position.z-e.z)<220
   if(!g.visible)return
   hall.visible=ativo&&sim.area!=='rua'||Math.abs(cam.position.x-e.entrada[0])<24
   fundo.visible=ativo&&hall.visible
   if(fundo.visible)esc()
   rotors.forEach((o,j)=>o.rotation.x=sim.giros[i][j].angulo)
  }
 })
 return ()=>{
  const i=sim.estacao
  const subsolo=sim.area!=='rua'&&(sim.area!=='escada'||Math.abs(cam.position.z-horizonte.estacoes[i].z)<sim.acessos[i].curva-1)
  for(const atualizar of estacoes)atualizar(subsolo)
  return subsolo
 }
}
