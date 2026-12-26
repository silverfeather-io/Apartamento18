'use strict'
// Duas ficções originais independentes desta edição. A língua da obra não segue a da interface.
const contos=[
 {id:'varal',title:'O varal do céu',author:'Cadernos de Aurora',lang:'pt-BR',pages:[
 'A primeira pipa caiu na minha varanda numa terça de sol. Era de papel de pão, com duas varetas tortas e uma cauda de fita azul. Na barriga alguém tinha escrito, a lápis, uma pergunta.\n\n“Como está o tempo aí em cima?”',
 'Eu moro no dezoito. Em dias de chuva, a nuvem entra pela janela da cozinha e fica ali, de visita, até a chaleira apitar. Naquela manhã, porém, a vista chegava até os telhados verdes do Mirante.',
 'Escrevi “Céu limpo, com cheiro de café” no verso de uma conta. Amarrei o papel à linha esticada e soltei. O bilhete escorregou de andar em andar até sumir entre as folhas do ipê.',
 'Quarta vieram duas. Uma queria saber se do alto dava para ver o mar. A outra trazia uma receita de bolo de fubá. Respondi à primeira com um desenho da serra. À segunda, com um pedaço de bolo.',
 'Na sexta o vento parou. Desci ao parque com o resto do bolo e encontrei, sentado num banco, um senhor com um carretel azul. Ele abriu a mochila. Lá dentro havia um bule e duas xícaras.',
 '“E hoje?”, perguntou, olhando para o meu andar.\n\nPuxei a ponta da toalha para o bolo não tombar. Acima das árvores uma mancha branca já escondia a minha janela.\n\n“Hoje a gente toma café aqui embaixo.”'
 ]},
 {id:'bell',title:'The Spare Bell',author:'Aurora Notebooks',lang:'en',pages:[
 'Every morning at seven, Mae wheeled her bicycle into the square and rang the bell twice. A grey dog would emerge from under the newspaper stand and escort her to the bakery.',
 'One Monday the bell came loose. It bounced down three steps and rolled into the station just as the train came in. Mae heard a faint, indignant ping from somewhere under a seat.',
 'She walked back to the square and tried whistling. The dog slept. She tapped a coin against the handlebars. One ear lifted, considered the matter and went back to sleep.',
 'At the bakery, the boy behind the counter was tying a paper bag with string. “Your friend sent you something,” he said. The bag was warm. Inside, beside a roll, lay a little brass bell.',
 'That evening Mae fitted it to the bars. It sounded exactly like the old one, down to the tiny rattle at the end. Even the dent on the left was there.',
 'At seven the next morning, the dog was waiting by the stairs to the station. Mae rang twice. From three streets away, a second bell answered. The dog set off at a gallop, and Mae followed.'
 ]}
]

