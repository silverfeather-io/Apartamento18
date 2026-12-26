'use strict'
// Cena separada. O apartamento mantém a câmera, o relógio e o pós-processamento originais.
async function construirCidade(plan){
 const luzSubsolo=new T.HemisphereLight(0xffefde,0xe5ccb3,1.45)
 const focoSubsolo=new T.DirectionalLight(0xffebca,1.35)
 focoSubsolo.position.set(3,8,5).normalize()
 const scene=new T.Scene(),sky=skyWall.clone(),ambient=new T.HemisphereLight(),key=new T.DirectionalLight()
 // No apartamento só há vista para norte. Na rua o ruído precisa fechar nos 360°.
 sky.material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:skyWall.material.vertexShader,uniforms:skyWall.material.uniforms,
  fragmentShader:skyWall.material.fragmentShader
   .replace('vec2 p=q*vec2(3.5,9.)','vec2 p=d.xz*8./(max(d.y,0.)+.48)')
   .replace('.5+q.x*.245','.5+sin(q.x)*.48')
   .replace('gl_FragColor=vec4(pow(max(sky',`
    if(d.y<-.002){
     vec2 pos=cameraPosition.xz+d.xz*(cameraPosition.y+1.)/-d.y;
     vec2 edge=max(abs(pos-vec2(519.85,233.6))-vec2(519.85,233.6),0.);
     float r=length(edge);
     float patchwork=layers(pos*.009),trees=layers(pos*.21);
     float bankDist=r-34.-89.*patchwork-10.*trees;
     float ripple=n(pos*vec2(.16,.64)+drift);
     vec3 bay=mix(vec3(.23,.54,.61),vec3(.61,.73,.73),ripple*.45+patchwork*.25);
     bay+=vec3(1.,.54,.12)*pow(max(0.,dot(normalize(d.xz),solar.xz)),32.)*golden*(.17+ripple*ripple);
     vec3 woods=mix(vec3(.126,.29,.25),vec3(.57,.67,.31),trees*.6+patchwork*.45);
     woods=mix(woods,vec3(.82,.76,.5),smoothstep(-8.,0.,bankDist));
     vec3 land=mix(woods,bay,smoothstep(0.,5.,bankDist));
     land*=mix(vec3(.95,.87,.8),vec3(1.),day);
     land=mix(land,land*vec3(.14,.21,.36),night);
     sky=mix(sky,land,smoothstep(.036,.31,-d.y));
    }
    gl_FragColor=vec4(pow(max(sky`)
   .replace('q.x*.46+.5','q.x/3.14159265+.5')})
 scene.add(sky,ambient,key,key.target)
 scene.fog=new T.FogExp2(0xffe6bf,.0058)
 key.castShadow=true
 Object.assign(key.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:240})
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.00028;key.shadow.normalBias=.034
 // A torre ocupa a camada 1. Na rua uma única câmera vê as duas camadas.
 // No alto, dois intervalos de profundidade compartilham o mesmo alvo MSAA.
 const fundo=new T.PerspectiveCamera(),frente=new T.PerspectiveCamera()
 const panorama=new T.ArrayCamera([fundo,frente])
 // Em telas de alta densidade o custo do HDR e do MSAA pode dominar a
 // geometria. Só diminuir o alvo interno se a subida ficar abaixo de 54 FPS.
 // Segurar a escolha até o térreo evita alternância de nitidez e realocações.
 let quadro=0,tempoVista=0,amostras=0,limite=Infinity
 function limitePanorama(now,alto){
  const dt=now-quadro
  quadro=now
  if(!alto||dt<=0||dt>100){
   amostras=tempoVista=0
   if(!alto)limite=Infinity
  }else if(limite===Infinity){
   tempoVista+=dt
   if(++amostras===36){
    if(tempoVista>36000/54)limite=3000000
    tempoVista=amostras=0
   }
  }
  return limite
 }
 function visor(){
  if(cam.position.y<=17)return cam
  cam.updateMatrixWorld()
  panorama.copy(cam,false)
  fundo.copy(cam,false);fundo.layers.set(0)
  // Distância conservadora até a cidade, mesmo olhando de lado na cabine.
  fundo.near=Math.min(12,(cam.position.y-10)*.12)
  fundo.updateProjectionMatrix()
  frente.copy(cam,false);frente.layers.set(1)
  // Mapeia o Z da torre de [-w,w] para [-w,0]. Cabine e mirante à frente
  // do panorama sem apagar os detalhes junto ao vidro nem resolver o MSAA duas vezes.
  const m=frente.projectionMatrix.elements
  m[10]=(m[10]+1)*.5;m[14]*=.5
  frente.projectionMatrixInverse.copy(frente.projectionMatrix).invert()
  return panorama
 }
 const t={value:0},ao=print(4096,2048,g=>{
  g.fillStyle='white';g.fillRect(0,0,4096,2048);g.scale(4096/1040,2048/468)
  for(const [x,z,w,d,k] of plan.blocks){
   g.save();g.translate(x,z);g.scale(w/2+.8,d/2+.8)
   const f=g.createRadialGradient(0,0,0,0,0,1.5)
   f.addColorStop(0,'#0009');f.addColorStop(.7,'#0004');f.addColorStop(1,'#0000')
   g.fillStyle=f;g.fillRect(-1.5,-1.5,3,3);g.restore()
  }
 }).map
 ao.colorSpace=T.NoColorSpace
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uTime:t,nightLights:lamps,contactMap:{value:ao}})
  const decl='varying vec3 cityP; varying float surface; uniform float uTime;'
  s.vertexShader=decl+'attribute float layer;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec4 urbanPos=vec4(position,1.);
   #ifdef USE_INSTANCING
    urbanPos=instanceMatrix*urbanPos;
   #endif
   cityP=(modelMatrix*urbanPos).xyz;
   surface=layer;
   if(layer==6.) transformed.x+=.045*sin(1.6*uTime+cityP.y*1.1+cityP.x*.3);
  `)
  s.fragmentShader=decl+`
   uniform float nightLights;
   uniform sampler2D contactMap;
   float hash21(vec2 v){return fract(sin(dot(mod(v,1000.),vec2(41.18,17.32)))*1283.325);}
   float seam(vec2 p){
    vec2 a=abs(fract(p+.5)-.5)/max(fwidth(p),vec2(.001));
    return 1.-smoothstep(.15,1.,min(a.x,a.y));
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=cityP;
   vec2 q=p.xz;
   vec2 uv=vec2(p.x+p.z,p.y);
   float k=floor(surface+.5);
   vec2 grainUV=q*57.+p.y*63.;
   float grain=mix(hash21(floor(grainUV)),.5,smoothstep(.38,1.2,length(fwidth(grainUV))));
   float nearView=1.-smoothstep(12.,55.,length(p-cameraPosition));
   diffuseColor.rgb*=1.+.038*(grain-.5)*nearView;
   if(k==1.){
    vec3 R=normalize(cameraPosition-p);
    diffuseColor.rgb*=.64+.5*R.y+.18*sin(p.y*1.6+R.x*2.);
    float w=hash21(floor(uv/3.));
    totalEmissiveRadiance+=nightLights*step(.59,w)*vec3(.96,.48,.16)*w+vec3(.045,.095,.135)*(.7-R.y)*(1.-nightLights);
   }else if(k==2.)totalEmissiveRadiance+=vec3(1.3,.74,.29)*(.53+nightLights*1.6);
   else if(k==3.){
    float wave=sin(q.y*6.+1.77*uTime+sin(q.x*2.-uTime))*.48+sin(q.y*15.-2.*uTime+sin(q.x*4.))*.25;
    float reflection=pow(1.-abs(normalize(cameraPosition-p).y),4.);
    diffuseColor.rgb*=.9+.32*wave;
    totalEmissiveRadiance+=mix(vec3(.12,.31,.37),vec3(.015,.046,.095),nightLights)*reflection*(.85+wave)
      +vec3(.75,.77,.61)*smoothstep(.61,.73,wave);
   }else if(k==4.){
    diffuseColor.rgb*=.91+.085*sin(p.x*61.+sin(p.z*2.+p.y*5.)*2.)+.03*sin(p.y*36.);
   }else if(k==5.){
    diffuseColor.rgb*=1.-nearView*(.21*seam(q/1.21)+.065*hash21(floor(q/1.21)));
   }else if(k==7.)diffuseColor.rgb*=.92+.069*sin(q.x*.53+sin(q.y*.6))+.12*grain;
   else if(k==8.)diffuseColor.rgb*=.87+.24*grain;
   if(p.y<.58)diffuseColor.rgb*=mix(texture2D(contactMap,vec2(p.x/1040.,1.-p.z/468.)).r,1.,smoothstep(.06,.58,p.y));
   // Luz quente nos térreos e nos pendentes, com queda suave na calçada.
   if(p.y<3.3 && p.z>251. && p.z<270. && p.x>484. && p.x<554.){
    float dx=mod(p.x-483.2,18.)-9.;
    float dz=p.z-(abs(p.x-510.2)<8.?255.6:260.1);
    float pool=smoothstep(-3.,1.,dz)*(1.-smoothstep(6.7,8.,abs(dx)));
    vec2 bulb=vec2(abs(dx)-(abs(dx)<3.2?2.12:4.41),dz-(dz<3.84?2.11:5.555));
    totalEmissiveRadiance+=pool*diffuseColor.rgb*vec3(1.,.73,.45)*(.22+.26*nightLights+1.23/(1.+dot(bulb,bulb)+pow(abs(p.y-2.4),2.)));
   }
  `)
 }
 const doors=[],props={},linen=[]
 const colors=new Map(),parts=[],detail=[],labels=[],instances=[],scratch=new T.Object3D()
 async function unpack(o){
  const bytes=Uint8Array.from(atob(o.geo),c=>c.charCodeAt(0))
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  const b=new DataView(await new Response(stream).arrayBuffer()),width=o.wide?4:2,n=b.byteLength/(4+width*9)
  const positions=new Float32Array(n*9),rgb=new Uint8Array(n*9),layers=new Uint8Array(n*3)
  let p=0
  for(let i=0;i<n;i++){
   const id=b.getUint32(p)>>>8,role=b.getUint8(p+3);p+=4
   if(!colors.has(id))colors.set(id,new T.Color(id).toArray().map(x=>Math.round(x*255)))
   const c=colors.get(id)
   for(let j=0;j<9;j++,p+=width){
    positions[i*9+j]=(width===4?b.getInt32(p,true):b.getInt16(p,true))*o.step
    rgb[i*9+j]=c[j%3]
   }
   layers.fill(role,i*3,i*3+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(positions,3))
  geo.setAttribute('color',new T.BufferAttribute(rgb,3,true))
  geo.setAttribute('layer',new T.BufferAttribute(layers,1))
  geo.computeVertexNormals();geo.computeBoundingSphere()
  return geo
 }
 async function add(name,o){
  const geo=await unpack(o),list=o.instances,batch=list.length>1
  if(name.startsWith('Linho '))linen[Number(name.at(-1))]=geo
  if(name==='Cabine'){
   for(const [x,y,z] of list){
    const m=new T.Mesh(geo,mat);m.name=name;m.position.set(x,y,z);scene.add(m)
    doors.push(m)
   }
   return
  }
  const m=batch?new T.InstancedMesh(geo,mat,list.length):new T.Mesh(geo,mat)
  if(name==='Vidraça'){
   m.material=new T.MeshPhongMaterial({side:T.DoubleSide,color:0x8ba9b4,transparent:true,opacity:.13,depthWrite:false,shininess:77})
  }
  m.name=name;m.castShadow=!['Vidraça','Rede viária','Parque','Faixas'].includes(name);m.receiveShadow=true
  scene.add(m)
  if(batch){
   const matrices=list.map(([x,y,z,a,s])=>{
    scratch.position.set(x,y,z);scratch.rotation.y=a;scratch.scale.setScalar(s);scratch.updateMatrix()
    return scratch.matrix.clone()
   })
   let farMesh
   if(o.distante){
    farMesh=new T.InstancedMesh(await unpack(o.distante),mat,list.length)
    farMesh.name=name+' · panorama'
    farMesh.receiveShadow=true
    farMesh.visible=false
    scene.add(farMesh)
   }
   instances.push({m,farMesh,matrices,list,lod:o.lod})
  }else{
   const [x,y,z,a,s]=list[0];m.position.set(x,y,z);m.rotation.y=a;m.scale.setScalar(s)
   if(name==='Porcelana'){props[name]=m;return}
   parts.push({m,x,z,lod:o.lod,fixed:!name.startsWith('E')&&!o.lod})
  }
 }
 const base=[]
 for(const [name,o] of Object.entries(plan.objects)){
  if(o.lod===2&&name.startsWith('E'))detail.push({name,o,x:o.instances[0][0],z:o.instances[0][2]})
  else base.push([name,o])
 }
 for(let i=0;i<base.length;i+=24)await Promise.all(base.slice(i,i+24).map(([n,o])=>add(n,o)))
 const cache=new Map()
 for(const [text,x,y,z,w,h,a,style] of plan.names){
  const id=style+text
  if(!cache.has(id)){
   const street=style==='street',size=street?512:1024
   const ink=print(size,Math.round(size*h/w),g=>{
    const H=g.canvas.height,S=size
    g.textAlign='center';g.textBaseline='middle'
    if(street){
     g.fillStyle='#11468d';g.fillRect(0,0,S,H)
     g.strokeStyle='#eef8ff';g.lineWidth=4;g.beginPath();g.roundRect(8,8,S-16,H-16,13);g.stroke()
     g.fillStyle='#fff';g.font='bold 36px Arial';g.fillText(text.split(' ')[0].toUpperCase(),S/2,54)
     g.font='bold 64px Arial';g.fillText(text.slice(text.indexOf(' ')+1),S/2,128,S-43)
    }else{
     if(style==='dark'){g.fillStyle='#143d3b';g.fillRect(0,0,S,H)}
     g.fillStyle='#fff3ce';g.font='bold '+H*.72+'px Georgia';nativeFillText.call(g,text,S/2,H*.53,S-36)
    }
   })
   cache.set(id,new T.MeshBasicMaterial({map:ink.map,transparent:!street,polygonOffset:true,polygonOffsetFactor:-1}))
  }
  const m=new T.Mesh(new T.PlaneGeometry(w,h),cache.get(id))
  m.position.set(x,y,z);m.rotation.y=a+(style==='street'?0:pi);scene.add(m);labels.push(m)
 }
 // Jets balistiques, projections fines et gouttelettes au-dessus du bassin.
 const count=1480,arr=new Float32Array(count*3),geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(arr,3))
 const jets=new T.Points(geo,new T.PointsMaterial({color:0xc5ffff,size:.085,opacity:.69,transparent:true,depthWrite:false}))
 jets.frustumCulled=false;jets.position.set(614.9,0,72);scene.add(jets)
 const glow=print(128,128,g=>{
  const f=g.createRadialGradient(64,64,1,64,64,63)
  f.addColorStop(0,'#fffac4');f.addColorStop(.24,'#ffcd7644');f.addColorStop(1,'#ff9b5400')
  g.fillStyle=f;g.fillRect(0,0,128,128)
 }).map
 const {sin,cos}=Math
 const sprites=[],halo=new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,transparent:true,depthWrite:false})
 for(const name of ['Lampião','Luminária'])for(const [x,,z,a]of plan.objects[name].instances){
  const m=new T.Sprite(halo),tall=name==='Luminária'
  m.position.set(x-(tall?1.15*sin(a):0),tall?6.8:3.69,z-(tall?1.15*cos(a):0));m.scale.setScalar(3.7)
  scene.add(m);sprites.push(m)
 }
 let lastX=-1e4,lastZ=-1e4,lastY=0,lastSun=-1,high=false
 function atualizarInstancias(m,n){
  m.count=n;m.visible=n>0
  if(!n)return
  m.instanceMatrix.needsUpdate=true
  // O conjunto ativo muda com o percurso. Uma esfera antiga poderia ocultar
  // árvores de outra quadra quando o jogador sai da torre.
  m.computeBoundingSphere()
 }
 // Vapor sobe em espiral, ancorado na xícara do balcão ou da mesa.
 const steam=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xffeadb,opacity:.085,transparent:true,size:.033,depthWrite:false}))
 const steamPos=new T.BufferAttribute(new Float32Array(90),3)
 steam.geometry.setAttribute('position',steamPos);steam.frustumCulled=false;scene.add(steam)
 function draw(now,state,open){
  doors.forEach((m,i)=>m.position.x=510.2+(i?1:-1)*(.402+open*.815))
  const mug=props.Porcelana,seat=state.sitting
  steam.visible=mug.visible=!!state.coffee&&(!state.cup||!!seat)
  if(seat)mug.position.set(seat.x,.903,seat.z)
  else mug.position.set(491.14,1.18,265.38)
  steam.position.copy(mug.position)
  for(let j=0;j<30;j++){
   const u=(j/30+t.value*.67)%1
   steamPos.setXYZ(j,.021*sin(j+.28*t.value+u*9),.145+u*.22,.014*cos(19*u+j))
  }
  steamPos.needsUpdate=true
  const {x,y,z}=cam.position,aerial=y>9
  devices.visible=shopWash.bin.position.distanceTo(cam.position)<54
  t.value=$('reduce').checked?0:now*.001
  const moved=Math.hypot(x-lastX,z-lastZ)>2||high!==aerial||(aerial&&Math.abs(y-lastY)>3)
  if(moved){
   high=aerial;lastX=x;lastY=y;lastZ=z
   // Descarte com histerese, sem refazer os detalhes a cada passo na borda.
   for(let i=parts.length-1;i>=0;i--){
    const p=parts[i]
    if(!p.lod||Math.hypot(p.x-x,p.z-z)<142)continue
    const descriptor=detail.find(d=>d.name===p.m.name)
    if(!descriptor)continue
    scene.remove(p.m);p.m.geometry.dispose();parts.splice(i,1);descriptor.loaded=false
   }
   for(const p of detail)if(!aerial&&!p.loaded&&Math.hypot(p.x-x,p.z-z)<87){
    p.loaded=true;add(p.name,p.o).catch(e=>{p.loaded=false;console.error(e)})
   }
   for(const {m,farMesh,matrices,list,lod}of instances){
    let j=0,k=0
    for(let i=0;i<list.length;i++){
     const [a,b,c,,s]=list[i],d2=(a-x)**2+(c-z)**2
     if(aerial&&farMesh){
      // Distância ao centro da copa. Cada árvore ou poste só entra num lote.
      if(d2+(b+5*s-y)**2>(105*s)**2)farMesh.setMatrixAt(k++,matrices[i])
      else m.setMatrixAt(j++,matrices[i])
     }else if(d2+(aerial?(b-y)**2:0)<(lod===1?225:72)**2)m.setMatrixAt(j++,matrices[i])
    }
    atualizarInstancias(m,j)
    if(farMesh)atualizarInstancias(farMesh,k)
   }
   for(const m of labels)m.visible=m.position.distanceToSquared(cam.position)<47**2
   for(const m of sprites)m.visible=m.position.distanceToSquared(cam.position)<104**2
  }
  for(const p of parts)p.m.visible=p.fixed||(aerial&&!p.lod)||Math.hypot(x-p.x,z-p.z)<(p.lod?(aerial?0:68):355)
  scene.fog.color.copy(world.fog.color);scene.fog.density=T.MathUtils.lerp(.0059,.00036,T.MathUtils.smoothstep(y,3,62))
  ambient.color.copy(hemisphere.color);ambient.groundColor.copy(hemisphere.groundColor)
  ambient.intensity=hemisphere.intensity*1.45+.27
  key.color.copy(sun.color);key.intensity=sun.intensity*1.24
  // No segundo lance a iluminação converge para a da galeria, antes de ocultar a rua.
  const abrigo=T.MathUtils.smoothstep(-y,.62,4.32)
  if(abrigo){
   ambient.color.lerp(luzSubsolo.color,abrigo)
   ambient.groundColor.lerp(luzSubsolo.groundColor,abrigo)
   ambient.intensity=T.MathUtils.lerp(ambient.intensity,luzSubsolo.intensity,abrigo)
   key.color.lerp(focoSubsolo.color,abrigo)
   key.intensity=T.MathUtils.lerp(key.intensity,focoSubsolo.intensity,abrigo)
   scene.fog.density*=1-abrigo
  }
  if(moved||now-lastSun>400||y<0){
   lastSun=now;key.target.position.set(x,0,z)
   key.position.copy(sun.position).sub(sun.target.position);key.position.y=Math.max(4,key.position.y)
   key.position.normalize().lerp(focoSubsolo.position,abrigo).normalize().multiplyScalar(124).add(key.target.position)
   renderer.shadowMap.needsUpdate=true
  }
  halo.opacity=.84*lamps.value
  jets.visible=jets.position.distanceTo(cam.position)<135
  if(jets.visible){
   for(let j=0;j<count;j++){
    const i=j%16,u=(j*.618+t.value*(i<12?.66:.48))%1,a=i*pi/6+j*.002%0.12,r=i<12?3-2.4*u:.28+1.56*u
    arr[3*j]=cos(a)*r;arr[3*j+2]=sin(a)*r
    arr[3*j+1]=.74+u*(1-u)*(i<12?6.1:13.5)+.13*sin(j*24)+(i<12?0:.72*(1-u))
   }
   geo.attributes.position.needsUpdate=true
  }
  // Materiais domésticos compartilhados não devem receber o recorte solar da sala na rua.
  indoors.value=0
  try{ciclo.render(scene,1-abrigo,visor(),limitePanorama(now,aerial))}finally{indoors.value=1}
 }
 // Prévia usa a própria malha exposta na arara, sem duplicar a geometria.
 const fitting=new T.Scene(),portrait=new T.PerspectiveCamera(38,1,.05,4)
 fitting.background=new T.Color(0xf1ddbe)
 const sunlit=new T.DirectionalLight(0xfff4e3,2.35)
 sunlit.position.set(-1,1,-1)
 fitting.add(sunlit,new T.HemisphereLight(0xfffff9,0xffe6d4,1.44))
 const fabric=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91})
 function preview(index){
  const el=document.createElement('canvas');el.width=el.height=460;el.className='shirt'
  const cloth=new T.Mesh(linen[index],fabric)
  fitting.add(cloth);portrait.position.set(-.38,-.31,-1.51);portrait.lookAt(0,-.36,0)
  const {width:w,height:h}=renderer.domElement,size=Math.min(w,h)
  renderer.setViewport((w-size)/2/renderer.getPixelRatio(),(h-size)/2/renderer.getPixelRatio(),size/renderer.getPixelRatio(),size/renderer.getPixelRatio())
  try{
   renderer.render(fitting,portrait)
   el.getContext('2d').drawImage(renderer.domElement,(w-size)/2,(h-size)/2,size,size,0,0,460,460)
  }finally{
   renderer.setViewport(0,0,innerWidth,innerHeight);fitting.remove(cloth)
  }
  return el
 }
 const devices=new T.Group()
 scene.add(devices)
 const shopWash=laundryRoom(devices,plan.laundry)
 // Contato sobre a bancada e luz dos pendentes nos painéis da fileira.
 const shade=new T.MeshBasicMaterial({map:contact.map,transparent:true,opacity:.78,depthWrite:false})
 const foot=new T.PlaneGeometry(1.43,1.42)
 for(const [x,y,z] of [...plan.laundry.machines,plan.laundry.basket]){
  const m=new T.Mesh(foot,shade);m.rotation.x=-pi/2
  m.position.set(x,y+.002,z);devices.add(m)
 }
 for(const s of [-1,1]){
  const light=new T.PointLight(0xfff2df,3.2,4)
  light.position.copy(shopWash.bin.position).add(new V(s*2.7,2.05,-1.85))
  scene.add(light)
 }
 await cidade.transito.montar(scene,unpack,mat,{luzSubsolo,focoSubsolo})
 return {scene,draw,preview,shopWash}
}
