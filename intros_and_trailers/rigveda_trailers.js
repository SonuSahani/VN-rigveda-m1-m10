/**
 * RIGVEDA TRAILERS - Unified Trailer System
 * Contains: CinematicTrailer, GameIntro, and a manager to switch between them
 * Dependencies: GSAP (gsap.min.js), Three.js (optional for 3D trailer)
 */

window.RigvedaTrailers = (function () {
    'use strict';

    // ========================================
    // SHARED UTILITIES
    // ========================================

    class ParticleSystem {
        constructor(canvasId) {
            this.canvas = document.getElementById(canvasId);
            if (!this.canvas) return;
            this.ctx = this.canvas.getContext('2d');
            this.particles = [];
            this.running = false;
        }

        resize() {
            if (!this.canvas) return;
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }

        createParticles(count = 80) {
            this.particles = [];
            for (let i = 0; i < count; i++) {
                this.particles.push({
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    size: Math.random() * 2 + 0.5,
                    speedY: -Math.random() * 0.5 - 0.1,
                    speedX: (Math.random() - 0.5) * 0.3,
                    opacity: Math.random() * 0.5 + 0.2,
                    hue: 40 + Math.random() * 20
                });
            }
        }

        animate() {
            if (!this.running || !this.ctx) return;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            this.particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;
                if (p.y < -10) {
                    p.y = this.canvas.height + 10;
                    p.x = Math.random() * this.canvas.width;
                }

                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${p.opacity})`;
                this.ctx.fill();
            });

            requestAnimationFrame(() => this.animate());
        }

        start() {
            this.resize();
            this.createParticles();
            this.running = true;
            this.animate();
        }

        stop() {
            this.running = false;
            if (this.ctx) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    // ========================================
    // GAME INTRO (from game_intro_test.html)
    // ========================================

    class GameIntro {
        constructor(containerId = 'trailerContainer') {
            this.containerId = containerId;
            this.timeline = null;
            this.particles = null;
            this.currentScene = 0;
            this.onComplete = null;
        }

        createDOM() {
            const container = document.getElementById(this.containerId);
            if (!container) return false;

            container.innerHTML = `
                <canvas id="trailer-particles" class="trailer-particle-canvas"></canvas>

                <!-- Scene 1: Studio Logo -->
                <div class="trailer-scene" id="scene-studio" style="background:#000;">
                    <div class="trailer-studio-logo">Divine Games</div>
                    <div class="trailer-studio-tagline">Presents</div>
                </div>

                <!-- Scene 2: Sanskrit Verse -->
                <div class="trailer-scene" id="scene-verse" style="background:radial-gradient(ellipse at center, #1a1525 0%, #0a0a15 100%);">
                    <div class="trailer-verse-container">
                        <div class="trailer-verse-sanskrit">
                            ॐ असतो मा सद्गमय।<br>तमसो मा ज्योतिर्गमय।
                        </div>
                        <div class="trailer-verse-translation">
                            "Lead me from the unreal to the real.<br>Lead me from darkness to light."
                        </div>
                        <div class="trailer-verse-source">— Brihadaranyaka Upanishad</div>
                    </div>
                </div>

                <!-- Scene 3: Mandala -->
                <div class="trailer-scene" id="scene-mandala" style="background:radial-gradient(ellipse at center, #15101f 0%, #0a0815 100%);">
                    <div class="trailer-mandala-container">
                        <div class="trailer-mandala-ring trailer-mandala-ring-1"></div>
                        <div class="trailer-mandala-ring trailer-mandala-ring-2"></div>
                        <div class="trailer-mandala-ring trailer-mandala-ring-3"></div>
                        <div class="trailer-mandala-ring trailer-mandala-ring-4"></div>
                        <div class="trailer-mandala-ring trailer-mandala-ring-5"></div>
                        <div class="trailer-mandala-center"></div>
                        <div class="trailer-mandala-text">MANDALA I</div>
                    </div>
                </div>

                <!-- Scene 4: Title -->
                <div class="trailer-scene" id="scene-title" style="background:radial-gradient(ellipse at center, #1a1020 0%, #0a0510 100%);">
                    <div class="trailer-sanskrit-title" style="opacity:0;">ॐ</div>
                    <div class="trailer-english-title" style="opacity:0;">RIGVEDA</div>
                    <div class="trailer-subtitle" style="opacity:0;">The Book of Divine Hymns</div>
                </div>

                <!-- Scene 5: Press Start -->
                <div class="trailer-scene" id="scene-start" style="background:radial-gradient(ellipse at center, #151520 0%, #0a0a10 100%);">
                    <div class="trailer-start-prompt">Press Any Key to Begin</div>
                </div>

                <!-- Progress Dots -->
                <div class="trailer-progress-dots">
                    <div class="trailer-dot" id="dot-1"></div>
                    <div class="trailer-dot" id="dot-2"></div>
                    <div class="trailer-dot" id="dot-3"></div>
                    <div class="trailer-dot" id="dot-4"></div>
                    <div class="trailer-dot" id="dot-5"></div>
                </div>

                <!-- Skip Button -->
                <div class="trailer-controls">
                    <button class="trailer-control-btn" id="skipIntroBtn">SKIP →</button>
                </div>
            `;

            container.classList.remove('hidden');
            return true;
        }

        updateDots(sceneNum) {
            document.querySelectorAll('.trailer-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i < sceneNum);
            });
        }

        play(onComplete) {
            this.timeline = gsap.timeline({
                onComplete: () => {
                    if (onComplete) onComplete();
                }
            });

            // Scene 1: Studio Logo (0-4s)
            this.timeline
                .set('#scene-studio', { opacity: 1, display: 'flex' })
                .call(() => { this.currentScene = 1; this.updateDots(1); })
                .to('.trailer-studio-logo', { opacity: 1, duration: 1.5, ease: 'power2.out' })
                .to('.trailer-studio-tagline', { opacity: 1, duration: 1 }, '-=0.5')
                .to('.trailer-studio-logo, .trailer-studio-tagline', { opacity: 0, duration: 1 }, '+=1.5')
                .set('#scene-studio', { opacity: 0, display: 'none' })

            // Scene 2: Sanskrit Verse (4-12s)
            this.timeline
                .set('#scene-verse', { opacity: 1, display: 'flex' })
                .call(() => { this.currentScene = 2; this.updateDots(2); })
                .to('.trailer-verse-sanskrit', { opacity: 1, duration: 2, ease: 'power2.out' })
                .to('.trailer-verse-translation', { opacity: 1, duration: 1.5 }, '-=1')
                .to('.trailer-verse-source', { opacity: 1, duration: 1 }, '-=0.5')
                .to('.trailer-verse-sanskrit, .trailer-verse-translation, .trailer-verse-source', { opacity: 0, duration: 1 }, '+=2')
                .set('#scene-verse', { opacity: 0, display: 'none' })

            // Scene 3: Mandala (12-18s)
            this.timeline
                .set('#scene-mandala', { opacity: 1, display: 'flex' })
                .call(() => { this.currentScene = 3; this.updateDots(3); })
                .to('.trailer-mandala-ring-1', { opacity: 1, rotation: 360, duration: 1.5, ease: 'power2.out' })
                .to('.trailer-mandala-ring-2', { opacity: 1, rotation: -360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.trailer-mandala-ring-3', { opacity: 1, rotation: 360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.trailer-mandala-ring-4', { opacity: 1, rotation: -360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.trailer-mandala-ring-5', { opacity: 1, rotation: 360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.trailer-mandala-center', { opacity: 1, scale: 1.5, duration: 0.5 }, '-=0.5')
                .to('.trailer-mandala-text', { opacity: 1, y: -20, duration: 1 }, '-=0.3')
                .to('#scene-mandala', { opacity: 0, duration: 1 }, '+=1')
                .set('#scene-mandala', { display: 'none' })

            // Scene 4: Title (18-24s)
            this.timeline
                .set('#scene-title', { opacity: 1, display: 'flex' })
                .call(() => { this.currentScene = 4; this.updateDots(4); })
                .from('.trailer-sanskrit-title', { scale: 3, duration: 1.5, ease: 'power3.out' })
                .to('.trailer-sanskrit-title', { opacity: 1, duration: 1 }, '<')
                .to('.trailer-english-title', { opacity: 1, letterSpacing: '0.2em', duration: 1.5 }, '-=0.5')
                .from('.trailer-english-title', { letterSpacing: '1em' }, '<')
                .to('.trailer-subtitle', { opacity: 1, duration: 1 }, '-=0.5')
                .to('#scene-title', { opacity: 0, duration: 1 }, '+=2')
                .set('#scene-title', { display: 'none' })

            // Scene 5: Press Start (24s+)
            this.timeline
                .set('#scene-start', { opacity: 1, display: 'flex' })
                .call(() => { this.currentScene = 5; this.updateDots(5); })
                .to('.trailer-start-prompt', { opacity: 1, duration: 1 })
                // Wait a moment then finish automatically
                .to({}, { duration: 1 })
        }

        start(onComplete) {
            this.onComplete = onComplete;

            if (!this.createDOM()) {
                console.error('GameIntro: Container not found');
                return;
            }

            // Initialize particles
            this.particles = new ParticleSystem('trailer-particles');
            this.particles.start();

            // Setup skip button
            const skipBtn = document.getElementById('skipIntroBtn');
            if (skipBtn) {
                skipBtn.onclick = () => this.skip();
            }

            // Create and start timeline
            this.createTimeline();
        }

        skip() {
            if (this.timeline) {
                this.timeline.progress(1);
            }
        }

        stop() {
            if (this.timeline) {
                this.timeline.kill();
                this.timeline = null;
            }
            if (this.particles) {
                this.particles.stop();
            }
            const container = document.getElementById(this.containerId);
            if (container) {
                container.classList.add('hidden');
                container.innerHTML = '';
            }
        }
    }

    // ========================================
    // CINEMATIC TRAILER (from cinematic_trailer_test.html)
    // ========================================

    class CinematicTrailer {
        constructor(containerId = 'trailerContainer') {
            this.containerId = containerId;
            this.timeline = null;
            this.particles = null;
            this.isPlaying = false;
            this.onComplete = null;
        }

        createDOM() {
            const container = document.getElementById(this.containerId);
            if (!container) return false;

            container.innerHTML = `
                <!-- Fade Overlay -->
                <div class="trailer-fade-overlay" id="fadeOverlay"></div>
                <div class="trailer-flash-overlay" id="flashOverlay"></div>

                <!-- Letterbox Bars -->
                <div class="trailer-letterbox trailer-letterbox-top" id="letterboxTop"></div>
                <div class="trailer-letterbox trailer-letterbox-bottom" id="letterboxBottom"></div>

                <!-- Particle Canvas -->
                <canvas id="trailer-particles" class="trailer-particle-canvas"></canvas>

                <!-- Vignette -->
                <div class="trailer-vignette"></div>

                <!-- Film Grain -->
                <div class="trailer-film-grain"></div>

                <!-- Title Container -->
                <div class="trailer-title-container" id="titleContainer">
                    <div class="trailer-sanskrit-title" id="sanskritTitle">ऋग्वेद</div>
                    <div class="trailer-english-title" id="englishTitle">RIGVEDA</div>
                    <div class="trailer-subtitle" id="subtitle">The Book of Hymns</div>
                </div>

                <!-- Narration Container -->
                <div class="trailer-narration-container" id="narrationContainer">
                    <div class="trailer-narration-sanskrit" id="narrationSanskrit"></div>
                    <div class="trailer-narration-text" id="narrationText"></div>
                </div>

                <!-- Character Container -->
                <div class="trailer-character-container">
                    <img class="trailer-character-sprite apsara" id="apsaraSprite" src="sprite/apa/apsara_guiding_glow.png" alt="Apsara">
                    <img class="trailer-character-sprite gandharva" id="gandharvaSprite" src="sprite/gan/gandharva_Explaining Pose.png" alt="Gandharva">
                </div>

                <!-- Deity Reveal -->
                <div class="trailer-deity-reveal" id="deityReveal">
                    <div class="trailer-deity-silhouette"></div>
                    <div class="trailer-deity-name" id="deityName">AGNI</div>
                </div>

                <!-- Progress Bar -->
                <div class="trailer-progress-container">
                    <div class="trailer-progress-bar" id="progressBar"></div>
                </div>

                <!-- Controls -->
                <div class="trailer-controls">
                    <button class="trailer-control-btn" id="playBtn">▶ PLAY</button>
                    <button class="trailer-control-btn" id="skipBtn">⏭ SKIP</button>
                    <button class="trailer-control-btn" id="replayBtn" style="display:none;">↺ REPLAY</button>
                </div>
            `;

            container.classList.remove('hidden');
            return true;
        }

        updateProgress() {
            if (!this.timeline) return;
            const progress = (this.timeline.time() / this.timeline.duration()) * 100;
            const bar = document.getElementById('progressBar');
            if (bar) bar.style.width = progress + '%';
        }

        createTimeline() {
            this.timeline = gsap.timeline({
                paused: false, // Auto-play immediately
                onUpdate: () => this.updateProgress(),
                onComplete: () => this.onTrailerComplete()
            });

            const FADE_IN = 0, TITLE_START = 2, TITLE_END = 8;
            const NARRATION_1 = 9, SCENE_1 = 14, DEITY_REVEAL = 18;
            const NARRATION_2 = 23, CHARACTER_REVEAL = 28, FINAL_TITLE = 35, END = 42;

            // Opening
            this.timeline
                .to('#fadeOverlay', { opacity: 0, duration: 2 }, FADE_IN)
                .to('#letterboxTop', { y: '100%', duration: 1.5, ease: 'power2.out' }, FADE_IN)
                .to('#letterboxBottom', { y: '-100%', duration: 1.5, ease: 'power2.out' }, FADE_IN);

            // Title Reveal
            this.timeline
                .to('#titleContainer', { opacity: 1, duration: 0.5 }, TITLE_START)
                .to('#sanskritTitle', { opacity: 1, scale: 1, duration: 2, ease: 'power3.out' }, TITLE_START)
                .to('#englishTitle', { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' }, TITLE_START + 1)
                .to('#subtitle', { opacity: 1, duration: 1 }, TITLE_START + 2)
                .to('#titleContainer', { opacity: 0, duration: 1 }, TITLE_END);

            // First Narration
            this.timeline
                .call(() => {
                    document.getElementById('narrationSanskrit').textContent = 'अग्निमीळे पुरोहितं';
                    document.getElementById('narrationText').innerHTML = 'I praise <span class="highlight">Agni</span>, the chosen priest...';
                }, [], NARRATION_1)
                .to('#narrationSanskrit', { opacity: 1, duration: 1 }, NARRATION_1)
                .to('#narrationText', { opacity: 1, duration: 1 }, NARRATION_1 + 0.5)
                .to('#narrationSanskrit, #narrationText', { opacity: 0, duration: 0.5 }, NARRATION_1 + 4);

            // Deity Reveal
            this.timeline
                .to('#flashOverlay', { opacity: 0.8, duration: 0.1 }, DEITY_REVEAL)
                .to('#flashOverlay', { opacity: 0, duration: 0.3 }, DEITY_REVEAL + 0.1)
                .to('#deityReveal', { opacity: 1, duration: 0.5 }, DEITY_REVEAL + 0.2)
                .from('.trailer-deity-silhouette', { scale: 0.5, opacity: 0, duration: 1, ease: 'back.out(1.5)' }, DEITY_REVEAL + 0.3)
                .from('#deityName', { y: 50, opacity: 0, duration: 1 }, DEITY_REVEAL + 0.8)
                .to('#deityReveal', { opacity: 0, duration: 0.5 }, DEITY_REVEAL + 4);

            // Second Narration
            this.timeline
                .call(() => {
                    document.getElementById('narrationSanskrit').textContent = 'यज्ञस्य देवमृत्विजम्';
                    document.getElementById('narrationText').innerHTML = 'God of the sacrifice, the priest who offers...';
                }, [], NARRATION_2)
                .to('#narrationSanskrit', { opacity: 1, duration: 1 }, NARRATION_2)
                .to('#narrationText', { opacity: 1, duration: 1 }, NARRATION_2 + 0.5)
                .to('#narrationSanskrit, #narrationText', { opacity: 0, duration: 0.5 }, NARRATION_2 + 4);

            // Character Reveal
            this.timeline
                .to('#apsaraSprite', { bottom: 0, opacity: 1, duration: 1.5, ease: 'power2.out' }, CHARACTER_REVEAL)
                .to('#gandharvaSprite', { bottom: 0, opacity: 1, duration: 1.5, ease: 'power2.out' }, CHARACTER_REVEAL + 0.5)
                .call(() => {
                    document.getElementById('narrationText').innerHTML = 'Your guides through the <span class="highlight">ancient hymns</span>...';
                }, [], CHARACTER_REVEAL + 2)
                .to('#narrationText', { opacity: 1, duration: 1 }, CHARACTER_REVEAL + 2)
                .to('#narrationText', { opacity: 0, duration: 0.5 }, CHARACTER_REVEAL + 5);

            // Final Title
            this.timeline
                .to('#flashOverlay', { opacity: 1, duration: 0.3 }, FINAL_TITLE)
                .set('#apsaraSprite, #gandharvaSprite', { opacity: 0 })
                .call(() => {
                    document.getElementById('sanskritTitle').textContent = 'ऋग्वेद';
                    document.getElementById('englishTitle').textContent = 'RIGVEDA';
                    document.getElementById('subtitle').textContent = 'Experience the Divine';
                    gsap.set('#sanskritTitle', { opacity: 0, scale: 1.2 });
                    gsap.set('#englishTitle', { opacity: 0, y: 20 });
                    gsap.set('#subtitle', { opacity: 0 });
                }, [], FINAL_TITLE + 0.3)
                .to('#flashOverlay', { opacity: 0, duration: 0.5 }, FINAL_TITLE + 0.3)
                .to('#titleContainer', { opacity: 1, duration: 0.5 }, FINAL_TITLE + 0.5)
                .to('#sanskritTitle', { opacity: 1, scale: 1, duration: 1.5 }, FINAL_TITLE + 0.8)
                .to('#englishTitle', { opacity: 1, y: 0, duration: 1 }, FINAL_TITLE + 1.5)
                .to('#subtitle', { opacity: 1, duration: 1 }, FINAL_TITLE + 2.5);

            // End
            this.timeline.to('#fadeOverlay', { opacity: 1, duration: 2 }, END);
        }

        onTrailerComplete() {
            const playBtn = document.getElementById('playBtn');
            const skipBtn = document.getElementById('skipBtn');
            const replayBtn = document.getElementById('replayBtn');
            if (playBtn) playBtn.style.display = 'none';
            if (skipBtn) skipBtn.style.display = 'none';
            if (replayBtn) replayBtn.style.display = 'none';
            this.isPlaying = false;

            // Store callback before stop() clears things
            const callback = this.onComplete;

            // Stop and cleanup
            this.stop();

            // Call callback after cleanup
            if (callback) callback();
        }

        play() {
            if (!this.isPlaying) {
                this.isPlaying = true;
                document.getElementById('playBtn').textContent = '⏸ PAUSE';
                this.timeline.play();
            } else {
                this.isPlaying = false;
                document.getElementById('playBtn').textContent = '▶ PLAY';
                this.timeline.pause();
            }
        }

        skip() {
            if (this.timeline) this.timeline.progress(1);
        }

        replay() {
            document.getElementById('replayBtn').style.display = 'none';
            document.getElementById('playBtn').style.display = 'block';
            document.getElementById('skipBtn').style.display = 'block';
            document.getElementById('playBtn').textContent = '▶ PLAY';
            this.timeline.restart();
            this.timeline.pause();
            this.isPlaying = false;
        }

        start(onComplete) {
            this.onComplete = onComplete;

            if (!this.createDOM()) {
                console.error('CinematicTrailer: Container not found');
                return;
            }

            // Initialize particles
            this.particles = new ParticleSystem('trailer-particles');
            this.particles.start();

            // Setup controls
            document.getElementById('playBtn').onclick = () => this.play();
            document.getElementById('skipBtn').onclick = () => this.skip();
            document.getElementById('replayBtn').onclick = () => this.replay();

            // Keyboard controls
            this.keyHandler = (e) => {
                if (e.code === 'Space') { e.preventDefault(); this.play(); }
                if (e.code === 'Escape') this.skip();
            };
            document.addEventListener('keydown', this.keyHandler);

            // Create timeline
            this.createTimeline();
        }

        stop() {
            if (this.timeline) {
                this.timeline.kill();
                this.timeline = null;
            }
            if (this.particles) {
                this.particles.stop();
            }
            if (this.keyHandler) {
                document.removeEventListener('keydown', this.keyHandler);
            }
            const container = document.getElementById(this.containerId);
            if (container) {
                container.classList.add('hidden');
                container.innerHTML = '';
            }
        }
    }

    // ========================================
    // TRAILER MANAGER
    // ========================================

    class TrailerManager {
        constructor() {
            this.currentTrailer = null;
            this.modes = {
                'intro': GameIntro,
                'cinematic': CinematicTrailer
            };
        }

        /**
         * Play a trailer by mode name
         * @param {string} mode - 'intro' or 'cinematic'
         * @param {string} containerId - DOM container ID
         * @param {function} onComplete - Callback when trailer finishes
         */
        play(mode = 'intro', containerId = 'trailerContainer', onComplete = null) {
            // Stop any current trailer
            this.stop();

            const TrailerClass = this.modes[mode];
            if (!TrailerClass) {
                console.error(`TrailerManager: Unknown mode "${mode}"`);
                return;
            }

            this.currentTrailer = new TrailerClass(containerId);
            this.currentTrailer.start(onComplete);
        }

        stop() {
            if (this.currentTrailer) {
                this.currentTrailer.stop();
                this.currentTrailer = null;
            }
        }

        skip() {
            if (this.currentTrailer && this.currentTrailer.skip) {
                this.currentTrailer.skip();
            }
        }
    }

    // ========================================
    // PUBLIC API
    // ========================================

    return {
        ParticleSystem,
        GameIntro,
        CinematicTrailer,
        Manager: new TrailerManager(),

        // Quick access methods
        playIntro: (containerId, onComplete) => {
            RigvedaTrailers.Manager.play('intro', containerId, onComplete);
        },
        playCinematic: (containerId, onComplete) => {
            RigvedaTrailers.Manager.play('cinematic', containerId, onComplete);
        },
        stop: () => {
            RigvedaTrailers.Manager.stop();
        }
    };
})();

// For backwards compatibility
window.playGameIntro = function (containerId, onComplete) {
    RigvedaTrailers.playIntro(containerId, onComplete);
};

window.playCinematicTrailer = function (containerId, onComplete) {
    RigvedaTrailers.playCinematic(containerId, onComplete);
};
