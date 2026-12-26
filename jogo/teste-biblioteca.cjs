// Executado somente na cópia transitória, sem tocar no progresso da build file://.
module.exports=async function testarBiblioteca(){
 const espera=ms=>new Promise(ok=>setTimeout(ok,ms))
 const conferir=(ok,msg)=>{if(!ok)throw Error(msg)}
 const tap=(...codes)=>{for(const code of codes){onkeydown({code});onkeyup({code})}}
 const q=sel=>$('reader').querySelector(sel)
 const pendente=JSON.parse(sessionStorage.getItem('ensaio-leitor')||'null')
 for(let i=0;i<300&&!magazine.ready;i++)await espera(80)
 conferir(magazine.ready,'menu')
 const raf=window.requestAnimationFrame.bind(window)
 window.requestAnimationFrame=fn=>fn===frame?0:raf(fn)
 canvas.requestPointerLock=()=>{}
 await espera(120)
 setMode('play')
 liftAmount=liftTarget=1;cam.position.set(19,1.57,4.6);updateExtra(.1)
 const carregar=construirCidade
 let promessa
 construirCidade=plan=>promessa=carregar(plan)
 try{tap('Digit1');await promessa}finally{construirCidade=carregar}
 await espera(0);cidade.tick(1.6)
 conferir(cidade.active,'cidade');setMode('play')
 const bancos=plantaV3.objects.Banco.instances
 function sentar([x,,z,a]){
  cam.position.set(x-1.4*Math.sin(a),1.61,z-1.4*Math.cos(a));yaw=a;pitch=-.07
  tap('KeyE');conferir(cidade.reader.active,'banco')
 }
 if(pendente){
  sentar(bancos[0]);tap('KeyE','Digit2')
  conferir(q('p').textContent===pendente.trecho&&q('p').style.fontSize==='4.95cqw','marcador na recarga')
  sessionStorage.removeItem('ensaio-leitor')
  tap('KeyE','Home')
  cidade.frame(0,1850)
  return {...pendente.resultado,recarga:true}
 }
 for(const b of bancos){sentar(b);tap('KeyW');conferir(!cidade.reader.active,'levantar')}
 sentar(bancos.at(-1));tap('KeyE')
 const shell=$('reader'),saida={navegador:navigator.userAgent,bancos:bancos.length,livros:{},paginas:0,excesso:0,exemplos:[]}
 const ajustar=()=>conferir(shell.scrollHeight<=shell.clientHeight+1&&shell.scrollWidth<=shell.clientWidth+1,'tamanho '+shell.innerText.slice(0,90)+' '+[shell.clientHeight,shell.scrollHeight,shell.clientWidth,shell.scrollWidth])
 const paginar=criarPaginador()
 const espessura=shell.offsetWidth-shell.clientWidth
 saida.larguras=[shell.clientWidth,294]
 for(const [i,b] of classicos.entries()){
  if(i&&i%2===0)q('nav button:last-child').click()
  ajustar()
  shell.style.width=(294+espessura)+'px';ajustar();shell.style.width=''
  conferir(q('output').textContent==='Page '+(1+(i>>1))+' of 5','lista '+i)
  conferir(q('nav button').disabled===(i<2)&&q('nav button:last-child').disabled===(i>=8),'limites do catálogo')
  if(i%2)q('.titleRow:last-child').click()
  else tap('Digit1')
  conferir(q('h2').textContent===b.title&&q('p').lang===b.lang,'abrir '+b.id)
  const select=q('select'),slider=q('input'),body=q('p')
  conferir(select.options.length===b.chapters.length,'sumário')
  const numeros=[]
  tap('Minus')
  for(let s=0;s<3;s++){
   if(s)tap('Equal')
   const layout=paginar(b,s)
   ajustar()
   conferir(Number(slider.max)===layout.paginas.length,'máximo')
   numeros.push(layout.paginas.length)
   const paginaInicial=body.textContent
   const normalizar=t=>t.replace(/\s/g,'')
   let inteiro=''
   for(let j=0;j<layout.paginas.length;j++){
    const pagina=layout.ler(j)
    conferir(pagina.length>0,'página vazia '+b.id)
    inteiro+=normalizar(pagina);saida.paginas++
   }
   for(const largura of saida.larguras){
    shell.style.width=(largura+espessura)+'px';ajustar()
    for(let j=0;j<layout.paginas.length;j++){
     body.textContent=layout.ler(j)
     if(body.scrollHeight>body.clientHeight+1||body.scrollWidth>body.clientWidth+1){
      saida.excesso++
      if(saida.exemplos.length<4)saida.exemplos.push([b.id,s,j,largura,body.scrollHeight,body.clientHeight])
     }
    }
   }
   shell.style.width=''
   body.textContent=paginaInicial
   conferir(inteiro===b.chapters.map(c=>normalizar(c[1])).join(''),'perda de texto '+b.id)
  }
  saida.livros[b.id]=numeros
  const cap=Math.floor(b.chapters.length/2)
  select.selectedIndex=cap;select.onchange()
  conferir(body.textContent===paginar(b,2).ler(paginar(b,2).indice[cap]),'índice '+b.id)
  tap('BracketRight','BracketLeft')
  conferir(select.selectedIndex===cap,'atalhos de capítulo')
  q('nav button:last-child').click()
  const trecho=body.textContent
  tap('Minus','Equal')
  conferir(body.textContent===trecho,'retorno à fonte '+b.id)
  slider.value=slider.max;slider.oninput();slider.onchange()
  conferir(q('nav button:last-child').disabled&&body.textContent.endsWith(b.chapters.at(-1)[1].slice(-15)),'fim '+b.id)
  tap('Home')
  conferir(q('nav button').disabled,'início '+b.id)
  tap('Minus','ArrowRight','KeyE')
 }
 conferir(!saida.excesso,'Páginas com excesso: '+saida.excesso+' '+JSON.stringify(saida.exemplos))
 tap('ArrowLeft','Home','Digit1')
 conferir(q('input').value==='2','marcadores independentes')
 const trecho=q('p').textContent
 tap('Escape');conferir(shell.hidden,'pausa');idioma.change('pt-BR');setMode('play')
 conferir(q('p').textContent===trecho&&q('output').textContent.startsWith('Página 2 '),'idioma')
 q('header button').click()
 conferir(q('output').textContent==='Página 1 de 5','voltar')
 q('.shelves button:last-child').click();conferir(q('output').textContent==='Página 1 de 1','extras')
 for(const k of ['Digit1','Digit2']){
  tap(k,'End');conferir(q('input').value==='6','contos');tap('KeyE')
 }
 tap('Digit0','End','Digit2','BracketRight','ArrowRight','Equal')
 const registro={trecho:q('p').textContent,resultado:saida}
 tap('KeyW');sentar(bancos[0]);tap('KeyE','Digit2')
 conferir(q('p').textContent===registro.trecho,'troca de banco')
 sessionStorage.setItem('ensaio-leitor',JSON.stringify(registro))
 location.reload()
 return new Promise(()=>{})
}
