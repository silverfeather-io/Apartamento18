'use strict'
const cidade=(()=>{
 const say=(br,en)=>idioma.lang==='pt-BR'?br:en,plan=plantaV3,free=percurso(plan)
 const transito=transporte(plan,open)
 const reader=criarLeitor(plan,(x,z)=>transito.free(x,z)??free(x,z))
 const sheet=document.getElementById('visit'),card=sheet.firstElementChild
 const state={coffee:'',cup:false,sitting:null}
 let releasing=false,aperture=0,outdoor=false,view=null,dialog='',choices=[],latch=false,trip=null,ready=null
 const floor=plan.shops[0],cx=floor[2],cz=floor[3]
 function load(){
  return ready??=construirCidade(plan).then(v=>view=v).catch(err=>{ready=null;throw err})
 }
 function close(acquire=true){
  dialog='';sheet.hidden=true;card.replaceChildren();choices=[];resetLook();keys.clear()
  if(acquire&&mode==='play'&&!releasing&&!document.pointerLockElement)lock()
 }
 function open(type,title,description,options=[],figure=null){
  dialog=type;choices=options;keys.clear();resetLook();relogio.lower()
  sheet.hidden=false;card.replaceChildren()
  if(document.pointerLockElement){releasing=true;document.exitPointerLock()}
  const add=(tag,s)=>{const el=document.createElement(tag);el.textContent=s;card.append(el);return el}
  add('small',type==='lift'?say('RESIDENCIAL 18   /   CABINE','RESIDENCIAL 18   /   ELEVATOR'):'SANTA AURORA   /   18')
  add('h2',title)
  if(figure)card.append(figure)
  add('p',description)
  options.forEach(([label,fn],i)=>add('button',(i+1)+'   ·   '+label).onclick=fn)
  if(type!=='trip')add('button',say('Voltar','Back')+'   ·   Esc').onclick=()=>close()
 }
 function enter(){
  if(latch||dialog||mode!=='play')return
  latch=true
  const home=say('18º andar  ·  Apartamento','Floor 18  ·  Apartment'),street=say('Térreo  ·  Saída para a rua','Ground  ·  Street exit')
  open('lift',say('Qual andar?','Which floor?'),say('Você está aqui','Current floor')+'  /  '+(outdoor?street:home),
   [[street,()=>travel(true)],[home,()=>travel(false)]])
 }
 function travel(toCity){
  if(toCity===outdoor){close();return}
  const ticket=trip={time:0,toCity,loaded:!toCity}
  open('trip',toCity?say('Descendo…','Going down…'):say('Subindo…','Going up…'),'18   /   '+say('Térreo','Ground'))
  if(toCity)load().then(()=>ticket.loaded=true).catch(e=>{
   console.error(e);if(trip!==ticket)return
   trip=null;close(false)
   if(mode==='play')open('retry',say('Elevador parado','Elevator stopped'),say('O andar não carregou.','The floor could not load.'),[[say('Tentar novamente','Retry'),()=>travel(true)]])
  })
  lock()
 }
 function tick(dt,seconds=dt){
  transito.tick(seconds)
  if(outdoor){
   reader.check()
   if(transito.area!=='rua')return
   const inside=Math.abs(cam.position.x-cx)<2.12&&cam.position.z>cz+4.65&&cam.position.z<cz+9.85
   const goal=inside&&(!trip||cam.position.z<cz+8)?1:0
   aperture=$('reduce').checked?goal:T.MathUtils.clamp(aperture+Math.sign(goal-aperture)*dt*1.16,0,1)
  }
  if(!trip)return
  trip.time+=dt
  if(!trip.loaded||trip.time<($('reduce').checked?.15:1.55))return
  reader.stand()
  outdoor=trip.toCity;trip=null
  if(outdoor)cam.layers.enable(1)
  else cam.layers.disable(1)
  cam.near=outdoor?.13:.025;cam.far=outdoor?620:340;cam.updateProjectionMatrix()
  if(outdoor){cam.position.set(cx,1.61,cz+8.69);yaw=0}
  else{cam.position.set(19.11,1.57,4.6);yaw=pi/2;liftTarget=liftAmount=1}
  aperture=$('reduce').checked?1:0;pitch=-.071;lastRoom='';selected=null;$('hint').textContent='';$('tips').hidden=true
  renderer.shadowMap.needsUpdate=true;close(false);cue('bell')
 }
 function map(){
  open('map',say('Mapa da cidade','City map'),say('A seta indica sua posição.','The arrow marks your position.')+
   '   M1–M3  '+tr('Metrô')+'     /     T1  Torre Aurora     /     18  Residencial     /     1  Café Brisa     /     2  Lavanderia Nuvem     /     3  Ateliê de Linho',
   [],mapaCidade(plan,outdoor?transito.mapa():{x:cx,z:cz+7},outdoor?yaw:0))
 }
 function message(s){noteHUD(s,4);close()}
 const washRay=new T.Raycaster()
 washRay.far=2.45
 function washTarget(){
  const shop=view.shopWash,{x,z}=cam.position
  if(z<shop.bin.position.z-3.05||z>shop.bin.position.z||Math.abs(x-shop.bin.position.x)>5.6)return null
  cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld()
  washRay.setFromCamera({x:0,y:0},cam)
  const [hit]=washRay.intersectObjects([shop.bin,...shop.stations.map(s=>s.machine)],true)
  if(!hit)return null
  let obj=hit.object
  while(obj&&obj!==shop.bin&&!obj.pick)obj=obj.parent
  return obj===shop.bin||obj?.pick===basket?shop.bin:obj?.pick
 }
 function act(){
  const {x,z}=cam.position
  if(!outdoor)return x>18.41&&liftAmount>.95?[say('Escolher andar','Choose floor'),()=>{latch=false;enter()}]:null
  const acao=transito.action(x,z)
  if(acao||transito.area!=='rua'||transito.tower.altura>0)return acao
  if(state.sitting)return [say('Beber e levantar','Sip and stand'),()=>{
   const s=state.sitting;cam.position.copy(s.pos);yaw=s.yaw;pitch=s.pitch;state.sitting=null
   state.coffee='';state.cup=false;message(say('Uma pausa bem-vinda.','A welcome break.'))
  }]
  if(z>cz+5.53&&z<cz+9.62&&Math.abs(x-cx)<1.61)return [say('Escolher andar','Choose floor'),()=>{
   cam.position.set(cx,1.61,cz+8.69);yaw=0;pitch=-.07;latch=false;enter()
  }]
  const shop=plan.shops.find(([,,a,b,w])=>Math.abs(a-x)<w/2-.19&&z>b&&z<b+7.51)
  if(!shop)return reader.action(x,z)
  const [n,name,a,b]=shop,u=x-a,v=z-b
  if(n===134){
   if(state.cup){
    if(Math.abs(u)>2.48&&v<5.22)return [say('Sentar à mesa','Take a seat'),()=>{
     messageUntil=0;state.sitting={pos:cam.position.clone(),yaw,pitch};const s=Math.sign(u)
     state.sitting.x=a+s*4.217;state.sitting.z=b+(v<3.08?1.97:4.17)
     cam.position.set(a+s*3.58,1.24,state.sitting.z);yaw=-s*pi/2;pitch=-.37;keys.clear();relogio.lower()
    }]
   }else if(v>3.13&&Math.abs(u)<3.86){
    if(state.coffee)return [say('Retirar','Pick up')+' · '+state.coffee,()=>{state.cup=true;message(say('Escolha uma mesa.','Find a table.'))}]
    return [say('Escolher bebida','Choose a drink'),()=>open('coffee',name,say('O que vai tomar?','What would you like?'),
     ['Espresso',say('Café com leite','Café au lait'),say('Chá de limão','Lemon tea')].map(s=>[s,()=>{state.coffee=s;message(say('Retire no balcão.','Pick up at the counter.'))}]))]
   }
  }
  if(n===135){
   const g=washTarget()
   if(g)return [view.shopWash.hint(g),()=>view.shopWash.use(g)]
  }
  if(n===136&&Math.abs(u)>1.15){
   const i=T.MathUtils.clamp(Math.round((Math.abs(u)-2.837)/.779),0,3)
   const pick=u>0?i:3-i
   const piece=[say('Linho mel','Honey linen'),say('Linho jade','Jade linen'),say('Linho coral','Coral linen'),say('Linho areia','Sand linen')][pick]
   return [say('Examinar','Inspect')+' · '+piece,()=>open('linen',piece,say('Corte solto, gola aberta e botões de latão.','Relaxed fit, open collar and brass buttons.'),[
    [say('Prévia','Preview'),()=>{
     const swatch=view.preview(pick)
     open('preview',piece,name,[],swatch)
    }]])]
  }
  return null
 }
 function key(e){
  if(mode!=='play')return false
  if(outdoor&&reader.key(e))return true
  if(outdoor&&e.code==='KeyW'&&transito.levantar())return true
  if(outdoor&&focusTask==='wash')return activityKey(e)
  if(dialog){
   if(e.repeat||trip)return true
   if(e.code==='Escape'||(dialog==='map'&&e.code==='KeyM'))close()
   else if(/^Digit[123]$/.test(e.code))choices[+e.code.slice(-1)-1]?.[1]()
   return true
  }
  if(!seated&&!focusTask&&e.code==='KeyM'){if(!e.repeat)map();return true}
  if(state.sitting&&['KeyT','KeyW','KeyE'].includes(e.code)){if(!e.repeat&&e.code!=='KeyT')act()[1]();return true}
  if(outdoor&&transito.area!=='rua'&&e.code==='KeyI')return true
  if(outdoor&&e.code==='KeyI'&&!relogio.raised&&!state.sitting){
   if(!e.repeat&&washTarget()===view.shopWash.bin)inspect(view.shopWash.bin)
   return true
  }
  if(e.code==='KeyE'&&!relogio.raised&&(outdoor||cam.position.x>18.41)){
   if(!e.repeat)act()?.[1]()
   return true
  }
  if(outdoor&&relogio.raised&&['KeyE','KeyI'].includes(e.code)){if(!e.repeat)relogio.toggle();return true}
  return outdoor&&e.code!=='KeyT'&&!['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','Escape'].includes(e.code)
 }
 function room(){
  const {x,z}=cam.position
  const local=transito.room();if(local)return local
  for(const [,name,a,b,w]of plan.shops)if(Math.abs(a-x)<w/2&&z>b&&z<b+10)return name
  if(x>359.9&&x<679.8&&z>10&&z<216.6)return plan.city.parque.nome
  for(const [code,name]of plan.city.pracas){
   const [i,j]=code.split(','),dx=x-plan.city.quadras.origens_x[i],dz=z-plan.city.quadras.origens_z[j]
   if(dx>=0&&dx<=93.3&&dz>=0&&dz<=93.3)return name
  }
  return plan.city.vias.find(({retangulo_xz_m:[a,b,w,d]})=>x>a&&x<a+w&&z>b&&z<b+d)?.nome||
    (x<350?'Mirante':x<695?'Santa Aurora':'Vila das Acácias')
 }
 function frame(dt,now){
  if(mode==='play'&&!dialog&&!focusTask&&!reader.active){
   if(!state.sitting){updateLook(dt);move(dt)}
   const {x,z}=cam.position
   if(z<cz+7.25)latch=false
   if(transito.area==='rua'&&z>cz+8.15&&z<cz+9.62&&Math.abs(x-cx)<.65)enter()
   const title=room()
   if(lastRoom!==title){
    lastRoom=title;$('room').textContent=title;$('room').style.opacity=1;clearTimeout(timer)
    timer=setTimeout(()=>$('room').style.opacity=0,2600)
   }
   const action=act(),washing=title==='Lavanderia Nuvem'
   if(washing&&roomTime>=messageUntil)$('guide').textContent=magazine.hint(view.shopWash.status()||'')
   $('dot').style.outline=action?'2px solid #ffce73':'none'
   $('hint').style.top=state.sitting||washing?'72%':'55%'
   $('hint').textContent=action?(washing?magazine.hint(action[0]):magazine.hint('E')+'  ·  '+action[0]):''
   const guide=[magazine.hint('M')+'  ·  '+say('Mapa','Map')]
   const info=transito.guia();if(info)guide.push(info)
   if(state.coffee&&transito.area==='rua')guide.push(state.coffee+' · '+(state.cup?say('Mesa','Table'):say('Balcão','Counter')))
   if(washing&&!action&&!view.shopWash.status())guide.push(tr('Pegue roupas no cesto central'))
   $('activity').textContent=guide.join('     /     ')
  }
  cam.rotation.set(pitch,yaw,0,'YXZ')
  if(!transito.draw())view.draw(now,state,aperture)
  if(mode==='play'&&!dialog&&!focusTask)relogio.draw(dt,now)
 }
 function pauseVisit(){
  if(!trip)close(false)
  else sheet.hidden=true
 }
 function finish(){
  reader.stand();trip=null;close(false);ending=true;setMode('end');$('ending').hidden=false
  if(document.pointerLockElement)document.exitPointerLock()
  if(gain)gain.gain.setTargetAtTime(0,audio.currentTime,.4)
 }
 document.getElementById('finish').onclick=finish
 return {frame,enter,key,transito,
  mouseReleased(){
   // A notificação de saída pode chegar depois da escolha pelo teclado.
   const expected=releasing;releasing=false
   if(expected&&!dialog&&mode==='play')lock()
   return expected
  },
  free(x,z){
   const limite=transito.free(x,z);if(limite!==undefined)return limite
   return free(x,z)&&!(aperture<.92&&Math.abs(x-cx)<1&&Math.abs(z-cz-7.61)<.23)
  },tick,pauseVisit,translate(){lastRoom='';reader.draw()},reader,resume(){if(trip)sheet.hidden=false},
  cabin(inside){if(!inside)latch=false;else enter()},
  get shopWash(){return view?.shopWash},get active(){return outdoor},get modal(){return !!dialog}}
})()
