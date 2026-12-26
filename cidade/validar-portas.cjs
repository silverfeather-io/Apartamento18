// 6 portas por face, 3 estações, 2 vias, 2 trens. Testa o controle físico com passos de 38 mm.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const mundo=['horizonte','linha','mobilidade','torre','transporte'].map(n=>fs.readFileSync(__dirname+'/../jogo/'+n+'.js','utf8')).join('\n')
const p={},ctx={cam:{position:p},pi:Math.PI,yaw:0,T:{MathUtils:{clamp:(x,l,h)=>Math.max(l,Math.min(h,x))}},cue(){},tr:x=>x,effectBus:null}
const {h,transporte}=vm.runInNewContext(mundo+';({h:horizonte,transporte})',ctx)
let casos=0
for(const [i,e] of h.estacoes.entries()){
 const m=transporte(),r=m.acessos[i]
 function andar(eixo,alvo){
  for(let j=0;j<1300&&Math.abs(p[eixo]-alvo)>.00001;j++){
   const d=Math.max(-.038,Math.min(.038,alvo-p[eixo])),dx=eixo==='x'?d:0,dz=d-dx
   if(m.andarNoTrem(dx,dz))continue
   assert.notEqual(m.free(p.x+dx,p.z+dz),false,JSON.stringify({i,p,alvo,eixo}))
   p[eixo]+=d;m.apoio()
  }
  assert(Math.abs(p[eixo]-alvo)<.00001)
 }
 const x=u=>andar('x',e.x+u),z=v=>andar('z',e.z+v*r.s)
 Object.assign(p,{x:e.x+r.a-1,z:e.entrada[1],y:1.61})
 x(r.h);z(r.curva);x(0);z(4);x(4.8);z(-2.36);x(-2)
 assert.equal(m.area,'hall')
 assert(!m.action(p.x,p.z))
 z(-2.72);x(-9.34)
 assert.equal(m.area,'rolante')
 for(let j=0;j<80;j++)m.tick(.22)
 assert.equal(m.area,'ilha')
 x(-32);z(.4);x(2);z(-2.36);x(-2);z(0)
 assert.equal(m.area,'ilha')
 assert(!m.action(p.x,p.z))
 for(const t of m.linha.trens)for(const s of [1,-1]){
  const alvo=(s>0?[1270,260,530]:[1170,900,630])[i]
  m.tick((alvo-t.t+1280)%1280)
  assert(t.aberto&&Math.sign(t.z)===s)
  for(const c of [-18.5,0,18.5])for(const d of [-5.25,5.25]){
   x(c+d);assert(!m.free(p.x+1,e.z+s*3.9))
   z(t.z*r.s);assert.equal(m.passageiro.trem,t)
   assert(Math.abs(m.passageiro.u-c-d)<1e-5)
   z(0);assert.equal(m.passageiro,null)
   casos++
  }
 }
 // Parar no limiar ao fechar. O piso preserva o passageiro e a via continua inacessível.
 const t=m.linha.trens[1]
 x(5.25);z(-4.05*r.s)
 assert(m.passageiro)
 for(let k=0;k<60;k++)m.tick(.22)
 assert.equal(m.passageiro.trem,t)
 assert(!t.aberto&&Math.abs(m.passageiro.v)<=1.16)
}
console.log(casos,'pares embarque e saída a pé, soleiras e partida em baixa taxa de quadros OK')
