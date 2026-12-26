# Apartamento 18 · Batentes e metrô

[Guia da expansão](../README.md) · [Jogo local](../../../Apartamento%2018.html) · [Medições anteriores](antes/acabamentos.json) · [Medições atuais](depois/acabamentos.json)

## Saída da estação

| M2 antes | M2 depois |
| --- | --- |
| ![Vão acima da placa Street](antes/m2-saida.jpg) | ![Fechamento em azulejo com friso e suporte](depois/m2-saida.jpg) |

A galeria tem 3,40 m de pé-direito e o teto do mezanino fica a 4,81 m. A peça do Blender fecha os 1,41 m restantes, prolonga o revestimento e dá apoio à placa. A peça é compartilhada pelas três estações. O acesso de M2 inverte o eixo transversal. Por isso a validação percorre cada estação.

| Estação | Saída | Guichê | Catracas e acesso livre | Rolantes | Plataforma |
| --- | --- | --- | --- | --- | --- |
| M1 Mirante | [Rua](depois/m1-saida.jpg) | [Frente](depois/m1-guiche.jpg) · [Lado](depois/m1-lateral.jpg) | [Mezanino](depois/m1-mezanino.jpg) | [Descida](depois/m1-descida.jpg) · [Subida](depois/m1-subida.jpg) | [Ilha](depois/m1-plataforma.jpg) |
| M2 Santa Aurora | [Rua](depois/m2-saida.jpg) | [Frente](depois/m2-guiche.jpg) · [Lado](depois/m2-lateral.jpg) | [Mezanino](depois/m2-mezanino.jpg) | [Descida](depois/m2-descida.jpg) · [Subida](depois/m2-subida.jpg) | [Ilha](depois/m2-plataforma.jpg) |
| M3 Acácias | [Rua](depois/m3-saida.jpg) | [Frente](depois/m3-guiche.jpg) · [Lado](depois/m3-lateral.jpg) | [Mezanino](depois/m3-mezanino.jpg) | [Descida](depois/m3-descida.jpg) · [Subida](depois/m3-subida.jpg) | [Ilha](depois/m3-plataforma.jpg) |

## Geometria e circulação

- As laterais do tampo coincidiam com as superfícies externas dos apoios. A madeira agora avança 4 cm de cada lado. A parede continua atrás do tampo, sem fresta. O monitor tem uma só face de exibição.
- Os pisos e tetos substituem os recortes das cabines do metrô. As cabines, portas, comandos e colisões correspondentes foram retirados. As duas rolantes ligam o mezanino à plataforma. Os elevadores do residencial e da Torre Aurora permanecem.
- As faixas de segurança e as bordas dos degraus usam superfícies separadas dos pisos. Os revestimentos, as bases dos pilares e os encaixes das catracas também foram ajustados.
- Nos oito vãos internos, a alvenaria e a madeira dividiam uma faixa de 22,5 mm sobre a porta. A travessa de madeira agora termina na base da alvenaria e os montantes terminam sob a travessa. O acabamento também foi revisto na [porta 18](depois/entrada.jpg), nas [portas vizinhas](depois/vizinho.jpg) e no elevador do hall.

| Área | Antes | Depois |
| --- | --- | --- |
| Acesso à plataforma de M2 | ![Cabine na circulação](antes/m2-mezanino.jpg) | ![Passagem para as rolantes](depois/m2-mezanino.jpg) |
| Lateral do guichê | ![Tampo coincidente](antes/m2-lateral.jpg) | ![Tampo saliente](depois/m2-lateral.jpg) |
| Batente da sala | ![Madeira e alvenaria sobrepostas](antes/interno.jpg) | ![Junção corrigida](depois/interno.jpg) |

## Comparação em movimento no Safari

Safari 27.0.1, WebGL 2, 800 × 500. Para cada ponto, a câmera percorre 32 posições laterais e retorna ao centro. A medida é a diferença entre o maior e o menor brilho médio de um quadrado de 3 × 3 pixels no centro, na escala de 0 a 255. Os pixels são lidos antes de gerar os JPEGs. Valores menores indicam menos variação na região observada. A medida também responde a sombras, texturas, bordas e objetos que passam à frente do ponto.

| Ponto observado | Antes | Depois |
| --- | ---: | ---: |
| [Sala voltada para o corredor](depois/interno.jpg) | 57 | 0 |
| [Cozinha em ângulo livre](depois/cozinha.jpg) | 46 | 0 |
| [Lavanderia](depois/lavanderia.jpg) | 52 | 0 |
| Batentes 1, 2 e 3 vistos do corredor | 43, 43, 43 | 0, 0, 0 |
| Batentes 4, 5 e 6 vistos do corredor | 54, 54, 54 | 0, 1, 1 |
| Lateral do tampo em M1, M2 e M3 | 72, 72, 72 | 0, 0, 0 |
| Piso na antiga posição das cabines em M1, M2 e M3 | 27, 16, 27 | 0, 0, 0 |
| Vista da plataforma em M1, M2 e M3 | 11, 12, 11 | 0, 0, 0 |
| Catraca em M1, M2 e M3 | 2, 3, 2 | 2, 3, 2 |

A vista frontal da cozinha registrou 78 antes e 42 depois. Nessa trajetória, a geladeira passa sobre o ponto medido. Compare o [início](depois/cozinha-frente-0.jpg) e o [fim](depois/cozinha-frente-31.jpg). A segunda trajetória mantém o mesmo alvo visível. A abertura acima de Street, por sua vez, era estática e exigiu uma conferência visual e geométrica. Os resultados se limitam aos pontos testados.

## Reprodução

Na raiz, com Node e Safari no Mac, execute os comandos abaixo. O servidor temporário aceita conexões apenas pela interface local. A aba de teste usa uma cópia instrumentada do HTML com relógio controlado e sem captura do ponteiro. O arquivo de jogo permanece independente.

```sh
node cidade/validar.cjs
node cidade/validar-horizonte.cjs
node cidade/validar-linha.cjs
node cidade/validar-portas.cjs
node cidade/validar-profundidade.cjs
node jogo/teste-safari.cjs
```

O teste no Safari começa no apartamento e usa o elevador residencial para carregar o térreo. Posiciona a câmera no início de cada escadaria, caminha com as colisões do jogo, atravessa o acesso livre, desce, passa pela área antes ocupada pela cabine, sobe pela outra rolante, atravessa uma catraca e retorna à rua. A simulação avança por passos controlados. A verificação de embarque e desembarque usa um teste separado em Node com 72 combinações.

A verificação das 15 peças exportadas encontrou zero triângulos idênticos dentro de cada peça. Sobre a abertura da saída, os 1.856 pontos antes descobertos agora têm cobertura. Nos recortes antigos, os 2.208 pontos do piso e os 2.208 do teto também têm cobertura. A abertura das rolantes continua livre. A busca por duplicatas exatas é complementada pelos testes de planos e imagens, porque duas faces diferentes podem ocupar o mesmo espaço.

Para repetir a comparação, informe o caminho do HTML anterior em `AP18_ANTES`. A opção `AP18_SHOTS` define a pasta de saída. Sem ela, o teste imprime o caminho temporário. Com as duas versões, as subpastas são `antes` e `depois`.

| HTML | SHA-256 |
| --- | --- |
| Anterior | `ffbd9f9d5dbe8b59992fe4e8dc1d3c7f84dd0c8fe09817680a8886aa1527896b` |
| Atual | `b43fe2b07a668c7447a41cad8daed0c8bb1e63ef489213831dc3cf2966c7783f` |
