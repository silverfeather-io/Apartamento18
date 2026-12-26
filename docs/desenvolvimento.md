# Desenvolvimento e publicação

## Abrir os fontes

Abra jogo/index.html com os arquivos vizinhos disponíveis. Para jogar a distribuição, abra Apartamento 18.html no Safari do Mac com WebGL 2. O HTML independente inclui os scripts e as imagens do menu. A consulta de Bitcoin exige internet.

## Requisitos

O jogo não exige instalação de pacotes para execução. A documentação de desenvolvimento usa Node 22 para gerar o HTML. No macOS, abra a distribuição e faça os testes de navegador exclusivamente no Safari. Na raiz do projeto use `open -a Safari "Apartamento 18.html"` para jogar. Para testar o metrô e os batentes, use `node jogo/teste-safari.cjs`. Veja o [guia das verificações atuais](horizonte/acabamentos/README.md).

## Gerar a distribuição

Na pasta jogo, execute:

    node build.cjs

O script lê index.html, incorpora os scripts locais e converte imagens referenciadas pelo menu em dados embutidos. O resultado é gravado em Apartamento 18.html na raiz. O texto da licença MIT é anexado ao HTML.

O arquivo Apartamento18.zip é o pacote completo disponibilizado no repositório. O build acima gera o HTML. A rotina de criação do ZIP não está definida nesse script. Ao publicar uma nova versão, confira o conteúdo do pacote e a correspondência com os fontes e o HTML.

## Histórico dos scripts de captura e testes

Os comandos com `teste.cjs` e `teste-revisao.cjs` abaixo utilizam Chrome via CDP. São referências de execuções anteriores, fora da rotina atual no Mac.

### Imagens do menu

As fotos do menu são sala.jpg, cozinha.jpg, quarto.jpg e escritorio.jpg. O modo de captura existente é executado na pasta jogo com:

    node teste.cjs --fotos

Esse modo sobrescreve essas quatro fotos. Reconstrua o HTML após atualizar as imagens.

### Verificações anteriores

Os relatórios em jogo/REVISAO.md descrevem resultados históricos. Os comandos disponíveis incluem:

    node teste.cjs
    node teste.cjs --atividades
    node teste.cjs --celular
    node teste.cjs --celular --chat
    node teste.cjs --menu
    node teste-revisao.cjs

Os scripts cobrem movimento, inspeção, câmera, atividades, celular, menu e encerramento. Parte das verificações acelera relógios ou simula entradas. Os relatórios registram execução com WebGL por software. Avaliação de conforto com mouse físico, áudio em alto-falantes e desempenho em outras GPUs requer conferência em equipamento real.

## Ferramentas opcionais

preparar.mjs adapta a malha das mãos a partir de arquivos do workspace original. exportar.cjs e vendor.cjs também referenciam SilverAsset e dependências locais desse ambiente. Esses utilitários não são necessários para executar o HTML ou fazer o build normal.

## Organização de alterações

- Ajuste a geometria e a iluminação em mundo.js, casa.js e arte.js.
- Ajuste as interações e os estados nos arquivos da atividade correspondente.
- Preserve a ordem de carregamento dos scripts em index.html, pois eles compartilham nomes globais.
- Atualize os créditos quando introduzir recursos de terceiros.
- Atualize a documentação e o relatório de revisão quando mudar o comportamento.
- Reconstrua o HTML após alterar fontes ou imagens incorporadas.

## Limitações conhecidas

O jogo não salva progresso. O espelho do banheiro reflete o cenário sem avatar corporal completo. A simulação de água e as poses das mãos usam aproximações visuais. Os modelos de referência não são necessários para reconstruir o HTML. A cotação depende da disponibilidade da CoinLore. O comportamento de captura do ponteiro depende das permissões do navegador.

## Histórico

O histórico Git e [REVISAO.md](../jogo/REVISAO.md) registram as alterações e verificações anteriores. A revisão 23 descrita no relatório integra o menu Revista, opções, navegação de imagens e personalização de teclas.
