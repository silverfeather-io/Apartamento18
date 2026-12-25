# Apartamento 18

Silver Feather Studios | Exploração em primeira pessoa para PC

Abra **Apartamento 18.html** no Chrome ou Edge com WebGL 2. O arquivo contém todo o jogo e funciona offline. Para editar as cenas, abra jogo/index.html com os arquivos vizinhos na mesma pasta.

![Manhã na sala](sala.jpg)

## Exploração

Clique em **Play** ou **Jogar**. Caminhe com WASD, corra com Shift e olhe com o mouse. Esc pausa durante a exploração. No menu, ajuste a sensibilidade e o volume. O valor zero silencia também os efeitos. O tutorial aparece por cinco segundos na primeira entrada da aba.

- Aproxime-se de um objeto até o nome aparecer na mira. E abre a inspeção, arrastar gira e a roda ajusta a distância. Só E fecha. Se o navegador soltar o mouse, clique na cena para recapturá-lo ou arraste para olhar.
- Mire o assento ou o encosto do sofá e aperte E. As almofadas têm inspeção própria. O livro tem cinco cenas ilustradas, em ciclo. A folha começa a passar a cada dez segundos. W levanta e restaura a posição anterior.
- Siga pelo corredor até a porta 18. Use E para abrir. Dê um passo para trás se estiver na trajetória da porta. As portas 14 a 17 são cenográficas.
- No hall, mire o botão à direita do elevador e aperte E. Escolha o térreo na cabine e atravesse o lobby para chegar à rua. M abre o mapa. O retorno ao 18º preserva a sessão. Para terminar, use Esc e Encerrar. Não existe tempo limite ou obrigação de sair.

![Leitura](leitura.jpg)

## Relógio e iluminação

Durante a exploração, **T** levanta ou baixa o pulso esquerdo. A ação aceita remapeamento. O tempo começa às 07h e avança um minuto a cada 625 milissegundos de jogo ativo. Pausar, ocultar a aba ou inspecionar objetos suspende a contagem. As atividades deixam o tempo correr.

- `ciclo.js` sincroniza o céu, a cidade, a direção da luz, a neblina, o brilho e as sombras. O recorte da janela e a luz das luminárias ficam em `casa.js`.
- `relogio.js` monta o modelo, posiciona a mão e desenha a hora no mostrador. `alvorada.js` já contém a geometria necessária para jogar sem rede. Para atualizar a malha após uma nova exportação do Blender com a mesma estrutura, execute `node preparar-relogio.cjs caminho/Alvorada.glb` antes de gerar o HTML.
- `node teste.cjs --ciclo` simula o tempo no Chrome e verifica o mostrador, pausas, iluminação, leitura, idiomas e migração de atalhos em um perfil temporário.

## Atividades

Veja os [controles completos](../README.md). atividades.js faz a seleção contextual, controla o anel de três segundos, a TV e o jogo no monitor. cozinha.js contém os ingredientes, o corte, a cocção e o som de contato. lavanderia.js gera o tambor, a água, o motor e o ciclo. Os objetos de cena usam coordenadas em metros e os elementos no interior do tambor usam raio normalizado. A planta que obstruía a TV foi retirada da cena e da colisão.

## Edição e dependências

Rode os comandos abaixo dentro de jogo com Node 22. O script teste.cjs usa um perfil temporário do Chrome no macOS, Windows ou Linux. Defina CHROME_PATH se o executável estiver fora do caminho padrão. Os testes de captura atualizam as imagens locais.

```
node build.cjs
node teste.cjs
node teste.cjs --atividades
node teste-revisao.cjs
```

| Arquivo | Conteúdo |
| --- | --- |
| index.html | Menu, HUD e despedida |
| mundo.js | Geometria, unidades em metros, planta, luz e colisões |
| casa.js | Móveis, 49 objetos, memórias e sombreamento |
| arte.js | Cidade, acabamentos, espelho, vegetação decorativa e hall |
| extensao.js | Assento, porta, cabine e fluxo da sessão |
| leitura.js | Mãos, páginas ilustradas e animação |
| jogo.js | Câmera, inspeção, entradas e áudio original em Web Audio |
| three.js | Three.js r188 sob licença MIT, preservada em THREE-LICENSE.txt |