// O índice guarda o início de cada página no texto. Não repartimos capítulos
// na importação, pois a quebra de linha muda quando o leitor ajusta a fonte.
const tamanhosLeitor=[3.7,4.28,4.95]
function criarPaginador(){
 const cache=new WeakMap(),medidas=new Map()
 let ctx
 function medir(palavra){
  if(!ctx){
   ctx=document.createElement('canvas').getContext('2d')
   ctx.font='100px Georgia, serif'
  }
  if(!medidas.has(palavra))medidas.set(palavra,ctx.measureText(palavra).width)
  return medidas.get(palavra)
 }
 function quebrar(b,size){
  if(!b.chapters)return {paginas:b.pages.map((_,i)=>i),ler:n=>b.pages[n],total:b.pages.length}
  const paginas=[],indice=[],secoes=[]
  // Margem de segurança para arredondamento de subpixels e ligaturas do Safari.
  const largura=8500/tamanhosLeitor[size],altura=[15,13,11][size],espaco=medir(' ')
  const texto=b.chapters.map(c=>c[1]).join('\n\n')
  let pos=0
  for(const [cap,[,corpo]] of b.chapters.entries()){
   indice.push(paginas.length)
   const linhas=[]
   for(const bloco of corpo.split('\n')){
    let usado=0
    if(!bloco)linhas.push(null)
    for(const match of bloco.matchAll(/\S+/gu)){
     const palavra=match[0],larguraPalavra=medir(palavra)
     if(!usado||usado+espaco+larguraPalavra>largura){
      linhas.push(pos+match.index);usado=0
     }
     if(larguraPalavra<=largura)usado+=(usado?espaco:0)+larguraPalavra
     else{
      let i=pos+match.index
      for(const letra of palavra){
       const w=medir(letra)
       if(usado+w>largura){linhas.push(i);usado=0}
       usado+=w;i+=letra.length
      }
     }
    }
    pos+=bloco.length+1
   }
   pos++ // segunda quebra entre capítulos
   for(let i=0;i<linhas.length;){
    if(linhas[i]===null){i++;continue}
    paginas.push(linhas[i]);secoes.push(cap)
    let fim=i+altura
    if(fim===linhas.length-1&&linhas[fim]!==null)fim--
    i=fim
   }
  }
  return {paginas,indice,secoes,total:texto.length,ler:n=>texto.slice(paginas[n],paginas[n+1]).trim()}
 }
 return (b,size)=>{
  if(!cache.has(b))cache.set(b,[])
  const layouts=cache.get(b)
  return layouts[size]??=quebrar(b,size)
 }
}

