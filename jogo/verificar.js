(()=>{
const ok=(v,m)=>{if(!v)throw Error(m)}
const orig=cam.position.clone(),rot=cam.quaternion.clone()
world.updateMatrixWorld(true)
let q=[[37,35]],seen=new Set(['37,35']),rooms=new Set()
for(let [i,j] of q){
 rooms.add(area(i/10,j/10))
 for(let [x,z] of [[i+1,j],[i-1,j],[i,j-1],[i,j+1]]){
 if(x<0||x>120||z<0||z>90)throw Error('Saída da planta')
 let k=x+','+z
 if(!seen.has(k)&&free(x/10,z/10)){seen.add(k);q.push([x,z])}
 }
}
ok(rooms.size===7,'Planta')
setMode('play')
yaw=0
for(const [key,axis,direction] of [['KeyA','x',-1],['KeyD','x',1],['KeyS','z',1],['KeyW','z',-1]]){
 cam.position.copy(orig);keys.add(key);move(.06);keys.clear()
 ok((cam.position[axis]-orig[axis])*direction>.05,key)
}
yaw=.185;cam.position.copy(orig)
const misses=[]
for(let g of items){
 if(g.userData.action)continue
 let box=new T.Box3().setFromObject(g),p=box.getCenter(new V()),hit=false
 for(let r of [1.1,.7,1.6,2,.44]){
 for(let j=0;j<16;j++){
 let x=Math.round((p.x+r*Math.sin(j*pi/8))*10),z=Math.round((p.z+r*Math.cos(j*pi/8))*10)
 if(!seen.has(x+','+z))continue
 cam.position.set(x/10,1.57,z/10)
 for(let offset of [0,.31,-.31]){
 let t=p.clone();t.y+=offset*(box.max.y-box.min.y);cam.lookAt(t)
 if(target()===g){hit=true;break}
 }
 if(hit)break
 }
 if(hit)break
 }
 if(!hit){misses.push(g.name);continue}
 let pos=cam.position.clone(),before=g.matrixWorld.clone()
 onkeydown({code:g.name==='Cesto de palha'?'KeyI':'KeyE'});onkeyup({code:'KeyE'});ok(mode==='inspect'&&pivot.children.length===1,g.name)
 onkeydown({code:'KeyW'});ok(!keys.size,'movimento')
 drag=true;onmousemove({movementX:40,movementY:10});ok(pivot.rotation.x!==.29,'giro')
 onwheel({deltaY:-2000});ok(zoom===1.42,'zoom')
 onkeydown({code:'Escape'});document.onpointerlockchange()
 ok(mode==='inspect'&&examined===g&&zoom===1.42,'Esc ou perda da captura fechou a inspeção')
 onkeydown({code:'KeyE'});ok(mode==='play'&&pos.equals(cam.position)&&before.equals(g.matrixWorld),'retorno')
}
yaw=0;cam.position.copy(orig);keys.add('KeyW');move(.1);let slow=orig.z-cam.position.z
cam.position.copy(orig);keys.add('ShiftLeft');move(.1);ok(orig.z-cam.position.z>slow,'corrida')
for(let i=0;i<100;i++)move(.06)
ok(cam.position.z>.27&&cam.position.z<.34,'colisão janela')
keys.clear();cam.position.copy(orig);cam.quaternion.copy(rot);yaw=.185
const oldYaw=yaw,oldPitch=pitch
function mouse(x,y){
 onmousemove({movementX:x,movementY:y,buttons:1})
 updateLook(1/60)
}
pitch=0
mouse(0,10);ok(pitch<0,'abaixo do horizonte')
mouse(0,-20);ok(pitch>0&&yaw===oldYaw,'acima do horizonte')
let before=pitch
mouse(960,-540)

ok(yaw===oldYaw&&pitch===before,'chicote ao recentralizar: '+Math.round((yaw-oldYaw)*180/Math.PI)+' graus horizontais')
for(let sign of [-1,1]){
 for(let i=0;i<180;i++)mouse(0,sign*14)
 ok(Math.abs(pitch)<Math.PI/2&&pitch*sign< -1.25&&yaw===oldYaw,'limite vertical '+[sign,pitch,yaw,oldYaw,mode,typeof updateLook])
 const stop=pitch
 mouse(0,-sign*6);ok((pitch-stop)*sign>0,'reversão imediata')
}
mouse(12,0);ok(yaw<oldYaw,'giro horizontal')
yaw=oldYaw;pitch=oldPitch
onmousemove({movementX:22,movementY:12,buttons:1})
setMode('menu');setMode('play');updateLook(1/60)
ok(yaw===oldYaw&&pitch===oldPitch,'retomada sem salto')
sound();score();ok(beat>0,'som');$('volume').value=0;volumeChange()
return {camera:'OK',rooms:[...rooms],reachable:q.length,inspected:items.filter(o=>!o.userData.action).length-misses.length,misses,audio:audio.state}
})()



