// Aceita também uma build anterior autocontida como parâmetro para reproduzir o diagnóstico.
const fs=require('node:fs'),zlib=require('node:zlib'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||__dirname+'/../jogo/pecas.js','utf8')
const pecas=JSON.parse(html.match(/const pecas=(.*?);\n/)[1])
const malhas={}
let repetidos=0
for(const [nome,o] of Object.entries(pecas)){
 const bin=zlib.gunzipSync(Buffer.from(o.geo,'base64')),w=o.wide?4:2,keys=new Set()
 const tris=malhas[nome]=[]
 let n=0
 for(let j=0;j<bin.length;){
  j+=4
  const t=[]
  for(let i=0;i<3;i++){
   const p=[]
   for(let k=0;k<3;k++,j+=w)p.push(bin.readIntLE(j,w))
   t.push(p)
  }
  const id=t.sort().join(',')
  if(keys.has(id))n++
  keys.add(id);tris.push(t)
 }
 if(n)console.log(nome,'triângulos repetidos',n)
 repetidos+=n
}
// Plano da malha em mm. Projeta os triângulos nos outros dois eixos.
const planos=new Map()
function cobertura(nome,x,z,eixo=1,valor=0){
 const chave=[nome,eixo,valor].join('/')
 if(!planos.has(chave)){
  const planosLocais=malhas[nome].filter(t=>t.every(p=>p[eixo]===valor))
  planos.set(chave,planosLocais.map(t=>t.map(p=>p.filter((_,i)=>i!==eixo))))
 }
 return planos.get(chave).filter(t=>{
  const lados=t.map(([u,v],j)=>{
   const [a,b]=t[(j+1)%3]
   return (x-u)*(b-v)-(z-v)*(a-u)
  })
  return lados.every(d=>d>=0)||lados.every(d=>d<=0)
 }).length
}
let conflito=0,semPiso=0,total=0
for(let x=-1605;x<1640;x+=100)for(let z=-1495;z<1510;z+=100){
 total++
 if(cobertura('Mirante',x,z-4320))conflito++
 if(!cobertura('Panorâmico',x,z))semPiso++
}
console.log(Object.keys(pecas).length,'peças',{repetidos,total,conflito,semPiso})
// A mesma peça é instanciada nas três estações, com Z invertido em M2.
const metro={elevador:!!pecas.Elevador,vao:0,piso:0,teto:0,laterais:0}
for(let x=-1599;x<1600;x+=50)for(let y=3401;y<4810;y+=50){
 if(!cobertura('Mezanino',x,y,2,8940))metro.vao++
}
for(let x=-1199;x<1200;x+=50)for(let z=-3489;z< -1230;z+=50){
 if(!cobertura('Mezanino',x,z))metro.piso++
 if(!cobertura('Ilha',x,z,1,5300))metro.teto++
}
// A madeira passa à frente da alvenaria só na região do tampo.
for(const [lateral,borda] of [[-3845,-3805],[-8755,-8795]]){
 for(const y of [1034,1089,1144]){
  if(!cobertura('Mezanino',y,2320,0,lateral)||
     cobertura('Mezanino',y,3535,0,lateral)||
     !cobertura('Mezanino',y,3535,0,borda))metro.laterais++
 }
}
console.log('Metrô · elevador e falhas de cobertura',metro)
if(!process.argv[2]){
 assert.deepEqual(metro,{elevador:false,vao:0,piso:0,teto:0,laterais:0})
 assert(!cobertura('Ilha',-17400,-1720,1,5300),'Teto bloqueando as rolantes')
 assert.equal(repetidos,0)
 assert.equal(conflito,0)
 assert.equal(semPiso,0)
 assert(cobertura('Mirante',0,-5900))
 assert(cobertura('Carro',0,0))
}
