'use strict'
function table(x,z,w,d,h,c=oak){
 block(x,z,w,d);b(x,h-.04,z,w,.08,d,c,.035)
 for(let s of [-1,1])for(let t of [-1,1])rod([x+s*w*.4,0,z+t*d*.38],[x+s*w*.36,h-.06,z+t*d*.32],.036,wal)
}
const leafShapes=[]
function foliage(x,y,z,i){
 const k=i%3
 if(!leafShapes[k]){
  const geo=new T.PlaneGeometry(1,1,12,24),p=geo.attributes.position
  for(let j=0;j<p.count;j++){
   const u=p.getX(j)*2,v=.5+p.getY(j)
   const lobe=(1-.54*Math.pow(Math.abs(Math.sin(v*5*pi)),16)*Math.abs(u)**3)
   const width=Math.pow(Math.sin(pi*v),.68)*(.119-.035*v)*lobe
   p.setXYZ(j,u*width,(v-.39)*.39,.052*u*u-.105*(v-.47)**2+.012*Math.sin(v*6*pi)*u)
  }
  geo.computeVertexNormals()
  let mat=print(256,512,g=>{
   let grad=g.createLinearGradient(0,512,0,0)
   grad.addColorStop(0,['#194c38','#295f40','#356348'][k]);grad.addColorStop(1,['#61a46b','#98ba58','#b5c969'][k])
   g.fillStyle=grad;g.fillRect(0,0,256,512)
   g.strokeStyle='#e4e49787';g.lineWidth=3;g.beginPath();g.moveTo(128,512);g.lineTo(128,0);g.stroke()
   for(let s of [-1,1])for(let j=0;j<12;j++){
    g.lineWidth=1.4;g.beginPath();g.moveTo(128,j*46+46);g.quadraticCurveTo(128+64*s,j*46+25,128+128*s,j*46-40);g.stroke()
   }
  })
  mat.side=T.DoubleSide;leafShapes[k]={geo,mat}
 }
 return mesh(leafShapes[k].geo,leafShapes[k].mat,x,y,z)
}
function pot(x,y,z,size,name,text){
 let g=item(name,text,x,y,z,()=>{
 cy(0,.14,0,.16,.28,red,.75);cy(0,.265,0,.175,.05,0xf29566);cy(0,.296,0,.15,.01,wal)
 for(let i=0;i<17;i++){
 let a=i*2.4,r=.12+rand()*.23,h=.42+rand()*.53,u=Math.cos(a)*r,v=Math.sin(a)*r
 rod([0,.27,0],[u,h,v],.006,0x436249)
 let leaf=foliage(u,h,v,i);leaf.rotation.order='YXZ';leaf.rotation.set(.75,pi/2-a,0)
 }
 });g.scale.setScalar(size)
}
function book(x,y,z,c,title,note,a=0){
 item(title,note,x,y,z,()=>{
 b(0,.024,0,.18,.036,.244,iv,.004)
 for(let h of [.004,.046])b(0,h,0,.19,.008,.25,c,.003)
 b(-.093,.025,0,.009,.05,.25,c,.004)
 cy(0,.051,-.024,.044,.002,gold)
 for(let i=0;i<3;i++)b(0,.052,.05+i*.013,.11-i*.02,.002,.004,iv)
 },a)
}
function mug(x,y,z,c,name,note){
 item(name,note,x,y,z,()=>{
 cy(0,.05,0,.053,.1,c,.84);cy(0,.101,0,.048,.002,0x582e21);ring(.053,.057,0,.031,.008,c)
 ring(0,.102,0,.052,.003,iv).rotation.x=pi/2
 for(let i=0;i<12;i++)ball(.049*Math.cos(i*pi/6),.065,.049*Math.sin(i*pi/6),.009,.013,.009,iv)
 })
}
function lamp(x,y,z){
 item('Luz de leitura','A cúpula ainda tem a cor das tardes na casa da vó.',x,y,z,()=>{
 cy(0,.025,0,.13,.05,wal);cy(0,.22,0,.015,.4,gold);ball(0,.18,0,.14,.26,.14,sage)
 cy(0,.44,0,.125,.22,0xffdba0,1.48);cy(0,.34,0,.187,.014,red);ball(0,.55,0,.04,.04,.04,gold)
 })
}
function art(x,y,z,a,w,h,k=0){
 group(x,y,z,a,()=>{
 b(0,0,0,w,.001+h,.055,wal,.016)
 let mat=print(400,500,g=>{
 g.fillStyle='#fff4df';g.fillRect(0,0,400,500);g.beginPath();g.rect(29,30,342,440);g.clip()
 g.fillStyle=k?'#efb278':'#b6d4cf';g.fillRect(0,0,400,500)
 g.fillStyle=k?'#fff0b4':'#e55c38';g.beginPath();g.arc(245,152,79,0,pi*2);g.fill()
 for(let i=0;i<4;i++){g.fillStyle=['#e69858','#ae5137','#517d75','#213f41'][i];g.beginPath();g.arc(i%2?350:40,503+i*48,300,0,pi*2);g.fill()}
 })
 panel(0,0,.029,w-.06,h-.06,mat)
 })
}
function rug(x,z,w,d,c,woven=false){
 b(x,.014,z,w,.022,d,c,.01)
 // A estampa dos tapetes da sala e do quarto já está em arte.js.
 if(woven)return
 for(let s of [-1,1])for(let j=0;j<3;j++)b(x,.026,z+s*(d/2-.09-j*.048),w,.002,.016,iv)
 for(let i=-4;i<=4;i++){let q=b(x+i*w/10,.027,z,.12,.002,.12,iv);q.rotation.y=.785}
}
function shelves(x,z,a){
 group(x,0,z,a,()=>{
 for(let s of [-1,1])b(s*.58,1,0,.046,2,.38,wal)
 for(let i=0;i<=5;i++){
 b(0,i*.39+.03,0,1.2,.045,.38,oak)
 for(let j=0;j<9&&i<5;j++){
 let h=.19+rand()*.13,u=(i%2?-.48:0)+j*.061
 b(u,.055+i*.39+h/2,0,.055,h,.22,[red,iv,blue,sage,gold][(i+j)%5],.007);b(u,.1+i*.39,.112,.044,.01,.005,wal)
 }
 }
 pot(-.31,.835,0,.34,'Suculenta','Veio num envelope, junto com um cartão de aniversário.')
 })
 block(x,z,.4,1.2)
}
// Sala
rug(2.77,2.1,2.82,2.36,0xbe674a,true)
block(.72,2.58,1.1,2.35)
const sofa=group(0,0,.30,0,()=>{
b(.73,.25,2.28,1.04,.35,2.32,sage,.11);b(.3,.6,2.28,.31,.91,2.32,0x51766e,.12)
for(let s of [-1,1]){
 b(.75,.49,2.28+s*1.06,1.05,.47,.22,sage,.1)
 b(.83,.47,2.28+s*.47,.83,.21,.93,0x88a99a,.09)
 b(.51,.79,2.28+s*.47,.23,.62,.94,sage,.11).rotation.z=.16
 item(s<0?'Almofada de linho':'Almofada de açafrão','Duas capas costuradas com as sobras de uma cortina.',.79,.79,2.28+s*.65,()=>{b(0,0,0,.22,.47,.49,s<0?iv:gold,.106).rotation.z=.31;ball(.107,0,0,.025,.04,.04,wal)},s*.26)
}
})
shelves(.29,.77,pi/2);art(.105,1.78,2.42,pi/2,1.16,1.29)
table(2.52,2.12,1.18,.72,.49)
book(2.25,.49,2.07,blue,'Maré alta','Marquei a página com um bilhete de ônibus. Faz três verões.',-.23)
mug(2.88,.49,1.97,iv,'Café passado','O segredo do meu pai era uma pitada de canela.')
item('Um real','Saiu do bolso do casaco no primeiro dia de mudança.',2.76,.494,2.34,()=>{
 cy(0,0,0,.022,.004,gold);cy(0,0,0,.016,.0044,metal)
 for(let i=0;i<24;i++)cy(.019*Math.cos(i*pi/12),0,.019*Math.sin(i*pi/12),.00065,.0045,iv)
 b(0,.0024,0,.003,.0005,.019,iv);b(-.003,.0024,-.007,.008,.0005,.003,iv)
})
// O celular usa o mesmo modelo da pose no banheiro, montado em celular.js.

