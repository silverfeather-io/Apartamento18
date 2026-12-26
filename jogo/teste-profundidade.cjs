// Chrome isolado. Lê as mesmas regiões em coordenadas de mundo em frames parados e laterais.
module.exports=async({js,send,sleep,snap})=>{
 const fs=require('fs'),path=require('path')
 const run=s=>js(s+';void 0')
 const wait=async e=>{for(let i=0;i<260;i++){try{if(await js(e))return}catch{}await sleep(80)}throw Error(e)}
 await send('Emulation.setDeviceMetricsOverride',{width:640,height:400,deviceScaleFactor:1,mobile:false})
 await wait("typeof magazine!=='undefined'&&magazine.ready")
 await run(`
 window.tap=k=>{onkeydown({code:k});onkeyup({code:k})}
 setMode('play');$('hud').style.visibility='hidden';liftAmount=liftTarget=1;cam.position.set(19,1.57,4.6);updateExtra(.1);tap('Digit1')
 `)
 await wait('cidade.active')
 await run(`
 window.metro=cidade.transito
 window.raf=window.requestAnimationFrame;window.requestAnimationFrame=()=>0
 window.amostra=([x,y,z],[a,b,c],dx,dz,home)=>{
   const el=document.createElement('canvas');el.width=el.height=5
   const g=el.getContext('2d',{willReadFrequently:true}),val=[]
   for(let i=0;i<36;i++){
    const k=i<4?0:(i-4)/31-.5
    cam.position.set(x+k*dx,y,z+k*dz);cam.lookAt(a,b,c)
    yaw=cam.rotation.y;pitch=cam.rotation.x
    if(home)ciclo.render();else cidade.frame(0,1800)
    g.drawImage(canvas,318,198,5,5,0,0,5,5)
    let data=g.getImageData(0,0,5,5).data,l=0
    for(let j=0;j<100;j+=4)l+=.21*data[j]+.72*data[j+1]+.07*data[j+2]
    val.push(Math.round(l/25))
   }
   const delta=t=>Math.max(...t)-Math.min(...t)
   return [delta(val.slice(0,4)),delta(val.slice(4)),val]
 }
 `)
 await sleep(300)
 const data={}
 async function test(id,from,to,dx=.4,dz=0,home=false){
  data[id]={from,to,dx,dz,values:await js('amostra('+[from,to,dx,dz,home].map(v=>JSON.stringify(v))+')')}
  if(/^(carro2|topo|fachada|ilha|escada)/.test(id))await snap(id)
 }
 await test('tapete',[1.87,1.57,3.47],[1.642,.028,2.10],.84,0,true)
 await test('asfalto',[499,1.61,249],[500,0,244],6)
 await test('parede',[519.8,1.61,267.4],[518.2,1.48,267.3],0,3)
 await test('fachada',[506,1.61,244],[506,3.4,255.6],4)
 await test('parque',[524,1.61,211],[524,.034,207.5],2)
 await test('loja',[529.2,1.61,262],[529.2,0,264],.6)
 await run(`cam.position.set(633.15,1.61,287);metro.tower.action(633.15,287)[1]();cidade.tick(1.5)
 cam.position.set(633.15,1.61,289.7);metro.tower.action(633.15,289.7)[1]();cidade.tick(184)`)
 await test('topo',[633.15,181.61,289.68],[633.4,180,289.19],.42)
 await run('metro.tower.action(633.15,289.7)[1]();cidade.tick(184)')
 await test('escada',[544.9,1.61,213.8],[550,-2,213.8],0,.6)
 await run(`
 ${require('./teste-caminho.cjs')}
 if(metro.apoio){ilha()}
 else {
  cam.position.set(158.75,1.61,252.35);yaw=pi;tap('KeyE');cidade.tick(12)
  cam.position.set(1.25,-4.39,-5.7);yaw=0;tap('KeyE');cidade.tick(15)
 }
 cidade.tick((1270-metro.linha.trens[0].t+1280)%1280)
 window.off=metro.apoio?[160,233.6]:[0,0]
 `)
 if(!await js("metro.area==='ilha'"))throw Error('plataforma')
 const [X,Z]=await js('off'),pt=([x,y,z])=>[X+x,y-18,Z+z]
 await test('ilha',pt([0,1.61,0]),pt([.51,0,2.1]))
 await test('trilho',pt([32,1.61,3.35]),pt([32,-1.075,4.77]))
 for(const [i,r] of [-18.5,0,18.5].entries()){
  for(const [k,target,origin] of [
   ['piso',[.36,0,5.92],[.25,1.61,5.56]],['faixa',[.5,.89,4.05],[0,1.61,1.8]],
   ['painel',[.52,.53,4.05],[0,1.61,1.8]],['banco',[.75,.55,6.69],[0,1.61,5.56]],
   ['vidro',[.75,1.75,4.12],[0,1.61,1.8]],['porta',[5,.5,7.1],[5.1,1.61,5.56]]]){
   for(const d of [0,1]){
    const a=pt([r+origin[0],origin[1],origin[2]])
    if(d)a[0]+=k==='porta'?-4:3.4
    const b=pt([r+target[0],target[1],target[2]])
    await test('carro'+(i+1)+'-'+k+d,a,b,.5,0)
   }
  }
 }
 // Controle de paralaxe. Em um passe extra, usar fundo opaco logo atrás do vidro.
 // As 46 medições originais acima permanecem intactas.
 await run(`
 const renderOriginal=renderer.render
 renderer.render=function(scene,camera){
  if(camera===cam&&scene!==world){
   window.subsolo=scene
   renderer.render=renderOriginal
  }
  return renderOriginal.call(this,scene,camera)
 }
 cidade.frame(0,1800)
 const fundoVidro=new T.MeshBasicMaterial({color:0x536663,side:T.DoubleSide})
 let vidros=0
 subsolo.traverse(o=>{
  if(o.material?.transparent&&o.material.opacity===.09&&o.geometry?.type==='BoxGeometry'){
   const plano=new T.Mesh(new T.PlaneGeometry(.91,.66),fundoVidro)
   plano.position.z=.6
   o.add(plano);vidros++
  }
 })
 if(!vidros)throw Error('Vidros não encontrados')
 `)
 for(const [k,{from,to,dx,dz}] of Object.entries(data))if(k.includes('vidro')){
  data[k].controle=await js('amostra('+[from,to,dx,dz,false].map(v=>JSON.stringify(v))+')')
 }
 const out=path.join(process.env.AP18_SHOTS||'.','amostras.json')
 fs.writeFileSync(out,JSON.stringify(data,null,1))
 console.log(Object.keys(data).length,'alvos',Object.entries(data).filter(([,v])=>v.values[1]>8).map(([k,v])=>[k,v.values[1]]))
}
