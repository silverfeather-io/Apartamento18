'use strict'
// Perfil externo em milímetros, compartilhado pela louça e pelo apoio dos dedos.
// dx e dy são as derivadas em relação à posição ao longo do perfil.
function dishProfile(bowl,u){
 const R=bowl?135:154,H=bowl?93:43
 const x=71+(R-71)*(bowl?Math.sin(1.55*u):u)
 const y=11+(H-11)*(bowl?u:u*u*(2-u))
 const dx=bowl?(R-71)*1.55*Math.cos(1.55*u):R-71
 const dy=bowl?H-11:(H-11)*u*(4-3*u)
 return {R,H,x,y,dx,dy}
}
// Poses locais em milímetros. Cada dedo segue uma cadeia de falanges com
// raios próprios. Uma superfície contínua faz a união entre a palma e os dedos.
function kitchenHand(kind){
 const hand=new T.Group(),links=[],nails=[]
 const chain=(blend,...points)=>{
  for(let i=1;i<points.length;i++)links.push([points[i-1],points[i],blend])
 }
 function nail(center,axis,up,w,h){
  const x=new V(...axis).normalize(),z=new V(...up),y=z.cross(x).normalize()
  const m=new T.Mesh(new T.SphereGeometry(1,12,8),skinMaterials[1])
  m.position.set(...center)
  m.scale.set(h,w,1.7)
  m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,new V().crossVectors(x,y)))
  nails.push(m)
 }
 let wrist,forward
 const plate=kind==='bowl'||kind==='plate'
 if(plate){
  const bowl=kind==='bowl'
  // Referencial da borda: x para o centro, y para cima, z tangencial.
  // Encosta a polpa por fora usando a normal do perfil de revolução da peça.
  function pad(u,z,r){
   const {R,H,x,y,dx,dy}=dishProfile(bowl,u)
   const offset=(r-.45)/Math.hypot(dx,dy)
   const ring=x+offset*dy
   return [R-Math.sqrt(ring*ring-z*z),y-H-offset*dx,z,r]
  }
  if(bowl){
   // A mão abraça o bojo. O indicador fica perto do aro e o mínimo
   // apoia a parte curva, com os dedos voltados para o fundo da cena.
   wrist=[-62,-40,69];forward=[.63,-.09,-.77]
   chain(9,[...wrist,25],[-37,-38,44,23],[-24,-35,27,18])
   const fingers=[
    [[-21,-18,13,11],[-18,-23,-19,9.8],[-7,-21,-42,8.5],.86,-58,7.7],
    [[-18,-34,15,11.6],[-11,-40,-16,10],[4,-39,-40,8.7],.66,-57,8],
    [[-10,-50,17,10.6],[0,-56,-14,9.1],[16,-55,-35,8.2],.49,-49,7.5],
    [[-3,-64,20,9.4],[11,-70,-6,8.2],[27,-69,-21,7.5],.34,-32,6.9]
   ]
   for(const [root,joint,mid,u,z,r] of fingers){
    chain(7,[-42,root[1]*.62-14,45,15],[-25,root[1],30,14],root)
    chain(2.2,root,joint,mid,pad(u,z,r))
   }
   chain(7,[-48,-27,55,18],[-29,-10,39,16],[-16,9,25,12],[1,17.2,17,10.7],[14,12.8,6,9.4])
   nail([11,22.5,9],[.82,-.17,-.6],[0,1,.12],5.6,7)
  }else{
   // Sob a aba do prato, as pontas dos dedos se curvam para cima.
   wrist=[-68,-33,55];forward=[.72,-.1,-.69]
   chain(8,[...wrist,25],[-44,-32,34,23],[-23,-29,13,19])
   const fingers=[
    [[-24,-25,-13,11],[-6,-22,-39,9.2],[19,-18,-52,8.4],.77,-61,7.8],
    [[-13,-31,0,11.6],[7,-28,-24,9.5],[30,-23,-35,8.8],.61,-40,8],
    [[-6,-35,16,11],[14,-32,-4,9.2],[34,-28,-14,8.4],.53,-19,7.6],
    [[-2,-37,33,9.5],[15,-33,18,8.2],[29,-29,9,7.5],.59,4,6.8]
   ]
   for(const [root,joint,mid,u,z,r] of fingers){
    chain(8,[-47,-32,25+root[2]*.44,16],[root[0]-15,-31,root[2]+9,14],root)
    chain(2.5,root,joint,mid,pad(u,z,r))
   }
   chain(7,[-49,-22,36,18],[-32,-5,22,15],[-16,10,13,12],[3,17.2,5,10.6],[20,12.3,-2,9.6])
   nail([16,22.2,0],[1,-.17,-.4],[.06,1,.1],5.8,7)
  }
 }else if(kind==='tool'){
  // Prensa o cabo entre o polegar e as falanges dobradas.
  wrist=[104,-12,69];forward=[-.76,.15,-.63]
  chain(10,[...wrist,26],[73,0,44,24],[44,6,23,22],[24,5,13,17])
  for(let i=0;i<4;i++){
   const x=-9+i*18,r=[9,9.4,8.6,7.9][i],y=x*.39
   chain(6,[71,1,44+i*2,18],[x*.67+22,y+9,23,15],[x+6,y+19,-2,11.5])
   chain(1.5,[x+6,y+19,-2,10],[x-4,y+7,-16,r],[x-4,y-12,-12,r*.95],[x-5,y-14,4,r*.85])
  }
  chain(6,[62,1,43,17],[37,3,37,15],[13,4,22,12],[-6,1,14,10],[-25,-5,12,9])
  nail([-24,2.1,19.35],[-1,-.32,-.08],[-.2,.67,.75],4.55,6.5)
 }else{
  // Palma sobre a espuma, dedos na aresta oposta e polegar na lateral.
  const deep=kind==='spongeBowl'
  wrist=deep?[68,111,80]:[69,62,83]
  forward=deep?[-.53,-.62,-.58]:[-.61,-.34,-.737]
  chain(9,[...wrist,26],[46,deep?75:49,55,24],[23,deep?44:39,26,21],[7,36,9,17])
  for(let i=0;i<4;i++){
   const x=-26+i*18,r=[9.2,9.4,8.7,7.6][i],z=[-33,-37,-34,-26][i]
   chain(7,[33+x*.62,deep?54:42,41,15],[x+8,33,8+i*3,14],[x,29,-9+i*3,11])
   chain(2,[x,29,-9+i*3,10],[x-5,24,z+8,r],[x-3,13,z,r*.92],[x,1,z+2,r*.84])
   nail([x-1,6,z-6],[.2,-1,.12],[0,.35,-1],4.5,6)
  }
  chain(6,[27,42,42,17],[-5,33,38,14],[-29,21,31,11],[-44,12,18,10],[-50,4,5,9])
  nail([-55,8,10],[-.32,-.4,-1],[-.7,.7,0],5.5,7)
 }
 const axis=new V(...forward).normalize(),base=new V(...wrist)
 const shaft=(dist,r)=>[...base.clone().addScaledVector(axis,dist).toArray(),r]
 chain(7,shaft(-62,29),shaft(-22,26),shaft(0,26),shaft(16,25))
 const geo=handSurface(links)
 if(plate){
  // Uma pose aberta, interpolada pela GPU ao pegar e ao soltar. Apenas as
  // falanges se afastam do apoio. O pulso e a manga não se movem em relação à mão.
  const bowl=kind==='bowl',rest=geo.attributes.position,open=rest.clone()
  const smooth=T.MathUtils.smoothstep
  for(let i=0;i<rest.count;i++){
   const x=rest.getX(i),y=rest.getY(i),z=rest.getZ(i)
   const thumb=smooth(y,-9,1)*smooth(x,-38,0)
   const fingers=(1-smooth(y,-13,-3))*(bowl?smooth(-z,-15,38):smooth(x,-22,29))
   open.setXYZ(i,x-4*thumb-(bowl?12:0)*fingers,y+13*thumb-6*fingers,z-4*fingers)
  }
  geo.morphAttributes.position=[open]
 }
 const mat=skinMaterials[0].clone();mat.vertexColors=true
 const skin=new T.Mesh(geo,mat)
 hand.add(skin,...nails)
 const sleeve=new T.Group()
 sleeve.position.copy(base)
 const side=new V(0,1,0).cross(axis).normalize()
 sleeve.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(axis,side,new V().crossVectors(axis,side)))
 if(plate){
  const nailRest=nails[0].position.clone()
  hand.setGrip=closed=>{
   skin.morphTargetInfluences[0]=1-closed
   nails[0].position.copy(nailRest)
   nails[0].position.x-=4*(1-closed);nails[0].position.y+=13*(1-closed)
  }
  const watch=hands[0].getObjectByName('Alvorada').clone()
  watch.position.set(-12,0,0);watch.scale.setScalar(1)
  watch.rotation.set(-.54,0,0);sleeve.add(watch)
 }
 // Uma só manga do punho ao cotovelo, sem a junção dos cilindros de leitura.
 const cuff=plate?34:18
 const rows=[[0,30],[3,35],[9,36],[26,38],[33,38],[36,41],[41,43],[60,42],[168,49],[375,58],[620,65]]
 const cloth=new T.MeshStandardMaterial({color:0x29594e,roughness:.93})
 const knit=new T.MeshStandardMaterial({color:0x386a59,roughness:.91})
 const points=[],indices=[],count=96
 rows.forEach(([dist,r],j)=>{
  for(let i=0;i<count;i++){
   const a=2*pi*i/count,radius=r+(j<5?.9:.25)*Math.cos(a*32)
   points.push(-cuff-dist,1.12*radius*Math.cos(a),radius*Math.sin(a))
   const k=j*count+i,l=j*count+(i+1)%count
   if(j)indices.push(k,l,k-count,l,l-count,k-count)
  }
 })
 const tube=new T.BufferGeometry()
 tube.setAttribute('position',new T.Float32BufferAttribute(points,3));tube.setIndex(indices);tube.computeVertexNormals()
 tube.addGroup(0,24*count,0);tube.addGroup(24*count,indices.length-24*count,1)
 sleeve.add(new T.Mesh(tube,[knit,cloth]))
 hand.add(sleeve);hand.scale.setScalar(.001)
 hand.name=kind
 return hand
}

