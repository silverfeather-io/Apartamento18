'use strict'
// Caderno aberto, em coordenadas da câmera de leitura.
const reading=new T.Scene(),readingCam=new T.PerspectiveCamera(48,1,.01,12)
reading.add(new T.HemisphereLight(0xfff2dc,0xdbb79a,1.8))
const pageLight=new T.DirectionalLight(0xffead4,2.12)
pageLight.position.set(-3,5,3);reading.add(pageLight)
const englishChapters=[ ['The window','The first day','I arrived before the furniture.\nIn the empty room, the sun\ndrew a window on the floor.\n\nI sat right in the middle\nof the light. For a few minutes,\nthe whole house fit inside me.'],
 ['The flight','The neighbors','At eight eighteen, six birds\nfly by. The last one always\nfalls a little behind.\n\nToday it came in first.\nI missed my morning coffee\ntrying to figure out why.'],
 ['The mountains','After the rain','There were mountains behind\nthe buildings. It took me a month\nto discover them.\n\nAll it took was a rainy morning\nand a sliver of blue sky.'],
 ['The balcony','The note','A neighbor gave me a sprig\nof basil. She said it rooted\neasily in water.\n\nThere was a note with it.\n"When it grows, call me\nfor lunch."'],
 ['The city','Before leaving','Down below, people cross\nthe street in waves.\nA bicycle draws an S.\n\nI put the book away. Soon\nI too will be a little spot\nof color in that landscape.']
]

