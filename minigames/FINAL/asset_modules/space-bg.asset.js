/*
This file: JS for the space-bg scene. What this code does: This JS file runs the Space Background scene. It creates the 3D cosmic environment, orbit camera movement, effect toggles, and dialogue overlay inside the space realm. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching space-bg.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('space-bg', target)
*/

// ========================================
        // THREE.JS SETUP
        // ========================================
        let scene, camera, renderer, controls;
        let stars, nebula, galaxy, blackhole;
        let clock = new THREE.Clock();
        let autoRotate = true;

        // Effect visibility
        const effects = {
            nebula: true,
            blackhole: true,
            galaxy: true,
            stars: true
        };

        function init() {
            // Scene
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x050510);

            // Camera
            camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
            camera.position.set(0, 50, 150);

            // Renderer
            renderer = new THREE.WebGLRenderer({ antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            // Controls
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.minDistance = 50;
            controls.maxDistance = 500;
            controls.autoRotate = autoRotate;
            controls.autoRotateSpeed = 0.3;

            // Create space elements
            createStarField();
            createNebula();
            createGalaxy();
            createBlackHole();
            createAmbientParticles();

            // Lighting
            const ambientLight = new THREE.AmbientLight(0x222244, 0.5);
            scene.add(ambientLight);

            const pointLight = new THREE.PointLight(0xD4AF37, 1, 500);
            pointLight.position.set(0, 0, 0);
            scene.add(pointLight);

            // Events
            window.addEventListener('resize', onWindowResize);
            window.addEventListener('keydown', onKeyDown);

            // Hide loading
            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
            }, 1500);

            // Start animation
            animate();
        }

        // ========================================
        // STAR FIELD
        // ========================================
        function createStarField() {
            const starGeometry = new THREE.BufferGeometry();
            const starCount = 15000;
            const positions = new Float32Array(starCount * 3);
            const colors = new Float32Array(starCount * 3);
            const sizes = new Float32Array(starCount);

            const colorPalette = [
                new THREE.Color(0xffffff),
                new THREE.Color(0xffeedd),
                new THREE.Color(0xddddff),
                new THREE.Color(0xffffcc),
                new THREE.Color(0xD4AF37) // Gold stars
            ];

            for (let i = 0; i < starCount; i++) {
                const i3 = i * 3;

                // Sphere distribution
                const radius = 400 + Math.random() * 600;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);

                positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
                positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
                positions[i3 + 2] = radius * Math.cos(phi);

                const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
                colors[i3] = color.r;
                colors[i3 + 1] = color.g;
                colors[i3 + 2] = color.b;

                sizes[i] = Math.random() * 2 + 0.5;
            }

            starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            starGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

            const starMaterial = new THREE.PointsMaterial({
                size: 1.5,
                vertexColors: true,
                transparent: true,
                opacity: 0.9,
                sizeAttenuation: true
            });

            stars = new THREE.Points(starGeometry, starMaterial);
            scene.add(stars);
        }

        // ========================================
        // NEBULA
        // ========================================
        function createNebula() {
            nebula = new THREE.Group();

            // Create multiple nebula clouds
            const nebulaColors = [
                0x9b59b6, // Purple
                0x3498db, // Blue
                0xD4AF37, // Gold
                0xe74c3c, // Red-orange
                0x1abc9c  // Teal
            ];

            for (let n = 0; n < 5; n++) {
                const cloudGeometry = new THREE.BufferGeometry();
                const cloudCount = 3000;
                const positions = new Float32Array(cloudCount * 3);
                const colors = new Float32Array(cloudCount * 3);

                // Random position for each nebula cloud
                const cloudCenter = new THREE.Vector3(
                    (Math.random() - 0.5) * 300,
                    (Math.random() - 0.5) * 200,
                    (Math.random() - 0.5) * 300
                );

                const baseColor = new THREE.Color(nebulaColors[n]);

                for (let i = 0; i < cloudCount; i++) {
                    const i3 = i * 3;

                    // Gaussian distribution for cloud shape
                    const r = Math.random() * 80 * Math.pow(Math.random(), 0.5);
                    const theta = Math.random() * Math.PI * 2;
                    const phi = Math.acos(2 * Math.random() - 1);

                    positions[i3] = cloudCenter.x + r * Math.sin(phi) * Math.cos(theta);
                    positions[i3 + 1] = cloudCenter.y + r * Math.sin(phi) * Math.sin(theta) * 0.5;
                    positions[i3 + 2] = cloudCenter.z + r * Math.cos(phi);

                    // Vary color slightly
                    const variance = 0.2;
                    colors[i3] = baseColor.r + (Math.random() - 0.5) * variance;
                    colors[i3 + 1] = baseColor.g + (Math.random() - 0.5) * variance;
                    colors[i3 + 2] = baseColor.b + (Math.random() - 0.5) * variance;
                }

                cloudGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
                cloudGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

                const cloudMaterial = new THREE.PointsMaterial({
                    size: 3,
                    vertexColors: true,
                    transparent: true,
                    opacity: 0.15,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                });

                const cloud = new THREE.Points(cloudGeometry, cloudMaterial);
                nebula.add(cloud);
            }

            scene.add(nebula);
        }

        // ========================================
        // SPIRAL GALAXY
        // ========================================
        function createGalaxy() {
            galaxy = new THREE.Group();

            const galaxyGeometry = new THREE.BufferGeometry();
            const galaxyCount = 20000;
            const positions = new Float32Array(galaxyCount * 3);
            const colors = new Float32Array(galaxyCount * 3);

            const coreColor = new THREE.Color(0xD4AF37); // Gold core
            const armColor = new THREE.Color(0x8888ff);  // Blue arms
            const outerColor = new THREE.Color(0x4444aa); // Darker outer

            for (let i = 0; i < galaxyCount; i++) {
                const i3 = i * 3;

                // Spiral arm formula
                const radius = Math.random() * 100;
                const spinAngle = radius * 0.5;
                const branchAngle = (i % 3) * (Math.PI * 2 / 3);

                // Add randomness
                const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 10;
                const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 5;
                const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 10;

                positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
                positions[i3 + 1] = randomY;
                positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

                // Color gradient from center to edge
                const mixRatio = radius / 100;
                const color = new THREE.Color();

                if (mixRatio < 0.3) {
                    color.lerpColors(coreColor, armColor, mixRatio / 0.3);
                } else {
                    color.lerpColors(armColor, outerColor, (mixRatio - 0.3) / 0.7);
                }

                colors[i3] = color.r;
                colors[i3 + 1] = color.g;
                colors[i3 + 2] = color.b;
            }

            galaxyGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            galaxyGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

            const galaxyMaterial = new THREE.PointsMaterial({
                size: 1.2,
                vertexColors: true,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });

            const galaxyPoints = new THREE.Points(galaxyGeometry, galaxyMaterial);
            galaxyPoints.position.set(100, 30, -100);
            galaxyPoints.rotation.x = Math.PI * 0.3;
            galaxy.add(galaxyPoints);

            scene.add(galaxy);
        }

        // ========================================
        // BLACK HOLE
        // ========================================
        function createBlackHole() {
            blackhole = new THREE.Group();

            // Event horizon (dark sphere)
            const holeGeometry = new THREE.SphereGeometry(8, 32, 32);
            const holeMaterial = new THREE.MeshBasicMaterial({
                color: 0x000000
            });
            const hole = new THREE.Mesh(holeGeometry, holeMaterial);
            blackhole.add(hole);

            // Accretion disk
            const diskGeometry = new THREE.RingGeometry(12, 40, 64);
            const diskMaterial = new THREE.MeshBasicMaterial({
                color: 0xD4AF37,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.6
            });
            const disk = new THREE.Mesh(diskGeometry, diskMaterial);
            disk.rotation.x = Math.PI * 0.5;
            blackhole.add(disk);

            // Glow particles around disk
            const particleGeometry = new THREE.BufferGeometry();
            const particleCount = 5000;
            const positions = new Float32Array(particleCount * 3);
            const colors = new Float32Array(particleCount * 3);

            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                const angle = Math.random() * Math.PI * 2;
                const radius = 12 + Math.random() * 30;
                const height = (Math.random() - 0.5) * 3;

                positions[i3] = Math.cos(angle) * radius;
                positions[i3 + 1] = height;
                positions[i3 + 2] = Math.sin(angle) * radius;

                // Orange to yellow gradient
                const t = (radius - 12) / 30;
                colors[i3] = 1;
                colors[i3 + 1] = 0.5 + t * 0.3;
                colors[i3 + 2] = t * 0.2;
            }

            particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

            const particleMaterial = new THREE.PointsMaterial({
                size: 0.8,
                vertexColors: true,
                transparent: true,
                opacity: 0.7,
                blending: THREE.AdditiveBlending
            });

            const particles = new THREE.Points(particleGeometry, particleMaterial);
            blackhole.add(particles);

            // Gravitational lensing ring
            const lensGeometry = new THREE.TorusGeometry(10, 1, 16, 64);
            const lensMaterial = new THREE.MeshBasicMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.3
            });
            const lensRing = new THREE.Mesh(lensGeometry, lensMaterial);
            lensRing.rotation.x = Math.PI * 0.5;
            blackhole.add(lensRing);

            blackhole.position.set(-80, -20, 50);
            scene.add(blackhole);
        }

        // ========================================
        // AMBIENT PARTICLES
        // ========================================
        function createAmbientParticles() {
            const particleGeometry = new THREE.BufferGeometry();
            const particleCount = 500;
            const positions = new Float32Array(particleCount * 3);

            for (let i = 0; i < particleCount; i++) {
                positions[i * 3] = (Math.random() - 0.5) * 400;
                positions[i * 3 + 1] = (Math.random() - 0.5) * 400;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 400;
            }

            particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

            const particleMaterial = new THREE.PointsMaterial({
                size: 0.5,
                color: 0xD4AF37,
                transparent: true,
                opacity: 0.3,
                blending: THREE.AdditiveBlending
            });

            const ambientParticles = new THREE.Points(particleGeometry, particleMaterial);
            scene.add(ambientParticles);
        }

        // ========================================
        // ANIMATION LOOP
        // ========================================
        function animate() {
            requestAnimationFrame(animate);

            const time = clock.getElapsedTime();

            // Rotate stars slowly
            if (stars && effects.stars) {
                stars.rotation.y = time * 0.01;
            }

            // Animate nebula
            if (nebula && effects.nebula) {
                nebula.rotation.y = time * 0.02;
                nebula.children.forEach((cloud, i) => {
                    cloud.rotation.z = time * 0.01 * (i % 2 === 0 ? 1 : -1);
                });
            }

            // Rotate galaxy
            if (galaxy && effects.galaxy) {
                galaxy.children[0].rotation.z = time * 0.1;
            }

            // Animate black hole
            if (blackhole && effects.blackhole) {
                // Rotate accretion disk
                blackhole.children[1].rotation.z = time * 0.5;
                // Rotate particle disk
                blackhole.children[2].rotation.y = time * 0.3;
                // Pulse the lens ring
                const scale = 1 + Math.sin(time * 2) * 0.1;
                blackhole.children[3].scale.set(scale, scale, 1);
            }

            controls.update();
            renderer.render(scene, camera);
        }

        // ========================================
        // EVENT HANDLERS
        // ========================================
        function onWindowResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        function onKeyDown(event) {
            if (event.code === 'Space') {
                autoRotate = !autoRotate;
                controls.autoRotate = autoRotate;
            }
        }

        function toggleEffect(effectName) {
            effects[effectName] = !effects[effectName];

            switch (effectName) {
                case 'stars':
                    if (stars) stars.visible = effects.stars;
                    break;
                case 'nebula':
                    if (nebula) nebula.visible = effects.nebula;
                    break;
                case 'galaxy':
                    if (galaxy) galaxy.visible = effects.galaxy;
                    break;
                case 'blackhole':
                    if (blackhole) blackhole.visible = effects.blackhole;
                    break;
            }

            // Update button state
            event.target.classList.toggle('active', effects[effectName]);
        }

        function resetCamera() {
            camera.position.set(0, 50, 150);
            controls.target.set(0, 0, 0);
            controls.update();
        }

        // ========================================
        // DIALOGUE SYSTEM
        // ========================================
        const dialogues = [
            {
                speaker: "Apsara",
                text: "Behold, Seeker... the cosmic realm where all creation began. The very fabric of Rta stretches before you.",
                showApsara: true,
                showGandharva: false
            },
            {
                speaker: "Apsara",
                text: "These swirling nebulae are the breath of Brahman, exhaled at the dawn of time itself.",
                showApsara: true,
                showGandharva: false
            },
            {
                speaker: "Gandharva",
                text: "Sister, you speak of mysteries beyond mortal comprehension. Yet the Seeker has proven worthy.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Gandharva",
                text: "That dark vortex... it is where even light must bow. A reminder that all things return to the source.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Apsara",
                text: "The Rishis of old would meditate upon these celestial forms. Through them, they glimpsed the eternal.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Gandharva",
                text: "Listen... can you hear it? The music of the spheres. The eternal Om that reverberates through all existence.",
                showApsara: false,
                showGandharva: true
            },
            {
                speaker: "Apsara",
                text: "Your journey through the Rigveda has prepared you for this moment, Seeker. The cosmos awaits your understanding.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Gandharva",
                text: "May the light of a thousand stars guide your path. Until we meet again among the celestial realms...",
                showApsara: true,
                showGandharva: true
            }
        ];

        let currentDialogueIndex = -1;
        let isDialogueActive = false;

        function startDialogue() {
            currentDialogueIndex = 0;
            isDialogueActive = true;
            document.getElementById('dialogueOverlay').style.display = 'block';

            // Genshin-style background blur
            document.getElementById('canvas-container').classList.add('blurred');
            document.getElementById('blurOverlay').classList.add('active');

            // Slow down auto-rotate during dialogue
            if (controls) controls.autoRotateSpeed = 0.1;

            showDialogue();
        }

        function showDialogue() {
            if (currentDialogueIndex < 0 || currentDialogueIndex >= dialogues.length) {
                endDialogue();
                return;
            }

            const d = dialogues[currentDialogueIndex];
            document.getElementById('speakerName').textContent = d.speaker;

            // Typewriter effect
            typeText(d.text);

            // Show/hide characters
            const apsara = document.getElementById('apsaraSprite');
            const gandharva = document.getElementById('gandharvaSprite');

            if (d.showApsara) {
                apsara.classList.add('show');
                apsara.classList.toggle('speaking', d.speaker === 'Apsara');
                apsara.classList.toggle('non-speaking', d.speaker === 'Gandharva');
            } else {
                apsara.classList.remove('show', 'speaking', 'non-speaking');
            }

            if (d.showGandharva) {
                gandharva.classList.add('show');
                gandharva.classList.toggle('speaking', d.speaker === 'Gandharva');
                gandharva.classList.toggle('non-speaking', d.speaker === 'Apsara');
            } else {
                gandharva.classList.remove('show', 'speaking', 'non-speaking');
            }
        }

        function typeText(text) {
            const textEl = document.getElementById('dialogueText');
            textEl.textContent = '';
            let i = 0;

            const interval = setInterval(() => {
                if (i < text.length) {
                    textEl.textContent += text[i];
                    i++;
                } else {
                    clearInterval(interval);
                }
            }, 30);
        }

        function nextDialogue() {
            currentDialogueIndex++;
            if (currentDialogueIndex >= dialogues.length) {
                endDialogue();
            } else {
                showDialogue();
            }
        }

        function previousDialogue() {
            if (currentDialogueIndex > 0) {
                currentDialogueIndex--;
                showDialogue();
            }
        }

        function endDialogue() {
            isDialogueActive = false;
            document.getElementById('dialogueOverlay').style.display = 'none';
            document.getElementById('apsaraSprite').classList.remove('show', 'speaking', 'non-speaking');
            document.getElementById('gandharvaSprite').classList.remove('show', 'speaking', 'non-speaking');

            // Remove Genshin-style background blur
            document.getElementById('canvas-container').classList.remove('blurred');
            document.getElementById('blurOverlay').classList.remove('active');

            // Restore auto-rotate speed
            if (controls) controls.autoRotateSpeed = 0.3;

            currentDialogueIndex = -1;
        }

        // ========================================
        // INITIALIZE
        // ========================================
        init();

