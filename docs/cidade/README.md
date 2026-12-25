# Apartment 18 · Cidade V3

[Build independente](../../Apartamento%2018.html) · [Cena no Blender](../../cidade/Santa%20Aurora.blend) · [Índice técnico](../README.md)

![Da portaria para a Avenida das Palmeiras](lobby.jpg)

## Primeira caminhada

Abra o HTML em um navegador desktop com WebGL 2 e suporte a DecompressionStream. Use Play ou Jogar. Vá pelo corredor até a porta 18, use **E** e atravesse o hall. Mire no botão à direita da cabine e pressione **E**. Espere a porta abrir e entre. A seleção de destino aparece automaticamente.

- **1** desce ao térreo. Atravesse a portaria pelo tapete e siga pela faixa até o parque. Ao voltar, procure a fachada verde com o letreiro **Residencial 18**.
- **2** volta ao 18º andar. A cabine abre para o hall e a porta do apartamento continua como você a deixou. Selecionar o próprio andar cancela a viagem. É possível usar o mouse nos painéis.
- **WASD**, mouse e **Shift** controlam a exploração. **M** mostra o mapa e a direção do jogador. No apartamento, a seta identifica o prédio. **T** consulta o relógio. Os atalhos são configuráveis.
- **Esc** fecha um painel aberto ou pausa a exploração. O botão **Encerrar / End session** fica no menu após o início da sessão. Voltar para casa na despedida reinicia o jogo. As preferências persistem no navegador. O progresso dura até recarregar a página ou trocar o idioma.

[Escolha de andar](cabine.jpg) · [Elevador do lobby](elevador.jpg) · [Fachada](residencial.jpg) · [Iluminação noturna](noite.jpg) · [Mapa](mapa.jpg)

## Térreos de Santa Aurora

Todos ficam na calçada sul da Avenida das Palmeiras. Use **E** ao se aproximar de cada ponto de interesse. As opções aceitam clique ou a tecla numérica indicada.

| Mapa | Local | Interações |
| --- | --- | --- |
| 18 | Residencial 18, E133 | Calçada, lobby e elevador |
| 1 | [Café Brisa](brisa.jpg), E134 | Escolha no [balcão](cafe.jpg), retire, aproxime-se de uma mesa, sente-se e use E para [beber](bebida.jpg) e levantar |
| 2 | [Lavanderia Nuvem](lavanderia.jpg), E135 | Pegue a roupa no cesto, escolha uma das oito lavadoras e use E para colocar a roupa, iniciar o ciclo de 32 segundos e observar. Ao final, retire a roupa e guarde no cesto |
| 3 | [Ateliê de Linho](linho.jpg), E136 | Aproxime-se de uma arara, desloque-se até a peça desejada, examine e abra a [prévia](previa.jpg) |

As atividades são opcionais e independentes das domésticas. A lavanderia usa um cesto central que permite abastecer mais de uma máquina. O café representa a retirada e o consumo por mudanças de estado e pela xícara na mesa. A prévia do ateliê renderiza a peça do cabide. Não há troca permanente de roupa, movimentos novos das mãos, preços nem pagamentos.

### Lavanderia Nuvem

[Vista da entrada](nuvem-entrada.jpg) · [Loja à noite](nuvem-noite.jpg) · [Enchimento](enchimento.jpg) · [Lavagem](ciclo.jpg) · [Centrifugação](centrifugacao.jpg)

Use a mira sobre o cesto ou uma máquina. Cada pressão de **E** executa a ação indicada. **I** inspeciona o cesto. Durante a observação, **E** ou **W** devolve a câmera ao ponto de partida sem interromper a lavagem. **Esc** pausa o jogo.

As oito máquinas são cópias da unidade doméstica com a mesma geometria. O gabinete e os componentes fixos usam instâncias. O LCD, os tecidos, a água e o motor pertencem a cada máquina. As unidades vazias compartilham apenas a imagem do tambor vazio. A escolha antiga entre dois temporizadores curtos foi removida.

### Estabilidade da imagem

O asfalto e um piso de fundo passavam à mesma altura quando a exportação arredondava −12 mm para zero em passos de 50 mm. O piso de fundo saiu da cena. O asfalto usa coordenadas em milímetros e cada célula pertence à união das vias uma única vez. As calçadas contornam os gramados. O ruído do material diminui quando seus detalhes ficam menores que um pixel.

