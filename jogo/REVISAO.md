# Revisão 6 · Luz

O histórico das edições publicadas está no Git. Mantivemos Three.js, WebGL 2, o apartamento de 12 × 9 m e o pé-direito de 2,8 m. Hall e cabine estendem a planta a leste. As decisões sobre a câmera e a saída exclusiva com E prevalecem sobre o texto antigo do briefing.

## Verificações no Chrome em modo headless

- Abertura do protótipo da Forja e seis testes da base antiga aprovados. A nova edição executou pelo HTML independente.
- A malha de 10 cm encontrou 5.015 posições conectadas dentro do apartamento. Os seis ambientes e o corredor são alcançáveis. Foram testadas as quatro direções, corrida, janela e limites de rotação, inclusive inversão e pico simulado do mouse.
- Os 49 objetos foram alcançados pela mira. Os testes verificaram bloqueio de movimento, rotação, zoom, permanência na inspeção com Esc e perda de captura, saída com E e restauração da posição. A inspeção do controle foi capturada com o fundo desfocado.
- A área de interação original do sofá cobria as almofadas. A mira agora usa as peças visíveis. A simulação testou sentar, bloqueio de movimento, virada a partir de 10 s, curvatura e chegada à esquerda, nova página e retorno com W.
- O teste verificou a mira na porta e no botão, bloqueio antes da abertura, colisão da folha aberta, acesso ao hall, entrada na cabine, despedida, reinício e tutorial de cinco segundos sem repetição.
- Nenhum dos 58 retângulos de colisão se sobrepôs a outro em mais de 7 cm nos dois eixos. Revisamos capturas dos ambientes e das duas faces do hall. Corrigimos a perda de caixilhos ao agrupar instâncias e a posição da prateleira da lavanderia. Retângulos não validam todos os detalhes das malhas decorativas.
- O contexto de áudio iniciou e a música foi agendada. Qualidade de escuta, conforto com mouse físico e taxa de quadros em outras GPUs exigem avaliação humana. O reflexo do banheiro mostra o cenário, sem avatar corporal. O jogo não salva progresso.


## Revisão 7 · Mãos de leitura

A pose usa a malha de David Fischer com materiais de pele e unhas. Os pulsos acompanham a virada em direções opostas e voltam à posição inicial. O teste do Chrome confirmou duas mãos, a geometria carregada, os dois materiais, o deslocamento durante a virada e o retorno com W. Os demais testes da revisão anterior também passaram. Os arquivos leitura.jpg e virada.jpg mostram a postura em repouso e em movimento.

## Atividades · revisão 12

Base recuperável em silverfeather-io/Apartamento18, commit fc2c098f90b2b6e87cfe1f05aaa6127cef78368b. A comparação inicial com a main não apontou diferenças nos fontes, no HTML ou no README. A abertura original no Chrome e as 49 inspeções passaram antes das mudanças.

### Implementação

- casa.js e arte.js removem a planta que encobria a televisão, ajustam a bancada e liberam espaço para os modelos interativos. index.html, atividades.js e jogo.js integram controles, avisos, telas em perspectiva e retorno à câmera. Jardim Suspenso usa mosaicos originais em uma grade 10 × 20.
- cozinha.js controla a geladeira com dobradiça e colisão, seleção, transporte, corte e cozimento. A panela conserva o prato sem opção de consumo. O próximo preparo substitui o anterior.
- lavanderia.js usa seis malhas deformáveis e integração física em passos de até 1/90 s. Uma superfície de 96 amostras acompanha o movimento e os impactos das roupas. O shader usa a imagem do tambor para representar refração, gotas, brilho e espuma. É uma aproximação em tempo real da superfície visível, sem simulação volumétrica do líquido. A carga e a retirada são mudanças de estado. A tampa frontal não abre. O ciclo dura 32 segundos de atividade e pausa no menu e na inspeção.
- Os modelos do pacote de referência permanecem preservados. O HTML inclui a nova geometria, todos os efeitos, a mão e o áudio sem buscar arquivos pela rede.

### Verificação realizada

Node 22 e Chrome headless no Windows com WebGL 2 e SwiftShader. Comandos executados a partir de jogo, após node build.cjs.

| Teste | Resultado |
| --- | --- |
| node teste.cjs | 5.081 posições conectadas na malha de 10 cm, seis cômodos e corredor. Todas as 48 inspeções restantes passaram, inclusive monitor e cesto. Filtro da câmera, zoom, Esc, E e retorno aprovados. |
| node teste-revisao.cjs | 57 volumes cadastrados sem interseção superior a 7 cm em ambos os eixos. Leitura, mãos, virada, W, porta, bloqueios do elevador, encerramento, reinício e tutorial aprovados. |
| node teste.cjs --atividades | Duas sequências de TV com quatro imagens distintas. Toque curto, cancelamento, anel e espera real de três segundos. Bordas, remoção de linha, pontos, derrota, reinício e saída. Preparo de legumes e carne. Dois ciclos de roupa, nível, onda, tecido em movimento, distância do motor, desligamento, retirada e retorno do cesto. |

