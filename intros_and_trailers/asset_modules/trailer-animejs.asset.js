/*
This file: JS for the trailer-animejs scene.
What this code does: This script runs the Anime.js Trailer scene logic, animations, interactions, and playback flow for this intro/trailer screen.
When to use it: Load this JS when you want this exact intro or trailer behavior inside the game or launcher preview.
Use with: The matching trailer-animejs.asset.css file and the markup from intros_and_trailers/index.html or intro_trailer_assets.js.
*/
// Particle system
        const canvas = document.getElementById('particles');
        const ctx = canvas.getContext('2d');
        let particles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + 10;
                this.size = Math.random() * 2 + 0.5;
                this.speed = Math.random() * 1 + 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            update() {
                this.y -= this.speed;
                if (this.y < -10) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212,175,55,${this.opacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < 80; i++) {
            const p = new Particle();
            p.y = Math.random() * canvas.height;
            particles.push(p);
        }

        function animateParticles() {
            ctx.fillStyle = 'rgba(0,0,0,0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();

        // Trailer timeline
        let timeline;
        let isPlaying = false;
        let startTime = 0;
        const TOTAL_DURATION = 30000; // 30 seconds

        function createTrailer() {
            timeline = anime.timeline({
                easing: 'easeOutExpo',
                autoplay: false,
                update: function (anim) {
                    document.getElementById('progressBar').style.width = anim.progress + '%';
                },
                complete: function () {
                    isPlaying = false;
                    document.getElementById('playBtn').textContent = '↺ REPLAY';
                }
            });

            // Fade in + Letterbox
            timeline
                .add({ targets: '#fadeOverlay', opacity: 0, duration: 1500 }, 0)
                .add({ targets: '#lbTop', translateY: '100%', duration: 1000 }, 0)
                .add({ targets: '#lbBottom', translateY: '-100%', duration: 1000 }, 0)

                // Scene 1: Studio (0-4s)
                .add({ targets: '#scene1', opacity: 1, duration: 500 }, 500)
                .add({ targets: '#studioText', opacity: [0, 1], letterSpacing: ['1em', '0.5em'], duration: 1500 }, 1000)
                .add({ targets: '#scene1', opacity: 0, duration: 500 }, 3500)

                // Scene 2: Sanskrit Quote (4-10s)
                .add({ targets: '#scene2', opacity: 1, duration: 500 }, 4000)
                .add({ targets: '#sanskritVerse', opacity: [0, 1], scale: [0.9, 1], duration: 2000 }, 4500)
                .add({ targets: '#verseTranslation', opacity: [0, 0.8], translateY: [20, 0], duration: 1000 }, 6000)
                .add({ targets: '#scene2', opacity: 0, duration: 500 }, 9500)

                // Scene 3: Title (10-16s)
                .add({ targets: '#flashOverlay', opacity: [0, 0.8, 0], duration: 400, easing: 'easeInOutQuad' }, 10000)
                .add({ targets: '#scene3', opacity: 1, duration: 300 }, 10200)
                .add({ targets: '#titleOm', opacity: [0, 1], scale: [2, 1], duration: 1500 }, 10300)
                .add({ targets: '#titleSanskrit', opacity: [0, 1], translateY: [-30, 0], duration: 1000 }, 11500)
                .add({ targets: '#titleEnglish', opacity: [0, 1], letterSpacing: ['0.8em', '0.3em'], duration: 1000 }, 12500)
                .add({ targets: '#titleTagline', opacity: [0, 1], duration: 800 }, 13500)
                .add({ targets: '#scene3', opacity: 0, duration: 500 }, 15500)

                // Scene 4: Deities (16-21s)
                .add({ targets: '#scene4', opacity: 1, duration: 300 }, 16000)
                .add({ targets: '.deity-card', opacity: [0, 1], translateY: [50, 0], delay: anime.stagger(300), duration: 800 }, 16300)
                .add({ targets: '#scene4', opacity: 0, duration: 500 }, 20500)

                // Scene 5: Features (21-26s)
                .add({ targets: '#scene5', opacity: 1, duration: 300 }, 21000)
                .add({ targets: '.feature-item', opacity: [0, 1], translateX: [-30, 0], delay: anime.stagger(400), duration: 600 }, 21300)
                .add({ targets: '#scene5', opacity: 0, duration: 500 }, 25500)

                // Scene 6: Final (26-30s)
                .add({ targets: '#flashOverlay', opacity: [0, 1, 0], duration: 600, easing: 'easeInOutQuad' }, 26000)
                .add({ targets: '#scene6', opacity: 1, duration: 300 }, 26300)
                .add({ targets: '#finalSanskrit', opacity: [0, 1], scale: [1.5, 1], duration: 1500 }, 26500)
                .add({ targets: '#finalEnglish', opacity: [0, 1], duration: 1000 }, 27500)
                .add({ targets: '#finalCta', opacity: [0, 1], duration: 800 }, 28500);
        }

        function togglePlay() {
            if (!timeline) createTrailer();

            if (!isPlaying) {
                if (timeline.completed) {
                    timeline.restart();
                } else {
                    timeline.play();
                }
                isPlaying = true;
                document.getElementById('playBtn').textContent = '⏸ PAUSE';
            } else {
                timeline.pause();
                isPlaying = false;
                document.getElementById('playBtn').textContent = '▶ PLAY';
            }
        }

        function skipTrailer() {
            if (!timeline) createTrailer();
            timeline.seek(timeline.duration);
        }

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
            if (e.code === 'Escape') skipTrailer();
        });

        // Initialize
        createTrailer();