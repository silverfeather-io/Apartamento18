# Revisão 6 · Luz

A base é jogo-revisado, preservada com as versões anteriores. Mantivemos Three.js, WebGL 2, o apartamento de 12 × 9 m e o pé-direito de 2,8 m. Hall e cabine estendem a planta a leste. As decisões sobre a câmera e a saída exclusiva com E prevalecem sobre o texto antigo do briefing.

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