group(5.53,0,1.38,-pi/2,()=>{
 b(0,.31,0,1.88,.42,.58,wal,.038)
 for(let s of [-1,0,1]){b(.61*s,.32,.292,.58,.33,.025,oak,.012);b(.61*s,.39,.318,.17,.021,.025,dark)}
 item('Televisão','Aos domingos, a sala vira cinema. A sessão começa quando a pipoca fica pronta.',-.12,.52,-.09,()=>{
 b(0,.57,0,1.39,.82,.065,dark,.027)
 let screen=print(640,360,g=>{let grad=g.createLinearGradient(0,0,640,360);grad.addColorStop(0,'#455963');grad.addColorStop(1,'#111723');g.fillStyle=grad;g.fillRect(0,0,640,360);g.fillStyle='#ffffff0a';g.rotate(.35);g.fillRect(180,-200,120,600)})
 panel(0,.57,.034,1.34,.77,screen).name='Painel TV'
 for(let s of [-1,1])rod([s*.46,.2,0],[s*.53,.01,.105],.019,dark)
 })
 item('Videogame','O arquivo salvo ainda tem o nome que meu irmão inventou.',.72,.52,.04,()=>{
 b(0,.19,0,.132,.38,.23,iv,.021);b(0,.19,.11,.078,.36,.014,dark);b(0,.16,.12,.012,.21,.01,metal);ball(0,.311,.12,.028,.028,.01,sage)
 })
 item('Controle','O botão verde afundou na última corrida. Ganhei por pouco.',.32,.576,.18,()=>{
 b(0,0,0,.183,.066,.094,iv,.032)
 for(let s of [-1,1]){ball(s*.075,-.01,.04,.06,.073,.122,iv);cy(s*.033,.036,.023,.014,.014,dark)}
 for(let i=0;i<4;i++)cy(.056+.016*Math.cos(i*pi/2),.035,-.012+.016*Math.sin(i*pi/2),.007,.008,[gold,sage,red,blue][i])
 b(-.055,.035,-.012,.039,.009,.012,dark);b(-.055,.035,-.012,.012,.009,.039,dark)
 })
})
block(5.53,1.38,.58,1.88)
table(4.99,3.56,.78,.53,.73)
lamp(5.14,.73,3.54);book(4.81,.73,3.54,red,'Guia da cidade','Dezoito linhas de ônibus passam lá embaixo.')
// Cozinha e lavanderia
function cabinet(x,z,w,h,c){
 block(x,z,w,.72);b(x,h/2,z,w,h,.68,c,.025);b(x,h,z,w+.03,.06,.74,iv,.022)
 for(let i of [-1,1]){b(x+i*w*.25,h/2,z+.346,w*.48,h-.085,.034,c,.012);b(x+i*.07,h*.74,z+.38,.027,.15,.036,gold)}
}
function sink(x,z,h,side=1){
 b(x,h+.034,z,.64,.018,.45,metal,.009);b(x,h+.045,z,.55,.012,.36,blue,.005);cy(x,h+.054,z,.043,.01,dark)
 cy(x,h+.18,z-.25*side,.021,.34,metal);rod([x,h+.345,z-.25*side],[x,h+.345,z],.021,metal);cy(x,h+.31,z,.022,.09,metal)
}
for(let i=0;i<3;i++)cabinet(6.65+i*1.1,.47,1.09,.89,sage)
// Torneira alta com pescoço curvo e arejador.
b(7.75,.924,.5,.68,.018,.475,metal,.009)
b(7.75,.935,.5,.614,.012,.418,0x506c70,.005)
cy(7.75,.944,.5,.043,.009,dark)
const tapCurve=new T.CatmullRomCurve3([[.94,.25],[1.283,.25],[1.342,.267],[1.36,.326],[1.36,.444],[1.339,.491],[1.304,.50]].map(([y,z])=>new V(7.75,y,z)))
mesh(new T.TubeGeometry(tapCurve,52,.019,24,false),metal,0,0,0)
cy(7.75,1.302,.5,.022,.04,metal);cy(7.75,1.282,.5,.019,.005,dark)
cy(7.75,.958,.25,.036,.071,metal);rod([7.75,1,.25],[7.81,1,.25],.015,metal)
cy(7.81,1.043,.25,.007,.093,metal)
b(6.65,.51,.842,.91,.63,.05,dark,.023);b(6.65,.47,.87,.79,.42,.016,0x48545a);b(6.65,.74,.91,.76,.036,.06,metal)
for(let i=0;i<4;i++){let x=6.65+(i%2-.5)*.45,z=.48+(i<2?-.16:.16);cy(x,.93,z,.14,.021,dark);cy(x,.944,z,.105,.012,metal);cy(6.35+i*.2,.84,.88,.033,.047,metal).rotation.x=pi/2}
item('Caçarola','A primeira sopa que fiz aqui alimentou metade do andar.',6.425,.99,.64,()=>{
 cy(0,.085,0,.126,.17,red,.9);group(0,0,0,0,()=>{cy(0,.174,0,.134,.018,iv);ball(0,.195,0,.06,.036,.06,wal)}).name="Tampa";for(let s of [-1,1])b(.14*s,.12,0,.073,.03,.063,dark,.014)
})
item('Tábua de corte','Uma marca de faca para cada domingo.',8.64,.921,.48,()=>{b(0,.017,0,.44,.034,.34,oak,.016);b(.252,.017,0,.13,.034,.086,oak,.015)})
for(let i=0;i<3;i++)item(['Mexerica','Limão','Maçã'][i],['O cheiro atravessa a cozinha toda.','Da varanda da vizinha do 17.','Guardei a mais bonita para a viagem.'][i],8.46+i*.142,.924,.225,()=>{
 ball(0,.055,0,.115,.108,.115,[gold,0x90ac42,red][i]);cy(0,.113,0,.005,.04,wal);ball(.02,.123,0,.05,.012,.029,sage)
})
item('Colheres de pau','A menor era minha baqueta quando eu tinha seis anos.',9.16,.92,.39,()=>{
 cy(0,.094,0,.081,.188,blue,.88)
 for(let i of [-1,0,1]){rod([0,.1,0],[i*.09,.34,0],.011,oak);ball(i*.09,.35,0,.067,.106,.026,wal)}
})
block(6.59,3.47,.94,.93)
group(6.59,0,3.47,pi,()=>{group(-6.59,0,-1.52,0,()=>{
for(let [y,h] of [[1.76,.65]]){
 b(6.59,y,1.52,.94,h,.88,iv,.06);b(6.59,y,1.96,.91,h-.02,.09,0xd6e5da,.044);b(6.92,y,2.035,.036,h*.55,.056,metal,.017)
}
item('Ímã de geladeira','Uma montanha de barro da primeira viagem sozinho.',6.5,1.76,2.02,()=>{ball(0,0,0,.14,.14,.036,gold);cy(0,-.01,.018,.003,.092,sage,19)})
})})
for(let x of [8.43,9.03]){
 b(x,1.88,3.7,.58,.79,.44,oak,.016);b(x,1.61,3.462,.18,.03,.046,wal)
}
table(8.68,3.55,1.26,.66,.83)
mug(8.38,.83,3.47,red,'Chá de hibisco','Esfriou enquanto eu acompanhava os aviões.')
pot(9,.83,3.55,.56,'Manjericão','Bastaram água e uma janela virada para o sol.')
cabinet(10.28,.55,1.22,.9,iv);sink(10.28,.56,.9)
block(11.39,.61,.91,1.04)
for(let i=0;i<2;i++)item(i?'Amaciante':'Sabão líquido','Roupa limpa e janela aberta. É assim que sei que é sábado.',11.25+i*.25,1.06,.65,()=>{
 cy(0,.138,0,.089,.276,i?sage:blue,.92);ball(0,.269,0,.177,.114,.177,i?sage:blue);cy(0,.337,0,.046,.052,red);cy(0,.14,0,.09,.117,iv)
})
block(11.51,3.24,.64,.64)
item('Cesto de palha','Comprei na feira antes de ter máquina de lavar.',11.51,0,3.24,()=>{
 cy(0,.32,0,.32,.64,oak,.8)
 for(let i=0;i<15;i++)ring(0,.04+i*.042,0,.26+i*.0044,.011,wal).rotation.x=pi/2
 ball(0,.64,0,.59,.21,.58,iv).name='Roupa'
})
rod([10,2.2,1.52],[11.9,2.2,1.52],.012,metal)
for(let i=0;i<3;i++)item(['Pano de prato','Toalha de rosto','Fronha'][i],'Lá fora venta tanto que tudo seca antes do almoço.',10.32+i*.55,2.2,1.52,()=>{
 b(0,-.35,0,.44,.73,.046,[iv,sage,gold][i],.021)
 for(let s of [-1,1])b(.16*s,0,0,.026,.1,.06,wal)
 b(0,-.65,0,.44,.021,.049,red)
})
// Escritório
table(2.14,8.4,2.5,.87,.78)
art(.11,1.65,7.3,pi/2,1.32,1.58,1)
shelves(4.16,7,-pi/2)
group(2.14,.78,8.4,pi,()=>{
 item('Monitor','O papel de parede é uma foto da serra vista do trem.',0,0,-.16,()=>{
 b(0,.014,0,.36,.028,.22,metal,.012);b(0,.18,0,.09,.35,.05,metal);b(0,.45,0,.84,.48,.065,dark,.026)
 b(0,.45,.034,.8,.44,.008,blue);ball(.16,.516,.04,.17,.17,.012,gold)
 for(let i=0;i<3;i++)ball(i*.2-.21,.32,.045+i*.007,.37,.16+i*.026,.008,[sage,metal,0x295758][i])
 })
 item('Teclado','A tecla de espaço faz um som diferente desde que derrubei café.',0,0,.229,()=>{
 b(0,.015,0,.48,.03,.164,dark,.011)
 for(let j=0;j<5;j++)for(let i=0;i<15;i++)if(j!==4||i<4||i>10)b((i-7)*.031,.035,0.03*(j-2),.027,.013,.025,j?iv:sage,.004)
 b(0,.034,.06,.21,.013,.025,gold,.005)
 })
 item('Mouse','Meu companheiro de tantas madrugadas desenhando plantas.',.42,0,.22,()=>{ball(0,.029,0,.084,.058,.13,iv);ball(0,.054,-.023,.014,.018,.033,dark)})
 item('Lápis de cor','Verde para as janelas. Terracota para os telhados.',-.55,0,.1,()=>{
 cy(0,.066,0,.059,.132,red)
 for(let i=0;i<8;i++){let x=rand()*.07-.035,z=rand()*.07-.035,h=.17+rand()*.084;cy(x,h/2,z,.008,h,[blue,gold,sage,red][i%4]);cy(x,h+.012,z,.0008,.024,oak,10)}
 })
 lamp(-.99,0,-.1)
 for(let i=0;i<3;i++)book(.84,i*.05,0,[wal,sage,blue][i],['Arquivo de plantas','Caderno de esboços','Diário de obra'][i],['Ainda tenho o desenho da primeira casa.','Quase todas as páginas têm um gato no canto.','Dia 42. Hoje entraram as janelas.'][i],i*.16)
})
block(2.21,7.22,.64,.64);cy(2.21,.26,7.22,.057,.52,metal)
b(2.21,.53,7.22,.62,.14,.56,red,.068);b(2.21,.85,6.97,.59,.62,.11,red,.054)
for(let i=0;i<5;i++)rod([2.21,.13,7.22],[2.21+.365*Math.sin(i*1.257),.048,7.22+.365*Math.cos(i*1.257)],.031,dark)
pot(.74,0,6.06,1.5,'Folhagem','Tem uma folha nova a cada projeto que termino.');block(.74,6.06,.46,.46)
// Dormitório
rug(6.22,7.38,3.03,2.79,0x537878,true)
block(6.27,7.8,1.92,2.21)
b(6.27,.245,7.8,1.92,.36,2.21,wal,.064);b(6.27,.77,8.8,2.01,1.31,.17,oak,.074)
b(6.27,.54,7.76,1.86,.32,2.08,iv,.129);b(6.27,.664,7.39,1.95,.27,1.54,0x99b9aa,.126)
b(6.27,.798,7.94,1.91,.13,.36,iv,.064)
for(let i=0;i<8;i++)b(6.27,.794,6.89+i*.038,1.84,.024,.036,i%3?red:gold,.011)
for(let s of [-1,1])item(s<0?'Travesseiro de penas':'Travesseiro de algodão','Este lado da cama recebe a primeira luz.',6.27+s*.447,.826,8.43,()=>{b(0,0,0,.82,.245,.49,white,.118).rotation.x=-.14})
table(7.7,8.49,.68,.67,.59);lamp(7.81,.59,8.58)
item('Despertador','Hoje eu deixei os sinos descansarem.',7.54,.71,8.34,()=>{
 cy(0,0,0,.102,.065,red).rotation.x=pi/2;cy(0,0,-.035,.088,.008,iv).rotation.x=pi/2
 for(let i=0;i<12;i++)ball(.074*Math.cos(i*pi/6),.074*Math.sin(i*pi/6),-.04,.008,.008,.008,dark)
 rod([0,0,-.044],[.042,-.02,-.044],.006,dark);rod([0,0,-.044],[-.062,-.019,-.044],.004,dark)
 for(let s of [-1,1]){ball(s*.069,.093,0,.088,.06,.067,gold);cy(s*.055,-.096,0,.009,.05,wal)}
})
art(6.28,2,8.9,pi,1.02,.91,1)
block(8.56,6.56,.7,2.42)
group(8.56,0,6.56,-pi/2,()=>{
 b(0,1.19,-.28,2.36,2.38,.07,wal)
 for(let i of [-1,0,1])b(i*1.18,1.19,0,.065,2.38,.68,oak)
 for(let h of [.11,2.34])b(0,h,0,2.4,.1,.68,oak)
 b(.59,1.22,.336,1.11,2.21,.054,oak,.021);b(.19,1.24,.39,.03,.4,.049,gold)
 rod([-1.18,2,.05],[0,2,.05],.021,metal)
 for(let i=0;i<3;i++)item('Cabide de cedro','O perfume da madeira ficou em todas as camisas.',-.94+i*.36,1.84,.05,()=>{
 ring(0,.135,0,.044,.007,metal);cy(0,.064,0,.008,.09,metal)
 for(let s of [-1,1])rod([0,.028,0],[s*.206,-.09,0],.016,oak)
 rod([-.206,-.09,0],[.206,-.09,0],.011,oak)
 },.95)
 for(let i=0;i<4;i++)b(-.6,.23+i*.14,.04,.71,.14,.49,[blue,iv,gold,sage][i],.062)
})
// Banheiro
cabinet(9.94,8.48,1.47,.88,sage)
b(9.94,.61,8.133,1.42,.49,.046,sage)
for(let s of [-1,1])b(9.94+s*.076,.66,8.09,.03,.154,.04,gold)
sink(9.94,8.44,.88,-1)
cy(9.94,1.78,8.87,.49,.076,0xa7c6ce).rotation.x=pi/2;ring(9.94,1.78,8.82,.49,.029,gold)
item('Sabonete de lavanda','Trouxe da pousada da serra. Ainda perfuma a gaveta.',9.45,.933,8.39,()=>{ball(0,0,0,.21,.041,.147,iv);b(0,.043,0,.14,.058,.1,0xb39abb,.028)})
item('Porta-escovas','Um copo que lascou e ganhou outra função.',10.46,.91,8.49,()=>{
 cy(0,.067,0,.056,.134,iv,.86);for(let s of [-1,1]){b(.022*s,.146,0,.014,.23,.018,s<0?sage:red);b(.022*s,.25,-.012,.016,.04,.018,iv)}
})
block(9.51,6.29,.78,.55);
const toilet=group(0,0,0,0,()=>{
b(9.28,.55,6.29,.29,.83,.51,white,.066);cy(9.28,.973,6.29,.043,.019,metal)
cy(9.62,.21,6.29,.19,.42,iv,.72);ball(9.62,.407,6.29,.68,.244,.48,white);ball(9.62,.522,6.29,.63,.065,.47,iv)
})
item('Papel higiênico','O último rolo. Preciso anotar na lista.',9.19,.785,6.93,()=>{cy(0,0,0,.089,.124,iv).rotation.x=pi/2;cy(0,0,0,.026,.126,oak).rotation.x=pi/2})
b(11.34,.035,8.23,1.16,.06,1.33,iv)
block(10.79,8.35,.046,1.1)
b(10.79,1.12,8.35,.026,2.19,1.1,new T.MeshStandardMaterial({color:0x8bd5ce,opacity:.27,transparent:true}))
for(let z of [7.8,8.88])cy(10.79,1.12,z,.021,2.23,metal)
cy(11.44,1.49,8.86,.023,1.49,metal);rod([11.44,2.23,8.86],[11.44,2.23,8.29],.025,metal);cy(11.44,2.19,8.29,.167,.064,metal);cy(11.44,.075,8.29,.081,.01,metal)
b(11.81,1.13,8.05,.22,.046,.63,oak)
item('Xampu de alecrim','A mesma fragrância do jardim da minha mãe.',11.78,1.16,8,()=>{cy(0,.12,0,.062,.24,sage);cy(0,.25,0,.041,.036,wal);cy(0,.12,0,.063,.096,iv)})
rug(10.16,7.57,1.04,.55,0x567e86)
// Corredor
for(let x of [1,5.2,8.76])art(x,1.59,4.103,0,.71,.89,x>4)
for(let x of [1.5,5.8,10.6]){cy(x,2.72,4.61,.215,.129,oak);cy(x,2.646,4.61,.19,.026,iv)}
// Agrupar módulos urbanos e objetos repetidos para reduzir chamadas de desenho.
function batch(root){
 const sets=new Map()
 for(let m of root.children)if(m.isMesh&&!m.isInstancedMesh&&!m.material.transparent){
 let key=[m.geometry.uuid,m.material.uuid,m.castShadow].join()
 if(!sets.has(key))sets.set(key,[])
 sets.get(key).push(m)
 }
 for(let list of sets.values())if(list.length>3){
 let m=list[0],inst=new T.InstancedMesh(m.geometry,m.material,list.length)
 inst.castShadow=m.castShadow;inst.receiveShadow=m.receiveShadow
 list.forEach((o,i)=>{o.updateMatrix();inst.setMatrixAt(i,o.matrix);root.remove(o)})
 root.add(inst)
 }
}
batch(world)