Os testes de máquinas de estado aceleram parte dos ciclos. As capturas mostram as atividades renderizadas. Os testes verificam o ganho de áudio programado e as entradas simuladas. A avaliação de volume em alto-falantes, de conforto com mouse físico e de desempenho em outras placas permanece manual.

### Falhas encontradas e corrigidas

1. Ao cozinhar novamente e mirar entre os dois cortes de carne, a seleção atingia a geladeira. A bandeja ganhou um volume de seleção contínuo e a dobradiça atualiza sua matriz a cada passo. Os dois preparos completos passaram.
2. O nome do ambiente encobria as instruções e a indicação de tempo cobria o visor. O nome some enquanto há orientações e o aviso da máquina passou para baixo. E oferece enquadramento próximo e W ou E restaura a posição.
3. A primeira aferição do nível da água esperava uma altura anterior ao ajuste visual. A verificação agora compara o valor calculado com a nova altura de equilíbrio e testa a perturbação das ondas separadamente. Os dois ciclos passaram.

## Celular no banheiro · entrega local

### Testes executados

Windows, Chrome em modo headless com WebGL por software, HTML local gerado com node build.cjs. As verificações abaixo passaram.

- node teste.cjs --celular. Mirar o vaso, pressionar E, navegar por cliques e rolar o Mural. A curtida persistiu na segunda entrada. E e W dentro do aplicativo mantiveram a pose. A calculadora chegou a 128, tratou divisão por zero e voltou a calcular após limpar. Mesa permitiu alterar quantidades, remover e confirmar a simulação.
- Bitcoin. A consulta real da CoinLore funcionou a partir de file://. A rede desativada no navegador e as respostas HTTP de falha simuladas verificaram a indicação de dado antigo ou indisponível. O relógio de teste verificou cache e expiração.
- Pausar e retomar no Mesa conservou o aplicativo e o cursor. Após Início, W e E restauraram a posição, os ângulos e o campo de visão registrados. O aparelho da sala abriu em inspeção.
- node teste.cjs. Câmera, 5.081 posições alcançáveis, 48 inspeções sem falha, desfoque, Esc e E passaram.
- node teste.cjs --atividades. TV, monitor, entrada no jogo após três segundos, geladeira, legumes, carne, água e dois ciclos da lavadora passaram.
- node teste-revisao.cjs. Sofá, porta, elevador, final, tutorial e reinício passaram. Nenhuma sobreposição detectada entre os 57 blocos verificados.

### Avaliação visual e limites

A primeira pose esticava o pulso e expunha pontas dos dedos à direita. Ajustei a deformação, o ângulo e a escala da mão, além da trama das calças. Repeti o teste do celular. Nas capturas celular.jpg e mural.jpg o polegar repousa na borda sem cobrir os controles. Em verso.jpg aparecem o vidro verde e as duas lentes. A conferência por capturas não avalia conforto com mouse físico, todas as trajetórias de entrada ou qualidade sonora. A disponibilidade da cotação depende da rede e do serviço externo.

## Revisão 18 · geladeira e Lilian

Windows, Chrome headless com WebGL por software e HTML local reconstruído por node build.cjs. Alterações em cozinha.js, aplicativos.js e celular.js, com cobertura em teste-atividades.cjs e teste-celular.cjs. Atualizados os dois README, esta revisão, estado.json, decisoes.md, HTML e ZIP.

### Reprodução e testes executados

- Antes da correção, abrir a geladeira de longe e aproximar o personagem até x 6,59 e z 2,31 para escolher a bandeja com E falhou na verificação da fase levar. A segurança bloqueava também a retirada. Agora os dois ingredientes ficam disponíveis para a tábua, a porta espera sem atingir o jogador e termina de fechar ao recuar para z 1,61. O teste --atividades passou com dois preparos, reabertura e ambas as escolhas sem obstrução, com movimento já em curso após 0,2 s e porta fechada após 1,5 s.
- --celular --chat passou. O teste combina avanço do relógio em código com espera real e eventos de teclado e mouse. Verificou ausência antes de 15 s, saída antecipada, pausa, aviso sem troca de aplicativo, retorno com mensagem não lida, acesso via Chat e via aviso sobre o Mural, recusa, histórico, encerramento e reinício por recarga. Todas as ramificações foram percorridas em memória.
- teste.cjs e --celular passaram com 5.081 posições, 48 inspeções, câmera, fundo, Esc, E, aplicativos anteriores, cotação real e falhas simuladas. --atividades passou também para TV, monitor, entrada no jogo, lavadora e dois ciclos. teste-revisao.cjs confirmou sofá, porta, elevador, final e reinício.

### Conferência visual

Em notificacao.jpg e lilian.jpg conferi o aviso, selo de não lida, balões e opções na tela do aparelho. A mão e o modelo foram preservados. Permanecem para avaliação humana o conforto do movimento em hardware real e a leitura em outras resoluções.

## Revisão 20 · refeição, pia, queimador e áudio

