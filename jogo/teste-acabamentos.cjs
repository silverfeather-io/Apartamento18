// Este código roda dentro da aba isolada de teste. Os quadros vêm diretamente do WebGL.
module.exports=async function acabamentos(fotos){
 const esperar=ms=>new Promise(ok=>setTimeout(ok,ms))
 const conferir=(ok,msg)=>{if(!ok)throw Error(msg)}
 for(let i=0;i<300&&!magazine.ready;i++)await esperar(80)
 conferir(magazine.ready,'menu')
 const raf=window.requestAnimationFrame.bind(window)
 window.requestAnimationFrame=fn=>fn===frame?0:raf(fn)
 canvas.requestPointerLock=()=>{}
 await esperar(120)
 window.tap=code=>{onkeydown({code});onkeyup({code})}
 setMode('play');$('hud').style.visibility='hidden'
 renderer.setPixelRatio(1);renderer.setSize(800,500,false)
 cam.aspect=1.6;cam.updateProjectionMatrix()
 const resultados={navegador:navigator.userAgent,amplitudes:{},percurso:[]}
 const el=document.createElement('canvas');el.width=el.height=3
 const g=el.getContext('2d',{willReadFrequently:true})
 const foto=nome=>{fotos[nome]=canvas.toDataURL('image/jpeg',.94)}
 function alvo(nome,[x,y,z],[a,b,c],dx=.55,dz=0){
  if(mode!=='play')setMode('play')
  const l=[]
  for(let j=0;j<33;j++){
   const k=j===32?0:j/31-.5
   cam.position.set(x+k*dx,y,z+k*dz);cam.lookAt(a,b,c)
   yaw=cam.rotation.y;pitch=cam.rotation.x
   if(cidade.active)cidade.frame(0,1850);else ciclo.render()
   g.drawImage(canvas,399,249,3,3,0,0,3,3)
   const data=g.getImageData(0,0,3,3).data
   let soma=0
   for(let i=0;i<data.length;i+=4)soma+=.21*data[i]+.72*data[i+1]+.07*data[i+2]
   l.push(Math.round(soma/9))
   if(nome==='cozinha-frente'&&(j===0||j===31))foto(nome+'-'+j)
  }
  conferir(Math.max(...l)>0,nome+' sem imagem')
  resultados.amplitudes[nome]=Math.max(...l)-Math.min(...l)
  foto(nome)
 }
 alvo('interno',[3.7,1.61,2.45],[3.7,2.331,3.9225])
 // No eixo central, a lateral da geladeira pode encobrir o alvo.
 alvo('cozinha-frente',[7.7,1.61,2.95],[6.0775,2.331,2.95],0,.5)
 alvo('cozinha',[7.7,1.61,2.32],[6.0775,2.331,2.95],0,.5)
 alvo('lavanderia',[8.25,1.61,2.95],[9.4225,2.331,2.95],0,.45)
 for(const [i,x] of [3.7,7.45,10.7,2.3,6.1,10.4].entries()){
  alvo('corredor-'+(i+1),[x,1.61,4.6],[x,2.331,i<3?4.0775:5.1225])
 }
 alvo('entrada',[10.64,1.61,4.6],[11.895,2.188,4.038],0,.5)
 alvo('vizinho',[13.2,1.61,4.6],[13.74,2.215,2.315])
 const estado=()=>mode+' / '+$('visit').innerText.slice(0,100)
 if(mode!=='play')setMode('play')
 liftAmount=liftTarget=1;cam.position.set(19,1.57,4.6);updateExtra(.1)
 conferir(cidade.modal,'Elevador '+estado())
 // Aguardar a própria promessa de construção, sem depender de timers em segundo plano.
 const original=construirCidade
 let carregamento
 construirCidade=plan=>carregamento=original(plan)
 try{tap('Digit1');await carregamento}finally{construirCidade=original}
 await esperar(0)
 cidade.tick(1.6)
 conferir(cidade.active,'cidade '+estado())
 const anterior=!!sim.elevadores
 for(let i=0;i<3;i++){
  inicio(i);descer()
  const id='m'+(i+1)+'-'
  const ponto=(u,y,v)=>[X+u,y-6,Z+v*r.s]
  conferir(sim.area==='hall','mezanino '+id)
  alvo(id+'saida',ponto(0,1.61,6),ponto(0,4.05,9))
  alvo(id+'guiche',ponto(-6.3,1.61,6.8),ponto(-6.3,1.02,4.12))
  alvo(id+'lateral',ponto(-2.3,1.61,5.1),ponto(-3.845,1.089,3.535),0,.56)
  alvo(id+'apoio',ponto(-2.3,1.61,3),ponto(-3.845,1.089,2.32),0,.56)
  alvo(id+'monitor',ponto(-5.17,1.61,5.6),ponto(-5.17,1.4,4.02))
  alvo(id+'placa',ponto(-6.3,1.61,6.7),ponto(-6.3,2.97,3.96))
  alvo(id+'catraca',ponto(-2,1.61,5),ponto(-3,1.04,1.64))
  u(0);v(5);yaw=r.s>0?0:pi;pitch=-.07
  cidade.frame(0,1850);foto(id+'mezanino')
  u(4.8);v(-.56);u(-2);v(-2.72);u(-9.4)
  conferir(sim.area==='rolante','rolante '+id)
  for(let j=0;j<26;j++)cidade.tick(.22)
  yaw=pi/2;pitch=-.32;cidade.frame(0,1850);foto(id+'descida')
  for(let j=0;j<55;j++)cidade.tick(.22)
  conferir(sim.area==='ilha'&&p.y===-16.39,'plataforma '+id)
  u(-32);v(.36);u(4.8);v(-2.36)
  if(anterior){
   // Apenas o ensaio comparativo do HTML anterior usa o elevador antigo.
   u(2)
   const chamar=sim.action(p.x,p.z)
   conferir(chamar,'Painel anterior '+id)
   chamar[1]();cidade.tick(15);u(.36)
   conferir(sim.area==='cabine','cabine anterior')
  }else{
   u(-2);u(.36);conferir(sim.area==='ilha'&&!sim.action(p.x,p.z),'área obstruída')
  }
  const z=Z-2.36*r.s
  alvo(id+'piso',[X+.36,-16.39,z],[X+.61,-18,z+.21],.38)
  if(anterior)u(2)
  u(4.8)
  alvo(id+'plataforma',[X+4.8,-16.39,z],[X+.36,-18,z],0,.36)
  v(.36);u(-32);v(-1.12);yaw=-pi/2;pitch=.16
  cidade.frame(0,1850);foto(id+'subida')
  u(-30.55);for(let j=0;j<80;j++)cidade.tick(.22)
  conferir(sim.area==='hall','volta '+id)
  u(-2);v(5);u(0);subir()
  conferir(sim.area==='rua'&&p.y===1.61,'rua '+id)
  resultados.percurso.push(sim.nome(i))
 }
 return resultados
}
