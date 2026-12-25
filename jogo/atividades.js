'use strict'
// As atividades compartilham o enquadramento e deixam a câmera de exploração intacta.
const findItem=name=>items.find(g=>g.name===name)
const television=findItem('Televisão'),monitor=findItem('Monitor'),basket=findItem('Cesto de palha')
let focusTask='',savedView,holdAt=null,roomTime=0,message='',messageUntil=0
const activities=[]
function noteHUD(text,duration=3){message=text;messageUntil=roomTime+duration}
function focusOn(task,x,y,z,angle,tilt,fov){
 relogio.lower()
 savedView={p:cam.position.clone(),yaw,pitch,fov:cam.fov}
 keys.clear();resetLook();focusTask=task;cam.position.set(x,y,z);yaw=angle;pitch=tilt;cam.fov=fov;cam.updateProjectionMatrix()
 $('hud').classList.add('busy');$('tips').hidden=true;selected=null;$('hint').textContent=''
}
function unfocus(){
 if(!savedView)return
 cam.position.copy(savedView.p);yaw=savedView.yaw;pitch=savedView.pitch;cam.fov=savedView.fov;cam.updateProjectionMatrix()
 cam.rotation.set(pitch,yaw,0,'YXZ')
 keys.clear();resetLook();focusTask='';savedView=null;selected=null
 $('hud').classList.remove('busy');$('activity').textContent='';$('guide').textContent=''
}
function liveTexture(width,height){
 const image=document.createElement('canvas');image.width=width;image.height=height
 const map=new T.CanvasTexture(image);map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 return {g:image.getContext('2d'),map,mat:new T.MeshBasicMaterial({map,toneMapped:false})}
}
function bindPick(root,obj){root.traverse(n=>{if(n.isMesh)n.pick=obj});return root}
function interactable(name,body){const obj=new T.Group();obj.name=name;obj.userData.action='activity';bindPick(body,obj);return obj}
function disk(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,pi*2);g.fillStyle=c;g.fill()}
function label(g,text,x,y,size,color='#fff5d4',font='Segoe UI'){g.fillStyle=color;g.font='600 '+size+'px '+font;g.fillText(text,x,y)}
function grad(g,h,colors){const gr=g.createLinearGradient(0,0,0,h);colors.forEach((c,i)=>gr.addColorStop(i/(colors.length-1),c));g.fillStyle=gr;g.fillRect(0,0,960,h)}
function cancelHold(){holdAt=null;$('dot').classList.remove('busyRing')}
function releaseHold(){
 if(holdAt===null)return
 const elapsed=performance.now()-holdAt;cancelHold()
 if(mode!=='play'||target()!==monitor)return
 if(elapsed>=3000)startGame()
 else if(elapsed<420)inspect(monitor)
 else noteHUD('Abertura cancelada',1.2)
}
function activityKey(e){
 if(e.code==='Escape')return false
 if(kitchen.dinner.task)return true
 if(focusTask==='phone'){phone.key(e);return true}
 if(focusTask==='wash'){
  if(!e.repeat&&(e.code==='KeyE'||e.code==='KeyW'))unfocus()
  return true
 }
 if(focusTask==='tv'){
  if(!e.repeat){
   if(e.code==='KeyE'){remote.visible=true;unfocus()}
   if(e.code==='KeyF')tvOn=!tvOn
   if(['KeyA','KeyD'].includes(e.code)){channel=(channel+(e.code==='KeyD'?1:3))%4;tvOn=true}
   tune()
  }
  return true
 }
 if(focusTask==='game'){
  if(e.code==='KeyE'&&!e.repeat)endGame()
  else if(!e.repeat||['KeyS','KeyA','KeyD'].includes(e.code))playKey(e.code)
  return true
 }
 if(!seated&&e.code==='KeyI'&&!e.repeat){
  let g=target()
  if(g&&g===kitchen.dinner.plate&&kitchen.phase==='pronto')inspect(g)
  else if(g&&items.includes(g)&&!g.userData.action)inspect(g)
  return true
 }
 return false
}
function useThing(g){
 if(!g)return false
 if(g===remoteKey){remote.visible=false;focusOn('tv',3.63,1.19,1.26,-pi/2,-.065,43);return true}
 if(g===monitor){holdAt=performance.now();$('dot').classList.add('busyRing');return true}
 return activities.some(a=>a.use(g))
}
function thingHint(g){
 if(g===remoteKey)return 'E　·　Pegar controle da TV'
 if(g===monitor)return holdAt===null?'E · Examinar　 /　 Segure E por 3 s · Jogar':'Continue segurando E'
 for(const a of activities){let h=a.hint(g);if(h)return h}
 return actionHint(g)
}
function tickLife(dt,now){
 roomTime+=dt
 if(holdAt!==null){
  if(mode!=='play'||target()!==monitor)cancelHold()
  else{
   $('dot').style.setProperty('--arc',Math.min(360,(now-holdAt)*.12)+'deg')
   if(now-holdAt>=3000){cancelHold();startGame()}
  }
 }
 if(tvOn&&roomTime-lastTV>.055&&cam.position.x<6.3)paintTV(roomTime)
 if(focusTask==='game'&&dt)gameTick(dt)
 for(const a of activities)a.tick(dt)
 cidade.shopWash?.tick(dt)
 let guide='',help=''
 if(kitchen.dinner.task)guide=''
 else if(focusTask==='phone')help=phone.help()
 else if(focusTask==='tv'){guide=tvOn?'0'+(channel+1)+'　 /　 '+channels[channel]:'TV desligada';help='A / D · Canal　　F · '+(tvOn?'Desligar':'Ligar')+'　　E · Guardar'}
 else if(focusTask==='wash'){
  const watching=(cidade.active?cidade.shopWash:laundry).observed
  help=(watching.state==='fim'?'Lavagem concluída':tr(watching.stage))+'　 /　 E · Levantar'
 }
 else if(focusTask==='game')help='A / D · Mover　 W · Girar　 S · Descer　 Espaço · Soltar　 E · Sair'
 else if(!seated)guide=roomTime<messageUntil?message:activities.map(a=>a.status()).filter(Boolean).join('　•　')
 if(mode==='play'){guide=magazine.hint(guide||'');help=magazine.hint(help||'')}
 if($('guide').textContent!==guide)$('guide').textContent=guide
 if($('activity').textContent!==help)$('activity').textContent=help
}
// Controle físico sobre a mesa de centro. A cópia de primeiro plano usa a mesma malha.
const remote=group(2.933,.508,2.25,-.19,()=>{
 b(0,0,0,.069,.032,.196,dark,.015)
 cy(-.017,.017,-.068,.009,.006,red)
 ring(0,.017,-.021,.018,.004,iv).rotation.x=pi/2
 cy(0,.018,-.021,.01,.006,sage)
 for(let i=0;i<9;i++)b((i%3-1)*.016,.018,.024+Math.floor(i/3)*.021,.012,.005,.009,i===6?gold:metal,.002)
})
const remoteKey=interactable('Controle da TV',remote)
const overlayTV=new T.Scene(),tvEye=new T.PerspectiveCamera(48,1,.01,10),held=remote.clone()
held.rotation.set(.94,-.1,-.19);held.scale.setScalar(1.35)
const grip=hands[1].clone()
// A pegada é própria do controle, sem deformar a malha compartilhada com o livro.
const gripMesh=grip.children[0]
gripMesh.geometry=handGeometry.clone()
const gripVertices=gripMesh.geometry.attributes.position
for(let i=0;i<gripVertices.count;i++){
 const x=gripVertices.getX(i),z=gripVertices.getZ(i)
 const bend=T.MathUtils.smoothstep(-z,.022,.066)
 const u=Math.max(0,.388-x)
 gripVertices.setX(i,x+bend*(u-.051*Math.sin(u*16)))
 gripVertices.setZ(i,z+bend*((-.054+.019*Math.cos(u*30))-z))
}
gripMesh.geometry.computeVertexNormals()
grip.rotation.x=-pi/2;grip.scale.setScalar(.685);grip.position.set(-.238,.003,-.06);held.add(grip)
overlayTV.add(held,new T.HemisphereLight(0xfff4de,0xdac8a0,2.7))
function drawRemote(){
 tvEye.aspect=cam.aspect;tvEye.updateProjectionMatrix()
 held.position.set(.273*cam.aspect,-.273,-.84)
 renderer.autoClear=false;renderer.clearDepth();renderer.render(overlayTV,tvEye);renderer.autoClear=true
}
const tvPanel=television.getObjectByName('Painel TV'),offMaterial=tvPanel.material,tvImage=liveTexture(960,540)
const channels=['Serra do Sol','Jardim de corais','Jazz na varanda','Órbita']
let channel=0,tvOn=false,lastTV=-1
function tune(){tvPanel.material=tvOn?tvImage.mat:offMaterial;if(tvOn)paintTV(roomTime)}
function paintTV(t){
 lastTV=t
 const {g,map}=tvImage
 g.save()
 if(channel===0){
  grad(g,540,['#518ca1','#ffdca3','#d98254']);disk(g,653,185,94,'#fff3b8')
  for(let i=0;i<5;i++){
   g.beginPath();g.moveTo(0,540)
   for(let x=0;x<=968;x+=4)g.lineTo(x,230+i*67+54*Math.sin(x*.009+i*3+t*.025)+18*Math.sin(x*.021+i)+7*Math.sin(x*.053))
   g.lineTo(960,540);g.fillStyle=['#bc8164','#95585a','#485361','#284c4a','#183637'][i];g.fill()
  }
  for(let i=0;i<7;i++){let x=(t*35+i*44)%1200-120,y=114+Math.sin(i)*24;g.beginPath();g.moveTo(x-16,y);g.lineTo(x,y+Math.sin(t*4+i)*7);g.lineTo(x+16,y);g.strokeStyle='#132e39';g.lineWidth=3;g.stroke()}
 }else if(channel===1){
  grad(g,540,['#52dfcb','#16688a','#0b2849'])
  for(let i=0;i<38;i++){
   let x=i*27;g.beginPath();g.moveTo(x,550);g.bezierCurveTo(x+18,486,x-20,453,x+28*Math.sin(t+i),420+58*Math.sin(i));g.lineWidth=12;g.lineCap='round';g.strokeStyle=i%2?'#e77b65':'#f7b078';g.stroke()
   disk(g,x,510-(t*34+i*73)%510,3+i%5,'#e3ffff66')
  }
  for(let i=0;i<13;i++){
   g.save();g.translate((i*143+t*(57+i*2))%1160-95,120+i*19+30*Math.sin(t+i));g.scale(.56+i*.045,1)
   g.fillStyle=i%3?'#ffcd63':'#fff2cb';g.beginPath();g.moveTo(-25,0);g.lineTo(-63,22);g.lineTo(-63,-22);g.fill();g.beginPath();g.ellipse(0,0,44,19,0,0,pi*2);g.fill();disk(g,28,-4,4,'#153750');g.restore()
  }
 }else if(channel===2){
  grad(g,540,['#702741','#c7513f','#f2a557'])
  disk(g,686,265,223,'#251f31')
  for(let r=94;r<217;r+=6){g.beginPath();g.arc(686,265,r,0,pi*2);g.strokeStyle='#ffffff23';g.stroke()}
  disk(g,686,265,80,'#fbb555');disk(g,686+53*Math.cos(t),265+53*Math.sin(t),10,'#953545');disk(g,686,265,8,'#271926')
  label(g,'JAZZ',65,260,124,'#ffe6a2','Georgia');label(g,'na varanda',72,317,54,'#fff1cf','Georgia')
  for(let i=0;i<36;i++){g.fillStyle='#ffd788';g.fillRect(77+i*9,428,5,-20-40*Math.sin(i*12+t*2)**2)}
 }else{
  grad(g,540,['#090e29','#323869','#a35071'])
  for(let i=0;i<220;i++)disk(g,(i*123.34+t*5)%960,(i*73.22)%540,1+Math.sin(i+t)*.8,'#fffff2')
  g.translate(500,270);g.rotate(-.27)
  const planet=g.createRadialGradient(-70,-90,20,0,0,167);planet.addColorStop(0,'#ffedb8');planet.addColorStop(.55,'#e89d7a');planet.addColorStop(1,'#562f59')
  disk(g,0,0,162,planet)
  for(let r=234;r<340;r+=4){g.beginPath();g.ellipse(0,0,r,r*.22,0,-1.08,pi+1.08);g.strokeStyle='#f2bcb886';g.lineWidth=3;g.stroke()}
  disk(g,326*Math.cos(t*.45),147*Math.sin(t*.45),23,'#d1b2d6')
 }
 g.restore();g.fillStyle='#11283099';g.fillRect(34,28,102,45);label(g,'SF　0'+(channel+1),48,60,24);map.needsUpdate=true
}

