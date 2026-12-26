// Comparação no Safari. Fixar a resolução e o percurso, ignorar o aquecimento
// e separar a leitura dos pixels das amostras cronometradas.
module.exports=async function testeAurora(fotos,retina){
 const esperar=ms=>new Promise(ok=>setTimeout(ok,ms))
 for(let i=0;i<300&&!magazine.ready;i++)await esperar(60)
 const raf=window.requestAnimationFrame.bind(window)
 window.requestAnimationFrame=fn=>fn===frame?0:raf(fn)
 canvas.requestPointerLock=()=>{}
 await esperar(100)
 const tap=code=>{if(mode!=='play')setMode('play');onkeydown({code});onkeyup({code})}
 setMode('play');$('hud').style.visibility='hidden'
 renderer.setPixelRatio(1);renderer.setSize(retina?2880:1600,retina?1620:900,false);cam.aspect=16/9;cam.updateProjectionMatrix()
 liftAmount=liftTarget=1;cam.position.set(19,1.57,4.6);updateExtra(.1)
 const original=construirCidade
 let carregamento
 construirCidade=plan=>carregamento=original(plan)
 try{tap('Digit1');await carregamento}finally{construirCidade=original}
 await esperar(0);cidade.tick(1.6)
 if(!cidade.active)throw Error('cidade')
 const tor=sim.tower,pose=(x,z,a=0,b=0,y=1.61)=>{p.set(x,y,z);yaw=a;pitch=b}
 const entrada=()=>{
  window.X=horizonte.torre.x;window.Z=horizonte.torre.z
  pose(X,Z-7.51,pi,-.07);tap('KeyE');cidade.tick(1.5);andar('z',Z-4.76);u(.37);yaw=0;pitch=-.33;tap('KeyE');cidade.tick(1.45)
  if(tor.fase!=='Subindo')throw Error('Cabine '+tor.fase)
 }
 const res={safari:navigator.userAgent,tela:[canvas.width,canvas.height],percurso:[]}
 const alvo=renderer.setRenderTarget.bind(renderer)
 let resolucao
 renderer.setRenderTarget=(rt,...args)=>{
  if(rt?.samples)resolucao=[rt.width,rt.height]
  return alvo(rt,...args)
 }
 const proximo=()=>new Promise(ok=>raf(ok))
 let total=0
 renderer.info.autoReset=false
 // A câmera percorre cerca de um centímetro. Contar apenas oscilações de ida
 // e volta no verde, excluindo a maior parte das bordas em movimento contínuo.
 function cintilacao(){
  const g=document.createElement('canvas')
  g.width=1600;g.height=900
  const ctx=g.getContext('2d',{willReadFrequently:true})
  const n=g.width*g.height,low=new Uint8Array(n).fill(255),high=new Uint8Array(n)
  let primeiro,ultimo
  const altura=p.y
  for(let i=0;i<20;i++){
   if(tor.preso){cidade.tick(.0005);total+=.0005}
   else p.y=altura+i*.0005
   cidade.frame(0,4200)
   ctx.drawImage(canvas,0,0,g.width,g.height)
   ultimo=ctx.getImageData(0,0,g.width,g.height).data
   if(!i)primeiro=ultimo
   for(let j=0;j<n;j++){
    const v=ultimo[4*j+1]
    if(v<low[j])low[j]=v
    if(v>high[j])high[j]=v
   }
  }
  if(!tor.preso)p.y=altura
  let instaveis=0
  for(let j=0;j<n;j++){
   const faixa=high[j]-low[j],deslocamento=Math.abs(primeiro[4*j+1]-ultimo[4*j+1])
   if(faixa-deslocamento>32)instaveis++
  }
  return instaveis
 }
 const amostra=async(nome,tempo,inclinacao=-.4,angulo=0)=>{
  if(mode!=='play')setMode('play')
  cidade.tick(tempo-total);total=tempo
  yaw=angulo;pitch=inclinacao
  const intervalos=[],chamadas=[],triangulos=[]
  const y=p.y
  for(let i=-12;i<=70;i++){
   const agora=await proximo()
   if(i>=0)intervalos.push(agora)
   renderer.info.reset()
   ciclo.update();cidade.tick(1/60);cidade.frame(1/60,agora)
   if(tor.preso)total+=1/60
   if(i>=0){chamadas.push(renderer.info.render.calls);triangulos.push(renderer.info.render.triangles)}
  }
  const dur=intervalos.at(-1)-intervalos[0],tempos=intervalos.slice(1).map((t,i)=>t-intervalos[i]).sort((a,b)=>a-b)
  const med=arr=>Math.round(arr.sort((a,b)=>a-b)[Math.floor(arr.length/2)])
  res.percurso.push({nome,y:+y.toFixed(2),resolucao,fps:+(1000*tempos.length/dur).toFixed(1),
   p95:+tempos[Math.floor(.95*tempos.length)].toFixed(2),draw:med(chamadas),tris:med(triangulos),oculto:document.hidden})
  fotos[nome]=canvas.toDataURL('image/jpeg',.90)
  if(!retina&&nome!=='rua')res.percurso.at(-1).instaveis=cintilacao()
 }
 pose(horizonte.torre.x,horizonte.torre.z-7.25)
 await amostra('rua',0,0)
 entrada()
 await amostra('inicio',12)
 await amostra('meio',90)
 await amostra('oeste',120,-.45,pi/2)
 await amostra('alto',158,-.46,-pi/2)
 cidade.tick(182-total)
 if(tor.altura!==180||tor.porta!==1)throw Error('Chegada')
 andar('z',Z-9.8);pose(X-15.22,Z-5,1.18,-.52,181.61)
 await amostra('mirante',total,-.52,1.18)
 pose(X,Z-7.2,pi,-.06,181.61);andar('z',Z-4.5);tap('KeyE');cidade.tick(1.45+179)
 if(tor.fase!=='Descendo')throw Error('Descida '+[mode,tor.fase,tor.altura,tor.porta,sim.area,p.x,p.z])
 u(-.64);cidade.tick(3);andar('z',Z-8.6)
 cidade.frame(0,performance.now())
 if(resolucao[0]!==canvas.width||resolucao[1]!==canvas.height)throw Error('Resolução ao voltar')
 if(p.y!==1.61||tor.porta!==1||cam.near!==.13||cam.far!==620)throw Error('Térreo')
 if(renderer.getContext().getError()!==0)throw Error('WebGL')
 res.volta=true
 return res
}
