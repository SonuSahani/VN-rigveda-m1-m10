/**
 * cinematic.js - Genshin-Style Cosmic Ocean & Elemental Intro
 * Features: Cosmic ocean background, star field, flowing waves, and elemental convergence
 */

class CinematicEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            this.canvas = document.createElement('canvas');
            this.canvas.id = canvasId;
            this.canvas.className = 'cinematic-canvas';
            document.getElementById('cinematicIntro')?.appendChild(this.canvas);
        }
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.waves = [];
        this.elements = [];
        this.particles = [];
        this.isRunning = false;
        this.phase = 'idle';
        this.time = 0;
        this.onComplete = null;

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
    }

    // Create star field for cosmic background
    createStars(count = 200) {
        this.stars = [];
        for (let i = 0; i < count; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                brightness: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.01
            });
        }
    }

    // Create cosmic ocean waves
    createWaves() {
        this.waves = [];
        for (let i = 0; i < 5; i++) {
            this.waves.push({
                amplitude: 30 + i * 15,
                frequency: 0.002 - i * 0.0003,
                speed: 0.0008 + i * 0.0002,
                phase: Math.random() * Math.PI * 2,
                yOffset: this.canvas.height * 0.6 + i * 40,
                color: `rgba(${100 + i * 20}, ${150 + i * 20}, ${220 - i * 10}, ${0.15 - i * 0.02})`
            });
        }
    }

    // Create elemental orbs with Genshin-style design
    createElement(type, startAngle) {
        const colors = {
            pyro: { main: '#FF6B35', glow: '#FFB347', core: '#FFFFFF' },
            hydro: { main: '#4DA8DA', glow: '#87CEEB', core: '#E0FFFF' },
            geo: { main: '#D4A574', glow: '#F4D03F', core: '#FFFACD' },
            anemo: { main: '#74D4A4', glow: '#98FB98', core: '#F0FFF0' },
            electro: { main: '#9B59B6', glow: '#D8BFD8', core: '#E6E6FA' },
            cryo: { main: '#A8D8EA', glow: '#E0FFFF', core: '#FFFFFF' },
            dendro: { main: '#27AE60', glow: '#90EE90', core: '#F0FFF0' }
        };

        const radius = Math.min(this.canvas.width, this.canvas.height) * 0.35;

        return {
            type,
            angle: startAngle,
            orbitRadius: radius,
            x: this.centerX + Math.cos(startAngle) * radius,
            y: this.centerY + Math.sin(startAngle) * radius,
            size: 25,
            color: colors[type],
            rotation: 0,
            opacity: 0,
            trail: [],
            pulsePhase: Math.random() * Math.PI * 2
        };
    }

    // Draw cosmic background with gradient and stars
    drawBackground() {
        const ctx = this.ctx;

        // Deep space gradient
        const gradient = ctx.createRadialGradient(
            this.centerX, this.centerY * 0.8, 0,
            this.centerX, this.centerY, this.canvas.height
        );
        gradient.addColorStop(0, '#0a0a1a');
        gradient.addColorStop(0.3, '#0d1033');
        gradient.addColorStop(0.6, '#1a0a2e');
        gradient.addColorStop(1, '#000005');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw stars with twinkling
        this.stars.forEach(star => {
            star.brightness += star.twinkleSpeed;
            const alpha = 0.3 + Math.sin(star.brightness) * 0.7;
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Draw cosmic ocean waves
    drawWaves() {
        const ctx = this.ctx;

        this.waves.forEach((wave, index) => {
            wave.phase += wave.speed;

            ctx.fillStyle = wave.color;
            ctx.beginPath();
            ctx.moveTo(0, this.canvas.height);

            for (let x = 0; x <= this.canvas.width; x += 5) {
                const y = wave.yOffset +
                    Math.sin(x * wave.frequency + wave.phase) * wave.amplitude +
                    Math.sin(x * wave.frequency * 2 + wave.phase * 1.5) * wave.amplitude * 0.3;
                ctx.lineTo(x, y);
            }

            ctx.lineTo(this.canvas.width, this.canvas.height);
            ctx.closePath();
            ctx.fill();
        });
    }

    // Draw elemental orb with Genshin-style effects
    drawElement(el) {
        const ctx = this.ctx;
        ctx.save();
        ctx.globalAlpha = el.opacity;

        // Outer glow (large, soft)
        const outerGlow = ctx.createRadialGradient(el.x, el.y, 0, el.x, el.y, el.size * 4);
        outerGlow.addColorStop(0, el.color.glow + '60');
        outerGlow.addColorStop(0.5, el.color.main + '20');
        outerGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = outerGlow;
        ctx.beginPath();
        ctx.arc(el.x, el.y, el.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Middle glow
        const midGlow = ctx.createRadialGradient(el.x, el.y, 0, el.x, el.y, el.size * 2);
        midGlow.addColorStop(0, el.color.glow);
        midGlow.addColorStop(0.6, el.color.main + '80');
        midGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = midGlow;
        ctx.beginPath();
        ctx.arc(el.x, el.y, el.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Core orb with pulsing effect
        const pulse = 1 + Math.sin(el.pulsePhase) * 0.15;
        const coreSize = el.size * pulse;

        const coreGradient = ctx.createRadialGradient(
            el.x - coreSize * 0.3, el.y - coreSize * 0.3, 0,
            el.x, el.y, coreSize
        );
        coreGradient.addColorStop(0, el.color.core);
        coreGradient.addColorStop(0.4, el.color.glow);
        coreGradient.addColorStop(1, el.color.main);

        ctx.fillStyle = coreGradient;
        ctx.beginPath();
        ctx.arc(el.x, el.y, coreSize, 0, Math.PI * 2);
        ctx.fill();

        // Inner bright core
        ctx.fillStyle = el.color.core;
        ctx.globalAlpha = el.opacity * 0.8;
        ctx.beginPath();
        ctx.arc(el.x - coreSize * 0.2, el.y - coreSize * 0.2, coreSize * 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    // Draw particle trails
    drawTrails() {
        const ctx = this.ctx;

        this.particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life * 0.6;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }

    // Spawn trail particle from element
    spawnParticle(el) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.5 + 0.5;
        this.particles.push({
            x: el.x + (Math.random() - 0.5) * el.size,
            y: el.y + (Math.random() - 0.5) * el.size,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 3 + 1,
            life: 1,
            decay: Math.random() * 0.02 + 0.01,
            color: el.color.glow
        });
    }

    // Update particles
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.02; // Light gravity
            p.life -= p.decay;
            if (p.life <= 0) this.particles.splice(i, 1);
        }
    }

    // Draw central convergence point
    drawConvergencePoint() {
        if (this.phase !== 'converge' && this.phase !== 'merge') return;

        const ctx = this.ctx;
        const progress = this.phase === 'merge' ? 1 : Math.min(1, this.time / 5000);
        const size = 50 * progress;
        const alpha = progress * 0.5;

        // Outer ring
        ctx.strokeStyle = `rgba(255, 215, 0, ${alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, size + 20, 0, Math.PI * 2);
        ctx.stroke();

        // Inner glow
        const glow = ctx.createRadialGradient(
            this.centerX, this.centerY, 0,
            this.centerX, this.centerY, size
        );
        glow.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        glow.addColorStop(0.5, `rgba(255, 215, 0, ${alpha * 0.5})`);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, size, 0, Math.PI * 2);
        ctx.fill();
    }

    // Draw final flash effect
    drawFlash() {
        if (this.phase !== 'flash') return;

        const ctx = this.ctx;
        const progress = this.time / 2500;

        if (progress < 0.4) {
            // Bright golden flash expanding
            const flashSize = progress / 0.4 * Math.max(this.canvas.width, this.canvas.height);
            const gradient = ctx.createRadialGradient(
                this.centerX, this.centerY, 0,
                this.centerX, this.centerY, flashSize
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${1 - progress / 0.4})`);
            gradient.addColorStop(0.3, `rgba(255, 215, 0, ${0.8 - progress})`);
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        } else {
            // Fade to black
            const fadeProgress = (progress - 0.4) / 0.6;
            ctx.fillStyle = `rgba(0, 0, 0, ${fadeProgress})`;
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    // Easing function
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // Main animation loop
    update(timestamp) {
        if (!this.isRunning) return;

        const dt = 16;
        this.time += dt;

        // Draw background and cosmic ocean
        this.drawBackground();
        this.drawWaves();

        // Update and draw particles
        this.updateParticles();
        this.drawTrails();

        // Update elements based on phase
        if (this.phase === 'orbit' || this.phase === 'converge' || this.phase === 'merge') {
            this.elements.forEach(el => {
                el.pulsePhase += 0.05;

                if (this.phase === 'orbit') {
                    // Fade in and orbit
                    el.opacity = Math.min(1, el.opacity + 0.01);
                    el.angle += 0.005;
                    el.x = this.centerX + Math.cos(el.angle) * el.orbitRadius;
                    el.y = this.centerY + Math.sin(el.angle) * el.orbitRadius;
                } else if (this.phase === 'converge') {
                    // Spiral inward
                    el.orbitRadius *= 0.995;
                    el.angle += 0.02;
                    el.x = this.centerX + Math.cos(el.angle) * el.orbitRadius;
                    el.y = this.centerY + Math.sin(el.angle) * el.orbitRadius;
                } else if (this.phase === 'merge') {
                    // Quick convergence to center
                    el.x += (this.centerX - el.x) * 0.1;
                    el.y += (this.centerY - el.y) * 0.1;
                    el.size *= 0.97;
                    el.opacity *= 0.98;
                }

                // Spawn particles
                if (Math.random() < 0.3 && el.opacity > 0.5) {
                    this.spawnParticle(el);
                }

                this.drawElement(el);
            });
        }

        this.drawConvergencePoint();
        this.drawFlash();

        // Check for phase completion
        if (this.phase === 'flash' && this.time >= 2500) {
            this.stop();
            if (this.onComplete) this.onComplete();
            return;
        }

        requestAnimationFrame((t) => this.update(t));
    }

    // Start the cinematic
    start(onComplete) {
        this.onComplete = onComplete;
        this.isRunning = true;
        this.time = 0;
        this.phase = 'orbit';
        this.particles = [];

        // Initialize background elements
        this.createStars(200);
        this.createWaves();

        // Create 7 elemental orbs (Genshin elements)
        const elementTypes = ['pyro', 'hydro', 'geo', 'anemo', 'electro', 'cryo', 'dendro'];
        this.elements = elementTypes.map((type, i) => {
            const angle = (i / elementTypes.length) * Math.PI * 2 - Math.PI / 2;
            return this.createElement(type, angle);
        });

        // Phase transitions
        setTimeout(() => { this.phase = 'converge'; this.time = 0; }, 4000);
        setTimeout(() => { this.phase = 'merge'; this.time = 0; }, 8000);
        setTimeout(() => { this.phase = 'flash'; this.time = 0; }, 9500);

        this.update();
    }

    stop() {
        this.isRunning = false;
        this.elements = [];
        this.particles = [];
    }
}

// Export to global
window.CinematicEngine = CinematicEngine;
