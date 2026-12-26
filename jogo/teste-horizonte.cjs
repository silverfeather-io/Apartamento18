const assert=require('node:assert/strict')
module.exports=async({js,snap,sleep,send})=>{
 const repetirPT=process.argv.includes('--pt')
 const run=code=>js(code+';void 0')
 const check=async code=>assert(await js('!!('+code+')'),code)
 async function wait(code){
  for(let i=0;i<250;i++){try{if(await js('!!('+code+')'))return}catch{} await sleep(100)}
  throw Error(code)
 }
 const sample=async label=>{
  await run(`renderer.info.autoReset=false;window.data=[];window.last=performance.now()
   function sampleFrames(){
    const now=performance.now()
    data.push([now-last,renderer.info.render.calls,renderer.info.render.triangles]);last=now;renderer.info.reset()
    if(data.length<=30)requestAnimationFrame(sampleFrames)
    else renderer.info.autoReset=true
   }
   requestAnimationFrame(sampleFrames)`)
  await wait('data.length>30')
  console.log(label,'ms / chamadas / triângulos',await js("data[0].map((_,i)=>Math.round(data.slice(1).reduce((sum,a)=>sum+a[i],0)/30))"))
 }
 const photo=async name=>{await sleep(420);await snap('horizonte-'+name)}
 await wait("typeof magazine!=='undefined'&&magazine.ready")
 await run(`
 window.tap=code=>{onkeydown({code});onkeyup({code})}
 window.pose=(x,z,a=0,p=-.07,y=1.61)=>{cam.position.set(x,y,z);yaw=a;pitch=p}
 window.change=lang=>{tap('Escape');if(mode!=='menu')throw Error('Pausa');$('options').click();$('languageSelect').value=lang;$('languageSelect').onchange();$('back').click();$('start').click()}
 setMode('play');liftAmount=liftTarget=1;pose(19,4.6);updateExtra(.1);tap('Digit1')
 `)
 await wait("cidade.active")
 console.log(await js('navigator.userAgent'))
 const failed=await js(`plantaV3.objects.Banco.instances.filter(([x,,z,a])=>{
  pose(x-1.4*Math.sin(a),z-1.4*Math.cos(a),a)
  tap('KeyE');if(!cidade.reader.active)return true
  tap('KeyW');return cidade.reader.active||!free(cam.position.x,cam.position.z)
 })`)
 console.log('Assentos',await js("plantaV3.objects.Banco.instances.length"),'inacessíveis',failed)
 assert.equal(failed.length,0)
 await run(`tap('KeyE');tap('KeyE');tap('Digit1');tap('Equal');tap('ArrowRight');change('pt-BR')`)
 await check("cidade.reader.active&&$('reader').innerText.includes('Página 2')&&idioma.lang==='pt-BR'")
 await photo('leitura')
 await check(`(()=>{
  for(let i=0;i<2;i++){
   tap('KeyE');tap('Digit'+(i+1))
   for(let n=0;n<6;n++){
    let body=$('reader').querySelector('p')
    if(body.scrollHeight>body.clientHeight+1)return false
    tap('ArrowRight')
   }
   tap('Home')
  }
  tap('KeyE');tap('Digit1');tap('ArrowRight')
  return true
 })()`)
 await run(`tap('KeyW');tap('KeyE');tap('KeyE');tap('Digit1')`)
 await check("$('reader').innerText.includes('Página 2')&&$('reader').querySelector('p').scrollHeight<=$('reader').querySelector('p').clientHeight")
 await run("tap('KeyE');tap('Digit2');change('en')")
 await check("$('reader').innerText.includes('Alice’s Adventures in Wonderland')&&$('reader').innerText.includes('Page 1')")
 await run(`const removedSeat=plantaV3.objects.Banco.instances.pop();cidade.tick(.01);plantaV3.objects.Banco.instances.push(removedSeat)`)
 await check("!cidade.reader.active")
 console.log('Leitura PT/EN, tamanho, retorno e remoção OK')
 if(process.argv.includes('--bancos'))return
 await run(`
 ${require('./teste-caminho.cjs')}
 // Fornece tempo controlado apenas para o ensaio. O navegador continua desenhando cada quadro.
 const tickReal=cidade.tick
 window.foraDeHora=0
 cidade.tick=(dt,real)=>{if(mode!=='play')foraDeHora++;if(real===undefined)tickReal(dt)}
 window.avancar=dt=>{while(dt>1e-7){cidade.tick(Math.min(.22,dt));dt-=.22}}
 tap('KeyE');tap('KeyE');tap('ArrowRight')
 `)
 await check("$('reader').innerText.includes('Page 2 of 5')&&!$('reader').querySelector('nav button:disabled')")
 await photo('catalogo-en')
 await run("change('pt-BR');tap('ArrowLeft')")
 await check("$('reader').innerText.includes('Página 1 de 5')&&$('reader').querySelectorAll('nav button:disabled').length===1")
 await photo('catalogo')
 const [x,y]=await js("(()=>{const r=$('reader').querySelector('.titleRow').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
 for(const type of ['mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x,y,clickCount:1,button:'left'})
 await check("$('reader').querySelector('p')&&$('reader').innerText.includes('Página 2')")
 await run("tap('KeyW');change('en');inicio(1);tap('KeyM')")
 await photo('mapa')
 await run("tap('Escape')")
 if(repetirPT)await run("change('pt-BR')")
 for(const i of [1,2,0]){
  await run('inicio('+i+')')
  await photo('estacao'+i)
  if(i===1){
   await run("u(r.a+2);yaw=-pi/2;pitch=-.55")
   await photo('lance')
   await run("u(r.h);v(r.curva);u(0);v(r.curva-.99);pitch=-.07")
   await photo('galeria0')
   await run("v(r.curva-1.01)")
   await photo('galeria1')
  }
  await run(i===1?"v(5)":"descer()")
  await check("sim.area==='hall'&&Math.abs(p.y+4.39)<1e-5")
  await check("sim.guia().includes('"+(repetirPT?"Catraca":"Turnstile")+"')")
  if(i===1)await photo('mezanino')
  await run("v(-.55);u(4.8);v(3);v(-.55);u(2);v(4);v(-2.36);u(3.46);yaw=pi/2")
  await check("sim.giros[sim.estacao][1].alvo>0")
  await check("sim.giros[sim.estacao][2].alvo>0&&sim.giros[sim.estacao][1].alvo>0")
  await run("u(-3);v(-2.72);u(-6.6);pitch=-.33")
  if(!i){
   await run('pitch=-.075')
   await photo('rolantes')
   await run('cidade.tick(.12)')
   await photo('rolantes-movimento')
  }
  await run("u(-9.36);avancar(5);u(-17);yaw=pi/2")
  await check("sim.area==='rolante'&&!free(p.x,Z-1.89*r.s)&&p.y<-8")
  if(i===1){
   await photo('escada')
   await run("pause();window.marca=sim.tempo")
   await sleep(310)
   await check("sim.tempo===marca")
   await run("$('start').click()")
  }
  await run("avancar(11)")
  await check("sim.area==='ilha'&&Math.abs(p.y+16.39)<.001")
  await run("u(-32.4);v(-1.12);yaw=-pi/2;pitch=.17")
  if(!i)await photo('volta')
  if(i===1){
   await run("v(.4);u(-23.75);advanceTo(255);v(-5.56)")
   await check("sim.passageiro?.trem.aberto")
   await run("v(.4);u(2);v(-2.36);u(-2);v(.4);u(-32.4);v(-1.12)")
  }
  await run("u(-30.55);avancar(17)")
  await check("sim.area==='hall'&&Math.abs(p.y+4.39)<.001")
  await run("u(-2);v(5);u(0);subir()")
  await check("sim.area==='rua'&&p.y===1.61")
  console.log('M'+(i+1),'escada, mezanino, catraca e rolantes nos dois sentidos OK')
 }
 await run("ilha();v(1.8);u(5.25);yaw=pi;pitch=-.1;advanceTo(1259)")
 await check("!free(p.x,Z+3.88)&&!sim.passageiro")
 await run("advanceTo(1270);yaw=2.38")
 await photo('ilha')
 await run("yaw=pi;pitch=-.17")
 await photo('porta')
 await run("v(5.56);window.trem=sim.passageiro.trem;u(0);yaw=0")
 await check("sim.passageiro.u<.001&&trem.aberto")
 await run("tap('KeyE');advanceTo(6)")
 await check("sim.passageiro.banco&&p.y===-16.82&&trem.velocidade===6")
 await run("tap('KeyW');advanceTo(35);yaw=-pi/2")
 await check("!sim.passageiro.banco&&Math.abs(trem.balanco)>0&&sim.guia().includes('"+(repetirPT?'Próxima parada':'Next stop')+"')")
 await photo('viagem')
 await run("andar('x',p.x+5.25);yaw=pi;keys.add('KeyW');move(1);keys.clear()")
 await check("sim.passageiro.v<1.18&&sim.passageiro.v>1.1")
 await run("andar('z',Z+trem.carros[1].z);andar('x',p.x-5.25)")
 await run("change('"+(repetirPT?'en':'pt-BR')+"');$('reduce').checked=true;cidade.tick(.1)")
 await check("!trem.balanco&&sim.guia().includes('"+(repetirPT?'Next stop':'Próxima parada')+"')")
 await run("$('reduce').checked=false;cidade.tick(.11);andar('x',p.x+24);andar('x',p.x-48);yaw=-pi/2")
 await check("Math.abs(sim.passageiro.u+24)<.001&&Math.abs(p.z-Z-trem.carros[0].z)<.001")
 await photo('conexao')
 await run("andar('x',p.x+24);advanceTo(134);yaw=pi/2")
 await wait("sim.som.ativas>0&&sim.estacao===1")
 await run("pause();window.marca=trem.t")
 await sleep(350)
 await check("trem.t===marca&&sim.som.ativas===0")
 await run("$('start').click();advanceTo(260);yaw=0")
 await photo('encontro')
 await run("window.X=558;u(5.25);v(2.6)")
 await check("!sim.passageiro&&sim.estacao===1")
 await run("v(5.56);u(0);advanceTo(526);window.X=875;u(-5.25);v(2.5)")
 await check("!sim.passageiro&&sim.estacao===2")
 await run("v(5.56);u(0);advanceTo(540);window.curvou=false;for(let k=0;k<400;k++){cidade.tick(.2);if(!sim.passageiro||trem.aberto||Math.abs(p.x-sim.ancora()-trem.x)>.0001)throw Error('manobra');if(Math.abs(sim.passageiro.angulo)>.04)curvou=true}")
 await check("curvou&&sim.estacao===2&&sim.passageiro.trem===trem")
 await run("advanceTo(630);u(5.25);v(-2.7)")
 await check("!sim.passageiro&&trem.z<0")
 await run("v(-5.56);u(0);advanceTo(1270);window.X=160;u(5.25);v(1.35)")
 await check("sim.estacao===0&&!sim.passageiro")
 await run("subirRolante();subir()")
 console.log('Duas manobras, 3 carros, 3 estações, bancos, áudio, balanço e letreiro OK')
 if(process.argv.includes('--metro'))return
 await run("window.tor=sim.tower;window.X=horizonte.torre.x;window.Z=horizonte.torre.z;pose(X,Z-24,pi,.38)")
 await photo('torre')
 await run("pose(X,Z-7.51,pi);tap('KeyE');cidade.tick(1.5);andar('z',Z-4.76);u(.37);yaw=1.4;tap('KeyE');cidade.tick(1.45)")
 await check("tor.porta===0&&tor.fase==='Subindo'&&Math.abs(p.x-X-.37)<.001&&yaw===1.4")
 await run("avancar(90);u(-.83);andar('z',Z-4.2);change('pt-BR');yaw=0;pitch=-.33")
 await check("Math.abs(tor.altura-90)<.001&&tor.porta===0&&!free(p.x,Z-5.6)")
 await photo('subida')
 await run("pause();window.piso=tor.altura")
 await sleep(380)
 await check("tor.altura===piso")
 await run("$('start').click();avancar(90);yaw=pi;pitch=-1.1")
 await check("tor.altura===180&&tor.porta===0&&p.y===181.61")
 await run("cidade.tick(1.5);yaw=0;pitch=-.86")
 await photo('soleira')
 await run("andar('z',Z-9.8);yaw=2.27;pitch=-.14")
 await photo('cafe')
 await run("change('en');pose(X-8.25,Z-5.1,pi,.09,181.61)")
 await check("tor.room().includes('Observation café')")
 await run("change('pt-BR')")
 await run(`for(let i=0;i<720;i++){
  const a=i*pi/360
  if(!free(X+14.32*Math.sin(a),Z+14.32*Math.cos(a)))throw Error('anel '+i)
 }
 pose(X-8.25,Z-5.1,pi,.09,181.61)`)
 await check("tor.room().includes('Café')&&free(cam.position.x,cam.position.z)")
 await photo('balcao')
 await run('pose(X+8.25,Z-5.1,pi,.09,181.61)')
 await check("tor.room().includes('Restaurante')&&free(cam.position.x,cam.position.z)")
 await photo('restaurante')
 for(const [i,a] of [0,Math.PI/2,Math.PI,-Math.PI/2].entries()){
  await run(`pose(X-17.29*Math.sin(${a}),Z-17.29*Math.cos(${a}),${a}+.08,-.57,181.61)`)
  await photo('vista'+i)
  if(i===1)await sample('Mirante')
  await check("cam.far>=1000")
 }
 await run("pose(X,Z-7.2,pi,-.06,181.61);andar('z',Z-4.5);tap('KeyE');cidade.tick(1.45+179)")
 await check("tor.fase==='Descendo'&&tor.porta===0&&tor.altura>0")
 await run("u(-.64);cidade.tick(3);andar('z',Z-8.6)")
 await check("cam.position.y===1.61&&tor.porta===1&&cam.position.z<Z-8")
 await check("!foraDeHora")
 await run("inicio(1);descer();u(-2);v(-2.72);u(-9.44);avancar(4)")
 await check("sim.area==='rolante'")
 await send('Page.reload')
 await sleep(880)
 await wait("typeof magazine!=='undefined'&&magazine.ready&&idioma.lang==='pt-BR'")
 await run("setMode('play');liftAmount=liftTarget=1;cam.position.set(19,1.57,4.6);updateExtra(.01);onkeydown({code:'Digit1'})")
 await wait("cidade.active")
 await run(`
 const [x0,,z0,a0]=plantaV3.objects.Banco.instances[0]
 cam.position.set(x0-Math.sin(a0)*1.4,1.61,z0-Math.cos(a0)*1.4)
 for(const code of ['KeyE','KeyE','Digit1'])onkeydown({code})
 `)
 await check("cidade.transito.area==='rua'&&!cidade.transito.passageiro&&cidade.transito.linha.trens.length===2&&$('reader').innerText.includes('Página 2')&&$('reader').querySelector('p').style.fontSize==='4.95cqw'")
 console.log('Reinício e persistência OK')
 console.log('Torre, pausa, PT/EN, café, restaurante, anel, vistas e retorno OK')
}