function criarLeitor(plan,free){
 const shell=document.createElement('section')
 shell.id='reader';shell.hidden=true;document.body.append(shell)
 const {altura,alcance}=horizonte.banco
 const seats=plan.objects.Banco.instances,occupied=new Set()
 let seat=null,book=null,library=false,saved={},canSave=true
 const porLista=2,paginar=criarPaginador()
 const slot='ap18-biblioteca-v1'
 try{const data=JSON.parse(localStorage.getItem(slot));if(data&&typeof data==='object'&&!Array.isArray(data))saved=data}catch{canSave=false}
 let size=[0,1,2].includes(saved.size)?saved.size:1
 let obras=classicos,lista=Math.max(0,Math.floor(obras.findIndex(b=>b.id===saved.last)/porLista))
 const total=()=>Math.ceil(obras.length/porLista)
 const posicao=b=>Number.isInteger(saved[b.id])?Math.max(0,saved[b.id]):0
 function pagina(){
  const {paginas}=paginar(book,size),pos=posicao(book)
  // Uma troca de fonte conserva a posição original mesmo após várias repaginações.
  let l=0,r=paginas.length
  while(r-l>1){const m=(l+r)>>1;if(paginas[m]>pos)r=m;else l=m}
  return l
 }
 function listar(delta){
  lista=T.MathUtils.clamp(lista+delta,0,total()-1)
  draw()
 }
 function abrir(b){
  book=b
  if(book.chapters){saved.last=book.id;save()}
  draw()
 }
 function save(){
  saved.size=size
  try{localStorage.setItem(slot,JSON.stringify(saved));canSave=true}catch{canSave=false}
 }
 function front(b,d){return [b[0]-Math.sin(b[3])*d,b[2]-Math.cos(b[3])*d]}
 function clear(b,x,z){
  if(occupied.has(b)||!seats.includes(b)||!free(x,z))return false
  const [u,v]=front(b,1.27)
  // A linha até a borda do banco pode tocar o próprio colisor, nunca outro obstáculo.
  if(!free(u,v))return false
  for(let i=1;i<=20;i++)if(!free(x+(u-x)*i/20,z+(v-z)*i/20))return false
  return true
 }
 function target(x,z){
  return seats.find(b=>{
   const dx=b[0]-x,dz=b[2]-z
   return Math.hypot(dx,dz)<=alcance&&dx*Math.sin(b[3])+dz*Math.cos(b[3])>.36&&clear(b,x,z)
  })
 }
 function sit(b){
  if(seat||target(cam.position.x,cam.position.z)!==b)return
  seat={b,position:cam.position.clone(),yaw,pitch};occupied.add(b)
  keys.clear();resetLook();relogio.lower()
  cam.position.set(b[0],b[1]+altura+.72,b[2])
  yaw=b[3];pitch=-.09;draw()
 }
 function stand(){
  if(!seat)return
  const {b,position}=seat
  occupied.delete(b)
  if(free(position.x,position.z))cam.position.copy(position)
  else{
   const [x,z]=front(b,1.27)
   cam.position.set(x,1.61,z)
  }
  yaw=seat.yaw;pitch=seat.pitch;keys.clear();resetLook()
  seat=book=null;library=false;draw()
  if(mode==='play'&&!document.pointerLockElement)lock()
 }
 function ir(n){
  const {paginas,total}=paginar(book,size)
  if(n<0||n>=paginas.length||n===pagina())return
  saved[book.id]=n===paginas.length-1?total-1:paginas[n]
  save();cue('paper');exibirPagina()
 }
 function fonte(delta){
  const novo=T.MathUtils.clamp(size+delta,0,2)
  if(novo===size)return
  size=novo;save();exibirPagina()
 }
 function back(){
  if(book)book=null
  else if(library)library=false
  else return stand()
  draw()
 }
 function key(e){
  if(!seat)return false
  if(e.repeat)return true
  const k=e.code
  if(k==='KeyW')stand()
  else if(k==='Escape')pause()
  else if(!library&&k==='KeyE'){library=true;if(document.pointerLockElement)document.exitPointerLock();draw()}
  else if(k==='KeyE')back()
  else if(library&&!book){
   if(['ArrowRight','KeyD'].includes(k))listar(1)
   if(['ArrowLeft','KeyA'].includes(k))listar(-1)
   if(k==='Home')listar(-total())
   if(k==='End')listar(total())
   if(k==='Digit0')colecao(obras===classicos?contos:classicos)
   if(k==='Digit1'||k==='Digit2'){
    const b=obras[lista*porLista+Number(k.at(-1))-1]
    if(b)abrir(b)
   }
  }else if(book){
   if(['ArrowRight','KeyD','PageDown'].includes(k))ir(pagina()+1)
   if(['ArrowLeft','KeyA','PageUp'].includes(k))ir(pagina()-1)
   if(k==='Home')ir(0)
   if(k==='End')ir(paginar(book,size).paginas.length-1)
   if(k==='BracketLeft'||k==='BracketRight'){
    const {secoes,indice}=paginar(book,size)
    if(indice)ir(indice[T.MathUtils.clamp(secoes[pagina()]+(k==='BracketLeft'?-1:1),0,indice.length-1)])
   }
   if(['Minus','Equal','ArrowUp','ArrowDown'].includes(k))fonte(['Equal','ArrowUp'].includes(k)?1:-1)
  }
  return true
 }
 function colecao(listaNova){
  if(obras===listaNova)return
  obras=listaNova;lista=0;draw()
 }
 function add(parent,tag,text='',cls=''){
  const el=document.createElement(tag)
  el.className=cls;el.textContent=text;parent.append(el)
  return el
 }
 function button(parent,text,fn,cls=''){
  const btn=add(parent,'button',text,cls);btn.type='button';btn.onclick=fn
  return btn
 }
 function nav(){
  const bar=add(shell,'nav')
  const prev=button(bar,'← '+tr('Anterior'),()=>book?ir(pagina()-1):listar(-1))
  const info=add(bar,'output');info.setAttribute('aria-live','polite')
  const next=button(bar,tr('Próxima')+' →',()=>book?ir(pagina()+1):listar(1))
  return {prev,next,info}
 }
 function situacao(b){
  if(!posicao(b))return tr('Começar a ler')
  const {paginas,total}=paginar(b,size)
  const n=posicao(b),percent=Math.floor(n/total*100)
  return n>=paginas.at(-1)?tr('Última página'):tr('Continuar leitura')+' · '+(percent||'<1')+'%'
 }
 const lingua=b=>tr(b.lang==='en'?'Inglês':'Português')
 function estante(){
  const tabs=add(shell,'div','','shelves')
  for(const [label,grupo] of [['Clássicos',classicos],['Contos de Aurora',contos]]){
   const tab=button(tabs,tr(label)+' · '+grupo.length,()=>colecao(grupo))
   tab.setAttribute('aria-pressed',obras===grupo)
  }
  const list=add(shell,'div','','titles')
  obras.slice(lista*porLista,(lista+1)*porLista).forEach((b,i)=>{
   const row=button(list,'',()=>abrir(b),'titleRow')
   const icon=add(row,'span','','jacket')
   icon.setAttribute('aria-hidden','true')
   capa(icon,b.id)
   const meta=add(row,'span','','meta')
   add(meta,'small',(i+1)+'  /  '+lingua(b))
   add(meta,'strong',b.title).lang=b.lang
   add(meta,'em',b.author)
   add(meta,'b',situacao(b)+'   ›')
  })
  add(shell,'small',tr('Clique no título ou use 1 e 2. Troque de página com ← e →.'),'guide')
  const {prev,next,info}=nav()
  prev.disabled=!lista;next.disabled=lista>=total()-1
  info.textContent=tr('Página')+' '+(lista+1)+' '+tr('de')+' '+total()
 }
 let ui
 function ler(head){
  button(head,'‹ '+tr('Biblioteca'),back)
  const fonts=add(head,'div','','fonts')
  const minus=button(fonts,'A−',()=>fonte(-1)),plus=button(fonts,'A+',()=>fonte(1))
  minus.setAttribute('aria-label',tr('Diminuir fonte'));plus.setAttribute('aria-label',tr('Aumentar fonte'))
  const meta=add(shell,'div','','byline')
  add(meta,'h2',book.title).lang=book.lang
  add(meta,'small',book.author+'  ·  '+lingua(book))
  let select
  if(book.chapters){
   select=add(shell,'select')
   select.setAttribute('aria-label',tr('Índice de capítulos'))
   book.chapters.forEach(([titulo],i)=>{
    const opt=add(select,'option',titulo)
    opt.lang=book.lang;opt.value=i
   })
   select.onchange=()=>{ir(paginar(book,size).indice[select.selectedIndex]);select.blur()}
   select.onkeydown=e=>{if(['ArrowUp','ArrowDown','Home','End','Enter','Space'].includes(e.code))e.stopPropagation()}
  }
  const body=add(shell,'p')
  body.lang=book.lang
  const slider=add(shell,'input')
  slider.type='range';slider.min=1;slider.setAttribute('aria-label',tr('Ir à página'))
  slider.oninput=()=>{ui.info.textContent=tr('Página')+' '+slider.value+' / '+slider.max}
  slider.onchange=()=>{ir(slider.valueAsNumber-1);slider.blur()}
  slider.onkeydown=e=>{if(/^(Arrow|Page|Home|End)/.test(e.code))e.stopPropagation()}
  ui={body,minus,plus,select,slider,...nav()}
  exibirPagina()
 }
 function exibirPagina(){
  const {body,minus,plus,select,slider,prev,next,info}=ui
  const layout=paginar(book,size),n=pagina(),quant=layout.paginas.length
  if(select)select.selectedIndex=layout.secoes[n]
  body.textContent=layout.ler(n);body.style.fontSize=tamanhosLeitor[size]+'cqw'
  body.scrollTop=0
  minus.disabled=size===0;plus.disabled=size===2
  slider.max=quant;slider.value=n+1
  prev.disabled=!n;next.disabled=n===quant-1
  info.textContent=tr('Página')+' '+(n+1)+' / '+quant
  const aviso=shell.querySelector('.session')
  if(aviso)aviso.hidden=canSave
 }
 function draw(){
  shell.hidden=!seat||mode!=='play'
  document.body.classList.toggle('parkRead',!shell.hidden)
  if(shell.hidden)return
  shell.classList.toggle('closed',!library)
  shell.classList.toggle('inBook',!!book)
  shell.replaceChildren();ui=null
  const head=add(shell,'header')
  if(!book){
   add(head,'b','✧  '+tr('Biblioteca').toUpperCase())
   add(head,'b','18')
  }
  if(!library){
   add(shell,'strong','❧')
   add(shell,'h2',magazine.hint('E')+' · '+tr('Abrir leitor'))
  }else if(!book)estante()
  else ler(head)
  const foot=add(shell,'footer')
  if(library&&!book)button(foot,magazine.hint('E')+' · '+tr('Fechar'),back)
  if(book)button(foot,magazine.hint('E')+' · '+tr('Biblioteca'),back)
  button(foot,magazine.hint('W')+' · '+tr('Levantar'),stand)
  add(shell,'small',tr('Progresso só nesta sessão'),'session').hidden=canSave
 }
 return {key,draw,stand,get active(){return !!seat},check(){if(seat&&!seats.includes(seat.b))stand()},
  action(x,z){const b=target(x,z);return b?[tr('Sentar'),()=>sit(b)]:null}}
}

