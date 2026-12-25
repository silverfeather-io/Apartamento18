# Documentação técnica do Apartamento 18

O Apartamento 18 é um jogo de exploração em primeira pessoa da Silver Feather Studios para navegadores de desktop. O jogador passa o dia no apartamento ou na cidade e decide quando encerrar a sessão.

## Índice

- [Cidade V3, Blender e testes de percurso](cidade/README.md)
- [Experiência e controles](experiencia.md)
- [Arquitetura e execução](arquitetura.md)
- [Mecânicas e estados](mecanicas.md)
- [Recursos, licenças e serviços](recursos.md)
- [Desenvolvimento e publicação](desenvolvimento.md)
- [Revisões e verificações existentes](../jogo/REVISAO.md)

## Escopo

Esta documentação descreve a versão dos fontes presente no repositório. Os relatórios históricos registram verificações realizadas anteriormente em Windows com Chrome headless e WebGL por software. A disponibilidade do serviço de cotação e o comportamento em outros equipamentos podem variar.

## Visão geral

| Área | Implementação |
| --- | --- |
| Distribuição | HTML independente e pacote ZIP |
| Renderização | Three.js, WebGL 2 e materiais gerados em código |
| Áudio | Web Audio com música e efeitos sintetizados |
| Entrada | Teclado, mouse, captura do ponteiro e cliques nas interfaces |
| Persistência | Preferências no armazenamento local do navegador |
| Rede | Consulta de BTC/USD à CoinLore |
| Idioma da interface | Português brasileiro |

## Onde começar

Abra o arquivo [Apartamento 18.html](../Apartamento%2018.html) no Chrome ou Edge para jogar. Para editar, consulte a pasta jogo e as instruções de desenvolvimento. O HTML distribuído incorpora os scripts e as imagens utilizadas pelo menu.
