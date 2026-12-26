'use strict'
// O português permanece como idioma de origem e como identificador interno.
const idioma=(()=>{
 const storage='ap18-idioma'
 let lang='en'
 try{const saved=localStorage.getItem(storage);if(saved==='en'||saved==='pt-BR')lang=saved}catch{}
 try{if(sessionStorage.getItem(storage)==='en')lang='en';else if(sessionStorage.getItem(storage)==='pt-BR')lang='pt-BR'}catch{}
 const pairs=`Escadas|Stairs
Entre a pé com as portas abertas|Walk in when the doors open
Clique no título ou use 1 e 2. Troque de página com ← e →.|Click a title or press 1 or 2. Turn pages with ← and →.
Anterior|Previous
Próxima|Next
de|of
Aguarde nas marcas junto às portas|Wait at the door markings
Chamar cabine|Call elevator
Mirante panorâmico|Observation deck
Subir ao mirante|Go up to the observation deck
Voltar ao térreo|Return to ground floor
Subindo|Going up
Descendo|Going down
Abrindo|Opening
Café do mirante|Observation café
Restaurante|Restaurant
Térreo|Ground floor
Fechar|Close
Metrô|Metro
Linha Palmeiras|Palmeiras Line
Guichê|Ticket desk
Acesso livre|Free access
Passe pela catraca ou pelo acesso livre. Siga as placas até a escada rolante para a plataforma.|Use a turnstile or the free access lane. Follow the signs to the down escalator.
Catraca|Turnstile
Escada rolante|Escalator
Plataforma|Platform
Rua|Street
Mezanino|Mezzanine
Via|Track
Destino|Destination
Próximo trem|Next train
Embarque|Boarding
Embarcar|Board
Desembarque|Alighting
Desembarcar|Get off
Manobra|Turnback
Troca de cabine|Changing ends
Via em espera|Holding
Fechando|Closing
Acelerando|Accelerating
Freando|Braking
Em viagem|In transit
Próxima parada|Next stop
Fim da linha|End of the line
Saída|Exit
Transporte|Transit
Biblioteca|Library
Clássicos|Classics
Contos de Aurora|Aurora stories
Começar a ler|Start reading
Continuar leitura|Continue reading
Última página|Last page
Índice de capítulos|Table of contents
Ir à página|Go to page
Aumentar fonte|Increase font size
Diminuir fonte|Decrease font size
Abrir leitor|Open e-reader
Sentar|Sit
Inglês|English
Português|Portuguese
Página|Page
Fonte|Font size
Progresso só nesta sessão|Progress saved for this session only
Na cidade, o idioma muda sem reiniciar.|In the city, you can change the language without restarting.
Apartamento|Apartment
Apartamento 18|Apartment 18
Uma manhã sem pressa.|A slow morning.
Jogar|Play
Opções|Options
Mapa|Map
Escolher andar|Choose floor
Encerrar|End session
Ambiente anterior|Previous room
Próximo ambiente|Next room
Pausar|Pause
Retomar|Resume
Voltar|Back
Áudio|Audio
Câmera|Camera
Teclas|Keys
Idioma|Language
Volume geral|Master volume
Música|Music
Efeitos|Effects
Sensibilidade|Sensitivity
Reduzir movimento|Reduce motion
Restaurar teclas|Reset keys
Português (Brasil)|Português (Brasil)
English|English
A troca de idioma reinicia a sessão.|Changing language restarts the session.
18º andar|18th floor
Carregando o apartamento…|Loading the apartment…
Arraste para girar　 /　 Roda para ampliar　 /　 E para voltar|Drag to rotate　 /　 Scroll to zoom　 /　 E to return
Até a|See you
próxima.|next time.
A cidade já acordou.|The city is awake.
Voltar para casa|Return home
Continuar　→|Continue　→
Clique para retomar o controle do mouse|Click to recapture the mouse
WASD · andar　 Mouse · olhar　 E · interagir　 T · relógio　 Shift · correr　 Esc · menu|WASD · move　 Mouse · look　 E · interact　 T · watch　 Shift · run　 Esc · menu
W　·　Levantar|W　·　Stand up
Avançar|Forward
Recuar|Backward
Esquerda|Left
Direita|Right
Correr|Run
Interagir|Interact
Examinar|Inspect
Ver horas|Check watch
Reiniciar jogo|Restart game
Soltar peça|Drop piece
Espaço|Space
Shift dir.|Right Shift
Pressione uma tecla ou Esc para cancelar.|Press a key or Esc to cancel.
Use uma letra, número, seta, Shift ou espaço.|Use a letter, number, arrow, Shift or space.
. Escolha outra.|. Choose another.
Sala|Living room
Cozinha|Kitchen
Quarto|Bedroom
Escritório|Office
Dormitório|Bedroom
Lavanderia|Laundry room
Banheiro|Bathroom
Corredor|Hallway
Elevador|Elevator
Hall · 18º andar|Hall · 18th floor
Luz de leitura|Reading lamp
A cúpula ainda tem a cor das tardes na casa da vó.|The shade still has the color of afternoons at Grandma's.
Suculenta|Succulent
Veio num envelope, junto com um cartão de aniversário.|It came in an envelope with a birthday card.
Almofada de linho|Linen cushion
Almofada de açafrão|Saffron cushion
Duas capas costuradas com as sobras de uma cortina.|Two covers sewn from leftover curtain fabric.
Maré alta|High tide
Marquei a página com um bilhete de ônibus. Faz três verões.|I marked the page with a bus ticket. Three summers ago.
Café passado|Freshly brewed coffee
O segredo do meu pai era uma pitada de canela.|My father's secret was a pinch of cinnamon.
Um real|One real
Saiu do bolso do casaco no primeiro dia de mudança.|It fell out of my coat pocket on moving day.
Televisão|Television
Painel TV|TV screen
Aos domingos, a sala vira cinema. A sessão começa quando a pipoca fica pronta.|On Sundays, the living room becomes a cinema. The show starts when the popcorn is ready.
Videogame|Game console
O arquivo salvo ainda tem o nome que meu irmão inventou.|The save file still has the name my brother came up with.
Controle|Controller
O botão verde afundou na última corrida. Ganhei por pouco.|The green button stuck during the last race. I barely won.
Guia da cidade|City guide
Dezoito linhas de ônibus passam lá embaixo.|Eighteen bus routes pass down there.
Caçarola|Pot
A primeira sopa que fiz aqui alimentou metade do andar.|The first soup I made here fed half the floor.
Tábua de corte|Cutting board
Uma marca de faca para cada domingo.|A knife mark for every Sunday.
Mexerica|Tangerine
Limão|Lemon
Maçã|Apple
O cheiro atravessa a cozinha toda.|The scent fills the whole kitchen.
Da varanda da vizinha do 17.|From the balcony of my neighbor in 17.
Guardei a mais bonita para a viagem.|I saved the prettiest one for the trip.
Colheres de pau|Wooden spoons
A menor era minha baqueta quando eu tinha seis anos.|The smallest was my drumstick when I was six.
Ímã de geladeira|Fridge magnet
Uma montanha de barro da primeira viagem sozinho.|A clay mountain from my first solo trip.
Chá de hibisco|Hibiscus tea
Esfriou enquanto eu acompanhava os aviões.|It went cold while I watched the planes.
Manjericão|Basil
Bastaram água e uma janela virada para o sol.|All it needed was water and a sunny window.
Amaciante|Fabric softener
Sabão líquido|Liquid detergent
Roupa limpa e janela aberta. É assim que sei que é sábado.|Clean clothes and an open window. That's how I know it's Saturday.
Cesto de palha|Wicker basket
Comprei na feira antes de ter máquina de lavar.|I bought it at the market before I had a washing machine.
Pano de prato|Dish towel
Toalha de rosto|Hand towel
Fronha|Pillowcase
Lá fora venta tanto que tudo seca antes do almoço.|It's so windy outside that everything dries before lunch.
Monitor|Monitor
O papel de parede é uma foto da serra vista do trem.|The wallpaper is a photo of the mountains from the train.
Teclado|Keyboard
A tecla de espaço faz um som diferente desde que derrubei café.|The space bar has sounded different since I spilled coffee.
Mouse|Mouse
Meu companheiro de tantas madrugadas desenhando plantas.|My companion through so many nights drawing floor plans.
Lápis de cor|Colored pencils
Verde para as janelas. Terracota para os telhados.|Green for the windows. Terracotta for the roofs.
Arquivo de plantas|Floor plan archive
Caderno de esboços|Sketchbook
Diário de obra|Construction journal
Ainda tenho o desenho da primeira casa.|I still have the drawing of the first house.
Quase todas as páginas têm um gato no canto.|Almost every page has a cat in the corner.
Dia 42. Hoje entraram as janelas.|Day 42. The windows went in today.
Folhagem|Foliage
Tem uma folha nova a cada projeto que termino.|A new leaf appears with every project I finish.
Travesseiro de penas|Feather pillow
Travesseiro de algodão|Cotton pillow
Este lado da cama recebe a primeira luz.|This side of the bed catches the first light.
Despertador|Alarm clock
Hoje eu deixei os sinos descansarem.|I let the bells rest today.
Cabide de cedro|Cedar hanger
O perfume da madeira ficou em todas as camisas.|The scent of the wood lingered in every shirt.
Sabonete de lavanda|Lavender soap
Trouxe da pousada da serra. Ainda perfuma a gaveta.|I brought it from the mountain inn. It still scents the drawer.
Porta-escovas|Toothbrush holder
Um copo que lascou e ganhou outra função.|A chipped cup found a new purpose.
Papel higiênico|Toilet paper
O último rolo. Preciso anotar na lista.|The last roll. I need to add it to the list.
Xampu de alecrim|Rosemary shampoo
A mesma fragrância do jardim da minha mãe.|The same scent as my mother's garden.
Sofá|Sofa
Porta do apartamento|Apartment door
Botão do elevador|Elevator button
Sentar e ler|Sit and read
Dê um passo para trás|Step back
Fechar porta|Close door
Abrir porta|Open door
Entre na cabine|Enter the elevator
Chamar elevador|Call elevator
Abertura cancelada|Opening canceled
Pegar controle da TV|Pick up TV remote
Segure E por 3 s · Jogar|Hold E for 3 s · Play
Continue segurando E|Keep holding E
Controle da TV|TV remote
Serra do Sol|Sunlit Mountains
Jardim de corais|Coral Garden
Jazz na varanda|Jazz on the Balcony
Órbita|Orbit
na varanda|on the Balcony
P O N T O S|S C O R E
P R Ó X I M A|N E X T
L I N H A S|L I N E S
Fim da rodada|Game over
Jogar novamente|Play again
Mover|Move
Girar|Rotate
Descer|Drop
Soltar|Hard drop
Sair|Exit
TV desligada|TV off
Lavagem concluída|Wash complete
Levantar|Stand up
Geladeira|Refrigerator
Carne|Meat
Legumes|Vegetables
Faca|Knife
Fogão|Stove
Lavadora|Washing machine
Fogo baixo · cozinhando|Low heat · cooking
Lavar o prato|Wash plate
Fechar geladeira|Close refrigerator
Abrir geladeira|Open refrigerator
Faca · prepare os ingredientes na tábua|Knife · prepare ingredients on the board
Recolher os pedaços|Collect pieces
Cozinhar no fogão|Cook on stove
Fogão · use os ingredientes da geladeira|Stove · use ingredients from the fridge
Refeição ao lado|Meal is beside the stove
Dê um passo para trás para mover a porta|Step back to move the door
Afaste-se um pouco da porta|Move away from the door
Lave o prato na pia|Wash the plate in the sink
A refeição está servida|Your meal is served
Termine o preparo em andamento|Finish the current preparation
Use a geladeira e a tábua primeiro|Use the fridge and cutting board first
Prato na pia|Plate in the sink
Louça limpa|Dish clean
Refeição servida ao lado do fogão|Meal served beside the stove
Dê espaço para a porta fechar|Leave room for the door to close
Escolha carne ou legumes com E|Choose meat or vegetables with E
leve à tábua|take to the board
Colocar|Place
Mire a faca e pressione E|Aim at the knife and press E
Leve os pedaços ao fogão|Take the pieces to the stove
Pedaços prontos · use o fogão|Pieces ready · use the stove
Cozinhando|Cooking
Sopa de legumes|Vegetable soup
Macarrão com carne|Pasta with meat
O cheiro da horta da minha avó.|The scent of my grandmother's vegetable garden.
Guardei as folhas menores de manjericão para o final.|I saved the smaller basil leaves for last.
Roupas guardadas · cesto disponível|Clothes stored · basket available
Pegue roupas no cesto central|Pick up clothes from the center basket
Devolva as roupas ao cesto|Return the clothes to the basket
Pegue roupas no cesto atrás de você|Pick up clothes from the basket behind you
Guarde as roupas limpas no cesto|Put the clean clothes in the basket
Pegar roupas|Pick up clothes
Devolver roupas|Put clothes back
Guardar roupas limpas|Store clean clothes
Examinar o cesto|Inspect basket
Lavadora · pegue roupas no cesto|Washing machine · get clothes from the basket
Colocar roupas|Load clothes
Iniciar lavagem|Start wash
Observar lavagem|Watch wash
Retirar roupas limpas|Remove clean clothes
Lavadora vazia|Washing machine empty
Roupas sujas · leve à lavadora|Dirty clothes · take to washer
Roupas limpas · guarde no cesto|Clean clothes · put in basket
Lavagem concluída · retire as roupas|Wash complete · remove clothes
Pressione E na lavadora para começar|Press E on the washer to start
Enchendo|Filling
Lavando|Washing
Drenando|Draining
Centrifugando|Spinning
Finalizando|Finishing
PRONTA|READY
INICIAR|START
Vaso sanitário|Toilet
Sentar e usar o celular|Sit and use phone
Clique em ‹ Início para voltar|Click ‹ Home to go back
Clique em um aplicativo　 /　 E ou W · Levantar|Click an app　 /　 E or W · Stand up
Celular|Phone
“Cheguei bem. Daqui também dá pra ver a sua janela.”|“I got here safely. I can see your window from here too.”
Mural|Wall
Calculadora|Calculator
Bitcoin|Bitcoin
Mesa|Table
Chat|Chat
Sem conexão|Offline
Em cache · até 1 min|Cached · up to 1 min
Resposta inválida|Invalid response
Consulta indisponível|Quote unavailable
Consultando…|Fetching…
Conectado|Connected
Divisão por zero|Division by zero
Fora do limite|Out of range
Estou bem. E você?|I'm well. How about you?
Também estou bem. Passei pela nossa antiga cafeteria.|I'm well too. I walked past our old café.
Hoje foi um dia tranquilo.|It's been a quiet day.
Que bom. Ainda toma café na varanda de manhã?|That's good. Do you still have coffee on the balcony in the morning?
Prefiro deixar quieto.|I'd rather leave it here.
Tudo bem. Vou respeitar seu espaço. Cuide-se.|That's okay. I'll respect your space. Take care.
Ainda tem a mesa da janela?|Is the table by the window still there?
Tem, sim. Agora tem um pé de manjericão nela.|It is. There's a basil plant on it now.
Que bom lembrar de lá.|It's nice to remember that place.
Também sorri quando vi. Que seu dia seja leve.|I smiled when I saw it too. Have a gentle day.
Prefiro parar por aqui.|I'd rather stop here.
Claro. Fique bem.|Of course. Take care.
Sim, com os passarinhos.|Yes, with the little birds.
Eram os melhores vizinhos. Bom café amanhã!|They were the best neighbors. Enjoy your coffee tomorrow!
Hoje eu prefiro chá.|I prefer tea today.
Então aproveite o chá. Foi bom falar com você.|Enjoy your tea then. It was nice talking to you.
Vou voltar ao meu dia.|I'll get back to my day.
Tudo bem. Até mais.|Okay. See you.
Oi. Lembrei de você hoje. Como você está?|Hey. I thought of you today. How are you?
Oi. Lembrei de você hoje.|Hey. I thought of you today.
Clique para abrir|Click to open
Sol na varanda. Café passado.|Sun on the balcony. Fresh coffee.
A serra apareceu depois da chuva.|The mountains came into view after the rain.
Hoje tem feira na praça.|Market day in the square.
Primeira luz na enseada.|First light over the cove.
Bowl da casa|House bowl
Massa fresca|Fresh pasta
Salada da horta|Garden salad
Sopa de abóbora|Pumpkin soup
Nenhuma mensagem|No messages
As novas conversas aparecem aqui.|New conversations appear here.
Conversa encerrada|Conversation ended
Escolha uma resposta|Choose a reply
Role para ver mais|Scroll for more
Leituras desta sessão|Session readings
Cotação indisponível|Quote unavailable
Última consulta|Last query
Fonte  ·  CoinLore|Source  ·  CoinLore
Nenhuma leitura recebida|No readings received
Desatualizado|Stale
Em conexão|Connecting
Atualizar|Refresh
Simulação · sem cobrança|Simulation · no charge
Pedido simulado|Order simulated
Nenhuma entrega real.|No real delivery.
Novo pedido|New order
Ver cesta (|View basket (
Cardápio|Menu
Cesta|Basket
Simular pedido|Simulate order
Cesta vazia|Empty basket
‹  Início|‹  Home
Início|Home
Sal|Salt
Chá|Tea
Café|Coffee
ESTUDO   /   18|STUDY   /   18
C A D E R N O   D O   D É C I M O   O I T A V O|N O T E B O O K   O F   T H E   E I G H T E E N T H
Jardim Suspenso|Hanging Garden
Jardim|Garden
Suspenso|Hanging
A janela|The window
O primeiro dia|The first day
O voo|The flight
Os vizinhos|The neighbors
A serra|The mountains
Depois da chuva|After the rain
A varanda|The balcony
O recado|The note
A cidade|The city
Antes de sair|Before leaving`
 const dict=Object.fromEntries(pairs.split('\n').map(line=>{const n=line.indexOf('|');return [line.slice(0,n),line.slice(n+1)]}))
 Object.assign(dict,{
  'Tecla já usada em ':'Key already assigned to ', 'Consulta  ·  ':'Checked  ·  ',
  'Escolher':'Choose','Cortar':'Cut','Colocar':'Place','Cozinhando':'Cooking',
  'carne':'meat','legumes':'vegetables',' na tábua':' on the board',
  'Canal':'Channel','Desligar':'Turn off','Ligar':'Turn on','Guardar':'Put away',
  'Mover':'Move','Girar':'Rotate','Descer':'Drop','Soltar':'Drop','Sair':'Exit',
  'Jogar novamente':'Play again','Segure E por 3 s':'Hold E for 3 s',
  'Pegar roupas':'Pick up clothes','Devolver roupas':'Put clothes back',
  'Guardar roupas limpas':'Store clean clothes','Examinar o cesto':'Inspect basket',
  'Colocar roupas':'Load clothes','Iniciar lavagem':'Start wash',
  'Observar lavagem':'Watch wash','Retirar roupas limpas':'Remove clean clothes',
  'Fechar geladeira':'Close fridge','Abrir geladeira':'Open fridge',
  'Cozinhar no fogão':'Cook on stove','Comer':'Eat','Lavar o prato':'Wash plate',
  'Recolher os pedaços':'Collect pieces','Sentar e ler':'Sit and read',
  'Dê um passo para trás':'Step back','Fechar porta':'Close door','Abrir porta':'Open door',
  'Chamar elevador':'Call elevator','Pegar controle da TV':'Pick up TV remote',
  'Entre na cabine':'Enter the elevator','Sentar e usar o celular':'Sit and use phone',
  'Mão esquerda':'Left hand','Mão direita':'Right hand','Próxima':'Next','Pontos':'Points','Linhas':'Lines','Jardim Suspenso':'Hanging Garden',
  'TV desligada':'TV off','Lavagem concluída':'Wash complete',
  'Levantar':'Stand up','Jogar':'Play','Examinar':'Inspect',
  'Cozinhando · ':'Cooking · ','Escolher carne ou legumes com E':'Choose meat or vegetables with E',
  'Escolha carne ou legumes com E':'Choose meat or vegetables with E',
  'A / D · Canal':'A / D · Channel','E · Guardar':'E · Put away',
  'F · Desligar':'F · Turn off','F · Ligar':'F · Turn on',
  'A / D · Mover　 W · Girar　 S · Descer　 Espaço · Soltar　 E · Sair':'A / D · Move　 W · Rotate　 S · Drop　 Space · Hard drop　 E · Exit',
  'Segure E por 3 s · Jogar':'Hold E for 3 s · Play','Continue segurando E':'Keep holding E',
  'Cortando…':'Cutting…','Dê espaço para a porta fechar':'Leave room for the door to close',
  'Em cache · até 1 min':'Cached · up to 1 min','Conectado':'Connected','Consultando…':'Fetching…'
 })
 // Frases completas têm prioridade. Fragmentos servem aos avisos com valores e teclas variáveis.
 const fragments=Object.keys(dict).filter(k=>k.length>=5&&!['Jardim','Suspenso','Início','Cozinha','Sala'].includes(k)).sort((a,b)=>b.length-a.length)
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 const pattern=new RegExp(fragments.map(escape).join('|'),'g')
 const t=s=>typeof s!=='string'||lang!=='en'?s:Object.hasOwn(dict,s)?dict[s]:s.replace(pattern,k=>dict[k])
 function change(value){
  if(!['pt-BR','en'].includes(value)||value===lang)return
  try{localStorage.setItem(storage,value)}catch{}
  if(cidade.active){
   try{sessionStorage.setItem(storage,value)}catch{}
   lang=value;document.documentElement.lang=value;document.title=t('Apartamento 18')
   for(const [node,raw] of originals)if(node.isConnected)node.nodeValue=raw.replace(raw.trim(),t(raw.trim()))
   magazine.translate();cidade.translate();return
  }
  try{sessionStorage.setItem(storage,value);sessionStorage.setItem('ap18-abrir-idioma','1')}catch{}
  location.reload()
 }
 const originals=[]
 function init(){
  document.documentElement.lang=lang
  document.title=tr(document.title)
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  let node
  while(node=walker.nextNode()){
   if(node.parentElement.closest('script,style'))continue
   const raw=node.nodeValue,trim=raw.trim()
   if(trim){originals.push([node,raw]);node.nodeValue=raw.replace(trim,t(trim))}
  }
  for(const el of document.querySelectorAll('[aria-label],[alt]')){
   for(const attr of ['aria-label','alt'])if(el.hasAttribute(attr))el.setAttribute(attr,t(el.getAttribute(attr)))
  }
 }
 return {get lang(){return lang},t,change,init,locale:()=>lang==='en'?'en-US':'pt-BR'}
})()
const tr=idioma.t
// Textos desenhados nas telas, placas e visores passam pela mesma tradução.
const nativeFillText=CanvasRenderingContext2D.prototype.fillText
CanvasRenderingContext2D.prototype.fillText=function(text,...args){return nativeFillText.call(this,tr(text),...args)}
idioma.init()
