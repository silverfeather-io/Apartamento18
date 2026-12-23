module.exports=async({js,send,sleep,snap})=>{
 const ok=async(expr,reason)=>{if(!await js(expr))throw Error(reason)}
 const press=async code=>{
  for(let type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,code,key:code==='Escape'?'Escape':code.slice(-1).toLowerCase(),windowsVirtualKeyCode:code==='Escape'?27:code.charCodeAt(3)})
 }
 const point=async id=>await js(`(()=>{
 const b=phone.apps.buttons.find(b=>b.id===${JSON.stringify(id)}&&b.y+b.h/2>0&&b.y+b.h/2<880)
 if(!b)throw Error('Controle não encontrado: '+${JSON.stringify(id)})
 const p=phone.face.localToWorld(new V(((b.x+b.w/2)/440-.5)*.073,(.5-(b.y+b.h/2)/880)*.146,0)).project(phone.eye)
 return {x:(p.x+1)*innerWidth/2,y:(1-p.y)*innerHeight/2}
 })()`)
 const click=async id=>{
  let p=await point(id)
  for(let type of ['mouseMoved','mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,...p,button:'left',clickCount:1})
 }
 await js(`
 window.aimSeat=()=>{
 setMode('play');cam.position.set(10.46,1.57,6.52);cam.lookAt(new V(9.62,.52,6.29))
 yaw=cam.rotation.y;pitch=cam.rotation.x
 window.pose=[cam.position.clone(),yaw,pitch,cam.fov]
 }
 aimSeat();void 0`)
 await sleep(430)
 await ok("free(cam.position.x,cam.position.z)&&target()===phone.sensor",'mira vaso')
 await snap('vaso')
 await press('KeyE');await sleep(1250)
 await ok("focusTask==='phone'&&phone.progress===1&&!document.pointerLockElement",'sentar')
 if(process.argv.includes('--chat')){
  const chat='phone.apps.chat'
  await click('Chat');await ok(chat+'.history.length===0','vazio');await click('home')
  await js('phone.tick(10);void 0')
  await press('KeyW');await sleep(1100);await press('KeyE');await sleep(1200)
  await js('phone.tick(11);void 0')
  await press('Escape');await sleep(4100)
  await ok("mode==='menu'&&!phone.apps.chat.history.length",'pausa e saída precoce')
  await js("document.getElementById('start').click();void 0")
  await sleep(450);await ok('!phone.apps.chat.history.length','antes de 15 segundos')
  await sleep(4100);await ok("!phone.apps.app&&phone.apps.chat.banner",'notificação optativa')
  await snap('notificacao')
  await press('KeyE');await sleep(1150);await press('KeyE');await sleep(1250)
  await ok(chat+'.unread&&!phone.apps.chat.banner','não lida')
  await click('Chat');await click('reply0');await sleep(350);await snap('lilian')
  await click('home');await click('Chat')
  await ok(chat+'.history.length===3&&!phone.apps.chat.unread','histórico')
  await click('reply0');await click('home');await click('Chat')
  await js('phone.tick(18);void 0')
  await ok(chat+'.history.length===5&&!phone.apps.chat.choices.length&&!phone.apps.chat.banner','encerramento')
  await ok(`(()=>{
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const c=lilianChat()
    c.tick(14.99,false);if(c.history.length)return false
    c.tick(.02,false);if(!c.banner)return false
    c.read();const first=c.choices[i];c.reply(first);c.reply(first)
    if(c.history.length!==3||c.history[2]!==first[1])return false
    if(i<2){
     const second=c.choices[j];c.reply(second)
     if(c.history[4]!==second[1])return false
    }
    if(c.choices.length)return false
   }
   return true
  })()`,'ramos')
  await send('Page.reload');await sleep(5300)
  await ok("!phone.apps.chat.history.length&&mode==='menu'",'reinício')
  await js("setMode('play');phone.use(phone.sensor);void 0")
  await sleep(1250);await click('Mural')
  await js("phone.tick(15);phone.apps.paint();void 0")
  await ok("phone.apps.app==='Mural'",'não interromper')
  await click('notice')
  await ok("phone.apps.app==='Chat'&&!phone.apps.chat.unread",'abrir pelo aviso')
  await click('reply2');await ok('!phone.apps.chat.choices.length','recusar')
  console.log('Chat, pausa, retorno, ramos, aviso e reinício OK')
  return
 }
 await snap('celular')
 await click('Mural');await sleep(320);await ok("phone.apps.app==='Mural'",'mural');await snap('mural')
 await click('home')
 console.log('entrada e clique OK')
 await click('Mural');await click('like0')
 await ok("phone.apps.likes.has(0)",'curtida')
 await send('Input.dispatchMouseEvent',{type:'mouseWheel',deltaX:0,deltaY:502,x:528,y:300})
 await sleep(180);await ok('phone.apps.scroll>400','rolagem')
 await press('KeyE');await press('KeyW');await ok("focusTask==='phone'&&phone.apps.app==='Mural'",'bloqueio')
 await click('home');await click('Calculadora')
 for(const id of ['1','2',',','5','×','8','=','+','2','8','='])await click(id)
 await ok("phone.apps.calc.entry==='128'",'aritmética')
 await sleep(240);await snap('calculadora')
 for(const id of ['÷','0','='])await click(id)
 await ok('phone.apps.calc.error','zero')
 for(const id of ['C','9','−','3','=','÷','2','='])await click(id)
 await ok("phone.apps.calc.entry==='3'",'recuperação')
 await click('home');await click('Mesa');await sleep(230);await snap('mesa')
 await click('add0');await click('add1');await click('cart');await click('plus0');await click('minus1')
 await ok("phone.apps.cart.join()==='2,0,0,0'",'quantidades')
 await click('confirm');await ok("phone.apps.page==='feito'&&phone.apps.cart.every(n=>n===0)",'simulação')
 await click('home');await click('Bitcoin')
 for(let i=0;i<90;i++){if(!await js('phone.apps.quote.busy'))break;await sleep(100)}
 console.log('CoinLore no HTML',await js("[phone.apps.quote.status,phone.apps.quote.price>0,phone.apps.quote.when>0]"))
 await click('refresh')
 await ok("phone.apps.quote.status.startsWith('Aguarde')",'limite')
 await send('Network.enable')
 await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0})
 await sleep(240);await click('refresh')
 await ok("phone.apps.quote.failed&&(phone.apps.quote.price===null||phone.apps.quote.stale())",'offline')
 await send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1})
 await sleep(200)
 const mock=await send('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
 let t=120000,calls=0,fail=false
 const api=newQuote(async()=>{calls++;return {ok:!fail,json:async()=>[{id:90,symbol:'BTC',price_usd:'25'}]}},()=>t)
 await api.refresh()
 if(api.price!==25||api.stale())return 'válido'
 t+=16000;await api.refresh();if(calls!==1)return 'cache'
 t+=61000;if(!api.stale())return 'idade'
 fail=true;await api.refresh()
 if(api.price!==25||!api.stale()||api.when!==120000)return 'antigo'
 const none=newQuote(async()=>({ok:false}));await none.refresh()
 if(!none.failed||none.price!==null)return 'sem serviço'
 return 'OK'
 })()`})
 if(mock.result.value!=='OK')throw Error('API '+mock.result.value)
 console.log('rede ausente, erro HTTP, cache e expiração OK')
 await click('home');await press('KeyW');await sleep(1150)
 const restored="!focusTask&&cam.position.equals(pose[0])&&yaw===pose[1]&&pitch===pose[2]&&cam.fov===pose[3]&&mode==='play'"
 await ok(restored,'retorno W')
 await press('KeyE');await sleep(1100)
 await ok("focusTask==='phone'&&phone.apps.likes.has(0)",'segunda entrada')
 await click('Mesa');await press('Escape');await sleep(200)
 await ok("mode==='menu'&&focusTask==='phone'",'pausa')
 await js("document.getElementById('start').click();void 0")
 await sleep(300);await ok("mode==='play'&&phone.apps.app==='Mesa'&&!document.pointerLockElement",'retomar')
 await click('home');await press('KeyE');await sleep(1200)
 await ok(restored,'retorno E')
 await js("inspect(phone.tablePhone);void 0");await sleep(790);await snap('aparelho')
 await js("pivot.rotation.set(Math.PI/2,0,Math.PI+.15);void 0");await sleep(420);await snap('verso')
 await press('KeyE')
 console.log('aplicativos, restauração e inspeção OK')
}
