const {spawn}=require('child_process'),fs=require('fs'),path=require('path')
const dir=fs.mkdtempSync(path.join(require('os').tmpdir(),'ap18-'))
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--enable-unsafe-swiftshader','--no-first-run','--remote-debugging-port=0','--user-data-dir='+dir,'--window-size=1080,700','about:blank'],{windowsHide:true})
const sleep=t=>new Promise(r=>setTimeout(r,t))
async function run(){
 let port
 for(let i=0;i<80&&!port;i++){await sleep(100);try{port=fs.readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0]}catch{}}
 const tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json()
 let ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl),id=0,pending={}
 await new Promise(r=>ws.onopen=r)
 ws.onmessage=e=>{let o=JSON.parse(e.data);if(o.id)pending[o.id](o.result);if(o.method==='Runtime.exceptionThrown')console.log(o.params.exceptionDetails.exception.description)}
 const send=(method,params={})=>new Promise(r=>{pending[++id]=r;ws.send(JSON.stringify({method,params,id}))})
 async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description);return r.result.value}
 await send('Runtime.enable');await send('Page.enable')
 await send('Page.navigate',{url:require('url').pathToFileURL(path.resolve('../Apartamento 18.html')).href})
 await sleep(3200)
 console.log(await js('[items.length,renderer.info.render.calls,renderer.info.render.triangles]'))
 async function snap(file){fs.writeFileSync(file+'.jpg',Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:88})).data,'base64'))}
 await js("setMode('play');sitDown();paginate(0);void 0")
 const lib=fs.readFileSync('../../../../SilverAsset/node_modules/three/examples/jsm/exporters/GLTFExporter.js','utf8').replace('import {','const {').replace("} from 'three';","}=THREE;").replace('export { GLTFExporter };','globalThis.Exporter=GLTFExporter;')
 await js('(()=>{'+lib+'})()')
 await js(fs.readFileSync('./catalogo.js','utf8'))
 const folder='../assets/modelos'
 fs.mkdirSync(folder,{recursive:true})
 let names=await js('assetList.map(a=>a[0])')
 for(const [i,label] of names.entries()){
 let len=await js('makeAsset('+i+')')
 let parts=[]
 for(let j=0;j<len;j+=450000)parts.push(Buffer.from(await js('encodedPart('+j+')'),'base64'))
 let buf=Buffer.concat(parts)
 if(buf.toString('ascii',0,4)!=='glTF'||buf.readUInt32LE(8)!==buf.length)throw Error(label)
 const json=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)))
 if(!json.meshes?.length||json.images?.some(im=>im.uri))throw Error('GLB incompleto '+label)
 fs.writeFileSync(path.join(folder,label+'.glb'),buf)
 if(i%10===0||i>=49)console.log(i,label,buf.length)
 }
 await send('Browser.close');ws.close()
}
run().catch(e=>{console.error(e);chrome.kill();process.exit(1)})
