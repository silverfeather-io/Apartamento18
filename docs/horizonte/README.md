# Apartamento 18 · Horizonte

[HTML independente](../../Apartamento%2018.html) · [Cena editável](../../cidade/Horizonte.blend) · [Parâmetros](../../jogo/horizonte.js) · [Projeto](../../README.md)

A partir do apartamento, saia pela porta 18, chame o elevador, entre e escolha o térreo. Atravesse o lobby. **M** abre o mapa. Os controles abaixo são os padrões. A interação, o movimento e o mapa obedecem às teclas escolhidas nas opções. Use **Esc** para pausar e entre em Opções → Idioma. Na cidade, a troca mantém o lugar, a página e o movimento dos veículos. Retome em Continuar. O idioma do livro permanece o original.

![Mapa com as entradas M1, M2, M3 e a torre T1](horizonte-mapa.jpg)

## Uma pausa no parque

Chegue pela frente de um banco a até 1,8 m. Pressione **E** para sentar e **E** para abrir o leitor. A aba **Clássicos** tem dez livros integrais em cinco páginas. **Contos de Aurora** conserva os dois contos originais. Clique no título ou pressione **1** ou **2**. Use **← →** para virar páginas, o índice para escolher o capítulo e **↑ ↓** para ajustar a fonte. **E** volta à lista e **W** levanta.

[Catálogo completo, controles, edições e testes no Safari](biblioteca/README.md)

A pose sentada usa o eixo do encosto e o assento de 46 cm. O leitor é uma interface em perspectiva no enquadramento sentado, com proporção 13 × 18. A mesma ação funciona em 70 instâncias do banco da cidade. Ao levantar, a câmera recupera posição e orientação. Se o banco for removido, o leitor libera a interação. O armazenamento local usa a chave separada `ap18-biblioteca-v1`, com um marcador por título e três tamanhos de fonte. O navegador sem armazenamento mantém os dados só na sessão.

## Linha Palmeiras

**M2 Santa Aurora** é a entrada mais próxima da lavanderia. Atravesse a Avenida das Palmeiras na faixa e procure a escada junto ao parque. M1 e M3 ficam no lado sul. As três escadarias começam pelo oeste. Entre andando e siga o corrimão até o patamar. A faixa dourada no corredor leva ao mezanino.

Atravesse uma das três catracas livres ou use o corredor lateral. As placas indicam a direção de descida. As rolantes estão sempre em movimento. Pise na indicada pela seta e solte as teclas para ser transportado. Você pode andar no lance e sair pelo patamar. A outra rolante faz o caminho de volta.

Em M1, M2 e M3, a ligação entre o mezanino e a plataforma é feita pelas duas escadas rolantes. Os elevadores do residencial e da Torre Aurora continuam disponíveis.

| Acesso da rua | Mezanino e plataforma |
| --- | --- |
| [M1 Mirante](horizonte-estacao0.jpg) | [Catracas](acabamentos/depois/m1-mezanino.jpg) · [Plataforma](acabamentos/depois/m1-plataforma.jpg) |
| [M2 Santa Aurora](horizonte-estacao1.jpg) | [Saída](acabamentos/depois/m2-saida.jpg) · [Guichê](acabamentos/depois/m2-guiche.jpg) · [Descida](acabamentos/depois/m2-descida.jpg) |
| [M3 Acácias](horizonte-estacao2.jpg) | [Catracas](acabamentos/depois/m3-mezanino.jpg) · [Volta pela plataforma](acabamentos/depois/m3-subida.jpg) |

| Face | Lado da ilha | Sentido |
| --- | --- | --- |
| A | Norte | M3 Acácias → M2 Santa Aurora → M1 Mirante |
| B | Sul | M1 Mirante → M2 Santa Aurora → M3 Acácias |

