'use strict'
const $=id=>document.getElementById(id),canvas=renderer.domElement,keys=new Set(),ray=new T.Raycaster(),studio=new T.Scene(),eye=new T.PerspectiveCamera(39,1,.01,50),pivot=new T.Group()
const backdrop=document.createElement('canvas'),ctx=backdrop.getContext('2d')
let examined=null,refreshBackdrop=false,openedAt=0
function captureRoom(){
 // Preserve a perspectiva da exploração sem duplicar o objeto no fundo.
 examined.visible=false
 try{if(cidade.active)cidade.frame(0,previous);else ciclo.render()}finally{examined.visible=true}
 backdrop.width=Math.ceil(innerWidth/3);backdrop.height=Math.ceil(innerHeight/3)
 ctx.filter='blur(4px)'
 ctx.drawImage(canvas,-12,-12,backdrop.width+24,backdrop.height+24)
 studio.background?.dispose()
 studio.background=new T.CanvasTexture(backdrop)
 studio.background.colorSpace=T.SRGBColorSpace
 refreshBackdrop=false
 openedAt=performance.now()
}
const keyLight=new T.DirectionalLight(0xffefda,2.18);keyLight.position.set(3,5,4)
const rim=new T.DirectionalLight(0xffcd88,2);rim.position.set(-3,1,-3)
studio.add(pivot,keyLight,rim,new T.HemisphereLight(0xffffff,0xf0d4bd,1.54))
cam.position.set(3.68,1.57,3.47);cam.rotation.order='YXZ'
let yaw=.185,pitch=-.15,mode='menu',selected=null,zoom=1,drag=false,locked=false,lastRoom='',timer,previous=performance.now(),audio,gain,musicBus,effectBus,nextNote=0,beat=0
function resize(){
 refreshBackdrop=true
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight)
 for(let c of [cam,eye]){c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()}
}
resize();onresize=resize
function sound(){
 if(!audio){
 audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;gain.connect(audio.destination)
 musicBus=audio.createGain();effectBus=audio.createGain();musicBus.connect(gain);effectBus.connect(gain)
 nextNote=audio.currentTime+.1
 }
 audio.resume();volumeChange()
}
function volumeChange(){
 if(!audio)return
 musicBus.gain.setTargetAtTime($('music').value/100,audio.currentTime,.08)
 effectBus.gain.setTargetAtTime($('effects').value/100,audio.currentTime,.08)
 gain.gain.setTargetAtTime($('volume').value*.002,audio.currentTime,.08)
}
$('volume').oninput=volumeChange
function score(){
 if(!audio)return
 let now=audio.currentTime
 if(nextNote<now)nextNote=now+.1
 while(nextNote<now+.24){
 let bar=Math.floor(beat/8)%8,i=beat%8,chord=[[48,55,59,64,67],[45,52,60,64,71],[41,48,57,60,64],[43,50,57,62,67],[40,47,55,59,62],[45,52,55,60,64],[38,45,53,57,64],[43,50,55,60,62]][bar]
 function note(n,len,amp){
 const voice=audio.createOscillator(),env=audio.createGain(),t=nextNote
 voice.frequency.value=440*2**((n-69)/12);env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(amp,t+.075);env.gain.exponentialRampToValueAtTime(.0001,t+len)
 voice.connect(env).connect(musicBus);voice.start(t);voice.stop(t+len+.02)
 }
 if(i===0)note(chord[0]-12,5,.39)
 if(i!==7)note(chord[[0,1,2,3,1,4,2][i]],2.9,.29)
 if(i===3||i===6)note(chord[i===3?4:3]+12,2.45,.105)
 beat++;nextNote+=.46
 }
}
let lookX=0,lookY=0
function resetLook(){lookX=lookY=0}
function updateLook(dt){
 // Limita a rotação por quadro sem guardar excesso para o quadro seguinte.
 const seconds=Math.min(dt,.033)
 const horizontal=seconds*10,vertical=seconds*6
 yaw-=T.MathUtils.clamp(lookX,-horizontal,horizontal)
 pitch=T.MathUtils.clamp(pitch-T.MathUtils.clamp(lookY,-vertical,vertical),-1.45,1.45)
 resetLook()
}
function setMode(m){
 resetLook()
 if(m!=='play'){cidade.transito.som.pause();cancelHold();relogio.lower()}
 ciclo.running(m==='play')
 mode=m;cidade.reader.draw();magazine.schedule();keys.clear();drag=false
 $('menu').hidden=m!=='menu';$('hud').hidden=m!=='play';$('detail').hidden=m!=='inspect'
 canvas.style.cursor=m==='menu'||focusTask==='phone'?'default':m==='inspect'?'grab':'none'
}
function lock(){try{canvas.requestPointerLock()?.catch(()=>{})}catch{}}
$('start').onclick=()=>{
 if(mode!=='menu'||!$('settings').hidden||!magazine.ready)return
 sound();cidade.resume();$('finish').hidden=false;if(focusTask!=='phone'&&!cidade.reader.active)lock();setMode('play');$('start').textContent=tr('Continuar　→')
 $('tips').textContent=magazine.hint('WASD · andar　 Mouse · olhar　 E · interagir　 T · relógio　 Shift · correr　 Esc · menu')
 let shown=window.tutorialShown;try{shown ||= sessionStorage.getItem('ap18-intro')}catch{}
 if(!shown){
   try{sessionStorage.setItem('ap18-intro','1')}catch{}
   window.tutorialShown=true;$('tips').hidden=false
   window.tutorialTimer=setTimeout(()=>$('tips').hidden=true,5000)
 }else $('tips').hidden=true
}
function pause(){
 cidade.pauseVisit()
 setMode('menu');if(document.pointerLockElement)document.exitPointerLock()
}
document.onpointerlockchange=()=>{
 resetLook()
 const wasLocked=locked
 locked=document.pointerLockElement===canvas
 if(locked&&$("tips").textContent===tr("Clique para retomar o controle do mouse"))$("tips").hidden=true
 if(!locked&&(cidade.reader.active||cidade.mouseReleased()))return
 if(wasLocked&&!locked&&!cidade.modal&&mode==='play'&&focusTask!=='phone')pause()
}
onblur=()=>{keys.clear();drag=false;if(mode==='play')pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause();if(audio)document.hidden?audio.suspend():audio.resume()})
function inspect(g){
 if(!g)return
 setMode('inspect')
 examined=g;refreshBackdrop=true
 if(document.pointerLockElement===canvas)document.exitPointerLock()
 $('nameplate').textContent=tr(g.name);$('story').textContent=tr(g.userData.text)
 let copy=g.clone(),bounds=new T.Box3().setFromObject(copy),size=bounds.getSize(new V()).length()
 copy.position.sub(bounds.getCenter(new V()))
 pivot.clear();pivot.add(copy);pivot.scale.setScalar(2/size);pivot.rotation.set(bounds.max.y-bounds.min.y<size*.38?.97:.25,-.29,0);if(g===phone.tablePhone){copy.rotation.y=0;pivot.rotation.set(1.48,-.015,-.12)}zoom=1
}
function closeItem(restoreMouse){
 examined=null;pivot.clear();setMode('play');selected=null;$('hint').textContent=''
 $('dot').style.outline='none'
 if(restoreMouse&&!document.pointerLockElement){
  $('tips').hidden=false;$('tips').textContent=tr('Clique para retomar o controle do mouse')
  lock()
 }
}
onkeydown=event=>{
 if(mode==='menu'){magazine.key(event);return}
 const e={code:magazine.logical(event.code),repeat:event.repeat,isTrusted:event.isTrusted}
 if(cidade.key(e))return
 if(mode==='play'&&!focusTask&&!seated){
  if(e.code==='KeyT'){if(!e.repeat)relogio.toggle();return}
  if(relogio.raised&&(e.code==='KeyE'||e.code==='KeyI')){if(!e.repeat)relogio.toggle();return}
 }
 if(mode==='play'&&!cidade.active&&activityKey(e))return
 if(e.repeat)return
 if(e.code==='Escape'){if(mode==='play')pause();return}
 if(mode==='play'&&seated){if(e.code==='KeyW')standUp();return}
 if(e.code==='KeyE'){if(mode==='play'){let g=target();if(!useThing(g)&&!extraInteract(g))inspect(g)}else if(mode==='inspect')closeItem(e.isTrusted);return}
 if(mode==='play')keys.add(e.code)
}
onkeyup=e=>{if(mode==='menu')return;const code=magazine.logical(e.code);keys.delete(code);if(code==='KeyE')releaseHold()}
canvas.onmousedown=e=>{if(focusTask==='phone'){if(mode==='play')phone.click(e);return}if(mode==='play'&&!locked)lock();if(mode==='inspect')drag=true}
onmouseup=()=>drag=false
onmousemove=e=>{
 if(cidade.modal||cidade.reader.active)return
 if(focusTask==='phone'&&mode==='play'){phone.hover(e);return}
 let dx=e.movementX,dy=e.movementY
 if(mode==='inspect'&&drag){pivot.rotateOnWorldAxis(new V(0,1,0),dx*.009);pivot.rotateOnWorldAxis(new V(1,0,0),dy*.009)}
 if(mode==='play'&&!seated&&!focusTask&&(locked||e.buttons)){
 // Alguns drivers enviam o deslocamento de recentralização como movimento.
 if(!Number.isFinite(dx)||!Number.isFinite(dy))return
 if(Math.abs(dx)>Math.min(240,innerWidth*.35)||Math.abs(dy)>Math.min(180,innerHeight*.35))return
 const k=Number($('sense').value)*.000042
 lookX+=dx*k
 lookY+=dy*k
 }
}
onwheel=e=>{if(focusTask==='phone'&&mode==='play')phone.wheel(e);else if(mode==='inspect')zoom=T.MathUtils.clamp(zoom*Math.exp(-.001*e.deltaY),.58,1.42)}
function free(x,z){
 if(cidade.active)return cidade.free(x,z)
 return activities.every(a=>!a.free||a.free(x,z))&&extraFree(x,z)&&!blocks.some(([l,r,t,u])=>(x-Math.max(l,Math.min(r,x)))**2+(z-Math.max(t,Math.min(u,z)))**2<.0484)
}
function move(dt){
 let f=+keys.has('KeyW')-keys.has('KeyS'),s=+keys.has('KeyD')-keys.has('KeyA'),p=cam.position
 if(!f&&!s)return
 let d=dt*(keys.has('ShiftLeft')||keys.has('ShiftRight')?(cidade.active?6.7:3.65):(cidade.active?2.45:1.86))/Math.hypot(f,s),n=Math.ceil(d/.038)
 let dx=(s*Math.cos(yaw)-f*Math.sin(yaw))*d/n,dz=(-f*Math.cos(yaw)-s*Math.sin(yaw))*d/n
 for(let i=0;i<n;i++){
 if(cidade.active&&cidade.transito.andarNoTrem(dx,dz))continue
 if(free(p.x+dx,p.z))p.x+=dx
 if(free(p.x,p.z+dz))p.z+=dz
 if(cidade.active)cidade.transito.apoio()
 }
}
ray.far=2.45
function target(){
 cam.updateMatrixWorld();ray.setFromCamera({x:0,y:0},cam)
 const hit=ray.intersectObjects(world.children.filter(o=>o!==city),true).find(({object})=>{
  for(let o=object;o;o=o.parent)if(!o.visible)return false
  return true
 })
 return hit?.object.pick
}
function area(x,z){return z<4?x<6?'Sala':x<9.5?'Cozinha':'Lavanderia':z<5.2?'Corredor':x<4.5?'Escritório':x<9?'Dormitório':'Banheiro'}
let previousMenuFrame=false
function frame(now){
 requestAnimationFrame(frame)
 let realDt=Math.max(0,(now-previous)/1000),dt=Math.min(.06,realDt);previous=now;score()
 if(mode==='menu'&&previousMenuFrame&& !audio)return
 previousMenuFrame=true
 if(ending){kitchen.tick(0);laundry.tick(0);cidade.shopWash?.tick(0);return}
 ciclo.update()
 tickLife(mode==='play'?Math.min(realDt,.25):0,now)
 if(mode==='play')cidade.tick(dt,realDt)
 if(cidade.active&&mode!=='inspect'){cidade.frame(Math.min(realDt,.25),now);return}
 if(mode==='inspect'){
 if(refreshBackdrop)captureRoom()
 const t=T.MathUtils.clamp((now-openedAt)/230,0,1)
 const pop=$('reduce').checked?1:1-.55*(1-t)**3+1.5*t*(1-t)**2
 eye.position.z=4.28/Math.min(1,eye.aspect)/zoom/pop
 indoors.value=0;renderer.render(studio,eye);indoors.value=1;return
 }
 if(mode==='play'&&!cidade.modal){if(!seated&&!focusTask){updateLook(dt);move(dt)}else resetLook();updateExtra(seated?realDt:dt)}
 cam.rotation.set(pitch,yaw,0,'YXZ')
 if(mode==='play'){
 let current=cam.position.x>18?'Elevador':cam.position.x>12?'Hall · 18º andar':area(cam.position.x,cam.position.z)
 if(current!==lastRoom){
 lastRoom=current;$('room').textContent=tr(current);$('room').style.opacity=1;clearTimeout(timer);timer=setTimeout(()=>$('room').style.opacity=0,2300)
 }
 let g=seated||focusTask||relogio.raised?null:target()
 if(g!==selected||g){
 selected=g;$('hint').textContent=magazine.hint(seated?'W　·　Levantar':g?thingHint(g):'');$('dot').style.outline=g?'2px solid #ffce73':'none'
 }
 $('hint').style.top=seated?'4%':g===laundry.key?'75%':'55%'
 if(seated)$('hint').textContent=magazine.hint('W　·　Levantar')
 if(cam.position.x>18.45)$('hint').textContent=magazine.hint('E')+' · '+tr('Escolher andar')
 else if(!g&&!seated&&!focusTask)$('hint').textContent=''
 }
 birds.forEach((g,i)=>{g.position.x=((now*.0018+i*1.4)%60)-20;g.children.forEach((m,k)=>m.rotation.z=(k?1:-1)*(.25+.38*Math.sin(now*.005+i)))})
 animateRoom(now)
 updateMirror()
 ciclo.render()
 if(mode==='play'&&!cidade.modal&&!seated&&!focusTask)relogio.draw(realDt,now)
 if(mode==='play'&&seated)drawReading()
 if(mode==='play'&&focusTask==='tv')drawRemote()
 if(mode==='play'&&focusTask==='phone')phone.draw(now)
}
frame(previous)

// Efeitos curtos e suaves no mesmo controle de volume da música.
function cue(event){
 if(!audio||audio.state!=='running')return
 const t=audio.currentTime
 if(event==='paper'){
  const n=Math.floor(audio.sampleRate*.54),buf=audio.createBuffer(1,n,audio.sampleRate),samples=buf.getChannelData(0)
  let smooth=0
  for(let i=0;i<n;i++){
   smooth=.79*smooth+.21*(Math.random()*2-1)
   samples[i]=smooth*.22*Math.sin(i/n*pi)**2
  }
  let src=audio.createBufferSource();src.buffer=buf;src.connect(effectBus);src.start(t)
 }else{
  for(let i of [0,1]){
   let osc=audio.createOscillator(),env=audio.createGain(),start=t+i*.21
   osc.frequency.value=i?523.25:659.25
   env.gain.setValueAtTime(.0001,start);env.gain.exponentialRampToValueAtTime(.18,start+.028);env.gain.exponentialRampToValueAtTime(.0001,start+1.68)
   osc.connect(env).connect(effectBus);osc.start(start);osc.stop(start+1.7)
  }
 }
}
