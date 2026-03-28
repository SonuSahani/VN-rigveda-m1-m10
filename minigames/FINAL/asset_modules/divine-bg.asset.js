/*
This file: JS for the divine-bg scene. What this code does: This JS file runs the Divine Background scene. It creates the 3D sacred environment, camera controls, dialogue overlay flow, and effect toggles like clouds, lotus, particles, and pillars. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching divine-bg.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('divine-bg', target)
*/

// ========================================
        // THREE.JS DIVINE FANTASY SCENE
        // ========================================
        let scene, camera, renderer, controls;
        let clouds = [], lotusFlowers = [], divineParticles, goldenPillars = [];
        let celestialOrbs = [], floatingMandalas = [];
        let effectsVisible = {
            clouds: true,
            lotus: true,
            particles: true,
            pillars: true
        };

        function init() {
            // Scene
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x1a1020);
            scene.fog = new THREE.FogExp2(0x2a1530, 0.015);

            // Camera
            camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, 5, 25);

            // Renderer
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.2;
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            // Controls
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.maxDistance = 80;
            controls.minDistance = 10;
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.2;
            controls.maxPolarAngle = Math.PI * 0.7;

            // Create divine elements
            createHeavenlyGround();
            createDivineClouds();
            createGoldenPillars();
            createLotusFlowers();
            createDivineParticles();
            createCelestialOrbs();
            createFloatingMandalas();
            createAmbientLight();

            // Events
            window.addEventListener('resize', onResize);
            window.addEventListener('keydown', onKeyDown);

            // Hide loading
            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
            }, 1500);

            // Animate
            animate();
        }

        // ========================================
        // HEAVENLY GROUND (Golden marble floor)
        // ========================================
        function createHeavenlyGround() {
            const groundGeo = new THREE.CircleGeometry(60, 64);
            const groundMat = new THREE.MeshStandardMaterial({
                color: 0x2a2035,
                metalness: 0.3,
                roughness: 0.7,
                transparent: true,
                opacity: 0.8
            });
            const ground = new THREE.Mesh(groundGeo, groundMat);
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -5;
            scene.add(ground);

            // Golden ring patterns on ground
            for (let i = 1; i <= 5; i++) {
                const ringGeo = new THREE.RingGeometry(i * 10 - 0.2, i * 10, 64);
                const ringMat = new THREE.MeshBasicMaterial({
                    color: 0xD4AF37,
                    transparent: true,
                    opacity: 0.3 - i * 0.05,
                    side: THREE.DoubleSide
                });
                const ring = new THREE.Mesh(ringGeo, ringMat);
                ring.rotation.x = -Math.PI / 2;
                ring.position.y = -4.9;
                scene.add(ring);
            }
        }

        // ========================================
        // DIVINE CLOUDS (Heavenly atmosphere)
        // ========================================
        function createDivineClouds() {
            const cloudCount = 20;

            for (let i = 0; i < cloudCount; i++) {
                const cloudGroup = new THREE.Group();

                // Create puffy cloud from multiple spheres
                const puffCount = 5 + Math.floor(Math.random() * 5);
                for (let j = 0; j < puffCount; j++) {
                    const puffGeo = new THREE.SphereGeometry(
                        2 + Math.random() * 3,
                        16, 16
                    );
                    const puffMat = new THREE.MeshStandardMaterial({
                        color: 0xFFF8E7,
                        transparent: true,
                        opacity: 0.4 + Math.random() * 0.3,
                        emissive: 0xFFE4B5,
                        emissiveIntensity: 0.1
                    });
                    const puff = new THREE.Mesh(puffGeo, puffMat);
                    puff.position.set(
                        (Math.random() - 0.5) * 6,
                        (Math.random() - 0.5) * 2,
                        (Math.random() - 0.5) * 4
                    );
                    cloudGroup.add(puff);
                }

                // Position clouds in upper hemisphere
                const angle = Math.random() * Math.PI * 2;
                const radius = 30 + Math.random() * 30;
                cloudGroup.position.set(
                    Math.cos(angle) * radius,
                    15 + Math.random() * 20,
                    Math.sin(angle) * radius
                );

                cloudGroup.userData = {
                    originalY: cloudGroup.position.y,
                    floatSpeed: 0.2 + Math.random() * 0.3,
                    floatOffset: Math.random() * Math.PI * 2,
                    driftSpeed: 0.0002 + Math.random() * 0.0003
                };

                scene.add(cloudGroup);
                clouds.push(cloudGroup);
            }
        }

        // ========================================
        // GOLDEN PILLARS (Temple architecture)
        // ========================================
        function createGoldenPillars() {
            const pillarCount = 8;
            const pillarRadius = 20;

            for (let i = 0; i < pillarCount; i++) {
                const angle = (i / pillarCount) * Math.PI * 2;
                const pillarGroup = new THREE.Group();

                // Main pillar body
                const pillarGeo = new THREE.CylinderGeometry(0.8, 1, 25, 16);
                const pillarMat = new THREE.MeshStandardMaterial({
                    color: 0xD4AF37,
                    metalness: 0.6,
                    roughness: 0.3,
                    emissive: 0xD4AF37,
                    emissiveIntensity: 0.1
                });
                const pillar = new THREE.Mesh(pillarGeo, pillarMat);
                pillar.position.y = 7.5;
                pillarGroup.add(pillar);

                // Pillar base
                const baseGeo = new THREE.CylinderGeometry(1.5, 1.8, 1.5, 16);
                const base = new THREE.Mesh(baseGeo, pillarMat);
                base.position.y = -4.25;
                pillarGroup.add(base);

                // Pillar capital (decorative top)
                const capitalGeo = new THREE.CylinderGeometry(1.8, 1, 2, 16);
                const capital = new THREE.Mesh(capitalGeo, pillarMat);
                capital.position.y = 20.5;
                pillarGroup.add(capital);

                // Glowing orb on top
                const orbGeo = new THREE.SphereGeometry(0.5, 16, 16);
                const orbMat = new THREE.MeshBasicMaterial({
                    color: 0xFFD700,
                    transparent: true,
                    opacity: 0.9
                });
                const orb = new THREE.Mesh(orbGeo, orbMat);
                orb.position.y = 22;
                pillarGroup.add(orb);

                pillarGroup.position.set(
                    Math.cos(angle) * pillarRadius,
                    0,
                    Math.sin(angle) * pillarRadius
                );

                scene.add(pillarGroup);
                goldenPillars.push(pillarGroup);
            }
        }

        // ========================================
        // LOTUS FLOWERS (Sacred symbolism)
        // ========================================
        function createLotusFlowers() {
            const lotusCount = 12;

            for (let i = 0; i < lotusCount; i++) {
                const lotusGroup = new THREE.Group();

                // Lotus center
                const centerGeo = new THREE.SphereGeometry(0.3, 16, 16);
                const centerMat = new THREE.MeshStandardMaterial({
                    color: 0xFFD700,
                    emissive: 0xFFD700,
                    emissiveIntensity: 0.5
                });
                const center = new THREE.Mesh(centerGeo, centerMat);
                lotusGroup.add(center);

                // Lotus petals
                const petalCount = 8;
                for (let j = 0; j < petalCount; j++) {
                    const petalGeo = new THREE.ConeGeometry(0.4, 1.2, 4);
                    const petalMat = new THREE.MeshStandardMaterial({
                        color: j % 2 === 0 ? 0xFFB6C1 : 0xFFC0CB,
                        transparent: true,
                        opacity: 0.9,
                        emissive: 0xFF69B4,
                        emissiveIntensity: 0.1,
                        side: THREE.DoubleSide
                    });
                    const petal = new THREE.Mesh(petalGeo, petalMat);

                    const petalAngle = (j / petalCount) * Math.PI * 2;
                    petal.position.set(
                        Math.cos(petalAngle) * 0.5,
                        0,
                        Math.sin(petalAngle) * 0.5
                    );
                    petal.rotation.x = Math.PI / 4;
                    petal.rotation.y = -petalAngle;

                    lotusGroup.add(petal);
                }

                // Position lotus
                const angle = Math.random() * Math.PI * 2;
                const radius = 5 + Math.random() * 15;
                lotusGroup.position.set(
                    Math.cos(angle) * radius,
                    -3 + Math.random() * 8,
                    Math.sin(angle) * radius
                );

                lotusGroup.userData = {
                    originalY: lotusGroup.position.y,
                    floatSpeed: 0.3 + Math.random() * 0.4,
                    floatOffset: Math.random() * Math.PI * 2,
                    rotationSpeed: 0.002 + Math.random() * 0.003
                };

                scene.add(lotusGroup);
                lotusFlowers.push(lotusGroup);
            }
        }

        // ========================================
        // DIVINE PARTICLES (Golden sparkles)
        // ========================================
        function createDivineParticles() {
            const particleCount = 3000;
            const positions = new Float32Array(particleCount * 3);
            const colors = new Float32Array(particleCount * 3);
            const sizes = new Float32Array(particleCount);

            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;

                // Cylindrical distribution around center
                const angle = Math.random() * Math.PI * 2;
                const radius = Math.random() * 40;
                const height = (Math.random() - 0.3) * 50;

                positions[i3] = Math.cos(angle) * radius;
                positions[i3 + 1] = height;
                positions[i3 + 2] = Math.sin(angle) * radius;

                // Golden color variations
                const colorChoice = Math.random();
                if (colorChoice < 0.6) {
                    // Gold
                    colors[i3] = 1;
                    colors[i3 + 1] = 0.84;
                    colors[i3 + 2] = 0;
                } else if (colorChoice < 0.85) {
                    // White gold
                    colors[i3] = 1;
                    colors[i3 + 1] = 0.95;
                    colors[i3 + 2] = 0.8;
                } else {
                    // Soft pink
                    colors[i3] = 1;
                    colors[i3 + 1] = 0.75;
                    colors[i3 + 2] = 0.8;
                }

                sizes[i] = Math.random() * 3 + 1;
            }

            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

            const material = new THREE.PointsMaterial({
                size: 0.15,
                vertexColors: true,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending,
                sizeAttenuation: true
            });

            divineParticles = new THREE.Points(geometry, material);
            scene.add(divineParticles);
        }

        // ========================================
        // CELESTIAL ORBS (Floating light spheres)
        // ========================================
        function createCelestialOrbs() {
            const orbCount = 15;

            for (let i = 0; i < orbCount; i++) {
                const orbGeo = new THREE.SphereGeometry(0.3 + Math.random() * 0.5, 16, 16);
                const orbMat = new THREE.MeshBasicMaterial({
                    color: Math.random() > 0.5 ? 0xFFD700 : 0xFFF8DC,
                    transparent: true,
                    opacity: 0.6 + Math.random() * 0.3
                });
                const orb = new THREE.Mesh(orbGeo, orbMat);

                // Random position in space
                const angle = Math.random() * Math.PI * 2;
                const radius = 8 + Math.random() * 25;
                orb.position.set(
                    Math.cos(angle) * radius,
                    Math.random() * 20 - 2,
                    Math.sin(angle) * radius
                );

                orb.userData = {
                    originalPos: orb.position.clone(),
                    floatSpeed: 0.5 + Math.random() * 0.5,
                    floatOffset: Math.random() * Math.PI * 2,
                    orbitSpeed: 0.001 + Math.random() * 0.002
                };

                scene.add(orb);
                celestialOrbs.push(orb);
            }
        }

        // ========================================
        // FLOATING MANDALAS (Sacred geometry)
        // ========================================
        function createFloatingMandalas() {
            const mandalaCount = 5;

            for (let i = 0; i < mandalaCount; i++) {
                const mandalaGroup = new THREE.Group();

                // Create concentric rings
                for (let r = 1; r <= 3; r++) {
                    const ringGeo = new THREE.TorusGeometry(r * 0.8, 0.05, 8, 32);
                    const ringMat = new THREE.MeshBasicMaterial({
                        color: 0xD4AF37,
                        transparent: true,
                        opacity: 0.6
                    });
                    const ring = new THREE.Mesh(ringGeo, ringMat);
                    ring.userData.rotationSpeed = 0.01 / r;
                    mandalaGroup.add(ring);
                }

                // Add decorative points
                const pointCount = 8;
                for (let p = 0; p < pointCount; p++) {
                    const pointGeo = new THREE.OctahedronGeometry(0.2);
                    const pointMat = new THREE.MeshBasicMaterial({
                        color: 0xFFD700,
                        transparent: true,
                        opacity: 0.8
                    });
                    const point = new THREE.Mesh(pointGeo, pointMat);
                    const angle = (p / pointCount) * Math.PI * 2;
                    point.position.set(
                        Math.cos(angle) * 2.5,
                        0,
                        Math.sin(angle) * 2.5
                    );
                    mandalaGroup.add(point);
                }

                // Position mandala
                const angle = Math.random() * Math.PI * 2;
                const radius = 10 + Math.random() * 15;
                mandalaGroup.position.set(
                    Math.cos(angle) * radius,
                    5 + Math.random() * 15,
                    Math.sin(angle) * radius
                );

                mandalaGroup.rotation.x = Math.random() * Math.PI;
                mandalaGroup.rotation.y = Math.random() * Math.PI;

                mandalaGroup.userData = {
                    rotationSpeed: 0.002 + Math.random() * 0.003,
                    floatSpeed: 0.2 + Math.random() * 0.3,
                    floatOffset: Math.random() * Math.PI * 2
                };

                scene.add(mandalaGroup);
                floatingMandalas.push(mandalaGroup);
            }
        }

        // ========================================
        // LIGHTING
        // ========================================
        function createAmbientLight() {
            // Main ambient light (warm divine glow)
            const ambientLight = new THREE.AmbientLight(0xFFE4B5, 0.4);
            scene.add(ambientLight);

            // Directional light (sun from above)
            const sunLight = new THREE.DirectionalLight(0xFFD700, 1);
            sunLight.position.set(0, 50, 20);
            scene.add(sunLight);

            // Point lights at pillars
            const pillarLightColor = 0xFFD700;
            for (let i = 0; i < 4; i++) {
                const angle = (i / 4) * Math.PI * 2;
                const pointLight = new THREE.PointLight(pillarLightColor, 0.5, 30);
                pointLight.position.set(
                    Math.cos(angle) * 20,
                    15,
                    Math.sin(angle) * 20
                );
                scene.add(pointLight);
            }

            // Central divine light
            const centerLight = new THREE.PointLight(0xFFF8DC, 1, 50);
            centerLight.position.set(0, 10, 0);
            scene.add(centerLight);
        }

        // ========================================
        // ANIMATION LOOP
        // ========================================
        function animate() {
            requestAnimationFrame(animate);

            const time = Date.now() * 0.001;

            // Animate clouds
            clouds.forEach(cloud => {
                if (cloud.visible) {
                    cloud.position.y = cloud.userData.originalY +
                        Math.sin(time * cloud.userData.floatSpeed + cloud.userData.floatOffset) * 2;
                    cloud.rotation.y += cloud.userData.driftSpeed;
                }
            });

            // Animate lotus flowers
            lotusFlowers.forEach(lotus => {
                if (lotus.visible) {
                    lotus.position.y = lotus.userData.originalY +
                        Math.sin(time * lotus.userData.floatSpeed + lotus.userData.floatOffset) * 0.5;
                    lotus.rotation.y += lotus.userData.rotationSpeed;
                }
            });

            // Animate divine particles (gentle upward drift)
            if (divineParticles && divineParticles.visible) {
                const positions = divineParticles.geometry.attributes.position.array;
                for (let i = 0; i < positions.length; i += 3) {
                    positions[i + 1] += 0.02; // Rise up
                    if (positions[i + 1] > 30) {
                        positions[i + 1] = -10;
                    }
                }
                divineParticles.geometry.attributes.position.needsUpdate = true;
                divineParticles.rotation.y += 0.0002;
            }

            // Animate celestial orbs
            celestialOrbs.forEach(orb => {
                orb.position.y = orb.userData.originalPos.y +
                    Math.sin(time * orb.userData.floatSpeed + orb.userData.floatOffset) * 2;

                // Gentle orbit
                const angle = time * orb.userData.orbitSpeed;
                const radius = Math.sqrt(
                    orb.userData.originalPos.x ** 2 +
                    orb.userData.originalPos.z ** 2
                );
                orb.position.x = Math.cos(angle) * orb.userData.originalPos.x -
                    Math.sin(angle) * orb.userData.originalPos.z;
                orb.position.z = Math.sin(angle) * orb.userData.originalPos.x +
                    Math.cos(angle) * orb.userData.originalPos.z;
            });

            // Animate mandalas
            floatingMandalas.forEach(mandala => {
                mandala.rotation.z += mandala.userData.rotationSpeed;
                mandala.position.y += Math.sin(time * mandala.userData.floatSpeed +
                    mandala.userData.floatOffset) * 0.01;

                // Rotate inner rings
                mandala.children.forEach((child, index) => {
                    if (child.userData.rotationSpeed) {
                        child.rotation.z += child.userData.rotationSpeed * (index % 2 === 0 ? 1 : -1);
                    }
                });
            });

            controls.update();
            renderer.render(scene, camera);
        }

        // ========================================
        // CONTROLS & INTERACTIONS
        // ========================================
        function toggleEffect(effect) {
            effectsVisible[effect] = !effectsVisible[effect];

            switch (effect) {
                case 'clouds':
                    clouds.forEach(c => c.visible = effectsVisible.clouds);
                    break;
                case 'lotus':
                    lotusFlowers.forEach(l => l.visible = effectsVisible.lotus);
                    break;
                case 'particles':
                    if (divineParticles) divineParticles.visible = effectsVisible.particles;
                    break;
                case 'pillars':
                    goldenPillars.forEach(p => p.visible = effectsVisible.pillars);
                    break;
            }
        }

        function resetCamera() {
            camera.position.set(0, 5, 25);
            controls.target.set(0, 0, 0);
            controls.update();
        }

        function onResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        function onKeyDown(event) {
            if (event.code === 'Space') {
                controls.autoRotate = !controls.autoRotate;
            }
        }

        // ========================================
        // DIALOGUE SYSTEM
        // ========================================
        const dialogues = [
            {
                speaker: "Apsara",
                text: "Welcome to the Divine Realm, Seeker. Here, the celestial dancers perform for the gods themselves.",
                showApsara: true,
                showGandharva: false
            },
            {
                speaker: "Gandharva",
                text: "The golden pillars you see mark the boundary between the mortal world and Svarga, the heavenly abode.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Apsara",
                text: "Each lotus flower represents a soul that has attained enlightenment through the wisdom of the Vedas.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Gandharva",
                text: "The divine particles you see rising are the prayers of the faithful, ascending to reach the gods.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Apsara",
                text: "The floating mandalas are sacred geometry - patterns that hold the very structure of creation.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Gandharva",
                text: "Listen closely... can you hear the celestial music? It is the sound of the universe itself.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Apsara",
                text: "You have been chosen to witness these sacred mysteries. Few mortals are granted such vision.",
                showApsara: true,
                showGandharva: true
            },
            {
                speaker: "Gandharva",
                text: "May the blessings of this realm guide your journey through the Rigveda. Go forth with divine grace.",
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

            // Show/hide characters (same as original game)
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
            if (controls) controls.autoRotateSpeed = 0.2;

            currentDialogueIndex = -1;
        }

        // ========================================
        // INITIALIZE
        // ========================================
        init();

