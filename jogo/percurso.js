'use strict'
// Índice espacial de obstáculos. Largura do jogador igual à da exploração doméstica.
function percurso(plan){
 const grid=new Map(),id=(x,z)=>Math.floor(x/12)+128*Math.floor(z/12)
 for(const b of plan.blocks){
  const [x,z,w,d]=b
  for(let i=Math.floor((x-w/2-.3)/12);i<=Math.floor((x+w/2+.3)/12);i++)
   for(let j=Math.floor((z-d/2-.3)/12);j<=Math.floor((z+d/2+.3)/12);j++){
    const k=i+128*j
    if(!grid.has(k))grid.set(k,[])
    grid.get(k).push(b)
   }
 }
 function lake(x,z,pts){
  let hit=false
  for(let i=0,j=pts.length-1;i<pts.length;j=i++){
   const [a,b]=pts[i],[c,d]=pts[j],u=c-a,v=d-b,t=T.MathUtils.clamp(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1)
   if((x-a-t*u)**2+(z-b-t*v)**2<.096)return true
   if((b>z)!==(d>z)&&x<a+u*(z-b)/v)hit=!hit
  }
  return hit
 }
 return function(x,z){
  if(x<.3||z<.3||x>1039.4||z>466.9)return false
  for(const [a,b,w,d,kind] of grid.get(id(x,z))||[]){
   const u=Math.abs(x-a),v=Math.abs(z-b)
   if(kind==='oval'? (u/(w*.5+.22))**2+(v/(d*.5+.22))**2<1 :
    Math.max(0,u-w/2)**2+Math.max(0,v-d/2)**2<.0484)return false
  }
  return !(x>410&&x<650&&z>59&&z<169&&plan.lakes.some(p=>lake(x,z,p)))
 }
}
function mapaCidade(plan,player,heading){
 const cv=document.createElement('canvas');cv.width=2080;cv.height=936
 const g=cv.getContext('2d');g.scale(2,2);g.fillStyle='#e6d4b8';g.fillRect(0,0,1040,468)
 for(const {retangulo_xz_m:r} of plan.city.vias){g.fillStyle='#fff6de';g.fillRect(...r)}
 g.fillStyle='#8fb47b';g.fillRect(...plan.city.parque.retangulo_xz_m)
 for(const [code]of plan.city.pracas){
  const [i,j]=code.split(',');g.fillRect(plan.city.quadras.origens_x[i],plan.city.quadras.origens_z[j],93.3,93.3)
 }
 for(const pts of plan.lakes){
  g.fillStyle='#4a9797';g.beginPath();for(const [x,z]of pts)g.lineTo(x,z);g.fill()
 }
 for(const {x,z,w,d,round,coluna}of plan.lots){
  g.fillStyle=coluna<3?'#8b9da1':coluna<6?'#c68461':'#b0a276'
  if(round){g.beginPath();g.ellipse(x,z,w/2,d/2,0,0,pi*2);g.fill()}
  else g.fillRect(x-w/2,z-d/2,w,d)
 }
 g.textAlign='center';g.lineJoin='round'
 function title(s,x,z,n=19){
  g.font='bold '+n+'px Georgia';g.strokeStyle='#fff7e7';g.lineWidth=5;g.strokeText(s,x,z);g.fillStyle='#163735';nativeFillText.call(g,s,x,z)
 }
 title('Mirante',172,139,27);title('Santa Aurora',519,354,27);title('Vila das Acácias',871,139,26)
 title('Parque das Palmeiras',516,67);title('Av. das Palmeiras',220,239,16)
 title('N ↑',1004,44);title('18',510.2,271,17)
 for(const [n,,x,z] of plan.shops)if(n!==133)title(String(n-133),x,z+17,14)
 for(const [code,s]of plan.city.pracas){
  const [i,j]=code.split(',');title(s,plan.city.quadras.origens_x[i]+46,plan.city.quadras.origens_z[j]+48,13)
 }
 for(const {id,entrada:[x,z]} of horizonte.estacoes)title(id,x,z-4,16)
 title('T1',horizonte.torre.x,horizonte.torre.z,18)
 g.translate(player.x,player.z);g.rotate(-heading)
 g.fillStyle='#dc462d';g.strokeStyle='#fff';g.lineWidth=3
 g.beginPath();g.moveTo(0,-17);g.lineTo(10,10);g.lineTo(0,6);g.lineTo(-10,10);g.closePath();g.stroke();g.fill()
 return cv
}
