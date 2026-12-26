# Biblioteca do parque

[Voltar à cidade](../README.md) · [Abrir a build](../../../Apartamento%2018.html) · [Verificação no Safari](safari.json)

Aproxime-se da frente de um dos 70 bancos, pressione **E** para sentar e **E** de novo para abrir o leitor. Os dez clássicos estão em cinco páginas, com um título em português e outro em inglês em cada uma. O idioma dos menus pode mudar durante a leitura. O texto de cada obra permanece em seu idioma original, com a grafia da edição consultada.

## Controles padrão

| Ação | Teclado ou mouse |
| --- | --- |
| Escolher um livro | Clique no título ou use **1** e **2** |
| Alternar entre Clássicos e Contos de Aurora | Clique no nome da coleção ou pressione **0** |
| Virar a página | **← →**, **A D**, Anterior ou Próxima |
| Mudar de capítulo | Escolha no índice acima do texto ou use **[** e **]** |
| Ir a uma página | Arraste a barra de leitura. **Home** e **End** levam ao início e ao fim |
| Ajustar o tamanho do texto | Clique em **A−** ou **A+**, use **↑ ↓** ou **− +** |
| Voltar à lista, depois fechar | **E** ou o botão correspondente |
| Levantar em qualquer etapa | **W** |

O leitor guarda o ponto de leitura por título e o tamanho de fonte no navegador. Mudanças de tamanho recalculam as páginas a partir desse ponto. A aba **Contos de Aurora** mantém os dois textos originais e seus marcadores de seis páginas. Com o armazenamento bloqueado, o progresso vale só para a sessão. Arquivos locais e sites hospedados têm armazenamentos separados.

## Catálogo e fontes

O quadro identifica as transcrições UTF-8 do Project Gutenberg consultadas em 26/12/2026. Os links levam às fichas com autoria, créditos da transcrição e situação nos EUA. A coluna de páginas corresponde à fonte média na execução registrada do Safari. Cada seção começa em página nova.

| Título e ficha | Autor | Material incluído | Páginas |
| --- | --- | --- | ---: |
| [Dom Casmurro](https://www.gutenberg.org/ebooks/55752) | Machado de Assis (1839–1908) | H. Garnier, 148 capítulos | 942 |
| [Alice’s Adventures in Wonderland](https://www.gutenberg.org/ebooks/11) | Lewis Carroll (1832–1898) | Millennium Fulcrum 3.0, 12 capítulos | 345 |
| [Memórias Póstumas de Brás Cubas](https://www.gutenberg.org/ebooks/54829) | Machado de Assis (1839–1908) | Typographia Nacional, 1881. Ao leitor, dedicatória e 160 capítulos | 892 |
| [Pride and Prejudice](https://www.gutenberg.org/ebooks/1342) | Jane Austen (1775–1817) | George Allen, 1894. Os 61 capítulos de Austen | 1.494 |
| [O Cortiço](https://www.gutenberg.org/ebooks/69187) | Aluísio Azevedo (1857–1913) | H. Garnier, 4ª edição. Epígrafes e 23 capítulos | 1.126 |
| [Frankenstein](https://www.gutenberg.org/ebooks/84) | Mary Shelley (1797–1851) | Quatro cartas iniciais, 24 capítulos e continuação de Walton | 854 |
| [O Ateneu](https://www.gutenberg.org/ebooks/68541) | Raul Pompeia (1863–1895) | Francisco Alves, 2ª edição definitiva. Os 12 capítulos | 856 |
| [The Time Machine](https://www.gutenberg.org/ebooks/35) | H. G. Wells (1866–1946) | 16 capítulos e epílogo | 363 |
| [Iracema](https://www.gutenberg.org/ebooks/67740) | José de Alencar (1829–1877) | Companhia Nacional Editora, 1890. Dedicatória, prólogo, 33 capítulos, notas e carta final | 442 |
| [The Strange Case of Dr. Jekyll and Mr. Hyde](https://www.gutenberg.org/ebooks/42) | Robert Louis Stevenson (1850–1894) | Dedicatória e dez capítulos | 290 |

### Critérios editoriais

Os textos literários estão completos segundo as transcrições identificadas acima. A edição do jogo conserva a grafia histórica, inclusive variantes que diferem dos títulos atuais. Elimina capas, ilustrações, legendas de imagens, catálogos de editora, prefácios de terceiros, dados de impressão e índices repetidos. A biografia editorial de Alencar ficou de fora. Os símbolos das capas foram desenhados para o jogo. Não foram usadas traduções literárias, adaptações ou resumos.

O importador une as quebras mecânicas de linhas, ajusta travessões, remove as marcas tipográficas de ênfase e mantém as divisões de parágrafos. Em *Brás Cubas*, corrige o cabeçalho CXXIV e identifica a assinatura representada graficamente. Em *O Ateneu*, indica o primeiro capítulo que começava em uma vinheta. Em *Iracema*, corrige o ano da carta final de 1995 para 1865, conforme a [data do posfácio da primeira edição](https://pt.wikisource.org/wiki/Iracema/Posf%C3%A1cio).

### Direitos e atribuição

A conferência cobre os textos originais em português e inglês no Brasil e nos EUA. Os autores morreram até 1946. O prazo patrimonial brasileiro de 70 anos após o ano da morte decorre dos [arts. 41 e 45 da Lei 9.610/1998](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm). Cada ficha acima registra domínio público nos EUA. Consulte também a [Circular 15A do U.S. Copyright Office](https://www.copyright.gov/circs/circ15a.pdf). A situação em outros países depende da legislação local.

Agradecimentos ao [Project Gutenberg](https://www.gutenberg.org/) e aos responsáveis pelas transcrições. Os textos incorporados ao jogo não incluem a marca, os cabeçalhos ou os rodapés do acervo. As referências ficam na documentação, conforme a [política de redistribuição e uso da marca](https://www.gutenberg.org/policy/license.html).

## Reprodução e validação

- [classicos.js](../../../jogo/classicos.js) contém os dez livros. O HTML inclui o arquivo inteiro e dispensa conexão para leitura. [biblioteca.js](../../../jogo/biblioteca.js) cuida do leitor, das capas e da paginação. A chave local continua sendo `ap18-biblioteca-v1`. Os clássicos usam a posição do texto e os contos mantêm o número da página.
- [importar-classicos.py](../../../jogo/importar-classicos.py) registra os SHA-256 das fontes e confere a ordem dos capítulos. A reimportação é opcional. Use os arquivos `https://www.gutenberg.org/cache/epub/ID/pgID.txt` correspondentes às fichas, salvos como `ID.txt` na pasta de entrada. Execute `python3 jogo/importar-classicos.py PASTA`. Se a origem for alterada, confira as diferenças antes de mudar o identificador de integridade.
- Na raiz do projeto, gere o HTML com `(cd jogo && node build.cjs)` e execute `node jogo/teste-safari.cjs --biblioteca`. A cópia de teste usa uma origem local temporária e recarrega a página para verificar o marcador.
- O [ensaio](../../../jogo/teste-biblioteca.cjs) abriu os dez livros, verificou o sumário, a última página, os limites de navegação, os contos, o idioma e os marcadores. Em 511 seções, a reconstrução das páginas conservou os caracteres dos textos importados, desconsiderando espaços e quebras. Foram 23.610 páginas nos três tamanhos, medidas em larguras internas de 457 e 294 pixels, sem extravasamento. Essa verificação cobre paginação e integridade digital. Não é uma revisão filológica das transcrições.
