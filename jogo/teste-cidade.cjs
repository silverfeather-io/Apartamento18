// Somente na aba de teste. A vista aérea não é um comando do jogo.
module.exports=async({js,send,sleep,snap})=>{
 const pi=Math.PI
 const check=async(e)=>{if(!await js('!!('+e+')'))throw Error(e)}
 const run=async code=>js(code+';void 0')
 async function until(e){
  for(let i=0;i<220;i++){
   try{if(await js('!!('+e+')'))return}catch{}
   await sleep(125)
  }
  throw Error(e)
 }
 const shot=async name=>{await sleep(550);await snap('../docs/cidade/'+name);console.log(name)}
 await until("typeof magazine!=='undefined'&&magazine.ready")
 await send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false})
 console.log(await js(`(()=>{const g=renderer.getContext(),d=g.getExtension('WEBGL_debug_renderer_info');return [navigator.userAgent,d&&g.getParameter(d.UNMASKED_RENDERER_WEBGL)]})()`))
 await run(`
 window.tap=code=>{onkeydown({code});onkeyup({code})}
 window.pose=(x,z,a=0,p=-.07,y=1.61)=>{cam.position.set(x,y,z);yaw=a;pitch=p}
 setMode('play');liftAmount=liftTarget=1;doorAmount=doorTarget=1;pose(18.91,4.6,-pi/2);updateExtra(.1)
 `)
 await check("cidade.modal&&$('visit').innerText.includes('Ground')")
 await shot('cabine')
 await run("tap('Digit1')")
 await until('cidade.active')
 await run("pose(510.2,262.76);$('hud').style.visibility='hidden'")
 await shot('lobby')
 await run(`window.timeBase=performance.now.bind(performance);window.advance=0;performance.now=()=>timeBase()+advance;advance=4*37500`)
 for(const [name,x,z,a,p,y] of [
  ['elevador',510.2,259.6,pi,-.03],['residencial',506,244,-2.79,.22],['avenida',484,246,-2.04,.14],['brisa',492.2,253,pi,.06],
  ['cafe',491.6,260.92,-2.93,-.16],['lavanderia',528.2,260.69,pi,-.105],['linho',546.2,260.69,pi,-.13],
  ['placas',476.11,249.32,2.79,.284],['mirante',56.7,110,.25,.29],['vila',731,7.5,pi,.16],
  ['parque',482,151,-.63,-.11],['fonte',615,84,0,.016],['praca',525,404,1.07,.0],
  ['aerea',520,234,0,-pi/2,533]
 ]){
  await run(`cam.near=${y?10:.13};cam.far=1400;cam.updateProjectionMatrix();pose(${x},${z},${a},${p},${y||1.61})`)
  await shot(name)
 }
 await run('cam.near=.13;cam.updateProjectionMatrix();pose(508,246,-2.79,.154);advance=14*37500')
 await shot('noite')
 await run('pose(528.2,261,pi,-.105)')
 await shot('nuvem-noite')
 await run('pose(508,246,-2.79,.154)')
 await run("tap('KeyM')")
 await shot('mapa')
 await run("tap('KeyM');advance=4*37500;renderer.info.autoReset=false;window.records=[];window.last=timeBase();function sample(t){let now=timeBase();records.push([now-last,renderer.info.render.calls,renderer.info.render.triangles]);last=now;renderer.info.reset();if(records.length<62)requestAnimationFrame(sample)}requestAnimationFrame(sample)")
 await until('records.length>=62')
 console.log('ms / calls / tris / heap MiB',await js(`[...records[1].map((_,i)=>records.slice(2).reduce((a,b)=>a+b[i],0)/60),performance.memory.usedJSHeapSize/1048576]`))
}
