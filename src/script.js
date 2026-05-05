/**
 * script.js — Slide Engine (sem scroll)
 * Slides são absolutos na tela. A navegação alterna a classe .active
 * via JavaScript. Sem scroll, tudo cabe em uma tela.
 */

document.addEventListener('DOMContentLoaded', () => {
    const slides      = document.querySelectorAll('.slide');
    const navLinks    = document.querySelectorAll('.nav-links a');
    const nextBtn     = document.getElementById('next-btn');
    const prevBtn     = document.getElementById('prev-btn');
    const counter     = document.getElementById('slide-counter');
    const progressBar = document.getElementById('progress-bar');
    const menuToggle  = document.getElementById('menu-toggle');
    const mainNav     = document.getElementById('main-nav');

    const TOTAL = slides.length;
    let currentSlideIndex = 0;

    // ── Initialize Background Animator ──────────────────────────
    const animator = new BackgroundAnimator('bg-canvas');

    // ── Update progress UI ───────────────────────────────────────
    const updateUI = (index) => {
        if (counter) counter.textContent = `${index + 1} / ${TOTAL}`;
        if (progressBar) {
            const pct = TOTAL <= 1 ? 100 : (index / (TOTAL - 1)) * 100;
            progressBar.style.width = `${pct}%`;
        }
    };

    // ── Core: show slide by index ────────────────────────────────
    const showSlide = (newIndex) => {
        const idx = Math.max(0, Math.min(newIndex, TOTAL - 1));
        if (idx === currentSlideIndex && slides[idx].classList.contains('active')) return;

        // Deactivate current
        slides[currentSlideIndex].classList.remove('active');

        // Activate new
        currentSlideIndex = idx;
        slides[currentSlideIndex].classList.add('active');

        // Sync theme with animator
        const theme = slides[currentSlideIndex].dataset.theme;
        animator.setTheme(theme);

        // Sync body class for CSS variable theming
        document.body.className = `theme-${theme}`;

        // Update nav active link
        navLinks.forEach(link => {
            link.classList.toggle('active', parseInt(link.dataset.slide ?? '0') === currentSlideIndex);
        });

        // Update counter + progress bar
        updateUI(currentSlideIndex);
    };

    // ── Initialize first slide ───────────────────────────────────
    slides[0].classList.add('active');
    animator.setTheme(slides[0].dataset.theme);
    updateUI(0);

    // ── Collapsible Menu Toggle ──────────────────────────────────
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.contains('nav-open');
            if (isOpen) {
                mainNav.classList.remove('nav-open');
                mainNav.classList.add('nav-collapsed');
            } else {
                mainNav.classList.add('nav-open');
                mainNav.classList.remove('nav-collapsed');
            }
        });
    }

    const closeMenu = () => {
        if (mainNav && mainNav.classList.contains('nav-open')) {
            mainNav.classList.remove('nav-open');
            mainNav.classList.add('nav-collapsed');
        }
    };

    // ── Nav link clicks (preventDefault — no href scroll) ────────
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const idx = parseInt(link.dataset.slide ?? '0', 10);
            showSlide(idx);
            closeMenu(); // Fecha o menu ao navegar
        });
    });

    // ── Touch/Click Navigation ──────────────────────────────────
    slides.forEach(slide => {
        slide.addEventListener('click', (e) => {
            // Ignorar se clicar em botões ou links internos
            if (e.target.closest('button, a')) return;
            
            const width = window.innerWidth;
            const clickX = e.clientX;
            
            if (clickX > width / 2) {
                showSlide(currentSlideIndex + 1); // Clique na direita: Avança
            } else {
                showSlide(currentSlideIndex - 1); // Clique na esquerda: Volta
            }
        });
    });

    // ── Navigation Buttons (Se existirem) ────────────────────────
    if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(currentSlideIndex + 1); closeMenu(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(currentSlideIndex - 1); closeMenu(); });

    // ── Keyboard Navigation ──────────────────────────────────────
    document.addEventListener('keydown', (e) => {
        if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) {
            e.preventDefault();
            showSlide(currentSlideIndex + 1);
        }
        if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
            e.preventDefault();
            showSlide(currentSlideIndex - 1);
        }
    });

    console.log(`[ISO & MAIS] Engine Zen — ${TOTAL} slides.`);
});
