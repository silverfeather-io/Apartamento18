# Apartamento 18

Silver Feather Studios | Exploração em primeira pessoa para PC

Abra **Apartamento 18.html** no Chrome ou Edge com WebGL 2. O arquivo contém todo o jogo e funciona offline. Para editar as cenas, abra jogo/index.html com os arquivos vizinhos na mesma pasta.

![Manhã na sala](sala.jpg)

## Exploração

Clique em Entrar. Caminhe com WASD, corra com Shift e olhe com o mouse. Esc pausa durante a exploração. No menu, ajuste a sensibilidade e o volume. O valor zero silencia também os efeitos. O tutorial aparece por cinco segundos na primeira entrada da aba.

- Aproxime-se de um objeto até o nome aparecer na mira. E abre a inspeção, arrastar gira e a roda ajusta a distância. Só E fecha. Se o navegador soltar o mouse, clique na cena para recapturá-lo ou arraste para olhar.
- Mire o assento ou o encosto do sofá e aperte E. As almofadas têm inspeção própria. O livro tem cinco cenas ilustradas, em ciclo. A folha começa a passar a cada dez segundos. W levanta e restaura a posição anterior.
- Siga pelo corredor até a porta 18. Use E para abrir. Dê um passo para trás se estiver na trajetória da porta. As portas 14 a 17 são cenográficas.
- No hall, mire o botão à direita do elevador e aperte E. Entre na cabine para encerrar. Voltar para casa reinicia o jogo. Não existe tempo limite ou obrigação de sair.

![Leitura](leitura.jpg)

## Edição e dependências

Rode os comandos abaixo dentro de jogo com Node 22. Os testes usam o Chrome no caminho padrão do Windows em um perfil temporário. Eles atualizam as capturas locais.

```
node build.cjs
node teste.cjs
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

Os 55 arquivos GLB ficam em ../assets/modelos. O jogo já inclui a pose das mãos. Os utilitários opcionais preparar.mjs e exportar.cjs rodam a partir de jogo no workspace original com a biblioteca SilverAsset e o FBX em ../assets/maos/fps-hands.fbx. Não são necessários para jogar nem para reconstruir o HTML.
