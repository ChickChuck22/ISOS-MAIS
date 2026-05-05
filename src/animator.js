/**
 * BackgroundAnimator — Sistema de Animação de Fundo por Tema
 * Cada slide possui um renderer visual exclusivo via Canvas API.
 * Transições suaves de cor via interpolação linear (lerp).
 */

class BackgroundAnimator {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = 0;
        this.height = 0;
        this.animationId = null;
        this.currentTheme = 'intro';
        this.particles = [];
        this.time = 0;

        // Current & Target background colors (for smooth lerp)
        this.currentBg = { r: 8, g: 12, b: 30 };
        this.targetBg  = { r: 8, g: 12, b: 30 };
        this.lerpSpeed = 0.06;  // mais rápido = transições mais fluidas

        // Fade between renderers
        this.rendererAlpha = 1;
        this.pendingTheme  = null;
        this.isFading      = false;

        // Theme definitions
        this.themes = {
            intro:      { bg: { r: 8,  g: 12, b: 30  }, color: [56,  189, 248], renderer: 'renderParticleNet'  },
            iso9000:    { bg: { r: 14, g: 36, b: 90  }, color: [96,  165, 250], renderer: 'renderHexGrid'       },
            iso45001:   { bg: { r: 60, g: 20, b: 8   }, color: [251, 146, 60 ], renderer: 'renderSparks'        },
            iso14000:   { bg: { r: 2,  g: 40, b: 28  }, color: [52,  211, 153], renderer: 'renderOrganicFlow'   },
            apr:        { bg: { r: 20, g: 28, b: 40  }, color: [239, 68,  68 ], renderer: 'renderScanLines'     },
            pt:         { bg: { r: 36, g: 12, b: 80  }, color: [167, 139, 250], renderer: 'renderOrbitals'      },
            siglas:     { bg: { r: 10, g: 20, b: 60  }, color: [96,  165, 250], renderer: 'renderDataRain'      },
            proposito:  { bg: { r: 5,  g: 25, b: 45  }, color: [45,  212, 191], renderer: 'renderHexGrid'       },
            references: { bg: { r: 10, g: 12, b: 20  }, color: [148, 163, 184], renderer: 'renderDataRain'      },
        };

        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.initParticles();
        this.loop();
    }

    // ─────────────────────────────────────────────────────────
    resize() {
        this.width  = this.canvas.width  = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
        this.initParticles();
    }

    // ─────────────────────────────────────────────────────────
    setTheme(theme) {
        if (!this.themes[theme] || this.currentTheme === theme) return;
        // Inicia fade-out, troca tema, depois fade-in
        this.pendingTheme = theme;
        this.isFading = true;
    }

    // ─────────────────────────────────────────────────────────
    lerp(a, b, t) { return a + (b - a) * t; }

    lerpColor() {
        this.currentBg.r = this.lerp(this.currentBg.r, this.targetBg.r, this.lerpSpeed);
        this.currentBg.g = this.lerp(this.currentBg.g, this.targetBg.g, this.lerpSpeed);
        this.currentBg.b = this.lerp(this.currentBg.b, this.targetBg.b, this.lerpSpeed);
    }

    bgString(alpha = 1) {
        const { r, g, b } = this.currentBg;
        return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha})`;
    }

    themeColor(alpha = 1) {
        const [r, g, b] = this.themes[this.currentTheme]?.color || [56, 189, 248];
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    // ─────────────────────────────────────────────────────────
    initParticles() {
        const count = Math.floor((this.width * this.height) / 14000);
        this.particles = Array.from({ length: count }, () => this.createParticle());
        // Additional data structures per renderer
        this.hexCells = this.buildHexGrid();
        this.scanY = 0;
        this.orbitals = this.buildOrbitals();
        this.dataRain = this.buildDataRain();
        this.sparks = this.buildSparks();
        this.flowLines = this.buildFlowLines();
    }

    createParticle(x, y) {
        return {
            x: x ?? Math.random() * this.width,
            y: y ?? Math.random() * this.height,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
            radius: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.5 + 0.1,
        };
    }

    // ─────────────────────────────────────────────────────────
    // ──── RENDERERS ──────────────────────────────────────────
    // ─────────────────────────────────────────────────────────

    // 1. INTRO — Rede de Partículas (Particle Network)
    renderParticleNet() {
        const ctx = this.ctx;
        const maxDist = 130;

        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > this.width)  p.vx *= -1;
            if (p.y < 0 || p.y > this.height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.themeColor(p.alpha * 1.5);
            ctx.fill();
        });

        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const a = this.particles[i], b = this.particles[j];
                const dx = a.x - b.x, dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < maxDist) {
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = this.themeColor((1 - dist / maxDist) * 0.2);
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    // 2. ISO 9000 — Grade Hexagonal Pulsante
    buildHexGrid() {
        const cells = [];
        const size = 40;
        const w = size * 2;
        const h = Math.sqrt(3) * size;
        for (let row = -1; row < this.height / h + 2; row++) {
            for (let col = -1; col < this.width / w + 2; col++) {
                const x = col * w * 0.75;
                const y = row * h + (col % 2 === 0 ? 0 : h / 2);
                cells.push({ x, y, size, phase: Math.random() * Math.PI * 2 });
            }
        }
        return cells;
    }

    renderHexGrid() {
        const ctx = this.ctx;
        this.time += 0.008;
        (this.hexCells || []).forEach(cell => {
            const pulse = Math.sin(this.time + cell.phase) * 0.5 + 0.5;
            const alpha = pulse * 0.12 + 0.02;
            const s = cell.size * (0.92 + pulse * 0.08);
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 3) * i - Math.PI / 6;
                const px = cell.x + s * Math.cos(angle);
                const py = cell.y + s * Math.sin(angle);
                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = this.themeColor(alpha * 2.5);
            ctx.lineWidth = 1;
            ctx.stroke();
            if (pulse > 0.8) {
                ctx.fillStyle = this.themeColor(alpha * 0.4);
                ctx.fill();
            }
        });
    }

    // 3. ISO 45001 — Faíscas / Partículas de Alerta
    buildSparks() {
        return Array.from({ length: 60 }, () => this.resetSpark());
    }

    resetSpark(s = {}) {
        s.x  = Math.random() * this.width;
        s.y  = this.height + 10;
        s.vx = (Math.random() - 0.5) * 1.5;
        s.vy = -(Math.random() * 3 + 1.5);
        s.life   = 1;
        s.decay  = Math.random() * 0.012 + 0.006;
        s.size   = Math.random() * 3 + 1;
        s.trail  = [];
        return s;
    }

    renderSparks() {
        const ctx = this.ctx;
        this.sparks.forEach(s => {
            s.trail.push({ x: s.x, y: s.y });
            if (s.trail.length > 10) s.trail.shift();

            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.04; // gravity
            s.life -= s.decay;

            if (s.life <= 0 || s.y < -20) this.resetSpark(s);

            // Draw trail
            for (let i = 1; i < s.trail.length; i++) {
                const a = (i / s.trail.length) * s.life * 0.6;
                ctx.beginPath();
                ctx.moveTo(s.trail[i - 1].x, s.trail[i - 1].y);
                ctx.lineTo(s.trail[i].x, s.trail[i].y);
                ctx.strokeStyle = this.themeColor(a);
                ctx.lineWidth = s.size * (i / s.trail.length);
                ctx.stroke();
            }

            // Core
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fillStyle = this.themeColor(s.life);
            ctx.fill();
        });
    }

    // 4. ISO 14000 — Fluxo Orgânico (Ondas)
    buildFlowLines() {
        return Array.from({ length: 12 }, (_, i) => ({
            offset: (i / 12) * this.height,
            speed: Math.random() * 0.3 + 0.2,
            amp: Math.random() * 50 + 30,
            freq: Math.random() * 0.005 + 0.003,
            phase: Math.random() * Math.PI * 2,
        }));
    }

    renderOrganicFlow() {
        const ctx = this.ctx;
        this.time += 0.006;
        this.flowLines.forEach((line, idx) => {
            ctx.beginPath();
            ctx.moveTo(0, line.offset);
            for (let x = 0; x <= this.width; x += 6) {
                const y = line.offset
                    + Math.sin(x * line.freq + this.time + line.phase) * line.amp
                    + Math.cos(x * line.freq * 0.5 + this.time * 0.7) * (line.amp * 0.4);
                ctx.lineTo(x, y);
            }
            const alpha = 0.06 - idx * 0.003;
            ctx.strokeStyle = this.themeColor(Math.max(alpha, 0.01));
            ctx.lineWidth = 1.5;
            ctx.stroke();
        });

        // Floating organic particles
        this.particles.forEach(p => {
            p.x += p.vx * 0.5;
            p.y += Math.sin(this.time + p.x * 0.01) * 0.4;
            if (p.x > this.width + 5) p.x = -5;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = this.themeColor(p.alpha * 0.8);
            ctx.fill();
        });
    }

    // 5. APR — Scanning Grid
    renderScanLines() {
        const ctx = this.ctx;
        this.time += 0.012;

        // Grid
        const gridSize = 50;
        ctx.strokeStyle = this.themeColor(0.05);
        ctx.lineWidth = 0.5;
        for (let x = 0; x < this.width; x += gridSize) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, this.height); ctx.stroke();
        }
        for (let y = 0; y < this.height; y += gridSize) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(this.width, y); ctx.stroke();
        }

        // Horizontal scan line
        this.scanY = (this.scanY + 2.5) % this.height;
        const grad = ctx.createLinearGradient(0, this.scanY - 80, 0, this.scanY + 20);
        grad.addColorStop(0, this.themeColor(0));
        grad.addColorStop(0.7, this.themeColor(0.12));
        grad.addColorStop(1, this.themeColor(0.35));
        ctx.fillStyle = grad;
        ctx.fillRect(0, this.scanY - 80, this.width, 100);

        // Bright scan edge
        ctx.beginPath();
        ctx.moveTo(0, this.scanY);
        ctx.lineTo(this.width, this.scanY);
        ctx.strokeStyle = this.themeColor(0.6);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Data blips on grid intersections near scan line
        for (let x = 0; x < this.width; x += gridSize) {
            for (let y = 0; y < this.height; y += gridSize) {
                const dist = Math.abs(y - this.scanY);
                if (dist < 60 && Math.random() > 0.92) {
                    ctx.beginPath();
                    ctx.arc(x, y, 2, 0, Math.PI * 2);
                    ctx.fillStyle = this.themeColor((1 - dist / 60) * 0.9);
                    ctx.fill();
                }
            }
        }
    }

    // 6. PT — Geometria em Órbita
    buildOrbitals() {
        const cx = this.width / 2, cy = this.height / 2;
        return Array.from({ length: 5 }, (_, i) => ({
            cx, cy,
            radius: 80 + i * 70,
            speed: (i % 2 === 0 ? 1 : -1) * (0.003 + i * 0.001),
            angle: (i / 5) * Math.PI * 2,
            dotCount: 3 + i,
            lineAlpha: 0.06 - i * 0.008,
        }));
    }

    renderOrbitals() {
        const ctx = this.ctx;
        this.time += 0.01;

        this.orbitals.forEach(orb => {
            orb.angle += orb.speed;

            // Orbit ring
            ctx.beginPath();
            ctx.arc(orb.cx, orb.cy, orb.radius, 0, Math.PI * 2);
            ctx.strokeStyle = this.themeColor(orb.lineAlpha);
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Dots on orbit
            for (let i = 0; i < orb.dotCount; i++) {
                const a = orb.angle + (Math.PI * 2 / orb.dotCount) * i;
                const x = orb.cx + orb.radius * Math.cos(a);
                const y = orb.cy + orb.radius * Math.sin(a);

                // Glow
                const grd = ctx.createRadialGradient(x, y, 0, x, y, 10);
                grd.addColorStop(0, this.themeColor(0.7));
                grd.addColorStop(1, this.themeColor(0));
                ctx.beginPath();
                ctx.arc(x, y, 10, 0, Math.PI * 2);
                ctx.fillStyle = grd;
                ctx.fill();

                // Core dot
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = this.themeColor(0.9);
                ctx.fill();
            }
        });
    }

    // 7. REFERÊNCIAS — Chuva de Dados
    buildDataRain() {
        const cols = Math.floor(this.width / 20);
        return Array.from({ length: cols }, (_, i) => ({
            x: i * 20 + 10,
            y: Math.random() * this.height,
            speed: Math.random() * 1.5 + 0.5,
            length: Math.floor(Math.random() * 15 + 5),
        }));
    }

    renderDataRain() {
        const ctx = this.ctx;
        this.dataRain.forEach(col => {
            col.y += col.speed;
            if (col.y > this.height + col.length * 16) col.y = -col.length * 16;

            for (let i = 0; i < col.length; i++) {
                const alpha = (1 - i / col.length) * 0.25;
                const y = col.y - i * 16;
                ctx.fillStyle = this.themeColor(i === 0 ? 0.7 : alpha);
                ctx.font = `${i === 0 ? 'bold ' : ''}11px monospace`;
                ctx.fillText(Math.random() > 0.5 ? '1' : '0', col.x, y);
            }
        });
    }

    // ─────────────────────────────────────────────────────────
    // MAIN LOOP
    // ─────────────────────────────────────────────────────────
    loop() {
        // Handle theme fade transition
        if (this.isFading) {
            this.rendererAlpha -= 0.045;
            if (this.rendererAlpha <= 0) {
                this.rendererAlpha = 0;
                this.currentTheme = this.pendingTheme;
                this.targetBg = { ...this.themes[this.currentTheme].bg };
                this.initParticles();
                this.pendingTheme = null;
                this.isFading = false; // ← BUG FIX: permite que o fade-in inicie
            }
        } else if (this.rendererAlpha < 1) {
            this.rendererAlpha = Math.min(1, this.rendererAlpha + 0.04);
        }

        // Lerp background color
        this.lerpColor();

        // Fill background
        this.ctx.fillStyle = this.bgString(1);
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Apply global alpha for renderer fade
        this.ctx.globalAlpha = Math.max(0, this.rendererAlpha);

        // Call renderer for current theme
        const rendererName = this.themes[this.currentTheme]?.renderer;
        if (rendererName && typeof this[rendererName] === 'function') {
            this[rendererName]();
        }

        // Reset global alpha
        this.ctx.globalAlpha = 1;

        this.animationId = requestAnimationFrame(() => this.loop());
    }
}

// Export global instance
window.BackgroundAnimator = BackgroundAnimator;
