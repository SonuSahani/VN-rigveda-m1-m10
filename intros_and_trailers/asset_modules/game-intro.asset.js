/*
This file: JS for the game-intro scene.
What this code does: This script runs the Game Intro scene logic, animations, interactions, and playback flow for this intro/trailer screen.
When to use it: Load this JS when you want this exact intro or trailer behavior inside the game or launcher preview.
Use with: The matching game-intro.asset.css file and the markup from intros_and_trailers/index.html or intro_trailer_assets.js.
*/
const canvas = document.getElementById('particle-canvas');
        const ctx = canvas.getContext('2d');
        let particles = [];
        let introTimeline;
        let currentScene = 0;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Particle system
        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedY = -Math.random() * 0.5 - 0.1;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                if (this.y < -10) this.reset();
                if (this.y > canvas.height) this.y = -10;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < 80; i++) {
            particles.push(new Particle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();

        // Update progress dots
        function updateDots(sceneNum) {
            document.querySelectorAll('.dot').forEach((dot, i) => {
                dot.classList.toggle('active', i < sceneNum);
            });
        }

        // Create intro sequence
        function createIntroSequence() {
            introTimeline = gsap.timeline({
                onComplete: () => console.log('Intro Complete')
            });

            // Scene 1: Studio Logo (0-4s)
            introTimeline
                .set('#scene-studio', { opacity: 1 })
                .call(() => { currentScene = 1; updateDots(1); })
                .to('.studio-logo', { opacity: 1, duration: 1.5, ease: 'power2.out' })
                .to('.studio-tagline', { opacity: 1, duration: 1 }, '-=0.5')
                .to('.studio-logo, .studio-tagline', { opacity: 0, duration: 1 }, '+=1.5')
                .set('#scene-studio', { opacity: 0 })

            // Scene 2: Sanskrit Verse (4-12s)
            introTimeline
                .set('#scene-verse', { opacity: 1 })
                .call(() => { currentScene = 2; updateDots(2); })
                .to('.verse-sanskrit', { opacity: 1, duration: 2, ease: 'power2.out' })
                .to('.verse-translation', { opacity: 1, duration: 1.5 }, '-=1')
                .to('.verse-source', { opacity: 1, duration: 1 }, '-=0.5')
                .to('.verse-sanskrit, .verse-translation, .verse-source', { opacity: 0, duration: 1 }, '+=2')
                .set('#scene-verse', { opacity: 0 })

            // Scene 3: Mandala (12-18s)
            introTimeline
                .set('#scene-mandala', { opacity: 1 })
                .call(() => { currentScene = 3; updateDots(3); })
                .to('.mandala-ring-1', { opacity: 1, rotation: 360, duration: 1.5, ease: 'power2.out' })
                .to('.mandala-ring-2', { opacity: 1, rotation: -360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.mandala-ring-3', { opacity: 1, rotation: 360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.mandala-ring-4', { opacity: 1, rotation: -360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.mandala-ring-5', { opacity: 1, rotation: 360, duration: 1.5, ease: 'power2.out' }, '-=1.2')
                .to('.mandala-center', { opacity: 1, scale: 1.5, duration: 0.5 }, '-=0.5')
                .to('.mandala-text', { opacity: 1, y: -20, duration: 1 }, '-=0.3')
                .to('#scene-mandala', { opacity: 0, duration: 1 }, '+=1')

            // Scene 4: Title (18-24s)
            introTimeline
                .set('#scene-title', { opacity: 1 })
                .call(() => { currentScene = 4; updateDots(4); })
                .from('.title-om', { scale: 3, duration: 1.5, ease: 'power3.out' })
                .to('.title-om', { opacity: 1, duration: 1 }, '<')
                .to('.title-main', { opacity: 1, letterSpacing: '0.2em', duration: 1.5 }, '-=0.5')
                .from('.title-main', { letterSpacing: '1em' }, '<')
                .to('.title-sub', { opacity: 1, duration: 1 }, '-=0.5')
                .to('#scene-title', { opacity: 0, duration: 1 }, '+=2')

            // Scene 5: Press Start (24s+)
            introTimeline
                .set('#scene-start', { opacity: 1 })
                .call(() => { currentScene = 5; updateDots(5); })
                .to('.start-prompt', { opacity: 1, duration: 1 });
        }

        function skipIntro() {
            if (introTimeline) {
                introTimeline.progress(1);
            }
        }

        // Start on click/key
        document.addEventListener('keydown', () => {
            if (currentScene === 5) {
                alert('Game would start here!');
            }
        });

        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('skip-btn')) return;
            if (currentScene === 5) {
                alert('Game would start here!');
            }
        });

        // Initialize
        createIntroSequence();