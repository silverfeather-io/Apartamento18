# Profundidade e estabilidade visual

Registro histórico da V3. A [revisão posterior no Safari](../acabamentos/README.md) cobre os novos acabamentos e a retirada dos elevadores do metrô.

[Guia da expansão](../README.md) · [Medições anteriores](antes/amostras.json) · [Medições V3](depois/amostras.json) · [Teste no navegador](../../../jogo/teste-profundidade.cjs) · [Teste das malhas](../../../cidade/validar-profundidade.cjs)

A comparação usa o HTML local aprovado antes das correções e o HTML regenerado. As duas versões partem do mesmo commit local com modificações. Os anexos do pedido foram usados como referências de inspeção.

| Build | SHA-256 do HTML |
| --- | --- |
| Antes | `0ea5bfd2f6d19d35f20eb46e7a35d7e59fdf37cb4be9f08e33b64a76f2aee28e` |
| V3 | `ffbd9f9d5dbe8b59992fe4e8dc1d3c7f84dd0c8fe09817680a8886aa1527896b` |

## O que mudou nas superfícies

- O carro tinha dois conjuntos de suporte de rodas no mesmo lugar. Foram removidos os 24 triângulos duplicados. Piso, painéis, frisos, folhas das portas e molduras foram reconstruídos ou aparados para reduzir sobreposição. O piso de acabamento do carro tem uma única superfície de percurso. As conexões articuladas terminam nas extremidades de cada carro. Apenas as duas pontas externas têm cabine de condução.
- O material do revestimento agora identifica planos horizontais pela normal da malha. O cálculo anterior usava a variação da altura entre pixels e podia trocar o eixo das juntas conforme a distância. As janelas preservam teste de profundidade e transparência, com escrita de profundidade desativada no vidro. A câmera da cidade usa planos de 0,13 e 620 m, com limite distante de 1.150 m no alto. No subsolo a distância máxima passou a 158 m. O apartamento conserva seus ajustes.
- O terreno, o mezanino, o teto da ilha e as duas camadas da laje do mirante foram recortados no gerador do Blender. As laterais da escada têm um fechamento triangular que preserva a passagem para a porta do trem. A soleira da torre alinha o piso móvel com o contorno estático em vez de sobrepor discos.
- A varredura dos triângulos exportados encontrou 24 cópias exatas nas 14 peças antigas e 0 nas 16 peças atuais. Em 1.023 amostras sobre o retângulo da cabine, o piso superior fixo passou de 1.023 interseções para 0. O piso da cabine cobre os 1.023 pontos no plano de chegada. A verificação é reproduzível com `node cidade/validar-profundidade.cjs` e aceita o caminho de um HTML anterior como parâmetro.

## Ensaio de imagem

Chrome via CDP, WebGL 2, 640 × 400. A simulação fica parada no mesmo trecho do ciclo da linha e o trem está na M1. Cada alvo usa quatro quadros fixos e 32 posições laterais. A câmera continua olhando para um ponto do mundo. Cada valor é a média ponderada de brilho em uma área de 5 × 5 pixels ao centro, de 0 a 255. O ponto do tapete utiliza a cena do apartamento. Os outros pontos usam a cidade e o subsolo. O alvo da escada compara o mesmo lugar, que antes era gramado.

Nos dados JSON, `from` é a câmera central, `to` é o alvo e `dx` e `dz` descrevem a extensão do percurso em metros. A distância central é a norma de `to − from`. A série `values` contém amplitude fixa, amplitude lateral e os 36 valores. Os dois enquadramentos de cada parte do carro terminam em 0 e 1. A versão antiga usava a origem da via no subsolo. Para obter as coordenadas da V3 em M1, some 160 m em X e 233,6 m em Z.

| Série | Antes | V3 |
| --- | --- | --- |
| Maior amplitude parada, 46 alvos | 0 | 0 |
| Maior amplitude lateral, 40 alvos opacos | 3 | 3 |
| Amplitude lateral nas seis janelas | 31–83 | 30–78 |
| Mesmas janelas com fundo uniforme durante um passe de controle | 0 | 0 |

As amostras opacas já tinham baixa variação na versão anterior. Os números sozinhos não demonstram melhora em cada ângulo. O recorte do poço e a remoção de faces também foram verificados diretamente nas malhas. O ensaio de vidro foi repetido com um plano uniforme atrás da janela, somente no teste, após a gravação dos quadros originais. Os resultados em `controle` indicam que o fundo visto através do vidro explica a variação registrada. Não há garantia de estabilidade para toda combinação de ângulo, hardware e navegador.

## Capturas reais

