'use strict'
// Horizonte pintado em camadas e edifícios tridimensionais com fachadas próprias.
const landscape=print(3072,1024,g=>{
 // R = camada da serra, G = véu fino de nuvens.
 g.fillStyle='#000';g.fillRect(0,0,3072,1024)
 for(let i=0;i<90;i++){
  let x=rand()*3072,y=190+rand()*295,w=rand()*190+26
  for(let j=0;j<9;j++){
   g.fillStyle='rgba(0,255,0,'+(.065+rand()*.18)+')'
   g.beginPath();g.ellipse(x+j*w*.13,y-rand()*w*.06,w*(.06+rand()*.38),w*(.01+rand()*.082),-.05,0,pi*2);g.fill()
  }
 }
 for(let k=0;k<4;k++){
  g.beginPath();g.moveTo(0,1024)
  for(let x=0;x<=3072;x+=3){
   let h=510+k*36+Math.sin(x/111+k*4)*39+Math.cos(x/47+k*7)*16+6*Math.sin(x/13)+rand()*4
   g.lineTo(x,h)
  }
  g.lineTo(3072,1024);g.fillStyle=['#400000','#800000','#c00000','#ff0000'][k];g.fill()
 }
})
landscape.map.colorSpace=T.NoColorSpace
const skyWall=new T.Mesh(new T.SphereGeometry(1,40,20))
skyWall.raycast=()=>{};skyWall.frustumCulled=false;skyWall.renderOrder=999
city.add(skyWall)
const facades=['#f6e0bf','#91a5b4','#e5a079','#eadbc8','#97b1b0','#eec297'].map((color,k)=>{
 let wall=print(384,1536,g=>{
  g.fillStyle=color;g.fillRect(0,0,384,1536)
  for(let row=0;row<24;row++){
   let y=row*64
   g.fillStyle='#70453228';g.fillRect(0,y,384,6)
   for(let i=0;i<6;i++){
    let x=10+i*62
    g.fillStyle='#fff2d8';g.fillRect(x-2,y+11,49,42)
    g.fillStyle=['#46657a','#577782','#74909b','#384e60','#b5c3be'][Math.floor(rand()*5)]
    g.fillRect(x,y+11,46,38)
    g.fillStyle='#263c483e';g.fillRect(x,y+11,46,8)
    if(rand()>.5){g.fillStyle='#ffdfb987';g.fillRect(x,y+11,46,rand()*25)}
    g.fillStyle=color;g.fillRect(x+22,y+11,3,38)
   }
   if(k%2){g.fillStyle='#fff2d4';g.fillRect(0,y+46,384,5);g.fillStyle='#465b6344';g.fillRect(0,y+51,384,12)}
  }
 })
 return wall
})
parent=city
for(let row=0;row<6;row++)for(let i=-9;i<=9;i++){
 let x=i*16+rand()*5,z=-22-row*18-rand()*5
 let y=row===0?-6-rand()*16:row===1?-9+rand()*15:-11+rand()*22
 if(row>0)y-=8*(1-T.MathUtils.smoothstep(Math.abs(x-3)/-z,.25,.83))
 let w=9+rand()*5,h=56+y,k=Math.floor(rand()*facades.length)
 b(x,y-h/2,z,w,h,10,facades[k])
 b(x,y,z,w+.34,.46,10.3,iv);b(x+1,y+1,z,4,2,4,metal)
 if(row<3){
  for(let s of [-1,1])b(x+s*(w/2-.38),y-h/2,z,.66,h,10.16,k%2?iv:oak)
  if(k%2)for(let j=1;j<11;j++)b(x,y-j*h/24,z+5,w,.16,.92,iv)
  if(i%3===0){cy(x-2,y+2,z,.074,5,dark);for(let n=0;n<3;n++)b(x-2,y+4-n*.42,z,1.34,.048,.048,dark)}
  else for(let j=0;j<6;j++)ball(x-w*.36+j*w*.125,y+.62,z+3.8,2,1.3+rand()*2,2,j%2?0x517b64:0x87a569)
 }
}
parent=world;batch(city)
// Veios da madeira e trama dos tecidos, inclusive na inspeção.
function finish(colors,paint,size=512){
 let sample=print(size,size,paint).map
 for(let color of colors){
  let material=mats.get(color);if(!material)continue
  material.map=sample;material.roughness=.84
 }
}
finish([oak,wal],g=>{
 g.fillStyle='#fff';g.fillRect(0,0,512,512)
 for(let i=0;i<1300;i++){
  let y=rand()*512,x=rand()*600-160
  g.lineWidth=rand()*1.4;g.strokeStyle='rgba(92,47,22,'+rand()*.2+')'
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+30,y-2,x+78,y+rand()*6,x+rand()*440,y);g.stroke()
 }
 for(let y=0;y<512;y+=64){g.fillStyle='#8647120e';g.fillRect(0,y,512,rand()*64)}
})
finish([sage,0x88a99a,0x51766e,0x99b9aa,0xbe674a,0x537878],g=>{
 g.fillStyle='#fff';g.fillRect(0,0,512,512)
 for(let i=0;i<512;i+=2){g.fillStyle='#563d3023';g.fillRect(i,0,.9,512);g.fillRect(0,i,512,.9)}
 g.fillStyle='#4b261933';for(let i=0;i<34000;i++)g.fillRect(rand()*512,rand()*512,1.5,1)
})
// Gravuras, tapetes e objetos decorativos.
function floorArt(x,y,z,w,d,material){
 let plane=panel(x,y,z,w,d,material);plane.rotation.x=-pi/2;plane.raycast=()=>{}
}
function weave(color,accent){
 return print(768,768,g=>{
  g.fillStyle=color;g.fillRect(0,0,768,768)
  g.strokeStyle=accent
  for(let p of [10,23,48,56,68]){g.lineWidth=p===48?8:2;g.strokeRect(p,p,768-2*p,768-2*p)}
  g.translate(384,384)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   g.save();g.translate(i*119,j*119);g.rotate(pi/4)
   for(let n=0;n<3;n++){g.lineWidth=n===0?5:2;g.strokeRect(-34+n*8,-34+n*8,68-n*16,68-n*16)}
   g.fillStyle=accent;g.fillRect(-6,-6,12,12);g.restore()
  }
  for(let i=0;i<768;i+=2){g.fillStyle='#45231a22';g.fillRect(i-384,-384,1,768)}
  for(let i=0;i<40000;i++){g.fillStyle=rand()<.5?'#45231a22':'#ffe0a726';g.fillRect(rand()*768-384,rand()*768-384,2,2)}
 })
}
floorArt(2.77,.028,2.1,2.815,2.355,weave('#ad5239','#edaf73'))
floorArt(6.22,.028,7.38,3.02,2.78,weave('#29545a','#b0b997'))
function sign(text,size,background='#173938',fg='#ffe3a3'){
 return print(512,256,g=>{
 g.fillStyle=background;g.fillRect(0,0,512,256);g.fillStyle=fg;g.font=size+'px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,128,476)
 })
}
const brass=0xd59946
// Hall com lambris, soleiras, iluminação de parede e portas emolduradas.
const glow=new T.MeshBasicMaterial({color:0xffe6ae})
const tileHall=print(1024,840,g=>{
 g.fillStyle='#cbb89c';g.fillRect(0,0,1024,840)
 for(let i=0;i<80;i++)for(let j=0;j<80;j++){
 g.fillStyle=['#b08d66','#d8baa2','#747765','#a59883'][i%4];g.fillRect(i*13+rand()*8,j*11+rand()*6,rand()*5,rand()*5)
 }
 for(let i=0;i<=10;i++)for(let j=0;j<=8;j++){
 g.strokeStyle='#74604d60';g.strokeRect(i*102.4,j*105,102.4,105)
 }
})
floorArt(15,.022,4.6,5.98,4.85,tileHall)
floorArt(14.98,.025,4.6,4.87,1.46,weave('#214e49','#c69a58'))
for(let s of [-1,1]){
 let z=4.6+s*2.426
 b(15,.5,z,5.86,.99,.025,0x28554d)
 for(let y of [.11,.95,1.02,2.68])b(15,y,z-s*.025,5.85,.045,.069,y===1.02?brass:wal)
 for(let x of [12.43,14.55,16.96,17.62]){
  b(x,1.66,z-s*.087,.108,.59,.06,wal,.025)
  cy(x,1.66,z-s*.13,.057,.43,glow)
  for(let y of [1.44,1.88])cy(x,y,z-s*.13,.063,.038,brass)
 }
}
for(let [x,z] of [[13.2,2.19],[15.6,2.19],[13.4,7.01],[16,7.01]]){
 group(x,0,z,z<4?0:pi,()=>{
 for(let s of [-1,1]){
  b(s*.542,1.08925,.057,.082,2.1765,.135,dark,.01)
  b(s*.439,1.1,.042,.014,1.93,.016,brass)
 }
 for(let y of [.14,1.36,2.058])b(0,y,.043,.884,.016,.016,brass)
 // Rebaixo atrás da folha. Fecha a faixa de parede entre a porta e a travessa.
 b(0,2.146,.007,1.002,.063,.042,dark)
 b(0,2.23,.056,1.164,.105,.138,dark)
 for(let n=0;n<8;n++)b(-.35+n*.1,.75,.04,.027,1.08,.018,oak,.007)
 b(0,1.72,.041,.408,.224,.003,brass)
 b(.292,1.04,.114,.17,.034,.041,brass,.014)
 })
}
for(let z of [4.038,5.16])b(12,1.076,z,.21,2.152,.067,dark)
b(12,2.192,4.6,.21,.08,1.2,dark)
parent=apartmentDoor
for(let s of [-1,1]){
 panel(s*.043,1.65,-.54,.38,.19,sign('18',171)).rotation.y=s*pi/2
 for(let z of [-.12,-.96])b(s*.039,1.08,z,.012,1.93,.013,brass)
 for(let y of [.114,1.35,2.046])b(s*.039,y,-.54,.012,.014,.86,brass)
}
parent=world
for(let z of [3.74,5.46])b(17.874,1.105,z,.15,2.21,.112,dark,.011)
b(17.874,2.276,4.6,.15,.132,1.83,dark)
panel(17.785,2.49,4.6,.50,.204,sign('↑  18',154,'#172a28')).rotation.y=-pi/2
for(let z of [3.19,6.44]){b(17.922,1.34,z,.028,2.68,.81,0x29534c);for(let j=0;j<7;j++)b(17.895,1.34,z-.3+j*.1,.024,2.68,.019,brass)}
for(let x of [13,15,17,19]){
 cy(x,2.718,4.6,.37,.068,wal);cy(x,2.673,4.6,.329,.026,glow)
}
for(let z of [3.8,5.4])rod([18.22,.98,z],[19.82,.98,z],.026,brass)
b(19.916,1.36,4.6,.038,2.66,1.62,wal)
for(let z of [3.97,5.23])b(19.88,1.41,z,.051,2.47,.045,glow)
panel(19.88,1.6,4.6,.61,.31,sign('18',181)).rotation.y=-pi/2
for(let x of [1.5,5.8,10.6])cy(x,2.626,4.61,.175,.014,glow)
batch(world)