// Jardim Suspenso. Mosaicos de 2, 3 e 5 células em uma estufa de 10 por 20.
const garden=liveTexture(960,540)
const wallpaper=monitor.children.slice(3)
parent=monitor
const display=panel(0,.45,.067,.774,.42,garden.mat)
parent=world
display.pick=monitor;display.visible=false
const forms=['11','111','10/11','101/111','010/111/010','110/011/001','11/11/10','111/010/010'].map(code=>code.split('/').flatMap((row,y)=>[...row].flatMap((c,x)=>c==='1'?[[x,y]]:[])))
const petals=['#ffbf63','#e37d65','#8bd6b5','#e698ab','#b0acd9','#62c3d5','#e7dc82','#a2c873']
let field,piece,points,lines,clockFall,gameOver,nextSeed,bag=[]
function seedPiece(){
 if(!bag.length){
  bag=forms.map((_,i)=>i)
  for(let i=bag.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
 }
 return bag.pop()
}
function validPiece(x,y,shape){
 return shape.every(([i,j])=>x+i>=0&&x+i<10&&j+y>=0&&j+y<20&&!field[y+j][x+i])
}
function sprout(){
 let id=nextSeed;nextSeed=seedPiece()
 piece={id,x:4,y:0,shape:forms[id]}
 clockFall=0;gameOver=!validPiece(piece.x,0,piece.shape)
}
function resetGame(){
 field=Array.from({length:20},()=>Array(10).fill(0));points=lines=0;bag=[];nextSeed=seedPiece();sprout();drawGarden()
}
function startGame(){
 focusOn('game',2.14,1.23,7.47,pi,0,32)
 cam.fov=2*Math.atan(Math.max(.286,.414/cam.aspect)/1.023)*180/pi;cam.updateProjectionMatrix()
 wallpaper.forEach(o=>o.visible=false);display.visible=true;resetGame()
}
function endGame(){display.visible=false;wallpaper.forEach(o=>o.visible=true);unfocus()}
function settle(){
 for(let [x,y] of piece.shape)field[y+piece.y][x+piece.x]=piece.id+1
 let keep=field.filter(row=>row.includes(0)),n=20-keep.length
 while(keep.length<20)keep.unshift(Array(10).fill(0))
 field=keep;points+=n*n*100+5;lines+=n;sprout()
}
function fall(){
 if(validPiece(piece.x,piece.y+1,piece.shape)){piece.y++;return true}
 settle();return false
}
function playKey(key){
 if(gameOver){if(key==='KeyR')resetGame();return}
 const {x,y,shape}=piece
 if(key==='KeyW'){
  const max=Math.max(...shape.map(p=>p[1]))
  const turned=shape.map(([i,j])=>[max-j,i])
  for(let offset of [0,-1,1,-2,2])if(validPiece(x+offset,y,turned)){piece.x+=offset;piece.shape=turned;break}
 }
 if(key==='KeyA'||key==='KeyD'){
  const dx=key==='KeyA'?-1:1
  if(validPiece(x+dx,y,shape))piece.x+=dx
 }
 if(key==='KeyS'){if(fall())points++;clockFall=0}
 if(key==='Space')while(fall())points+=2
 drawGarden()
}
function gameTick(dt){
 clockFall+=dt
 if(!gameOver&&clockFall>Math.max(.19,.89-lines*.023)){clockFall=0;fall();drawGarden()}
}
function drawGarden(){
 const {g,map}=garden
 grad(g,540,['#102f38','#18504d','#287066'])
 function tile(x,y,id,ghost=false){
  g.beginPath();g.roundRect(x+1,y+1,21,21,5)
  if(ghost){g.strokeStyle='#89aa98';g.lineWidth=1.6;g.stroke();return}
  g.fillStyle=petals[id];g.fill();g.fillStyle='#fff8';g.fillRect(x+5,y+3,12,2)
  g.beginPath();g.ellipse(x+12,y+12,3.5,7,.8,0,pi*2);g.fillStyle='#18312855';g.fill()
 }
 for(let i=0;i<60;i++)disk(g,(i*219)%960,(i*37)%540,1+i%3,'#fce29e44')
 for(let s of [-1,1])for(let j=0;j<8;j++){
  g.beginPath();g.ellipse(480+s*(427-10*j),532-j*12,22,83,s*(.5+j*.08),0,pi*2);g.fillStyle=j%2?'#4d9583':'#317561';g.fill()
 }
 label(g,idioma.lang==='en'?'Hanging':'Jardim',53,139,71,'#ffe0aa','Georgia');label(g,idioma.lang==='en'?'Garden':'Suspenso',56,200,53,'#ffefce','Georgia')
 label(g,'P O N T O S',62,297,19,'#a6d5b5');label(g,String(points).padStart(5,'0'),58,364,59)
 label(g,'P R Ó X I M A',666,118,20,'#a6d5b5')
 for(const [x,y] of forms[nextSeed])tile(719+x*23,163+y*23,nextSeed)
 label(g,'L I N H A S',669,297,19,'#a6d5b5');label(g,String(lines).padStart(2,'0'),667,364,59)
 g.fillStyle='#10242c';g.fillRect(352,17,256,506)
 for(let y=0;y<20;y++)for(let x=0;x<10;x++){
  const i=field[y][x],u=355+x*25,v=20+y*25
  g.fillStyle='#17343a';g.fillRect(u,v,24,24)
  if(i)tile(u,v,i-1)
 }
 if(!gameOver){
  let floor=piece.y
  while(validPiece(piece.x,floor+1,piece.shape))floor++
  for(let [x,y] of piece.shape){
   tile(355+(piece.x+x)*25,20+(floor+y)*25,piece.id,true)
   tile(355+(piece.x+x)*25,20+(piece.y+y)*25,piece.id)
  }
 }else{
  g.fillStyle='#10242cf2';g.fillRect(303,180,354,161)
  label(g,'Fim da rodada',342,246,38,'#ffda96','Georgia');label(g,'R  ·  Jogar novamente',358,297,24)
 }
 map.needsUpdate=true
}
