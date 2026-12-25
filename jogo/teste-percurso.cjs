module.exports=async({js,send,sleep,snap})=>{
 const check=async(e)=>{if(!await js('!!('+e+')'))throw Error(e)}
 const run=async code=>js(code+';void 0')
 async function until(e){
  for(let i=0;i<180;i++){
   try{if(await js('!!('+e+')'))return}catch{}
   await sleep(125)
  }
  throw Error(e)
 }
 const shot=async name=>{await sleep(500);await snap('../docs/cidade/'+name)}
 await until("typeof magazine!=='undefined'&&magazine.ready")
 await run(`
 window.tap=code=>{onkeydown({code});onkeyup({code})}
 window.place=(x,z,a=pi,p=-.07)=>{if(!free(x,z))throw Error('Posição bloqueada '+[x,z]);cam.position.set(x,1.61,z);yaw=a;pitch=p}
 window.walk=(heading,steps)=>{yaw=heading;keys.add('KeyW');for(let i=0;i<steps;i++){move(.04);cidade.tick(.04)}keys.clear()}
 window.textVisit=()=>document.getElementById('visit').innerText
 window.oldTV=tvOn;tvOn=!tvOn
 setMode('play');doorAmount=doorTarget=1;liftAmount=liftTarget=1
 place(16,4.6);walk(-pi/2,39);updateExtra(.04)
 `)
 await check("cidade.modal&&!ending")
 await run("tap('Digit2')")
 await check("!cidade.modal&&!cidade.active")
 await run("tap('KeyE');tap('Digit1');tap('Digit2');onblur()")
 await check("mode==='menu'&&!cidade.active")
 await run("$('start').click()")
 await until("cidade.active&&mode==='play'")
 await run("walk(0,1050)")
 await check("cam.position.z<163&&cam.position.z>150")
 await run("tap('KeyT')")
 await check("relogio.raised")
 await run("tap('KeyT');tap('KeyM')")
 await check("cidade.modal&&textVisit().includes('City map')")
 await run("tap('KeyM');walk(pi,953)")
 await check("cam.position.z>251&&cam.position.z<257")
 console.log('Travessia nos dois sentidos, mapa, relógio e pausa durante viagem OK')
 await run("place(492.2,258);walk(pi,61);tap('KeyE')")
 await check("textVisit().includes('Espresso')")
 await run("tap('Digit1');tap('KeyE');place(494.96,262.21);tap('KeyE')")
 await check("cam.position.y===1.24")
 await shot('bebida')
 await run("tap('KeyE')")
 await check("cam.position.y===1.61&&!cidade.modal")
 await run("messageUntil=0;place(528.2,261,pi,-.105)")
 await shot('nuvem-entrada')
 await run(`
 window.shop=cidade.shopWash
 window.lookAtDevice=obj=>{
  const {x,y,z}=obj.position
  place(x,z-1.76,pi,-.6)
  cam.lookAt(x,y+.48,z-.33);yaw=cam.rotation.y;pitch=cam.rotation.x
 }
 window.ensure=(ok,msg)=>{if(!ok)throw Error(msg)}
 window.actOn=obj=>{lookAtDevice(obj);tap('KeyE')}
 window.advanceWash=seconds=>{
  for(let j=0;j<Math.round(seconds*10);j++)shop.tick(.1)
 }
 window.loadN=i=>{
  const s=shop.stations[i]
  actOn(shop.bin);actOn(s.machine)
  ensure(s.state==='carregada','carga '+i)
  actOn(s.machine);ensure(s.state==='lavando','partida '+i)
 }
 window.storeN=i=>{
  const s=shop.stations[i]
  ensure(s.state==='fim'&&!s.motor,'fim '+i)
  actOn(s.machine);ensure(s.state==='cesto','retirada '+i)
  actOn(shop.bin);ensure(shop.bin.getObjectByName('Roupa').visible,'devolução '+i)
 }
 ensure(shop.stations.length===8,'quantidade')
 for(const s of shop.stations){
  ensure(s.machine.children.length===laundry.machine.children.length&&s.machine.children.every((m,i)=>m.geometry===laundry.machine.children[i].geometry),'malha')
 }
 lookAtDevice(shop.bin);tap('KeyI')
 `)
 await check("mode==='inspect'&&examined===shop.bin")
 await sleep(320)
 await run("tap('KeyE');loadN(4);actOn(shop.stations[4].machine);advanceWash(1)")
 await check("focusTask==='wash'&&shop.observed===shop.stations[4]&&shop.observed.level<-.6")
 await shot('enchimento')
 await run(`
 const a=shop.observed
 const saved=a.level
 pause();shop.tick(0);ensure(saved===a.level,'pausa')
 setMode('play');advanceWash(5)
 ensure(a.stage==='Lavando'&&Math.abs(a.level+.112)<.003&&a.sim.heights.some(h=>Math.abs(h)>.004),'água')
 `)
 await shot('ciclo')
 await run(`
 const old=shop.observed.sim.fabrics[1].x
 tap('KeyW');ensure(!focusTask&&cam.position.y===1.61,'levantar')
 loadN(0);advanceWash(1)
 ensure(shop.stations[0].stage==='Enchendo'&&shop.stations[4].stage==='Lavando','processos independentes')
 ensure(shop.stations[0].sim!==shop.stations[4].sim&&shop.stations[4].sim.fabrics[1].x!==old,'tecidos')
 actOn(shop.stations[4].machine);advanceWash(15)
 ensure(shop.observed.stage==='Drenando','drenagem');advanceWash(4)
 ensure(shop.observed.stage==='Centrifugando','centrifugação')
 `)
 await shot('centrifugacao')
 await run(`
 tap('KeyE');advanceWash(13);storeN(4);storeN(0)
 for(const i of [1,2,3,5,6,7]){
  loadN(i);actOn(shop.stations[i].machine)
  ensure(focusTask==='wash'&&shop.observed===shop.stations[i],'observar '+i)
  tap('KeyE');advanceWash(32.1);storeN(i)
 }
 ensure(laundry.state==='cesto'&&!laundry.motor,'lavadora doméstica isolada')
 `)
 console.log('Oito lavadoras, ciclo de 32 s, câmera, inspeção, água, tecidos, pausa e cargas simultâneas OK')
 await run("place(546.2,258);walk(pi,51);walk(-pi/2,25);tap('KeyE')")
 await check("textVisit().includes('linen')")
 await run("tap('Digit1')")
 await check("!!document.querySelector('#visit .shirt')")
 await shot('previa')
 await run("tap('Escape')")
 console.log('Café, cesta, lavagem, retirada, inspeção e prévia OK')
 for(let n=0;n<2;n++){
  await run("place(510.2,253)")
  await sleep(200)
  await run("walk(pi,113)")
  console.log('Retorno',n,await js('[mode,cam.position.x,cam.position.z,cidade.modal]'))
  await until("cidade.modal&&textVisit().includes('Which floor')")
  await run("tap('Digit2')")
  await until("!cidade.active&&!cidade.modal")
  await check("tvOn!==oldTV&&doorTarget===1&&liftAmount===1&&cam.position.x>18.5&&mode==='play'")
  await run("walk(pi/2,110);updateExtra(.04)")
  await check("cam.position.x<12&&!cidade.modal")
  if(!n){
   await run("walk(-pi/2,110);updateExtra(.04);tap('Digit1')")
   await until("cidade.active")
  }
 }
 console.log('Ida e volta repetidas, estado doméstico preservado OK')
 await run("localStorage.setItem('ap18-idioma','pt-BR')")
 await send('Page.reload');await sleep(900)
 await until("typeof magazine!=='undefined'&&magazine.ready&&idioma.lang==='pt-BR'")
 await run("setMode('play');liftAmount=liftTarget=1;cam.position.set(19,1.57,4.6);updateExtra(.05)")
 await check("cidade.modal&&$('visit').innerText.includes('Térreo')")
 await run("onkeydown({code:'Digit1'})")
 await until('cidade.active')
 await run("onkeydown({code:'KeyM'})")
 await check("$('visit').innerText.includes('Mapa da cidade')")
 await run("onblur()")
 await check("mode==='menu'&&!cidade.modal")
 console.log('Português, perda de foco e retomada OK')
}
