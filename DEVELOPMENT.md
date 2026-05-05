# Documentação de Desenvolvimento

Este documento descreve os padrões e processos para o desenvolvimento deste projeto.

## 🎨 Padrões de Design
- **Tipografia**: Outfit / Inter.
- **Cores**: Dinâmicas baseadas no slide atual (conforme planejado em `docs/implementation_plan.md`).
- **Animações**: Suaves, utilizando Intersection Observer para entradas e transições de cor de fundo.

## 💻 Padrões de Código
- **HTML**: Semântico, seguindo melhores práticas de SEO.
- **CSS**: Uso de Variáveis CSS (Custom Properties) para temas dinâmicos.
- **JS**: Modular, sem dependências externas (Vanilla).

## 🚀 Fluxo de Trabalho
1. Verificar `tasks/current_tasks.md`.
2. Implementar mudanças na pasta `src/`.
3. Registrar mudanças no `CHANGELOG.md`.
4. Atualizar documentação se houver decisões arquiteturais importantes.
