module.exports=async({test,shot,js,sleep})=>{
await test(`
 window.check=(ok,name)=>{if(!ok)throw Error(name)}
 window.aim=(x,z,a,b,c)=>{check(free(x,z),'posição '+x+','+z);cam.position.set(x,1.57,z);cam.lookAt(new V(a,b,c));yaw=cam.rotation.y;pitch=cam.rotation.x;return target()}
 window.press=code=>{onkeydown({code});onkeyup({code})}
 setMode('play');world.updateMatrixWorld(true);sound()
 check(aim(3.56,2.35,2.933,.51,2.25)===remoteKey,'mira controle')
 let p=cam.position.clone()
 for(let i=0;i<2;i++){
 press('KeyE');check(focusTask==='tv','pegar')
 press('KeyF');check(tvOn,'ligar')
 const images=new Set()
 for(let j=0;j<4;j++){images.add(tvImage.map.image.toDataURL().slice(-3200));press('KeyD')}
 check(images.size===4,'canais')
 press('KeyA');check(channel===3,'canal anterior');press('KeyD')
 press('KeyF');press('KeyE');check(!tvOn&&remote.visible&&cam.position.equals(p),'guardar')
 }
 return 'TV OK'`)
await shot('tv',"press('KeyE');press('KeyF')")
await js("press('KeyF');press('KeyE');void 0")
await test(`
 check(aim(1.49,7.49,2.14,1.23,8.52)===monitor,'monitor')
 press('KeyE');check(mode==='inspect','E curto');press('KeyE')
 onkeydown({code:'KeyE'});holdAt-=1350;onkeyup({code:'KeyE'});check(!focusTask&&mode==='play','cancelar')
 window.chairReturn=cam.position.clone()
 onkeydown({code:'KeyE'});holdAt-=3001;tickLife(0,performance.now());onkeyup({code:'KeyE'})
 check(focusTask==='game','segurar')
 check(!validPiece(-1,0,forms[0])&&!validPiece(9,0,forms[0]),'bordas')
 piece={x:0,y:19,shape:forms[0],id:0};field[19].fill(1,2);settle()
 check(lines===1&&points>=100&&field[19].every(n=>!n),'linha')
 press('KeyW');press('KeyA');press('KeyD');press('KeyS')
 check(piece.y===1,'descida')
 for(let i=0;i<50&&!gameOver;i++)press('Space')
 check(gameOver,'fim');press('KeyR');check(!gameOver&&!points,'reinício')
 press('KeyE');check(cam.position.equals(chairReturn),'restaurar')
 press('KeyE');press('KeyE')
 onkeydown({code:'KeyE'});holdAt-=3100;onkeyup({code:'KeyE'})
 return 'Monitor OK'`)
await shot('computador',"press('KeyA');press('Space');press('KeyD');press('Space')")
await js("press('KeyE');void 0")
await js("aim(1.49,7.49,2.14,1.23,8.52);onkeydown({code:'KeyE'});void 0")
await sleep(1460)
await test("check(!focusTask&&$('dot').classList.contains('busyRing'),'anel');return 'Anel OK'")
await sleep(1900)
await test("check(focusTask==='game','entrada após 3 s');onkeyup({code:'KeyE'});press('KeyE');return '3 s OK'")
await test(`
 window.waitKitchen=s=>{for(let i=0;i<Math.round(s*60);i++)kitchen.tick(1/60)}
 window.openFridge=()=>{
 check(aim(6.59,1.61,6.59,1,2.99)===kitchen.fridgeKey,'mira geladeira')
 press('KeyE');waitKitchen(1.5);check(kitchen.opening===1,'abrir')
 }
 window.prep=i=>{
 const tray=aim(6.59,2.31,6.59,i?1.07:.718,3.17)
 check(tray===kitchen.choices[i],'escolha '+tray?.name)
 check(kitchen.opening===1,'porta aberta')
 check(free(cam.position.x,cam.position.z),'posição na frente da porta')
 press('KeyE');waitKitchen(1)
 check(kitchen.phase==='levar','seleção com porta obstruída')
 check(kitchen.opening>0&&kitchen.free(cam.position.x,cam.position.z),'segurança da porta')
 cam.position.z=1.61
 waitKitchen(1.5);check(kitchen.phase==='levar'&&kitchen.opening===0,'retirada')
 check(aim(8.53,1.37,8.58,.95,.54)===kitchen.board,'mira tábua');press('KeyE')
 check(aim(8.53,1.37,8.92,.966,.66)===kitchen.knifeKey,'faca');press('KeyE');check(kitchen.phase==='cortar','cortar')
 }
 window.cook=()=>{
 waitKitchen(2.55);check(kitchen.phase==='cortado','cortes')
 aim(8.53,1.37,8.55,.97,.46);press('KeyE')
 check(kitchen.phase==='panela','pedaços')
 check(aim(6.68,1.38,6.425,1.08,.64)===kitchen.pan,'mira panela');press('KeyE')
 check(kitchen.phase==='fogo','fogão')
 }
 openFridge()
 return 'Geladeira OK'`)
await shot('geladeira','aim(6.59,1.61,6.59,1.07,3.17)')
await test("prep(1);waitKitchen(.18)")
await shot('corte','void 0')
await test("cook();waitKitchen(1)")
await shot('preparo','void 0')
await test(`
 check(kitchen.flame.visible,'fogo')
 const nearGas=kitchen.gasLevel,jetHeight=kitchen.flame.children[0].scale.y
 cam.position.set(3.68,1.57,3.47);waitKitchen(.2)
 check(nearGas>0&&kitchen.gasLevel<nearGas*.3&&jetHeight!==kitchen.flame.children[0].scale.y,'gás e chama')
 
 window.dinner=kitchen.dinner
 window.serveMeal=()=>{
  waitKitchen(10)
  check(kitchen.phase==='pronto'&&dinner.plate.visible&&!kitchen.flame.visible,'pronto')
  check(aim(7.22,1.42,7.22,.982,.56)===dinner.plate,'mirar refeição')
  press('KeyI');check(mode==='inspect','inspeção');press('KeyE')
  window.posBefore=cam.position.clone()
  press('KeyE');check(focusTask==='comer','refeição')
  waitKitchen(.83)
  setMode('menu');tickLife(0,performance.now());check(dinner.task==='comer','pausa')
  setMode('play')
 }
 window.cleanDish=()=>{
  waitKitchen(6)
  check(kitchen.phase==='sujo'&&!focusTask&&cam.position.equals(posBefore),'retorno')
  aim(6.59,1.61,6.59,1,2.99);waitKitchen(.5)
  check(kitchen.phase==='sujo'&&dinner.plate.visible,'sair e voltar')
  check(aim(7.75,1.41,7.75,1,.5)===dinner.plate,'mirar pia')
  press('KeyE');waitKitchen(1.6)
  const waterBefore=dinner.jet.geometry.attributes.position.getX(0)
  setMode('menu');tickLife(0,performance.now())
  check(dinner.jet.geometry.attributes.position.getX(0)===waterBefore&&dinner.task==='louca','pausa da pia')
  setMode('play')
  check(dinner.water.visible&&focusTask==='louca','água')
  let p=dinner.jet.geometry.attributes.position.getX(0)
  waitKitchen(.1);check(p!==dinner.jet.geometry.attributes.position.getX(0),'movimento')
 }
 window.finishMeal=()=>{
  waitKitchen(6)
  check(!focusTask&&!dinner.water.visible&&!dinner.plate&&kitchen.phase==='livre','limpeza')
 }
 serveMeal()`)
 await shot('sopa','void 0')
 await shot('louca','cleanDish()')
 await test(`finishMeal();openFridge();prep(0);cook();serveMeal()`)
 await shot('macarrao','void 0')
 await test(`cleanDish();finishMeal()
 $('volume').value=0;volumeChange()
 
 for(const i of [0,1]){
  openFridge()
  check(aim(6.59,1.61,6.59,i?1.07:.718,3.17)===kitchen.choices[i],'bandeja livre')
  press('KeyE');waitKitchen(.2)
  check(kitchen.opening>0&&kitchen.opening<1,'fechamento imediato')
  waitKitchen(1.3)
  check(kitchen.opening===0&&kitchen.phase==='levar','fechar sem obstrução')
 }
 return 'Sopa, macarrão, consumo, pausa e pia OK'`)
await sleep(850)
await test(`
 check(gain.gain.value<.001,'volume zero')
 window.loadWash=()=>{
 check(aim(10.89,2.7,11.51,.56,3.24)===basket,'cesto');press('KeyE')
 check(laundry.state==='levando','transporte')
 check(aim(11.39,2.12,11.39,.46,1.13)===laundry.key,'lavadora');press('KeyE')
 check(laundry.state==='carregada','carregar');press('KeyE')
 check(laundry.state==='lavando'&&laundry.motor,'motor')
 }
 window.advanceWash=s=>{for(let i=0;i<Math.floor(10*s);i++)laundry.tick(.1)}
 window.finishWash=()=>{
 advanceWash(33)
 check(laundry.state==='fim'&&!laundry.motor&&laundry.volume===0,'parada')
 aim(11.39,2.12,11.39,.46,1.13);press('KeyE')
 check(laundry.state==='limpa','retirada')
 aim(10.89,2.7,11.51,.56,3.24);press('KeyE')
 check(laundry.state==='cesto','reinício')
 }
 loadWash();press('KeyE');check(focusTask==='wash','observar');advanceWash(1);check(laundry.level<-.65,'enchimento')
 return 'Lavadora OK'`)
await shot('enchimento','void 0')
await shot('lavagem','advanceWash(6)')
await test(`
 check(Math.abs(laundry.level+.112)<.003&&laundry.sim.heights.some(h=>Math.abs(h)>.004),'ondas')
 press('KeyW');check(!focusTask&&cam.position.y===1.57,'levantar');const last=laundry.sim.fabrics[1].x,near=laundry.volume
 cam.position.set(3.68,1.57,3.47);advanceWash(1)
 check(laundry.volume<near*.3&&Math.abs(last-laundry.sim.fabrics[1].x)>.001,'distância e roupas')
 aim(11.39,2.12,11.39,.46,1.13)
 advanceWash(16);check(laundry.level<-.7,'drenagem')
 return 'Água e distância OK'`)
await shot('centrifuga',"press('KeyE');advanceWash(1)")
await test("press('KeyE');finishWash();loadWash();finishWash();return 'Dois ciclos OK'")
}
