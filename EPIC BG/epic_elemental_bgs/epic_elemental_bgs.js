(function () {
'use strict';

let scene, camera, renderer, composer, bloomPass, controls;
        let activeElements = [];
        let time = 0;
        let currentSceneId = 'lava';
        let exploration = null;

        const SCENES = {
            lava: {
                title: "Infernal Core",
                desc: "A sprawling lake of heavy, crusting magma. Blistering heat ripples through the air as volcanic rock forms and shatters.",
                bgColor: 0x0a0200, fogColor: 0x110300, fogDensity: 0.015,
                bloomStrength: 2.2, bloomThreshold: 0.2
            },
            ice: {
                title: "Glacial Expanse",
                desc: "Towering spires of ancient blue ice reflect the moonlight under completely frozen, sparkling skies.",
                bgColor: 0x000511, fogColor: 0x051022, fogDensity: 0.012,
                bloomStrength: 1.5, bloomThreshold: 0.3
            },
            ocean: {
                title: "Sapphire Depths",
                desc: "Beneath the waves of the cosmic sea. Ethereal currents carry bioluminescent embers through the deep blue crush.",
                bgColor: 0x00051a, fogColor: 0x001133, fogDensity: 0.02,
                bloomStrength: 1.8, bloomThreshold: 0.2
            },
            atma: {
                title: "Atma Loka",
                desc: "The sacred Realm of Souls. Infinite glowing threads of spiritual energy connect the resting cosmic consciousness.",
                bgColor: 0x0a0a05, fogColor: 0x11110a, fogDensity: 0.008,
                bloomStrength: 3.0, bloomThreshold: 0.1
            },
            jungle: {
                title: "Primeval Canopy",
                desc: "A massive, untamed wilderness. Twisted monolithic roots and dense fog swallow all light save for glowing spores.",
                bgColor: 0x020a02, fogColor: 0x051a05, fogDensity: 0.025,
                bloomStrength: 1.5, bloomThreshold: 0.2
            },
            scenic: {
                title: "Elysian Tropics",
                desc: "A breathtaking sunlit paradise. Giant ancient broadleaf trees frame cascading mist and fluttering golden embers.",
                bgColor: 0x0a1a0a, fogColor: 0x0f2a15, fogDensity: 0.01,
                bloomStrength: 1.8, bloomThreshold: 0.3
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

            renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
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
                switchScene('lava');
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

            gsap.to(titleEl, {
                opacity: 0, y: 30, duration: 0.3, onComplete: () => {
                    titleEl.innerHTML = info.title;
                    applyCompactSceneLabelUI();
                    if (sceneId === 'lava') titleEl.style.color = '#ff6b33';
                    if (sceneId === 'ice') titleEl.style.color = '#87cefa';
                    if (sceneId === 'ocean') titleEl.style.color = '#00ffff';
                    if (sceneId === 'atma') titleEl.style.color = '#ffd700';
                    if (sceneId === 'jungle') titleEl.style.color = '#32cd32';
                    if (sceneId === 'scenic') titleEl.style.color = '#adff2f';

                    gsap.to(titleEl, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
                }
            });

            gsap.to(descEl, {
                opacity: 0, duration: 0.3, onComplete: () => {
                    descEl.innerHTML = info.desc;
                    applyCompactSceneLabelUI();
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

                    if (sceneId === 'lava') buildLava();
                    if (sceneId === 'ice') buildIce();
                    if (sceneId === 'ocean') buildOcean();
                    if (sceneId === 'atma') buildAtma();
                    if (sceneId === 'jungle') buildDarkJungle();
                    if (sceneId === 'scenic') buildScenicJungle();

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

            // Dynamic Camera setups
            let camOpts = { x: 0, y: 15, z: 40, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2.1 };
            if (sceneId === 'lava') camOpts = { x: 0, y: 15, z: 50, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2.1 };
            if (sceneId === 'ice') camOpts = { x: 0, y: 10, z: 60, tx: 0, ty: 20, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'ocean') camOpts = { x: 0, y: -20, z: 50, tx: 0, ty: -10, tz: 0, angle: Math.PI / 1.5 };
            if (sceneId === 'atma') camOpts = { x: 0, y: 30, z: 80, tx: 0, ty: 30, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'jungle') camOpts = { x: 0, y: 5, z: 35, tx: 0, ty: 15, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'scenic') camOpts = { x: 0, y: 20, z: 60, tx: 0, ty: 25, tz: 0, angle: Math.PI / 2.2 };

            controls.maxPolarAngle = camOpts.angle;
            if (!exploration || !exploration.isEnabled()) {
                gsap.to(camera.position, { x: camOpts.x, y: camOpts.y, z: camOpts.z, duration: 2, ease: "power2.inOut" });
                gsap.to(controls.target, { x: camOpts.tx, y: camOpts.ty, z: camOpts.tz, duration: 2, ease: "power2.inOut" });
            }
        }

        // ==========================================
        // ORGANIC BUILDERS
        // ==========================================
        function makeOrganicGeometry(geo, noiseScale, noiseAmp) {
            const pos = geo.attributes.position;
            for (let j = 0; j < pos.count; j++) {
                const x = pos.getX(j); const y = pos.getY(j); const z = pos.getZ(j);
                const noise = (Math.sin(x * noiseScale) + Math.cos(z * noiseScale) + Math.sin(y * noiseScale)) * noiseAmp;
                pos.setXYZ(j, x + noise * x, y + noise * y, z + noise * z);
            }
            geo.computeVertexNormals();
            return geo;
        }

        function buildLava() {
            // High res plane for waving magma crust
            const geo = new THREE.PlaneGeometry(300, 300, 100, 100);
            const pos = geo.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                pos.setZ(i, (Math.random() - 0.5) * 2); // jagged crust
            }
            geo.computeVertexNormals();

            const mat = new THREE.MeshStandardMaterial({
                color: 0x110200, roughness: 0.9, metalness: 0.2,
                emissive: 0xff3300, emissiveIntensity: 0.3, wireframe: true // creates a glowing crack effect
            });
            const crustMat = new THREE.MeshStandardMaterial({
                color: 0x050100, roughness: 1.0, wireframe: false
            });

            const magma = new THREE.Mesh(geo, mat);
            magma.rotation.x = -Math.PI / 2;
            scene.add(magma);
            activeElements.push(magma);
            magma.userData = { type: 'magma' };

            const crust = new THREE.Mesh(geo, crustMat);
            crust.rotation.x = -Math.PI / 2;
            crust.position.y = 0.5; // sit slightly above wireframe cracks
            scene.add(crust);
            activeElements.push(crust);
            crust.userData = { type: 'crust' };

            // Popping ember particles
            const pGeo = new THREE.BufferGeometry();
            const pPos = new Float32Array(3000 * 3);
            for (let i = 0; i < 3000 * 3; i += 3) { pPos[i] = (Math.random() - 0.5) * 200; pPos[i + 1] = -Math.random() * 20; pPos[i + 2] = (Math.random() - 0.5) * 200; }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xffaa00, size: 0.5, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
            const embers = new THREE.Points(pGeo, pMat);
            scene.add(embers);
            activeElements.push(embers);
            embers.userData = { type: 'embers' };

            scene.add(new THREE.AmbientLight(0xff2200, 0.5));
        }

        function buildIce() {
            // Reflective ground
            const pGeo = new THREE.PlaneGeometry(300, 300);
            const pMat = new THREE.MeshStandardMaterial({ color: 0x051022, roughness: 0.1, metalness: 0.9 });
            const ground = new THREE.Mesh(pGeo, pMat);
            ground.rotation.x = -Math.PI / 2;
            scene.add(ground);
            activeElements.push(ground);

            // Massive organic ice shards
            for (let i = 0; i < 40; i++) {
                let sGeo = new THREE.ConeGeometry(5 + Math.random() * 15, 20 + Math.random() * 80, 5 + Math.floor(Math.random() * 4));
                sGeo = makeOrganicGeometry(sGeo, 0.2, 0.1); // slight organic warp

                const sMat = new THREE.MeshPhysicalMaterial({
                    color: 0x88ccff, metalness: 0.1, roughness: 0.1,
                    transmission: 0.9, thickness: 5, clearcoat: 1.0,
                    emissive: 0x002255, emissiveIntensity: 0.5
                });
                const shard = new THREE.Mesh(sGeo, sMat);
                shard.position.set((Math.random() - 0.5) * 200, shard.geometry.parameters.height / 2 - 10, (Math.random() - 0.5) * 200);
                shard.rotation.x = (Math.random() - 0.5) * 0.2;
                shard.rotation.z = (Math.random() - 0.5) * 0.2;
                scene.add(shard);
                activeElements.push(shard);
            }

            // Snow particles
            const snowGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(8000 * 3);
            for (let i = 0; i < pos.length; i += 3) { pos[i] = (Math.random() - 0.5) * 200; pos[i + 1] = Math.random() * 100; pos[i + 2] = (Math.random() - 0.5) * 200; }
            snowGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const snowMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.3, transparent: true, opacity: 0.6 });
            const snow = new THREE.Points(snowGeo, snowMat);
            scene.add(snow);
            activeElements.push(snow);
            snow.userData = { type: 'snow' };

            scene.add(new THREE.AmbientLight(0x0a1a3a));
            const moonLight = new THREE.DirectionalLight(0xeef6ff, 1.5);
            moonLight.position.set(50, 100, 50);
            scene.add(moonLight);
            activeElements.push(moonLight);
        }

        function buildOcean() {
            // God rays from above
            const rayGeo = new THREE.ConeGeometry(100, 200, 16, 1, true);
            const rayMat = new THREE.MeshBasicMaterial({ color: 0x0088ff, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending });
            const rays = new THREE.Mesh(rayGeo, rayMat);
            rays.position.y = 80;
            scene.add(rays);
            activeElements.push(rays);
            rays.userData = { type: 'rays' };

            // Swirling bioluminescent jellyfish / plankton streams
            for (let k = 0; k < 5; k++) {
                const streamGeo = new THREE.BufferGeometry();
                const count = 2000;
                const streamPos = new Float32Array(count * 3);
                for (let i = 0; i < count * 3; i += 3) streamPos[i] = 0; // initialize
                streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
                const streamMat = new THREE.PointsMaterial({ color: 0x00ffff, size: 0.5, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending });
                const stream = new THREE.Points(streamGeo, streamMat);
                scene.add(stream);
                activeElements.push(stream);
                stream.userData = { type: 'plankton', phase: k * 2, radius: 40 + k * 15 };
            }

            // Floating organic kelp pillars
            for (let i = 0; i < 30; i++) {
                const kGeo = new THREE.CylinderGeometry(0.2, 1, 40 + Math.random() * 60, 5, 20);
                const pos = kGeo.attributes.position;
                for (let j = 0; j < pos.count; j++) {
                    pos.setX(j, pos.getX(j) + Math.sin(pos.getY(j) * 0.1) * 2);
                }
                const kMat = new THREE.MeshStandardMaterial({ color: 0x002233, roughness: 1, transparent: true, opacity: 0.8 });
                const kelp = new THREE.Mesh(kGeo, kMat);
                kelp.position.set((Math.random() - 0.5) * 150, -40, (Math.random() - 0.5) * 150);
                scene.add(kelp);
                activeElements.push(kelp);
                kelp.userData = { type: 'kelp', xOffset: kelp.position.x };
            }

            scene.add(new THREE.AmbientLight(0x001133));
        }

        function buildAtma() {
            // Massive Central Soul Tree (Tree of Life)
            const trunkGroup = new THREE.Group();
            for (let i = 0; i < 50; i++) {
                const points = [];
                const angle = Math.random() * Math.PI * 2;
                const rad = Math.random() * 8;
                for (let y = 0; y <= 100; y += 5) {
                    let r = rad;
                    if (y < 20) r += (20 - y) * 0.5; // roots
                    if (y > 70) r += (y - 70) * 0.8; // branches
                    const x = Math.cos(angle + y * 0.03) * r + Math.sin(y * 0.2) * 2;
                    const z = Math.sin(angle + y * 0.03) * r + Math.cos(y * 0.2) * 2;
                    points.push(new THREE.Vector3(x, y, z));
                }
                const curve = new THREE.CatmullRomCurve3(points);
                const geo = new THREE.TubeGeometry(curve, 32, 0.2 + Math.random() * 0.4, 6, false);
                const mat = new THREE.MeshBasicMaterial({ color: 0xffffee, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending });
                const tube = new THREE.Mesh(geo, mat);
                trunkGroup.add(tube);
            }
            scene.add(trunkGroup);
            activeElements.push(trunkGroup);
            trunkGroup.userData = { type: 'atma_tree' };

            // Countless Soul Orbs
            const orbGeo = new THREE.BufferGeometry();
            const orbCount = 10000;
            const pos = new Float32Array(orbCount * 3);
            for (let i = 0; i < orbCount * 3; i += 3) { // cylinder scatter
                const a = Math.random() * Math.PI * 2;
                const r = 10 + Math.random() * 100;
                pos[i] = Math.cos(a) * r; pos[i + 1] = Math.random() * 100; pos[i + 2] = Math.sin(a) * r;
            }
            orbGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const orbMat = new THREE.PointsMaterial({ color: 0xffd700, size: 0.6, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending });
            const orbs = new THREE.Points(orbGeo, orbMat);
            scene.add(orbs);
            activeElements.push(orbs);
            orbs.userData = { type: 'souls' };

            scene.add(new THREE.AmbientLight(0x111111));
            const cLight = new THREE.PointLight(0xffffee, 2, 200);
            cLight.position.set(0, 50, 0);
            scene.add(cLight);
            activeElements.push(cLight);
        }

        function buildDarkJungle() {
            // Massive obscured monolithic vines/roots
            for (let i = 0; i < 40; i++) {
                let rGeo = new THREE.CylinderGeometry(2 + Math.random() * 4, 4 + Math.random() * 6, 100, 8, 20);
                rGeo = makeOrganicGeometry(rGeo, 0.1, 0.5); // very warped
                const rMat = new THREE.MeshStandardMaterial({ color: 0x051105, roughness: 1.0 });
                const root = new THREE.Mesh(rGeo, rMat);
                root.position.set((Math.random() - 0.5) * 150, 40, (Math.random() - 0.5) * 150);
                root.rotation.x = (Math.random() - 0.5) * 0.5;
                root.rotation.z = (Math.random() - 0.5) * 0.5;
                scene.add(root);
                activeElements.push(root);
            }

            // Glowing bio-spores
            const pGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(5000 * 3);
            for (let i = 0; i < pos.length; i += 3) { pos[i] = (Math.random() - 0.5) * 150; pos[i + 1] = Math.random() * 80; pos[i + 2] = (Math.random() - 0.5) * 150; }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0x32cd32, size: 0.4, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
            const spores = new THREE.Points(pGeo, pMat);
            scene.add(spores);
            activeElements.push(spores);
            spores.userData = { type: 'spores' };

            scene.add(new THREE.AmbientLight(0x020a02));
        }

        function buildScenicJungle() {
            // Brighter, luscious scene
            // Scenic Canopy Leaves
            for (let i = 0; i < 20; i++) {
                const geo = new THREE.SphereGeometry(20 + Math.random() * 15, 16, 16);
                makeOrganicGeometry(geo, 0.2, 0.3);
                const mat = new THREE.MeshStandardMaterial({ color: 0x114411, roughness: 0.9, transparent: true, opacity: 0.9 });
                const canopy = new THREE.Mesh(geo, mat);
                canopy.position.set((Math.random() - 0.5) * 150, 60 + Math.random() * 20, (Math.random() - 0.5) * 150);
                scene.add(canopy);
                activeElements.push(canopy);
            }

            // Massive ancient tree trunks
            for (let i = 0; i < 15; i++) {
                const geo = new THREE.CylinderGeometry(3, 5, 80, 8, 10);
                makeOrganicGeometry(geo, 0.1, 0.2);
                const mat = new THREE.MeshStandardMaterial({ color: 0x221105, roughness: 1.0 });
                const trunk = new THREE.Mesh(geo, mat);
                trunk.position.set((Math.random() - 0.5) * 120, 40, (Math.random() - 0.5) * 120);
                scene.add(trunk);
                activeElements.push(trunk);
            }

            // Golden Butterflies / Pollen
            const pGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(5000 * 3);
            for (let i = 0; i < pos.length; i += 3) { pos[i] = (Math.random() - 0.5) * 150; pos[i + 1] = Math.random() * 80; pos[i + 2] = (Math.random() - 0.5) * 150; }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xffd700, size: 0.6, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
            const pollen = new THREE.Points(pGeo, pMat);
            scene.add(pollen);
            activeElements.push(pollen);
            pollen.userData = { type: 'spores' }; // reuse gentle float logic

            // Sunlight Ray
            const light = new THREE.DirectionalLight(0xffeedd, 1.5);
            light.position.set(20, 100, -20);
            scene.add(light);
            activeElements.push(light);
            scene.add(new THREE.AmbientLight(0x0a1a0a));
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

                if (currentSceneId === 'lava') {
                    if (u.type === 'magma' || u.type === 'crust') {
                        const pos = el.geometry.attributes.position;
                        for (let i = 0; i < pos.count; i++) {
                            const x = pos.getX(i); const y = pos.getY(i);
                            const baseZ = u.type === 'crust' ? (Math.random() - 0.5) * 2 : 0;
                            // Slowly wave the magma surface
                            pos.setZ(i, baseZ + Math.sin(x * 0.05 + time * 0.5) * 2 + Math.cos(y * 0.05 + time * 0.5) * 2);
                        }
                        pos.needsUpdate = true;
                    }
                    if (u.type === 'embers') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i + 1] += 0.2 + Math.random() * 0.2; // erupt rapidly
                            pos[i] += Math.sin(time * 2 + pos[i + 1] * 0.1) * 0.2; // flicker x
                            if (pos[i + 1] > 60) {
                                pos[i + 1] = -10; // reset
                                pos[i] = (Math.random() - 0.5) * 200;
                            }
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                }

                if (currentSceneId === 'ice') {
                    if (u.type === 'snow') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i + 1] -= 0.1;
                            pos[i] += Math.sin(time + pos[i + 1] * 0.05) * 0.05;
                            if (pos[i + 1] < 0) pos[i + 1] = 100;
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                }

                if (currentSceneId === 'ocean') {
                    if (u.type === 'rays') {
                        el.rotation.y += 0.005;
                        el.material.opacity = 0.05 + Math.sin(time) * 0.02;
                    }
                    if (u.type === 'plankton') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            // Swim in giant schools
                            const angle = time * 0.2 + u.phase + (i * 0.01);
                            pos[i] = Math.cos(angle) * (u.radius + Math.sin(time + i) * 5);
                            pos[i + 1] = Math.sin(time * 0.5 + i * 0.05) * 20 - 10;
                            pos[i + 2] = Math.sin(angle) * (u.radius + Math.cos(time + i) * 5);
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                    if (u.type === 'kelp') {
                        const pos = el.geometry.attributes.position;
                        for (let j = 0; j < pos.count; j++) {
                            const y = pos.getY(j);
                            pos.setX(j, u.xOffset + Math.sin(y * 0.1 + time) * 3); // Wave in current
                        }
                        pos.needsUpdate = true;
                    }
                }

                if (currentSceneId === 'atma') {
                    if (u.type === 'atma_tree') {
                        el.rotation.y += 0.001;
                    }
                    if (u.type === 'souls') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i] += Math.sin(time + pos[i + 1] * 0.05) * 0.1;
                            pos[i + 1] += 0.05; // float up
                            pos[i + 2] += Math.cos(time + pos[i + 1] * 0.05) * 0.1;
                            if (pos[i + 1] > 100) pos[i + 1] = 0;
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                        el.rotation.y -= 0.0005;
                    }
                }

                if (currentSceneId === 'jungle' || currentSceneId === 'scenic') {
                    if (u.type === 'spores') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i] += Math.sin(time * 0.5 + pos[i + 1] * 0.1) * 0.05;
                            pos[i + 1] += Math.sin(time * 0.2 + pos[i] * 0.1) * 0.02; // hover gently
                            pos[i + 2] += Math.cos(time * 0.5 + pos[i + 1] * 0.1) * 0.05;
                            if (pos[i + 1] > 80) pos[i + 1] = 0;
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