// Luz indireta e recorte solar, calculados em coordenadas do apartamento.
const indoors={value:1},windowRay={value:new T.Vector2()},shaft={value:new V()},lamps={value:0}
for(const mat of mats.values())if(mat.isMeshStandardMaterial){
 mat.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{indoors,windowRay,shaft,lamps})
 shader.vertexShader='varying vec3 housePos;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 vec4 hp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 hp=instanceMatrix*hp;
 #endif
 housePos=(modelMatrix*hp).xyz;
 #include <project_vertex>`)
 shader.fragmentShader=`varying vec3 housePos;
 uniform float indoors,lamps;
 uniform vec2 windowRay;
 uniform vec3 shaft;
 float pool(vec3 delta,float falloff){
  return 1./(1.+dot(delta,delta)*falloff);
 }
 `+shader.fragmentShader.replace('#include <opaque_fragment>',`
 if(indoors>.5 && housePos.z>-.11){
 vec3 p=housePos;
 float windowX=p.x+p.z*windowRay.x;
 float windowY=p.y+p.z*windowRay.y;
 float sunlight=smoothstep(.56,.69,windowX)*(1.-smoothstep(5.32,5.48,windowX))*smoothstep(.36,.48,windowY)*(1.-smoothstep(2.44,2.58,windowY));
 sunlight*=smoothstep(.005,.075,min(abs(windowX-2.2),abs(windowX-3.8)));
 float sky=1.-smoothstep(.0,4.,p.z);
 float edge=min(min(p.x,20.-p.x),min(9.-p.z,p.z));
 float shade=.65+.28*sky+.14*smoothstep(0.,1.9,p.y);
 float wash=smoothstep(5.1,6.2,p.z)*(1.-smoothstep(8.1,9.,p.z));
 shade+=wash*(.25+.19*sin(p.x*2.));
 float morning=smoothstep(6.,6.4,windowX)*(1.-smoothstep(11.4,12.,windowX))*smoothstep(1.14,1.28,windowY)*(1.-smoothstep(2.44,2.62,windowY));
 morning*=smoothstep(.0,.06,abs(windowX-9.5)-.19);
 sunlight=(sunlight+morning*.84)*(1.-smoothstep(3.75,4.1,p.z));
 float wallEdge=abs(p.z-4.6);
 shade*=1.-.17*exp(-8.*abs(wallEdge-.54))*(1.-smoothstep(11.,12.,p.x));
 if(p.x>12.)shade=.73+.32*exp(-2.*abs(p.z-4.6))+.12*cos((p.x-13.)*3.);
 float grit=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.545);
 shade+=.022*(grit-.5);
 shade*=.74+.26*smoothstep(.0,.51,edge);
 shade*=1.-.24*smoothstep(2.36,2.81,p.y);
 outgoingLight*=vec3(.95,.99,1.04)*shade;
 float facing=.45+.55*max(0.,dot(normal,normalize(mat3(viewMatrix)*vec3(windowRay,-1.))));
 outgoingLight+=diffuseColor.rgb*sunlight*shaft*(.55+facing*.53);
 if(lamps>.001){
  // É possível manter pontos de luz por ambiente sem dezenas de luzes por malha.
  float warmth=.0;
  if(p.z<4.){
   warmth=2.4*pool(p-vec3(5.14,1.16,3.54),4.)+1.45*pool(p-vec3(7.69,2.16,1.53),1.3);
   warmth+=.62*pool(p-vec3(10.84,2.35,2.3),.87);
  }else if(p.z>5.2 && p.x<12.){
   warmth=2.1*pool(p-vec3(7.81,1.03,8.58),4.)+2.2*pool(p-vec3(3.13,1.22,8.5),4.);
   warmth+=1.55*pool(p-vec3(6.33,2.15,6.6),.98)+1.5*pool(p-vec3(2.22,2.16,7.11),1.1);
   warmth+=1.3*pool(p-vec3(9.94,1.81,8.7),.78);
  }else warmth=.54+.19*cos((p.x-1.5)*1.43);
  outgoingLight+=diffuseColor.rgb*lamps*warmth*vec3(1.,.51,.215);
 }

 }
 #include <opaque_fragment>`)
 }
}
const contact=print(128,128,g=>{
 let grad=g.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'#30190ee0');grad.addColorStop(.58,'#351e1370');grad.addColorStop(1,'#39251900')
 g.fillStyle=grad;g.fillRect(0,0,128,128)
})
contact.transparent=true;contact.depthWrite=false;contact.opacity=.63
casts=false
for(let [l,r,t,u] of blocks){
 if(r-l<.2||u-t<.2)continue
 panel((l+r)/2,.029,(t+u)/2,(r-l)*1.66+.34,(u-t)*1.58+.29,contact).rotation.x=-pi/2
}
world.updateMatrixWorld(true)
for(let g of items){
 const bounds=new T.Box3().setFromObject(g),p=bounds.getCenter(new V()),dim=bounds.getSize(new V())
 if(bounds.min.y<.05||dim.y>.72||bounds.min.y>1.2)continue
 let shadow=panel(p.x,bounds.min.y+.001,p.z,dim.x*1.64,dim.z*1.64,contact)
 shadow.rotation.x=-pi/2;shadow.raycast=()=>{}
}
const birds=[]
for(let i=0;i<6;i++){
 let g=group(-17+i*1.4,2+Math.sin(i)*.85,-12-i*.93,0,()=>{
 for(let s of [-1,1])ball(s*.15,0,0,.34,.042,.096,dark).rotation.z=s*.32
 })
 birds.push(g)
}