Base local integrada em refeicao.js, casa.js, cozinha.js, atividades.js, jogo.js e index.html. Atualizados teste-atividades.cjs, instruções, créditos, manifesto, decisões, estado, HTML e ZIP.

### Execução

Windows, Chrome headless com SwiftShader, janela 1080 × 700 e HTML reconstruído com node build.cjs. Os testes de cozinha aceleram o relógio em passos de 1/60 s entre capturas.

- node teste.cjs --atividades passou. Cozinhar legumes e depois carne, mirar o prato entre fogão e pia, inspecionar com I e sair com E. E iniciou cada refeição. O teste confirmou retorno à posição salva, permanência do prato ao sair da pia, nova aproximação e lavagem. As duas ações mantiveram estado com o menu aberto. A geometria do jato mudou durante a lavagem e o fluxo cessou ao concluir. A próxima receita ficou disponível. TV, monitor, geladeira e dois ciclos de lavanderia passaram.
- A primeira verificação da mira na pia falhou ao avançar a animação sem renderização intermediária. A matriz do prato agora é atualizada na transferência. O teste do ganho inicialmente lia o áudio durante o fade. Depois de 850 ms, o ganho ficou abaixo de 0,001. A meta de ganho do gás a distância ficou abaixo de 30% do valor próximo. A altura da chama variou e o queimador apagou ao servir.
- node teste.cjs passou com câmera, 5.081 posições acessíveis e 48 inspeções. node teste-revisao.cjs passou com sofá, porta, elevador, final e reinício. As execuções --celular e --celular --chat passaram, incluindo a cotação, o modo offline e os ramos de Lilian.

### Avaliação visual e limites

Conferi as capturas de preparo, sopa, macarrão e lavagem. Ajustei comprimento das mangas, pegada, visibilidade do horizonte, torneira e enquadramento do jato. A água usa malha deformada com transmissão óptica, partículas e espuma animada. O movimento dos líquidos e das mãos é dirigido por animação. Não há simulação hidrodinâmica nem colisão individual dos dedos. Capturas não garantem ausência de interseções em todos os quadros. O teste de áudio cobre controles e ganho. Escuta em alto-falantes e desempenho em GPUs diferentes continuam pendentes.

## Revisão 23 · Revista

Checkpoint temporário do ZIP anterior verificado por SHA-256 antes da edição. A integração inclui index.html, menu.js, jogo.js, atividades.js, cozinha.js, refeicao.js, lavanderia.js e build.cjs. Foram atualizados teste.cjs, teste-revisao.cjs, teste-celular.cjs, documentação, decisões e estado. teste-menu.cjs verifica o novo fluxo. A distribuição inclui o PNG original e as quatro fotos renderizadas em 1920 × 1080.

### Testes executados

Windows, Chrome headless, SwiftShader, HTML local. Em jogo/, node teste.cjs --fotos gerou as vistas sem HUD. node build.cjs incorporou os scripts e as cinco imagens.

- node teste.cjs --menu. A marca ficou em tela por aproximadamente 2,45 s até a liberação do menu. Sem áudio antes da entrada. Troca automática, anterior, próxima, indicadores, pausa, opções, volta com Esc e cliques repetidos passaram. A música ficou em zero com o ganho dos efeitos em 0,63. A tentativa de usar W para interagir foi recusada. Q substituiu E inclusive na inspeção. A escolha sobreviveu à recarga e a restauração recuperou E. Com falhas simuladas do logo, primeira foto e armazenamento, abriu na cozinha com valores padrão. Nenhum erro novo apareceu no console monitorado.
- node teste.cjs. Câmera, 5.081 posições, 48 inspeções, Esc, E e fundo passaram. --atividades confirmou TV, monitor, geladeira, sopa, macarrão, louça e dois ciclos da lavadora. teste-revisao.cjs verificou sofá, elevador, fim, tutorial de cinco segundos e reinício. --celular e --celular --chat passaram, inclusive cotação, pausa e diálogo.

### Avaliação visual

Conferi a marca, o menu e as quatro fotos em 640 × 360 e 1064 × 605. Veja ambientes.jpg e opcoes.jpg. A verificação dos volumes mediu ganhos do Web Audio. A escuta em equipamento físico e a captura do mouse fora do Chrome automatizado permanecem sem avaliação humana.


## Cidade V3

O [relatório de integração urbana](../docs/cidade/README.md) reúne os resultados da nova cabine, do lobby, da mobilidade e das atividades externas, além das regressões domésticas. A cabine oferece seleção de andar. O encerramento passou para o menu de pausa. As revisões acima registram o comportamento histórico.


### Correção de superfícies e Lavanderia Nuvem

O teste de movimento em `teste-estabilidade.cjs` cobre a rua, o tapete e a parede lateral externa. O teste de percurso verifica as oito máquinas, duas cargas simultâneas, o nível da água, os tecidos, a pausa e a câmera de observação. O [guia da cidade](../docs/cidade/README.md) contém as capturas comparativas e as instruções para regenerar a cena.
