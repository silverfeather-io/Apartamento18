# Mecânicas e estados

## Seleção e interação

A função target em jogo.js lança um raio pelo centro da câmera. A primeira superfície visível dentro do alcance pode apontar para um objeto interativo. O objeto guarda o nome e o texto de inspeção. As atividades interceptam a interação contextual antes de abrir a inspeção comum.

O movimento verifica os blocos da planta e as restrições das atividades. A movimentação é dividida em pequenos passos para reduzir a passagem por obstáculos. A câmera limita a inclinação e descarta deslocamentos anormais do mouse.

## Inspeção

A malha selecionada é clonada para uma cena de apresentação. O enquadramento usa a caixa delimitadora do objeto. O fundo é uma captura desfocada da cena com o objeto oculto. Arrastar aplica rotação e a roda altera o zoom dentro de limites. Ao sair, o jogador retorna à exploração.

## TV

A TV começa desligada. Pegar o controle muda o enquadramento e mostra o controle em primeiro plano. F alterna a energia e A ou D selecionam um dos quatro canais. As imagens são desenhadas em Canvas e aplicadas à tela. E devolve o controle.

## Leitura

Sentar salva a posição e os ângulos anteriores. A câmera assume a posição de leitura. O tempo determina a virada de página a cada dez segundos. As mãos acompanham a animação. W restaura a posição salva.

## Jardim Suspenso

O monitor distingue um toque curto de uma pressão de três segundos. A pressão completa inicia o jogo e uma pressão intermediária pode ser cancelada.

A grade tem 10 colunas e 20 linhas. As peças são selecionadas de um conjunto embaralhado. A e D movem, W gira, S acelera a queda e Espaço solta. A rotação tenta pequenos deslocamentos laterais quando encontra uma borda. Linhas completas são removidas e a velocidade aumenta conforme o número de linhas. A prévia mostra a posição de queda. R reinicia após a derrota e E sai.

## Cozinha

A sequência principal passa pelos estados livre, levar, tábua, cortar, cortado, panela, fogo, pronto e sujo.

1. Abra a geladeira e escolha carne ou legumes.
2. Leve o ingrediente à tábua e use a faca.
3. Recolha os pedaços e interaja com o fogão ou a panela.
4. Aguarde aproximadamente nove segundos de cozimento.
5. Coma o prato servido. I permite inspeção antes da refeição.
6. Lave o prato na pia para liberar o próximo preparo.

A porta da geladeira verifica a área de movimento e espera quando o jogador bloqueia seu percurso. O corte anima a faca e os pedaços. O cozimento anima chama, bolhas e vapor. A refeição e a lavagem usam poses e movimentos dirigidos em refeicao.js. A água combina geometria animada, partículas e espuma. Sons de gás, água e fervura mudam conforme o estado e a distância.

## Lavanderia

A sequência passa por cesto, transporte, carregada, lavagem, fim e roupas limpas. O ciclo dura 32 segundos e inclui enchimento, lavagem, drenagem, centrifugação e finalização.

Na Lavanderia Nuvem, as oito lavadoras usam o mesmo modelo, o mesmo ciclo e a mesma câmera da unidade doméstica. O cesto coletivo permite pegar uma nova carga enquanto outra máquina está ocupada. O jogador leva uma carga por vez. A lavanderia do apartamento conserva seu próprio cesto e seu estado.

O tambor usa malhas deformáveis para roupas e uma aproximação da superfície da água. O visor mostra a fase e o tempo restante. O vidro usa um shader para representar gotas, refração e espuma. O som do motor acompanha a velocidade e a distância. Durante a lavagem, a câmera pode aproximar o visor. Ao concluir, retire as roupas e devolva ao cesto.

## Celular

O modelo tem tela, bordas, câmeras e botões geométricos. Uma cena de primeiro plano mostra o aparelho e a mão. Os cliques são projetados sobre a tela para encontrar coordenadas da interface. O aparelho decorativo da sala conserva a tela inicial.

| Aplicativo | Estado e comportamento |
| --- | --- |
| Mural | Quatro perfis fictícios, imagens ilustradas, rolagem e curtidas na sessão |
| Calculadora | Entrada decimal, operações sequenciais, apagar, limpar e tratamento de divisão por zero |
| Mesa | Cardápio fictício, quantidades, cesta e confirmação simulada |
| Bitcoin | Consulta BTC/USD, horário local, estado da conexão, cache e histórico da sessão |
| Chat | Mensagem de Lilian, aviso, respostas ramificadas e histórico local |

O Chat inicia após 15 segundos de uso ativo do celular. Sair antes reinicia a contagem. Se o Chat estiver aberto quando a mensagem chegar, ela aparece diretamente. Caso contrário, um aviso permite abrir a conversa. As escolhas podem encerrar a conversa. O histórico permanece até recarregar o jogo.

A cotação usa uma consulta HTTPS à CoinLore. O código valida símbolo, identificador e preço. O cache dura 60 segundos e tentativas têm intervalo mínimo de 15 segundos. Uma falha mantém o último valor disponível com indicação de desatualização. Sem leitura anterior, a interface informa indisponibilidade.

## Porta e elevador

A porta 18 gira pela dobradiça e verifica a posição do jogador antes de fechar. As demais portas do hall são cenográficas. O botão do elevador abre a cabine. A cabine oferece térreo e 18º andar. A viagem preserva os objetos e o ciclo de luz. O menu de pausa permite encerrar e voltar para casa com a sessão reiniciada.

## Tempo e pausa

As atividades usam tempo de atualização do jogo. A pausa interrompe o avanço das atividades. A perda de foco pode abrir o menu. A leitura usa o tempo decorrido para virar páginas. O estado das atividades não é persistido após recarga.
