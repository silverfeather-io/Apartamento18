# Arquitetura e execução

## Organização

O projeto usa scripts JavaScript carregados em ordem pelo HTML. Os módulos compartilham o escopo do navegador. A pasta jogo contém os fontes editáveis e as imagens. O HTML na raiz é uma distribuição gerada com os scripts e imagens incorporados.

## Componentes

| Arquivo | Responsabilidade |
| --- | --- |
| jogo/index.html | Estrutura da interface, estilos, menu, HUD, inspeção e despedida |
| jogo/three.js | Biblioteca Three.js incluída no projeto |
| jogo/mundo.js | Cena, câmera, renderizador, iluminação, geometria básica e colisões |
| jogo/casa.js | Móveis, objetos e informações de inspeção |
| jogo/arte.js | Acabamentos, cidade, vegetação e elementos visuais |
| jogo/extensao.js | Sofá, porta, hall e chamada de elevador |
| jogo/malhas.js | Dados V3 e exportação das malhas geradas no Blender |
| jogo/cidade.js | Viagem, exploração, estabelecimentos e encerramento |
| jogo/percurso.js | Colisões, limites, lagos e mapa |
| jogo/urbano.js | Cena externa, materiais, efeitos e carregamento de detalhes |
| jogo/maos.js | Geometria adaptada das mãos |
| jogo/leitura.js | Livro e animação das mãos durante a leitura |
| jogo/atividades.js | Seleção contextual, TV, controle e minijogo |
| jogo/refeicao.js | Pratos, mãos, refeição, água e queimador |
| jogo/cozinha.js | Geladeira, corte, preparo e estados da cozinha |
| jogo/lavanderia.js | Máquina, física aproximada, visor e áudio do motor |
| jogo/aplicativos.js | Interfaces do celular, conversa, calculadora e cotação |
| jogo/celular.js | Modelo do aparelho, câmera, pose e entrada por projeção |
| jogo/jogo.js | Laço principal, controles, movimento, inspeção e áudio |
| jogo/menu.js | Menu Revista, opções, teclas e preferências |
| jogo/build.cjs | Geração do HTML independente |

## Cena e coordenadas

As unidades da cena são metros. A geometria utiliza grupos Three.js e primitivas como caixas, esferas, cilindros e superfícies. Materiais e texturas são criados em código, inclusive por Canvas 2D. A iluminação combina luz direcional, hemisférica e preenchimento. Sombras usam mapa de 2048 × 2048.

Os objetos interativos são associados a malhas por referências de seleção. Um raio lançado pelo centro da câmera identifica a primeira superfície visível. Os bloqueios de movimento usam retângulos no plano horizontal e verificações adicionais para portas e atividades.

## Ciclo de quadro

O laço usa requestAnimationFrame. Calcula o tempo transcorrido, atualiza música e atividades, aplica movimento e câmera quando permitido e renderiza a cena. O passo de movimento é limitado para reduzir saltos em quadros demorados. A atualização das atividades distingue o tempo de exploração do tempo em menus e inspeção.

Os modos principais são menu, exploração, inspeção e encerramento. Algumas atividades usam foco próprio, como TV, minijogo, celular e lavagem. O foco salva posição, orientação e campo de visão para restaurar a exploração ao sair.

## Entrada e câmera

A câmera usa perspectiva e rotação em ordem YXZ. A captura do ponteiro permite olhar sem limites de tela. Perda de foco ou de captura durante a exploração pode pausar a sessão. O processamento limita picos de movimento do mouse e a inclinação vertical.

A inspeção usa uma cena separada. O fundo é capturado da exploração sem o objeto selecionado, reduzido e desfocado. O objeto é centralizado e escalado conforme seus limites geométricos.

## Áudio

Web Audio é iniciado após a ação de jogar. Há um ganho geral e canais separados para música e efeitos. A música é agendada por osciladores com envelopes de ganho. Efeitos de papel, campainha, cozinha, água e motor são sintetizados no navegador. A distância influencia determinados sons. A visibilidade da aba controla a suspensão e retomada do contexto de áudio.

## Persistência

A chave ap18-preferencias guarda volumes, sensibilidade, movimento reduzido e mapa de teclas no armazenamento local. A chave ap18-intro do armazenamento de sessão evita repetir o tutorial. Falhas de armazenamento são tratadas com valores padrão. O estado das atividades permanece em memória.

## Dependências

O jogo distribuído inclui Three.js e funciona sem instalação. A geração do HTML usa Node.js e módulos nativos. Alguns utilitários opcionais de preparação dependem do workspace original SilverAsset, conforme descrito no guia de desenvolvimento.