As mãos usam [First Person hands rigged, de David Fischer, CC BY](CREDITOS.md). A pose adaptada está em maos.js. Os demais modelos, materiais, ilustrações e sons são produzidos em código. O pacote já contém o renderizador. vendor.cjs documenta a preparação opcional da biblioteca no workspace original. O build normal não usa esse script. Consulte REVISAO.md para ver os testes e limites.

## Modelos

Os 55 GLBs em ../assets/modelos são referências da publicação fc2c098, inclusive a planta removida da cena. A montagem atual e os novos modelos e materiais são gerados em código. O jogo já inclui a pose das mãos. Os utilitários opcionais preparar.mjs e exportar.cjs rodam a partir de jogo no workspace original com a biblioteca SilverAsset e o FBX em ../assets/maos/fps-hands.fbx. Não são necessários para jogar nem para reconstruir o HTML.

## Celular no banheiro

Em jogo/, execute `node build.cjs` e depois `node teste.cjs --celular`. Abra o HTML na pasta superior. Mire o vaso e use E. Clique nos aplicativos e em Início. E ou W levanta na tela inicial. Esc pausa. O celular da mesa continua disponível para inspeção.

celular.js controla modelo, pose, câmera e projeção dos cliques. aplicativos.js desenha a tela e mantém o estado em memória. Mural e Mesa são simulações locais sem autenticação ou pagamentos.

Apenas Bitcoin usa internet. Ao abrir ou atualizar, consulta [CoinLore](https://www.coinlore.com/cryptocurrency-data-api) via HTTPS, sem chave, com cache de 60 s e intervalo mínimo de 15 s entre tentativas. O horário é o da consulta local. O teste pelo HTML local validou CORS no Chrome. A Coinbase [documenta CORS](https://docs.cdp.coinbase.com/coinbase-app/api-architecture/cors), mas os [termos de dados de mercado](https://www.coinbase.com/legal/market_data) restringem a redistribuição. Por isso usamos a CoinLore.

## Chat e geladeira

Em jogo/, rode `node build.cjs`, `node teste.cjs --celular --chat` e `node teste.cjs --atividades`. O Chat usa uma árvore de diálogo local em aplicativos.js. celular.js avança a contagem durante a pose ativa e reinicia o tempo ao levantar. Clique no aviso ou em Chat e escolha uma resposta. Início volta ao celular. E ou W levanta na tela inicial. A sessão termina ao recarregar o HTML.

Em cozinha.js, E na bandeja confirma o ingrediente e solicita o fechamento. O movimento verifica a distância do jogador ao arco percorrido pela porta em cada quadro. Saia do caminho para retomar automaticamente.

## Refeição e lavagem

maoscozinha.js cria as poses para apoiar o prato e a tigela, segurar o talher e lavar cada peça. refeicao.js coordena os gestos e gera as louças, comida, utensílios, água, queimador e sons contínuos. cozinha.js coordena os estados de preparo, prato servido e prato sujo. O modelo fica disponível para I apenas quando servido. E come ou lava conforme o estado. A próxima receita fica disponível depois da lavagem.

Na pasta jogo/, execute `node build.cjs` e `node teste.cjs --atividades`. A captura preparo.jpg registra o queimador. sopa.jpg, macarrao.jpg e louca.jpg registram a pose em primeira pessoa.

## Menu Revista e abertura

O index.html referencia o PNG original em ../referencias/silver-feather-logo.png e as fotos locais. menu.js contém a navegação, o temporizador de 7 segundos, a configuração e o mapa de teclas. O navegador salva as escolhas em ap18-preferencias. As teclas de ação também valem para leitura, TV, celular e computador. Esc é reservado. O volume geral controla os dois canais do Web Audio.

Execute `node build.cjs` em jogo/ para incorporar scripts e imagens no HTML independente. Para atualizar as fotos depois de mudar o apartamento, faça um primeiro build, execute `node teste.cjs --fotos` e reconstrua o HTML. Esse modo sobrescreve somente sala.jpg, cozinha.jpg, quarto.jpg e escritorio.jpg a partir do jogo sem HUD. A regressão normal preserva as fotos. Use `node teste.cjs --menu` para verificar a abertura e as opções.
