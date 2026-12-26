# Torre Aurora no Safari

[Guia da cidade](../README.md) · [Teste da torre](../../../jogo/teste-torre.cjs)

## O que mudou

A câmera precisava enxergar tanto o vidro da cabine a centímetros de distância como as janelas e as faixas de trânsito a centenas de metros. A projeção de 0,13 a 1.150 m perdia precisão ao fundo. Por exemplo, a 400 m, um passo de profundidade de 24 bits representava cerca de 7 cm, mais que o afastamento de várias janelas e marcações.

Acima de 17 m, duas câmeras com o mesmo ponto de vista compartilham o alvo de renderização. A projeção da cidade afasta o plano próximo até 12 m. A cabine, o fuste e o salão usam a camada 1, com profundidade reservada ao primeiro plano. As duas vistas recebem o mesmo pós-processamento. A câmera de interação mantém seus parâmetros.

Antes, acima de 9 m, o jogo desenhava de uma vez todas as árvores e luminárias em detalhe. O Blender agora gera variantes para a vista distante em [distancia.py](../../../cidade/distancia.py), chamado por [modelar.py](../../../cidade/modelar.py). Elas usam as posições e escalas da malha original. A escolha depende da distância em três dimensões. Cada instância entra em apenas um dos dois lotes.

Se 36 intervalos válidos na vista elevada indicarem menos de 54 FPS em média, o jogo limita a imagem interna a aproximadamente 3 megapixels durante o restante da visita. A interface e o tamanho do canvas permanecem iguais. A resolução integral volta ao chegar perto do térreo. Abaixo desse limite de pixels a imagem mantém a resolução original.

## Comparação local

O teste compara a versão publicada do commit `4932fb1` com a cópia local no Safari 27.0.1. O percurso usa o elevador real do jogo, avança os intervalos entre os pontos de medição, entra no mirante e testa a descida. As amostras de FPS cobrem trechos curtos e variam com a carga do Mac.

| Posição | Triângulos antes → depois | Pixels instáveis antes → depois | FPS a 1600 × 900 antes → depois |
| --- | ---: | ---: | ---: |
| Início da subida | 1.165.846 → 193.758 | 38 → 38 | 55,2 → 59,1 |
| Metade da subida | 1.166.370 → 153.494 | 7.748 → 19 | 58,3 → 59,2 |
| Vista oeste | 1.263.830 → 242.040 | 5.396 → 11 | 39,6 → 59,2 |
| Vista leste | 1.155.356 → 133.720 | 5.077 → 7 | 56,8 → 60,0 |
| Mirante | 1.322.032 → 298.698 | 7.201 → 45 | 54,8 → 60,0 |

O indicador de cintilação conta pixels em 20 quadros separados por aproximadamente 0,5 mm de movimento vertical. O teste pausa a evolução da iluminação, mede a amplitude do canal verde e desconta a diferença entre primeiro e último quadros. Conta apenas variações residuais acima de 32 níveis. Esse indicador também pode detectar serrilhado ou movimento de bordas.

Na rodada com saída a 2880 × 1620, o limite entrou durante a subida e a imagem interna ficou em 2309 × 1299. No mirante foram registrados 36,0 e 51,7 FPS, respectivamente. O teste verificou o retorno à resolução integral ao sair da cabine. Houve variação de carga inclusive no ponto de controle na rua. Os resultados servem para comparação neste Mac.

Registros de [1600 × 900 antes](antes.json) e [depois](depois.json), [2880 × 1620 antes](antes-retina.json) e [depois](depois-retina.json).

## Repetir a partir da raiz

Mantenha a aba de teste visível. O Safari pode suspender a animação em abas ocultas.

```sh
base=$(mktemp -d)
git show "4932fb1:Apartamento 18.html" > "$base/publicada.html"
AP18_ANTES="$base/publicada.html" node jogo/teste-safari.cjs --torre
AP18_ANTES="$base/publicada.html" node jogo/teste-safari.cjs --torre --retina
```
