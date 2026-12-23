'use strict'
// O mesmo corpo físico serve à mesa da sala e à vista em primeira pessoa.
function smartphone(screen){
 const units=new T.Group()
 const graphite=new T.MeshStandardMaterial({color:0x73675c,metalness:.47,roughness:.29})
 const edge=new T.MeshStandardMaterial({color:0xc0af96,metalness:.48,roughness:.29})
 const black=new T.MeshStandardMaterial({color:0x16191c,roughness:.23})
 const shape=(w,h,r)=>{
  const a=w/2,b=h/2,p=new T.Shape()
  p.moveTo(-a+r,-b);p.lineTo(a-r,-b);p.absarc(a-r,-b+r,r,-pi/2,0)
  p.lineTo(a,b-r);p.absarc(a-r,b-r,r,0,pi/2)
  p.lineTo(-a+r,b);p.absarc(-a+r,b-r,r,pi/2,pi)
  p.lineTo(-a,-b+r);p.absarc(-a+r,-b+r,r,pi,pi*1.5)
  p.closePath();return p
 }
 function layer(w,h,r,z,d,c){
  const s=shape(w,h,r)
  const geom=d?new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.00026,bevelSize:.00028,bevelSegments:3,curveSegments:12}):new T.ShapeGeometry(s,20)
  if(!d){
   let v=geom.attributes.position,uv=geom.attributes.uv
   for(let i=0;i<v.count;i++)uv.setXY(i,v.getX(i)/w+.5,v.getY(i)/h+.5)
  }
  return mesh(geom,c,0,0,z)
 }
 let old=parent;parent=units
 layer(.078,.151,.0138,-.004,.008,graphite)
 layer(.0776,.1505,.0137,.00391,.00041,edge)
 layer(.077,.15,.0134,.00432,.00049,black)
 const face=layer(.073,.146,.0119,.00515,0,screen.mat)
 face.name='Tela'
 const rear=print(512,1024,g=>{
  const grad=g.createLinearGradient(0,0,512,910)
  for(let [p,c] of [[0,'#d2ce9f'],[.23,'#adae82'],[.24,'#979e77'],[.49,'#9ea57e'],[.93,'#757f60'],[1,'#8b956e']])grad.addColorStop(p,c)
  g.fillStyle=grad;g.fillRect(0,0,512,1024);g.fillStyle='#fff8cd29';g.rotate(-.39);g.fillRect(60,180,90,960)
 })
 rear.roughness=.23
 layer(.076,.149,.013,-.00436,0,rear).rotation.y=pi
 for(let s of [-1,1]){
  for(let y of [.05,-.046])b(s*.03904,y,0,.0007,.0012,.0075,0x403c38)
  b(s*.03947,.021,0,.0012,s<0?.025:.016,.0037,graphite,.00052)
 }
 b(-.03943,.044,0,.0013,.009,.0037,edge,.0005)
 function circle(x,y,z,r,d,c){return cy(x,y,z,r,d,c).rotateX(pi/2)}
 circle(0,.067,.0053,.00213,.0002,black);circle(0,.067,.00546,.00117,.0001,0x253342)
 circle(-.0004,.0674,.00556,.0003,.0001,metal)
 for(let y of [.055,.031]){
  circle(.0219,y,-.00541,.0108,.0026,graphite)
  circle(.0219,y,-.0068,.0101,.00029,edge)
  circle(.0219,y,-.0071,.0095,.00038,black)
  circle(.0219,y,-.00734,.0055,.00016,0x1d2433)
  ring(.0219,y,-.0075,.0055,.0003,0x495867)
  circle(.0219,y,-.00756,.0038,.00014,0x0d111d)
  circle(.0231,y+.00153,-.0077,.00112,.00019,0x416399)
  circle(.024,y+.0021,-.00783,.00048,.00012,0xbcd8e5)
 }
 circle(.004,.044,-.00466,.0038,.0005,graphite);circle(.004,.044,-.00508,.0031,.00043,0xffecbc)
 b(0,-.07573,0,.012,.00058,.0035,black,.00025)
 for(let s of [-1,1])for(let i=0;i<5;i++)cy(s*(.013+i*.0032),-.07576,0,.00087,.0006,black)
 parent=old
 return units
}
function makePhone(){
 const apps=phoneApps()
 const original=smartphone(apps.screen)
 // A mesa conserva a tela inicial mesmo ao navegar no banheiro.
 const still=liveTexture(880,1760);still.g.drawImage(apps.screen.g.canvas,0,0)
 const tableModel=original.clone();tableModel.getObjectByName('Tela').material=still.mat
 tableModel.rotation.x=-pi/2
 const tablePhone=item('Celular','08:18 · “Cheguei bem. Daqui também dá pra ver a sua janela.”',2.51,.498,2.27,()=>parent.add(tableModel),-.32)
 const sensor=interactable('Vaso sanitário',toilet)
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(34,1,.01,3)
 const wrist=new T.Group();scene.add(wrist);wrist.add(original)
 const face=original.getObjectByName('Tela')
 scene.add(new T.HemisphereLight(0xfff6df,0xf6d0bc,1.65))
 const keyLight=new T.DirectionalLight(0xfff2df,2.05);keyLight.position.set(-2,3,3);scene.add(keyLight)
 const sunEdge=new T.DirectionalLight(0xffdf9c,1.9);sunEdge.position.set(2,1,-3);scene.add(sunEdge)
 // Deformação própria do apoio na mão esquerda. A geometria de leitura é imutável.
 const palm=hands[0].clone(),skin=palm.children[0]
 skin.geometry=handGeometry.clone()
 const pos=skin.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  let finger=T.MathUtils.smoothstep(-z,.055,.119)*T.MathUtils.smoothstep(y,-.25,-.13)
  let curl=T.MathUtils.smoothstep(.39-x,.0,.14)
  const thumb=T.MathUtils.smoothstep(z,.002,.038)*T.MathUtils.smoothstep(y,-.215,-.15)
  x+=thumb*.043
  x-=finger*curl*.143
  y+=finger*(.9*z+.095)+thumb*.031
  z+=finger*(-.067-z+.027*curl**5)
  x+=.27*(x-.399)*T.MathUtils.smoothstep(-y,.125,.208)
  pos.setXYZ(i,x,y,z)
 }
 skin.geometry.computeVertexNormals()
 palm.scale.setScalar(.279)
 palm.rotation.z=-.28
 palm.position.set(.057,-.038,.001)
 wrist.add(palm)
 const old=parent;parent=scene
 const denim=print(512,512,g=>{
  g.fillStyle='#455e63';g.fillRect(0,0,512,512)
  for(let i=0;i<512;i+=3){
   g.fillStyle='#d9dec828';g.fillRect(i,0,1,512);g.fillStyle='#14323b31';g.fillRect(0,i,512,1)
  }
  for(let x=0;x<512;x+=64){
   g.fillStyle='#263b4333';g.fillRect(x,0,2,512)
   for(let y=0;y<512;y+=8){g.fillStyle='#cfbe9144';g.fillRect(x+3,y,1,4)}
  }
 })
 for(let s of [-1,1]){
  let knee=ball(s*.142,-.195,-.47,.137,.221,.185,denim)
  knee.rotation.x=-.68
 }
 parent=world
 // Detalhes na parede à frente do assento, fora da circulação.
 rod([11.827,1.36,5.61],[11.827,1.36,6.37],.016,metal)
 for(let z of [5.61,6.37])rod([11.827,1.36,z],[11.937,1.36,z],.024,metal)
 b(11.818,1.075,5.99,.071,.614,.464,0x99b9aa,.035)
 for(let y of [.833,.852])b(11.779,y,5.99,.007,.009,.409,iv)
 b(11.78,1.034,6.933,.29,.052,.79,oak,.022)
 cy(11.75,1.166,6.873,.078,.213,iv,.76)
 for(let i=0;i<9;i++){
  let end=[11.74+.074*Math.sin(i*4),1.35+.135*Math.sin(i*2)**2,6.87+.155*Math.cos(i*4)]
  rod([11.75,1.24,6.873],end,.0037,sage)
  ball(...end,.051,.046,.058,i%3?iv:gold)
 }
 cy(11.745,1.139,7.154,.052,.163,sage)
 cy(11.745,1.24,7.154,.018,.052,dark);b(11.745,1.269,7.135,.022,.012,.072,dark,.005)
 parent=old
 let direction=0,progress=0,previousTime=0,clicked=false
 const pointer=new T.Raycaster()
 function uv(e){
  if(progress<1||direction<0)return
  const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2
  pointer.setFromCamera({x,y},eye)
  const p=pointer.intersectObject(face,false)[0]?.uv
  if(p)return [p.x*440,(1-p.y)*880]
 }
 function enter(){
  focusOn('phone',9.62,1.216,6.29,-1.866,-.269,56)
  document.body.classList.add('phone')
  renderer.domElement.style.cursor='default';apps.home()
  direction=1;progress=0;previousTime=performance.now();clicked=false
  if(document.pointerLockElement)document.exitPointerLock()
 }
 function leave(gesture){
  if(direction<0||apps.app)return
  apps.chat.leave();direction=-1;previousTime=performance.now()
  if(gesture){clicked=true;lock()}
 }
 function tick(dt){
  if(!dt||focusTask!=='phone')return
  if(direction>0&&progress===1)apps.tick(dt)
  const now=performance.now()
  const delta=Math.max(0,now-previousTime);previousTime=now
  progress=T.MathUtils.clamp(progress+direction*(calmMotion.matches?1:Math.min(140,delta)/530),0,1)
  if(direction<0&&progress===0){
   direction=0;unfocus();document.body.classList.remove('phone')
   renderer.domElement.style.cursor='none'
   if(clicked&&!document.pointerLockElement){$('tips').textContent='Clique para retomar o controle do mouse';$('tips').hidden=false}
   return
  }
  const t=progress*progress*(3-2*progress)
  cam.position.copy(savedView.p).lerp(new T.Vector3(9.62,1.216,6.29),t)
  const turn=-1.866-savedView.yaw
  yaw=savedView.yaw+Math.atan2(Math.sin(turn),Math.cos(turn))*t
  pitch=T.MathUtils.lerp(savedView.pitch,-.269,t)
  cam.fov=T.MathUtils.lerp(savedView.fov,56,t);cam.updateProjectionMatrix()
 }
 function draw(now){
  const eased=progress*progress*(3-2*progress),rise=1-eased
  eye.aspect=cam.aspect;eye.updateProjectionMatrix()
  wrist.position.set(-.052*rise,-.207*rise+.004,-.293-.058*rise-Math.max(0,.102/eye.aspect-.293))
  wrist.rotation.set(-.46*rise,.055+.36*rise,.019+.28*rise)
  apps.paint()
  renderer.autoClear=false;renderer.clearDepth();indoors.value=0
  renderer.render(scene,eye);indoors.value=1;renderer.autoClear=true
 }
 function click(e){
  if(e.button!==0)return
  const point=uv(e);if(point)apps.click(...point)
 }
 function hover(e){
  const point=uv(e)
  renderer.domElement.style.cursor=point&&apps.find(...point)?'pointer':'default'
 }
 function wheel(e){
  if(uv(e))apps.wheel(e.deltaY*(e.deltaMode===1?22:e.deltaMode===2?590:1))
 }
 function key(e){if(!e.repeat&&['KeyE','KeyW'].includes(e.code)&&progress===1)leave(e.isTrusted)}
 function help(){return apps.app?'Clique em ‹ Início para voltar':'Clique em um aplicativo　 /　 E ou W · Levantar'}
 return {sensor,apps,face,eye,tablePhone,draw,click,hover,wheel,key,help,get progress(){return progress},
  hint:g=>g===sensor?'E · Sentar e usar o celular':'',
  use(g){if(g!==sensor)return false;enter();return true},tick,status(){}}
}
const phone=makePhone()
activities.push(phone)