// Azulejos esmaltados, com pequenas variações entre peças.
function ceramic(w,h,hue){
 return print(w*48,h*48,g=>{
  g.fillStyle='#fcf1dc';g.fillRect(0,0,w*48,h*48)
  for(let i=0;i<w;i++)for(let j=0;j<h;j++){
   let bright=62+rand()*13
   g.fillStyle='hsl('+hue+',26%,'+bright+'%)'
   g.beginPath();g.roundRect(i*48,j*48,46,46,4);g.fill()
   g.fillStyle='#ffffff40';g.fillRect(i*48+3,j*48+2,39,2)
  }
 })
}
panel(10.5,1.435,8.93,2.86,2.68,ceramic(18,16,166)).rotation.y=pi
panel(11.92,1.435,8.17,1.48,2.68,ceramic(9,16,166)).rotation.y=-pi/2
panel(7.75,1.04,.065,3.37,.22,ceramic(24,2,168))
panel(6.071,1.32,1.12,2.05,2.36,ceramic(14,16,169)).rotation.y=pi/2
panel(9.424,1.32,1.12,2.05,2.36,ceramic(14,16,169)).rotation.y=-pi/2
// Espelho planar. A janela da projeção coincide com o disco da moldura.
const mirrorTarget=new T.WebGLRenderTarget(512,512),reflected=new T.PerspectiveCamera()
const mirror=mesh(new T.CircleGeometry(.469,80),new T.MeshBasicMaterial({map:mirrorTarget.texture,color:0xe1f4ee}),9.94,1.78,8.819)
mirror.rotation.y=pi
const uv=mirror.geometry.attributes.uv
for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i))
const lastEye=new V(0,0,0)
function updateMirror(){
 const p=cam.position
 if(p.x<8.9||p.z<4.3||p.distanceToSquared(lastEye)<.00001)return
 lastEye.copy(p)
 const z=8.819,d=z-p.z
 if(d<.06)return
 reflected.position.set(p.x,p.y,z+d)
 reflected.projectionMatrix.makePerspective(9.471-p.x,10.409-p.x,2.249-p.y,1.311-p.y,d,40)
 reflected.projectionMatrixInverse.copy(reflected.projectionMatrix).invert()
 mirror.visible=false;renderer.setRenderTarget(mirrorTarget);renderer.render(world,reflected)
 renderer.setRenderTarget(null);mirror.visible=true
}
// Pequenas luminárias e luz de apoio.
function dropLight(x,z,r,y){
 cy(x,2.76,z,.067,.068,wal);cy(x,(2.76+y)/2,z,.008,2.76-y,dark)
 cy(x,y,z,r*.42,.08,brass);cy(x,y-.104,z,r*.51,.198,0xb17442,1.96)
 for(let i=0;i<5;i++)cy(x,y-.054-i*.034,z,r*(.65+i*.09),.009,oak)
 ball(x,y-.202,z,r*1.48,.086,r*1.48,glow)
}
dropLight(7.69,1.53,.27,2.46)
dropLight(6.33,6.6,.36,2.51)
dropLight(2.22,7.11,.29,2.52)
for(let x of [9.27,10.606]){
 b(x,1.81,8.864,.059,.54,.06,brass,.014)
 cy(x,1.81,8.798,.04,.38,glow)
}
for(let i=0;i<3;i++){
 let z=.56+i*.36
 b(9.31,1.86,z,.229,.032,.36,oak)
 cy(9.31,2.01,z,.079,.259,[iv,blue,red][i])
 cy(9.31,2.15,z,.083,.036,wal)
 panel(9.229,2.009,z,.106,.06,sign(['Sal','Chá','Café'][i],146,'#ffeed4','#403121')).rotation.y=-pi/2
}
rod([6.164,1.69,.44],[6.164,1.69,1.85],.018,brass)
for(let i=0;i<4;i++){
 let z=.61+i*.34
 ring(6.164,1.656,z,.036,.007,brass).rotation.y=pi/2
 rod([6.164,1.631,z],[6.164,1.393,z],.016,wal)
 ball(6.164,1.346,z,.052,.128,.098,i%2?metal:oak)
}
for(let x of [7.21,8.27,8.32,9.38])b(x,.49,.837,.022,.699,.027,0x608a79)
for(let x of [7.49,8.016,8.58,9.12])for(let y of [.12,.8])b(x,y,.84,.47,.026,.029,0x88a99a)
for(let x of [6.35,6.55,6.75,6.95])b(x,.851,.908,.009,.038,.012,dark)