const chapters=idioma.lang==='en'?englishChapters:[
 ['A janela','O primeiro dia','Eu cheguei antes dos móveis.\nNa sala vazia, o sol desenhava\numa janela no chão.\n\nSentei ali, bem no meio\nda luz. Por alguns minutos,\na casa inteira coube em mim.'],
 ['O voo','Os vizinhos','Às oito e dezoito passam\nseis pássaros. O último\nsempre vem um pouco atrás.\n\nHoje ele chegou na frente.\nPerdi a hora do café\ntentando descobrir por quê.'],
 ['A serra','Depois da chuva','Havia montanhas atrás\ndos prédios. Levei um mês\npara descobrir.\n\nEra preciso uma manhã\nde chuva e uma fresta\nde céu azul.'],
 ['A varanda','O recado','Uma vizinha me deu um ramo\nde manjericão. Disse que\npegava fácil na água.\n\nJunto veio um bilhete:\n“Quando crescer, me chama\npara almoçar.”'],
 ['A cidade','Antes de sair','Lá embaixo, as pessoas\natravessam a faixa em ondas.\nUma bicicleta desenha um S.\n\nGuardo o livro. Daqui a pouco\ntambém vou ser um ponto\ncolorido nessa paisagem.']
]
function sheetArt(index,left){
 const [caption,title,body]=chapters[index]
 let paper=print(768,1024,g=>{
  g.fillStyle='#fff3d9';g.fillRect(0,0,768,1024)
  g.fillStyle='#84421b0b';for(let i=0;i<34000;i++)g.fillRect(rand()*768,rand()*1024,rand()*3,2)
  g.fillStyle='#7f5e3f';g.textAlign='center';g.font='24px Georgia';g.fillText('C A D E R N O   D O   D É C I M O   O I T A V O',384,78)
  g.fillRect(89,105,590,2)
  if(left){
   g.save();g.beginPath();g.roundRect(92,176,584,604,[290,290,8,8]);g.clip()
   g.fillStyle=['#76afad','#e4a16e','#8bb9c3','#d49d65','#87a9a4'][index];g.fillRect(0,0,768,800)
   g.fillStyle='#ffdea0';g.beginPath();g.arc(330+index*34,360,111,0,pi*2);g.fill()
   for(let j=0;j<4;j++){
    g.fillStyle=['#c5794d','#98513d','#356361','#163e41'][j];g.beginPath();g.moveTo(0,800)
    for(let x=0;x<790;x+=4)g.lineTo(x,502+j*76+Math.cos(x*.008+j*4+index)*58+Math.sin(x*.022+j)*16)
    g.lineTo(800,800);g.fill()
   }
   g.strokeStyle='#173e39';g.lineWidth=6
   for(let i=0;i<4;i++){let x=213+i*57,y=360+Math.sin(i)*40;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+15,y,x+23,y+12);g.quadraticCurveTo(x+30,y,x+47,y);g.stroke()}
   if(index===0){g.fillStyle='#412e22';g.fillRect(210,155,15,654);g.fillRect(543,155,15,654);g.fillRect(88,530,600,16)}
   g.restore();g.font='italic 48px Georgia';g.fillStyle='#723e29';g.fillText(caption,384,870)
  }else{
   g.fillStyle='#963f26';g.font='italic 62px Georgia';g.fillText(title,384,233)
   g.fillStyle='#402f28';g.font='40px Georgia';body.split('\n').forEach((line,i)=>g.fillText(line,384,352+i*64,580))
  }
  g.font='30px Georgia';g.fillText(String(index*2+(left?1:2)),384,974)
  let shade=g.createLinearGradient(left?768:0,0,left?630:138,0);shade.addColorStop(0,'#54290865');shade.addColorStop(1,'#592c0b00');g.fillStyle=shade;g.fillRect(0,0,768,1024)
 })
 paper.roughness=1;return paper
}
const pages=chapters.map((_,i)=>[sheetArt(i,true),sheetArt(i,false)])
parent=reading
const binding=group(0,-.108,-1.21,0,()=>{
 for(let s of [-1,1]){
  group(s*.168,0,0,-s*.055,()=>{
   b(0,0,-.05,.352,.478,.032,0x28584d,.013)
   b(0,0,-.019,.336,.451,.034,0xf2d2a1,.006)
   for(let i=0;i<5;i++)b(0,0,-.03+.006*i,.338,.453,.002,0xd6b68b)
  })
 }
 b(.089,-.226,-.027,.022,.112,.006,red).rotation.z=.07
})
binding.rotation.x=-.19
function paperSurface(back){
 const geo=new T.PlaneGeometry(.336,.45,36,1),sheet=new T.Mesh(geo,pages[0][0])
 if(back){const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i))}
 binding.add(sheet);return sheet
}
const leftSheet=paperSurface(true),rightSheet=paperSurface(false),turnPage=paperSurface(false),reversePage=paperSurface(true)
function bendPage(sheet,t,side=1){
 const p=sheet.geometry.attributes.position
 let x=0,z=0
 for(let i=0;i<=36;i++){
  const u=i/36,a=pi*t+.43*Math.sin(pi*t)*(1-2*u)
  if(i){x+=side*Math.cos(a)*.336/36;z+=Math.sin(a)*.336/36}
  const lift=.017*Math.sin(u*pi)+.018*u+.003
  for(let j=0;j<2;j++)p.setXYZ(i+j*37,x,(.5-j)*.45,z+lift)
 }
 p.needsUpdate=true;sheet.geometry.computeVertexNormals();sheet.geometry.computeBoundingSphere()
}
bendPage(leftSheet,1);bendPage(rightSheet,0)
for(const pair of pages)for(const p of pair)p.side=T.DoubleSide
// Pose de leitura derivada do FBX de David Fischer. As coordenadas são locais ao livro.
const handGeometry=new T.BufferGeometry()
handGeometry.setAttribute('position',new T.Float32BufferAttribute(handData.coords,3))
handGeometry.setIndex([...handData.idx,...handData.nailIdx])
handGeometry.addGroup(0,handData.idx.length,0)
handGeometry.addGroup(handData.idx.length,handData.nailIdx.length,1)
handGeometry.computeVertexNormals()
const skinMaterials=[0xd58a62,0xefb89f].map(color=>new T.MeshStandardMaterial({color,roughness:.72,side:T.DoubleSide}))
const hands=[]
parent=binding
for(let s of [-1,1]){
 const h=group(0,0,0,0,()=>{
  const hand=new T.Mesh(handGeometry,skinMaterials)
  hand.name=s<0?'Mão esquerda':'Mão direita';hand.scale.set(s*1.21,1.18,1.21);hand.position.set(-s*.082,.042,.009);parent.add(hand)
  rod([s*.434,-.55,.09],[s*.396,-.295,-.016],.062,0x29594e)
  for(let i=0;i<6;i++)rod([s*(.396+.001*i),-.267-i*.009,-.028+i*.004],[s*(.397+.001*i),-.276-i*.009,-.024+i*.004],.067,i%2?0x497b69:0x376657)
 })
 hands.push(h)
}
parent=world
let pageIndex=-1
function paginate(time){
 const index=Math.floor(time/10)%pages.length
 const phase=time%10,u=Math.min(1,phase/.98),t=u*u*(3-2*u),flipping=time>=10&&phase<.98
 hands.forEach((hand,i)=>{
 const release=flipping?Math.sin(t*pi)*(i?1-t:t):0
 hand.position.set((i?1:-1)*release*.038,0,release*.062)
 })
 const old=(index+pages.length-1)%pages.length
 leftSheet.material=pages[flipping?old:index][0];rightSheet.material=pages[index][1]
 turnPage.visible=reversePage.visible=flipping
 if(flipping){
  turnPage.material=pages[old][1];reversePage.material=pages[index][0]
  bendPage(turnPage,t);bendPage(reversePage,t)
  turnPage.material.side=T.FrontSide;reversePage.material.side=T.BackSide
  turnPage.position.z=.002;reversePage.position.z=.001
 }
 leftSheet.material.side=T.DoubleSide;rightSheet.material.side=T.DoubleSide
 pageIndex=index
}
function drawReading(){
 paginate(readingTime)
 reading.position.y=calmMotion.matches?0:.003*Math.sin(readingTime*1.52)
 readingCam.aspect=innerWidth/innerHeight;readingCam.position.z=Math.max(0,.96/readingCam.aspect-1.05)
 readingCam.updateProjectionMatrix()
 const clear=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth()
 indoors.value=0;renderer.render(reading,readingCam);indoors.value=1;renderer.autoClear=clear
}
