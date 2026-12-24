// Roda em uma aba de teste isolada. O relógio simulado nunca entra no HTML.
module.exports=async({js,send,sleep})=>{
 const start=async()=>{
  for(let i=0;i<100;i++){
   try{if(await js("typeof magazine!=='undefined'&&magazine.ready"))return}catch{}
   await sleep(150)
  }
  throw Error('O menu não abriu')
 }
 await start()
 console.log(await js(`(()=>{
  const check=(ok,label)=>{if(!ok)throw Error(label)}
  const original=performance.now,paint=CanvasRenderingContext2D.prototype.fillText
  let now=original.call(performance),time=''
  performance.now=()=>now
  CanvasRenderingContext2D.prototype.fillText=function(text,...args){
   if(/^\\d\\d:\\d\\d$/.test(text)&&this.canvas.width===540)time=text
   return paint.call(this,text,...args)
  }
  const advance=(ms,expect)=>{
   now+=ms;ciclo.update()
   check(time===expect,'Visor '+time+' / esperado '+expect)
   check(!$('hud').textContent.includes(expect),'Hora no HUD')
  }
  try{
   check(magazine.logical('KeyT')==='KeyT','atalho padrão')
   setMode('play')
   const tap=code=>{onkeydown({code});onkeyup({code})}
   tap('KeyT');check(relogio.raised,'levantar o pulso')
   onkeydown({code:'KeyT',repeat:true});check(relogio.raised,'repetição')
   tap('KeyT');check(!relogio.raised,'baixar o pulso')
   // Verifica a projeção real da mão inclusive ao inverter o gesto no meio.
   const render=renderer.render,reduce=$('reduce').checked,aspect=cam.aspect
   let frames=0
   try{
    $('reduce').checked=false
    renderer.render=(scene,eye)=>{
     scene.updateMatrixWorld(true);eye.updateMatrixWorld(true)
     const body=scene.children.find(n=>n.isGroup)
     const hand=body.children.find(n=>n.material===skinMaterials)
     const p=hand.geometry.attributes.position,q=new V()
     for(let i=0;i<p.count;i++){
      q.fromBufferAttribute(p,i).applyMatrix4(hand.matrixWorld).project(eye)
      check(q.z>0&&q.z<1,'mão atravessando a câmera')
      check(q.y<.75,'dedos atravessando o topo da tela')
     }
     frames++
    }
    for(const ratio of [1.6,16/9,21/9,.625]){
     cam.aspect=ratio
     tap('KeyT')
     for(let i=0;i<5;i++)relogio.draw(.035,now)
     tap('KeyT');relogio.draw(.08,now)
     tap('KeyT')
     for(let i=0;i<12;i++)relogio.draw(.035,now)
     tap('KeyT')
     for(let i=0;i<10;i++)relogio.draw(.035,now)
     const count=frames
     relogio.draw(.05,now);check(count===frames,'braço ainda visível')
    }
    check(frames>80,'animação do relógio')
   }finally{
    cam.aspect=aspect;renderer.render=render;$('reduce').checked=reduce;relogio.lower()
   }
   advance(625,'07:01')
   advance(186875,'12:00')
   const day=hemisphere.intensity
   tap('KeyT');pause();check(!relogio.raised,'pausa')
   advance(120000,'12:00')
   setMode('play');inspect(items[0]);advance(60000,'12:00');closeItem(false)
   advance(449375,'23:59')
   advance(625,'00:00')
   check(hemisphere.intensity<day&&lamps.value>.99,'noite')
   sitDown();tap('KeyT');check(!relogio.raised,'leitura')
   advance(37500,'01:00');standUp()
   advance(225000,'07:00')
   advance(900000,'07:00')
   pause();$('options').click();$('KeyT').click();onkeydown({code:'KeyQ'})
   check(magazine.logical('KeyQ')==='KeyT','remapeamento')
   const prefs=JSON.parse(localStorage.getItem('ap18-preferencias'))
   delete prefs.keys.KeyT;prefs.keys.KeyE='KeyT';prefs.keys.KeyW='KeyQ'
   localStorage.setItem('ap18-preferencias',JSON.stringify(prefs))
   localStorage.setItem('ap18-idioma','pt-BR')
  }finally{
   CanvasRenderingContext2D.prototype.fillText=paint
   performance.now=original
  }
  return 'Ciclo, iluminação, pulso, pausas e leitura OK'
 })()`))
 await send('Page.reload');await sleep(800);await start()
 if(!await js(`$('KeyT').textContent.includes('Ver horas')&&magazine.logical('KeyT')==='KeyE'&&magazine.logical('KeyQ')==='KeyW'&&magazine.logical('KeyH')==='KeyT'`))throw Error('Migração das teclas')
 console.log('Idioma e preservação dos atalhos anteriores OK')
}
