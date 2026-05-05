# Tasks — Website ISOs & Segurança do Trabalho

## 📌 Milestone 1: Arquitetura e Base [x]
- [x] **Configuração do Workspace**
    - [x] Estrutura de diretórios (docs, tasks, decisions, changelog).
    - [x] Documentação base (README, CHANGELOG, DEVELOPMENT).
- [x] **Core Engine (Base Técnica)**
    - [x] Setup `index.html` na raiz do projeto (padrão web).
    - [x] Setup `src/style.css`: Design System (CSS Variables, Typography, Reset).
    - [x] Setup `src/script.js`: Slide Engine (IntersectionObserver, Keyboard Nav).
    - [x] Setup `src/animator.js`: BackgroundAnimator com 7 renderers canvas.
    - [x] Implementar Navbar com menu de navegação rápido.
    - [x] Indicador de progresso: contador `X / 7` e barra de progresso.

## 📌 Milestone 2: Desenvolvimento de Conteúdo & Visual [x]
- [x] **Módulo 1: Introdução & ISO 9000**
    - [x] Criar Slide 1: Welcome & Overview.
    - [x] Criar Slide 2: ISO 9000 (Conteúdo completo + Tema Azul + Hexagonal Canvas).
- [x] **Módulo 2: ISO 45001 & 14000**
    - [x] Criar Slide 3: ISO 45001 (Saúde e Segurança + Tema Laranja + Sparks Canvas).
    - [x] Criar Slide 4: ISO 14000 (Meio Ambiente + Tema Verde + Organic Flow Canvas).
- [x] **Módulo 3: Operacional (APR & PT)**
    - [x] Criar Slide 5: APR (Gestão de Riscos + Tema Cinza/Vermelho + Scan Lines Canvas).
    - [x] Criar Slide 6: PT (Controle de Atividades + Tema Roxo + Orbitals Canvas).
- [x] **Módulo 4: Referências**
    - [x] Criar Slide 7: Fontes (ISO.org, ABNT, MTE, Fundacentro, OIT, OSHA).

## 📌 Milestone 3: Polimento e UX Premium [/]
- [x] **Visual Experience**
    - [x] 7 animações canvas únicas por tema com fade entre renderers.
    - [x] Transição de cor de fundo via lerp suave (BackgroundAnimator).
    - [x] Micro-interações: hover em cards, botões e refs.
    - [x] Scroll indicator animado no slide de intro.
- [ ] **Responsividade & QA**
    - [ ] Testar layout em Mobile (breakpoints 768px/480px).
    - [ ] Verificar sobreposição de título em todos os slides.
    - [ ] Testar navegação: teclado (↑↓←→), botões e links do menu.
    - [ ] Verificar fontes (tipografia Outfit/Inter e links de referências técnicas).

## 📌 Milestone 4: Entrega & Documentação [/]
- [x] ADR 0001: Arquitetura HTML/CSS/JS Vanilla.
- [ ] ADR 0002: Sistema de Animação Canvas.
- [x] CHANGELOG atualizado.
- [ ] Criar `walkthrough.md` com demonstração do resultado.