Confira o letreiro da via. Com o trem parado e as portas abertas, **entre a pé**. Caminhe pelo corredor central entre os três carros. Olhe para um banco e pressione **E** para sentar. Levante com **E** ou **W**. Durante o trajeto, o painel interno apresenta a próxima parada e o tempo estimado. Desembarque a pé pelo lado da ilha. Você pode permanecer no trem até depois da inversão de sentido no terminal.

A opção **Reduzir movimento** elimina a oscilação lateral. O controle **Efeitos** ajusta a rodagem, os trilhos e os freios. A pausa silencia o trem e suspende a viagem.

[Sinalização do mezanino](acabamentos/depois/m2-mezanino.jpg) · [Contador interno em português](horizonte-viagem-pt.jpg)

![Ilha, faixas e painéis](horizonte-ilha.jpg)
![Embarque pela porta aberta](horizonte-porta.jpg)
![Interior do trem durante o percurso](horizonte-viagem.jpg)
![Passagem livre entre os carros](horizonte-conexao.jpg)
![Encontro em Santa Aurora](horizonte-encontro.jpg)

Os intervalos são longos de propósito. Um trecho leva **4 min 10 s**, a parada em M2 leva 20 s e o intervalo nominal por sentido é de **10 min 40 s**. O menu de pausa suspende a espera. O mapa de consulta deixa a simulação ativa.

## Torre Aurora

[Desempenho da subida, precisão da vista e medições no Safari](torre/README.md)

Do lobby, vá à direita pela calçada, passe pelo Ateliê de Linho e atravesse para a próxima quadra. Entre no vão central entre as fachadas, no ponto **T1**. Pressione **E** para chamar a cabine, espere as portas abrirem, caminhe para dentro e pressione **E** para partir. Durante a viagem você pode caminhar na cabine e olhar em qualquer direção. Depois de 180 s de movimento, aguarde a abertura completa. Caminhe até os balcões ou percorra o anel junto ao vidro. Entre de novo na cabine e use **E** para descer. O café e o restaurante são espaços de visita. Cardápios e pagamentos permanecem em aberto.

![Entrada pelo pátio](horizonte-torre.jpg)
![Subida pela face norte](horizonte-subida.jpg)
![Piso móvel alinhado ao mirante](horizonte-soleira.jpg)
![Anel do mirante](horizonte-cafe.jpg)
![Café do mirante](horizonte-balcao.jpg)
![Restaurante](horizonte-restaurante.jpg)

[Vistas ao norte](horizonte-vista0.jpg) · [Oeste](horizonte-vista1.jpg) · [Sul](horizonte-vista2.jpg) · [Leste](horizonte-vista3.jpg)

## Implantação e preservação da base

A revisão inicial estava em `main` no commit `d6368e93814d7ff1acd66ea40f31c4688fad8efb`. A versão Horizonte testada já tinha alterações locais, incluindo o HTML, o pacote, os modelos, código e documentação. A revisão V3 partiu desses arquivos. A pasta de capturas pessoais e a prévia da página do itch.io ficaram fora do pacote.

| Estação | Centro da escada X e Z em metros | Centro da ilha X e Z | Implantação |
| --- | --- | --- | --- |
| M1 | 160 e 255 | 160 e 233,6 | Mantém a entrada a sul, com espaço junto à fundação de E112 |
| M2 | 552 e 213,85 | 558 e 233,6 | Substitui o acesso em 525 e 255 perto da lavanderia. A posição proposta em 552 e 212 precisou de 1,85 m adicionais para o lado da avenida por causa do mobiliário e da vegetação |
| M3 | 881,8 e 253,45 | 875 e 233,6 | Entre a Travessa do Guapuruvu, o poste e a frente de E177 |
| T1 | 633,15 e 294 | — | Torre no pátio interno |

A reserva inicial da torre tocava E147, E148, E149 e E150, além de quatro árvores, um banco e um poste. A solução desloca somente o eixo da nova torre e mantém os volumes e o mobiliário. O mirante tem raio de 18 m. A paisagem de vegetação e água além do perímetro usa o shader do céu. A área caminhável continua a mesma. A câmera na subida usa alcance de 1.150 m, névoa atenuada por altitude e os volumes urbanos sem detalhes de fachada próximos. O horizonte acompanha o ciclo de luz.