for(let i=0;i<11;i++){
 let a=i*.47
 ball(11.66+.096*Math.sin(a-2.4),.92+.096*Math.cos(a-2.4),1.077,.009,.009,.009,dark)
}
for(let j=0;j<3;j++){
 b(11.69,1.692+j*.115,.67,.43,.114,.39,[iv,blue,red][j],.046)
}
b(11.637,1.602,.655,.536,.066,.676,oak,.022)
for(let i=0;i<3;i++){
 let z=2.66+i*.236
 cy(11.76,1.803,z,.078,.196,i?iv:blue)
 cy(11.76,1.91,z,.079,.03,wal)
}
b(11.77,1.664,2.9,.31,.075,.85,oak,.022)
// Prateleira do escritório, arquivos com etiquetas e quadro de estudos.
b(2.17,1.926,8.748,2.48,.057,.337,oak,.016)
for(let x of [1.16,3.18])rod([x,1.698,8.903],[x,1.904,8.619],.017,brass)
for(let i=0;i<6;i++){
 let x=1.19+i*.106
 b(x,2.133,8.733,.098,.35,.24,[wal,blue,sage,red,oak,iv][i],.009)
 b(x,2.19,8.608,.07,.136,.009,iv)
 for(let j=0;j<3;j++)b(x,2.219-j*.024,8.6,.041,.004,.006,dark)
 ball(x,2.026,8.609,.028,.028,.019,dark)
}
for(let i=0;i<3;i++){
 b(2.85,1.996+i*.081,8.725,.431,.076,.256,[red,iv,blue][i],.013)
 b(2.85,1.996+i*.081,8.592,.15,.024,.007,oak)
}
art(2.19,2.223,8.883,pi,.41,.51,1)
const plan=print(580,420,g=>{
 g.fillStyle='#e2ca96';g.fillRect(0,0,580,420)
 g.strokeStyle='#345050';g.lineWidth=5;g.strokeRect(40,40,500,330)
 for(let x of [240,380]){g.strokeRect(x,40,160,143);g.strokeRect(x,220,160,150)}
 g.strokeRect(40,40,200,143);g.strokeRect(40,220,200,150)
 g.font='18px Georgia';g.fillStyle='#314e49';g.fillText('ESTUDO   /   18',60,400)
})
panel(2.943,1.531,8.913,.631,.452,plan).rotation.y=pi
for(let x of [2.683,3.203])ball(x,1.727,8.89,.037,.037,.018,red)
for(let s of [-1,1]){
 let x=6.28+s*.932
 b(x,1.149,8.901,.52,2.26,.06,0x356558)
 for(let i=0;i<9;i++)b(x-.236+i*.059,1.164,8.858,.019,2.26,.027,oak,.008)
}
for(let i=0;i<16;i++)b(5.382+.118*i,1.183,8.711,.012,.409,.016,wal,.005)
for(let i=0;i<19;i++)rod([5.41+i*.096,.786,6.818],[5.41+i*.096,.756,6.697],.009,iv)
for(let s of [-1,1])for(let i=0;i<3;i++)b(6.27+s*(.712+i*.026),.945,8.423,.009,.006,.342,0xe9ceab)
art(4.59,1.61,6.53,pi/2,.76,1.02,1)
art(4.59,1.61,7.45,pi/2,.76,1.02)
batch(world)

