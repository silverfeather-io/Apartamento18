'use strict'
// Louça e utensílios em metros, compartilhados entre bancada, refeição e pia.
function makeDinner(){
 const ease=(v,a,b)=>T.MathUtils.smoothstep(v,a,b)
 const glaze=new T.MeshStandardMaterial({color:0xffe4bb,roughness:.27})
 const rim=new T.MeshStandardMaterial({color:0x829876,roughness:.24})
 const steel=new T.MeshStandardMaterial({color:0xd3d8d5,metalness:.42,roughness:.2})
 function tube(points,r,c,n=24){
  return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),n,r,7,false),c,0,0,0)
 }
 function dish(soup){
  const shape=dishProfile(soup,1),H=shape.H/1000,R=shape.R/1000
  let serving,stains
  const body=group(0,0,0,0,()=>{
   const profile=[[0,.003],[.056,.003],[.058,0],[.068,0],[.071,.007],[.071,.011]]
   for(let j=0;j<=24;j++){
    const {x,y}=dishProfile(soup,j/24)
    profile.push([x/1000,y/1000])
   }
   profile.push([R-.001,H+.003],[R-.004,H+.004])
   for(const [x,y] of profile.slice(6,-2).reverse())profile.push([x-.006,y+.006*(1-y/H)])
   profile.push([0,.017])
   mesh(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),80),glaze,0,0,0)
   for(let [r,y,w] of [[R-.002,H+.002,.003],[.066,.004,.004],[R-.009,H-.003,.001]])ring(0,y,0,r,w,rim).rotation.x=pi/2
   const dots=new T.InstancedMesh(new T.SphereGeometry(1,5,4),new T.MeshStandardMaterial({color:0xb38a61}),240)
   for(let i=0;i<240;i++){
    const j=7+i%23,f=(i*.618)%1,a=i*2.399,d=.00025+.00064*f
    const [r,y]=profile[j].map((v,k)=>v+(profile[j+1][k]-v)*f)
    dots.setMatrixAt(i,new T.Matrix4().makeScale(d,d,d).setPosition(r*Math.cos(a),y,r*Math.sin(a)))
   }
   parent.add(dots)
   stains=group(0,.0174,0,0,()=>{
    for(let i=0;i<18;i++){
     const a=i*2.4,r=.012+.0026*i
     ball(r*Math.cos(a),0,r*Math.sin(a),.009+.012*(i%3),.0016,.005,0xbd6330).rotation.y=-a
    }
   })
   serving=group(0,.017,0,0,()=>{
    if(soup){
     cy(0,.062,0,.127,.006,new T.MeshStandardMaterial({color:0xd88423,roughness:.19}))
     for(let i=0;i<64;i++){
      const a=i*2.4,r=.014*Math.sqrt(i),x=r*Math.cos(a),z=r*Math.sin(a)
      const piece=group(x,.065+.002*Math.sin(a),z,a,()=>{
       if(i%5===0){cy(0,0,0,.016,.012,0x496928);cy(0,.006,0,.013,.001,0xe3dd91)}
       else if(i%3===0)ball(0,0,0,.023,.014,.014,0xffe0a2)
       else b(0,0,0,.017,.015,.015,i%2?0xf27b15:0xdc4730,.004)
      })
      piece.rotation.x=.42*Math.cos(a)
     }
    }else{
     ball(0,.023,0,.163,.042,.165,0xb63f19)
     for(let i=0;i<39;i++){
      const a=i*2.4,r=.014*Math.sqrt(i)
      let pasta=tube(Array.from({length:26},(_,k)=>[.0016*k-.02,.007*Math.sin(k*.82),.007*Math.cos(k*.82)]),.0048,i%3?0xf9b339:0xf28b20,36)
      pasta.position.set(r*Math.cos(a),.071-r*.44,r*Math.sin(a));pasta.rotation.set(a,a*.7,.37*Math.cos(a))
     }
     for(let i=0;i<44;i++){
      const a=i*2.4,r=.0097*Math.sqrt(i)
      ball(Math.cos(a)*r,.078-r*.55,Math.sin(a)*r,.017,.016,.022,[0x853819,0xbb431c,0xdf4820][i%3]).rotation.y=a
     }
    }
    for(let i=0;i<29;i++){
     const a=i*2.4,r=i<6?.012:.076*Math.abs(Math.sin(i))
     let leaf=ball(r*Math.cos(a),soup?.076:i<6?.091:.089-r*.45,r*Math.sin(a),i<6?.031:.012,.005,i<6?.016:.005,i%2?0x608327:0x365f22)
     leaf.rotation.set(.2,-a,.41)
    }
   })
  })
  body.name=soup?'Sopa de legumes':'Macarrão com carne'
  body.userData.text=soup?'O cheiro da horta da minha avó.':'Guardei as folhas menores de manjericão para o final.'
  body.traverse(o=>{if(o.isMesh)o.pick=body})
  body.visible=false
  return {body,serving,stains,H,R,soup}
 }
 const dishes=[dish(true),dish(false)]
 const rig=group(0,0,0,0,()=>{})
 const bowlHand=kitchenHand('bowl'),plateHand=kitchenHand('plate')
 rig.add(bowlHand,plateHand)
 parent=rig
 const tool=group(0,0,0,0,()=>{
  tube([[0,0,0],[.045,.013,0],[.116,.045,0],[.205,.079,0]],.0045,steel)
  ball(.175,.067,0,.083,.009,.016,steel).rotation.z=.37
 })
 parent=tool
 const right=kitchenHand('tool')
 right.position.set(.115,.045,0)
 tool.add(right)
 const spoon=ball(0,0,0,.059,.012,.039,steel)
 const fork=group(0,0,0,0,()=>{
  b(.012,0,0,.021,.005,.026,steel,.002)
  for(let i=0;i<4;i++)rod([.01,0,i*.007-.01],[-.033,.005,i*.007-.01],.0016,steel)
 })
 const bite=group(0,.009,0,0,()=>{
  ball(0,0,0,.042,.011,.031,0xe98b22)
  b(-.008,.008,0,.014,.013,.014,0xc5441a,.003)
  ball(.007,.008,0,.017,.008,.009,0x658331)
 })
 const twist=group(-.009,.007,0,0,()=>{
  for(let n=0;n<2;n++){
   const spiral=Array.from({length:25},(_,k)=>[k*.0012-.012,.006*Math.cos(.81*k+n)+.009*n,.005*Math.sin(.81*k+n)+.009*n-.004])
   tube(spiral,.0037,n?0xf9b339:0xf28b20,32)
  }
  ball(.009,.011,.012,.012,.011,.012,0x853819)
  ball(.002,.02,.004,.012,.005,.008,0x608327)
 })
 parent=rig
 const sponge=group(0,0,0,0,()=>{
  b(0,0,0,.105,.034,.066,0xffbd43,.011);b(0,-.016,0,.105,.006,.066,0x51745a,.003)
  for(let i=0;i<27;i++)ball(.034*Math.sin(i*17),.011*Math.cos(i*11),.033,.004,.003,.002,0xcd862e)
 })
 const scrub=kitchenHand('sponge'),scrubBowl=kitchenHand('spongeBowl')
 for(const grip of [scrub,scrubBowl]){
  grip.position.set(.005,0,.006);sponge.add(grip)
 }
 parent=world
 rig.visible=false
 const water=group(7.75,0,.5,0,()=>{})
 parent=water
 const wet=(color,opacity)=>new T.MeshPhysicalMaterial({color,opacity,transparent:true,depthWrite:false,roughness:.08,clearcoat:1,side:T.DoubleSide})
 const glass=wet(0xa3def4,.46),white=wet(0xe4fbff,.71)
 const jet=mesh(new T.CylinderGeometry(.009,.006,.25,16,32,true),glass,0,1.03,0)
 // A transmissão só exige a passagem extra do renderizador com o jato visível.
 jet.material=glass.clone()
 jet.material.transmission=.68;jet.material.thickness=.032;jet.material.ior=1.333
 jet.material.opacity=.83;jet.material.side=T.FrontSide
 const verts=jet.geometry.attributes.position,base=verts.array.slice()
 const streaks=[-1,1].map(s=>cy(s*.005,1.03,.004,.001,.25,white))
 const drops=Array.from({length:45},()=>ball(0,0,0,.004,.008,.004,white))
 const foam=Array.from({length:79},(_,i)=>ball(0,0,0,.01,.01,.01,i%3?white:glass))
 const rings=[0,1,2].map(()=>ring(0,0,0,1,.018,white))
 parent=world;water.visible=false
 function flow(t,y,tilt){
  water.visible=t>.65&&t<4.42
  const h=1.28-y
  jet.rotation.y=.37*Math.sin(t*8)
  jet.scale.y=h/.25;jet.position.y=1.28-h/2
  for(let i=0;i<verts.count;i++){
   const j=i*3,u=.125-base[j+1],wave=Math.sin(113*u-28*t)
   verts.setXYZ(i,base[j]*(1+.13*wave)+.001*Math.sin(73*u-22*t),base[j+1],base[j+2]*(1+.14*Math.cos(127*u-31*t)))
  }
  verts.needsUpdate=true
  streaks.forEach((m,i)=>{m.position.y=jet.position.y;m.scale.y=h;m.position.x=(i?1:-1)*(.005+.001*Math.sin(t*21))})
  drops.forEach((m,i)=>{
   const a=i*2.4,u=(t*(3+i%4*.27)+i*.618)%1,r=u*(.046+.016*(i%6))
   m.position.set(r*Math.cos(a),y+u*(.19+.06*Math.sin(a)-.31*u),r*Math.sin(a))
   m.rotation.z=Math.cos(a)*(u-.5)*3
  })
  rings.forEach((m,i)=>{
   const u=(t*3+i/3)%1
   m.position.y=y+.003;m.rotation.x=pi/2-tilt;m.scale.setScalar(.053*u)
  })
  foam.forEach((m,i)=>{
   const a=i*2.4,r=.008*Math.sqrt(i),z=r*Math.sin(a)
   m.position.set(r*Math.cos(a),y+.008-z*Math.tan(tilt)+.004*Math.sin(i+t*4),z)
   m.scale.setScalar((.012+.014*(i%7)/6)*ease(t,.8+i*.018,1.35+i*.018)*(1-ease(t,3+i*.008,4.18)))
  })
 }
 let current=null,task='',elapsed=0,last=-1
 function serve(food){
  current=dishes[food==='Carne'?1:0]
  const {body,serving,stains}=current
  body.visible=serving.visible=true;stains.visible=false;serving.scale.setScalar(1)
  body.position.set(7.22,.923,.56);body.rotation.set(0,0,0);body.updateMatrixWorld(true)
 }
 function start(wash){
  task=wash?'louca':'comer';elapsed=0;last=-1
  focusOn(task,...cam.position.toArray(),yaw,pitch,cam.fov)
 }
 function animate(dt){
  if(!task||!dt)return
  elapsed+=dt
  const t=elapsed,wash=task==='louca',s=savedView
  const {body,serving,stains,H,R,soup}=current
  // O enquadramento da bancada fica estável até os punhos saírem por baixo.
  // Assim, a posição inicial do jogador não muda a perspectiva dos braços.
  const lower=3.96,placed=4.34,released=placed+.14,clear=released+.25
  const f=ease(t,0,.86)*(1-ease(t,clear,5.2))
  const rise=ease(t,.68,1.07),lowering=ease(t,lower,placed)
  const lift=rise*(1-lowering)
  cam.position.copy(s.p).lerp(new V(wash?7.75:7.31,wash?1.405:1.58,wash?1.158:1.39),f)
  yaw=s.yaw+Math.atan2(-Math.sin(s.yaw),Math.cos(s.yaw))*f
  pitch=T.MathUtils.lerp(s.pitch,wash?-.548:-.31,f)
  cam.fov=T.MathUtils.lerp(s.fov,wash?44:49,f);cam.updateProjectionMatrix()
  const tilt=(wash?.59:.105)*lift
  body.rotation.x=tilt
  if(wash)body.position.set(7.75,.951+.072*lift,.5+.019*lift)
  else body.position.set(7.22+.09*lift,.923+(.419-H)*lift,.56+.362*lift)
  rig.visible=t>.21&&t<clear
  const off=.022*(1-lift)
  rig.position.set(body.position.x,body.position.y-off,body.position.z)
  bowlHand.visible=soup;plateHand.visible=!soup
  const left=soup?bowlHand:plateHand
  const grip=wash?-.18:.09
  left.rotation.set(tilt,grip,0,'XYZ')
  left.position.set(-R*Math.cos(grip),H,R*Math.sin(grip)).applyAxisAngle(new V(1,0,0),tilt)
  // Aproxima o polegar da borda antes de erguer a louça e só solta ao apoiar.
  const approach=ease(t,.21,.59)
  const retreat=ease(t,placed+.05,clear)
  left.setGrip(ease(t,.52,.68)*(1-ease(t,placed,released)))
  // Libera os dedos da aba antes de trazer a mão de volta ao corpo.
  left.position.x-=.46*(1-approach)+.055*ease(t,placed+.05,released+.07)
  left.position.y+=off+.004*(1-approach)+.026*retreat
  left.position.z+=.32*(1-approach)**1.5+(wash?.56:.4)*retreat**1.5
  tool.visible=!wash;sponge.visible=wash;spoon.visible=soup;fork.visible=!soup
  if(wash){
   scrub.visible=!soup;scrubBowl.visible=soup
   const a=Math.min(t,lower)*7.5,x=(soup?.024:.034)*Math.cos(a),z=(soup?.021:.027)*Math.sin(a)+.006
   sponge.rotation.x=tilt+.47*lowering;sponge.rotation.y=.21*Math.sin(a)
   sponge.position.set(x,(soup?.041:.037)+.095*(1-lift),z).applyAxisAngle(new V(1,0,0),tilt)
   flow(t,body.position.y+.035,tilt)
   stains.scale.setScalar(1-ease(t,1.3,3.6))
   if(t>1&&t<3.6&&Math.floor(t*3)!==last){last=Math.floor(t*3);rustle(1730,.32,.088,'bandpass')}
  }else{
   const n=T.MathUtils.clamp((t-.81)/1.64,0,2),u=n%1
   const reach=ease(u,.2,.63)*(1-ease(u,.68,1))
   const dip=Math.sin(Math.PI*ease(u,0,.25))
   // A ponta desce sob o campo de visão no fim do gesto. A comida
   // só desaparece quando o talher já está junto à boca.
   const mouth=ease(reach,.74,1)
   tool.position.set(.041-.041*dip-.043*reach,H+.033-.028*dip+.116*reach-.053*mouth,.04+.304*reach)
   tool.rotation.y=-.31+.63*reach
   tool.rotation.z=.045*Math.sin(u*2*pi)-.09*dip
   const loaded=u>.15&&u<.655&&n<2
   bite.visible=loaded&&soup;twist.visible=loaded&&!soup
   serving.scale.setScalar(1-.97*ease(n,.45,1.91));serving.visible=n<1.94
   if(u>.12&&u<.5&&last!==Math.floor(n)*2){last=Math.floor(n)*2;rustle(4300,.18,.14,'bandpass')}
   if(u>.62&&u<.9&&last!==Math.floor(n)*2+1){last=Math.floor(n)*2+1;rustle(soup?920:3200,.29,soup?.11:.055,'bandpass')}
  }
  const withdraw=1-rise
  const held=wash?sponge:tool
  // A direita sai primeiro, em arco curto sobre a borda, sem abrir os braços.
  const back=ease(t,4.03,4.62)
  const arc=ease(t,lower,4.16)*(1-ease(t,4.22,4.39))
  held.position.x+=.46*withdraw+.26*(1-approach)+(wash?.15:.085)*back
  held.position.z+=.18*withdraw+(wash?.58:.44)*back
  held.position.y+=.055*withdraw+(wash?-.034:.015)*back+(wash&&soup?.064:.028)*arc
  // A esponja passa sobre a borda antes de baixar até o fundo da louça.
  if(wash)held.position.y+=(soup?.11:.053)*Math.sin(Math.min(1,withdraw*1.5)*pi)
  if(t>=5.2){
   rig.visible=water.visible=false;body.rotation.x=0;body.position.set(7.75,.951,.5)
   stains.visible=!wash;stains.scale.setScalar(1);body.visible=!wash
   if(wash)current=null
   body.updateMatrixWorld(true);task='';unfocus()
   return wash?'livre':'sujo'
  }
 }
 return {serve,start,animate,get plate(){return current?.body},get task(){return task},water,foam,jet}
}
function kitchenSound(hz,level){
 let source,env
 function update(on,distance){
  if(!audio||!gain)return
  const now=audio.currentTime
  if(on&&!source){
   source=audio.createBufferSource()
   const buf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),data=buf.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   source.buffer=buf;source.loop=true
   const filter=audio.createBiquadFilter()
   filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.69
   env=audio.createGain();env.gain.value=0
   source.connect(filter).connect(env).connect(effectBus);source.start()
  }
  if(!source)return
  update.level=on?level/(1+.43*distance):0
  env.gain.setTargetAtTime(update.level,now,.055)
  if(!on){source.stop(now+.35);source=null}
 }
 update.level=0
 return update
}
function burner(){
 const jets=[],fire=group(6.425,.952,.64,0,()=>{
  for(let i=0;i<28;i++){
   const a=i*2*pi/28
   const jet=group(.105*Math.cos(a),0,.105*Math.sin(a),-a,()=>{
    for(let k of [0,1]){
     const mat=new T.MeshBasicMaterial({color:k?0x9bfaff:0x167aff,transparent:true,opacity:k?.84:.63,depthWrite:false,blending:T.AdditiveBlending})
     const shape=new T.LatheGeometry([[0,0],[.006,.002],[.008,.013],[.006,.023],[.003,.032],[0,.049]].map(p=>new T.Vector2(...p)),10)
     const m=mesh(shape,mat,0,0,0);if(k)m.scale.set(.6,.56,.6)
    }
   })
   jets.push(jet)
  }
 })
 fire.visible=false
 for(let j of jets)ball(6.425+j.position.x,.951,.64+j.position.z,.014,.007,.014,dark)
 return {fire,update(t){
  jets.forEach((j,i)=>{
   j.scale.y=.95+.18*Math.sin(12*t+i*4)+.08*Math.cos(27*t+i)
   j.rotation.z=-.44+.13*Math.sin(i+14*t)
   j.children[0].material.opacity=.57+.14*Math.cos(i*7+t*16)
  })
 }}
}
