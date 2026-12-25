'use strict'
// Tambor em coordenadas locais de raio 1. A textura do visor recebe uma segunda
// passagem 3D com malhas de tecido e as paredes de aço antes da refração.
function makeDrum(){
 const scene=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,.01,10)
 eye.position.z=3
 const framebuffer=new T.WebGLRenderTarget(640,640,{samples:2})
 const lamp=new T.DirectionalLight(0xfff2dc,2.5);lamp.position.set(-2,3,2)
 const bounce=new T.DirectionalLight(0x92ddff,1.15);bounce.position.set(1,-2,1)
 scene.add(lamp,bounce,new T.HemisphereLight(0xdbf3ff,0x576b82,1.5))
 const steel=print(1024,1024,g=>{
  const gr=g.createRadialGradient(484,406,23,512,512,516)
  gr.addColorStop(0,'#97b4bf');gr.addColorStop(.43,'#345263');gr.addColorStop(.82,'#648594');gr.addColorStop(1,'#102736')
  g.fillStyle=gr;g.fillRect(0,0,1024,1024)
  for(let r=85;r<510;r+=32){
   let count=Math.floor(r*.21)
   for(let j=0;j<count;j++){
    let a=pi*2*j/count+r,x=512+Math.cos(a)*r,y=512+Math.sin(a)*r
    disk(g,x,y+2,8,'#afc7ce');disk(g,x,y,7,'#132733')
   }
  }
  for(let r of [68,71,178,185,396,404,470]){
   g.strokeStyle='#afc4c8';g.lineWidth=4;g.beginPath();g.arc(512,512,r,0,pi*2);g.stroke()
  }
 })
 parent=scene
 const drum=group(0,0,-.45,0,()=>{
  mesh(new T.CircleGeometry(1.16,96),steel,0,0,0)
  for(let j=0;j<3;j++){
   const a=j*2*pi/3
   b(.81*Math.cos(a),.81*Math.sin(a),.074,.37,.093,.108,0x688595,.04).rotation.z=a
   b(.81*Math.cos(a),.81*Math.sin(a),.132,.31,.023,.008,0xb1d1da).rotation.z=a
  }
  for(let r of [.14,.21,.59,.924])ring(0,0,.031,r,.016,0x7692a1)
 })
 parent=world
 const fabrics=[]
 for(let j=0;j<6;j++){
  const color=['#ce5e41','#ecd7ae','#51969b','#de9934','#335e92','#c4d1cc'][j]
  let mat=print(256,256,g=>{
   g.fillStyle=color;g.fillRect(0,0,256,256)
   g.fillStyle='#fffcdb99'
   for(let y of [17,27,221,231])g.fillRect(0,y,256,5)
   if(j%2===0)for(let y=55;y<212;y+=28)g.fillRect(0,y,256,8)
   g.fillStyle='#17293924';for(let i=0;i<256;i+=3)g.fillRect(i,0,1,256)
  })
  mat.side=T.DoubleSide;mat.roughness=.92
  const geo=new T.SphereGeometry(1,32,24),base=geo.attributes.position.clone()
  const obj=new T.Mesh(geo,mat);obj.frustumCulled=false;scene.add(obj)
  fabrics.push({obj,base,x:(j%3-1)*.49,y:-.69+Math.floor(j/3)*.38,vx:0,vy:0,a:j*2.5,w:0,seed:j*.84})
 }
 function fold(f,t,j){
  const {obj,base,x,y,a}=f,geo=obj.geometry,p=geo.attributes.position
  const wobble=.29*Math.sin(t*3+f.seed),squash=.042*Math.min(2,Math.hypot(f.vx,f.vy))
  for(let i=0;i<base.count;i++){
   const u=base.getX(i),v=base.getY(i),z=base.getZ(i),fold=Math.sin(11*u+v*4+wobble*5+j)
   const ripple=.042*fold+.019*Math.cos(21*u+v*8-f.seed)+.027*Math.sin(v*12+z*4)
   p.setXYZ(i,u*(.372+squash)+.038*Math.sin(v*5+f.seed),v*(.25-squash*.48)+.073*Math.sin(u*5+wobble+j)+ripple*.42,z*(.21+ripple)+.042*Math.sin(5*v+u*6))
  }
  p.needsUpdate=true;geo.computeVertexNormals()
  obj.position.set(x,y,.075*Math.sin(j*3.4+t*.6)+j*.028);obj.rotation.set(.32*Math.sin(t+f.seed),.27*Math.cos(f.seed+t*.7),a)
 }
 const N=96,heights=new Float32Array(N),speeds=new Float32Array(N),waveData=new Uint8Array(N*4)
 const waves=new T.DataTexture(waveData,N,1,T.RGBAFormat)
 waves.magFilter=waves.minFilter=T.LinearFilter
 function kick(x,energy){
  const mid=Math.round((x*.5+.5)*(N-1))
  for(let i=Math.max(0,mid-8);i<=Math.min(N-1,mid+8);i++){
   let r=(i-mid)/3;speeds[i]+=energy*(r*r-1)*Math.exp(-r*r*.5)
  }
 }
 let angle=0
 function physics(dt,omega,level){
  angle+=omega*dt
  for(let f of fabrics){
   let r=Math.hypot(f.x,f.y),wet=T.MathUtils.clamp((level+.18-f.y)*2.9,0,1)
   const friction=(r>.58?5.9:1.1)+wet*.8
   const contactSpeed=omega*(r>.58?1:.66)
   f.vx+=(-contactSpeed*f.y-f.vx)*friction*dt
   f.vy+=((contactSpeed*f.x-f.vy)*friction-5.55+wet*4.42)*dt
   f.w+=(omega*.86-f.w)*dt*4;f.a+=f.w*dt
   let last=f.y;f.x+=f.vx*dt;f.y+=f.vy*dt
   if(last>level&&f.y<=level&&f.vy<-.42)kick(f.x,Math.min(2.24,-f.vy*1.24))
  }
  for(let n=0;n<3;n++)for(let i=0;i<fabrics.length;i++){
   let f=fabrics[i]
   for(let j=0;j<i;j++){
    const q=fabrics[j],dx=f.x-q.x,dy=f.y-q.y,r=Math.hypot(dx,dy)||.001
    if(r<.434){
     const k=(.434-r)*.5/r;f.x+=dx*k;f.y+=dy*k;q.x-=dx*k;q.y-=dy*k
     const impulse=Math.min(0,((f.vx-q.vx)*dx+(f.vy-q.vy)*dy)/r)*.48/r
     f.vx-=impulse*dx;f.vy-=impulse*dy;q.vx+=impulse*dx;q.vy+=impulse*dy
    }
   }
   const r=Math.hypot(f.x,f.y)
   if(r>.75){
    let nx=f.x/r,ny=f.y/r;f.x=nx*.75;f.y=ny*.75
    const dot=Math.max(0,nx*f.vx+ny*f.vy)
    f.vx-=nx*dot*1.22;f.vy-=ny*dot*1.22
   }
  }
  // Onda amortecida com reflexões nas bordas, impulsos do banho e das pás.
  for(let i=0;i<N;i++){
   const left=heights[i?i-1:1],right=heights[i===N-1?N-2:i+1]
   const drive=(i/(N-1)-.5)*Math.min(3,Math.abs(omega))*Math.cos(2*angle)*5.7
   speeds[i]+=dt*((left+right-2*heights[i])*3950-2.45*speeds[i]-17*heights[i]+drive)
  }
  for(let i=0;i<N;i++)heights[i]=T.MathUtils.clamp(heights[i]+speeds[i]*dt,-.25,.25)
 }
 function render(t,loaded){
  fabrics.forEach((f,i)=>{f.obj.visible=loaded;if(loaded)fold(f,t,i)})
  drum.rotation.z=angle
  for(let i=0;i<N;i++){
   waveData[i*4]=128+heights[i]*485
   waveData[i*4+1]=Math.min(255,Math.abs(speeds[i])*148)
   waveData[i*4+3]=255
  }
  waves.needsUpdate=true
  const prev=renderer.getRenderTarget()
  renderer.setRenderTarget(framebuffer);renderer.render(scene,eye);renderer.setRenderTarget(prev)
 }
 return {render,physics,kick,waves,texture:framebuffer.texture,fabrics,heights}
}
function washGlass(sim){
 const mat=new T.ShaderMaterial({
  uniforms:{drumMap:{value:sim.texture},surface:{value:sim.waves},time:{value:0},water:{value:-1.3},suds:{value:0},turn:{value:0}},
  vertexShader:`varying vec2 st;varying vec3 eyeDir;
  void main(){
   st=uv;vec4 v=modelViewMatrix*vec4(position,1.);
   eyeDir=normalize(-v.xyz)*mat3(modelViewMatrix);
   gl_Position=projectionMatrix*v;
  }`,
  fragmentShader:`varying vec2 st;varying vec3 eyeDir;
  uniform sampler2D drumMap,surface;
  uniform float time,water,suds,turn;
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.23,17.87)))*42713.485);}
  float h(float x){return (texture2D(surface,vec2(x*.5+.5,.5)).r-.502)*.526;}
  vec3 bead(vec2 p,float freq,float size){
   vec2 cell=floor(p*freq),q=fract(p*freq)-.5;
   float a=hash(cell);q+=(vec2(a,hash(cell+5.))-.5)*.41;
   float r=mix(.035,.365,a*a)*size;
   float d=length(q);
   float mask=1.-smoothstep(r-.033,r+.017,d);
   return smoothstep(.08,.34,hash(cell+7.31))*vec3(mask,mask*smoothstep(.58,.92,d/max(.005,r)),mask*(1.-smoothstep(.012,.115,length(q-vec2(-.33,.44)*r))));
  }
  void main(){
   vec2 p=st*2.-1.;float r=length(p);
   vec3 view=normalize(eyeDir);
   float t=time;
   float slope=(h(p.x+.022)-h(p.x-.022))/.044;
   float wave=h(p.x)+water+.012*sin(19.*p.x+3.1*t)*suds+.006*sin(36.*p.x-7.*t)*suds;
   float d=wave-p.y;
   float wet=smoothstep(-.012,.009,d);
   float turbulence=texture2D(surface,vec2(st.x,.5)).g;
   vec2 lens=p*(.82+.143*r*r)-view.xy*.069;
   float phase=13.*p.x+6.*p.y+4.*t;
   vec2 flow=vec2(sin(phase)+.52*sin(32.*p.y-t*3.),cos(phase*.56)+sin(31.*p.x+t*1.7));
   vec2 offset=wet*(.021*flow+vec2(.019*slope*exp(-abs(d)*6.),-.051));
   vec2 glassPos=p+vec2(0.,.007*t);
   vec3 drops=bead(glassPos,10.,.64)*suds;
   drops+=bead(glassPos+.31,26.,.39)*suds*.41;
   vec3 c=texture2D(drumMap,clamp(.5+.5*(lens+offset+flow*drops.x*.017),.002,.998)).rgb;
   c*=1.-.64*smoothstep(.61,1.02,r);
   vec3 tint=vec3(.026,.32,.44);
   float depth=clamp(d*1.4,0.,1.);
   c=mix(c,c*vec3(.52,.87,.96)+tint*(.23+.48*depth),wet);
   float caustic=pow(max(0.,.5+.5*sin(phase+2.8*sin(5.*p.y-2.*t)+3.*sin(9.*p.x+t))),10.);
   c+=vec3(.13,.34,.32)*caustic*wet*exp(-abs(d)*3.);
   float rim=exp(-abs(d)*128.);
   c+=vec3(.39,.91,1.)*rim*(.65+.35*cos(slope*2.));
   vec2 foamUV=vec2(p.x-.085*sin(turn)+.012*sin(phase),d);
   vec3 foam=bead(foamUV,18.,1.23)+bead(foamUV+.17,32.,.92)*.7;
   float layer=(1.-smoothstep(.014,.071+.068*turbulence,abs(d-.009)))*suds;
   c=mix(c,vec3(.82,.976,1.),clamp(layer*(.19+.58*foam.x+.3*foam.y)+.4*foam.z*layer,0.,.95));
   vec3 air=bead(p+vec2(.03*sin(t+p.y*8.),-.24*t),14.,.73);
   c+=vec3(.38,.59,.73)*(air.y*.38+air.z)*wet*suds;
   c+=vec3(.81,.94,1.)*(drops.y*.105+drops.z*.34);
   vec2 v=p+view.xy*.29;
   float shine=pow(max(0.,1.-abs(length(v+vec2(.15,-.13))-.755)*18.),3.)*smoothstep(.13,.78,v.y-v.x);
   float strip=1.-smoothstep(.03,.23,abs(v.x-.35*v.y+.33));
   c+=vec3(.77,.89,1.)*(shine*.61+strip*.085*smoothstep(-.42,.83,v.y)+.023+.098*pow(r,7.));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 })
 return mat
}

// O modelo é construído uma vez. As cópias compartilham geometrias e
// acabamentos, com um visor LCD e uma simulação próprios por carga.
function modelWasher(lcd){
 const machine=group(11.39,0,.61,0,()=>{
  b(0,.53,0,.91,1.05,.91,white,.045)
  b(0,.105,.454,.842,.092,.014,0xd1dedc,.006)
  b(0,.92,.459,.863,.189,.024,0xc5d5d3,.011)
  b(-.2,.923,.474,.348,.129,.03,dark,.013)
  panel(-.2,.923,.491,.308,.103,lcd.mat).name='LCD'
  for(let [r,z,t,c] of [[.34,.464,.024,metal],[.322,.488,.017,iv],[.297,.501,.026,0x354450],[.275,.515,.012,0xaabbbd],[.262,.519,.01,0x122331]])ring(0,.46,z,r,t,c)
  cy(0,.46,.477,.336,.062,dark).rotation.x=pi/2
  mesh(new T.CircleGeometry(.263,96),dark,0,.46,.526).name='Vigia'
  b(.311,.46,.54,.044,.13,.04,metal,.016)
  b(-.333,.46,.503,.047,.143,.039,0x46555a,.012)
  cy(.27,.92,.49,.069,.05,metal).rotation.x=pi/2
  cy(.27,.92,.521,.056,.019,iv).rotation.x=pi/2
  b(.27,.951,.534,.009,.034,.006,dark)
  for(let i=0;i<3;i++)cy(.012+i*.065,.927,.482,.018,.013,i===0?0x469c89:metal).rotation.x=pi/2
  for(let i=0;i<12;i++)b(-.293+i*.027,.109,.464,.014,.029,.003,metal)
 })
 return machine
}

function washerCycle(machine,lcd,idleGlass=null){
 const key=interactable('Lavadora',machine),pane=machine.getObjectByName('Vigia')
 let sim,glass
 function prepare(){
  if(!sim){sim=makeDrum();glass=washGlass(sim)}
  pane.material=glass
 }
 if(idleGlass)pane.material=idleGlass
 else prepare()
 let state='cesto',elapsed=0,lastLevel=-1.23,lastFrame=-1,stage='',prevText='',motor=null,levelGain=0,dirty=!idleGlass
 const duration=32
 function startMotor(){
  if(!audio||motor)return
  let mix=audio.createGain();mix.gain.value=0;mix.connect(effectBus)
  let voices=[1,2.02,3.01].map((multiple,i)=>{
   const osc=audio.createOscillator(),env=audio.createGain()
   env.gain.value=[.47,.14,.037][i];osc.frequency.value=56*multiple;osc.connect(env).connect(mix);osc.start()
   return {osc,multiple}
  })
  motor={mix,voices}
 }
 function stopMotor(){
  if(!motor)return
  const {mix,voices}=motor;motor=null;levelGain=0
  mix.gain.setTargetAtTime(0,audio.currentTime,.05)
  voices.forEach(({osc})=>osc.stop(audio.currentTime+.33))
  voices[0].osc.onended=()=>mix.disconnect()
 }
 function soundAt(speed,distance){
  if(!motor)return
  levelGain=mode==='play'&&!ending?.62/(1+.37*distance*distance):0
  motor.mix.gain.setTargetAtTime(levelGain,audio.currentTime,.095)
  for(let {osc,multiple} of motor.voices)osc.frequency.setTargetAtTime((49+Math.abs(speed)*6)*multiple,audio.currentTime,.11)
 }
 function readout(){
  const secs=Math.max(0,Math.ceil(duration-elapsed))
  const text=state==='lavando'?stage+'  0:'+String(secs).padStart(2,'0'):state==='fim'?'PRONTA':state==='carregada'?'INICIAR':'0 : 32'
  if(text===prevText)return
  prevText=text
  const {g,map}=lcd;g.fillStyle='#10232b';g.fillRect(0,0,512,170)
  g.textAlign='center';g.fillStyle='#bcf8e2';g.font='600 66px Segoe UI';g.fillText(text,256,106,474)
  if(state==='lavando'){g.fillStyle='#62dcb4';g.fillRect(13,139,486*elapsed/duration,7)}
  map.needsUpdate=true
 }
 function use(hand){
  if(state==='lavando'){
   // O deslocamento é o da câmera doméstica no referencial da própria máquina.
   const p=machine.localToWorld(new V(0,.503,1.368))
   focusOn('wash',p.x,p.y,p.z,machine.rotation.y,-.044,49)
   return
  }
  if(state==='cesto'&&hand.load==='levando'){
   prepare();hand.load='';state='carregada';dirty=true;rustle(720,.39,.15)
  }else if(state==='carregada'){
   state='lavando';elapsed=0;stage='Enchendo';startMotor()
  }else if(state==='fim'&&!hand.load){
   hand.load='limpa';state='cesto';elapsed=0;stage='';rustle(900,.36,.17)
   if(idleGlass)pane.material=idleGlass
   else dirty=true
  }else{
   noteHUD(hand.load?hand.load==='limpa'?'Guarde as roupas limpas no cesto':'Roupas sujas · leve à lavadora':hand.prompt)
  }
 }
 function hint(load){
  if(state==='carregada')return 'E · Iniciar lavagem'
  if(state==='lavando')return 'E · Observar lavagem'
  if(state==='fim')return load?'Devolva as roupas ao cesto':'E · Retirar roupas limpas'
  return load==='levando'?'E · Colocar roupas':load==='limpa'?'Lavadora vazia':'Lavadora · pegue roupas no cesto'
 }
 function tick(dt){
  const remote=Boolean(idleGlass)!==cidade.active
  const distance=remote?Infinity:cam.position.distanceTo(machine.position),running=state==='lavando'
  if(ending){stopMotor();return}
  if(running){
   let left=Math.min(duration-elapsed,dt),omega=0
   while(left>1e-7){
    let step=Math.min(left,1/90);elapsed+=step;left-=step
    let t=elapsed
    stage=t<4?'Enchendo':t<21?'Lavando':t<25?'Drenando':t<30?'Centrifugando':'Finalizando'
    const ramp=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
    let level=-1.18+1.068*ramp(t,0,4)*(1-ramp(t,21,25))
    omega=3.18*Math.tanh(2.7*Math.sin((t-2)*1.07))*ramp(t,1,4)*(1-ramp(t,21,24))+8*ramp(t,24,27)*(1-ramp(t,29,31.65))
    if(t<4)sim.kick(-.44,step*5)
    sim.physics(step,omega,level)
    lastLevel=level
    glass.uniforms.time.value=t
    glass.uniforms.turn.value+=omega*step
    glass.uniforms.suds.value=ramp(t,1,6)*(1-ramp(t,22,29))
    glass.uniforms.water.value=level
   }
   soundAt(omega,distance)
   if(elapsed>=duration-.0001){state='fim';stopMotor();dirty=true}
  }
  readout()
  const nearby=distance<(idleGlass?11:4.3)
  if((dirty||running&&roomTime-lastFrame>=.024)&&nearby){
   sim.render(elapsed,['carregada','lavando','fim'].includes(state));lastFrame=roomTime;dirty=false
  }
  if(!nearby&&running)dirty=true
 }
 return {machine,key,use,hint,tick,get sim(){return sim},get state(){return state},get level(){return lastLevel},
  get volume(){return levelGain},get stage(){return stage},get motor(){return motor}}
}

// Desenha o gabinete, os comandos e os aros em lotes. Os originais ficam
// disponíveis ao Raycaster para que a mira identifique a máquina certa.
function batchWashers(scene,stations){
 const groups=new Map()
 for(const {machine} of stations){
  machine.updateMatrix()
  for(const part of machine.children){
   if(part.name==='LCD'||part.name==='Vigia')continue
   const id=part.geometry.uuid+part.material.uuid
   if(!groups.has(id))groups.set(id,{part,poses:[]})
   part.updateMatrix()
   groups.get(id).poses.push(new T.Matrix4().multiplyMatrices(machine.matrix,part.matrix))
   part.visible=false
  }
 }
 for(const {part,poses} of groups.values()){
  const copies=new T.InstancedMesh(part.geometry,part.material,poses.length)
  poses.forEach((pose,i)=>copies.setMatrixAt(i,pose))
  copies.receiveShadow=part.receiveShadow
  copies.castShadow=part.castShadow
  scene.add(copies)
 }
}

// Cada ambiente tem seu cesto, sua carga em mãos e suas máquinas.
// As oito estações da Nuvem podem trabalhar simultaneamente.
function laundryRoom(scene,layout=null){
 const shop=!!layout,bin=shop?basket.clone():basket
 const hand={load:'',prompt:shop?'Pegue roupas no cesto central':'Pegue roupas no cesto atrás de você'}
 const cloth=bin.getObjectByName('Roupa'),stations=[]
 let observed=null
 if(shop){
  bin.position.fromArray(layout.basket);scene.add(bin)
  const empty=makeDrum(),idleGlass=washGlass(empty)
  empty.render(0,false)
  for(const xyz of layout.machines){
   const machine=laundry.machine.clone(),lcd=liveTexture(512,170)
   machine.position.fromArray(xyz);machine.rotation.y=pi
   machine.getObjectByName('LCD').material=lcd.mat
   scene.add(machine)
   stations.push(washerCycle(machine,lcd,idleGlass))
  }
  batchWashers(scene,stations)
 }else{
  const lcd=liveTexture(512,170)
  stations.push(washerCycle(modelWasher(lcd),lcd))
 }
 const first=stations[0]
 function use(g){
  if(g===bin){
   if(hand.load){
    if(hand.load==='limpa')noteHUD('Roupas guardadas · cesto disponível')
    hand.load=''
   }else if(shop||first.state==='cesto')hand.load='levando'
   else inspect(bin)
  }else{
   const station=stations.find(s=>s.key===g)
   if(!station)return false
   if(station.state==='lavando')observed=station
   station.use(hand)
  }
  cloth.visible=!hand.load&&(shop||first.state==='cesto')
  return true
 }
 function hint(g){
  if(g===bin){
   if(hand.load==='levando')return 'E · Devolver roupas'
   if(hand.load==='limpa')return 'E · Guardar roupas limpas'
   return shop||first.state==='cesto'?'E · Pegar roupas　 /　 I · Examinar':'E · Examinar o cesto'
  }
  return stations.find(s=>s.key===g)?.hint(hand.load)
 }
 function tick(dt){
  for(const s of stations)s.tick(dt)
 }
 function status(){
  if(hand.load==='levando')return 'Roupas sujas · leve à lavadora'
  if(hand.load==='limpa')return 'Roupas limpas · guarde no cesto'
  if(shop){
   const busy=stations.flatMap((s,i)=>s.state==='fim'||s.state==='lavando'?
    [String(i+1).padStart(2,'0')+' · '+tr(s.state==='fim'?'PRONTA':s.stage)]:[])
   if(busy.length)return busy.join('　/　')
  }
  if(stations.some(s=>s.state==='fim'))return 'Lavagem concluída · retire as roupas'
  if(stations.some(s=>s.state==='carregada'))return 'Pressione E na lavadora para começar'
 }
 return {hint,use,tick,status,stations,bin,key:first.key,machine:first.machine,
  get observed(){return observed||first},get sim(){return first.sim},get state(){return hand.load||first.state},
  get level(){return first.level},get volume(){return first.volume},get stage(){return first.stage},get motor(){return first.motor}}
}
const laundry=laundryRoom(world)
activities.push(laundry)
