// Verifica a malha de caminhada com todos os obstáculos da implantação V3 e da expansão.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const code=['malhas','percurso','horizonte','linha','mobilidade','torre','transporte'].map(n=>fs.readFileSync(__dirname+'/../jogo/'+n+'.js','utf8')).join('\n')
const ctx={pi:Math.PI,cam:{position:{x:0,y:1.61,z:0,set(x,y,z){Object.assign(this,{x,y,z})}}},T:{MathUtils:{clamp:(x,a,b)=>Math.max(a,Math.min(x,b))}},keys:new Set(),tr:x=>x,cue(){},resetLook(){},relogio:{lower(){}},pitch:0,yaw:0,lastRoom:''}
const {sim,h,p}=vm.runInNewContext(code+';({sim:transporte(plantaV3),h:horizonte,p:plantaV3})',ctx)
const before=p.blocks.length
for(const {id,entrada:[x,z]} of h.estacoes){
 const fits=([a,b,w,d])=>Math.abs(x-a)>w/2+5.53||Math.abs(z-b)>d/2+1.48
 assert(p.blocks.every(fits),id+' conflito')
 for(const v of p.city.vias){
  const [a,b,w,d]=v.retangulo_xz_m
  assert(fits([a+w/2,b+d/2,w,d]),id+' / '+v.nome)
 }
}
const {x,z}=h.torre
const reserva=p.lots.filter(o=>Math.abs(o.x-632.5)<22.5+o.w/2&&Math.abs(o.z-300.5)<22.5+o.d/2)
console.log('Reserva original',reserva.map(o=>o.id))
assert(p.lots.every(o=>Math.hypot(Math.max(0,Math.abs(x-o.x)-o.w/2),Math.max(0,Math.abs(z-o.z)-o.d/2))>18))
const grid=vm.runInNewContext('percurso(plantaV3)',ctx)
const can=(x,z)=>sim.free(x,z)??grid(x,z)
function flood(x,z,w,d,unit,ox,oz){
 const q=[Math.round((x-ox)/unit)+w*Math.round((z-oz)/unit)],open=new Uint8Array(w*d)
 open[q[0]]=1
 for(let i=0;i<q.length;i++){
  const a=q[i]%w,b=Math.floor(q[i]/w)
  for(const [u,v] of [[0,1],[0,-1],[1,0],[-1,0]]){
   const k=q[i]+u+w*v
   if(a+u<0||b+v<0||a+u>=w||b+v>=d||open[k])continue
   if(!can(ox+(a+u)*unit,oz+(b+v)*unit)){open[k]=2;continue}
   if(unit>.25&&![.25,.5,.75].every(t=>can(ox+(a+u*t)*unit,oz+(b+v*t)*unit)))continue
   open[k]=1;q.push(k)
  }
 }
 console.log('Posições conectadas',q.length)
 return (a,b)=>assert.equal(open[Math.round((a-ox)/unit)+w*Math.round((b-oz)/unit)],1,'Sem caminho '+[a,b])
}
const reach=flood(510,254,1040,468,1,0,0)
for(const {entrada:[a,b]} of h.estacoes)reach(a-6.2,b)
for(const [,,a,b] of p.shops)reach(a,b+3)
reach(x,z-7)
const lift=sim.tower
lift.action(x,z-7)[1]();lift.tick(1.45)
assert.equal(lift.porta,1)
lift.action(x,z-4)[1]();lift.tick(1.45)
assert(lift.porta===0&&lift.altura===0)
lift.tick(90);assert.equal(lift.altura,90)
lift.tick(89.99);assert(lift.porta===0&&lift.altura<180)
lift.tick(.01);assert.equal(lift.altura,180);assert.equal(lift.porta,0)
lift.tick(1.45)
const deck=flood(x,z-4,152,152,.25,x-19,z-19)
for(const u of [-1,1])deck(x+u*8.25,z-4.1)
for(let j=0;j<720;j++)deck(x+14.32*Math.cos(j*Math.PI/360),z+14.32*Math.sin(j*Math.PI/360))
lift.action(x,z-4)[1]();lift.tick(181.45)
assert(lift.porta===0&&lift.altura===0)
assert.equal(before,p.blocks.length)
console.log('Implantação, caminho do residencial às 3 estações e torre, mirante e tempos OK')