As estampas dos tapetes da sala e do quarto já incluíam os desenhos que também eram representados por peças físicas na mesma altura. Foram mantidos os desenhos das texturas. A correção das fachadas separou a alvenaria lateral dos volumes de fechamento, removeu panos de vidro redundantes e recuou revestimentos no Mirante.

O teste de movimento acompanha um ponto fixo em cada superfície com 32 posições laterais de câmera. A tabela mostra a diferença entre o maior e o menor brilho médio numa amostra de 3 × 3 pixels, na escala de 0 a 255. São medições pontuais do HTML em Chrome.

| Superfície | Antes | Depois |
| --- | --- | --- |
| Asfalto | [80](estabilidade/asfalto-antes.jpg) | [0](estabilidade/asfalto-depois.jpg) |
| Tapete | [65](estabilidade/tapete-antes.jpg) | [1](estabilidade/tapete-depois.jpg) |
| Parede do térreo | [30](estabilidade/parede-antes.jpg) | [0](estabilidade/parede-depois.jpg) |

## Implantação e referências

![Vista de validação do conjunto](aerea.jpg)

| Vista no jogo | Elementos a conferir |
| --- | --- |
| [Mirante](mirante.jpg) | Lâminas, torres elípticas, brises e pilotis |
| [Santa Aurora](avenida.jpg) | Uso misto, marquises, sinalização e travessia central |
| [Vila das Acácias](vila.jpg) | Casas, portões, telhados e ruas internas |
| [Parque](parque.jpg) e [chafariz](fonte.jpg) | Margens, água, passeios e vegetação |
| [Praça Aurora](praca.jpg) | Parquinho, gramado e cercado para cães |
| [Placas](placas.jpg) | Avenida das Palmeiras com Rua do Jardim |

A origem fica no canto noroeste, X cresce para leste e Z para sul. A planta mede 1.039,7 × 467,2 m. A importação preserva os centros e as alturas do catálogo. Os volumes E113/E114, E117/E118, E121/E122, E206/E207 e E214/E215 compõem cinco conjuntos com alas. Cada ala tem ID, detalhes e colisão próprios. O conjunto é agrupado no Blender. A projeção das caixas define os agrupamentos.

O prédio 18 está em E3, centro (510,2, 262,6), com envelope de 16 × 14 × 56,18 m e saída para o norte. O apartamento e o hall do 18º continuam na cena original, inclusive a paisagem vista pelas janelas. O elevador troca de cena e mantém a sessão ativa. A vista do apartamento ainda é uma composição independente da malha urbana.

### Diferenças e limites

- A arte usa superfícies estilizadas e modelos paramétricos. Elementos de acabamento como brises, sacadas, telhas e toldos avançam além da caixa estrutural. As alturas dos dados têm precedência sobre as faixas de andares sugeridas pelas imagens.
- As vias foram particionadas pelos limites dos retângulos. Calçadas e entradas são niveladas para caminhar. As esquinas são retas, sem o chanfro gráfico do SVG. A faixa central foi aberta no eixo da portaria. A borda externa encerra a área caminhável.
- A ciclovia verde tem 2,2 m e o passeio tem 5 m. O traçado interno da trilha, as plantas e os equipamentos foram interpretados a partir das referências. Os lagos têm 88 segmentos cada e margem protegida. Os caminhos aceitam pedestres. Não há bicicleta, trânsito ou voo jogável.
- As placas têm 90 × 36 × 2,5 cm, com tubo de 7,5 cm e topo a 2,8 m mais arremate. A grafia das ruas e os nomes dos estabelecimentos permanecem em português nos dois idiomas.
- As fachadas fora dos quatro térreos são cenográficas. A cabine usa uma transição temporizada entre duas paradas. Os demais andares, estabelecimentos futuros e a simulação de moradores ficam fora desta versão.
- A água usa variação de cor e brilho por ângulo e tempo, sem reflexos completos da cena. O vento, o vapor e o chafariz respeitam a redução de movimento. Os efeitos, letreiros e iluminação de jogo são aplicados no navegador.

## Reconstrução

