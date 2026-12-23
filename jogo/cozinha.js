'use strict'
// Sons de curta duração e distância em metros, no mesmo volume da música.
function rustle(hz,seconds,vol,kind='lowpass'){
 if(!audio||!gain)return
 const t=audio.currentTime,buf=audio.createBuffer(1,Math.floor(audio.sampleRate*seconds),audio.sampleRate)
 const data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),env=audio.createGain()
 src.buffer=buf;filter.type=kind;filter.frequency.value=hz
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(vol,t+Math.min(.023,seconds*.21));env.gain.exponentialRampToValueAtTime(.0001,t+seconds)
 src.connect(filter).connect(env).connect(effectBus);src.start(t)
}
function culinary(){
 const board=findItem('Tábua de corte'),pan=findItem('Caçarola'),lid=pan.getObjectByName('Tampa')
 let phase='livre',food='',time=0,opening=0,desired=0,lastCut=-1
 const fridge=group(6.59,0,3.47,0,()=>{
  b(0,.72,.37,.93,1.4,.139,iv,.035)
  for(let s of [-1,1])b(.438*s,.72,0,.062,1.4,.87,iv,.024)
  for(let h of [.07,.615,.962,1.38])b(0,h,0,.87,.043,.87,0xc2d6cb,.014)
  b(0,1.349,-.36,.65,.02,.048,glow)
  b(0,.314,-.144,.785,.39,.45,0x9abeb5,.036)
  b(0,.412,-.382,.31,.041,.035,iv,.016)
  for(let i=0;i<6;i++){
   let x=-.302+i*.121
   cy(x,.22,-.396,.029,.105,i%2?sage:blue)
  }
 })
 const door=group(7.045,.72,3.01,0,()=>{
  b(-.455,0,0,.91,1.38,.09,0xd6e5da,.042)
  b(-.786,0,-.073,.042,.77,.062,metal,.019)
  for(let h of [-.48,-.1,.25]){
   b(-.455,h,.093,.743,.03,.099,iv,.01)
   b(-.455,h+.045,.14,.751,.075,.018,sage,.008)
  }
 })
 const fridgeKey=interactable('Geladeira',fridge)
 bindPick(door,fridgeKey)
 const choices=[]
 for(let [h,labelText] of [[.641,'Carne'],[.989,'Legumes']]){
  const tray=group(6.59,h,3.236,0,()=>{
   b(0,.091,0,.684,.18,.354,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}))
   b(0,.021,0,.689,.042,.359,iv,.018)
   if(labelText==='Carne'){
    for(let s of [-1,1]){
     b(s*.142,.081,0,.25,.087,.23,0xdc8a72,.038)
     b(s*.142,.126,0,.228,.014,.19,0xb54f43,.006)
     for(let i=0;i<3;i++)b(s*.142,.135,-.049+i*.05,.19,.004,.009,0xf1a889).rotation.y=.22
    }
   }else{
    for(let i=0;i<4;i++)ball(-.237+i*.075,.103,-.03,.125,.116,.127,i%2?red:gold)
    for(let j=0;j<3;j++){let x=.071+j*.096;cy(x,.094,0,.046,.234,0xe4772d,.52).rotation.x=pi/2;ball(x,.108,.121,.069,.077,.074,sage)}
   }
   panel(0,.063,-.182,.241,.094,sign(labelText,122)).rotation.y=pi
  })
  choices.push(interactable(labelText,tray))
 }
 // Faca com lâmina afilada, dois rebites e cabo de madeira.
 const knife=group(8.928,.961,.662,0,()=>{
  b(0,0,0,.155,.031,.037,wal,.014)
  for(let x of [-.045,.043])cy(x,.017,0,.005,.003,gold)
  const shape=new T.Shape()
  shape.moveTo(-.075,-.021);shape.lineTo(-.306,-.021);shape.quadraticCurveTo(-.263,.032,-.195,.032);shape.lineTo(-.075,.032);shape.closePath()
  const blade=mesh(new T.ExtrudeGeometry(shape,{depth:.005,bevelEnabled:false}),0xabbac2,0,0,0);blade.rotation.x=-pi/2
  rod([-.25,.006,-.02],[-.08,.006,-.02],.002,iv)
 })
 const knifeKey=interactable('Faca',knife)
 const portions=[]
 for(let i=0;i<6;i++){
  const piece=b(8.499+i*.056,.99,.478,.054,.065,.106,iv,.014)
  piece.visible=false;piece.pick=board;portions.push(piece)
 }
 const stove=group(6.65,.955,.46,0,()=>{})
 const stoveKey=interactable('Fogão',stove)
 // O tampo e os queimadores também aceitam a panela durante o preparo.
 const zone=b(6.65,.951,.482,1.06,.012,.682,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}))
 zone.pick=stoveKey
 const broth=cy(6.425,1.161,.64,.12,.008,new T.MeshStandardMaterial({color:0xbf6b24,roughness:.5}))
 parent=pan;ring(0,.17,0,.124,.005,metal).rotation.x=pi/2;parent=world
 const dinner=makeDinner(),burn=burner(),flame=burn.fire
 const gas=kitchenSound(470,.28),tap=kitchenSound(2450,.34),simmer=kitchenSound(1040,.09)
 const bubbles=Array.from({length:13},()=>ball(0,0,0,.017,.014,.017,0xffc879))
 const vapor=Array.from({length:9},(_,i)=>{
  let m=new T.Sprite(new T.SpriteMaterial({map:contact.map,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xfff7df}))
  // A textura radial de luz dá contorno suave ao vapor.
  m.material.map=shine.map;m.raycast=()=>{};world.add(m);return m
 })
 for(const o of [broth,flame,...bubbles]){o.visible=false;o.pick=pan}
 for(const v of vapor)v.visible=false
 function safe(){return cam.position.z<1.81||cam.position.x>7.32||cam.position.x<5.92}
 function heat(){
  phase='fogo';time=0;lid.visible=false
  broth.material.color.setHex(food==='Carne'?0x793524:0xd48933);broth.visible=true
  noteHUD('Fogo baixo · cozinhando')
 }
 function hint(g){
  if(g&&g===dinner.plate)return phase==='pronto'?'E · Comer　 /　 I · Examinar':'E · Lavar o prato'
  if(g===fridgeKey&&!safe())return 'Dê um passo para trás'
  if(g===fridgeKey)return desired?'E · Fechar geladeira':'E · Abrir geladeira'
  if(choices.includes(g))return 'E · Escolher '+g.name.toLowerCase()
  if(g===knifeKey)return phase==='tabua'?'E · Cortar '+food.toLowerCase():'Faca · prepare os ingredientes na tábua'
  if(g===board&&phase==='levar')return 'E · Colocar '+food.toLowerCase()+' na tábua'
  if(g===board&&phase==='cortado')return 'E · Recolher os pedaços'
  if((g===stoveKey||g===pan)&&['cortado','panela'].includes(phase))return 'E · Cozinhar no fogão'
  if(g===stoveKey)return 'Fogão · use os ingredientes da geladeira'
  if(g===pan&&phase==='fogo')return 'Cozinhando · '+Math.ceil(9-time)+' s'
  if(g===pan&&phase==='pronto')return 'E · Examinar　 /　 Refeição ao lado'
 }
 function use(g){
  if(g&&g===dinner.plate){dinner.start(phase==='sujo');return true}
  if(g===fridgeKey){
   if(!safe()){noteHUD('Dê um passo para trás para mover a porta');return true}
   desired=1-desired;return true
  }
  if(choices.includes(g)){
   if(opening<.97){noteHUD('Afaste-se um pouco da porta');return true}
   if(phase==='sujo'||phase==='pronto'){noteHUD(phase==='sujo'?'Lave o prato na pia':'A refeição está servida');return true}
   if(!['livre','levar'].includes(phase)){noteHUD('Termine o preparo em andamento');return true}
   desired=0;food=g.name;phase='levar';broth.visible=false;lid.visible=true
   portions.forEach(o=>o.visible=false);return true
  }
  if(g===board&&phase==='levar'){
   phase='tabua'
   portions.forEach((o,i)=>{
    o.position.set(8.499+i*.056,.99,.478);o.rotation.set(0,0,0);o.scale.setScalar(1)
    o.material=mats.get(food==='Carne'?0xb54f43:[red,gold,sage][i%3]);o.visible=true;o.pick=board
   });return true
  }
  if(g===knifeKey){
   if(phase==='tabua'){phase='cortar';time=0;lastCut=-1}
   else noteHUD('Use a geladeira e a tábua primeiro')
   return true
  }
  if(g===board&&phase==='cortado'){phase='panela';portions.forEach(o=>o.visible=false);return true}
  if((g===stoveKey||g===pan)&&['cortado','panela'].includes(phase)){heat();return true}
  return g===stoveKey||g===board&&phase==='cortar'||g===pan&&phase==='fogo'
 }
 function tick(dt){
  const finished=dinner.animate(dt)
  if(finished){phase=finished;noteHUD(phase==='sujo'?'Prato na pia':'Louça limpa')}
  time+=dt
  // A porta só percorre o arco livre entre o ângulo atual e o próximo.
  const next=opening+Math.sign(desired-opening)*Math.min(Math.abs(desired-opening),dt*1.32*(.35+.95*Math.sin(Math.PI*opening)))
  const {x,z}=cam.position
  const nearest=T.MathUtils.clamp(Math.atan2(3.01-z,7.045-x)/1.55,Math.min(opening,next),Math.max(opening,next))
  if(free(x,z,nearest))opening=next
  door.rotation.y=-1.55*opening;door.updateMatrixWorld(true)
  if(phase==='cortar'){
   let step=time/.48,n=Math.min(4,Math.floor(step)),f=step%1
   knife.rotation.order='YXZ';knife.rotation.y=pi/2;knife.rotation.x=pi/2
   knife.position.set(8.526+n*.056,.999+.152*Math.abs(Math.cos(pi*f)),.30)
   if(f>.41&&n>lastCut){
    lastCut=n;rustle(1140,.146,.32)
    portions[n].position.z+=n%2?.05:-.05;portions[n].rotation.y=n%2?.26:-.25
   }
   if(step>=5){phase='cortado';knife.position.set(8.928,.961,.662);knife.rotation.set(0,0,0)}
  }
  if(phase==='fogo'){
   let hot=phase==='fogo'
   if(hot&&time>=9){phase='pronto';hot=false;dinner.serve(food);broth.visible=false;lid.visible=true;noteHUD('Refeição servida ao lado do fogão',4)}
   burn.update(time)
   flame.visible=hot
   portions.forEach((o,i)=>{
    const a=i*2.39+Math.min(time,9)*.32,r=.032+.011*i
    o.visible=hot;o.pick=pan;o.scale.setScalar(.55);o.rotation.y=a
    o.position.set(6.425+r*Math.cos(a),1.167+.004*Math.sin(i+Math.min(time,9)*4),.64+r*Math.sin(a))
    if(time>4&&food==='Carne')o.material=mats.get(wal)
   })
   bubbles.forEach((o,i)=>{
    o.visible=hot;let a=i*2.4,r=.072+.029*Math.cos(i+time)
    o.position.set(6.425+r*Math.cos(a),1.166,.64+r*Math.sin(a));o.scale.setScalar(.017*(.5+.5*Math.sin(i+time*8)))
   })
   vapor.forEach((v,i)=>{
    const f=(time*.69+i*.113)%1
    v.visible=hot;v.material.opacity=(hot?.21:.05)*Math.sin(f*pi)
    v.position.set(6.425+.045*Math.sin(i+time*2)+.055*Math.sin(f*4+time),1.18+.368*f,.64+.044*Math.cos(i));v.scale.setScalar(.076+.181*f)
   })
  }
  const d=cam.position.distanceToSquared(broth.position)
  gas(dt>0&&flame.visible,d);simmer(dt>0&&flame.visible&&time>2,d)
  tap(dt>0&&dinner.water.visible,cam.position.distanceToSquared(dinner.water.position))
 }
 function free(x,z,angle=opening){
  const a=1.55*angle,dx=7.045-x,dz=3.01-z
  const t=T.MathUtils.clamp(dx*Math.cos(a)+dz*Math.sin(a),0,.91)
  return Math.hypot(dx-t*Math.cos(a),dz-t*Math.sin(a))>.256
 }
 function status(){
  if(!desired&&opening>0&&!safe())return (food?food+' · ':'')+'Dê espaço para a porta fechar'
  if(desired)return 'Escolha carne ou legumes com E'
  return ({levar:food+' · leve à tábua',tabua:'Mire a faca e pressione E',cortar:'Cortando…',cortado:'Leve os pedaços ao fogão',panela:'Pedaços prontos · use o fogão',fogo:'Cozinhando · '+Math.ceil(9-time)+' s'})[phase]
 }
 return {dinner,flame,get gasLevel(){return gas.level},hint,use,tick,free,status,get phase(){return phase},get opening(){return opening},fridgeKey,choices,knifeKey,board,pan,portions}
}
const kitchen=culinary()
activities.push(kitchen)
