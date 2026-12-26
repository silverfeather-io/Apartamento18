'use strict'
async function cenografia(sim,rua,unpack,externo,{luzSubsolo,focoSubsolo}){
 const {estacoes,metro:m}=horizonte,L=m.trecho,via=sim.linha.via
 const geos=new Map(await Promise.all(Object.entries(pecas).map(async([k,o])=>[k,await unpack(o)])))
 const sub=new T.Scene(),tuneis=new T.Group()
 sub.background=new T.Color(0x151d21);sub.fog=new T.Fog(0x151d21,42,120)
 sub.add(tuneis,focoSubsolo,luzSubsolo)
 const interior=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 interior.onBeforeCompile=s=>{
  s.vertexShader='attribute float layer; varying float kind; varying vec3 local; varying float horizontal;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   local=position;kind=layer;horizontal=abs(normal.y);
  `)
  s.fragmentShader='varying float kind; varying vec3 local; varying float horizontal;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=local;
   if(kind==5.){
    vec2 q=horizontal>.97?p.xz:vec2(p.x+p.z,p.y)*vec2(2.5,5.);
    vec2 grid=abs(fract(q+.5)-.5)/max(fwidth(q),vec2(.0001));
    diffuseColor.rgb*=.95-.23*(1.-smoothstep(.18,1.,min(grid.x,grid.y)))+.04*sin(floor(q.x)*67.+floor(q.y)*32.);
   }
   if(kind==2.)totalEmissiveRadiance+=vec3(2.6,1.85,.94);
   vec2 pool=mod(p.xz+vec2(2.5,1.75),vec2(7.,3.5))-vec2(3.5,1.75);
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(.6,.34,.13)*(.28+1./(1.+dot(pool,pool)));
   if(kind==4.)diffuseColor.rgb*=.94+.06*sin(p.y*90.+sin(p.x*4.));
  `)
 }
 const cube=new T.BoxGeometry(),tints=new Map(),signs=[]
 function mesh(parent,geo,mat,x=0,y=0,z=0,a=0){
  const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);obj.rotation.y=a;parent.add(obj);return obj
 }
 function group(parent,x=0,y=0,z=0,a=0){
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);g.rotation.y=a;return g
 }
 function piece(parent,k,x=0,y=0,z=0,a=0,mat=interior){return mesh(parent,geos.get(k),mat,x,y,z,a)}
 function box(parent,c,x,y,z,w,h,d,a=0){
  if(!tints.has(c))tints.set(c,new T.MeshLambertMaterial({color:c}))
  const b=mesh(parent,cube,tints.get(c),x,y,z,a);b.scale.set(w,h,d);return b
 }
 function sign(parent,x,y,z,w,h,a,label,dynamic=false,accent=false){
  const cv=document.createElement('canvas'),g=cv.getContext('2d')
  cv.width=768;cv.height=Math.round(768*h/w)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const plane=mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z,a)
  for(let o=parent;o;o=o.parent)if(o.scale.z<0)plane.scale.x*=-1
  let last=''
  function refresh(){
   const str=label()
   if(last===str)return
   last=str
   const lines=str.split('\n'),H=cv.height,W=cv.width
   g.fillStyle=dynamic?'#0c191b':'#103737';g.fillRect(0,0,W,H)
   g.strokeStyle=accent?'#79ddd6':'#e7b469';g.lineWidth=4;g.strokeRect(5,5,W-10,H-10)
   g.textAlign='center';g.textBaseline='middle'
   lines.forEach((l,i)=>{
    g.fillStyle=i?'#ffbb57':'#fff2d2'
    g.font=(i?'bold ':'600 ')+Math.floor(H*(lines.length>1?.64/lines.length:.6))+'px '+(i?'monospace':'Arial')
    nativeFillText.call(g,l,W/2,(i+.53)*H/lines.length,W-38)
   })
   map.needsUpdate=true
  }
  signs.push({refresh,dynamic,plane});refresh()
 }
 const faixa=group(tuneis,0,-m.plataforma,0)
 const time=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
 function aviso(i,s){
  const terminal=i===0&&s<0||i===2&&s>0
  const titulo=tr('Via')+' '+(s<0?'A':'B')+'    '+(terminal?tr('Fim da linha'):tr('Destino')+'   '+(s<0?'Mirante':'Acácias'))
  const {trem,aqui,segundos}=sim.linha.painel(i,s)
  return titulo+'\n'+trem.id+'  '+(aqui||trem.retido?tr(trem.estado):tr('Próximo trem')+'  '+time(Math.ceil(segundos)))
 }
 for(let i=0;i<3;i++){
  const g=group(faixa,i*L)
  piece(g,'Ilha').scale.z=sim.acessos[i].s
  for(const s of [-1,1]){
   for(const centro of [-(m.carro+m.engate),0,m.carro+m.engate])for(const u of [-5.25,5.25]){
    if(s===-sim.acessos[i].s&&centro+u< -22)continue
    for(const k of [-1,1])box(g,0xffeabc,centro+u+.58*k,.013,2.84*s,.118,.014,.36)
    for(const k of [-1,1])box(g,0x267573,centro+u+.117*k,.014,2.84*s,.326,.013,.083,s*k*.58)
   }
   for(const x of [-32,-7,20]){
    box(g,0x0d3736,x-.006,4.16,s*2.32,.055,1.12,.065)
    sign(g,x,3.45,2.32*s,1.55,.36,pi/2,()=>tr('Saída')+'   ↑')
    sign(g,x-.012,3.45,2.32*s,1.55,.36,-pi/2,()=>tr('Plataforma'))
   }
  }

  for(const s of [-1,1]){
   for(let j=-37.5;j<37;j+=3)piece(g,'Tátil',j,.019,s*3.54)
   for(const x of [-24,0,24]){
    sign(g,x,2.08,7.53*s,5.7,.86,s<0?0:pi,()=>sim.nome(i))
    // Placa dupla, de frente para a fila e para quem se aproxima ao longo da ilha.
    if(s===-sim.acessos[i].s&&x===-24)continue
    box(g,0x14302f,x,3.18,s*3.35,5.3,1.06,.14)
    for(const u of [-2,2])box(g,0x283939,x+u,4.22,s*3.35,.049,1.16,.049)
    sign(g,x,3.18,s*3.263,5.21,.97,s<0?0:pi,()=>aviso(i,s),true,s>0)
    sign(g,x,3.18,s*3.437,5.2,.96,s>0?0:pi,()=>sim.nome(i))
   }
   for(const x of [-16,12]){
    if(x<0&&s===-sim.acessos[i].s)continue
    box(g,0x142729,x,3.25,s*2.45,.126,.91,2.48)
    box(g,0x1b3836,x,4.12,s*2.45,.055,1.2,.06)
    for(const a of [-1,1])sign(g,x+a*.07,3.25,s*2.45,2.42,.85,a*pi/2,()=>aviso(i,s),true,s>0)
   }
  }
 }
 // Túnel contínuo. Só os módulos próximos à câmera são desenhados.
 const ponta=m.escape+44
 const trilhos=group(faixa)
 for(const s of [-1,1]){
  box(trilhos,0x242628,L,-1.31,s*via,L*2+ponta*2,.18,4.12)
  for(const k of [-.79,.79])box(trilhos,0x76726e,L,-1.14,s*via+k,L*2+ponta*2,.13,.12)
 }
 const pontos=[]
 for(const [origem,s] of [[0,-1],[L*2,1]]){
  const g=group(faixa,origem)
  for(const k of [-.79,.79])for(let i=0;i<40;i++){
   const u=m.inicioChave+(m.fimChave-m.inicioChave)*i/40,v=u+(m.fimChave-m.inicioChave)/40
   const z=x=>s*via*(1-2*sim.linha.curva(x))+k
   box(g,0x928d82,s*(u+v)/2,-1.125,(z(u)+z(v))/2,Math.hypot(v-u,z(v)-z(u))+.003,.11,.12,Math.atan(-(z(v)-z(u))/(s*(v-u))))
  }
  pontos.push(box(g,0xfcb444,s*m.fimChave,-1.04,s*via,5,.05,.1))
 }
 // Um trecho de serviço por vez ao redor do passageiro.
 const segmentos=[]
 const acessoLuz=new T.MeshBasicMaterial({color:0xffde95})
 const marcas=new T.MeshBasicMaterial({color:0xf6c259})
 const azul=new T.MeshBasicMaterial({color:0x69bebb})
 const tremLuz=new T.PointLight(0xffbd70,0,6.5)
 sub.add(tremLuz)
 for(let i=-ponta;i<L*2+ponta;i+=20){
  const centro=i+10
  if(Math.abs(centro-Math.round(centro/L)*L)<37.5)continue
  const bloco=group(faixa,centro)
  segmentos.push(bloco)
  const cor=i%140===0?0x385256:i%60===0?0x48453e:0x36383d
  box(bloco,cor,0,4.82,0,20,.26,16)
  for(const s of [-1,1]){
   box(bloco,cor,0,1.75,7.82*s,20,6.6,.31)
   for(const h of [.24,2.6,2.8])box(bloco,0x151d23,0,h,7.56*s,20,.09,.09)
   for(const x of [-8,-4,0,4,8])box(bloco,0x192326,x,1.76,7.44*s,.21,6.2,.2)
   box(bloco,0x171f20,2,2.02,7.45*s,3,.34,.18)
   const lamp=box(bloco,0xffcc88,2,2.02,7.32*s,2.84,.21,.08)
   lamp.material=acessoLuz
   // Galerias de serviço e balizas em ritmos diferentes ao longo dos trechos.
   if(i%80===0){
    box(bloco,0x29423e,-3,.59,s*7.31,4.15,3.13,.23)
    for(const dx of [-1,1])box(bloco,0xc1cca4,-3+dx,.88,s*7.13,1.84,2.55,.12)
    box(bloco,0xffffff,-3,2.34,s*7.17,3.8,.096,.22).material=i<L?azul:marcas
   }
   if(i%100===0)for(let k=0;k<3;k++)box(bloco,0xffcc88,6+.69*k,1.68,s*7.27,.18,1.77,.12).material=i%300===0?marcas:azul
  }
 }
 const janela=new T.MeshPhongMaterial({color:0x80b6b7,transparent:true,opacity:.09,depthWrite:false,side:T.DoubleSide})
 const composicoes=sim.linha.trens.map(t=>t.carros.map((_,idx)=>{
  const root=group(faixa),folhas=[]
  piece(root,'Carro')
  for(const s of [-1,1]){
   const parede=group(root,s*8.87,0,0,-s*pi/2)
   sign(parede,0,2.392,.104,2.32,.296,0,()=>destinoTrem(t,sim.linha),true)
   if(idx===0&&s<0||idx===2&&s>0){
   box(parede,0x132e2f,0,1.17,0,1.28,2.34,.061)
   box(parede,0x879494,0,1.15,.043,1.17,2.25,.054)
   box(parede,0x182c34,0,1.57,.088,.95,.98,.04)
   box(parede,0xe09f57,.44,.86,.12,.086,.36,.046)
   for(const k of [-1,1])box(parede,0xdaab64,k*.85,1.21,0,.04,2.42,.055)

   sign(parede,0,1.56,.114,.87,.75,0,()=>estacoes.map(({id,nome})=>id+'   '+nome).join('\n'))
   }
   for(const [x,w] of [[-7.5,3],[0,9],[7.5,3]])box(root,0x45676a,x,1.68,s*1.44,w,.95,.01).material=janela
  }
  if(idx!==1)piece(root,'Cabine',idx?9:-9,0,0,idx?0:pi)
  for(const s of [-1,1])for(const u of [-5.25,5.25])for(const k of [-1,1]){
   const obj=piece(root,'Folha',0,0,s*1.52,k===1?pi:0)
   box(obj,0x45676a,0,1.665,0,.71,.89,.01).material=janela
   folhas.push({obj,s,u,k})
  }
  for(const s of [-1,1])sign(root,0,2.365,s*1.516,2.47,.31,s>0?0:pi,()=>t.id+'  /  '+(t.cabine>0?'Acácias':'Mirante'),true)
  return {root,folhas}
 }))
 // Sanfona deformável, sem tampa ou piso sobreposto nas extremidades dos carros.
 const conexoes=sim.linha.trens.map(t=>[-9.25,9.25].map(x=>{
  const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(24),3)
  geo.setAttribute('position',pos)
  geo.setIndex([0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7])
  const o=mesh(faixa,geo,new T.MeshBasicMaterial({color:0x344641,side:T.DoubleSide}))
  o.frustumCulled=false
  return centro=>{
   o.visible=Math.abs(t.x+x-centro)<140
   if(!o.visible)return
   for(let i=0;i<8;i++){
    const p=pontoTrem(t,x+(i<4?-.25:.25),[0,3].includes(i%4)?-.687:.687)
    pos.setXYZ(i,p.x,i%4<2?0:2.288,p.z)
   }
   pos.needsUpdate=true
  }
 }))
 function animar(){
  const centro=cam.position.x-sim.ancora()
  faixa.position.set(sim.ancora(),-m.plataforma,estacoes[sim.estacao].z)
  tremLuz.intensity=0
  if(sim.passageiro){
   const t=sim.passageiro.trem
   tremLuz.position.set(cam.position.x,1.92-m.plataforma,faixa.position.z+Math.sign(t.z)*7.1)
   tremLuz.intensity=4.2*Math.exp(-((centro-2-Math.round((centro-2)/20)*20)**2)/7)
  }
  for(const [i,t] of sim.linha.trens.entries()){
   for(const atualizar of conexoes[i])atualizar(centro)
   for(const [j,{root,folhas}] of composicoes[i].entries()){
    const c=t.carros[j]
    root.position.set(c.x,0,c.z);root.rotation.y=c.a;root.visible=Math.abs(c.x-centro)<145
    if(root.visible)for(const {obj,s,u,k}of folhas){
     const f=s*t.z<0?t.porta:0
     obj.position.x=u+k*(.375+.79*f);obj.position.z=s*(1.51+.094*Math.min(f*6,1))
    }
   }
  }
  for(const [i,o] of pontos.entries())o.rotation.y=sim.linha.chaves[i*2].desvio?.13:0
  for(const o of segmentos)o.visible=Math.abs(centro-o.position.x)<140
 }
 const tools={sign,piece,box,group,interior,externo,geos}
 const acessos=construirAcessos(sim,rua,sub,tools)
 const drawTower=sim.tower.build(rua,tools)
 let language='',second=-1,prev=''
 function draw(){
  const area=sim.area,key=area+sim.estacao+sim.tower.fase
  const all=language!==idioma.lang||prev!==key
  if(all||second!==Math.floor(sim.tempo*2)){
   second=Math.floor(sim.tempo*2);language=idioma.lang;prev=key
   for(const item of signs)if(all||item.dynamic&&(area!=='rua'||sim.tower.preso))item.refresh()
  }
  if(!acessos()){drawTower();return false}
  if(cam.far!==158){cam.far=158;cam.updateProjectionMatrix()}
  tuneis.visible=area!=='escada'
  if(tuneis.visible)animar()
  ciclo.render(sub,false)
  return true
 }
 return {draw}
}
