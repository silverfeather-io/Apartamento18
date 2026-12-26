// Roda uma cópia instrumentada da build no Safari. Servidor efêmero restrito a loopback.
// A página local do jogo e os dados do perfil file:// não são alterados.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const {execFile}=require('node:child_process'),{randomUUID}=require('node:crypto')
const jogo=process.env.AP18_BUILD||path.resolve(__dirname,'../Apartamento 18.html')
const livros=process.argv.includes('--biblioteca')
const teste=livros?'biblioteca':process.argv.includes('--torre')?'torre':'acabamentos'
const anterior=!livros&&process.env.AP18_ANTES
const pasta=process.env.AP18_SHOTS||fs.mkdtempSync(path.join(require('node:os').tmpdir(),'ap18-safari-'))
const destinos=anterior?[path.join(pasta,'depois'),path.join(pasta,'antes')]:[pasta]
for(const dest of destinos)fs.mkdirSync(dest,{recursive:true})
const rota='/'+randomUUID()
const script=`<script>
(async()=>{
 document.title='Apartamento 18 · Verificação no Safari'
 const postar=async dados=>{const res=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(dados)});if(!res.ok)throw Error('Registro')};
 try{
  ${require('./teste-caminho.cjs')}
  const fotos={}
  const resultado=await (${require('./teste-'+teste+'.cjs').toString()})(fotos,${process.argv.includes('--retina')})
  await postar({resultado,fotos})
  if(${!!anterior}&&!location.pathname.endsWith('/antes')){
   location.replace(location.pathname+'/antes')
   return
  }
  document.title='Apartamento 18 · Teste concluído'
  if(${livros&&process.argv.includes('--mostrar')})return
  document.body.innerHTML='<main style="margin:8vh 7vw"><h1>Apartamento 18</h1><p>Verificação do Safari concluída. Pode fechar esta aba.</p></main>'
 }catch(e){
  await postar({erro:(String(e)+' '+e.stack).slice(0,1000)})
  document.body.innerText='Verificação interrompida — '+e.message
 }
})()
</script>`
function pagina(arquivo){
 const html=fs.readFileSync(arquivo,'utf8'),fim=html.lastIndexOf('</body>')
 if(fim<0)throw Error('Build inválida')
 return html.slice(0,fim)+script+html.slice(fim)
}
let indice=0
function parar(code){
 clearTimeout(limite);process.exitCode=code;servidor.close()
}
const servidor=http.createServer(async(req,res)=>{
 const responder=(status,msg='',tipo='text/plain')=>{
  res.writeHead(status,{'Content-Type':tipo+'; charset=utf-8','Cache-Control':'no-store'})
  res.end(msg)
 }
 const dest=destinos[indice]
 if(req.url!==rota+(indice?'/antes':'')||req.headers.host!==new URL(url).host)return responder(404)
 if(req.method==='GET')return responder(200,pagina(indice?anterior:jogo),'text/html')
 if(req.method!=='POST'||req.headers.origin!==new URL(url).origin)return responder(403)
 try{
  let body=''
  for await(const chunk of req){
   body+=chunk
   if(body.length>12000000)return responder(413)
  }
  const {fotos,resultado,erro}=JSON.parse(body)
  if(erro){console.error(String(erro).slice(0,1000));responder(200);return parar(1)}
  if(resultado&&fotos){
   for(const [nome,foto] of Object.entries(fotos)){
    if(!/^[a-z0-9-]{1,42}$/.test(nome)||!foto.startsWith('data:image/jpeg;base64,'))throw Error('Captura inválida')
    fs.writeFileSync(path.join(dest,nome+'.jpg'),Buffer.from(foto.split(',')[1],'base64'))
   }
   fs.writeFileSync(path.join(dest,teste+'.json'),JSON.stringify(resultado,null,2))
   console.log(dest,resultado)
   responder(200)
   if(++indice>=destinos.length)parar(0)
   else limite.refresh()
   return
  }
  responder(400)
 }catch(e){responder(400);console.error(e.message);parar(1)}
})
let url
const limite=setTimeout(()=>{console.error('Tempo esgotado no Safari');parar(1)},240000)
servidor.listen(0,'127.0.0.1',()=>{
 url='http://127.0.0.1:'+servidor.address().port+rota
 execFile('open',['-g','-a','Safari',url],err=>{if(err){console.error(err.message);parar(1)}})
})
