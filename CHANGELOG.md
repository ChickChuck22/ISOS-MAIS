# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

## [1.0.0] - 2026-05-05
### Adicionado
- **Core Slide Engine**: Sistema de apresentação Single Page Application (SPA) com navegação via teclado, botões e menu.
- **Background Animator**: Motor gráfico em Canvas com 7 renderers temáticos (partículas, hexágonos, faíscas, fluxo orgânico, scan-lines, orbitais e chuva de dados).
- **Design System**: Implementação de paletas de cores dinâmicas via variáveis CSS para cada norma.
- **Conteúdo Técnico Completo**: Slides preenchidos para ISO 9000, ISO 45001, ISO 14000, APR, PT e Referências Bibliográficas.
- **UI/UX**: Barra de progresso dinâmica, contador de slides e navegação fixa com efeito glassmorphism.

### Corrigido
- **Flicker de Animação**: Corrigido bug onde `isFading` travava o canvas em opacidade zero.
- **Layout Overflow**: Substituído o sistema de scroll-snap por um deck de slides absolutos com transição de opacidade, garantindo que o conteúdo caiba em 100vh.
- **Escalabilidade Visual**: Implementado sistema de fontes e espaçamentos baseados em `vh` (viewport height) para evitar cortes em telas pequenas.
- **Responsividade**: Ajuste de cards lado-a-lado em resoluções mobile para manter legibilidade.

## [0.1.0] - 2026-05-05
### Adicionado
- Estrutura inicial de diretórios seguindo as diretrizes de Engenheiro Sênior.
- Documentação de planejamento e tarefas.
- README.md e DEVELOPMENT.md básicos.