// Vinhetas próprias em duas tintas. As capas editoriais não fazem parte do acervo.
function capa(el,id){
 const [cor,arte]={
  casmurro:['#254a47','M15 63Q40 39 65 63Q40 87 15 63ZM40 54a9 9 0 1 0 .1 0M40 24v19m-17-13 8 15m26-15-8 15M22 81l-6 10m42-10 6 10M40 86v10'],
  alice:['#724432','M40 38a21 21 0 1 0 .1 0M40 42v4m0 27v4M23 59h3m28 0h3M40 47v12l11 6M36 38v-6h8v6M33 30q7-12 14 0M32 90l8-6 8 6-8 6Z'],
  cubas:['#5a3641','M22 93Q27 69 56 26Q15 40 25 84Q60 82 56 26M29 75l19-8M33 65l-3-13m10 3 13-5M32 94h26'],
  pride:['#345064','M17 49h46v33H17ZM17 49l23 19 23-19M17 82l19-17m27 17L44 65M40 46Q11 16 40 31Q69 16 40 46ZM28 90h24'],
  cortico:['#843e2f','M16 87h48M17 85V52l13-10 13 10v33m0-28 10-8 10 8v28M26 87V67h8v20M24 57h12M50 66h6v8h-6ZM38 38a9 9 0 1 1 17 4M18 94h44'],
  frankenstein:['#354b40','M51 21 24 60h14L28 94l29-46H42ZM20 48l-5-3m10-8-7-7m42 32 5 1M56 74l7 6M46 86l4 10'],
  ateneu:['#62442b','M16 43l24-14 24 14ZM17 49h46m-44 3v28m6 0V52m12 0v28m6 0V52m12 0v28m6 0V52M17 84h46m-49 6h52'],
  time:['#354255','M22 29h36M22 91h36M25 34h30c0 15-15 23-15 26s15 11 15 26H25c0-15 15-23 15-26S25 49 25 34M31 44h18M30 86l10-9 10 9M40 66v4'],
  iracema:['#385c54','M28 50a13 13 0 1 1 24 0M14 67l14-16 22 16m-12-9 11-9 17 18M15 72h50M23 78h34M30 84h20M35 90h10'],
  jekyll:['#442f46','M31 31h18m-15 1v23L19 83q-3 6 5 6h32q8 0 5-6L46 55V32M27 70q8-5 13 0t13 0M28 80h8m10-38h-5m5 8h-5M39 21a3 3 0 1 0 .1 0'],
  varal:['#415744','M40 22l19 22-19 29-19-29ZM40 22v51M21 44h38M40 73q-20 15 2 20'],
  bell:['#714431','M17 77h46Q55 66 55 51A15 15 0 0 0 25 51Q25 66 17 77ZM33 81q7 13 14 0M40 28v8']
 }[id]
 el.style.backgroundColor=cor
 el.innerHTML='<svg viewBox="0 0 80 120" fill="none" stroke="currentColor"><path d="M8 6h66v108H8zM12 10h58v100H12z" stroke-width=".6"/><path d="'+arte+'" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
