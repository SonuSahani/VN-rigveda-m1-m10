/*
This file: JS for the trailer-3d scene.
What this code does: This script runs the 3D Trailer scene logic, animations, interactions, and playback flow for this intro/trailer screen.
When to use it: Load this JS when you want this exact intro or trailer behavior inside the game or launcher preview.
Use with: The matching trailer-3d.asset.css file and the markup from intros_and_trailers/index.html or intro_trailer_assets.js.
*/
let scene, camera, renderer, clock;
        let stars, nebulae = [], mountains = [], temples = [], clouds = [];
        let masterTimeline;
        let isPlaying = false;

        // Camera path - gentler movement, looking forward
        const cameraPath = [
            { pos: [0, 80, 300], look: [0, 60, -200], time: 0 },
            { pos: [30, 100, 250], look: [0, 80, -300], time: 8 },
            { pos: [-30, 120, 200], look: [0, 100, -400], time: 16 },
            { pos: [20, 140, 150], look: [0, 100, -500], time: 24 },
            { pos: [0, 160, 100], look: [0, 80, -600], time: 32 },
            { pos: [0, 180, 50], look: [0, 60, -700], time: 40 }
        ];

        function init() {
            clock = new THREE.Clock();

            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x050515);
            scene.fog = new THREE.FogExp2(0x0a0520, 0.0015);

            camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 1, 5000);
            camera.position.set(0, 80, 300);
            camera.lookAt(0, 60, -200);

            renderer = new THREE.WebGLRenderer({ antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            createEnvironment();
            createTimeline();
            animate();

            window.addEventListener('resize', onResize);
        }

        function createEnvironment() {
            // === STARFIELD (visible, closer) ===
            const starGeo = new THREE.BufferGeometry();
            const starCount = 5000;
            const starPos = new Float32Array(starCount * 3);

            for (let i = 0; i < starCount * 3; i += 3) {
                starPos[i] = (Math.random() - 0.5) * 2000;
                starPos[i + 1] = Math.random() * 800 + 50;
                starPos[i + 2] = (Math.random() - 0.5) * 2000 - 300;
            }

            starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
            stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
                color: 0xffffff, size: 1.5, transparent: true, opacity: 0.9
            }));
            scene.add(stars);

            // === COLORFUL NEBULAE (visible, in view) ===
            const nebulaColors = [0x8844cc, 0xcc4488, 0x4488cc, 0xd4af37, 0x44cc88];
            for (let i = 0; i < 8; i++) {
                const size = 150 + Math.random() * 200;
                const geo = new THREE.SphereGeometry(size, 32, 32);
                const mat = new THREE.MeshBasicMaterial({
                    color: nebulaColors[i % nebulaColors.length],
                    transparent: true,
                    opacity: 0.12,
                    side: THREE.BackSide
                });
                const nebula = new THREE.Mesh(geo, mat);
                nebula.position.set(
                    (Math.random() - 0.5) * 800,
                    150 + Math.random() * 300,
                    -200 - Math.random() * 600
                );
                scene.add(nebula);
                nebulae.push(nebula);
            }

            // === MOUNTAINS (closer, visible in camera view) ===
            for (let i = 0; i < 15; i++) {
                const height = 100 + Math.random() * 200;
                const baseRadius = 60 + Math.random() * 80;

                // Create mountain with multiple segments for better look
                const mountainGroup = new THREE.Group();

                // Main peak
                const peakGeo = new THREE.ConeGeometry(baseRadius, height, 8);
                const peakMat = new THREE.MeshBasicMaterial({
                    color: new THREE.Color().setHSL(0.7, 0.3, 0.15 + Math.random() * 0.1),
                    transparent: true, opacity: 0.95
                });
                const peak = new THREE.Mesh(peakGeo, peakMat);
                mountainGroup.add(peak);

                // Snow cap
                const snowGeo = new THREE.ConeGeometry(baseRadius * 0.4, height * 0.25, 8);
                const snowMat = new THREE.MeshBasicMaterial({ color: 0xe8e8ff });
                const snow = new THREE.Mesh(snowGeo, snowMat);
                snow.position.y = height * 0.4;
                mountainGroup.add(snow);

                mountainGroup.position.set(
                    (Math.random() - 0.5) * 1200,
                    height / 2 - 20,
                    -100 - Math.random() * 700
                );
                scene.add(mountainGroup);
                mountains.push(mountainGroup);
            }

            // === FLOATING CLOUDS ===
            for (let i = 0; i < 12; i++) {
                const cloudGroup = new THREE.Group();
                const numPuffs = 3 + Math.floor(Math.random() * 4);

                for (let j = 0; j < numPuffs; j++) {
                    const puffSize = 30 + Math.random() * 40;
                    const puffGeo = new THREE.SphereGeometry(puffSize, 16, 16);
                    const puffMat = new THREE.MeshBasicMaterial({
                        color: 0xffffff,
                        transparent: true,
                        opacity: 0.15 + Math.random() * 0.1
                    });
                    const puff = new THREE.Mesh(puffGeo, puffMat);
                    puff.position.set(
                        (Math.random() - 0.5) * 60,
                        (Math.random() - 0.5) * 20,
                        (Math.random() - 0.5) * 30
                    );
                    puff.scale.y = 0.6;
                    cloudGroup.add(puff);
                }

                cloudGroup.position.set(
                    (Math.random() - 0.5) * 1000,
                    150 + Math.random() * 200,
                    -50 - Math.random() * 500
                );
                cloudGroup.userData.speed = 0.1 + Math.random() * 0.2;
                scene.add(cloudGroup);
                clouds.push(cloudGroup);
            }

            // === FLOATING TEMPLE SILHOUETTES (closer) ===
            for (let i = 0; i < 4; i++) {
                const temple = createTemple();
                temple.position.set(
                    (Math.random() - 0.5) * 600,
                    200 + Math.random() * 150,
                    -200 - Math.random() * 400
                );
                temple.userData.floatOffset = Math.random() * Math.PI * 2;
                scene.add(temple);
                temples.push(temple);
            }

            // === GOLDEN PARTICLES (in view) ===
            const particleGeo = new THREE.BufferGeometry();
            const particleCount = 300;
            const particlePos = new Float32Array(particleCount * 3);

            for (let i = 0; i < particleCount * 3; i += 3) {
                particlePos[i] = (Math.random() - 0.5) * 600;
                particlePos[i + 1] = 50 + Math.random() * 300;
                particlePos[i + 2] = (Math.random() - 0.5) * 600 - 100;
            }

            particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
            const particles = new THREE.Points(particleGeo, new THREE.PointsMaterial({
                color: 0xd4af37, size: 2, transparent: true, opacity: 0.7
            }));
            scene.add(particles);

            // === DIVINE LIGHT BEAM (centered, visible) ===
            const beamGeo = new THREE.CylinderGeometry(10, 150, 800, 32, 1, true);
            const beamMat = new THREE.MeshBasicMaterial({
                color: 0xd4af37,
                transparent: true,
                opacity: 0.08,
                side: THREE.DoubleSide
            });
            const beam = new THREE.Mesh(beamGeo, beamMat);
            beam.position.set(0, 300, -500);
            scene.add(beam);

            // === GROUND PLANE ===
            const groundGeo = new THREE.PlaneGeometry(3000, 2000);
            const groundMat = new THREE.MeshBasicMaterial({
                color: 0x0a0a15,
                transparent: true,
                opacity: 0.9
            });
            const ground = new THREE.Mesh(groundGeo, groundMat);
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -20;
            scene.add(ground);
        }

        function createTemple() {
            const group = new THREE.Group();
            const mat = new THREE.MeshBasicMaterial({ color: 0x3a3a55, transparent: true, opacity: 0.85 });

            // Base platform
            const base = new THREE.Mesh(new THREE.BoxGeometry(50, 15, 35), mat);
            base.position.y = 7.5;
            group.add(base);

            // Main structure with steps
            const main = new THREE.Mesh(new THREE.BoxGeometry(40, 40, 28), mat);
            main.position.y = 35;
            group.add(main);

            // Upper section
            const upper = new THREE.Mesh(new THREE.BoxGeometry(30, 25, 22), mat);
            upper.position.y = 67;
            group.add(upper);

            // Main spire
            const spire = new THREE.Mesh(new THREE.ConeGeometry(15, 50, 8), mat);
            spire.position.y = 105;
            group.add(spire);

            // Side spires
            [-18, 18].forEach(x => {
                const sideSpire = new THREE.Mesh(new THREE.ConeGeometry(8, 30, 6), mat);
                sideSpire.position.set(x, 70, 0);
                group.add(sideSpire);
            });

            // Golden top
            const goldMat = new THREE.MeshBasicMaterial({ color: 0xd4af37 });
            const topGeo = new THREE.SphereGeometry(4, 16, 16);
            const top = new THREE.Mesh(topGeo, goldMat);
            top.position.y = 132;
            group.add(top);

            return group;
        }

        function showText(id) {
            document.getElementById(id).classList.remove('text-hidden');
        }

        function hideText(id) {
            document.getElementById(id).classList.add('text-hidden');
        }

        function hideAllText() {
            ['studioText', 'verseSanskrit', 'verseEnglish', 'titleOm', 'titleSanskrit', 'titleEnglish', 'titleTagline', 'finalCta'].forEach(hideText);
        }

        function createTimeline() {
            hideAllText();

            masterTimeline = gsap.timeline({
                paused: true,
                onUpdate: () => {
                    document.getElementById('progressBar').style.width = (masterTimeline.progress() * 100) + '%';
                },
                onComplete: () => {
                    isPlaying = false;
                    document.getElementById('playBtn').textContent = '↺ REPLAY';
                }
            });

            const D = 40; // Total duration

            // Camera movement
            cameraPath.forEach((kf, i) => {
                if (i === 0) return;
                const prev = cameraPath[i - 1];
                const duration = kf.time - prev.time;
                masterTimeline.to(camera.position, {
                    x: kf.pos[0], y: kf.pos[1], z: kf.pos[2],
                    duration: duration, ease: 'power1.inOut'
                }, prev.time);
            });

            // Fade in (0-2s)
            masterTimeline.to('#fadeOverlay', { opacity: 0, duration: 2 }, 0);

            // Studio text (2-6s)
            masterTimeline
                .call(() => showText('studioText'), [], 2)
                .to('#studioText', { scale: 1.05, duration: 2 }, 2)
                .call(() => hideText('studioText'), [], 5.5);

            // Sanskrit verse (7-14s)
            masterTimeline
                .call(() => {
                    document.getElementById('verseSanskrit').innerHTML = 'अग्निमीळे पुरोहितं<br>यज्ञस्य देवमृत्विजम्';
                    document.getElementById('verseEnglish').textContent = '"I praise Agni, the chosen priest, god of the sacrifice..."';
                    showText('verseSanskrit');
                }, [], 7)
                .call(() => showText('verseEnglish'), [], 8.5)
                .call(() => { hideText('verseSanskrit'); hideText('verseEnglish'); }, [], 13.5);

            // Om symbol (15-19s)
            masterTimeline
                .to('#flashOverlay', { opacity: 0.7, duration: 0.15 }, 15)
                .to('#flashOverlay', { opacity: 0, duration: 0.3 }, 15.15)
                .call(() => showText('titleOm'), [], 15.2)
                .fromTo('#titleOm', { scale: 2 }, { scale: 1, duration: 2 }, 15.2)
                .call(() => hideText('titleOm'), [], 18.5);

            // Main title (20-27s)
            masterTimeline
                .call(() => showText('titleSanskrit'), [], 20)
                .call(() => showText('titleEnglish'), [], 21.5)
                .call(() => showText('titleTagline'), [], 23)
                .call(() => { hideText('titleSanskrit'); hideText('titleEnglish'); hideText('titleTagline'); }, [], 26.5);

            // Second verse (28-34s)
            masterTimeline
                .call(() => {
                    document.getElementById('verseSanskrit').innerHTML = 'ऋतं च सत्यं चाभीद्धात्<br>तपसोऽध्यजायत';
                    document.getElementById('verseEnglish').textContent = '"From Truth and Cosmic Order was born that inner heat..."';
                    showText('verseSanskrit');
                }, [], 28)
                .call(() => showText('verseEnglish'), [], 29)
                .call(() => { hideText('verseSanskrit'); hideText('verseEnglish'); }, [], 33.5);

            // Final (35-40s)
            masterTimeline
                .to('#flashOverlay', { opacity: 1, duration: 0.2 }, 35)
                .to('#flashOverlay', { opacity: 0, duration: 0.4 }, 35.2)
                .call(() => { showText('titleSanskrit'); showText('titleEnglish'); }, [], 35.4)
                .call(() => showText('finalCta'), [], 36.5)
                .to('#fadeOverlay', { opacity: 1, duration: 2 }, D - 2);
        }

        function animate() {
            requestAnimationFrame(animate);

            const time = clock.getElapsedTime();

            if (stars) stars.rotation.y += 0.00005;

            nebulae.forEach((n, i) => {
                n.position.y += Math.sin(time * 0.15 + i) * 0.05;
            });

            clouds.forEach(c => {
                c.position.x += c.userData.speed;
                if (c.position.x > 600) c.position.x = -600;
            });

            temples.forEach(t => {
                t.position.y += Math.sin(time * 0.4 + t.userData.floatOffset) * 0.1;
                t.rotation.y += 0.001;
            });

            // Camera look interpolation
            if (masterTimeline && isPlaying) {
                const progress = masterTimeline.progress();
                for (let i = 1; i < cameraPath.length; i++) {
                    const kf = cameraPath[i];
                    const prev = cameraPath[i - 1];
                    const kfProgress = kf.time / 40;
                    const prevProgress = prev.time / 40;

                    if (progress >= prevProgress && progress <= kfProgress) {
                        const t = (progress - prevProgress) / (kfProgress - prevProgress);
                        const lookX = prev.look[0] + (kf.look[0] - prev.look[0]) * t;
                        const lookY = prev.look[1] + (kf.look[1] - prev.look[1]) * t;
                        const lookZ = prev.look[2] + (kf.look[2] - prev.look[2]) * t;
                        camera.lookAt(lookX, lookY, lookZ);
                        break;
                    }
                }
            }

            renderer.render(scene, camera);
        }

        function onResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        function togglePlay() {
            if (!isPlaying) {
                if (masterTimeline.progress() === 1) {
                    hideAllText();
                    masterTimeline.restart();
                } else {
                    masterTimeline.play();
                }
                isPlaying = true;
                document.getElementById('playBtn').textContent = '⏸ PAUSE';
            } else {
                masterTimeline.pause();
                isPlaying = false;
                document.getElementById('playBtn').textContent = '▶ PLAY';
            }
        }

        function skipTrailer() {
            masterTimeline.progress(1);
        }

        document.addEventListener('keydown', e => {
            if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
            if (e.code === 'Escape') skipTrailer();
        });

        init();