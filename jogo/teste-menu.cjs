module.exports=async({js,send,sleep,snap})=>{
 const check=async(expr,msg)=>{if(!await js(expr))throw Error(msg)}
 const run=code=>js(code+';void 0')
 async function until(expr){
  for(let i=0;i<130;i++){
   if(await js('!!('+expr+')'))return
   await sleep(100)
  }
  throw Error(expr)
 }
 const resize=(width,height)=>send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false})
 await until("document.querySelector('#intro.ready')")
 const t=Date.now()
 await sleep(550);await snap('marca')
 await resize(640,360);await sleep(180);await snap('marca-compacta')
 await until("document.getElementById('intro')?.hidden")
 console.log('Marca até menu',Date.now()-t)
 await check("!audio&&magazine.ready&&[...$('scenes').children].every(i=>i.naturalWidth===1920)",'recursos')
 await snap('revista')
 // Conferência das quatro composições em duas larguras, sem novas cópias das fotos.
 const frames=[]
 for(const [width,height] of [[640,360],[1064,605]]){
  await resize(width,height)
  await run("document.body.classList.add('reduced')")
  for(let i=0;i<4;i++){
   await run("$('dots').children["+i+"].click()")
   await sleep(100)
   frames.push((await send('Page.captureScreenshot',{format:'jpeg',quality:79})).data)
  }
 }
 await run("document.body.classList.remove('reduced');$('dots').firstChild.click()")
 await resize(960,1080)
 await run(`const sheet=document.createElement('div');sheet.style='position:fixed;inset:0;z-index:99;display:grid;grid-template-columns:1fr 1fr;background:black';document.body.append(sheet);
 for(const i of [0,4,1,5,2,6,3,7]){
  const image=new Image();image.src='data:image/jpeg;base64,'+${JSON.stringify(frames)}[i];image.width=480;image.height=270;sheet.append(image)
 }`)
 await sleep(500);await snap('ambientes')
 await run("sheet.remove()");await resize(640,360)
 await until('magazine.index===1')
 await run("$('next').click();$('prev').click();$('dots').lastChild.click();$('stop').click()")
 await sleep(7350);await check("magazine.index===3",'pausa')
 await run("$('stop').click();$('options').click()")
 await check("!$('mix').hidden",'áudio')
 await run("for(const id of ['music','effects']){$(id).value=id==='music'?0:63;$(id).oninput()} $('sections').children[1].click();$('sense').value=51;$('sense').oninput();$('reduce').click()")
 await check("!$('view').hidden&&document.body.classList.contains('reduced')=== $('reduce').checked",'câmera')
 await run("document.querySelector('[data-page=bindings]').click();$('KeyE').click();onkeydown({code:'KeyW'})")
 await check("$('conflict').textContent.startsWith(tr('Tecla já usada em '))",'conflito')
 await run("onkeydown({code:'KeyQ'});$('settings').scrollTop=0")
 await resize(1064,605);await sleep(300);await snap('opcoes')
 await check("magazine.logical('KeyQ')==='KeyE'&&!magazine.logical('KeyE')",'teclas')
 await sleep(6900);await check("magazine.index===3",'opções')
 await run("onkeydown({code:'Escape'});$('start').click();$('start').click()")
 await sleep(800)
 await check("mode==='play'&&musicBus.gain.value<.001&&Math.abs(effectBus.gain.value-.63)<.002",'canais')
 await run("inspect(items[0]);onkeydown({code:'KeyQ'});pause()")
 await check("!examined&&mode==='menu'",'remapear em inspeção')
 await send('Page.reload');await sleep(1500);await until("document.getElementById('intro')?.hidden")
 await check("magazine.logical('KeyQ')==='KeyE'&&$('sense').value==='51'",'persistência')
 await run("$('options').click();document.querySelector('[data-page=bindings]').click();$('resetKeys').click()")
 await check("magazine.logical('KeyE')==='KeyE'",'padrões')
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`
  Object.defineProperty(window,'localStorage',{get(){throw Error('sem armazenamento')}})
  const original=HTMLImageElement.prototype.decode
  HTMLImageElement.prototype.decode=function(){
   if(this.parentNode.id==='intro')this.removeAttribute('src')
   if(this.parentNode.id==='scenes'){this.removeAttribute('src');this.onerror()}
   return original.call(this)
  }`})
 await send('Page.reload');await sleep(1500);await until("document.getElementById('intro')?.hidden")
 await check("magazine.ready&&$('intro').firstChild.hidden&&magazine.index===1&&$('sense').value==='36'",'fallback')
 console.log('Menu, fotos, pausa, opções, teclas, persistência, recursos ausentes OK')
}