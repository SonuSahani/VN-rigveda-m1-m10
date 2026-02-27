/**
 * visual effects engine
 * Handles Mouse Parallax, Particle Systems, and FGO-style Sparkle Trails
 */
class EffectsManager {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.sparkles = []; // FGO-style sparkle trail
        this.parallaxEnabled = true;
        this.particlesEnabled = true;
        this.sparklesEnabled = true;

        // Mouse/Touch position tracking for sparkle trail
        this.mouseX = 0;
        this.mouseY = 0;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        this.isMouseMoving = false;
        this.sparkleTimer = 0;

        // Parallax targets
        this.bgElement = document.getElementById('bg');

        // Bind loop
        this.loop = this.loop.bind(this);
        this.init();
    }

    init() {
        // Setup Canvas
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'fxCanvas';
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none'; // Click through
        this.canvas.style.zIndex = '25'; // On top of BG but below UI overlays
        document.body.appendChild(this.canvas);

        this.ctx = this.canvas.getContext('2d');
        this.resize();

        // Listeners
        window.addEventListener('resize', () => this.resize());

        // Mouse movement for sparkle trail
        document.addEventListener('mousemove', (e) => {
            this.handleMouseMove(e);
            this.handleSparkleTrail(e.clientX, e.clientY);
        });

        // Touch movement for sparkle trail (mobile)
        document.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                this.handleSparkleTrail(touch.clientX, touch.clientY);
            }
        }, { passive: true });

        // Touch start for initial sparkle burst
        document.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                this.spawnSparkleBurst(touch.clientX, touch.clientY);
            }
        }, { passive: true });

        document.addEventListener('click', (e) => {
            this.spawnClickParticles(e);
            this.spawnSparkleBurst(e.clientX, e.clientY);
        });

        // Mobile Gyro Support
        window.addEventListener('deviceorientation', (e) => this.handleOrientation(e));

        // Request Gyro Permission on first interact (iOS requirement)
        const requestPermission = () => {
            this.requestGyroPermission();
            document.removeEventListener('click', requestPermission);
            document.removeEventListener('touchstart', requestPermission);
        };
        document.addEventListener('click', requestPermission);
        document.addEventListener('touchstart', requestPermission);

        // Start Loop
        requestAnimationFrame(this.loop);

        // Hide Debug Overlay (optional - set to true for debugging)
        const showDebug = false;
        if (showDebug) {
            this.debugEl = document.createElement('div');
            this.debugEl.style.position = 'fixed';
            this.debugEl.style.top = '10px';
            this.debugEl.style.left = '10px';
            this.debugEl.style.background = 'rgba(0,0,0,0.7)';
            this.debugEl.style.color = '#0f0';
            this.debugEl.style.padding = '5px';
            this.debugEl.style.zIndex = '9999';
            this.debugEl.style.fontSize = '12px';
            this.debugEl.style.pointerEvents = 'none';
            this.debugEl.textContent = 'FX Debug';
            document.body.appendChild(this.debugEl);
        }

        // Scene/Weather Emitters
        this.emitters = [];
        this.currentWeather = 'none';

        // Auto-start default weather (fireflies/void)
        setTimeout(() => {
            this.setWeather('firefly');
        }, 1000);

        console.log('Effects Manager Initialized with FGO Sparkle Trail');
    }

    // FGO-style sparkle trail on mouse/touch move
    handleSparkleTrail(x, y) {
        if (!this.sparklesEnabled) return;

        this.lastMouseX = this.mouseX;
        this.lastMouseY = this.mouseY;
        this.mouseX = x;
        this.mouseY = y;

        // Calculate movement distance
        const dx = this.mouseX - this.lastMouseX;
        const dy = this.mouseY - this.lastMouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Spawn sparkles based on movement speed
        if (distance > 3) {
            const sparkleCount = Math.min(Math.floor(distance / 5), 5);
            for (let i = 0; i < sparkleCount; i++) {
                this.spawnSparkle(
                    this.lastMouseX + dx * (i / sparkleCount) + (Math.random() - 0.5) * 20,
                    this.lastMouseY + dy * (i / sparkleCount) + (Math.random() - 0.5) * 20
                );
            }
        }
    }

    // Spawn single FGO-style sparkle
    spawnSparkle(x, y) {
        const sparkle = new Sparkle(x, y);
        this.sparkles.push(sparkle);
    }

    // Sparkle burst on click/tap
    spawnSparkleBurst(x, y) {
        if (!this.sparklesEnabled) return;
        const count = 12 + Math.floor(Math.random() * 8);
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const dist = 10 + Math.random() * 30;
            const sparkle = new Sparkle(
                x + Math.cos(angle) * dist,
                y + Math.sin(angle) * dist,
                true // isBurst - larger sparkle
            );
            sparkle.vx = Math.cos(angle) * (2 + Math.random() * 3);
            sparkle.vy = Math.sin(angle) * (2 + Math.random() * 3);
            this.sparkles.push(sparkle);
        }
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    handleMouseMove(e) {
        if (!this.parallaxEnabled) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        if (this.debugEl) this.debugEl.textContent = `Source: Mouse | X: ${x.toFixed(2)} Y: ${y.toFixed(2)}`;

        this.applyParallax(x, y);
    }

    handleOrientation(e) {
        if (!this.parallaxEnabled) return;
        if (e.gamma === null || e.beta === null) return; // Ignore if no sensor data

        // Gamma: Left/Right (-90 to 90)
        // Beta: Front/Back (-180 to 180). We center around holding angle ~45deg
        let x = e.gamma / 45; // Normalize -45 to 45 deg range to -1 to 1
        let y = (e.beta - 45) / 45;

        // Debug output
        if (this.debugEl) {
            this.debugEl.textContent = `Source: Gyro | G=${e.gamma?.toFixed(1)} B=${e.beta?.toFixed(1)}`;
        }

        // Clamp
        x = Math.max(-1, Math.min(1, x));
        y = Math.max(-1, Math.min(1, y));

        this.applyParallax(x, y);
    }

    requestGyroPermission() {
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
            DeviceOrientationEvent.requestPermission()
                .then(permissionState => {
                    if (permissionState === 'granted') {
                        // Permission granted
                        console.log('Gyro permission granted');
                    }
                })
                .catch(console.error);
        }
    }

    applyParallax(x, y) {
        // Move active BG
        // Query specific visible background to avoid moving hidden ones unnecessarily
        const activeBg = document.querySelector('.bg.show') || document.querySelector('.bg');

        if (activeBg) {
            const moveX = x * 15; // Move max 15px
            const moveY = y * 15;
            activeBg.style.transform = `scale(1.05) translate(${-moveX}px, ${-moveY}px)`;
        }

        // Move visible Sprites (opposite direction for 3D feel)
        const sprites = document.querySelectorAll('.sprite.show');
        sprites.forEach(sprite => {
            const depth = 20;
            sprite.style.transform = `translateX(-50%) translate(${x * depth}px, ${y * depth * 0.5}px)`;
        });
    }

    setWeather(type) {
        if (this.currentWeather === type) return;
        this.currentWeather = type;
        this.emitters = []; // Clear existing

        console.log('Setting weather to:', type);

        if (type === 'fire' || type === 'agni') {
            // Rising embers
            this.emitters.push(new Emitter({
                type: 'fire',
                color: '#FF4500',
                rate: 2,
                speedY: -1.5,
                spread: 0.5,
                life: 3.0,
                y: window.innerHeight + 10
            }));
        } else if (type === 'void' || type === 'space') {
            // Drifting stars
            this.emitters.push(new Emitter({
                type: 'void',
                color: '#E6E6FA',
                rate: 1,
                speedY: -0.2,
                speedX: 0.2,
                spread: 1.0,
                life: 6.0,
                size: 1.5
            }));
        } else if (type === 'water' || type === 'river') {
            // Rising bubbles
            this.emitters.push(new Emitter({
                type: 'water',
                color: 'rgba(135, 206, 235, 0.6)',
                rate: 1.5,
                speedY: -2.0,
                spread: 1.0,
                life: 4.0,
                size: 4
            }));
        } else if (type === 'nature' || type === 'forest') {
            // Falling leaves/spores
            this.emitters.push(new Emitter({
                type: 'nature',
                color: '#90EE90',
                rate: 1,
                speedY: 1.0,
                spread: 2.0,
                life: 5.0,
                y: -10
            }));
        } else if (type === 'firefly' || type === 'celestial') {
            // Magical fireflies - gentle floating glowing particles
            this.emitters.push(new Emitter({
                type: 'firefly',
                color: '#FFFACD', // Soft golden yellow
                rate: 0.5, // Slow spawn
                speedY: -0.3,
                speedX: 0.5,
                spread: 2.0,
                life: 8.0,
                size: 3,
                y: window.innerHeight * 0.7
            }));
            // Secondary blue fireflies
            this.emitters.push(new Emitter({
                type: 'firefly',
                color: '#87CEEB', // Light blue
                rate: 0.3,
                speedY: -0.5,
                speedX: -0.3,
                spread: 1.5,
                life: 6.0,
                size: 2,
                y: window.innerHeight * 0.8
            }));
        } else if (type === 'flare' || type === 'divine') {
            // Divine light flares
            this.emitters.push(new Emitter({
                type: 'flare',
                color: '#FFD700', // Gold
                rate: 0.8,
                speedY: -1.0,
                speedX: 0,
                spread: 1.0,
                life: 4.0,
                size: 5,
                y: window.innerHeight + 20
            }));
        } else if (type === 'wind' || type === 'sky') {
            // Wind streaks
            this.emitters.push(new Emitter({
                type: 'wind',
                color: 'rgba(255, 255, 255, 0.4)',
                rate: 2,
                speedY: 0.5,
                speedX: 3,
                spread: 0.5,
                life: 2.0,
                size: 1,
                y: -10
            }));
        }
    }

    spawnClickParticles(e) {
        if (!this.particlesEnabled) return;

        const count = 8 + Math.random() * 5;
        const x = e.clientX;
        const y = e.clientY;

        // Determine color based on weather
        let color = '#FFD700'; // Default Gold
        switch (this.currentWeather) {
            case 'fire': case 'agni': color = '#FF4500'; break;
            case 'water': case 'river': color = '#00BFFF'; break;
            case 'nature': case 'forest': color = '#32CD32'; break;
            case 'void': case 'space': color = '#9370DB'; break;
        }

        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(x, y, color));
        }
    }

    /* ---------- Cinematic Camera ---------- */
    startCinematicPan(activeBg) {
        if (!activeBg) return;
        // Randomly choose an animation class
        const anims = ['camera-pan-right', 'camera-pan-left', 'camera-zoom-in'];
        const choice = anims[Math.floor(Math.random() * anims.length)];

        // Remove existing
        activeBg.classList.remove('camera-pan-right', 'camera-pan-left', 'camera-zoom-in');

        // Trigger reflow to restart anim
        void activeBg.offsetWidth;

        // Add new
        activeBg.classList.add(choice);
    }

    /* ---------- Elemental UI Themes ---------- */
    setTheme(type) {
        document.body.classList.remove('theme-fire', 'theme-water', 'theme-nature', 'theme-void');
        if (type && type !== 'none') {
            document.body.classList.add(`theme-${type}`);
        }
    }

    /* ---------- Wish / Unlock Animation ---------- */
    playWishAnimation(title, desc, imgSrc, type) {
        const overlay = document.getElementById('wishOverlay');
        const content = document.getElementById('wishContent');
        const titleEl = overlay.querySelector('.wish-title');
        const descEl = overlay.querySelector('.wish-desc');
        const imgEl = overlay.querySelector('.wish-item-img');

        if (!overlay) return;

        // Setup content
        titleEl.textContent = title || 'UNLOCKED';
        descEl.textContent = desc || '';
        if (imgSrc) {
            imgEl.src = imgSrc;
            imgEl.style.display = 'inline-block';
        } else {
            imgEl.style.display = 'none';
        }

        // Reset state
        overlay.classList.add('show');
        content.classList.remove('reveal');

        // Animation sequence
        // 1. Flash/Boom particles
        // 2. Reveal content after delay
        setTimeout(() => {
            content.classList.add('reveal');
            // Spawn confetti
            this.spawnConfetti();
        }, 600);
    }

    spawnConfetti() {
        if (!this.particlesEnabled) return;
        for (let i = 0; i < 50; i++) {
            const x = window.innerWidth / 2;
            const y = window.innerHeight / 2;
            const p = new Particle(x, y, '#ffd700');
            p.vx = (Math.random() - 0.5) * 15;
            p.vy = (Math.random() - 0.5) * 15;
            p.life = 2.0;
            this.particles.push(p);
        }
    }

    /* ---------- Elemental Skill Burst Effect ---------- */
    playBlessingBurst(deity) {
        if (!this.particlesEnabled) return;

        // Create full-screen flash overlay
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed; inset: 0; z-index: 9998;
            pointer-events: none; opacity: 0.8;
            animation: burstFlash 0.6s ease-out forwards;
        `;

        // Element colors and patterns
        const elements = {
            agni: { color: '#FF4500', gradient: 'radial-gradient(circle, rgba(255,69,0,0.9) 0%, rgba(255,165,0,0.5) 40%, transparent 70%)' },
            indra: { color: '#9370DB', gradient: 'radial-gradient(circle, rgba(147,112,219,0.9) 0%, rgba(75,0,130,0.5) 40%, transparent 70%)' },
            varuna: { color: '#00BFFF', gradient: 'radial-gradient(circle, rgba(0,191,255,0.9) 0%, rgba(0,0,139,0.5) 40%, transparent 70%)' },
            saraswati: { color: '#FFD700', gradient: 'radial-gradient(circle, rgba(255,215,0,0.9) 0%, rgba(255,255,255,0.5) 40%, transparent 70%)' }
        };

        const elem = elements[deity] || elements.agni;
        flash.style.background = elem.gradient;
        document.body.appendChild(flash);

        // Add CSS animation if not exists
        if (!document.getElementById('burstFlashStyle')) {
            const style = document.createElement('style');
            style.id = 'burstFlashStyle';
            style.textContent = `
                @keyframes burstFlash {
                    0% { transform: scale(0.3); opacity: 1; }
                    50% { transform: scale(1.2); opacity: 0.8; }
                    100% { transform: scale(2); opacity: 0; }
                }
                @keyframes burstRing {
                    0% { transform: translate(-50%, -50%) scale(0.1); opacity: 1; border-width: 20px; }
                    100% { transform: translate(-50%, -50%) scale(3); opacity: 0; border-width: 2px; }
                }
            `;
            document.head.appendChild(style);
        }

        // Create expanding ring
        const ring = document.createElement('div');
        ring.style.cssText = `
            position: fixed; top: 50%; left: 50%;
            width: 100px; height: 100px; border-radius: 50%;
            border: 20px solid ${elem.color}; pointer-events: none;
            z-index: 9997; box-sizing: border-box;
            animation: burstRing 0.8s ease-out forwards;
        `;
        document.body.appendChild(ring);

        // Spawn elemental particles from center
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        for (let i = 0; i < 40; i++) {
            const angle = (i / 40) * Math.PI * 2;
            const speed = 8 + Math.random() * 8;
            const p = new Particle(cx, cy, elem.color);
            p.vx = Math.cos(angle) * speed;
            p.vy = Math.sin(angle) * speed;
            p.life = 1.5;
            this.particles.push(p);
        }

        // Cleanup
        setTimeout(() => {
            flash.remove();
            ring.remove();
        }, 1000);

        // Play audio burst
        if (window.audio && window.audio.playSFX) {
            window.audio.playSFX('ritual');
        }

        console.log(`Blessing burst played for: ${deity}`);
    }

    loop() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update Emitters
        this.emitters.forEach(emitter => emitter.update(this.particles));

        // Update and draw particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update();
            p.draw(this.ctx);

            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }

        // Update and draw FGO sparkles
        for (let i = this.sparkles.length - 1; i >= 0; i--) {
            const s = this.sparkles[i];
            s.update();
            s.draw(this.ctx);

            if (s.life <= 0) {
                this.sparkles.splice(i, 1);
            }
        }

        requestAnimationFrame(this.loop);
    }
}

class Emitter {
    constructor(config) {
        this.config = config;
        this.timer = 0;
    }

    update(particles) {
        this.timer++;
        const interval = Math.floor(60 / this.config.rate); // Frames per particle
        if (this.timer >= interval) {
            this.timer = 0;
            this.spawn(particles);
        }
    }

    spawn(particles) {
        const x = Math.random() * window.innerWidth;
        const y = this.config.y !== undefined ? this.config.y : window.innerHeight + 10;

        const p = new Particle(x, y, this.config.color);
        p.vx = (Math.random() - 0.5) * (this.config.spread || 1) + (this.config.speedX || 0);
        p.vy = this.config.speedY || -1;
        p.life = this.config.life || 2.0;
        p.gravity = 0; // Floating
        p.decay = 0.01;
        p.size = this.config.size || (2 + Math.random() * 2);

        // Add wobble for fireflies
        if (this.config.type === 'firefly') {
            p.wobbleSpeed = 0.02 + Math.random() * 0.03;
            p.wobbleAmplitude = 1 + Math.random() * 2;
            p.wobblePhase = Math.random() * Math.PI * 2;
            p.isFirefly = true;
        }

        particles.push(p);
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.life = 1.0;
        this.decay = 0.02 + Math.random() * 0.03;
        this.color = color;
        this.size = 2 + Math.random() * 3;
        this.gravity = 0.1;
        this.age = 0;
        this.isFirefly = false;
    }

    update() {
        this.age++;

        // Firefly wobble effect
        if (this.isFirefly) {
            this.x += this.vx + Math.sin(this.age * this.wobbleSpeed + this.wobblePhase) * this.wobbleAmplitude;
            this.y += this.vy;
        } else {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += this.gravity;
        }

        this.life -= this.decay;
        if (!this.isFirefly) {
            this.size *= 0.95;
        }
    }

    draw(ctx) {
        ctx.save();

        // Pulsing glow for fireflies
        let alpha = this.life;
        if (this.isFirefly) {
            alpha *= 0.5 + 0.5 * Math.sin(this.age * 0.1);
        }

        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = this.isFirefly ? 20 : 10;
        ctx.shadowColor = this.color;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

// FGO-style Sparkle class - 4-pointed star with rainbow shimmer
class Sparkle {
    constructor(x, y, isBurst = false) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2 - 1; // Slight upward bias
        this.life = 1.0;
        this.decay = isBurst ? 0.025 : 0.04;
        this.size = isBurst ? (8 + Math.random() * 6) : (4 + Math.random() * 4);
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.3;
        this.hue = Math.random() * 60 + 30; // Gold to white range
        this.shimmerPhase = Math.random() * Math.PI * 2;
        this.age = 0;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.02; // Very slight gravity
        this.vx *= 0.98; // Friction
        this.vy *= 0.98;
        this.life -= this.decay;
        this.rotation += this.rotationSpeed;
        this.age++;

        // Shimmer hue shift
        this.hue += 2;
        if (this.hue > 360) this.hue -= 360;
    }

    draw(ctx) {
        if (this.life <= 0) return;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Shimmer effect
        const shimmer = 0.7 + 0.3 * Math.sin(this.age * 0.3 + this.shimmerPhase);
        ctx.globalAlpha = this.life * shimmer;

        // Rainbow-shimmer color (gold/white with slight color shift)
        const saturation = 50 + 30 * Math.sin(this.age * 0.2);
        const lightness = 70 + 20 * Math.sin(this.age * 0.15);
        ctx.fillStyle = `hsl(${this.hue}, ${saturation}%, ${lightness}%)`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `hsl(${this.hue}, 80%, 70%)`;

        // Draw 4-pointed star
        const size = this.size * this.life;
        this.drawStar(ctx, size);

        // Draw inner glow (smaller, brighter star)
        ctx.globalAlpha = this.life * shimmer * 0.8;
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#FFFFFF';
        this.drawStar(ctx, size * 0.4);

        ctx.restore();
    }

    drawStar(ctx, size) {
        ctx.beginPath();
        // 4-pointed star shape
        const points = 4;
        const outerRadius = size;
        const innerRadius = size * 0.3;

        for (let i = 0; i < points * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (i * Math.PI) / points - Math.PI / 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();
        ctx.fill();
    }
}

// Global accessor
window.EffectsManager = EffectsManager;
