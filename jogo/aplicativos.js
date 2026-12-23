'use strict'
// Todas as telas compartilham a mesma grade lógica. A única chamada externa é a cotação.
function newQuote(request=url=>fetch(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(7500)}),now=Date.now){
 const q={price:null,when:0,lastTry:-Infinity,busy:false,failed:false,history:[],status:''}
 q.refresh=async function(manual=false){
  const t=now()
  if(q.busy)return
  if(!navigator.onLine){q.failed=true;q.status='Sem conexão';return}
  if(!manual&&!q.failed&&q.price!==null&&t-q.when<60000){q.status='Em cache · até 1 min';return}
  if(t-q.lastTry<15000){q.status='Aguarde '+Math.ceil((15000-t+q.lastTry)/1000)+' s';return}
  q.lastTry=t;q.busy=true;q.status='Consultando…'
  try{
   const response=await request('https://api.coinlore.net/api/ticker/?id=90')
   if(!response.ok)throw Error('HTTP')
   const data=(await response.json())?.[0]
   const value=Number(data?.price_usd)
   if(data?.symbol!=='BTC'||String(data.id)!=='90'||!Number.isFinite(value)||value<=0)throw Error('Resposta inválida')
   q.price=value;q.when=now();q.failed=false;q.status='Conectado'
   q.history.push(value);if(q.history.length>24)q.history.shift()
  }catch{q.failed=true;q.status=navigator.onLine?'Consulta indisponível':'Sem conexão'}
  finally{q.busy=false}
 }
 q.stale=()=>q.price!==null&&(q.failed||!navigator.onLine||now()-q.when>=60000)
 return q
}
function makeCalculator(){
 const state={entry:'0',op:'',base:null,fresh:false,error:false}
 state.push=k=>{
  const a=state
  if(k==='C'||a.error){Object.assign(a,{entry:'0',op:'',base:null,fresh:false,error:false});if(k==='C')return}
  if(k==='⌫'){a.entry=a.fresh?'0':a.entry.slice(0,-1)||'0';a.fresh=false;return}
  if(/^[0-9,]$/.test(k)){
   if(a.fresh){a.entry='0';a.fresh=false}
   if(a.entry.length>=12)return
   if(k===','){if(!a.entry.includes('.'))a.entry+='.'}
   else a.entry=a.entry==='0'?k:a.entry+k
   return
  }
  const n=Number(a.entry)
  if(a.op&&!a.fresh){
   let v=a.op==='+'?a.base+n:a.op==='−'?a.base-n:a.op==='×'?a.base*n:a.base/n
   if(!Number.isFinite(v)){a.entry=n===0?'Divisão por zero':'Fora do limite';a.error=true;return}
   a.entry=String(+v.toPrecision(12))
  }
  a.base=k==='='?null:Number(a.entry);a.op=k==='='?'':k;a.fresh=true
 }
 return state
}
// Conversa local. Cada ramo só oferece respostas para a etapa corrente.
function lilianChat(){
 const branches={
  inicio:[
   ['Estou bem. E você?', 'Também estou bem. Passei pela nossa antiga cafeteria.', 'cafe'],
   ['Hoje foi um dia tranquilo.', 'Que bom. Ainda toma café na varanda de manhã?', 'varanda'],
   ['Prefiro deixar quieto.', 'Tudo bem. Vou respeitar seu espaço. Cuide-se.']
  ],
  cafe:[
   ['Ainda tem a mesa da janela?', 'Tem, sim. Agora tem um pé de manjericão nela.'],
   ['Que bom lembrar de lá.', 'Também sorri quando vi. Que seu dia seja leve.'],
   ['Prefiro parar por aqui.', 'Claro. Fique bem.']
  ],
  varanda:[
   ['Sim, com os passarinhos.', 'Eram os melhores vizinhos. Bom café amanhã!'],
   ['Hoje eu prefiro chá.', 'Então aproveite o chá. Foi bom falar com você.'],
   ['Vou voltar ao meu dia.', 'Tudo bem. Até mais.']
  ]
 }
 let seconds=0,banner=0,stage='',unread=false
 const history=[]
 return {
  history,get unread(){return unread},get banner(){return banner>0},
  get choices(){return branches[stage]||[]},
  tick(dt,reading){
   if(banner>0){banner=Math.max(0,banner-dt);return !banner}
   if(stage)return false
   seconds+=dt
   if(seconds<15)return false
   history.push('Oi. Lembrei de você hoje. Como você está?')
   stage='inicio';unread=!reading;banner=reading?0:6
   return true
  },
  leave(){seconds=0;banner=0},
  read(){unread=false;banner=0},
  reply(choice){
   if(!this.choices.includes(choice))return
   history.push(choice[0],choice[1]);stage=choice[2]||'fim'
  }
 }
}
function phoneApps(){
 const chat=lilianChat()
 const screen=liveTexture(880,1760),g=screen.g
 const ink='#283f35',cream='#fff7e8',clay='#bc5938',pale='#e3e7cf',leaf='#43634d',sand='#f2dec2'
 const likes=new Set(),calc=makeCalculator(),quote=newQuote(),cart=[0,0,0,0]
 const names=['Mural','Calculadora','Bitcoin','Mesa']
 const stories=[['Lia','08:24','Sol na varanda. Café passado.',24],['Bento','08:02','A serra apareceu depois da chuva.',31],['Nina','07:46','Hoje tem feira na praça.',18],['Caio','07:12','Primeira luz na enseada.',42]]
 const dishes=[['Bowl da casa',2800],['Massa fresca',3200],['Salada da horta',1900],['Sopa de abóbora',2200]]
 const money=v=>(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
 let app='',buttons=[],scroll=0,page='lista',last='',dirty=true
 const rect=(x,y,w,h,r,c)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
 function txt(str,x,y,size=25,c=ink,align='left',bold=500,font='Segoe UI',width=400){
  g.fillStyle=c;g.font=bold+' '+size+'px "'+font+'", sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(str,x,y,width)
 }
 const center=(str,x,y,size,c,bold=600,width=390)=>txt(str,x,y,size,c,'center',bold,'Segoe UI',width)
 const circle=(x,y,r,c)=>disk(g,x,y,r,c)
 function hit(id,x,y,w,h,fire){buttons.push({id,x,y,w,h,fire})}
 function button(id,title,x,y,w,h,fire,bg=leaf,fg=cream,size=26){
  rect(x,y,w,h,Math.min(23,h/3),bg);center(title,x+w/2,y+h/2,size,fg,650,w-12);hit(id,x,y,w,h,fire)
 }
 function opening(name){app=name;dirty=true;if(app==='Chat')chat.read();if(name==='Bitcoin')quote.refresh();if(name==='Mesa'&&page==='feito')page='lista'}
 function home(){app='';dirty=true}
 function wave(y,h,c,phase){
  g.beginPath();g.moveTo(0,900)
  for(let x=0;x<=444;x+=4)g.lineTo(x,y+Math.sin(x*.011+phase)*h)
  g.lineTo(444,900);g.fillStyle=c;g.fill()
 }
 function photo(x,y,w,h,i){
  g.save();g.translate(x,y);g.scale(w/400,h/266);g.beginPath();g.roundRect(0,0,400,266,23);g.clip()
  const sky=g.createLinearGradient(0,0,0,255);sky.addColorStop(0,['#779fb4','#91b6bb','#e8b879','#c96b50'][i]);sky.addColorStop(1,'#ffe4aa')
  g.fillStyle=sky;g.fillRect(0,0,400,266)
  circle(300-i*45,66,32,'#ffe9a4')
  for(let j=0;j<3;j++){
   g.beginPath();g.moveTo(0,266)
   for(let k=0;k<=400;k+=2)g.lineTo(k,126+j*36+28*Math.cos(k*.016+i+j*3)+10*Math.sin(k*.039+i))
   g.lineTo(400,266);g.fillStyle=['#819789','#4b786b','#264f4b'][j];g.fill()
  }
  if(i===0||i===3){
   rect(0,175,400,100,0,'#6caaaf')
   for(let j=0;j<16;j++)rect((j*97)%385,179+(j*19)%84,20+j%3*16,2,1,'#ffe3a1')
   for(let j=0;j<12;j++){
    const a=395-j*22,b=75+j*10+Math.sin(j*4)*22
    rect(a,b,42,99,1,j%3?'#ffe0ae':'#fff2d6')
    rect(a-2,b,46,8,1,j%2?clay:'#99432b')
    for(let k=0;k<4;k++)rect(a+6+k%2*16,b+16+Math.floor(k/2)*24,9,16,1,'#375f5a')
   }
   for(let j=0;j<31;j++)circle(390-j*5,240+Math.cos(j*8)*26,8+j%5,j%3?'#dd6b77':'#8e3a59')
  }
  if(i===2)for(let j=0;j<7;j++){let a=j*64-14;rect(a,162,60,96,0,'#e7b473');for(let k=0;k<5;k++)rect(a+k*12,151,12,26,3,k%2?'#ffebbf':'#b84c32');circle(a+21,218,19,leaf)}
  for(let j=0;j<21;j++){g.fillStyle=j%2?'#647942':'#2c5337';g.beginPath();g.ellipse(j*9,28*Math.cos(j*5)+14,24,10,j,0,pi*2);g.fill()}
  g.restore()
 }
 function plate(x,y,r,i){
  g.save();g.translate(x,y);g.scale(r/60,r/60)
  circle(0,6,57,'#47210935');circle(0,0,57,cream);circle(0,0,47,['#e3aa6f','#ca6e37','#87a752','#d97936'][i])
  for(let j=0;j<14;j++){
   const a=j*2.4,d=9+Math.sqrt(j)*8
   g.fillStyle=i===3?'#ffe7ac':['#44734b','#ffd180','#c45831','#e6a142','#97af54'][j%5]
   g.beginPath();g.ellipse(Math.cos(a)*d,Math.sin(a)*d,i===3?4:10,i===1?3:7,a+.7,0,pi*2);g.fill()
  }
  g.restore()
 }
 function drawHome(){
  const sky=g.createLinearGradient(0,0,0,880);sky.addColorStop(0,'#e8cdad');sky.addColorStop(.55,'#fff1da');sky.addColorStop(1,'#ecdbb7')
  rect(0,0,440,880,0,sky);wave(126,25,'#fff2de',1);wave(768,59,'#e8d3ab',-1);wave(807,53,'#cbbb8f',2);wave(864,79,'#9b9c72',.8)
  center('Apartamento 18',220,123,27,leaf,550)
  names.forEach((name,i)=>{
   let x=24+i%2*203,y=179+Math.floor(i/2)*240
   g.save();g.shadowColor='#67340b42';g.shadowBlur=24;g.shadowOffsetY=10
   rect(x,y,188,190,39,[cream,'#78805e',ink,'#ce6c45'][i]);g.restore()
   if(i===0){
    photo(x+9,y+10,170,137,0);txt('♥',x+19,y+169,32,clay)
    circle(x+62,y+169,8,'#cfbfa4');circle(x+89,y+169,8,'#dfd3c1')
   }else if(i===1){
    for(let j=0;j<4;j++){let a=x+20+j%2*77,b=y+22+Math.floor(j/2)*77;rect(a,b,70,69,17,j===3?'#e98553':cream);center(['+','−','×','='][j],a+35,b+31,47,j===3?cream:leaf)}
   }else if(i===2){
    circle(x+47,y+47,28,'#f4a22c');center('₿',x+47,y+46,36,cream)
    g.strokeStyle='#b7ed8f';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';g.beginPath()
    for(let [a,b] of [[22,149],[46,111],[68,127],[102,74],[120,89],[163,34],[159,54],[163,34],[144,40]])g.lineTo(x+a,y+b)
    g.stroke()
   }else{
    plate(x+94,y+105,69,0)
    for(let j=0;j<3;j++){g.beginPath();g.moveTo(x+70+j*23,y+37);g.bezierCurveTo(x+87+j*23,y+24,x+56+j*23,y+21,x+73+j*23,y+10);g.strokeStyle=cream;g.lineWidth=4;g.stroke()}
   }
   center(name,x+94,y+214,24,ink);hit(name,x,y,188,232,()=>opening(name))
  })
  g.save();g.shadowColor='#67340b32';g.shadowBlur=18;g.shadowOffsetY=7
  rect(24,684,391,118,35,leaf);g.restore()
  rect(53,716,73,48,16,cream)
  g.beginPath();g.moveTo(66,760);g.lineTo(63,777);g.lineTo(88,759);g.fill()
  for(let i=0;i<3;i++)rect(70+i*16,736,8,8,4,leaf)
  txt('Chat',151,743,34,cream,'left',650,'Georgia')
  if(chat.unread){rect(339,717,51,51,26,clay);center('1',365,743,26,cream)}
  else center('›',365,740,44,pale)
  hit('Chat',24,684,391,118,()=>opening('Chat'))
 }
 function avatar(x,y){
  rect(x,y,62,62,31,'#c57251');center('L',x+31,y+30,31,cream)
 }
 function notice(){
  g.save();g.shadowColor='#352d1e50';g.shadowBlur=24;g.shadowOffsetY=9
  rect(13,59,414,139,30,cream);g.restore()
  avatar(29,80);txt('Lilian',106,92,28,ink,'left',700)
  txt('Oi. Lembrei de você hoje.',106,129,23,ink)
  txt('Clique para abrir',106,166,21,leaf)
  hit('notice',13,59,414,139,()=>opening('Chat'))
 }
 function conversation(){
  rect(0,62,440,772,0,'#ece4cd')
  for(let y=176;y<827;y+=28)for(let x=12;x<440;x+=28)rect(x,y,3,3,2,'#d4ccb4')
  rect(0,62,440,94,0,leaf);avatar(21,78)
  txt('Lilian',101,109,33,cream,'left',700)
  if(!chat.history.length){
   center('Nenhuma mensagem',220,430,31,leaf)
   center('As novas conversas aparecem aqui.',220,477,22,ink,400)
   return
  }
  let y=178
  chat.history.forEach((message,i)=>{
   g.font='500 24px "Segoe UI", sans-serif'
   const lines=['']
   for(const word of message.split(' ')){
    const line=(lines.at(-1)+' '+word).trim()
    if(g.measureText(line).width>327)lines.push(word)
    else lines[lines.length-1]=line
   }
   const w=Math.ceil(Math.max(...lines.map(l=>g.measureText(l).width)))+36
   const x=i%2?421-w:19,h=lines.length*31+27
   rect(x,y,w,h,20,i%2?'#bad5ad':cream)
   lines.forEach((line,j)=>txt(line,x+18,y+28+j*31,24))
   y+=h+14
  })
  if(!chat.choices.length){center('Conversa encerrada',220,y+31,22,leaf);return}
  txt('Escolha uma resposta',24,553,22,leaf,'left',600)
  chat.choices.forEach((choice,i)=>{
   const top=580+i*81
   rect(17,top,406,68,24,'#98a587')
   button('reply'+i,choice[0],19,top+2,402,64,()=>chat.reply(choice),cream,ink,24)
  })
 }
 function mural(){
  g.save();g.beginPath();g.rect(0,146,440,630);g.clip()
  stories.forEach(([person,time,caption,n],i)=>{
   const y=155+i*490-scroll
   rect(16,y,408,475,29,'#f6ead7')
   circle(57,y+43,25,[clay,leaf,'#c78c41','#4c7585'][i]);center(person[0],57,y+42,25,cream)
   txt(person,96,y+43,27,ink,'left',700);txt(time,387,y+43,22,leaf,'right')
   photo(29,y+84,382,242,i)
   const liked=likes.has(i)
   button('like'+i,(liked?'♥':'♡')+'  '+(n+Number(liked)),30,y+339,125,58,()=>likes.has(i)?likes.delete(i):likes.add(i),liked?clay:cream,liked?cream:clay,28)
   txt(caption,34,y+432,24,ink,'left',550,'Segoe UI',370)
   txt('Curtidas',172,y+367,23,leaf)
  });g.restore()
  rect(427,153+scroll/1960*612,5,193,2,'#98a28c')
  center('Role para ver mais',220,804,22,leaf)
 }
 function calculator(){
  rect(22,160,396,150,26,pale)
  txt(calc.op?String(calc.base).replace('.',',')+' '+calc.op:'',389,195,24,leaf,'right')
  txt(calc.entry.replace('.',','),392,253,calc.error?42:61,ink,'right',500,'Segoe UI',349)
  for(let [i,k] of ['7','8','9','÷','4','5','6','×','1','2','3','−','0',',','=','+'].entries()){
   let op=i%4===3||k==='='
   button(k,k,22+i%4*101,332+Math.floor(i/4)*94,92,84,()=>calc.push(k),k==='='?clay:op?leaf:'#e8e9d6',op?cream:ink,37)
  }
  button('C','Limpar',22,714,192,77,()=>calc.push('C'),sand,ink)
  button('backspace','Apagar',224,714,192,77,()=>calc.push('⌫'),sand,ink)
 }
 function bitcoin(){
  const q=quote,stale=q.stale()
  rect(20,167,400,369,34,ink);circle(77,226,32,'#ed9b2b');center('₿',77,225,43,cream)
  txt('BTC / USD',126,225,31,cream,'left',700)
  txt(q.price!==null?q.price.toLocaleString('pt-BR',{style:'currency',currency:'USD'}):'—',46,323,53,cream,'left',600,'Segoe UI',350)
  const data=q.history
  if(data.length>1){
   const lo=Math.min(...data),hi=Math.max(...data)
   g.strokeStyle='#a7db9d';g.lineWidth=5;g.beginPath()
   data.forEach((n,i)=>g.lineTo(47+i*345/(data.length-1),hi===lo?421:470-(n-lo)/(hi-lo)*94));g.stroke()
   txt('Leituras desta sessão',47,503,21,'#d6ecbd')
  }else{
   txt(q.price===null?(q.busy?'Consultando…':'Cotação indisponível'):'Última consulta',46,414,26,'#f1daaf')
   if(q.price!==null)txt(new Date(q.when).toLocaleTimeString('pt-BR'),46,466,37,cream)
  }
  txt(stale?'Desatualizado':!navigator.onLine?'Sem conexão':q.status,28,584,28,stale||q.failed?clay:leaf,'left',700)
  txt('Fonte  ·  CoinLore',28,631,24)
  txt(q.when?'Consulta  ·  '+new Date(q.when).toLocaleString('pt-BR'):'Nenhuma leitura recebida',28,677,23,ink,'left',500,'Segoe UI',385)
  button('refresh',q.busy?'Consultando…':'Atualizar',25,727,390,70,()=>quote.refresh(true),clay)
 }
 function mesa(){
  const total=cart.reduce((v,n,i)=>v+n*dishes[i][1],0),count=cart.reduce((a,b)=>a+b,0)
  center('Simulação · sem cobrança',220,167,23,clay)
  if(page==='feito'){
   circle(220,335,73,leaf);center('✓',220,331,77,cream)
   center('Pedido simulado',220,471,37,ink)
   center('Nenhuma entrega real.',220,529,25,leaf)
   button('again','Novo pedido',30,690,380,77,()=>page='lista');return
  }
  dishes.forEach(([dish,price],i)=>{
   const y=204+115*i
   rect(18,y,404,104,23,i%2?sand:'#f4ead6');plate(69,y+52,43,i)
   txt(dish,120,y+33,24,ink,'left',650,'Segoe UI',198);txt(money(price),120,y+73,22,leaf)
   if(page==='lista')button('add'+i,cart[i]?'+'+cart[i]:'+',335,y+20,69,64,()=>cart[i]=Math.min(99,cart[i]+1),leaf,cream,29)
   else{
    button('minus'+i,'−',259,y+49,48,49,()=>cart[i]=Math.max(0,cart[i]-1),cream,ink,27)
    center(String(cart[i]),332,y+73,24,ink)
    button('plus'+i,'+',356,y+49,49,49,()=>cart[i]=Math.min(99,cart[i]+1),leaf,cream,27)
   }
  })
  if(page==='lista')button('cart','Ver cesta ('+count+')   ·   '+money(total),21,711,398,75,()=>page='cesta',clay)
  else{
   button('list','Cardápio',22,672,150,53,()=>page='lista',pale,ink,23)
   txt(money(total),413,697,30,ink,'right',700)
   button('confirm',count?'Simular pedido':'Cesta vazia',21,741,398,61,()=>{if(count){page='feito';cart.fill(0)}},count?clay:'#8a9081')
  }
 }
 function paint(){
  const now=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})
  const state=[now,quote.busy,quote.status,quote.when,quote.stale(),navigator.onLine].join('|')
  if(!dirty&&state===last)return
  dirty=false;last=state;buttons=[]
  g.save();g.scale(2,2);rect(0,0,440,880,0,cream)
  if(!app)drawHome()
  else{
   if(app==='Chat')conversation()
   else txt(app==='Mesa'&&page==='cesta'?'Cesta':app,25,106,47,ink,'left',650,'Georgia')
   if(app==='Mural')mural()
   if(app==='Calculadora')calculator()
   if(app==='Bitcoin')bitcoin()
   if(app==='Mesa')mesa()
   button('home','‹  Início',255,75,163,62,home,pale,ink)
   hit('bar',100,819,240,61,home)
  }
  if(chat.banner)notice()
  txt(now,44,36,23,ink,'left',700)
  for(let i=0;i<4;i++)rect(313+9*i,44-i*5,6,5+i*5,2,ink)
  rect(361,28,40,20,5,ink);rect(365,32,32,12,2,cream);rect(367,34,23,8,1,leaf);rect(402,34,4,8,2,ink)
  rect(150,848,140,7,4,leaf);g.restore();screen.map.needsUpdate=true
 }
 function find(x,y){
  if(chat.banner&&x>=13&&x<=427&&y>=59&&y<=198)return buttons.find(b=>b.id==='notice')
  if(app==='Mural'&&(y<146||y>=776))return buttons.find(b=>(b.id==='home'||b.id==='bar')&&x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)
  return buttons.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)
 }
 function wheel(delta){if(app==='Mural'){scroll=T.MathUtils.clamp(scroll+delta,0,1334);dirty=true;paint()}}
 function click(x,y){const button=find(x,y);if(button){button.fire();dirty=true;paint()}}
 paint()
 return {chat,tick(dt){if(chat.tick(dt,app==='Chat'))dirty=true},screen,paint,find,click,wheel,home,quote,cart,likes,calc,get app(){return app},get buttons(){return buttons},get scroll(){return scroll},get page(){return page}}
}
