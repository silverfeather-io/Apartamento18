'use strict'
const relogio=(()=>{
// Arte do visor em coordenadas de 900 × 1050, sem o horário.
function dial(){
 const c=document.createElement('canvas');c.width=540;c.height=630
 const g=c.getContext('2d');g.scale(.6,.6)
 let s=37823
 const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
 function grad(y1,y2,stops){
  const l=g.createLinearGradient(0,y1,0,y2)
  for(const [k,v] of stops)l.addColorStop(k,v)
  return l
 }
 function circle(x,y,r,color){
  g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=color;g.fill()
 }
 g.fillStyle=grad(0,900,[[0,'#041721'],[.29,'#123945'],[.46,'#407077'],[.61,'#df9870'],[.76,'#ffb259'],[1,'#ffdf92']]);g.fillRect(0,0,900,1050)
 let halo=g.createRadialGradient(464,698,80,464,698,350)
 halo.addColorStop(0,'#ffdb77');halo.addColorStop(.44,'#ffbb663d');halo.addColorStop(1,'#ffc87400')
 circle(464,698,350,halo)
 for(let i=0;i<36;i++)circle(rand()*900,rand()*215,rand()*1.6,'#f7d69b60')
 for(let j=0;j<6;j++){
  const k=j%2===0?1:-1,y=491+26*j+rand()*14
  g.save();g.translate(k===1?0:900,y);g.scale(k,1)
  for(let i=0;i<80;i++){
   const x=rand()*305,w=1-x/330
   g.beginPath();g.ellipse(x,x*.21+Math.sin(x*.057)*w*6,rand()*78*w+3,w*rand()*25+2,.18,0,Math.PI*2)
   g.fillStyle=j%3===0?'#ffbd8029':'#ffdb9222';g.fill()
  }
  g.restore()
 }
 circle(464,704,117,grad(587,780,[[0,'#fffac5'],[1,'#ffbc50']]))
 for(const [x,y,r] of [[629,581,31],[697,543,36]]){
  g.save();g.translate(x,y);g.scale(r,r);g.rotate(-.2)
  g.beginPath();g.moveTo(-1,-.28);g.quadraticCurveTo(-.4,-.37,0,0);g.quadraticCurveTo(.32,-.44,1,-.24)
  g.quadraticCurveTo(.49,-.21,.07,.23);g.lineTo(-.07,.23);g.quadraticCurveTo(-.58,-.24,-1,-.28);g.fillStyle='#213f43';g.fill();g.restore()
 }
 const hills=[
 [622,647,665,702,721,688,655,626,609,646],
 [681,656,700,723,780,749,726,683,693,648],
 [727,749,716,760,773,825,770,746,710,673],
 [756,756,804,829,851,882,837,806,741,716],
 [900,860,892,929,865,847,826,774,753,752],
 [785,844,863,898,921,958,1002,911,856,810],
 [908,930,956,1018,1055,995,969,940,863,793]]
 const colors=[['#b87558','#ffd795'],['#796761','#ffca7c'],['#465b55','#dfac70'],['#29484a','#a48a62'],['#1a4141','#65827a'],['#0b3037','#305054'],['#061d25','#072129']]
 hills.forEach((row,i)=>{
  const color=grad(Math.min(...row),Math.max(...row)+27,[[0,colors[i][0]],[1,colors[i][1]]])
  g.fillStyle=color;g.beginPath();g.moveTo(0,1050)
  for(let x=0;x<900;x++){
   const k=Math.floor(x/100),f=x%100/100
   const y=row[k]*(1-f)+row[k+1]*f+Math.sin(.055*x+i)*5+Math.cos(x*.125+i*8)*2+rand()*4
   g.lineTo(x,y)
   if(i>=4&&rand()<.32){
    const h=(rand()**3+.2)*[0,0,0,0,13,23,48][i]
    for(let a=0;a<4;a++){g.lineTo(x-h*(.08+.045*a),y-h*(.57-a*.18));g.lineTo(x,y-h*(1-a*.16));g.lineTo(x+h*(.1+.04*a),y-h*(.54-a*.18))}
   }
  }
  g.lineTo(900,1050);g.closePath();g.fill()
 })
 g.save();g.translate(450,134);g.rotate(-.51);g.strokeStyle='#ffc56b';g.lineCap='round'
 g.lineWidth=4;g.beginPath();g.moveTo(-118,3);g.quadraticCurveTo(15,0,101,-6);g.stroke()
 for(let j=0;j<21;j++){
  const t=j/21,x=t*155-79
  g.lineWidth=5.4
  for(let sign of [-1,1]){
   const h=Math.sin(Math.PI*t)**.68*(sign===-1?29:22)
   g.beginPath();g.moveTo(x,sign*5-x*.03);g.quadraticCurveTo(x+12,sign*h-x*.04,x+23,sign*(h+3)-x*.06);g.stroke()
  }
 }
 g.strokeStyle='#132e33';g.lineWidth=2.6
 for(let j=1;j<13;j++){
  const t=j/14,x=t*152-77
  for(let a of [-1,1]){
   g.beginPath();g.moveTo(x,4*a-x*.04);g.quadraticCurveTo(x+17,13*a,x+28,(5+26*Math.sin(t*Math.PI))*a-x*.05);g.stroke()
  }
 }
 g.restore()
 return c
}
function nylon(){
 const c=document.createElement('canvas');c.width=512;c.height=1024
 const g=c.getContext('2d');g.fillStyle='#08090b';g.fillRect(0,0,512,1024)
 for(let j=-1;j<65;j++)for(let i=-1;i<33;i++){
  g.save();g.translate(i*16+8,j*16+8+i%2*8);g.rotate(i%2?.32:-.32)
  const col=g.createLinearGradient(-7,0,7,0)
  col.addColorStop(0,'#0c0d10');col.addColorStop(.4,'#303035');col.addColorStop(1,'#131416')
  g.fillStyle=col;g.beginPath();g.roundRect(-7.8,-8.7,15.6,17.4,6);g.fill()
  for(let k=-5;k<=5;k+=3){g.fillStyle='#b8b8bf18';g.fillRect(k,-6,1,12)}
  g.restore()
 }
 return c
}
// Um único visor compartilhado por todas as poses. Só atualiza ao mudar o minuto.
const fundo=dial(),face=liveTexture(fundo.width,fundo.height)
let last=-1
function display(minutes){
 if(last===minutes)return
 last=minutes
 const str=n=>String(n).padStart(2,'0')
 const g=face.g
 g.drawImage(fundo,0,0)
 g.fillStyle='#fff3d9';g.textAlign='center';g.font='500 141px "Helvetica Neue", Arial, sans-serif'
 g.fillText(str(Math.floor(minutes/60))+':'+str(minutes%60),270,241,427)
 face.map.needsUpdate=true
}
const weaveMap=new T.CanvasTexture(nylon())
weaveMap.colorSpace=T.SRGBColorSpace;weaveMap.wrapS=weaveMap.wrapT=T.RepeatWrapping;weaveMap.anisotropy=4
const materials={
 Cobre:[0xdd7737,.46,.27],Acabamento:[0x26262b,0,.64],Junta:[0x17171c,.14,.46],
 Aresta:[0xffefd5,.47,.19],Titânio:[0xd8c8b6,.42,.31],Cristal:[0x090b10,.16,.18],
 Costura:[0xc0b394,0,.68],Nylon:[0xffffff,0,.78],Laço:[0xd3662e,0,.55],Cerâmica:[0x25262a,.25,.26]
}
const watch=new T.Group()
watch.name='Alvorada'
function decode(str,Type){return new Type(Uint8Array.from(atob(str),c=>c.charCodeAt(0)).buffer)}
for(const part of alvoradaData){
 const geom=new T.BufferGeometry(),key=part.name.split(' ')[0]
 geom.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(decode(part.vertices,Int16Array),x=>x/512),3))
 geom.setAttribute('normal',new T.BufferAttribute(decode(part.normals,Int8Array),3,true))
 if(part.uv)geom.setAttribute('uv',new T.Float32BufferAttribute(Float32Array.from(decode(part.uv,Int16Array),x=>x/4096),2))
 geom.setIndex(new T.BufferAttribute(decode(part.indices,Uint16Array),1))
 let material=face.mat
 if(key!=='Mostrador'){
  const [color,metalness,roughness]=materials[key]
  material=new T.MeshStandardMaterial({color,metalness,roughness})
  if(key==='Nylon'){material.map=weaveMap;material.bumpMap=weaveMap;material.bumpScale=.3}
 }
 const partMesh=new T.Mesh(geom,material);partMesh.name=part.name;watch.add(partMesh)
}
// A mão de leitura foi espelhada em X. O dorso aponta para a esquerda do livro.
// A mão do celular herda o relógio. As poses da cozinha reutilizam o mesmo modelo e visor.
const worn=watch.clone()
worn.rotation.setFromRotationMatrix(new T.Matrix4().makeBasis(new V(0,1,0),new V(0,0,-1),new V(-1,0,0)))
worn.rotateZ(.38)
worn.scale.setScalar(.00162);worn.position.set(-.404,-.279,-.025)
// Recua a barra da manga para não atravessar a caixa ao abrir o livro.
for(const fold of hands[0].children.slice(2)){
 fold.position.y-=.055;fold.position.z+=.024
}
hands[0].children[1].position.y-=.054
hands[0].children[1].position.z+=.021
hands[0].add(worn)
// Pulso em primeira pessoa. X segue os dedos, Z aponta para o dorso.
const scene=new T.Scene(),eye=new T.PerspectiveCamera(24,1,20,1400),arm=new T.Group()
scene.add(arm);arm.add(watch)
const skin=handGeometry.clone(),pos=skin.attributes.position
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
 // Desfaz a inclinação da pose de leitura antes de ajustar a pega.
 const u=(y+.233)*1000,v=-(z+.044)*1000-u/3,w=(x-.399)*1000+u/6
 const palm=T.MathUtils.smoothstep(u,0,110)
 let along=(u+74)*.79-Math.max(0,u)*.105
 let across=v*(.82-.23*palm)-palm*8
 let height=w*(.81-.14*palm)
 // Encaixe elíptico somente sob a pulseira.
 const fit=1-T.MathUtils.smoothstep(Math.abs(along),16,41)
 const r=Math.hypot(across/34.8,height/25.5)
 const factor=T.MathUtils.lerp(1,1/Math.max(.65,r),fit)
 across*=factor;height*=factor
 // Traz o polegar para junto da palma e fecha os dedos sem esticá-los.
 const thumb=T.MathUtils.smoothstep(-v,52,149)
 across+=thumb*42
 height-=thumb*6
 // Recolhe o leque das falanges da pose de leitura. A ponta do
 // mindinho fica atrás dos nós dos dedos quando o punho vira.
 const bend=T.MathUtils.smoothstep(u,144,210)*(1-thumb)
 const outer=T.MathUtils.smoothstep(v,34,86)
 across-=bend*(outer*19+9)+outer*T.MathUtils.smoothstep(u,100,160)*4
 height-=outer*bend*9
 const curl=T.MathUtils.smoothstep(u,114,200)*(1-thumb)
 const angle=.42*curl
 const dx=along-139,dz=height+6
 along=139+dx*Math.cos(angle)+dz*Math.sin(angle)
 height=-6-dx*Math.sin(angle)+dz*Math.cos(angle)
 pos.setXYZ(i,along,across,height)
}
const idx=skin.index.array
for(let i=0;i<idx.length;i+=3){const a=idx[i];idx[i]=idx[i+1];idx[i+1]=a}
// Suaviza o contorno da palma uma vez, sem mexer nas unhas nem no encaixe.
const neighbors=Array.from({length:pos.count},()=>new Set())
for(let i=0;i<handData.idx.length;i+=3){
 for(let j=0;j<3;j++){
  const a=idx[i+j],b=idx[i+(j+1)%3]
  neighbors[a].add(b);neighbors[b].add(a)
 }
}
for(let pass=0;pass<2;pass++){
 const original=pos.clone(),point=new V(),mean=new V(),q=new V()
 neighbors.forEach((set,i)=>{
  point.fromBufferAttribute(original,i)
  if(!set.size||point.x<36||point.x>138)return
  mean.set(0,0,0)
  for(const j of set)mean.add(q.fromBufferAttribute(original,j))
  point.lerp(mean.divideScalar(set.size),.37)
  pos.setXYZ(i,point.x,point.y,point.z)
 })
}
skin.computeBoundingSphere()
skin.computeVertexNormals()
arm.add(new T.Mesh(skin,skinMaterials))
// Manga com punho canelado e costuras de malha.
const sleeve=new T.MeshStandardMaterial({color:0x29594e,roughness:.94})
function cuff(rows,ribs,mat){
 const v=[],indices=[],n=144
 for(const [x,r] of rows){
  for(let i=0;i<n;i++){
   const a=i*2*pi/n,w=r+ribs*Math.cos(a*48)
   v.push(x,1.17*w*Math.cos(a),w*Math.sin(a))
   const b=v.length/3-1,c=b+(i===n-1?1-n:1)
   if(b>=n)indices.push(b-n,c-n,b,b,c-n,c)
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(indices);g.computeVertexNormals()
 arm.add(new T.Mesh(g,mat))
}
cuff([[-500,70],[-165,51],[-86,46],[-72,48],[-64,46],[-58,37]],.4,sleeve)
cuff([[-68,37],[-62,40],[-55,39],[-37,36],[-31,35],[-28,34],[-27,31],[-28,25],[-36,20]],1,new T.MeshStandardMaterial({color:0x3c7263,roughness:.9}))
const sky=new T.HemisphereLight(0xfff3e4,0xc1a699,1.8),key=new T.DirectionalLight(0xffedce,2),edge=new T.DirectionalLight(0xffdbad,2.3)
key.position.set(-2,3,3);edge.position.set(3,1,-2);scene.add(sky,key,edge)
let raised=false,progress=0
function toggle(){
 raised=!raised;cancelHold();$('tips').hidden=true
 $('hud').classList.toggle('watch',raised)
}
function lower(){
 raised=false;progress=0;$('hud').classList.remove('watch')
}
function draw(dt,now){
 const target=raised?1:0
 progress=$('reduce').checked?target:T.MathUtils.clamp(progress+(raised?dt/.44:-dt/.31),0,1)
 if(progress<=0)return
 const t=1-(1-progress)**2.25,rest=1-t
 const breath=$('reduce').checked?0:Math.sin(now*.002)*t
 eye.aspect=cam.aspect;eye.updateProjectionMatrix()
 // Arco do antebraço no plano da câmera. A mão permanece à direita
 // do pulso durante todo o gesto e gira para longe da lente ao baixar.
 const distance=346/Math.min(1,eye.aspect)
 const arc=Math.sin(t*pi)
 arm.position.set(-6-rest*25+arc*13,-18-rest*(distance*.24+86)+breath*1.1,-distance-rest*59)
 arm.rotation.set(.12-rest*.79+breath*.01,-.14+.33*rest,.115-.16*rest,'ZYX')
 key.color.copy(sun.color);key.intensity=1+sun.intensity*.63
 sky.intensity=1+hemisphere.intensity*.52
 edge.color.copy(fill.color);edge.intensity=1.9
 renderer.autoClear=false;renderer.clearDepth()
 renderer.render(scene,eye);renderer.autoClear=true
}
return {toggle,lower,draw,display,get raised(){return raised}}
})()
