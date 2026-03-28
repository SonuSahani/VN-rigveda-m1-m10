/*
This file: JS for the cinematic-trailer scene.
What this code does: This script runs the Cinematic Trailer scene logic, animations, interactions, and playback flow for this intro/trailer screen.
When to use it: Load this JS when you want this exact intro or trailer behavior inside the game or launcher preview.
Use with: The matching cinematic-trailer.asset.css file and the markup from intros_and_trailers/index.html or intro_trailer_assets.js.
*/
// ========================================
        // INITIALIZATION
        // ========================================

        let scene, camera, renderer;
        let particles, nebulae = [];
        let masterTimeline;
        let isPlaying = false;

        // Particle system
        const particleCanvas = document.getElementById('particle-canvas');
        const pCtx = particleCanvas.getContext('2d');
        let floatingParticles = [];

        function init() {
            // Resize particle canvas
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;

            // Initialize Three.js
            initThreeJS();

            // Initialize particles
            initFloatingParticles();

            // Custom cursor
            initCursor();

            // Start particle animation
            animateParticles();

            // Create master timeline
            createMasterTimeline();

            console.log('Cinematic Trailer Initialized');
        }

        // ========================================
        // THREE.JS SCENE
        // ========================================

        function initThreeJS() {
            scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(0x0a0a15, 0.0008);

            camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 10000);
            camera.position.set(0, 0, 500);

            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            // Create starfield
            createStarfield();

            // Create nebulae
            createNebulae();

            // Animate
            animateThreeJS();
        }

        function createStarfield() {
            const starGeometry = new THREE.BufferGeometry();
            const starCount = 5000;
            const positions = new Float32Array(starCount * 3);
            const colors = new Float32Array(starCount * 3);
            const sizes = new Float32Array(starCount);

            for (let i = 0; i < starCount; i++) {
                const i3 = i * 3;
                positions[i3] = (Math.random() - 0.5) * 4000;
                positions[i3 + 1] = (Math.random() - 0.5) * 4000;
                positions[i3 + 2] = (Math.random() - 0.5) * 4000;

                const brightness = 0.5 + Math.random() * 0.5;
                colors[i3] = brightness;
                colors[i3 + 1] = brightness * 0.95;
                colors[i3 + 2] = brightness * 0.9;

                sizes[i] = Math.random() * 2;
            }

            starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            starGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

            const starMaterial = new THREE.PointsMaterial({
                size: 2,
                vertexColors: true,
                transparent: true,
                opacity: 0.8,
                sizeAttenuation: true
            });

            particles = new THREE.Points(starGeometry, starMaterial);
            scene.add(particles);
        }

        function createNebulae() {
            const nebulaColors = [0x6633aa, 0x3366aa, 0xaa3366, 0xd4af37];

            for (let i = 0; i < 4; i++) {
                const nebulaGeometry = new THREE.SphereGeometry(200 + Math.random() * 200, 32, 32);
                const nebulaMaterial = new THREE.MeshBasicMaterial({
                    color: nebulaColors[i],
                    transparent: true,
                    opacity: 0.1,
                    side: THREE.DoubleSide
                });

                const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
                nebula.position.set(
                    (Math.random() - 0.5) * 1500,
                    (Math.random() - 0.5) * 1000,
                    -500 - Math.random() * 1000
                );
                nebula.userData = {
                    rotationSpeed: (Math.random() - 0.5) * 0.001,
                    floatSpeed: Math.random() * 0.0005
                };

                scene.add(nebula);
                nebulae.push(nebula);
            }
        }

        function animateThreeJS() {
            requestAnimationFrame(animateThreeJS);

            // Rotate starfield slowly
            if (particles) {
                particles.rotation.y += 0.0001;
                particles.rotation.x += 0.00005;
            }

            // Animate nebulae
            nebulae.forEach(nebula => {
                nebula.rotation.y += nebula.userData.rotationSpeed;
                nebula.position.y += Math.sin(Date.now() * nebula.userData.floatSpeed) * 0.1;
            });

            renderer.render(scene, camera);
        }

        // ========================================
        // FLOATING PARTICLES
        // ========================================

        function initFloatingParticles() {
            for (let i = 0; i < 100; i++) {
                floatingParticles.push({
                    x: Math.random() * particleCanvas.width,
                    y: Math.random() * particleCanvas.height,
                    size: 1 + Math.random() * 3,
                    speedX: (Math.random() - 0.5) * 0.5,
                    speedY: -0.5 - Math.random() * 1,
                    opacity: 0.3 + Math.random() * 0.5,
                    hue: 40 + Math.random() * 20
                });
            }
        }

        function animateParticles() {
            pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

            floatingParticles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;

                if (p.y < -10) {
                    p.y = particleCanvas.height + 10;
                    p.x = Math.random() * particleCanvas.width;
                }

                pCtx.beginPath();
                pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                pCtx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${p.opacity})`;
                pCtx.fill();
            });

            requestAnimationFrame(animateParticles);
        }

        // ========================================
        // CUSTOM CURSOR
        // ========================================

        function initCursor() {
            const cursor = document.getElementById('cursor');

            document.addEventListener('mousemove', (e) => {
                gsap.to(cursor, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 0.1
                });
            });
        }

        // ========================================
        // MASTER TIMELINE
        // ========================================

        function createMasterTimeline() {
            masterTimeline = gsap.timeline({
                paused: true,
                onUpdate: updateProgress,
                onComplete: onTrailerComplete
            });

            // Duration markers (in seconds)
            const FADE_IN = 0;
            const TITLE_START = 2;
            const TITLE_END = 8;
            const NARRATION_1 = 9;
            const SCENE_1 = 14;
            const DEITY_REVEAL = 18;
            const NARRATION_2 = 23;
            const CHARACTER_REVEAL = 28;
            const FINAL_TITLE = 35;
            const END = 42;

            // === SCENE 1: Opening ===
            masterTimeline
                // Fade in from black
                .to('#fadeOverlay', { opacity: 0, duration: 2 }, FADE_IN)

                // Letterbox animation
                .to('#letterboxTop', { y: '100%', duration: 1.5, ease: 'power2.out' }, FADE_IN)
                .to('#letterboxBottom', { y: '-100%', duration: 1.5, ease: 'power2.out' }, FADE_IN)

                // Mandala background fade in
                .to('#mandalaBg', { opacity: 0.3, duration: 3 }, FADE_IN + 1)

                // Divine rays
                .to('#divineRays', { opacity: 0.5, duration: 2 }, FADE_IN + 2)

            // === SCENE 2: Title Reveal ===
            masterTimeline
                .to('#titleContainer', { opacity: 1, duration: 0.5 }, TITLE_START)
                .to('#sanskritTitle', {
                    opacity: 1,
                    scale: 1,
                    duration: 2,
                    ease: 'power3.out'
                }, TITLE_START)
                .to('#englishTitle', {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: 'power2.out'
                }, TITLE_START + 1)
                .to('#subtitle', {
                    opacity: 1,
                    duration: 1,
                    ease: 'power2.out'
                }, TITLE_START + 2)

                // Title fade out
                .to('#titleContainer', { opacity: 0, duration: 1 }, TITLE_END)

            // === SCENE 3: First Narration ===
            masterTimeline
                .call(() => {
                    document.getElementById('narrationSanskrit').textContent = 'अग्निमीळे पुरोहितं';
                    document.getElementById('narrationText').innerHTML =
                        'I praise <span class="highlight">Agni</span>, the chosen priest...';
                }, [], NARRATION_1)
                .to('#narrationSanskrit', { opacity: 1, duration: 1 }, NARRATION_1)
                .to('#narrationText', { opacity: 1, duration: 1 }, NARRATION_1 + 0.5)
                .to('#narrationSanskrit', { opacity: 0, duration: 0.5 }, NARRATION_1 + 4)
                .to('#narrationText', { opacity: 0, duration: 0.5 }, NARRATION_1 + 4)

            // === SCENE 4: Scene Title ===
            masterTimeline
                .to('#sceneTitle', { opacity: 1, duration: 0.5 }, SCENE_1)
                .from('#sceneTitleText', {
                    letterSpacing: '1em',
                    opacity: 0,
                    duration: 1.5,
                    ease: 'power2.out'
                }, SCENE_1)
                .from('#sceneSubtitleText', {
                    y: 20,
                    opacity: 0,
                    duration: 1
                }, SCENE_1 + 0.5)
                .to('#sceneTitle', { opacity: 0, duration: 0.5 }, SCENE_1 + 3)

            // === SCENE 5: Deity Reveal ===
            masterTimeline
                // Flash
                .to('#flashOverlay', { opacity: 0.8, duration: 0.1 }, DEITY_REVEAL)
                .to('#flashOverlay', { opacity: 0, duration: 0.3 }, DEITY_REVEAL + 0.1)

                // Camera shake
                .call(() => shakeCamera(500), [], DEITY_REVEAL)

                // Deity silhouette
                .to('#deityReveal', { opacity: 1, duration: 0.5 }, DEITY_REVEAL + 0.2)
                .from('.deity-silhouette', {
                    scale: 0.5,
                    opacity: 0,
                    duration: 1,
                    ease: 'back.out(1.5)'
                }, DEITY_REVEAL + 0.3)
                .from('#deityName', {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power2.out'
                }, DEITY_REVEAL + 0.8)
                .to('#deityReveal', { opacity: 0, duration: 0.5 }, DEITY_REVEAL + 4)

            // === SCENE 6: Second Narration ===
            masterTimeline
                .call(() => {
                    document.getElementById('narrationSanskrit').textContent = 'यज्ञस्य देवमृत्विजम्';
                    document.getElementById('narrationText').innerHTML =
                        'God of the sacrifice, the priest who offers...';
                }, [], NARRATION_2)
                .to('#narrationSanskrit', { opacity: 1, duration: 1 }, NARRATION_2)
                .to('#narrationText', { opacity: 1, duration: 1 }, NARRATION_2 + 0.5)
                .to('#narrationSanskrit', { opacity: 0, duration: 0.5 }, NARRATION_2 + 4)
                .to('#narrationText', { opacity: 0, duration: 0.5 }, NARRATION_2 + 4)

            // === SCENE 7: Character Reveal ===
            masterTimeline
                .to('#apsaraSprite', {
                    bottom: 0,
                    opacity: 1,
                    duration: 1.5,
                    ease: 'power2.out'
                }, CHARACTER_REVEAL)
                .to('#gandharvaSprite', {
                    bottom: 0,
                    opacity: 1,
                    duration: 1.5,
                    ease: 'power2.out'
                }, CHARACTER_REVEAL + 0.5)

                // Narration with characters
                .call(() => {
                    document.getElementById('narrationText').innerHTML =
                        'Your guides through the <span class="highlight">ancient hymns</span>...';
                }, [], CHARACTER_REVEAL + 2)
                .to('#narrationText', { opacity: 1, duration: 1 }, CHARACTER_REVEAL + 2)
                .to('#narrationText', { opacity: 0, duration: 0.5 }, CHARACTER_REVEAL + 5)

            // === SCENE 8: Final Title ===
            masterTimeline
                // Flash transition
                .to('#flashOverlay', { opacity: 1, duration: 0.3 }, FINAL_TITLE)
                .set('#apsaraSprite', { opacity: 0 })
                .set('#gandharvaSprite', { opacity: 0 })

                // Final title setup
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
                .to('#subtitle', { opacity: 1, duration: 1 }, FINAL_TITLE + 2.5)

            // === END: Fade out ===
            masterTimeline
                .to('#fadeOverlay', { opacity: 1, duration: 2 }, END);
        }

        // ========================================
        // EFFECTS
        // ========================================

        function shakeCamera(duration) {
            gsap.to(camera.position, {
                x: (Math.random() - 0.5) * 20,
                y: (Math.random() - 0.5) * 20,
                duration: 0.05,
                repeat: Math.floor(duration / 50),
                yoyo: true,
                onComplete: () => {
                    gsap.to(camera.position, { x: 0, y: 0, duration: 0.2 });
                }
            });
        }

        // ========================================
        // CONTROLS
        // ========================================

        function updateProgress() {
            const progress = (masterTimeline.time() / masterTimeline.duration()) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function onTrailerComplete() {
            document.getElementById('playBtn').style.display = 'none';
            document.getElementById('skipBtn').style.display = 'none';
            document.getElementById('replayBtn').style.display = 'block';
            isPlaying = false;
        }

        function playTrailer() {
            if (!isPlaying) {
                isPlaying = true;
                document.getElementById('playBtn').textContent = '⏸ PAUSE';
                masterTimeline.play();
            } else {
                isPlaying = false;
                document.getElementById('playBtn').textContent = '▶ PLAY';
                masterTimeline.pause();
            }
        }

        function skipToEnd() {
            masterTimeline.progress(1);
        }

        function replayTrailer() {
            document.getElementById('replayBtn').style.display = 'none';
            document.getElementById('playBtn').style.display = 'block';
            document.getElementById('skipBtn').style.display = 'block';
            document.getElementById('playBtn').textContent = '▶ PLAY';

            masterTimeline.restart();
            masterTimeline.pause();
            isPlaying = false;
        }

        // ========================================
        // RESIZE
        // ========================================

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        });

        // ========================================
        // KEYBOARD
        // ========================================

        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                playTrailer();
            } else if (e.code === 'Escape') {
                skipToEnd();
            }
        });

        // Initialize
        init();