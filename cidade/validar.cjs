// Executa contra os dados entregues no HTML, com a mesma colisão da versão jogável.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const read=f=>fs.readFileSync(path.join(__dirname,'../jogo',f),'utf8')
const {p,free}=vm.runInNewContext(read('malhas.js')+'\n'+read('percurso.js')+'\n;({p:plantaV3,free:percurso(plantaV3)})',{T:{MathUtils:{clamp:(x,a,b)=>Math.max(a,Math.min(b,x))}}})
const {vias}=p.city
// Verifica os triângulos depois da quantização, quando o piso antigo
// passava de −12 mm para zero e disputava a mesma superfície com o asfalto.
const road=p.objects['Rede viária']
assert(road.wide&&road.step===.001)
const raw=require('node:zlib').gunzipSync(Buffer.from(road.geo,'base64'))
let area=0
for(let i=0;i<raw.length;i+=40){
 assert.equal(raw[i+3],8,'Somente asfalto na rede viária')
 const pts=[0,1,2].map(j=>{
  const at=i+4+12*j
  assert.equal(raw.readInt32LE(at+4),0)
  return [raw.readInt32LE(at),raw.readInt32LE(at+8)]
 })
 const [[x,z],[u,v],[a,b]]=pts
 area+=Math.abs((u-x)*(b-z)-(v-z)*(a-x))*.5e-6
}
const rects=vias.map(v=>v.retangulo_xz_m)
const cuts=axis=>[...new Set(rects.flatMap(r=>[r[axis],r[axis]+r[axis+2]]))].sort((a,b)=>a-b).slice(1).map((hi,i,all)=>[i?all[i-1]:0,hi])
let union=0
for(const [x,X] of cuts(0))for(const [z,Z] of cuts(1)){
 const u=(x+X)/2,v=(z+Z)/2
 if(rects.some(([a,b,w,d])=>u>a&&u<a+w&&v>b&&v<b+d))union+=(X-x)*(Z-z)
}
assert(Math.abs(area-union)<.001,'Cobertura das ruas deve coincidir com a união dos retângulos')
console.log('Área das vias sem sobreposição',area.toFixed(2),'m²')
assert.equal(p.laundry.machines.length,8)
for(const [x,,z] of [...p.laundry.machines,p.laundry.basket]){
 assert(!free(x,z)&&free(x,z-1.76),'Bancada e acesso '+x)
}
assert.equal(p.lots.length,284)
for(const b of p.lots){
 const [x,,z]=p.objects[b.id].instances[0]
 assert(Math.hypot(x-b.x,z-b.z)<.00001)
 for(const {nome,retangulo_xz_m:[a,c,w,d]} of vias)
  assert(Math.abs(x-a-w*.5)*2>=w+b.w||Math.abs(z-c-d*.5)*2>=d+b.d,b.id+' / '+nome)
}
for(const v of vias)assert(p.crossings.some(s=>s.slice(2).includes(v.nome)),v.nome)
for(const [x,z,h,v] of p.crossings){
 for(const n of [h,v])assert(vias.some(({nome,retangulo_xz_m:[a,b,w,d]})=>nome===n&&
   (n===h?w>d:w<d)&&x>a-2&&x<a+w+2&&z>b-2&&z<b+d+2),n+' '+x+','+z)
 assert(!vias.some(({retangulo_xz_m:[a,b,w,d]})=>x>a&&x<a+w&&z>b&&z<b+d))
}
for(const [x,z] of [[503,106],[616,145],[615,72],[510.2,266],[492.2,265.74],[498,260.2],[0,2],[4,470]])assert(!free(x,z),[x,z].join())
for(let z=264.4;z>164;z-=.1)assert(free(510.2,z),'travessia do parque '+z)
const cols=1040,rows=468
const grid=new Uint8Array(cols*rows),queue=[264*cols+510]
grid[queue[0]]=1
for(let j=0;j<queue.length;j++){
 const i=queue[j]
 for(const k of [i-1,i+1,i-cols,i+cols]){
  if(grid[k]!==0)continue
  const x=k%cols,z=Math.floor(k/cols),dx=(k-i)%cols,dz=Math.trunc((k-i)/cols)
  if(!free(x,z)){grid[k]=2;continue}
  if(![.25,.5,.75].every(t=>free(x-dx*t,z-dz*t)))continue
  grid[k]=1;queue.push(k)
 }
}
const visit=(x,z)=>assert.equal(grid[Math.round(z)*cols+Math.round(x)],1,'inacessível '+x+','+z)
for(const pt of [[510,254],[510,228],[358,113],[375,113],[680,113],[655,113],[510,212],[510,160],[490,46],[410,111],[578,107],[650,145],[617,174],[615,82],[169,57],[870,56],[520,410],[60,46],[1035,455]])visit(...pt)
for(const [,,x,z] of p.shops)visit(x,z+3)
for(const b of p.lots.filter(b=>b.coluna>=6)){
 const [x,,z,a]=p.objects[b.id].instances[0];visit(x,z-Math.cos(a)*(b.d/2+1))
}
console.log(p.lots.length,'volumes sem invadir vias,',p.crossings.length,'postes verificados,',queue.length,'posições conectadas, três entradas do parque, praças, 176 casas e quatro térreos OK')