Na raiz do projeto, para refazer também as malhas, rode o Blender em segundo plano. O comando regenera o arquivo editável e a biblioteca de malhas. Guarde uma cópia caso tenha feito alterações manuais no arquivo Blender.

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b -t 4 --factory-startup --python-exit-code 1 -P cidade/modelar.py
node cidade/validar.cjs
cd jogo
node build.cjs
```

O Blender importa os modelos estáticos de `cidade/lavadora.json.gz` por meio de `cidade/lavadora.py`. Para atualizar essa referência após alterar o modelo doméstico, gere o HTML e rode `node teste.cjs --exportar-nuvem` na pasta `jogo/` antes de reconstruir a cena. No jogo, os modelos vêm diretamente de `jogo/lavanderia.js`.

Para editar somente a experiência em JavaScript, basta executar `node build.cjs` em `jogo/`. A biblioteca já está incluída no projeto. A distribuição incorpora a biblioteca, o jogo e as imagens em um HTML único.

- `cidade/geometria.json` e `cidade/geometria-urbana.json` vieram do pacote V3 fornecido para o projeto. Os estudos gráficos do anexo serviram como referência visual.
- `cidade/modelar.py` usa bpy para gerar malhas e instâncias vinculadas em metros, no sistema Blender (X, −Z, Y). A semente é 1803. Os módulos `jardins.py`, `planta.py`, `fachadas.py` e `interiores.py` compartilham os construtores de geometria.
- `jogo/malhas.js` guarda triângulos tessellados pelo Blender com coordenadas inteiras relativas, cor e tipo de superfície, comprimidos em gzip por malha. Os nomes de cada lote correspondem aos IDs do catálogo. A cena do Blender contém 598 malhas e 3.041 objetos, incluindo as instâncias e os cinco agrupamentos.
- `jogo/urbano.js` inicia a cena externa na primeira descida. As peças repetidas usam InstancedMesh. O detalhe das fachadas é preparado a 87 m, exibido até 68 m e descartado depois de 142 m. A cena compartilha o céu, a direção solar e os passes de pós-processamento do apartamento.
- `jogo/percurso.js` indexa obstáculos em células de 12 m. O mapa é derivado dos mesmos dados. `jogo/cidade.js` cuida da troca de cena, dos painéis e dos estados. O ciclo do apartamento continua sendo a única referência de hora.

## Verificações

Na pasta `jogo/`, com Node e Chrome instalados, execute os comandos abaixo. O diretório temporário de capturas preserva os JPGs usados na abertura. Os dois testes urbanos atualizam a galeria desta pasta.

```sh
node teste.cjs --percurso
node teste.cjs --cidade
export AP18_SHOTS="$(mktemp -d)"
node teste.cjs
node teste.cjs --estabilidade
node teste.cjs --menu
node teste.cjs --ciclo
node teste.cjs --atividades
node teste.cjs --celular
node teste.cjs --celular --chat
node teste-revisao.cjs
```

| Verificação local | Resultado |
| --- | --- |
| Geometria | 177.979,80 m² de vias exportadas, 284 envelopes fora das vias, 134 postes associados a vias perpendiculares, centros dos lagos e da fonte bloqueados |
| Navegação | 414.988 pontos conectados em grade de 1 m com subpassos de 25 cm. A busca alcançou as três entradas do parque, as praças, os acessos das 176 casas e os quatro térreos |
| Percurso em Chrome | Duas viagens completas preservaram a TV e a porta. O teste atravessou a avenida nos dois sentidos, usou relógio e mapa, pausou na viagem e conferiu o português e o inglês |
| Serviços | Bebida, mesa, cesta, lavagem, retirada, exame e prévia aprovados |
| Regressões | 5.081 posições domésticas, 48 inspeções, câmera, livro, TV, minijogo, cozinha, duas refeições, pia, lavadora, celular, relógio, opções e encerramento |
| Desempenho | Chrome 159 em modo headless, WebGL 2 via ANGLE Metal, Apple M2, 1.280 × 800 pixels. Em frente ao residencial, 60 intervalos após aquecimento deram 16,68 ms por quadro em média, 164,4 chamadas de desenho e cerca de 771 mil triângulos por quadro incluindo passes. Heap JS estimado pelo Chrome em 141 MiB |

A medição cobre uma vista fixa, sem o custo inicial de descompressão. O heap não inclui toda a memória gráfica. Os testes urbanos posicionam a câmera por código para inspecionar locais distantes e percorrem trechos com o movimento do jogo. A vista aérea existe apenas na aba de teste. A grade de navegação é uma amostragem e não garante cada contato entre todos os ornamentos. Outros navegadores, GPUs, telas móveis e a execução dentro de um iframe de distribuição permanecem sem validação nesta etapa.
