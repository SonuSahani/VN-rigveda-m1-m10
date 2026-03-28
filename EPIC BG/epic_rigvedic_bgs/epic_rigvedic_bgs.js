(function () {
'use strict';

let scene, camera, renderer, composer, bloomPass, controls;
        let activeElements = [];
        let time = 0;
        let currentSceneId = 'kalpa';
        let exploration = null;

        const SCENES = {
            kalpa: {
                title: "Kalpavriksha",
                desc: "The massive wish-fulfilling divine tree of Svarga. Its leaves are spun gold, bearing luminous fruits of pure desire that grant any wish.",
                bgColor: 0x110c00, fogColor: 0x221800, fogDensity: 0.008,
                bloomStrength: 1.8, bloomThreshold: 0.15
            },
            amrit: {
                title: "Kshira Sagara (Ocean of Milk)",
                desc: "The churning of the cosmic ocean for Amrit (Immortality). Swirling white nectar and chaotic divine energies forming the elixir.",
                bgColor: 0x001122, fogColor: 0x0a1a3a, fogDensity: 0.015,
                bloomStrength: 2.5, bloomThreshold: 0.3
            },
            hiranya: {
                title: "Hiranyagarbha",
                desc: "The Golden Womb of Creation. A singular, perfectly radiant cosmic egg expanding in the utter void, birthing entire galaxies.",
                bgColor: 0x000000, fogColor: 0x050100, fogDensity: 0.005,
                bloomStrength: 3.5, bloomThreshold: 0.1
            },
            soma: {
                title: "Soma Rasa",
                desc: "The intoxicating divine elixir. Twisting, bioluminescent, deeply organic vines dripping glowing green and gold nectar into the cosmos.",
                bgColor: 0x001105, fogColor: 0x051a0a, fogDensity: 0.02,
                bloomStrength: 2.2, bloomThreshold: 0.2
            },
            purusha: {
                title: "Purusha (The Cosmic Being)",
                desc: "The primordial giant from whose sacrifice the universe was formed. A massive abstract constellation of thousands of conscious star-nodes.",
                bgColor: 0x02000a, fogColor: 0x050015, fogDensity: 0.012,
                bloomStrength: 2.0, bloomThreshold: 0.15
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
            renderer.toneMappingExposure = 1.2;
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
                switchScene('kalpa');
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
                    if (sceneId === 'kalpa') titleEl.style.color = '#FFD700';
                    if (sceneId === 'amrit') titleEl.style.color = '#E0FFFF';
                    if (sceneId === 'hiranya') titleEl.style.color = '#FFA500';
                    if (sceneId === 'soma') titleEl.style.color = '#9ACD32';
                    if (sceneId === 'purusha') titleEl.style.color = '#8A2BE2';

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

                    if (sceneId === 'kalpa') buildKalpavriksha();
                    if (sceneId === 'amrit') buildAmrit();
                    if (sceneId === 'hiranya') buildHiranyagarbha();
                    if (sceneId === 'soma') buildSoma();
                    if (sceneId === 'purusha') buildPurusha();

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

            let camOpts = { x: 0, y: 20, z: 80, tx: 0, ty: 25, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'kalpa') camOpts = { x: 0, y: 30, z: 100, tx: 0, ty: 40, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'amrit') camOpts = { x: 0, y: 80, z: 120, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2.5 };
            if (sceneId === 'hiranya') camOpts = { x: 0, y: 0, z: 70, tx: 0, ty: 0, tz: 0, angle: Math.PI };
            if (sceneId === 'soma') camOpts = { x: 0, y: 20, z: 50, tx: 0, ty: 30, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'purusha') camOpts = { x: 0, y: 0, z: 150, tx: 0, ty: 0, tz: 0, angle: Math.PI };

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

        function buildKalpavriksha() {
            // Massive Golden Tree trunk
            const trunkGeo = new THREE.CylinderGeometry(5, 12, 100, 16, 20);
            makeOrganicGeometry(trunkGeo, 0.1, 0.4);
            const trunkMat = new THREE.MeshStandardMaterial({ color: 0xaa7700, roughness: 0.7, metalness: 0.8, emissive: 0x332200, emissiveIntensity: 0.5 });
            const trunk = new THREE.Mesh(trunkGeo, trunkMat);
            trunk.position.y = 30;
            scene.add(trunk);
            activeElements.push(trunk);
            trunk.userData = { type: 'trunk' };

            // Leaves - Flocking Golden Crystals
            const leavesGroup = new THREE.Group();
            leavesGroup.position.y = 70;

            const lGeo = new THREE.OctahedronGeometry(2, 0);
            const lMat = new THREE.MeshPhysicalMaterial({
                color: 0xFFD700, metalness: 1.0, roughness: 0.1,
                clearcoat: 1.0, transmission: 0.5,
                emissive: 0xaa8800, emissiveIntensity: 0.6
            });

            // Generate thousands of floating instanced leaves
            const leafInst = new THREE.InstancedMesh(lGeo, lMat, 3000);
            const dummy = new THREE.Object3D();
            for (let i = 0; i < 3000; i++) {
                const r = 20 + Math.random() * 40;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos((Math.random() * 2) - 1);

                dummy.position.set(r * Math.sin(phi) * Math.cos(theta), (r * Math.sin(phi) * Math.sin(theta)) * 0.5, r * Math.cos(phi));
                dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
                dummy.scale.setScalar(0.2 + Math.random() * 0.8);
                dummy.updateMatrix();
                leafInst.setMatrixAt(i, dummy.matrix);
            }
            leavesGroup.add(leafInst);
            scene.add(leavesGroup);
            activeElements.push(leavesGroup);
            leavesGroup.userData = { type: 'leaves' };

            // Luminous Fruits
            for (let i = 0; i < 30; i++) {
                const fGeo = new THREE.SphereGeometry(3, 32, 32);
                const fMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
                const fruit = new THREE.Mesh(fGeo, fMat);

                const angle = Math.random() * Math.PI * 2;
                const rad = 25 + Math.random() * 25;
                fruit.position.set(Math.cos(angle) * rad, 50 + Math.random() * 40, Math.sin(angle) * rad);

                scene.add(fruit);
                activeElements.push(fruit);
                fruit.userData = { type: 'fruit', phase: Math.random() * 100, baseY: fruit.position.y };
            }

            // Ground - Golden Dust
            const pGeo = new THREE.PlaneGeometry(300, 300, 50, 50);
            makeOrganicGeometry(pGeo, 0.2, 0.1);
            const pMat = new THREE.MeshStandardMaterial({ color: 0x332200, roughness: 0.9, metalness: 0.5 });
            const ground = new THREE.Mesh(pGeo, pMat);
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -20;
            scene.add(ground);
            activeElements.push(ground);

            scene.add(new THREE.AmbientLight(0x221100));
            const light = new THREE.PointLight(0xFFD700, 3, 200);
            light.position.set(0, 50, 0);
            scene.add(light);
            activeElements.push(light);
        }

        function buildAmrit() {
            // Massive spiraling Milk Ocean
            const geo = new THREE.PlaneGeometry(500, 500, 128, 128);
            const pos = geo.attributes.position;
            // Create a whirlpool dip in the center
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i); const y = pos.getY(i);
                const dist = Math.sqrt(x * x + y * y);
                const dip = Math.max(0, 100 - dist) * 0.5;
                pos.setZ(i, -dip);
            }
            geo.computeVertexNormals();

            const mat = new THREE.MeshPhysicalMaterial({
                color: 0xffffff, roughness: 0.1, transmission: 0.8, thickness: 5,
                emissive: 0x88ccff, emissiveIntensity: 0.4
            });
            const ocean = new THREE.Mesh(geo, mat);
            ocean.rotation.x = -Math.PI / 2;
            scene.add(ocean);
            activeElements.push(ocean);
            ocean.userData = { type: 'milk_ocean' };

            // Central churning mountain (Mount Mandara)
            const mGeo = new THREE.ConeGeometry(30, 150, 16);
            makeOrganicGeometry(mGeo, 0.1, 0.1);
            const mMat = new THREE.MeshStandardMaterial({ color: 0x222233, roughness: 0.8, metalness: 0.4 });
            const mountain = new THREE.Mesh(mGeo, mMat);
            mountain.position.y = 20;
            scene.add(mountain);
            activeElements.push(mountain);
            mountain.userData = { type: 'mandara' };

            // Energy splashes releasing from churning
            const pGeo = new THREE.BufferGeometry();
            const pCount = 8000;
            const pPos = new Float32Array(pCount * 3);
            for (let i = 0; i < pCount * 3; i += 3) {
                pPos[i] = (Math.random() - 0.5) * 100;
                pPos[i + 1] = Math.random() * 80 - 20;
                pPos[i + 2] = (Math.random() - 0.5) * 100;
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xccffff, size: 0.6, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
            const splashes = new THREE.Points(pGeo, pMat);
            scene.add(splashes);
            activeElements.push(splashes);
            splashes.userData = { type: 'splashes' };

            scene.add(new THREE.AmbientLight(0x001133));
            const light = new THREE.PointLight(0xffffff, 4, 300);
            light.position.set(0, 50, 0);
            scene.add(light);
            activeElements.push(light);
        }

        function buildHiranyagarbha() {
            // The Cosmic Egg
            const eGeo = new THREE.IcosahedronGeometry(25, 4); // High res sphere
            // make it pulse organically
            const eMat = new THREE.MeshPhysicalMaterial({
                color: 0xffaa00, metalness: 1.0, roughness: 0.2,
                clearcoat: 1.0, transmission: 0.5,
                emissive: 0xff5500, emissiveIntensity: 1.0, wireframe: true
            });
            const egg = new THREE.Mesh(eGeo, eMat);
            scene.add(egg);
            activeElements.push(egg);
            egg.userData = { type: 'egg' };

            // The Inner core (pure light)
            const cGeo = new THREE.SphereGeometry(20, 64, 64);
            const cMat = new THREE.MeshBasicMaterial({ color: 0xffeedd, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
            const core = new THREE.Mesh(cGeo, cMat);
            scene.add(core);
            activeElements.push(core);
            core.userData = { type: 'egg_core' };

            // Nebular gas erupting
            const pGeo = new THREE.BufferGeometry();
            const count = 15000;
            const pPos = new Float32Array(count * 3);
            for (let i = 0; i < count * 3; i += 3) {
                const a = Math.random() * Math.PI * 2;
                const b = Math.random() * Math.PI * 2;
                const r = 26 + Math.random() * 200;
                pPos[i] = Math.cos(a) * Math.sin(b) * r;
                pPos[i + 1] = Math.sin(a) * Math.sin(b) * r;
                pPos[i + 2] = Math.cos(b) * r;
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xffaa44, size: 0.5, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending });
            const nebula = new THREE.Points(pGeo, pMat);
            scene.add(nebula);
            activeElements.push(nebula);
            nebula.userData = { type: 'nebula' };

            const light = new THREE.PointLight(0xff8800, 5, 500);
            scene.add(light);
            activeElements.push(light);
        }

        function buildSoma() {
            // Massive organic bioluminescent vines
            for (let i = 0; i < 15; i++) {
                const points = [];
                for (let y = -20; y <= 120; y += 5) {
                    points.push(new THREE.Vector3(
                        (Math.random() - 0.5) * 30 + Math.sin(y * 0.1) * 10,
                        y,
                        (Math.random() - 0.5) * 30 + Math.cos(y * 0.1) * 10
                    ));
                }
                const curve = new THREE.CatmullRomCurve3(points);
                const vGeo = new THREE.TubeGeometry(curve, 64, 1.5 + Math.random() * 1.5, 8, false);
                const vMat = new THREE.MeshStandardMaterial({
                    color: 0x113311, roughness: 0.8,
                    emissive: 0x33ff33, emissiveIntensity: 0.4
                });
                const vine = new THREE.Mesh(vGeo, vMat);
                scene.add(vine);
                activeElements.push(vine);
            }

            // Dripping Nectar particles
            const pGeo = new THREE.BufferGeometry();
            const count = 3000;
            const pPos = new Float32Array(count * 3);
            for (let i = 0; i < count * 3; i += 3) {
                pPos[i] = (Math.random() - 0.5) * 100; pPos[i + 1] = Math.random() * 100; pPos[i + 2] = (Math.random() - 0.5) * 100;
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xaaff00, size: 0.8, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
            const drops = new THREE.Points(pGeo, pMat);
            scene.add(drops);
            activeElements.push(drops);
            drops.userData = { type: 'drops' };

            scene.add(new THREE.AmbientLight(0x051105));
            const light = new THREE.PointLight(0xaaff00, 2, 100);
            light.position.set(0, 50, 0);
            scene.add(light);
            activeElements.push(light);
        }

        function buildPurusha() {
            // Abstract thousands of nodes forming a cosmic being structure
            const count = 25000;
            const pGeo = new THREE.BufferGeometry();
            const pPos = new Float32Array(count * 3);

            // Generate in a rough tall ellipsoid (humanoid-ish abstract)
            for (let i = 0; i < count * 3; i += 3) {
                const theta = Math.random() * Math.PI * 2;
                const v = Math.random();
                const phi = Math.acos((2 * v) - 1);

                // shape multipliers
                let rX = 40 * Math.random();
                let rY = 100 * Math.random();
                let rZ = 40 * Math.random();

                pPos[i] = rX * Math.sin(phi) * Math.cos(theta);
                pPos[i + 1] = rY * Math.cos(phi);
                pPos[i + 2] = rZ * Math.sin(phi) * Math.sin(theta);
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));

            const pMat = new THREE.PointsMaterial({
                color: 0x88bbff, size: 0.7, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
            });
            const purusha = new THREE.Points(pGeo, pMat);
            scene.add(purusha);
            activeElements.push(purusha);
            purusha.userData = { type: 'purusha', vectors: pPos.slice() };

            // Binding energy lines (Synapses of the cosmos) - only a few to avoid lag
            const lGeo = new THREE.BufferGeometry();
            const lPos = [];
            for (let i = 0; i < 2000; i += 3) { // just connect some random nearby nodes
                const x1 = pPos[i], y1 = pPos[i + 1], z1 = pPos[i + 2];
                // find nearest
                for (let j = i + 3; j < count * 3; j += 3) {
                    const d = Math.sqrt((pPos[j] - x1) ** 2 + (pPos[j + 1] - y1) ** 2 + (pPos[j + 2] - z1) ** 2);
                    if (d < 15) {
                        lPos.push(x1, y1, z1, pPos[j], pPos[j + 1], pPos[j + 2]);
                        break;
                    }
                }
            }
            lGeo.setAttribute('position', new THREE.Float32BufferAttribute(lPos, 3));
            const lMat = new THREE.LineBasicMaterial({ color: 0x6600ff, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending });
            const energy = new THREE.LineSegments(lGeo, lMat);
            scene.add(energy);
            activeElements.push(energy);
            energy.userData = { type: 'purusha_energy' };

            scene.add(new THREE.AmbientLight(0x050011));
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

                if (currentSceneId === 'kalpa') {
                    if (u.type === 'leaves') {
                        el.rotation.y += 0.001;
                    }
                    if (u.type === 'fruit') {
                        el.position.y = u.baseY + Math.sin(time * 2 + u.phase) * 2;
                    }
                }

                if (currentSceneId === 'amrit') {
                    if (u.type === 'milk_ocean') {
                        el.rotation.z += 0.005; // Swirl the ocean
                        const pos = el.geometry.attributes.position;
                        for (let i = 0; i < pos.count; i++) {
                            const x = pos.getX(i); const y = pos.getY(i);
                            const dist = Math.sqrt(x * x + y * y);
                            const dip = Math.max(0, 100 - dist) * 0.5;
                            // Add swirling waves
                            pos.setZ(i, -dip + Math.sin(dist * 0.1 - time * 5) * 2);
                        }
                        pos.needsUpdate = true;
                    }
                    if (u.type === 'mandara') {
                        el.rotation.y += 0.1; // rapid churning
                    }
                    if (u.type === 'splashes') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i] += Math.sin(time + pos[i + 1]) * 0.5;
                            pos[i + 1] += 0.5; // fly up
                            pos[i + 2] += Math.cos(time + pos[i + 1]) * 0.5;
                            if (pos[i + 1] > 100) pos[i + 1] = -20;
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                }

                if (currentSceneId === 'hiranya') {
                    if (u.type === 'egg') {
                        const scale = 1 + Math.sin(time * 3) * 0.05;
                        el.scale.set(scale, scale, scale);
                        el.rotation.y += 0.005;
                    }
                    if (u.type === 'egg_core') {
                        const scale = 1 + Math.cos(time * 3) * 0.08;
                        el.scale.set(scale, scale, scale);
                    }
                    if (u.type === 'nebula') {
                        el.rotation.y += 0.002;
                        el.rotation.z += 0.001;
                    }
                }

                if (currentSceneId === 'soma') {
                    if (u.type === 'drops') {
                        const pos = el.geometry.attributes.position.array;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i + 1] -= 0.3; // drip down heavily 
                            if (pos[i + 1] < -20) pos[i + 1] = 120;
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                }

                if (currentSceneId === 'purusha') {
                    if (u.type === 'purusha') {
                        el.rotation.y += 0.002;
                        // majestic slow breathing
                        const scale = 1 + Math.sin(time) * 0.02;
                        el.scale.set(scale, scale, scale);

                        // subtle organic shifting
                        const pos = el.geometry.attributes.position.array;
                        const v = u.vectors;
                        for (let i = 0; i < pos.length; i += 3) {
                            pos[i] = v[i] + Math.sin(time + v[i + 1] * 0.1) * 2;
                            pos[i + 1] = v[i + 1] + Math.cos(time * 0.5 + v[i]) * 2;
                            pos[i + 2] = v[i + 2] + Math.sin(time + v[i + 2] * 0.1) * 2;
                        }
                        el.geometry.attributes.position.needsUpdate = true;
                    }
                    if (u.type === 'purusha_energy') {
                        el.rotation.y += 0.002;
                        const scale = 1 + Math.sin(time) * 0.02;
                        el.scale.set(scale, scale, scale);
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