| Superfície | Antes | V3 |
| --- | --- | --- |
| Lugar da entrada de M2 | [Gramado](antes/escada.jpg) | [Abertura](depois/escada.jpg) |
| Piso do mirante com cabine | [Piso](antes/topo.jpg) | [Piso](depois/topo.jpg) e [soleira](../horizonte-soleira.jpg) |
| Fachada | [Rua](antes/fachada.jpg) | [Rua](depois/fachada.jpg) |
| Ilha | [Plataforma](antes/ilha.jpg) | [Plataforma](depois/ilha.jpg) |
| Piso | [Perto](antes/carro2-piso0.jpg) · [Longe](antes/carro2-piso1.jpg) | [Perto](depois/carro2-piso0.jpg) · [Longe](depois/carro2-piso1.jpg) |
| Faixa | [Perto](antes/carro2-faixa0.jpg) · [Longe](antes/carro2-faixa1.jpg) | [Perto](depois/carro2-faixa0.jpg) · [Longe](depois/carro2-faixa1.jpg) |
| Painel | [Perto](antes/carro2-painel0.jpg) · [Longe](antes/carro2-painel1.jpg) | [Perto](depois/carro2-painel0.jpg) · [Longe](depois/carro2-painel1.jpg) |
| Banco | [Perto](antes/carro2-banco0.jpg) · [Longe](antes/carro2-banco1.jpg) | [Perto](depois/carro2-banco0.jpg) · [Longe](depois/carro2-banco1.jpg) |
| Vidro | [Perto](antes/carro2-vidro0.jpg) · [Longe](antes/carro2-vidro1.jpg) | [Perto](depois/carro2-vidro0.jpg) · [Longe](depois/carro2-vidro1.jpg) |
| Porta | [Perto](antes/carro2-porta0.jpg) · [Longe](antes/carro2-porta1.jpg) | [Perto](depois/carro2-porta0.jpg) · [Longe](depois/carro2-porta1.jpg) |

### Medições por alvo

| Alvo | Distância central em m | Amplitude lateral antes | Amplitude lateral V3 |
| --- | --- | --- | --- |
| tapete | 2,08 | 1 | 1 |
| asfalto | 5,35 | 0 | 0 |
| parede | 1,61 | 0 | 0 |
| fachada | 11,74 | 2 | 2 |
| parque | 3,84 | 0 | 0 |
| loja | 2,57 | 0 | 1 |
| topo | 1,70 | 0 | 0 |
| escada | 6,25 | 0 | 1 |
| ilha | 2,69 | 0 | 0 |
| trilho | 3,04 | 0 | 0 |
| carro1-piso0 | 1,65 | 0 | 0 |
| carro1-piso1 | 3,68 | 0 | 0 |
| carro1-faixa0 | 2,41 | 0 | 0 |
| carro1-faixa1 | 3,74 | 0 | 0 |
| carro1-painel0 | 2,55 | 0 | 0 |
| carro1-painel1 | 3,81 | 2 | 2 |
| carro1-banco0 | 1,72 | 0 | 0 |
| carro1-banco1 | 3,07 | 0 | 0 |
| carro1-vidro0 | 2,44 | 73 | 68 |
| carro1-vidro1 | 3,52 | 32 | 41 |
| carro1-porta0 | 1,90 | 1 | 1 |
| carro1-porta1 | 4,34 | 1 | 1 |
| carro2-piso0 | 1,65 | 0 | 0 |
| carro2-piso1 | 3,68 | 0 | 0 |
| carro2-faixa0 | 2,41 | 0 | 0 |
| carro2-faixa1 | 3,74 | 0 | 0 |
| carro2-painel0 | 2,55 | 0 | 0 |
| carro2-painel1 | 3,81 | 3 | 3 |
| carro2-banco0 | 1,72 | 0 | 0 |
| carro2-banco1 | 3,07 | 0 | 0 |
| carro2-vidro0 | 2,44 | 48 | 30 |
| carro2-vidro1 | 3,52 | 35 | 35 |
| carro2-porta0 | 1,90 | 1 | 1 |
| carro2-porta1 | 4,34 | 1 | 1 |
| carro3-piso0 | 1,65 | 0 | 0 |
| carro3-piso1 | 3,68 | 0 | 0 |
| carro3-faixa0 | 2,41 | 0 | 0 |
| carro3-faixa1 | 3,74 | 0 | 0 |
| carro3-painel0 | 2,55 | 0 | 0 |
| carro3-painel1 | 3,81 | 2 | 2 |
| carro3-banco0 | 1,72 | 0 | 0 |
| carro3-banco1 | 3,07 | 0 | 0 |
| carro3-vidro0 | 2,44 | 83 | 78 |
| carro3-vidro1 | 3,52 | 31 | 30 |
| carro3-porta0 | 1,90 | 1 | 1 |
| carro3-porta1 | 4,34 | 1 | 1 |
