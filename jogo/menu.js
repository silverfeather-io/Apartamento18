'use strict'
const magazine=(()=>{
 const scenes=[...$('scenes').children],names=['Sala','Cozinha','Quarto','Escritório']
 const defaults={KeyW:'Avançar',KeyS:'Recuar',KeyA:'Esquerda',KeyD:'Direita',ShiftLeft:'Correr',KeyE:'Interagir',KeyI:'Examinar',KeyF:'TV',KeyR:'Reiniciar jogo',Space:'Soltar peça'}
 const codes=Object.keys(defaults),storage='ap18-preferencias'
 let prefs={},waiting='',index=0,timer,paused=false,ready=false
 try{const parsed=JSON.parse(localStorage.getItem(storage));if(parsed&&typeof parsed==='object')prefs=parsed}catch{}
 const valid=k=>/^(Key[A-Z]|Digit[0-9]|Space|ShiftLeft|ShiftRight|Arrow(Up|Left|Down|Right))$/.test(k)
 const reset=()=>Object.fromEntries(codes.map(c=>[c,c]))
 let mapping=prefs.keys
 if(!mapping||!codes.every(c=>valid(mapping[c]))||new Set(codes.map(c=>mapping[c])).size!==codes.length)mapping=reset()
 function save(){
  prefs.keys=mapping
  try{localStorage.setItem(storage,JSON.stringify(prefs))}catch{}
 }
 function label(k){return ({Space:'Espaço',ShiftLeft:'Shift',ShiftRight:'Shift dir.',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→'})[k]||k.replace(/^(Key|Digit)/,'')}
 function logical(k){
  if(k==='ShiftRight'&&mapping.ShiftLeft==='ShiftLeft'&&!Object.values(mapping).includes(k))return 'ShiftLeft'
  return codes.find(c=>mapping[c]===k)||(codes.includes(k)||k==='ShiftRight'?'':k)
 }
 function hint(text){
  return text.replace(/\b(WASD|Shift|Espaço|[WASDEIFR])\b/g,m=>m==='WASD'?['KeyW','KeyA','KeyS','KeyD'].map(c=>label(mapping[c])).join(''):label(mapping[m==='Espaço'?'Space':m==='Shift'?'ShiftLeft':'Key'+m]))
 }
 for(const id of ['volume','music','effects','sense']){
  const input=$(id)
  if(Number.isFinite(prefs[id]))input.value=prefs[id]
  const show=()=>input.nextElementSibling.textContent=input.value+'%'
  input.oninput=()=>{show();prefs[id]=+input.value;save();volumeChange()}
  show()
 }
 const reduce=$('reduce')
 reduce.checked=typeof prefs.reduce==='boolean'?prefs.reduce:calmMotion.matches
 function motion(){document.body.classList.toggle('reduced',reduce.checked)}
 reduce.onchange=()=>{prefs.reduce=reduce.checked;motion();save()}
 motion()
 function drawKeys(){
  for(const c of codes){
   const b=$(c)
   b.textContent=defaults[c]
   const key=document.createElement('strong');key.textContent=waiting===c?'…':label(mapping[c]);b.append(key)
  }
 }
 for(const c of codes){
  const b=document.createElement('button');b.id=c;$('keylist').append(b)
  b.onclick=()=>{waiting=c;drawKeys();$('conflict').textContent='Pressione uma tecla ou Esc para cancelar.'}
 }
 function cancel(){document.querySelector('#detail small').textContent=hint('Arraste para girar　 /　 Roda para ampliar　 /　 E para voltar');waiting='';$('conflict').textContent='';drawKeys()}
 $('resetKeys').onclick=()=>{mapping=reset();cancel();save()}
 cancel()
 function schedule(){
  clearTimeout(timer)
  if(ready&&!paused&&mode==='menu'&&$('settings').hidden&&!document.hidden)timer=setTimeout(()=>show(index+1),7000)
 }
 function show(n){
  const step=n<index?-1:1
  index=(n+4)%4
  for(let i=0;i<4&&scenes[index].hidden;i++)index=(index+step+4)%4
  scenes.forEach((img,i)=>{
   img.classList.toggle('active',i===index)
   $('dots').children[i].setAttribute('aria-current',String(i===index))
  })
  $('caption').textContent=names[index]+' · 0'+(index+1)+' / 04'
  schedule()
 }
 names.forEach((name,i)=>{
  const b=document.createElement('button');b.setAttribute('aria-label',name);b.onclick=()=>show(i);$('dots').append(b)
 })
 $('prev').onclick=()=>show(index-1);$('next').onclick=()=>show(index+1)
 $('stop').onclick=()=>{paused=!paused;$('stop').textContent=paused?'Retomar':'Pausar';schedule()}
 document.addEventListener('visibilitychange',schedule)
 const tabs=[...$('sections').children]
 function page(tab){
  cancel()
  for(const b of tabs){$(b.dataset.page).hidden=b!==tab;b.setAttribute('aria-pressed',String(b===tab))}
 }
 tabs.forEach(b=>b.onclick=()=>page(b))
 function options(open){
  $('settings').hidden=!open;$('cover').hidden=open;$('brand').hidden=open
  page(tabs[0]);schedule()
  if(open)tabs[0].focus();else $('options').focus()
 }
 $('options').onclick=()=>options(true);$('back').onclick=()=>options(false)
 function key(e){
  if(!ready||e.altKey||e.metaKey||e.ctrlKey)return
  if(waiting){
   e.preventDefault?.()
   if(e.code==='Escape'){cancel();return}
   if(!valid(e.code)){$('conflict').textContent='Use uma letra, número, seta, Shift ou espaço.';return}
   const clash=codes.find(c=>mapping[c]===e.code&&c!==waiting)
   if(clash){$('conflict').textContent='Tecla já usada em '+defaults[clash]+'. Escolha outra.';return}
   mapping[waiting]=e.code;save();cancel();return
  }
  if(!$('settings').hidden){if(e.code==='Escape')options(false);return}
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault?.();show(index+(e.code==='ArrowLeft'?-1:1))}
 }
 show(0)
 const intro=$('intro'),logo=intro.querySelector('img')
 scenes.forEach((img,i)=>{
  const skip=()=>{img.hidden=true;$('dots').children[i].hidden=true;if(index===i)show(i+1)}
  img.onerror=skip
  if(img.complete&&!img.naturalWidth)skip()
 })
 async function begin(){
  await Promise.race([Promise.allSettled([logo.decode(),scenes[0].decode()]),new Promise(resolve=>setTimeout(resolve,1200))])
  intro.querySelector('span').hidden=true
  if(!logo.naturalWidth){logo.hidden=true;intro.querySelector('span').hidden=false;intro.querySelector('span').textContent='Silver Feather Studios'}
  intro.classList.add('ready')
  setTimeout(()=>{
   intro.style.opacity='0'
   setTimeout(()=>{
    intro.hidden=true;ready=true;$('menu').inert=false;schedule()
   },reduce.checked?0:460)
  },reduce.checked?2500:2100)
 }
 begin()
 return {key,logical,hint,schedule,get ready(){return ready},get index(){return index}}
})()
