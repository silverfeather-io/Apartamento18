'use strict'
function transporte(plan,open){
 const {metro:m,estacoes}=horizonte,L=m.trecho,p=cam.position,H=-m.mezanino,P=-m.plataforma
 const linha=linhaPalmeiras(),tower=torreAurora(),acessos=estacoes.map(acessoMetro)
 const giros=estacoes.map(()=>[-2,0,2].map(()=>({alvo:0,angulo:0})))
 const nome=i=>estacoes[i].id+'  '+estacoes[i].nome
 let area='rua',n=0,tempo=0,arte,ultimoLado=0,passageiro=null
 const audioMetro=sonsMetro()
 const local=(x=p.x,z=p.z)=>[x-estacoes[n].x,(z-estacoes[n].z)*acessos[n].s]
 const ancora=()=>estacoes[n].x-L*n
 function corredor(u,v,r){
  const {a,b,h,curva,min,max}=r
  return u>=a&&u<=h+1.29&&Math.abs(v-r.v)<1.04||
   Math.abs(u-h)<1.29&&v>curva-1.3&&v<r.v+1.04||
   v>curva-1.3&&v<curva+1.3&&u>min+.26&&u<max-.26||
   Math.abs(u)<1.34&&v>=8.6&&v<curva+1.3
 }
 function rua(x,z){
  for(const [i,e] of estacoes.entries()){
   const r=acessos[i],u=x-e.x,v=Math.abs(z-e.entrada[1])
   if(u<r.a-.24||u>r.b+.28||v>1.62)continue
   if(v<1.04&&p.x<=e.x+r.a+.01)return true
   return false
  }
  return tower.free(x,z)
 }
 const faixa=v=>Math.abs(v+2.72)<.52?1:Math.abs(v+1.12)<.52?-1:0
 function porta(x,z){
  for(const t of linha.trens)if(t.aberto&&t.estacao===n&&t.z*z>0){
   for(const c of t.carros)if(Math.abs(Math.abs(x-c.x-ancora())-5.25)<.49)return t
  }
 }
 function free(x,z){
  if(area==='rua')return rua(x,z)
  const [u,v]=local(x,z),r=acessos[n]
  if(area==='escada')return u<r.a&&Math.abs(v-r.v)<1.04||corredor(u,v,r)
  if(area==='rolante')return faixa(v)!==0
  if(area==='hall'){
   if(v>8.65)return corredor(u,v,r)
   if(u< -8.65&&faixa(v))return true
   if(Math.max(Math.abs(u),Math.abs(v))>8.65)return false
   if(u<-3.58&&v>1.19&&v<4.46||Math.abs(u)>7&&Math.abs(v)>7)return false
   if(Math.abs(v-.86)<1.03&&u>=-8.65){
    if(Math.abs(u)<2.55)return Math.min(...[-3,-1,1,3].map(k=>Math.abs(u-k)))>.46
    return u>4.28&&u<5.31
   }
   if(u<-8.5&&v>-.29)return false
   return true
  }
  if(passageiro)return false // O deslocamento relativo é resolvido em andarNoTrem.
  if(Math.abs(u)>37.23)return false
  if(Math.abs(v)>3.74)return !!porta(x,z-estacoes[n].z)&&Math.abs(v)<4.18
  if(u>=-30.6&&u< -25.79&&v<-.08){
   if(u< -30.52&&p.x-estacoes[n].x<=-30.6&&faixa(v))return true
   return false
  }
  for(const k of [-34,8,15,22,29,36])if(Math.abs(u-k)<.421&&Math.abs(Math.abs(v)-1.26)<.425)return false
  return true
 }
 function apoio(){
  if(area==='rua'){
   for(const [i,e] of estacoes.entries()){
    const r=acessos[i]
    if(p.x>=e.x+r.a&&p.x<e.x+r.a+.12&&Math.abs(p.z-e.entrada[1])<1.05){n=i;area='escada';break}
   }
   if(area==='rua')return
  }
  if(passageiro)return
  const [u,v]=local(),r=acessos[n]
  if(area==='hall'&&v>9)area='escada'
  if(area==='escada'){
   const t=T.MathUtils.clamp(u-r.a,0,10.8)
   const lance=Math.min(5.04,t)+Math.max(0,t-5.76)
   p.y=1.61+(Math.abs(v-r.v)<1.36?H*lance/10.08:H)
   if(u<r.a&&Math.abs(v-r.v)<1.36){area='rua';return}
   if(v<=9){area='hall';ultimoLado=1}
   else return
  }
  if((area==='hall'&&u<-9||area==='ilha'&&u< -30.51&&u>=-30.6)&&faixa(v))area='rolante'
  if(area==='rolante'){
   p.y=1.61+H+(P-H)*T.MathUtils.clamp((-9-u)/21.6,0,1)
   if(u>=-9){area='hall';ultimoLado=-1}
   else if(u< -30.6)area='ilha'
   else return
  }
  if(area==='hall'){
   p.y=H+1.61
   if(Math.abs(v-.86)>.09){
    const lado=Math.sign(v-.86),i=Math.round((u+2)/2)
    if(ultimoLado&&lado!==ultimoLado&&giros[n][i]&&Math.abs(u-(2*i-2))<.77)giros[n][i].alvo+=2*pi/3
    ultimoLado=lado
   }
  }else if(area==='ilha'){
   p.y=P+1.61
   const z=p.z-estacoes[n].z,t=porta(p.x,z)
   if(t&&Math.abs(z)>=4.03)passageiro={trem:t,u:u+n*L-t.x,v:z-t.z,angulo:0,banco:null}
  }
 }
 function posicionar(){
  const q=passageiro,t=q.trem,c=pontoTrem(t,q.u,q.v)
  // Muda apenas a origem absoluta no meio do túnel. Trem, câmera e trilhos mudam juntos.
  n=T.MathUtils.clamp(Math.round(t.x/L),0,2)
  p.x=ancora()+c.x;p.z=estacoes[n].z+c.z;p.y=P+(q.banco?1.18:1.61)
  yaw+=c.a-q.angulo;q.angulo=c.a
 }
 const carro=u=>u-Math.round(u/(m.carro+m.engate))*(m.carro+m.engate)
 function podeAndar(u,v,t){
  const x=Math.abs(carro(u)),z=Math.abs(v)
  if(Math.abs(u)>27.05)return false
  if(x>8.53)return z<.435
  if(z<=.58)return true
  if(Math.abs(x-5.25)>.49)return false
  return z<1.17||t.aberto&&v*t.z<0&&z<1.6
 }
 function andarNoTrem(dx,dz){
  const q=passageiro
  if(!q)return false
  if(q.banco)return true
  const {trem:t,angulo:a}=q,du=dx*Math.cos(a)-dz*Math.sin(a),dv=dx*Math.sin(a)+dz*Math.cos(a)
  if(podeAndar(q.u+du,q.v,t))q.u+=du
  if(podeAndar(q.u,q.v+dv,t))q.v+=dv
  posicionar()
  if(t.aberto&&Math.abs(p.z-estacoes[n].z)<4.03)passageiro=null
  return true
 }
 function levantar(){
  if(!passageiro?.banco)return false
  const q=passageiro
  q.v=q.banco.volta;q.banco=null;posicionar();keys.clear();return true
 }
 function banco(){
  const q=passageiro
  if(q.banco)return [tr('Levantar'),levantar]
  const lado=Math.sign(-Math.cos(yaw-q.angulo)),x=Math.abs(carro(q.u))
  if(x>8.37||Math.abs(x-5.25)<1.15||Math.abs(Math.cos(yaw-q.angulo))<.52||lado*q.v<-.21)return
  return [tr('Sentar'),()=>{
   q.banco={volta:q.v};q.v=lado*1.05;keys.clear();relogio.lower();yaw=q.angulo+(lado>0?0:pi);posicionar()
  }]
 }
 function tick(dt){
  tempo+=dt;linha.passo(dt);tower.tick(dt)
  for(const lista of giros)for(const g of lista)g.angulo=Math.min(g.alvo,g.angulo+dt*4.6)
  if(area==='rolante'){
   const [u,v]=local(),d=faixa(v)
   p.x=estacoes[n].x+T.MathUtils.clamp(u-d*dt*1.35,-30.66,-8.96)
   apoio()
  }
  if(passageiro){
   const q=passageiro
   if(!q.trem.aberto&&Math.abs(q.v)>1.16)q.v=Math.sign(q.v)*Math.max(1.16,Math.abs(q.v)-dt*1.65)
   posicionar()
  }else if(area==='ilha'){
   const z=p.z-estacoes[n].z
   if(Math.abs(z)>3.74&&!porta(p.x,z))p.z=estacoes[n].z+Math.sign(z)*Math.max(3.74,Math.abs(z)-dt*1.65)
  }
  audioMetro.update(area==='ilha'?linha.trens:[],ancora(),estacoes[n].z)
 }
 function action(x,z){
  if(area==='rua')return tower.action(x,z)
  if(passageiro)return banco()
  const [u,v]=local(x,z)
  if(area==='hall'&&v>4&&v<5.85&&u<-3.65)return [tr('Guichê'),()=>open('desk',tr('Linha Palmeiras'),tr('Acesso livre')+'. '+tr('Passe pela catraca ou pelo acesso livre. Siga as placas até a escada rolante para a plataforma.'))]
 }
 function guia(){
  if(area==='rua')return tower.guia()
  if(area==='hall')return tr('Catraca')+' · '+tr('Acesso livre')+'   /   '+tr('Plataforma')+' ↓'
  if(area==='rolante')return tr('Escada rolante')
  if(passageiro)return passageiro.trem.id+'  /  '+destinoTrem(passageiro.trem,linha)
  if(area==='ilha')return (n===1?'A → Mirante   /   B → Acácias':n===0?'B → Acácias':'A → Mirante')+'   ·   '+tr('Entre a pé com as portas abertas')
  return tr('Escadas')+'  /  '+nome(n)
 }
 function mapa(){
  if(!passageiro)return p
  const q=T.MathUtils.clamp(passageiro.trem.x/L,0,2),i=q>=1?1:0
  return {x:T.MathUtils.lerp(estacoes[i].x,estacoes[i+1].x,q-i),z:estacoes[i].z}
 }
 return {linha,giros,tower,acessos,action,free,guia,mapa,tick,nome,apoio,andarNoTrem,levantar,ancora,
  get area(){return area},get estacao(){return n},get passageiro(){return passageiro},
  get tempo(){return tempo},get som(){return audioMetro},
  room(){return passageiro?passageiro.trem.id:area==='rua'?tower.room():nome(n)+' · '+tr(({escada:'Escadas',hall:'Mezanino',rolante:'Escada rolante',ilha:'Plataforma'})[area])},
  async montar(scene,unpack,mat,luzes){if(!arte)arte=await cenografia(this,scene,unpack,mat,luzes)},
  draw(){return arte.draw()}}
}