## Implementação

- O HTML funciona offline em WebGL 2 com Three.js. O script de build embute as malhas e o código. Não é preciso instalar Blender para jogar.
- `jogo/horizonte.js` centraliza medidas e tempos. O terreno recebe recortes de 10,8 × 2,6 m. Dois lances de 18 degraus, um patamar e um corredor conectam cada entrada ao mezanino a −6 m. A ilha fica a −18 m. A iluminação converge para a do subsolo antes da troca da área renderizada. Veja o [fechamento sobre a saída](acabamentos/depois/m2-saida.jpg).
- `jogo/acessos.js` monta os percursos, com o eixo transversal invertido em M2. Dois conjuntos de 60 degraus instanciados seguem a mesma fase do deslocamento do piso, a 1,35 m/s no eixo horizontal. A animação continua sem passageiro. [Quadro inicial](horizonte-rolantes.jpg) e [120 ms depois](horizonte-rolantes-movimento.jpg).
- `jogo/mobilidade.js` reúne o perfil do elevador da torre, os letreiros, a transformação local dos carros e os efeitos de áudio. A síntese usa ruído gerado no jogo, três bandas filtradas e panorâmica estéreo pelo barramento de efeitos. As portas de pavimento e de cabine dependem da mesma altura e do mesmo estado.
- A linha usa X 0, 2.400 e 4.800. No meio de cada túnel muda a referência de X para aproximar a estação de chegada. Trilhos, trens e câmera recebem a mesma mudança. O passageiro conserva posição local e orientação relativa ao carro. Nas conexões de 50 cm, a malha e o apoio interpolam entre as duas extremidades inclusive na curva.
- `jogo/transporte.js` integra as áreas, o embarque e as colisões. A ilha mede 75 × 8 m. Cada catraca gira 120° ao cruzar o plano de passagem, com uma zona neutra para evitar redisparo. Não há timers de trem ou recriação da linha ao trocar de área.
- `jogo/linha.js` usa um relógio de segundos ativos. São 10 s de aceleração a 1 m/s², 230 s a 10 m/s e 10 s de frenagem. Os trens MET-01 e MET-02 têm três carros de 18 m e dois engates de 0,5 m, totalizando 55 m cada. A defasagem é metade do ciclo de 1.280 s. Cada face consulta o mesmo estado que posiciona os carros.
- Os 120 s do terminal incluem 20 s para desembarcar, 37 s para avançar, 6 s de inversão, 37 s para voltar e 20 s para embarcar. A chave se estende de 48 a 118 m do centro da ilha. O trem avança 156 m. A cauda para a 128,5 m, deixando 10,5 m livres depois da chave. A reserva exclusiva permanece até o retorno. Sem confirmação, a composição aguarda antes da zona de conflito. É uma simulação de jogo.
- `jogo/torre.js` controla a cabine, com 1,45 s por movimento de portas, independentes dos 180 s de viagem por sentido. Rampas de velocidade de 4 s suavizam a partida e a chegada. O piso altera apenas a altura do jogador. O recorte no mirante atravessa também a face inferior da laje. A projeção local do poço ocupa X de −1,70 a 1,70 e Z de −5,86 a −2,78.
- `cidade/oficina.py` compartilha as funções de criação e exportação do Blender. `cidade/horizonte.py` e `cidade/aurora.py` geram 15 malhas-base editáveis em `cidade/Horizonte.blend` e o arquivo embutido `jogo/pecas.js`. `jogo/cenografia.js` posiciona as instâncias, os vidros, a sinalização e as peças móveis. Se mudar dimensões físicas de carros, ilhas ou anel, revise também modelos, colisões e testes.

## Proveniência desta edição

