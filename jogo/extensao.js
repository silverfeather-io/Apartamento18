'use strict'
let apartmentDoor,liftLeft,liftRight,doorAmount=0,doorTarget=0,liftAmount=0,liftTarget=0,seated=false,seatReturn=null,readingTime=0,ending=false
const dynamicActions={}
function action(name,x,y,z,w,h,d,kind){
 const g=item(name,'',x,y,z,()=>{b(0,0,0,w,h,d,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}))})
 g.traverse(o=>{if(o.isMesh)o.castShadow=false})
 g.userData.action=kind;dynamicActions[kind]=g;return g
}
action('Sofá',.77,.63,2.58,.1,.1,.1,'sit')
sofa.traverse(o=>{if(o.isMesh&&!o.pick)o.pick=dynamicActions.sit})
action('Porta do apartamento',12,1.08,4.6,.16,2.15,1.08,'door').children[0].raycast=()=>{}
group(12,0,5.14,0,()=>{
 apartmentDoor=group(0,0,0,0,()=>{
 b(0,1.07,-.54,.074,2.14,1.08,wal,.025)
 b(-.062,1.02,-.91,.11,.06,.12,gold,.02)
 })
})
// A rotação da porta ocorre ao redor da dobradiça.
for(let [x,z,n] of [[13.2,2.19,17],[15.6,2.19,16],[13.4,7.01,15],[16,7.01,14]]){
 group(x,0,z,z<4?0:pi,()=>{
 b(0,1.07,0,1.02,2.14,.075,wal,.025)
 b(.35,1.03,.06,.06,.1,.08,gold,.02)
 const plate=print(256,128,g=>{g.fillStyle='#364c43';g.fillRect(0,0,256,128);g.fillStyle='#ffe6b3';g.font='bold 70px Georgia';g.textAlign='center';g.fillText(String(n),128,90)})
 panel(0,1.72,.043,.37,.19,plate)
 })
}
group(0,0,0,0,()=>{
 b(15,.0,4.6,6,.04,5,oak);b(15,2.85,4.6,6,.1,5,iv)
 wall(15,2.1,6,.12);wall(15,7.1,6,.12)
 wall(18,2.95,.12,1.7);wall(18,6.25,.12,1.7);b(18,2.5,4.6,.12,.6,1.6,iv)
 b(19,-.08,4.6,2,.16,1.8,metal);b(19,2.85,4.6,2,.1,1.8,iv)
 wall(20,4.6,.12,1.8);wall(19,3.7,2,.12);wall(19,5.5,2,.12)
 liftLeft=group(18,0,4.2,0,()=>b(0,1.1,0,.08,2.2,.79,metal))
 liftRight=group(18,0,5,0,()=>b(0,1.1,0,.08,2.2,.79,metal))
 b(17.93,1.22,5.72,.08,.3,.17,dark,.02)
 b(17.88,1.24,5.72,.035,.1,.09,gold,.01)
})
action('Botão do elevador',17.88,1.24,5.72,.16,.29,.19,'lift')
function updateExtra(dt){
 if(ending)return
 if(!seated){
   doorAmount+=Math.sign(doorTarget-doorAmount)*Math.min(Math.abs(doorTarget-doorAmount),dt*1.6)
   liftAmount+=Math.sign(liftTarget-liftAmount)*Math.min(Math.abs(liftTarget-liftAmount),dt*1.3)
   apartmentDoor.rotation.y=-doorAmount*pi/2
   liftLeft.position.z=4.2-liftAmount*.8;liftRight.position.z=5+liftAmount*.8
   if(liftAmount>.96&&cam.position.x>18.45&&Math.abs(cam.position.z-4.6)<.65){
     ending=true;setMode('end');$('ending').hidden=false
     if(document.pointerLockElement)document.exitPointerLock()
     if(gain)gain.gain.setTargetAtTime(0,audio.currentTime,.4)
   }
 }else{
  const page=Math.floor(readingTime/10);readingTime+=dt
  if(Math.floor(readingTime/10)!==page)cue('paper')
 }
}
function sitDown(){
 relogio.lower()
 seatReturn={position:cam.position.clone(),yaw,pitch};seated=true;$('hud').classList.add('reading');readingTime=0
 cam.position.set(1.13,1.12,2.58);yaw=-pi/2;pitch=-.12;keys.clear();resetLook()
}
function standUp(){
 if(!seatReturn)return
 cam.position.copy(seatReturn.position);yaw=seatReturn.yaw;pitch=seatReturn.pitch
 seated=false;selected=null;$('hint').textContent='';$('hud').classList.remove('reading');seatReturn=null;keys.clear();resetLook()
}
function extraFree(x,z){
 if(x>11.7&&x<12.3&&Math.abs(z-4.6)<.76&&doorAmount<.94)return false
 if(x>17.7&&x<18.3&&Math.abs(z-4.6)<.99&&liftAmount<.96)return false
 if(doorAmount>.01){
 const dx=x-12,dz=z-5.14,a=doorAmount*pi/2
 const along=dx*Math.sin(a)-dz*Math.cos(a)
 if(Math.hypot(dx-Math.sin(a)*T.MathUtils.clamp(along,0,1.08),dz+Math.cos(a)*T.MathUtils.clamp(along,0,1.08))<.258)return false
 }
 return true
}
function extraInteract(g){
 if(!g?.userData.action)return false
 if(g.userData.action==='sit')sitDown()
 if(g.userData.action==='door'&&doorClear())doorTarget=doorTarget?0:1
 if(g.userData.action==='lift'&&!liftTarget){liftTarget=1;cue('bell')}
 return true
}
function doorClear(){
 const {x,z}=cam.position
 return x<=11.7||x>=13.42||z<3.78||z>5.44
}
function actionHint(g){
 return g?.userData.action==='sit'?'E　·　Sentar e ler':g?.userData.action==='door'?(!doorClear()?'Dê um passo para trás':doorTarget?'E　·　Fechar porta':'E　·　Abrir porta'):g?.userData.action==='lift'?(liftTarget?'Entre na cabine':'E　·　Chamar elevador'):'E　·　'+g.name
}
