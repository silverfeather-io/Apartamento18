// Percurso comum aos testes de navegador. Só o ponto de partida de cada cenário é colocado pelo teste.
module.exports=`
 window.sim=cidade.transito
 window.p=cam.position
 window.andar=(eixo,alvo)=>{
  const d=alvo-p[eixo]
  if(Math.abs(d)<.00001)return
  yaw=eixo==='x'?-Math.sign(d)*pi/2:d>0?pi:0
  keys.add('KeyW')
  for(let sobra=Math.abs(d);sobra>1e-8;sobra-=.49)move(Math.min(.49,sobra)/2.45)
  keys.clear()
  if(Math.abs(p[eixo]-alvo)>.001)throw Error('Colisão '+sim.area+' '+JSON.stringify(p)+' '+eixo+' alvo '+alvo+' local '+[p.x-X,(p.z-Z)*r.s])
 }
 window.u=x=>andar('x',X+x)
 window.v=z=>andar('z',Z+r.s*z)
 window.inicio=i=>{
  window.X=horizonte.estacoes[i].x;window.Z=horizonte.estacoes[i].z;window.r=sim.acessos[i]
  p.set(X+r.a-1.35,1.61,Z+r.s*r.v);yaw=-pi/2;pitch=-.44
  if(!free(p.x,p.z))throw Error('acesso '+i)
 }
 window.descer=()=>{u(r.h);v(r.curva);u(0);v(5);pitch=-.07}
 window.subir=()=>{v(r.curva);u(r.h);v(r.v);u(r.a-1.55)}
 window.descerRolante=()=>{
  u(-2);v(-2.72);u(-9.34);cidade.tick(17)
  if(sim.area!=='ilha')throw Error('Descida '+sim.area)
  u(-32);v(.36);u(0)
 }
 window.subirRolante=()=>{
  v(.36);u(-32);v(-1.12);u(-30.55);cidade.tick(17)
  if(sim.area!=='hall')throw Error('Subida '+sim.area)
  u(-2);v(5);u(0)
 }
 window.ilha=()=>{inicio(0);descer();descerRolante()}
 window.advanceTo=t=>cidade.tick((t-sim.linha.trens[0].t+1280)%1280)
`
