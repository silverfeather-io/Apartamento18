# Apartamento 18
Silver Feather Studios • edição para PC

Abra **Apartamento 18.html** com dois cliques no Chrome ou Edge com WebGL 2. O arquivo funciona sozinho, inclusive offline. Para executar os fontes diretamente, abra jogo/index.html com os demais arquivos na mesma pasta.

Clique em Entrar. Caminhe com WASD e segure Shift para correr. Mova o mouse para olhar. Aproxime-se da mesa da sala e mire a moeda perto do celular. Quando aparecer o nome, pressione E. Arraste para girar e use a roda para ajustar a distância. Somente E encerra a inspeção. Esc não tem efeito nela. Se necessário, clique no cenário para voltar a controlar a câmera. Se a captura estiver bloqueada, arraste para olhar. Esc durante a exploração abre o menu. Ajuste a sensibilidade ou leve a música até zero para silenciar.

Explore pelo tempo que quiser. Os objetos revelam lembranças da pessoa que mora ali. Não há placar, missão, salvamento ou final obrigatório. A interação é de observação. Os eletrodomésticos são cenográficos e o espelho é estilizado, sem reflexo em tempo real.

## Projeto
- index.html contém a interface em português.
- mundo.js define a planta de 12 × 9 m, materiais, iluminação, vista e formas de modelagem.
- casa.js contém móveis, modelos procedurais, textos, sombras e aves.
- jogo.js implementa os controles, a inspeção e a trilha instrumental original em Web Audio.
- three.js reúne o núcleo e o renderizador de Three.js r188 sob licença MIT em THREE-LICENSE.txt. Não há outros recursos externos em tempo de execução.
- Dentro de jogo, rode node build.cjs com Node 22 para reconstruir o HTML na pasta superior. O arquivo three.js já está pronto. vendor.cjs é apenas o utilitário opcional usado para empacotar a cópia local do Three.js no workspace original.
- Rode node teste.cjs na mesma pasta para verificar a versão independente. O teste usa Chrome no caminho padrão do Windows, perfil temporário e Node 22. Ele atualiza as capturas JPG.

## Verificação
O Chrome em modo headless abriu o HTML independente. A busca na malha de 10 cm encontrou 5.006 posições conectadas, com acesso aos seis ambientes e corredor. O teste encontrou linhas de mira para 49 de 49 objetos e simulou E, bloqueio de movimento, giro, limite de zoom, permanência com Esc, saída com E e restauração da posição. Também verificou corrida, colisão com a janela e início do contexto de áudio. As imagens dos seis ambientes e do controle foram revisadas. Os testes simulam entradas, sem validar a captura física do mouse nem a qualidade sonora em alto-falantes.