// A mira acompanha a folha, inclusive quando aberta.
apartmentDoor.traverse(o=>{if(o.isMesh)o.pick=dynamicActions.door})
const brushed=print(384,768,g=>{
 let gr=g.createLinearGradient(0,0,384,84)
 for(let [i,t] of [[0,'#6c8586'],[.27,'#b2bcaf'],[.55,'#7c938e'],[.88,'#a5b0a8'],[1,'#657b7c']])gr.addColorStop(i,t)
 g.fillStyle=gr;g.fillRect(0,0,384,768)
 g.fillStyle='#ffffff15';for(let i=0;i<4700;i++)g.fillRect(rand()*384,rand()*768,rand()*86,.6)
})
for(let lift of [liftLeft,liftRight])lift.children[0].material=brushed
// Molduras estreitas e pontos de luz na parede do corredor.
for(let x of [1,5.2,8.76]){
 b(x,2.133,4.192,.49,.033,.073,brass,.011)
 b(x,2.113,4.193,.434,.01,.049,glow)
}
for(let z of [1.51,2.15,3.04,3.67]){
 cy(.87,.067,z,.041,.134,wal)
}

for(let i=0;i<2;i++){
 let x=11.61,z=.42+i*.46
 rod([11.92,1.39,z],[x,1.56,z],.013,brass)
}
for(let i=0;i<2;i++){
 let z=2.67+i*.48
 rod([11.932,1.474,z],[11.65,1.641,z],.013,brass)
}

