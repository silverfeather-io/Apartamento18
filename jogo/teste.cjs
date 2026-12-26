const {spawn}=require('child_process'),fs=require('fs'),path=require('path')
const dir=fs.mkdtempSync(path.join(require('os').tmpdir(),'ap18-'))
const executable=process.env.CHROME_PATH||({darwin:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',win32:'C:/Program Files/Google/Chrome/Application/chrome.exe'}[process.platform]||'google-chrome')
const chrome=spawn(executable,['--headless=new','--enable-unsafe-swiftshader','--no-first-run','--remote-debugging-port=0','--user-data-dir='+dir,'--window-size=1080,700','about:blank'],{windowsHide:true,stdio:'ignore'})
const sleep=t=>new Promise(r=>setTimeout(r,t))
async function run(){
 let port
 for(let i=0;i<80&&!port;i++){await sleep(100);try{port=fs.readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0]}catch{}}
 const tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json()
 let ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl),id=0,pending={}
 await new Promise(r=>ws.onopen=r)
 ws.onmessage=e=>{let o=JSON.parse(e.data);if(o.id)pending[o.id](o.result);if(o.method==='Runtime.consoleAPICalled'&&o.params.type==='error')console.error(o.params.args.map(a=>a.value).join(' ').slice(-1000));if(o.method==='Runtime.exceptionThrown')console.log(o.params.exceptionDetails.exception.description)}
 const send=(method,params={})=>new Promise(r=>{pending[++id]=r;ws.send(JSON.stringify({method,params,id}))})
 async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,userGesture:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description);return r.result.value}
 await send('Runtime.enable');await send('Page.enable')
 if(process.argv.includes('--fotos'))await send('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false})
 await send('Page.navigate',{url:require('url').pathToFileURL(path.resolve('../Apartamento 18.html')).href})
 if(process.argv.includes('--profundidade')){
  await require('./teste-profundidade.cjs')({js,send,sleep,snap})
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--horizonte')){
  await require('./teste-horizonte.cjs')({js,send,sleep,snap})
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--exportar-nuvem')){
  await require('./modelos-nuvem.cjs')(js,sleep)
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--estabilidade')){
  await require('./teste-estabilidade.cjs')({js,send,sleep,snap})
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--percurso')){
  await require('./teste-percurso.cjs')({js,send,sleep,snap})
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--cidade')){
  await require('./teste-cidade.cjs')({js,send,sleep,snap})
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--ciclo')){
  await require('./teste-ciclo.cjs')({js,send,sleep})
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--menu')){
  await require('./teste-menu.cjs')({js,send,sleep,snap})
  await send('Browser.close');ws.close();return
 }
 await sleep(3200);for(let i=0;i<50&&!await js('window.document.getElementById(\'intro\').hidden');i++)await sleep(100)
 console.log(await js('[items.length,renderer.info.render.calls,renderer.info.render.triangles]'))
 async function snap(file){fs.writeFileSync(path.resolve(process.env.AP18_SHOTS||'.',file+'.jpg'),Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:88})).data,'base64'))}
 if(process.argv.includes('--fotos')){
  await js("setMode('play');document.getElementById('hud').style.visibility='hidden';void 0")
  for(const [name,x,z,a,p] of [['sala',3.68,3.47,.185,-.15],['cozinha',7.91,3.1,0,-.18],['quarto',5.96,5.65,3.37,-.21],['escritorio',2.3,5.66,3.14,-.21]]){
   await js('cam.position.set('+x+',1.57,'+z+');yaw='+a+';pitch='+p+';void 0')
   await sleep(850);await snap(name)
  }
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--celular')){
  await require('./teste-celular.cjs')({js,send,sleep,snap})
  await send('Browser.close');ws.close();return
 }
 if(process.argv.includes('--atividades')){
  const test=async code=>{const result=await js('(()=>{'+code+'})()');if(result)console.log(result)}
  const shot=async(name,code)=>{await js(code+';void 0');await sleep(570);await snap(name)}
  await require('./teste-atividades.cjs')({test,shot,js,sleep})
  await send('Browser.close');ws.close();return
 }
 await snap('abertura')
 console.log(await js(fs.readFileSync('verificar.js','utf8')))
 await sleep(500);await js("document.getElementById('tips').hidden=true")
 for(let [file,x,z,a] of [['cozinha',7.91,3.1,0],['quarto',5.96,5.65,3.37],['banheiro',10.46,5.66,3.21],['escritorio',2.3,5.66,3.14],['lavanderia',10.65,3.61,0]]){
 await js('cam.position.set('+x+',1.57,'+z+');yaw='+a+';pitch=-.21;void 0')
 await sleep(450);if(['banheiro','lavanderia'].includes(file))await snap(file)
 }
 await js("sitDown()");await sleep(620);await snap('leitura')
 await js("standUp();cam.position.set(12.65,1.57,4.6);yaw=-Math.PI/2;pitch=-.04;void 0")
 await sleep(620);await snap('hall')
 for(let [file,x,z,a] of [['hall-norte',14.52,6.62,0],['hall-sul',14.67,2.61,Math.PI],['porta',10.21,4.6,-Math.PI/2],['sofa',3.39,2.67,Math.PI/2]]){
 await js('cam.position.set('+x+',1.57,'+z+');yaw='+a+';pitch=-.16;void 0')
 await sleep(460);await snap(file)
 }
 await js("cam.position.set(4.24,1.57,1.75);yaw=-1.52;pitch=-.68;cam.rotation.set(pitch,yaw,0,'YXZ');inspect(items.find(g=>g.name==='Controle'))")
 await sleep(850)
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27})
 if(!await js("mode==='inspect'&&studio.background.isCanvasTexture&&examined.visible"))throw Error('Esc / fundo')
 await snap('controle')
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'e',code:'KeyE',windowsVirtualKeyCode:69})
 await sleep(280)
 if(!await js("mode==='play'&&!examined"))throw Error('E')
 console.log('Fundo, Esc e E OK')
 await send('Browser.close');ws.close()
}
run().catch(e=>{console.error(e);chrome.kill();process.exit(1)})



