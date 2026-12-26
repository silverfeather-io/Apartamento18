'use strict'
function torreAurora(){
 const {x:X,z:Z,altura:H,duracao:D,raio}=horizonte.torre
 const mesas=[.38,.92,1.42,1.8,2.22,2.75,-.38,-.92,-1.42,-1.8,-2.22,-2.75].map(a=>[11.62*Math.sin(a),11.62*Math.cos(a),a])
 const vasos=[.06,pi/2,-pi/2,pi].map(a=>[15.92*Math.sin(a),15.92*Math.cos(a)])
 const el=elevadorFisico(0,H,D)
 let alto=false,porta=0,altura=0,fase=''
 const local=()=>[cam.position.x-X,cam.position.z-Z]
 function free(a,b){
  const x=a-X,z=b-Z,r=Math.hypot(x,z),u=Math.abs(x)
  if(u<2.22&&z<-2.5&&z>-6.34){
   if(u>1.17||z>-3.38)return false
   if(el.aberto)return true
   return cam.position.z-Z>-5.61?z>=-5.35:z<=-6.12
  }
  if(fase==='Fechando'||altura>0&&altura<H)return false
  if(!alto&&r>16)return
  if(alto){
   if(r>raio-.6||r<3.09)return false
   if(vasos.some(([a,b])=>Math.hypot(x-a,z-b)<.87))return false
   for(const [a,b,ang] of mesas){
    const dx=x-a,dz=z-b
    if(Math.abs(dx*Math.cos(ang)-dz*Math.sin(ang))<1.75&&Math.abs(dx*Math.sin(ang)+dz*Math.cos(ang))<1.02)return false
   }
   if(Math.abs(u-8.25)<2.82&&Math.abs(z-.3)<2.58)return false
  }else{
   if(Math.abs(u-2.8)<.57&&(Math.abs(z+7.2)<.59||Math.abs(z+9.7)<.59))return false
   if(Math.abs(u-1.98)<.32&&[-7.13,-9.5,-11.86].some(k=>Math.abs(z-k)<.32))return false
  }
  if(!alto&&r<5.28)return false
  if(alto)return true
 }
 function action(x,z){
  if(fase)return
  const u=Math.abs(x-X),v=z-Z
  if(u<1.79&&v>-8.15&&v<-5.81&&porta===0)return [tr('Chamar cabine')+' · Torre Aurora',()=>el.pedir(altura)]
  if(u<1.2&&v>=-5.35&&v<-3.25&&el.aberto)return [tr(alto?'Voltar ao térreo':'Subir ao mirante')+'  ·  '+D+' s',()=>el.pedir(alto?0:H)]
 }
 function tick(dt){
  const antes=altura
  el.tick(dt)
  altura=el.altura;porta=el.porta;fase=el.fase
  if(altura!==antes)cam.position.y=altura+1.61
  if(altura===H||altura===0)alto=altura===H
 }
 function room(){
  if(alto){
   const [x,z]=local()
   if(Math.abs(z)<5.55&&Math.abs(Math.abs(x)-8.25)<3.9)return tr(x<0?'Café do mirante':'Restaurante')+' · Torre Aurora'
   return tr('Mirante panorâmico')+'  /  Torre Aurora'
  }
  if(Math.hypot(...local())<9)return 'Torre Aurora'
 }
 function guia(){
  if(!room())return ''
  if(fase)return tr(fase)+'    ·    '+Math.round(altura).toLocaleString(idioma.locale())+' m'
  const [x,z]=local()
  if(porta&&Math.abs(x)<2&&z<-5.6&&z>-8.15)return tr('Entre na cabine')
  if(alto)return tr('Café do mirante')+'   /   '+tr('Restaurante')+'   /   360°'
  return ''
 }
 function build(scene,{group,piece,box,sign,externo,interior}){
  const conjunto=group(scene,X,0,Z)
  const fuste=piece(conjunto,'Fuste',0,0,0,0,externo)
  fuste.scale.y=H/180;fuste.castShadow=true;fuste.receiveShadow=true
  const topo=group(conjunto,0,H)
  piece(topo,'Mirante',0,0,0,0,interior)
  const glass=new T.MeshPhongMaterial({side:T.DoubleSide,transparent:true,opacity:.085,color:0x9adbdf,depthWrite:false,shininess:54})
  piece(topo,'Vidro circular',0,0,0,0,glass)
  const cabine=group(conjunto,0,0,-4.32)
  piece(cabine,'Panorâmico')
  sign(cabine,0,1.52,1.3,2.26,.98,pi,()=> 'T1    /    Torre Aurora\n'+tr(fase||(alto?'Mirante panorâmico':'Térreo')),true)
  sign(conjunto,0,3.47,-6.735,5.18,.811,pi,()=> 'T1    /    Torre Aurora')
  sign(topo,0,3.42,-5.96,3.42,.721,pi,()=> '↓    '+tr('Térreo'))
  for(const s of [-1,1]){
   sign(topo,s*8.25,3.22,-1.54,4.81,.58,pi,()=>tr(s<0?'Café do mirante':'Restaurante'))
   box(cabine,0x284d59,s*1.537,1.41,0,.018,2.76,2.64).material=glass
  }
  const protecoes=[0,H].map(y=>[-1,1].map(s=>box(conjunto,0x204448,s*.75,y+1.4,-5.87,1.494,2.8,.043)))
  const folhas=[-1,1].map(s=>{
   const g=group(cabine,s*.74,0,-1.4)
   piece(g,'Porta panorâmica')
   box(g,0x284d59,0,1.41,0,1.42,2.76,.013).material=glass
   return g
  })
  conjunto.traverse(o=>o.layers.set(1))
  return ()=>{
   const perto=Math.hypot(...local())<60
   protecoes.forEach((par,j)=>par.forEach((o,k)=>{
    o.position.x=(k?1:-1)*(.75+el.folha(j*H)*.86)
    o.scale.x=1-.86*el.folha(j*H)
    o.visible=el.folha(j*H)<1
   }))
   cabine.visible=perto
   cabine.position.y=altura
   folhas.forEach((g,i)=>{
    g.visible=porta<1
    g.position.x=(i?1:-1)*(.74+porta*.83)
    g.scale.x=1-.87*porta
   })
   const far=cam.position.y>4?1150:620
   if(cam.far!==far){cam.far=far;cam.updateProjectionMatrix()}
  }
 }
 return {free,action,tick,room,guia,build,get preso(){return !!fase},get altura(){return altura},get fase(){return fase},get porta(){return porta}}
}