// Galeria do hall, com mostrador vertical e arandelas.
for(let z of [3.04,6.14]){
 art(12.084,1.53,z,pi/2,.86,1.22,z<4?1:0)
}
const shine=print(128,128,g=>{
 const gr=g.createRadialGradient(64,64,0,64,64,64)
 gr.addColorStop(0,'#ffc568ac');gr.addColorStop(.48,'#ffa84d45');gr.addColorStop(1,'#f6954300')
 g.fillStyle=gr;g.fillRect(0,0,128,128)
})
const halo=new T.MeshBasicMaterial({map:shine.map,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
for(let s of [-1,1])for(let x of [12.43,14.55,16.96,17.62]){
 let spot=panel(x,1.68,4.6+s*2.407,1.21,2.15,halo)
 if(s===1)spot.rotation.y=pi
 spot.raycast=()=>{}
}
for(let s of [-1,1]){
 const light=panel(9.94+s*.668,1.807,8.919,.9,1.59,halo)
 light.rotation.y=pi;light.raycast=()=>{}
}
for(let x of [1,5.2,8.76]){let m=panel(x,1.932,4.067,1.37,1.25,halo);m.raycast=()=>{}}
batch(world)

// Vapor muito leve acima do café e movimento do bando na fachada.
const steam=[]
for(let i=0;i<3;i++){
 let curve=new T.CatmullRomCurve3(Array.from({length:9},(_,k)=>new V(Math.sin(k*.96+i)*.011,k*.019,Math.cos(k+i)*.006)))
 const vapor=mesh(new T.TubeGeometry(curve,26,.0032,6,false),new T.MeshBasicMaterial({transparent:true,opacity:.1,depthWrite:false,color:0xfff8e5}),2.86+i*.018,.595,1.97)
 vapor.raycast=()=>{};steam.push(vapor)
}
const calmMotion=matchMedia('(prefers-reduced-motion: reduce)')
function animateRoom(now){
 steam.forEach((v,i)=>{
  let t=(now*.00051+i*.3333)%1
  v.material.opacity=calmMotion.matches?0:.147*Math.sin(t*pi)
  v.position.y=.596+t*.108;v.rotation.y=i+now*.0011
 })
}
