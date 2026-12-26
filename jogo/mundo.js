'use strict'
const T=THREE,V=T.Vector3,pi=Math.PI,world=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.025,340),renderer=new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.autoUpdate=false
renderer.shadowMap.needsUpdate=true
world.background=new T.Color(0xbadaeb)
world.fog=new T.FogExp2(0xf6e2c9,.008)
let seed=18
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const oak=0xd4a272,wal=0x965739,iv=0xfff1d8,sage=0x72978a,dark=0x253438,red=0xd76745,gold=0xeab052,blue=0x457482,metal=0x879b9c,white=0xfffafa
const shapes={},mats=new Map(),items=[],blocks=[],city=new T.Group()
world.add(city)
let parent=world,casts=false
function group(x,y,z,angle,draw){
 let p=parent,g=new T.Group();p.add(g);parent=g;g.position.set(x,y,z);g.rotation.y=angle;draw();parent=p;return g
}
function item(name,text,x,y,z,draw,a=0){
 const g=group(x,y,z,a,draw);g.name=name;g.userData.text=text;g.traverse(o=>{if(o.isMesh)o.pick=g});items.push(g);return g
}
function mesh(geo,c,x,y,z,w=1,h=1,d=1){
 if(!mats.has(c))mats.set(c,c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:c===metal?.28:.81,metalness:c===metal?.4:0}))
 let m=new T.Mesh(geo,mats.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);m.castShadow=casts;m.receiveShadow=parent!==city;return m
}
function b(x,y,z,w,h,d,c,r=0){
 const key=r?[w,h,d,r].join():'cube'
 if(!shapes[key]){
 let g=new T.BoxGeometry(1,1,1,r?6:1,r?6:1,r?6:1)
 if(r){
 r=Math.min(r,w*.49,h*.49,d*.49)
 let p=g.attributes.position,n=g.attributes.normal,half=new V(w,h,d).multiplyScalar(.5).addScalar(-r)
 for(let i=0;i<p.count;i++){
 let v=new V().fromBufferAttribute(p,i),q=v.clone().multiply(new V(w,h,d))
 for(let k of ['x','y','z'])if(Math.abs(v[k])<.49)q[k]=Math.sign(v[k])*half[k]*Math.min(1,Math.abs(v[k])*3)
 let center=q.clone().clamp(half.clone().negate(),half),normal=q.sub(center).normalize()
 center.addScaledVector(normal,r);p.setXYZ(i,...center);n.setXYZ(i,...normal)
 }
 }
 shapes[key]=g
 }
 return r?mesh(shapes[key],c,x,y,z):mesh(shapes[key],c,x,y,z,w,h,d)
}
function ball(x,y,z,w,h,d,c){return mesh(shapes.ball??=new T.SphereGeometry(.5,20,14),c,x,y,z,w,h,d)}
function cy(x,y,z,r,h,c,f=1){return mesh(shapes['c'+f]??=new T.CylinderGeometry(1,f,1,32),c,x,y,z,r,h,r)}
function ring(x,y,z,r,t,c){return mesh(shapes['r'+t/r]??=new T.TorusGeometry(1,t/r,10,40),c,x,y,z,r,r,r)}
function rod(a,e,r,c){let v=new V(...a),u=new V(...e),m=v.clone().lerp(u,.5),s=cy(...m,r,v.distanceTo(u),c);s.quaternion.setFromUnitVectors(new V(0,1,0),u.sub(v).normalize());return s}
function block(x,z,w,d){blocks.push([x-w/2,x+w/2,z-d/2,z+d/2])}
function print(w,h,draw){
 let cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'))
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map})
}
function panel(x,y,z,w,h,c){return mesh(shapes.panel??=new T.PlaneGeometry(),c,x,y,z,w,h,1)}
const sun=new T.DirectionalLight(0xffeccb,1.87)
sun.position.set(1,8,-8);sun.target.position.set(6,0,5);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.1,far:33})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.009;sun.shadow.bias=-.00015
const hemisphere=new T.HemisphereLight(0xfffaf1,0xffe5d2,1.83)
world.add(sun,sun.target,hemisphere)
const fill=new T.DirectionalLight(0xdaeeff,.72);fill.position.set(5,3,6);world.add(fill)
const wood=print(1536,1152,g=>{
 for(let j=0;j<48;j++)for(let i=-1;i<8;i++){
 let x=192*i+j%3*64,y=j*24
 g.fillStyle='hsl(31,48%,'+(66+rand()*11)+'%)';g.fillRect(x,y,192,24)
 g.fillStyle='#69381644';g.fillRect(x,y,192,1);g.fillRect(x,y,1,24)
 for(let k=0;k<50;k++){g.fillStyle=rand()<.5?'#ffe8be37':'#783d2112';g.fillRect(x+rand()*144,y+rand()*24,rand()*48,.8)}
 }
})
panel(6,0,4.5,12,9,wood).rotation.x=-pi/2
b(6,2.85,4.5,12,.1,9,iv)
function tile(x,z,w,d){
 const mat=print(512,512,g=>{g.fillStyle='#fff1db';g.fillRect(0,0,512,512);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#adc4b9':'#c6d7cc';g.fillRect(i*64,j*64,62,62)}})
 panel(x,.004,z,w,d,mat).rotation.x=-pi/2
}
tile(9,2,6,4);tile(10.5,7.1,3,3.8)
function wall(x,z,w,d,c=0xf1e6cf){
 block(x,z,w,d);b(x,1.4,z,w,2.8,d,c);b(x,.06,z,w+.03,.12,d+.03,iv)
}
wall(0,4.5,.12,9);wall(12,2.025,.12,4.05);wall(12,7.075,.12,3.85);b(12,2.48,4.6,.12,.64,1.1,iv);wall(6,9,12,.12,0x537e71)
function divide(start,end,axis,gaps,vertical=false){
 let at=start
 // A verga de alvenaria termina onde a madeira começa. Os montantes
 // encostam por baixo da travessa, sem dividir a face visível com ela.
 function segment(l,r,y,h,c,espessura=.12){
  const mid=(l+r)/2,len=r-l
  const args=vertical?[axis,mid,espessura,len]:[mid,axis,len,espessura]
  if(!h)wall(...args);else b(args[0],y,args[1],args[2],h,args[3],c)
 }
 for(let m of gaps){
 segment(at,m-.65)
 segment(m-.65,m+.65,2.56,.48,iv)
 segment(m-.695,m+.695,2.2875,.065,oak,.155)
 for(let s of [-.65,.65])segment(m+s-.0435,m+s+.0435,1.1275,2.255,oak,.155)
 at=m+.65
 }
 segment(at,end)
}
divide(0,12,4,[3.7,7.45,10.7]);divide(0,12,5.2,[2.3,6.1,10.4])
divide(0,4,6,[2.95],true);divide(0,4,9.5,[2.95],true)
for(let x of [4.5,9])wall(x,7.1,.12,3.8)
for(let [x,w] of [[3,4.8],[7.75,2.6],[10.75,1.7]]){
 let side=x===3?6:x===7.75?3.5:2.5,low=x===3?.38:1.18
 for(let s of [-1,1])wall(x+s*(side+w)/4,0,(side-w)/2,.12)
 block(x,0,w,.12);b(x,low/2,0,w,low,.12,iv);b(x,2.68,0,w,.24,.12,iv)
 b(x,low,.045,w+.08,.07,.3,oak)
 for(let i=0;i<=3;i++)b(x-w/2+i*w/3,(2.56+low)/2,0,.047,2.56-low,.095,dark)
 for(let y of [low+.06,2.53])b(x,y,0,w,.05,.09,dark)
}
casts=true
for(let s of [-1,1])for(let i=0;i<11;i++)cy(3+s*(2.08+i*.052),1.4,.18+Math.sin(i*2)*.04,.057,2.68,i%2?0xe9cfad:iv,1.22)
rod([.1,2.73,.2],[5.9,2.73,.2],.024,wal)
casts=false;parent=city
b(0,-56,-70,340,.2,180,0x899f94)
parent=world;casts=true