// Surface nets. Amostra só as vizinhanças de cada falange ao preparar a pose.
// Não há geração de vértices nem reavaliação do campo durante a animação.
function handSurface(links){
 const step=2.25,lo=new V(Infinity,Infinity,Infinity),hi=lo.clone().negate()
 for(const [a,b] of links)for(const [x,y,z,r] of [a,b]){
  lo.min(new V(x,y,z).addScalar(-r-14));hi.max(new V(x,y,z).addScalar(r+14))
 }
 const [nx,ny,nz]=hi.sub(lo).divideScalar(step).ceil().toArray()
 const row=nx*ny,field=new Float32Array(row*nz).fill(1000)
 const strides=[1,nx,row]
 for(const [a,b,k] of links){
  const start=new V(...a).sub(lo),end=new V(...b).sub(lo)
  const [ax,ay,az]=start.toArray(),[dx,dy,dz]=end.clone().sub(start).toArray()
  const len=dx*dx+dy*dy+dz*dz,border=Math.max(a[3],b[3])+k+step
  const [x0,y0,z0]=start.clone().min(end).addScalar(-border).divideScalar(step).floor().max(new V()).toArray()
  const [x1,y1,z1]=start.clone().max(end).addScalar(border).divideScalar(step).ceil().min(new V(nx-1,ny-1,nz-1)).toArray()
  for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const i=z*row+y*nx+x,X=x*step-ax,Y=y*step-ay,Z=z*step-az
   const t=Math.max(0,Math.min(1,(X*dx+Y*dy+Z*dz)/len))
   const d=Math.sqrt((X-t*dx)**2+(Y-t*dy)**2+(Z-t*dz)**2)-a[3]-t*(b[3]-a[3])
   const blend=Math.max(0,k-Math.abs(field[i]-d))
   field[i]=Math.min(field[i],d)-blend*blend/(4*k)
  }
 }
 const corners=[0,1,nx,nx+1,row,row+1,row+nx,row+nx+1]
 const cells=new Int32Array(field.length).fill(-1),pos=[],indices=[]
 for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){
  const i=z*row+y*nx+x
  let mask=0
  for(let j=0;j<8;j++)if(field[i+corners[j]]<0)mask|=1<<j
  if(!mask||mask===255)continue
  let sx=0,sy=0,sz=0,n=0
  for(let j=0;j<8;j++)for(let k=0;k<3;k++){
   if(j&(1<<k))continue
   const a=i+corners[j],b=a+strides[k]
   if((field[a]<0)===(field[b]<0))continue
   const t=field[a]/(field[a]-field[b])
   sx+=(j&1)+(k===0?t:0);sy+=((j>>1)&1)+(k===1?t:0);sz+=(j>>2)+(k===2?t:0);n++
  }
  const a=cells[i]=pos.length/3
  pos.push(lo.x+step*(x+sx/n),lo.y+step*(y+sy/n),lo.z+step*(z+sz/n))
  for(let k=0;k<3;k++){
   if((field[i]<0)===(field[i+strides[k]]<0))continue
   const u=strides[(k+1)%3],v=strides[(k+2)%3],b=cells[i-u],c=cells[i-u-v],d=cells[i-v]
   if(field[i]<0)indices.push(a,b,c,a,c,d)
   else indices.push(a,d,c,a,c,b)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(indices);g.computeVertexNormals()
 // A sombra de contato nas dobras é calculada apenas na montagem da mão.
 const colors=[],p=new V(),normal=new V()
 for(let i=0;i<pos.length/3;i++){
  p.fromBufferAttribute(g.attributes.position,i).sub(lo)
  normal.fromBufferAttribute(g.attributes.normal,i)
  let occlusion=0
  for(const d of [4,9,16]){
   const X=(p.x+d*normal.x)/step,Y=(p.y+d*normal.y)/step,Z=(p.z+d*normal.z)/step
   const x=Math.floor(X),y=Math.floor(Y),z=Math.floor(Z)
   if(x<0||x>=nx-1||y<0||y>=ny-1||z<0||z>=nz-1)continue
   const j=x+y*nx+z*row,fx=X-x,fy=Y-y,fz=Z-z
   let distance=0
   for(let k=0;k<8;k++)distance+=field[j+corners[k]]*(k&1?fx:1-fx)*(k&2?fy:1-fy)*(k&4?fz:1-fz)
   occlusion+=T.MathUtils.clamp(1-distance/d,0,1)
  }
  const shade=1-.16*occlusion
  colors.push(shade,shade*shade,shade*shade)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 return g
}
