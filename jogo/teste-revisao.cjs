const {spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ap18-revisao-'))
const executable=process.env.CHROME_PATH||({darwin:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',win32:'C:/Program Files/Google/Chrome/Application/chrome.exe'}[process.platform]||'google-chrome')
const chrome=spawn(executable,['--headless=new','--enable-unsafe-swiftshader','--no-first-run','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'],{windowsHide:true})
const sleep=t=>new Promise(r=>setTimeout(r,t))
async function run(){
 let port
 for(let i=0;i<100&&!port;i++){await sleep(100);try{port=fs.readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0]}catch{}}
 const tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json(),ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl)
 await new Promise(r=>ws.onopen=r)
 let id=0,pending={}
 ws.onmessage=e=>{let o=JSON.parse(e.data);if(o.id&&pending[o.id])pending[o.id](o.result)}
 const send=(method,params={})=>new Promise(r=>{pending[++id]=r;ws.send(JSON.stringify({method,params,id}))})
 async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description);return r.result.value}
 await send('Page.enable')
 await send('Page.navigate',{url:require('node:url').pathToFileURL(path.resolve('../Apartamento 18.html')).href})
 await sleep(5300)
 await js("$('start').click();void 0")
 await sleep(100)
 if(!await js("!$('tips').hidden&&mode==='play'"))throw Error('Tutorial inicial')
 await sleep(5050)
 if(!await js("$('tips').hidden"))throw Error('Temporizador de instruções')
 const result=await js(`(()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)}
 ok(typeof updateExtra==='function','Inicialização')
 world.updateMatrixWorld(true)
 function aimAt(x,z,point){cam.position.set(x,1.57,z);cam.lookAt(new V(...point));return target()?.userData.action}
 ok(aimAt(1.68,2.58,[1.16,.51,2.58])==='sit','Mira no sofá')
 ok(aimAt(11.1,4.6,[12,1.2,4.6])==='door','Mira na porta')
 ok(aimAt(16.8,5.72,[17.88,1.24,5.72])==='lift','Mira no botão')
 ok(!free(12,4.6)&&!free(18,4.6),'Portas fechadas')
 setMode('play');aimAt(1.68,2.58,[1.16,.51,2.58]);let origin=cam.position.clone()
 onkeydown({code:'KeyE'});ok(seated&&cam.position.y===1.12,'Sentar')
 ok(hands.length===2&&handGeometry.index.count>9000&&handGeometry.groups.length===2,'Malha das mãos')
 onkeydown({code:'KeyS'});ok(keys.size===0,'Bloqueio sentado')
 updateExtra(9.95);paginate(readingTime);ok(!turnPage.visible,'Virada antecipada')
 updateExtra(.05);ok(readingTime===10,'Tempo de leitura')
 updateExtra(.37);paginate(readingTime)
 const p=turnPage.geometry.attributes.position
 ok(turnPage.visible&&p.getZ(36)>.13&&hands[1].position.z>0,'Papel curvado e apoio da mão')
 updateExtra(.43);paginate(readingTime);ok(p.getX(36)<0,'Página para a esquerda')
 updateExtra(.25);paginate(readingTime);ok(!turnPage.visible&&pageIndex===1,'Novo texto')
 onkeydown({code:'KeyW'});ok(!seated&&origin.equals(cam.position),'Levantar')
 aimAt(11.1,4.6,[12,1.2,4.6]);
 onkeydown({code:'KeyE'});for(let i=0;i<30;i++)updateExtra(.06)
 ok(doorAmount===1&&extraFree(12,4.6),'Porta aberta')
 ok(!free(12.6,5.14),'Colisão da folha aberta')
 yaw=-Math.PI/2;keys.add('KeyW');for(let i=0;i<50;i++)move(.06);keys.clear()
 ok(cam.position.x>16,'Acesso ao hall')
 aimAt(16.8,5.72,[17.88,1.24,5.72]);onkeydown({code:'KeyE'});for(let i=0;i<30;i++)updateExtra(.06)
 ok(liftAmount===1&&extraFree(18,4.6),'Elevador aberto')
 cam.position.set(16.8,1.57,4.6);keys.add('KeyW');for(let i=0;i<22;i++){move(.06);updateExtra(.06)}
 ok(cidade.modal&&!ending,'Seleção de andar')
 onkeydown({code:'Escape'});pause();$('finish').click()
 ok(ending&&mode==='end'&&!$('ending').hidden,'Fim')
 const overlaps=[]
 for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++){
  let a=blocks[i],b=blocks[j],x=Math.min(a[1],b[1])-Math.max(a[0],b[0]),z=Math.min(a[3],b[3])-Math.max(a[2],b[2])
  if(x>.07&&z>.07)overlaps.push([i,j,+x.toFixed(2),+z.toFixed(2)])
 }
 ok(!overlaps.length,'Sobreposição de sólidos '+JSON.stringify(overlaps))
 return {sofa:true,porta:true,elevador:true,fim:true,overlaps,blocks:blocks.length}
 })()`)
 console.log(result)
 await sleep(1300)
 fs.writeFileSync(path.resolve(process.env.AP18_SHOTS||'.','despedida.jpg'),Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:90})).data,'base64'))
 await js("document.querySelector('#ending button').click()")
 await sleep(3200);for(let i=0;i<50&&!await js('window.document.getElementById(\'intro\').hidden');i++)await sleep(100)
 if(!await js("mode==='menu'&&!ending&&doorAmount===0&&liftAmount===0"))throw Error('Reinício')
 await js("$('start').click();void 0")
 if(!await js("$('tips').hidden"))throw Error('Tutorial duplicado')
 console.log('Tutorial de 5 segundos e reinício OK')
 await send('Browser.close');ws.close()
}
run().catch(e=>{console.error(e);chrome.kill();process.exit(1)})