| Arquivo | Conteúdo e origem |
| --- | --- |
| jogo/classicos.js | [Dez obras em domínio público, edições e créditos](biblioteca/README.md) |
| jogo/biblioteca.js · varal | **O varal do céu**, pt-BR. Texto original criado para esta entrega, seis páginas. Crédito editorial ficcional Cadernos de Aurora. |
| jogo/biblioteca.js · bell | **The Spare Bell**, en. Obra independente criada para esta entrega, seis páginas. Crédito editorial ficcional Aurora Notebooks. |
| cidade/Horizonte.blend e jogo/pecas.js | Modelagem procedural própria desta edição. Os conceitos anexos orientaram a composição. Nenhum arquivo de imagem do pacote foi incorporado. |
| docs/horizonte/*.jpg | Capturas locais do HTML em execução. |

As capas são originais do jogo. As obras aparecem no idioma original. Os demais créditos estão em [CREDITOS.md](../../jogo/CREDITOS.md).

## Reprodução e testes

Na raiz, os dois comandos do Blender regeneram a cidade e as peças da expansão. São opcionais para jogar. Mudanças nos recortes de entrada exigem regenerar ambos.

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P cidade/modelar.py
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P cidade/horizonte.py
(cd jogo && node build.cjs)
open -a Safari "Apartamento 18.html"
node cidade/validar.cjs
node cidade/validar-linha.cjs
node cidade/validar-horizonte.cjs
node cidade/validar-portas.cjs
node cidade/validar-profundidade.cjs
node jogo/teste-safari.cjs
node jogo/teste-safari.cjs --biblioteca
node jogo/teste-safari.cjs --torre
node jogo/teste-safari.cjs --torre --retina
```

O roteiro visual abre uma cópia temporária no Safari e informa a pasta das capturas. Para escolher outra pasta, defina a variável `AP18_SHOTS`. [Método, resultados no Safari e imagens comparativas](acabamentos/README.md).

### Histórico da revisão V3, anterior à retirada das cabines do metrô

| Ensaio | Resultado observado |
| --- | --- |
| Cidade | 284 volumes, 134 postes, 176 casas e quatro térreos. Com os novos obstáculos, a busca a partir do residencial alcançou 414.849 pontos na superfície e os três acessos. O teste do mirante alcançou 12.203 pontos e verificou 720 posições no anel. |
| Estações | Ida e volta nas três entradas por escadas comuns, catracas, passagem lateral e rolantes. A versão anterior também tinha elevadores nas estações. |
| Trens | Dois ciclos de 1.280 s a 60 passos por segundo. Setenta e dois pares de embarque e saída nos dois trens. Passagem entre três carros, assento, troca de via nos dois terminais, permanência a bordo e bloqueio em movimento. Letreiro, redução de movimento e ganho de áudio ativo e pausado verificados. |
| Torre | Porta fechada antes do movimento. Posição lateral preservada, caminhada nos dois sentidos, 90 m em 90 s, 180 m em 180 s, retorno ao térreo e balcões acessíveis. |
| Biblioteca | Entrada e saída dos 70 bancos. Botões e contador da lista em dois idiomas, escolha por clique real do Chrome e teclado, leitura das duas obras, tamanho de letra, retorno ao marcador, remoção de banco e recarga durante viagem. |
| Regressões | Caminho do apartamento à rua, oito lavadoras, refeições e pia, celular, ciclo de luz, relógio, menu, atalhos e reinício. Em 32 posições, a amplitude de luminosidade ficou em 1 no tapete, 0 no asfalto e 1 na parede, em escala de 0 a 255. |

[Comparação de profundidade, malhas, câmeras e capturas da versão testada e da V3](profundidade/README.md)

Os tempos foram verificados por simulação. Permanecem para conferência manual a sensação de movimento, a mixagem nos alto-falantes do Mac e a reprodução de um trajeto completo em tempo real no Safari. Os ensaios visuais cobrem os enquadramentos registrados.
