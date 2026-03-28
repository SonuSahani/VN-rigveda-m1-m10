(function () {
'use strict';

let scene, camera, renderer, composer, bloomPass, controls;
        let activeElements = [];
        let time = 0;
        let currentSceneId = 'underworld';
        let exploration = null;

        const SCENES = {
            underworld: {
                title: "Naraka (Underworld)",
                desc: "The domain of Yama. Jagged obsidian rocks, falling ash, and the glowing Vaitarani river of blood and lava.",
                bgColor: 0x0a0000, fogColor: 0x1a0505, fogDensity: 0.02,
                bloomStrength: 2.0, bloomThreshold: 0.2
            },
            abyss: {
                title: "Patala (The Deep Abyss)",
                desc: "The lowest of the netherworlds. Crushing darkness, bioluminescent flora, and deep primordial waters.",
                bgColor: 0x00020a, fogColor: 0x000511, fogDensity: 0.035,
                bloomStrength: 2.5, bloomThreshold: 0.1
            },
            floating: {
                title: "Svarga Outskirts",
                desc: "Massive organic island formations suspended in the eternal void, with glowing, dissipating water cascades.",
                bgColor: 0x0A1A2F, fogColor: 0x0A1A2F, fogDensity: 0.008,
                bloomStrength: 1.8, bloomThreshold: 0.2
            },
            triloka: {
                title: "Triloka (Cosmic Tree)",
                desc: "The Axis Mundi. A giant ethereal root system holding three majestic swirling particle galaxies.",
                bgColor: 0x020205, fogColor: 0x050510, fogDensity: 0.008,
                bloomStrength: 2.5, bloomThreshold: 0.2
            },
            mind: {
                title: "Manas (Mindscape)",
                desc: "An infinite sprawling neural network of luminous thought-nodes and pulsating synaptic connections.",
                bgColor: 0x0a001a, fogColor: 0x1a0033, fogDensity: 0.01,
                bloomStrength: 3.0, bloomThreshold: 0.15
            },
            glitch: {
                title: "MAYA.exe // FRACTURED",
                desc: "ERR_FABRIC_TEAR. The simulation of reality is collapsing. Digital artifacts bleeding into the Vedic code.",
                bgColor: 0x000000, fogColor: 0x000000, fogDensity: 0.01,
                bloomStrength: 3.5, bloomThreshold: 0.05
            }
        };

        function applyCompactSceneLabelUI() {
            const controlPanel = document.querySelector('.control-panel');
            const panelTitle = document.querySelector('.panel-title');
            const titleEl = document.getElementById('sceneTitle');
            const descEl = document.getElementById('sceneDesc');
            const sceneButtons = document.querySelectorAll('.scene-btn');

            if (controlPanel) {
                controlPanel.style.top = 'auto';
                controlPanel.style.left = '50%';
                controlPanel.style.right = 'auto';
                controlPanel.style.bottom = '14px';
                controlPanel.style.transform = 'translateX(-50%)';
                controlPanel.style.width = 'min(920px, calc(100vw - 26px))';
                controlPanel.style.maxWidth = 'calc(100vw - 26px)';
                controlPanel.style.maxHeight = '88px';
                controlPanel.style.padding = '10px';
                controlPanel.style.overflowX = 'auto';
                controlPanel.style.overflowY = 'hidden';
                controlPanel.style.display = 'flex';
                controlPanel.style.flexDirection = 'row';
                controlPanel.style.alignItems = 'center';
                controlPanel.style.gap = '8px';
                controlPanel.style.borderRadius = '18px';
                controlPanel.style.background = 'rgba(5, 8, 16, 0.22)';
                controlPanel.style.border = '1px solid rgba(255, 255, 255, 0.10)';
                controlPanel.style.backdropFilter = 'blur(8px)';
                controlPanel.style.boxShadow = '0 14px 40px rgba(0, 0, 0, 0.22)';
                controlPanel.style.zIndex = '13';
            }

            sceneButtons.forEach(function (button) {
                button.style.padding = '10px 12px';
                button.style.marginBottom = '6px';
                button.style.marginRight = '0';
                button.style.borderRadius = '999px';
                button.style.fontSize = '10px';
                button.style.letterSpacing = '0.10em';
                button.style.minHeight = '0';
                button.style.whiteSpace = 'nowrap';
                button.style.textAlign = 'center';
                button.style.flex = '0 0 auto';
            });

            if (panelTitle) {
                panelTitle.style.display = 'none';
                panelTitle.setAttribute('aria-hidden', 'true');
            }

            if (descEl) {
                descEl.style.display = 'none';
                descEl.setAttribute('aria-hidden', 'true');
            }

            if (titleEl) {
                titleEl.style.display = 'block';
                titleEl.setAttribute('aria-hidden', 'false');
                titleEl.style.position = 'fixed';
                titleEl.style.left = '16px';
                titleEl.style.right = 'auto';
                titleEl.style.top = 'auto';
                titleEl.style.bottom = '14px';
                titleEl.style.transform = 'none';
                titleEl.style.margin = '0';
                titleEl.style.padding = '6px 10px';
                titleEl.style.width = 'auto';
                titleEl.style.maxWidth = '320px';
                titleEl.style.fontSize = '11px';
                titleEl.style.lineHeight = '1.2';
                titleEl.style.letterSpacing = '0.14em';
                titleEl.style.textTransform = 'uppercase';
                titleEl.style.fontWeight = '700';
                titleEl.style.textAlign = 'left';
                titleEl.style.opacity = '0.52';
                titleEl.style.pointerEvents = 'none';
                titleEl.style.borderRadius = '999px';
                titleEl.style.background = 'rgba(3, 6, 14, 0.28)';
                titleEl.style.border = '1px solid rgba(255, 255, 255, 0.10)';
                titleEl.style.backdropFilter = 'blur(6px)';
                titleEl.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.18)';
                titleEl.style.textShadow = 'none';
                titleEl.style.zIndex = '12';
            }
        }

        function init() {
            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

            renderer = new THREE.WebGLRenderer({ antialias: false });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.0;
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            const renderScene = new THREE.RenderPass(scene, camera);
            bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
            composer = new THREE.EffectComposer(renderer);
            composer.addPass(renderScene);
            composer.addPass(bloomPass);

            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            applyCompactSceneLabelUI();

            if (window.EpicBgExploration && !exploration) {
                exploration = window.EpicBgExploration.attach({
                    scene: scene,
                    camera: camera,
                    renderer: renderer,
                    controls: controls
                });
            }

            window.addEventListener('resize', onResize);

            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
                switchScene('underworld');
            }, 1000);

            animate();
        }

        function clearScene() {
            activeElements.forEach(el => {
                scene.remove(el);
                if (el.geometry) el.geometry.dispose();
                if (el.material) {
                    if (Array.isArray(el.material)) el.material.forEach(m => m.dispose());
                    else el.material.dispose();
                }
            });
            activeElements = [];
        }

        function updateUI(sceneId) {
            applyCompactSceneLabelUI();
            document.querySelectorAll('.scene-btn').forEach(b => b.classList.remove('active'));
            document.querySelector(`[data-theme="${sceneId}"]`).classList.add('active');

            const info = SCENES[sceneId];
            const titleEl = document.getElementById('sceneTitle');
            const descEl = document.getElementById('sceneDesc');

            if (sceneId === 'glitch') {
                titleEl.classList.add('glitch-text');
                descEl.style.fontFamily = "'Share Tech Mono', monospace";
            } else {
                titleEl.classList.remove('glitch-text');
                titleEl.style.color = '';
                descEl.style.fontFamily = "'Inter', sans-serif";
            }

            gsap.to(titleEl, {
                opacity: 0, y: 30, duration: 0.3, onComplete: () => {
                    titleEl.innerHTML = info.title;
                    applyCompactSceneLabelUI();
                    if (sceneId === 'underworld') titleEl.style.color = '#FF3333';
                    if (sceneId === 'abyss') titleEl.style.color = '#00FFFF';
                    if (sceneId === 'floating') titleEl.style.color = '#90EE90';
                    if (sceneId === 'triloka') titleEl.style.color = '#FFD700';
                    if (sceneId === 'mind') titleEl.style.color = '#FF69B4';
                    if (sceneId === 'glitch') titleEl.style.color = '#00FF00';

                    gsap.to(titleEl, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
                }
            });

            gsap.to(descEl, {
                opacity: 0, duration: 0.3, onComplete: () => {
                    descEl.innerHTML = info.desc;
                    applyCompactSceneLabelUI();
                    if (sceneId === 'glitch') descEl.style.color = '#00FF00';
                    else descEl.style.color = 'rgba(255,255,255,0.9)';
                    gsap.to(descEl, { opacity: 1, duration: 0.8, delay: 0.2 });
                }
            });
        }

        function switchScene(sceneId) {
            currentSceneId = sceneId;
            const config = SCENES[sceneId];
            updateUI(sceneId);

            gsap.to(scene.fog, { density: config.fogDensity, duration: 1.5 });
            gsap.to(bloomPass, { strength: config.bloomStrength, threshold: config.bloomThreshold, duration: 1.5 });

            gsap.to(renderer.domElement, {
                opacity: 0, duration: 0.5, onComplete: () => {
                    clearScene();
                    scene.background = new THREE.Color(config.bgColor);
                    scene.fog = new THREE.FogExp2(config.fogColor, config.fogDensity);

                    if (sceneId === 'underworld') buildUnderworld();
                    if (sceneId === 'abyss') buildAbyss();
                    if (sceneId === 'floating') buildFloatingIslands();
                    if (sceneId === 'triloka') buildTriloka();
                    if (sceneId === 'mind') buildMindWorld();
                    if (sceneId === 'glitch') buildGlitchWorld();

                    if (exploration) {
                        exploration.setSceneContext({
                            sceneId: sceneId,
                            sceneTitle: config.title,
                            activeElements: activeElements,
                            focus: { x: camOpts.tx, y: camOpts.ty, z: camOpts.tz },
                            vantage: { x: camOpts.x, y: camOpts.y, z: camOpts.z },
                            accent: config.fogColor
                        });
                    }

                    gsap.to(renderer.domElement, { opacity: 1, duration: 0.8 });
                }
            });

            let camOpts = { x: 0, y: 15, z: 40, tx: 0, ty: 5, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'underworld') camOpts = { x: 0, y: 5, z: 30, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'abyss') camOpts = { x: 0, y: 0, z: 20, tx: 0, ty: -5, tz: 0, angle: Math.PI };
            if (sceneId === 'triloka') camOpts = { x: 0, y: 0, z: 120, tx: 0, ty: 0, tz: 0, angle: Math.PI };
            if (sceneId === 'mind') camOpts = { x: 0, y: 10, z: 50, tx: 0, ty: 0, tz: 0, angle: Math.PI };

            controls.maxPolarAngle = camOpts.angle;
            if (!exploration || !exploration.isEnabled()) {
                gsap.to(camera.position, { x: camOpts.x, y: camOpts.y, z: camOpts.z, duration: 2, ease: "power2.inOut" });
                gsap.to(controls.target, { x: camOpts.tx, y: camOpts.ty, z: camOpts.tz, duration: 2, ease: "power2.inOut" });
            }
        }

        // ==========================================
        // SCENE BUILDERS
        // ==========================================

        function buildUnderworld() {
            // Lava River (Vaitarani)
            const geo = new THREE.PlaneGeometry(200, 200, 32, 32);
            const mat = new THREE.MeshStandardMaterial({
                color: 0xff0000, emissive: 0x880000, emissiveIntensity: 1, wireframe: true
            });
            const river = new THREE.Mesh(geo, mat);
            river.rotation.x = -Math.PI / 2;
            river.position.y = -5;
            scene.add(river);
            activeElements.push(river);
            river.userData = { type: 'lava' };

            // Broken, Organic Obsidian Rocks
            for (let i = 0; i < 30; i++) {
                const rGeo = new THREE.CylinderGeometry(0, 5 + Math.random() * 15, 20 + Math.random() * 50, 16, 8);
                const pos = rGeo.attributes.position;
                for (let j = 0; j < pos.count; j++) {
                    pos.setX(j, pos.getX(j) + (Math.random() - 0.5) * 5);
                    pos.setZ(j, pos.getZ(j) + (Math.random() - 0.5) * 5);
                }
                rGeo.computeVertexNormals();
                const rMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9, metalness: 0.8 });
                const rock = new THREE.Mesh(rGeo, rMat);
                rock.position.set((Math.random() - 0.5) * 150, -10, (Math.random() - 0.5) * 150);
                rock.rotation.x = (Math.random() - 0.5) * 0.5;
                rock.rotation.z = (Math.random() - 0.5) * 0.5;
                scene.add(rock);
                activeElements.push(rock);
            }

            // Falling Ash
            const pGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(5000 * 3);
            for (let i = 0; i < pos.length; i += 3) {
                pos[i] = (Math.random() - 0.5) * 100;
                pos[i + 1] = Math.random() * 80;
                pos[i + 2] = (Math.random() - 0.5) * 100;
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0x664444, size: 0.2, transparent: true, opacity: 0.7 });
            const ash = new THREE.Points(pGeo, pMat);
            scene.add(ash);
            activeElements.push(ash);
            ash.userData = { type: 'ash' };

            scene.add(new THREE.AmbientLight(0x330000));
            const light = new THREE.PointLight(0xff2200, 3, 100);
            light.position.y = 10;
            scene.add(light);
            activeElements.push(light);
        }

        function buildAbyss() {
            for (let i = 0; i < 50; i++) {
                const geo = new THREE.CylinderGeometry(0.1, 0.5, 5 + Math.random() * 10, 8);
                const mat = new THREE.MeshBasicMaterial({ color: 0x00FFaa, transparent: true, opacity: 0.6, wireframe: true });
                const plant = new THREE.Mesh(geo, mat);
                plant.position.set((Math.random() - 0.5) * 80, -20 + (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 80);
                plant.rotation.x = (Math.random() - 0.5) * 0.5;
                plant.rotation.z = (Math.random() - 0.5) * 0.5;
                scene.add(plant);
                activeElements.push(plant);
                plant.userData = { type: 'flora', phase: Math.random() * Math.PI * 2 };
            }

            const pGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(3000 * 3);
            for (let i = 0; i < pos.length; i += 3) {
                pos[i] = (Math.random() - 0.5) * 80;
                pos[i + 1] = (Math.random() - 0.5) * 80;
                pos[i + 2] = (Math.random() - 0.5) * 80;
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0x00FFFF, size: 0.15, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending });
            const bubbles = new THREE.Points(pGeo, pMat);
            scene.add(bubbles);
            activeElements.push(bubbles);
            bubbles.userData = { type: 'bubbles' };

            scene.add(new THREE.AmbientLight(0x000211));
        }

        // ======================= ORGANIC FLOATING ISLANDS =======================
        function buildFloatingIslands() {
            for (let i = 0; i < 12; i++) {
                const islandGroup = new THREE.Group();

                // Earth mass - Heavily distorted sphere for organic stalactite look
                const geo = new THREE.SphereGeometry(10 + Math.random() * 15, 64, 64);
                const pos = geo.attributes.position;
                for (let j = 0; j < pos.count; j++) {
                    let x = pos.getX(j); let y = pos.getY(j); let z = pos.getZ(j);

                    if (y > 0) y *= 0.2; // flatten top
                    else y *= 2.5; // elongate bottom root

                    const noise = (Math.sin(x * 0.5) + Math.cos(z * 0.5) + Math.sin(y * 0.8)) * 1.5;
                    x += noise * (x / 10); z += noise * (z / 10);
                    if (y < 0) y -= Math.abs(noise) * 2; // jagged root ends

                    pos.setXYZ(j, x, y, z);
                }
                geo.computeVertexNormals();

                const mat = new THREE.MeshStandardMaterial({ color: 0x1d2e20, roughness: 0.9, metalness: 0.1 });
                const earth = new THREE.Mesh(geo, mat);
                islandGroup.add(earth);

                // Waterfalls made of glowing particles
                if (Math.random() > 0.3) {
                    const wGeo = new THREE.CylinderGeometry(1 + Math.random(), 3, 60 + Math.random() * 40, 16, 16, true);
                    const wPos = wGeo.attributes.position;
                    for (let j = 0; j < wPos.count; j++) {
                        wPos.setX(j, wPos.getX(j) + (Math.random() - 0.5) * 2);
                        wPos.setZ(j, wPos.getZ(j) + (Math.random() - 0.5) * 2);
                    }
                    wGeo.computeVertexNormals();
                    const wMat = new THREE.MeshBasicMaterial({ color: 0x87cefa, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, wireframe: true });
                    const water = new THREE.Mesh(wGeo, wMat);

                    const angle = Math.random() * Math.PI * 2;
                    const dist = 5 + Math.random() * 5;
                    water.position.set(Math.cos(angle) * dist, -30, Math.sin(angle) * dist);
                    islandGroup.add(water);
                    water.userData = { type: 'waterfall', phase: Math.random() * 100 };
                    activeElements.push(water); // needed for animation update
                }

                islandGroup.position.set((Math.random() - 0.5) * 120, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 120);
                scene.add(islandGroup);
                activeElements.push(islandGroup);
                islandGroup.userData = { type: 'island', speed: 0.001 + Math.random() * 0.003, phase: Math.random() * 100, baseY: islandGroup.position.y };
            }

            // Atmosphere clouds
            const pGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(3000 * 3);
            for (let i = 0; i < pos.length; i += 3) { pos[i] = (Math.random() - 0.5) * 200; pos[i + 1] = (Math.random() - 0.5) * 60; pos[i + 2] = (Math.random() - 0.5) * 200; }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xe0f7fa, size: 2.5, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending });
            const clouds = new THREE.Points(pGeo, pMat);
            scene.add(clouds);
            activeElements.push(clouds);
            clouds.userData = { type: 'sky_clouds' };

            scene.add(new THREE.AmbientLight(0x2a3b4c));
            const light = new THREE.DirectionalLight(0xffeedd, 1.5);
            light.position.set(50, 100, 50);
            scene.add(light);
            activeElements.push(light);
        }

        // ======================= ORGANIC TRILOKA SYSTEM =======================
        function buildTriloka() {
            // Axis Mundi (Cosmic Tree Roots & Branches)
            const trunkGroup = new THREE.Group();
            for (let i = 0; i < 40; i++) {
                const points = [];
                const angleOffset = Math.random() * Math.PI * 2;
                const radius = Math.random() * 6;
                for (let y = -80; y <= 80; y += 5) {
                    let currentRad = radius;
                    if (y < -30) currentRad += (-30 - y) * 0.4;
                    if (y > 30) currentRad += (y - 30) * 0.4;
                    const x = Math.cos(angleOffset + y * 0.02) * currentRad + Math.sin(y * 0.1) * 3;
                    const z = Math.sin(angleOffset + y * 0.02) * currentRad + Math.cos(y * 0.1) * 3;
                    points.push(new THREE.Vector3(x, y, z));
                }
                const curve = new THREE.CatmullRomCurve3(points);
                const geo = new THREE.TubeGeometry(curve, 64, 0.5 + Math.random() * 0.8, 8, false);
                const mat = new THREE.MeshStandardMaterial({
                    color: 0x8b5a2b, metalness: 0.3, roughness: 0.8, emissive: 0x3a2010, emissiveIntensity: 0.5
                });
                const tube = new THREE.Mesh(geo, mat);
                trunkGroup.add(tube);
            }
            scene.add(trunkGroup);
            activeElements.push(trunkGroup);
            trunkGroup.userData = { type: 'realm_spin', speed: 0.002 };

            // Function to generate vast swirling galaxies
            function createGalaxy(colorHex, yPos, gRadius, count, speed, sizeMultiplier) {
                const gGeo = new THREE.BufferGeometry();
                const gPos = new Float32Array(count * 3);
                for (let i = 0; i < count * 3; i += 3) {
                    const armAngle = (Math.random() * 3) * Math.PI * 2;
                    const dist = Math.random() * gRadius;
                    const swirl = dist * 0.3;
                    gPos[i] = Math.cos(armAngle + swirl) * dist + (Math.random() - 0.5) * 8;
                    gPos[i + 1] = yPos + (Math.random() - 0.5) * (15 - dist / 5); // flatten towards edges
                    gPos[i + 2] = Math.sin(armAngle + swirl) * dist + (Math.random() - 0.5) * 8;
                }
                gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
                const gMat = new THREE.PointsMaterial({ color: colorHex, size: 0.6 * sizeMultiplier, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
                const pts = new THREE.Points(gGeo, gMat);
                scene.add(pts);
                activeElements.push(pts);
                pts.userData = { type: 'realm_spin', speed: speed };
            }

            createGalaxy(0xFFD700, 60, 50, 8000, 0.005, 1);   // Svarga
            createGalaxy(0x00FF88, 0, 40, 6000, 0.002, 1.2);  // Bhumi
            createGalaxy(0x8A0303, -60, 45, 9000, 0.007, 0.8); // Patala

            const light = new THREE.PointLight(0xffffff, 2, 200);
            scene.add(light);
            activeElements.push(light);
            scene.add(new THREE.AmbientLight(0x050510));
        }

        // ======================= ORGANIC MIND NETWORK =======================
        function buildMindWorld() {
            const nodeCount = 400;
            const spread = 90;
            const posArray = new Float32Array(nodeCount * 3);
            const vectors = [];

            for (let i = 0; i < nodeCount; i++) {
                const x = (Math.random() - 0.5) * spread;
                const y = (Math.random() - 0.5) * spread;
                const z = (Math.random() - 0.5) * spread;
                posArray[i * 3] = x; posArray[i * 3 + 1] = y; posArray[i * 3 + 2] = z;
                vectors.push(new THREE.Vector3(x, y, z));
            }

            const pGeo = new THREE.BufferGeometry();
            pGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xFF1493, size: 1.5, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
            const points = new THREE.Points(pGeo, pMat);

            const linePos = [];
            for (let i = 0; i < nodeCount; i++) {
                for (let j = i + 1; j < nodeCount; j++) {
                    if (vectors[i].distanceTo(vectors[j]) < 18) {
                        linePos.push(vectors[i].x, vectors[i].y, vectors[i].z, vectors[j].x, vectors[j].y, vectors[j].z);
                    }
                }
            }
            const lGeo = new THREE.BufferGeometry();
            lGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
            const lMat = new THREE.LineBasicMaterial({ color: 0x4B0082, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending });
            const lines = new THREE.LineSegments(lGeo, lMat);

            // Group them to rotate the entire neural net easily
            const mindGroup = new THREE.Group();
            mindGroup.add(points); mindGroup.add(lines);
            scene.add(mindGroup);
            activeElements.push(mindGroup);

            mindGroup.userData = { type: 'neural_net' };
            points.userData = { type: 'neural_nodes', vectors: vectors };

            scene.add(new THREE.AmbientLight(0x110022));
            const light = new THREE.PointLight(0xFF1493, 2, 100);
            scene.add(light);
            activeElements.push(light);
            light.userData = { type: 'mindLight' };
        }

        function buildGlitchWorld() {
            const geo = new THREE.PlaneGeometry(200, 200, 40, 40);
            const mat = new THREE.MeshBasicMaterial({ color: 0x00FF00, wireframe: true, transparent: true, opacity: 0.5 });
            const grid = new THREE.Mesh(geo, mat);
            grid.rotation.x = -Math.PI / 2;
            grid.position.y = -10;
            scene.add(grid);
            activeElements.push(grid);
            grid.userData = { type: 'glitchGrid' };

            for (let i = 0; i < 20; i++) {
                const bGeo = new THREE.BoxGeometry(4, 20 + Math.random() * 40, 4);
                const bMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
                const box = new THREE.Mesh(bGeo, bMat);
                const edges = new THREE.EdgesGeometry(bGeo);
                const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x00FF00 }));
                box.add(line);

                box.position.set((Math.random() - 0.5) * 150, 0, (Math.random() - 0.5) * 150);
                scene.add(box);
                activeElements.push(box);
                box.userData = { type: 'glitchBox', ox: box.position.x, oz: box.position.z };
            }

            const pGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(2000 * 3);
            for (let i = 0; i < pos.length; i += 3) { pos[i] = (Math.random() - 0.5) * 150; pos[i + 1] = (Math.random() - 0.5) * 100; pos[i + 2] = (Math.random() - 0.5) * 150; }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xFF0000, size: 0.4, transparent: true, opacity: 0.8 });
            const bugs = new THREE.Points(pGeo, pMat);
            scene.add(bugs);
            activeElements.push(bugs);
            bugs.userData = { type: 'bugs' };
        }

        // ==========================================
        // ANIMATION LOOP
        // ==========================================

        function animate() {
            requestAnimationFrame(animate);
            time += 0.016;

            activeElements.forEach(el => {
                const u = el.userData;
                if (!u || !u.type) return;

                if (currentSceneId === 'underworld') {
                    if (u.type === 'lava') {
                        const pos = el.geometry.attributes.position;
                        for (let i = 0; i < pos.count; i++) {
                            const x = pos.getX(i); const y = pos.getY(i);
                            pos.setZ(i, Math.sin(x * 0.1 + time) * 2 + Math.cos(y * 0.1 + time) * 2);
                        }
                        pos.needsUpdate = true;
                    }
                    if (u.type === 'ash') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i + 1] -= 0.2;
                            pos[i] += Math.sin(time + pos[i + 1] * 0.1) * 0.1;
                            if (pos[i + 1] < -10) pos[i + 1] = 80;
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                }

                if (currentSceneId === 'abyss') {
                    if (u.type === 'flora') {
                        el.rotation.y += 0.01;
                        el.material.opacity = 0.3 + Math.sin(time * 2 + u.phase) * 0.3;
                    }
                    if (u.type === 'bubbles') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i + 1] += 0.05 + Math.random() * 0.02;
                            if (pos[i + 1] > 40) pos[i + 1] = -40;
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                }

                if (currentSceneId === 'floating') {
                    if (u.type === 'island') {
                        el.position.y = u.baseY + Math.sin(time + u.phase) * 5;
                        el.rotation.y += u.speed;
                    }
                    if (u.type === 'waterfall') {
                        el.rotation.y += 0.05;
                        el.scale.y = 1 + Math.sin(time * 5 + u.phase) * 0.05;
                    }
                    if (u.type === 'sky_clouds') {
                        el.rotation.y += 0.0005;
                    }
                }

                if (currentSceneId === 'triloka') {
                    if (u.type === 'realm_spin') {
                        el.rotation.y += u.speed;
                    }
                }

                if (currentSceneId === 'mind') {
                    if (u.type === 'neural_net') {
                        el.rotation.y += 0.001;
                        el.rotation.x += 0.0005;

                        // Access the points mesh to make nodes breathe
                        const pointsMesh = el.children[0];
                        const pPos = pointsMesh.geometry.attributes.position.array;
                        const v = pointsMesh.userData.vectors;
                        if (v) {
                            for (let i = 0; i < pPos.length; i += 3) {
                                pPos[i] = v[i / 3].x + Math.sin(time + pPos[i + 1]) * 1.5;
                                pPos[i + 1] = v[i / 3].y + Math.cos(time * 0.8 + pPos[i]) * 1.5;
                                pPos[i + 2] = v[i / 3].z + Math.sin(time * 1.2 + pPos[i + 2]) * 1.5;
                            }
                            pointsMesh.geometry.attributes.position.needsUpdate = true;
                        }
                    }
                    if (u.type === 'mindLight') {
                        el.position.set(Math.sin(time) * 40, Math.cos(time * 0.5) * 40, Math.sin(time * 0.8) * 40);
                    }
                }

                if (currentSceneId === 'glitch') {
                    if (u.type === 'glitchGrid') {
                        if (Math.random() > 0.95) el.position.y = -10 + (Math.random() - 0.5) * 2;
                        else el.position.y = -10;

                        if (Math.random() > 0.9) bloomPass.strength = 1 + Math.random() * 5;
                        else bloomPass.strength = 3.5;

                        if (Math.random() > 0.98) scene.background.setHex(0xFF0000);
                        else scene.background.setHex(0x000000);
                    }
                    if (u.type === 'glitchBox') {
                        if (Math.random() > 0.9) {
                            el.position.x = u.ox + (Math.random() - 0.5) * 5;
                            el.position.z = u.oz + (Math.random() - 0.5) * 5;
                            el.scale.y = 1 + (Math.random() - 0.5) * 0.5;
                        } else {
                            el.position.x = u.ox; el.position.z = u.oz; el.scale.y = 1;
                        }
                    }
                    if (u.type === 'bugs') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            if (Math.random() > 0.8) {
                                pos[i] += (Math.random() - 0.5) * 5;
                                pos[i + 1] += (Math.random() - 0.5) * 5;
                            }
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                }
            });

            if (exploration) {
                exploration.update();
            }
            if (!exploration || !exploration.isEnabled()) {
                controls.update();
            }
            composer.render();
        }

        function onResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            composer.setSize(window.innerWidth, window.innerHeight);
        }
    document.querySelectorAll('.scene-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var t = btn.getAttribute('data-theme');
            if (t) switchScene(t);
        });
    });

    init();

})();
