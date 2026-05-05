# ADR 0001: Escolha da Arquitetura do Projeto

## Status
Aceito

## Contexto
O usuário solicitou um website em formato de apresentação de slides, educativo, profissional e moderno.

## Decisão
Utilizaremos **HTML, CSS e JS Vanilla** seguindo os padrões de Engenheiro Sênior definidos nas diretrizes. A navegação será baseada em seções de tela cheia (`100vh`) com `scroll-snap-type` para simular slides, permitindo transições fluidas e controle via teclado/botões.

## Consequências
- Alta performance (sem frameworks pesados).
- Facilidade de manutenção.
- Controle total sobre o design e animações.
