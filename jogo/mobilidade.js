'use strict'
// Perfil de movimento da cabine da torre. Só o piso transmite altura, nunca X/Z nem orientação.
function elevadorFisico(baixo,cima,duracao,inicio=baixo){
 let y=inicio,alvo=inicio,porta=0,tempo=0,estado='',origem=inicio
 function pedir(destino){
  if(estado)return
  alvo=destino;origem=y;tempo=0
  estado=alvo===y?'Abrindo':porta>0?'Fechando':alvo>y?'Subindo':'Descendo'
  cue('bell')
 }
 function tick(dt){
  while(estado&&dt>1e-9){
   const movendo=estado==='Subindo'||estado==='Descendo',total=movendo?duracao:1.45
   const passo=Math.min(dt,total-tempo)
   tempo+=passo;dt-=passo
   if(total-tempo<1e-9)tempo=total
   if(movendo){
    const r=Math.min(4,total/3),u=Math.min(tempo,total-tempo),f=(u<r?u*u/(2*r):u-r/2)/(total-r)
    y=origem+(alvo-origem)*(tempo<=total/2?f:1-f)
   }else porta=estado==='Abrindo'?tempo/total:1-tempo/total
   if(tempo<total)break
   tempo=0
   if(movendo){y=alvo;estado='Abrindo';cue('bell')}
   else if(estado==='Fechando')estado=alvo>origem?'Subindo':'Descendo'
   else estado=''
  }
 }
 return {tick,pedir,get altura(){return y},get porta(){return porta},get fase(){return estado},
  folha:nivel=>y===nivel?porta:0,get aberto(){return porta===1&&!estado}}
}
// O saguão é espelhado em M2. As vias não são espelhadas.
function acessoMetro(e){
 const s=Math.sign(e.entrada[1]-e.z),ex=e.entrada[0]-e.x,v=Math.abs(e.entrada[1]-e.z)
 const a=ex-horizonte.escada.comprimento/2,b=2*ex-a,h=b+1.55
 return {s,v,a,b,h,curva:v-4.15,min:Math.min(-1.6,h-1.55),max:Math.max(1.6,h+1.55)}
}
function cronometro(t){
 const n=Math.max(0,Math.ceil(t))
 return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
}
function destinoTrem(t,l){
 const q=t.t%l.meio,ida=t.t<l.meio,fim=2*l.tempo+horizonte.metro.parada
 if(t.retido)return tr('Via em espera')
 if(t.estacao>=0)return tr(t.estado)+'  ·  '+horizonte.estacoes[t.estacao].nome
 const meio=q<l.tempo,n=meio?1:ida?2:0,volta=q>=fim
 return (volta?tr('Manobra'):tr('Próxima parada'))+'  ·  '+horizonte.estacoes[n].nome+'  '+cronometro((meio?l.tempo:volta?l.meio-horizonte.metro.embarque:fim)-q)
}
// Transforma também o trecho flexível de 50 cm entre as extremidades reais dos carros.
function pontoTrem(t,x,z){
 const passo=horizonte.metro.carro+horizonte.metro.engate
 function ponto(i,u){
  const c=t.carros[i],co=Math.cos(c.a),si=Math.sin(c.a)
  return {x:c.x+u*co+z*si,z:c.z+z*co-u*si,a:c.a}
 }
 const i=Math.round(x/passo)+1,u=x-(i-1)*passo
 if(Math.abs(u)<=9)return ponto(i,u)
 const lado=Math.sign(u),a=ponto(i,lado*9),b=ponto(i+lado,-lado*9),k=(Math.abs(u)-9)/(passo-18)
 return {x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k,a:a.a+(b.a-a.a)*k}
}

// Ruído próprio em três bandas. Uma instância por trem, sem criar novas fontes a cada parada.
function sonsMetro(){
 const vozes=new Map()
 function criar(){
  const volume=audio.createGain(),pan=audio.createStereoPanner()
  volume.gain.value=0;volume.connect(pan).connect(effectBus)
  const ruido=audio.createBuffer(1,3*audio.sampleRate,audio.sampleRate),data=ruido.getChannelData(0)
  let seed=77
  for(let i=0;i<data.length;i++){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   data[i]=seed/2147483648-1
  }
  const fonte=audio.createBufferSource()
  fonte.buffer=ruido;fonte.loop=true
  function banda(tipo,hz,q){
   const filtro=audio.createBiquadFilter(),nivel=audio.createGain()
   filtro.type=tipo;filtro.frequency.value=hz;filtro.Q.value=q
   nivel.gain.value=0;fonte.connect(filtro).connect(nivel).connect(volume)
   return nivel.gain
  }
  const grave=banda('lowpass',235,1),trilho=banda('bandpass',540,.85),freio=banda('bandpass',1630,5)
  fonte.start()
  return {volume:volume.gain,pan:pan.pan,grave,trilho,freio,ritmo:fonte.playbackRate}
 }
 function pause(){
  for(const {volume} of vozes.values()){
   volume.cancelScheduledValues(audio.currentTime);volume.setValueAtTime(0,audio.currentTime)
  }
 }
 function update(trens,origem,z){
  if(!effectBus)return
  const agora=audio.currentTime
  const alvo=(param,v,tempo=.09)=>param.setTargetAtTime(v,agora,tempo)
  for(const [t,v] of vozes)if(!trens.includes(t))alvo(v.volume,0)
  for(const t of trens){
   const dx=t.x+origem-cam.position.x,dz=t.z+z-cam.position.z
   const d=Math.hypot(Math.max(0,Math.abs(dx)-27),dz),f=t.velocidade/horizonte.metro.velocidade
   if(!vozes.has(t)){
    if(d>65||!f)continue
    vozes.set(t,criar())
   }
   const v=vozes.get(t)
   alvo(v.pan,(dx*Math.cos(yaw)-dz*Math.sin(yaw))/Math.hypot(12,dx,dz)*.62)
   alvo(v.volume,Math.sqrt(f)*.68/(1+(d/14)**2))
   alvo(v.grave,.78);alvo(v.ritmo,.76+f*.29)
   alvo(v.trilho,.067+.23*Math.exp(-Math.abs(t.x%6-3)*4),.035)
   alvo(v.freio,t.estado==='Freando'?.18*(1-f):0)
  }
 }
 return {pause,update,get ativas(){return Array.from(vozes.values()).filter(v=>v.volume.value>.0001).length}}
}
