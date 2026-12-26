'use strict'
// Uma volta do céu corresponde a 900 segundos de jogo ativo.
const ciclo=(()=>{
 const duration=900000,initial=7
 const smooth=T.MathUtils.smoothstep,mix=T.MathUtils.lerp
 let elapsed=0,since=null,active=false,shadowAt=-Infinity
 function clock(now){return elapsed+(since===null?0:now-since)}
 function running(value){
  const now=performance.now()
  elapsed=clock(now);active=value
  since=active&&!document.hidden?now:null
 }
 document.addEventListener('visibilitychange',()=>running(active))

 // Texturas periódicas independentes da semente dos objetos da casa.
 let seed=3177
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 const noise=new T.DataTexture(Uint8Array.from({length:256*256},()=>random()*256),256,256,T.RedFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.magFilter=noise.minFilter=T.LinearFilter;noise.needsUpdate=true
 const stars=print(3072,1024,g=>{
  g.fillStyle='#000';g.fillRect(0,0,3072,1024)
  for(let i=0;i<11000;i++){
   const x=random()*3072,y=random()*1024,a=random()**4
   const c=random()<.15?'#ffdeb5':random()<.4?'#abdaff':'#f0f6ff'
   g.globalAlpha=.28+.72*Math.sqrt(a)
   disk(g,x,y,.48+a*1.29,c)
   if(a>.88){
    const glow=g.createRadialGradient(x,y,0,x,y,9)
    glow.addColorStop(0,c+'b0');glow.addColorStop(.32,c+'49');glow.addColorStop(1,c+'00')
    disk(g,x,y,9,glow)
    if(a>.96){g.fillStyle=c+'99';g.fillRect(x-5,y-.5,10,1);g.fillRect(x-.5,y-6,1,12)}
   }
  }
 }).map
 stars.wrapS=stars.wrapT=T.RepeatWrapping
 const u={
  mountains:{value:landscape.map},noiseTex:{value:noise},stars:{value:stars},
  solar:{value:new V()},lunar:{value:new V()},phase:{value:0},
  day:{value:0},golden:{value:0},night:{value:0},dusk:{value:0},lamps,
  drift:{value:0}
 }
 skyWall.material=new T.ShaderMaterial({
  uniforms:u,depthWrite:false,side:T.BackSide,
  vertexShader:`
   varying vec3 ray;
   void main(){
    ray=position;
    gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
   }`,
  fragmentShader:`
   varying vec3 ray;
   uniform sampler2D mountains,stars,noiseTex;
   uniform vec3 solar,lunar;
   uniform float phase,day,golden,night,dusk,drift;
   float n(vec2 p){
    vec2 t=fract(p);
    return texture2D(noiseTex,(floor(p)+t*t*(3.-2.*t)+.5)/256.).r;
   }
   float layers(vec2 p){
    mat2 turn=mat2(1.68,1.2,-1.2,1.68);
    float f=.5*n(p);p=turn*p;
    f+=.255*n(p);p=turn*p;
    f+=.133*n(p);p=turn*p;
    f+=.073*n(p);p=turn*p;
    return f+.039*n(p);
   }
   void main(){
    vec3 d=normalize(ray);
    vec2 q=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)));
    vec2 terrain=texture2D(mountains,vec2(.5+q.x*.245,.474+q.y*.74)).rg;
    float h=max(q.y,0.);
    float ds=distance(d,solar),dm=distance(d,lunar);
    float solarVis=smoothstep(-.085,.055,solar.y);
    float moonVis=smoothstep(-.04,.08,lunar.y)*night;
    // Paleta em espaço de exibição. O resultado volta ao espaço linear para o bloom.
    vec3 low=mix(vec3(1.,.67,.34),vec3(1.,.43,.23),dusk);
    vec3 mid=mix(vec3(.89,.48,.46),vec3(.78,.29,.48),dusk);
    vec3 top=mix(vec3(.16,.37,.59),vec3(.21,.17,.43),dusk);
    vec3 sky=mix(low,mid,smoothstep(.02,.24,h));
    sky=mix(sky,top,smoothstep(.12,.56,h));
    sky=mix(sky,mix(vec3(1.,.917,.794),vec3(.13,.47,.81),1.-exp(-4.5*h)),day);
    vec3 deep=mix(vec3(.24,.31,.51),vec3(.018,.038,.119),1.-exp(-5.9*h));
    sky=mix(sky,deep,night);
    float halo=exp(-ds*3.6);
    sky+=solarVis*halo*mix(vec3(.42,.3,.04),vec3(.55,.49,.26),day);
    sky+=moonVis*vec3(.21,.32,.46)*exp(-dm*6.);
    vec2 p=q*vec2(3.5,9.)+vec2(21.+drift,10.);
    float f=layers(p),cloud=smoothstep(.51,.75,f)*smoothstep(.025,.2,h);
    cloud*=1.-.77*night;
    float veil=terrain.g*.22+smoothstep(.47,.78,layers(p*vec2(.92,2.1)+.75))*.27;
    vec3 cloudTint=mix(vec3(.97,.6,.4),vec3(.98,.978,.94),day);
    cloudTint=mix(cloudTint,vec3(.29,.34,.58),night);
    sky=mix(sky,cloudTint,veil*(1.-night*.83));
    vec3 bank=mix(vec3(.51,.27,.40),vec3(.87,.92,.99),day);
    bank+=mix(vec3(1.,.48,.19),vec3(.16,.11,.08),day)*(.36+halo)*smoothstep(.8,1.,1.5-f);
    sky=mix(sky,mix(bank,vec3(.12,.15,.3),night),cloud*.91);
    if(night>.001){
     vec2 st=vec2(q.x*.46+.5+drift*.018,q.y*1.38+.12);
     vec3 sparkle=texture2D(stars,st).rgb;
     float dust=exp(-8.*abs(q.y-.38-.48*q.x))*(.36+f);
     sky+=night*(1.-cloud)*(.17*vec3(.56,.51,.95)*dust+sparkle*(.8+.19*sin(phase*280.+f*52.)));
    }
    // Discos angulares. O relevo e os mares lunares ficam presos à lua.
    sky+=moonVis*vec3(.37,.46,.55)*exp(-abs(dm-.069)*40.);
    if(dm<.073){
     vec2 m=(q-vec2(atan(lunar.x,-lunar.z),asin(lunar.y)))/.069;
     float rock=layers(m*3.3+18.);
     float sea=smoothstep(.49,.66,rock);
     float rim=smoothstep(.65,1.,dm/.069);
     vec3 moon=vec3(1.04,1.08,1.12)-.16*sea-.145*rock-.12*rim;
     sky=mix(sky,moon,moonVis*(1.-smoothstep(.067,.07,dm)));
    }
    float radius=mix(.049,.031,day);
    sky+=solarVis*(1.-.8*cloud)*(vec3(.74,.54,.22)*exp(-ds*14.)+
      vec3(1.4,1.27,.96)*(1.-smoothstep(radius-.002,radius,ds)));
    float k=terrain.r;
    vec3 ranges=mix(vec3(.84,.52,.46),vec3(.25,.18,.32),k);
    ranges=mix(ranges,mix(vec3(.94,.84,.76),vec3(.35,.52,.66),k),day);
    ranges=mix(ranges,mix(vec3(.17,.21,.39),vec3(.046,.069,.16),k),night);
    ranges+=golden*vec3(.49,.23,.084)*halo*(1.-k*.81);
    sky=mix(sky,ranges,smoothstep(.0,.25,k));
    gl_FragColor=vec4(pow(max(sky,vec3(0.)),vec3(2.2)),1.);
   }`
 })
 // As janelas acendem aos poucos. O sorteio por prédio e por andar é estável.
 for(const wall of facades)wall.onBeforeCompile=shader=>{
  shader.uniforms.lamps=lamps
  shader.vertexShader='varying vec2 address;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   address=modelMatrix[3].xz;
   #ifdef USE_INSTANCING
    address=instanceMatrix[3].xz;
   #endif
   #include <project_vertex>`)
  shader.fragmentShader='varying vec2 address; uniform float lamps;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 uv=vMapUv*vec2(384.,1536.);
   vec2 pane=mod(uv,vec2(62.,64.));
   vec2 id=floor(uv/vec2(62.,64.))+floor(address*8.);
   float r=fract(sin(dot(id,vec2(71.71,23.17)))*5218.);
   float lit=smoothstep(r,r+.11,lamps*.47);
   float shape=step(10.,pane.x)*step(pane.x,56.)*step(15.,pane.y)*step(pane.y,53.);
   shape*=step(1.5,abs(pane.x-33.5))*step(uv.x,370.);
   outgoingLight+=lit*shape*mix(vec3(1.3,.57,.21),vec3(.55,.78,1.),step(.37,r))*(.28+.72*fract(r*27.))*(.35+pane.y*.012);
   #include <opaque_fragment>`)
 }
 // Composição em luz linear. A imagem reduzida preserva o brilho do sol atrás
 // das esquadrias, com duas escalas de difusão e vinheta discreta.
 const type=renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType
 const image=new T.WebGLRenderTarget(1,1,{type,samples:2})
 const blur=()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
 const small=blur(),wide=blur(),temp=blur()
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const sunScreen=new V()
 const uniforms={...u,sunScreen:{value:sunScreen},photo:{value:image.texture},source:{value:null},bloom:{value:wide.texture},stepUV:{value:new T.Vector2()}}
 function pass(body){
  return new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`varying vec2 v;
    uniform sampler2D photo,source,bloom;
    uniform vec2 stepUV;
    uniform vec3 sunScreen;
    uniform float golden,night;
    void main(){${body}}`})
 }
 const extract=pass(`
  vec3 c=vec3(0.);
  for(int x=-1;x<=1;x+=2)for(int y=-1;y<=1;y+=2)
   c+=texture2D(photo,v+vec2(float(x),float(y))*stepUV).rgb*.25;
  gl_FragColor=vec4(min(c,vec3(3.))*smoothstep(.58,1.38,max(c.r,max(c.g,c.b))),1.);`)
 const diffuse=pass(`
  vec3 c=texture2D(source,v).rgb*.2;
  for(int i=1;i<=4;i++){
   vec2 d=stepUV*(float(i)*2.-.5);
   c+=(texture2D(source,v+d).rgb+texture2D(source,v-d).rgb)*(.19-.036*float(i));
  }
  // Halo direcional. A oclusão vem da própria imagem, antes do desfoque.
  if(sunScreen.z>.001){
   vec2 ray=sunScreen.xy-v;
   float glare=0.;
   for(int i=0;i<14;i++){
    float t=float(i)/14.;
    vec3 sampleLight=texture2D(source,v+ray*t*.92).rgb;
    glare+=smoothstep(.62,1.8,sampleLight.g)*(1.-.75*t);
   }
   c+=vec3(1.,.53,.17)*glare*sunScreen.z*.092*exp(-3.7*length(ray));
  }
  gl_FragColor=vec4(c,1.);`)
 const grade=pass(`
  vec3 c=texture2D(photo,v).rgb;
  c+=texture2D(bloom,v).rgb*(.19+.39*golden+.1*night);
  c*=1.-.29*dot(v-.5,v-.5);
  c*=mix(vec3(1.),vec3(1.045,.977,.945),golden);
  c+=vec3(.002,.003,.007)*(.34+night*.56);
  c=min(c,vec3(.74))+.26*(1.-exp(-max(c-.74,vec3(0.))/.26));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 `)
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),grade)
 quad.frustumCulled=false
 function screen(material,target,source,x,y){
  uniforms.source.value=source.texture;uniforms.stepUV.value.set(x/source.width,y/source.height)
  quad.material=material;renderer.setRenderTarget(target);renderer.render(quad,ortho)
 }
 function render(scene=world,exterior=true,visor=cam,limite=Infinity){
  const {width,height}=renderer.domElement
  const escala=Math.min(1,Math.sqrt(limite/(width*height)))
  const w=Math.max(1,Math.round(width*escala)),h=Math.max(1,Math.round(height*escala))
  if(image.width!==w||image.height!==h){
   image.setSize(w,h)
   for(const target of [small,temp,wide])target.setSize(Math.ceil(w/5),Math.ceil(h/5))
  }
  renderer.setRenderTarget(image)
  renderer.render(scene,visor)
  screen(extract,small,image,1.3,1.3)
  sunScreen.copy(u.solar.value).transformDirection(cam.matrixWorldInverse)
  const facing=-sunScreen.z
  if(facing>.01)sunScreen.applyMatrix4(cam.projectionMatrix).multiplyScalar(.5).addScalar(.5)
  const border=Math.max(Math.abs(sunScreen.x-.5),Math.abs(sunScreen.y-.5))
  sunScreen.z=exterior&&facing>.01?Number(exterior)*u.golden.value*(1-smooth(border,.44,.57))*smooth(u.solar.value.y,0,.08):0
  screen(diffuse,temp,small,1,0)
  sunScreen.z=0
  screen(diffuse,wide,temp,0,1)
  screen(grade,null,image,0,0)
 }
 const dir=new V(),dayShaft=new V(.78,.57,.31),moonShaft=new V(.045,.102,.25)
 const warm=new T.Color(),cool=new T.Color(),blueHour=new T.Color()
 function color(dest,morning,evening,noon,midnight){
  dest.setHex(morning).lerp(warm.setHex(evening),u.dusk.value)
   .lerp(cool.setHex(noon),u.day.value).lerp(blueHour.setHex(midnight),u.night.value)
 }
 function update(){
  const ms=clock(performance.now()),h=(initial+24*(ms%duration)/duration)%24
  relogio.display((initial*60+Math.floor(ms*1440/duration))%1440)
  const a=(h-6.2)*pi/12,b=(h-18.4)*pi/12
  const rise=Math.sin(a),gold=1-smooth(Math.abs(rise),.09,.59)
  const daylight=smooth(rise,.055,.64),night=1-smooth(rise,-.39,.055)
  const direct=smooth(rise,-.04,.19),dusk=smooth(-Math.cos(a),-.4,.4)
  u.solar.value.set(-.16-.377*Math.cos(a),.635*rise,-1).normalize()
  u.lunar.value.set(-.18-.36*Math.cos(b),.188*Math.sin(b),-1).normalize()
  u.phase.value=h*pi/12;u.drift.value=$('reduce').checked?0:ms*.000006
  u.day.value=daylight;u.night.value=night;u.golden.value=gold*(1-night);u.dusk.value=dusk
  lamps.value=1-smooth(rise,-.27,.23)
  color(hemisphere.color,0xffdfce,0xffc6bd,0xfffaf1,0x99baff)
  color(hemisphere.groundColor,0xfab78c,0xeb9579,0xffe5d2,0xbd92a0)
  color(fill.color,0xffdaae,0xffad83,0xdaeeff,0xb7cfff)
  color(sun.color,0xffb758,0xff8745,0xffeccb,0xb7d7ff)
  color(world.fog.color,0xf6b18b,0xe88169,0xffe8d2,0x23365f)
  hemisphere.intensity=mix(1.15+.68*daylight,.42,night)
  fill.intensity=mix(.46+.26*daylight,.19,night)
  sun.intensity=direct*(2.16-.29*daylight)+.39*night
  world.fog.density=.008+.0016*gold
  dir.copy(u.lunar.value).lerp(u.solar.value,smooth(rise,-.17,.005))
  windowRay.value.set(dir.x/-dir.z,Math.max(.12,dir.y/-dir.z))
  shaft.value.set(1.10,.52-.26*dusk,.17-.1*dusk).lerp(dayShaft,daylight)
    .multiplyScalar(direct).addScaledVector(moonShaft,night)
  // A posição das sombras é reamostrada a cada fração de segundo.
  if(ms<shadowAt||ms-shadowAt>400){
   shadowAt=ms;sun.position.copy(sun.target.position).addScaledVector(dir,15)
   renderer.shadowMap.needsUpdate=true
  }
  for(const bird of birds)bird.visible=rise>-.02
 }
 return {running,update,render}
})()
