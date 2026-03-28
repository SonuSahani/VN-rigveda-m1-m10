(function () {
'use strict';

let scene, camera, renderer, composer, bloomPass, controls;
        let activeElements = [];
        let time = 0;
        let currentSceneId = 'vaikuntha';
        let exploration = null;

        const SCENES = {
            vaikuntha: {
                title: "Vaikuntha", desc: "The supreme abode of Lord Vishnu. Infinite floating golden lotuses drifting on a tranquil cosmic ocean of soft light.",
                bgColor: 0x021122, fogColor: 0x052244, fogDensity: 0.008, bloomStrength: 1.5, bloomRadius: 1.2
            },
            kailash: {
                title: "Mount Kailash", desc: "Shiva's eternal meditation peak. Abstract, towering snow structures piercing through a massive glowing crescent moon and silent ash.",
                bgColor: 0x000205, fogColor: 0x000511, fogDensity: 0.015, bloomStrength: 1.8, bloomRadius: 1.5
            },
            brahmaloka: {
                title: "Brahmaloka", desc: "The realm of Brahma. A beautifully structured expanse of levitating golden architecture, ancient gears, and softly glowing Vedic mantras.",
                bgColor: 0x110a00, fogColor: 0x221100, fogDensity: 0.005, bloomStrength: 2.0, bloomRadius: 1.0
            },
            goloka: {
                title: "Goloka Vrindavan", desc: "Krishna's supreme pastoral paradise. Luminous emerald fields bathed in eternal twilight, filled with soft fireflies and floating divine energy.",
                bgColor: 0x021a05, fogColor: 0x052a0a, fogDensity: 0.01, bloomStrength: 1.4, bloomRadius: 1.2
            },
            dwaraka: {
                title: "Dwaraka", desc: "The Golden City rising from the sea. Towering abstract spires of pure gold reflecting the eternal sunset over the Arabian sea.",
                bgColor: 0x1a0500, fogColor: 0x220500, fogDensity: 0.008, bloomStrength: 2.2, bloomRadius: 0.8
            },
            kurukshetra: {
                title: "Kurukshetra", desc: "The aftermath of the great war. A desolate, rust-colored abstract landscape strewn with the lingering cosmic energy of unleashed Astras.",
                bgColor: 0x0a0100, fogColor: 0x1a0200, fogDensity: 0.012, bloomStrength: 2.5, bloomRadius: 0.5
            },
            ayodhya: {
                title: "Ayodhya", desc: "Ram's flawless kingdom. Gleaming white marble and gold abstract geometries surrounded by perfect, blossoming tranquil gardens.",
                bgColor: 0x0f1115, fogColor: 0x111622, fogDensity: 0.005, bloomStrength: 1.6, bloomRadius: 1.0
            },
            nagaloka: {
                title: "Nagaloka", desc: "The magnificent subterranean realm of the Nagas. Cavernous winding structures illuminated by massive glowing bioluminescent emerald crystals.",
                bgColor: 0x000a05, fogColor: 0x001105, fogDensity: 0.02, bloomStrength: 3.0, bloomRadius: 1.5
            },
            dandaka: {
                title: "Dandakaranya", desc: "The ancient, dense forest of exile. Heavy purple mist obscures massive cursed roots and eerie, floating spiritual anomalies.",
                bgColor: 0x050011, fogColor: 0x110022, fogDensity: 0.03, bloomStrength: 1.8, bloomRadius: 1.2
            },
            surya: {
                title: "Suryaloka", desc: "The realm of the Sun God. A blindingly radiant abstract chariot wheel composed of intense plasma and solar flares.",
                bgColor: 0x1a0200, fogColor: 0x220200, fogDensity: 0.005, bloomStrength: 3.5, bloomRadius: 1.5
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
            camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);

            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.0;
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            const renderScene = new THREE.RenderPass(scene, camera);
            bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 1.0, 0.1);
            composer = new THREE.EffectComposer(renderer);
            composer.addPass(renderScene);
            composer.addPass(bloomPass);

            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true; controls.dampingFactor = 0.03;
            controls.autoRotate = true; controls.autoRotateSpeed = 0.3;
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
                switchScene('vaikuntha');
            }, 1500);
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
                opacity: 0, y: 20, duration: 0.4, onComplete: () => {
                    titleEl.innerHTML = info.title;
                    applyCompactSceneLabelUI();
                    const colors = { vaikuntha: '#87CEEB', kailash: '#E0FFFF', brahmaloka: '#FFD700', goloka: '#90EE90', dwaraka: '#FF8C00', kurukshetra: '#B22222', ayodhya: '#FFFACD', nagaloka: '#00FA9A', dandaka: '#9370DB', surya: '#FF4500' };
                    titleEl.style.color = colors[sceneId];
                    gsap.to(titleEl, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
                }
            });
            gsap.to(descEl, {
                opacity: 0, duration: 0.4, onComplete: () => {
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
            gsap.to(bloomPass, { strength: config.bloomStrength, radius: config.bloomRadius, duration: 1.5 });

            gsap.to(renderer.domElement, {
                opacity: 0, duration: 0.5, onComplete: () => {
                    clearScene();
                    scene.background = new THREE.Color(config.bgColor);
                    scene.fog = new THREE.FogExp2(config.fogColor, config.fogDensity);

                    // Route to builders
                    if (sceneId === 'vaikuntha') buildVaikuntha();
                    if (sceneId === 'kailash') buildKailash();
                    if (sceneId === 'brahmaloka') buildBrahmaloka();
                    if (sceneId === 'goloka') buildGoloka();
                    if (sceneId === 'dwaraka') buildDwaraka();
                    if (sceneId === 'kurukshetra') buildKurukshetra();
                    if (sceneId === 'ayodhya') buildAyodhya();
                    if (sceneId === 'nagaloka') buildNagaloka();
                    if (sceneId === 'dandaka') buildDandaka();
                    if (sceneId === 'surya') buildSurya();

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

                    gsap.to(renderer.domElement, { opacity: 1, duration: 1.0 });
                }
            });

            // Dynamic Cam Setups
            let camOpts = { x: 0, y: 15, z: 60, tx: 0, ty: 5, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'kailash') camOpts = { x: 0, y: 30, z: 80, tx: 0, ty: 30, tz: 0, angle: Math.PI / 2.2 };
            if (sceneId === 'brahmaloka') camOpts = { x: 0, y: 40, z: 90, tx: 0, ty: 10, tz: 0, angle: Math.PI / 2.5 };
            if (sceneId === 'goloka') camOpts = { x: 0, y: 5, z: 40, tx: 0, ty: 5, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'dwaraka') camOpts = { x: 0, y: 20, z: 120, tx: 0, ty: 40, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'kurukshetra') camOpts = { x: 0, y: 15, z: 70, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2.1 };
            if (sceneId === 'ayodhya') camOpts = { x: 0, y: 10, z: 90, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2 };
            if (sceneId === 'nagaloka') camOpts = { x: 40, y: -20, z: 60, tx: 0, ty: -10, tz: 0, angle: Math.PI / 1.5 };
            if (sceneId === 'dandaka') camOpts = { x: 0, y: 10, z: 50, tx: 0, ty: 10, tz: 0, angle: Math.PI / 2.1 };
            if (sceneId === 'surya') camOpts = { x: 0, y: 0, z: 150, tx: 0, ty: 0, tz: 0, angle: Math.PI };

            controls.maxPolarAngle = camOpts.angle;
            if (!exploration || !exploration.isEnabled()) {
                controls.target.set(camOpts.tx, camOpts.ty, camOpts.tz);
                gsap.to(camera.position, { x: camOpts.x, y: camOpts.y, z: camOpts.z, duration: 2.5, ease: "power2.inOut" });
            }
        }

        // ==========================================
        // BUILDERS (10 Distinct High-Fantasy Genshin-Style Realms)
        // ==========================================

        function makeSoftParticles(colorStr, count, spread) {
            const pGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(count * 3);
            for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * spread;
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

            const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16;
            const ctx = canvas.getContext('2d');
            const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
            g.addColorStop(0, '#fff'); g.addColorStop(0.3, colorStr); g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g; ctx.fillRect(0, 0, 16, 16);

            const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 2, transparent: true, blending: THREE.AdditiveBlending, map: new THREE.CanvasTexture(canvas), depthWrite: false });
            const pts = new THREE.Points(pGeo, mat);
            scene.add(pts); activeElements.push(pts);
            return pts;
        }

        // 1. VAIKUNTHA
        function buildVaikuntha() {
            // Soft Ocean
            const geo = new THREE.PlaneGeometry(300, 300, 64, 64);
            const mat = new THREE.MeshPhysicalMaterial({ color: 0x011a33, emissive: 0x001133, transparent: true, opacity: 0.9, roughness: 0.1, transmission: 0.5 });
            const ocean = new THREE.Mesh(geo, mat);
            ocean.rotation.x = -Math.PI / 2;
            scene.add(ocean); activeElements.push(ocean);
            ocean.userData = { type: 'wave' };

            // Floating Golden Abstract Lotuses
            for (let i = 0; i < 20; i++) {
                const lGeo = new THREE.TorusGeometry(3, 0.2, 16, 6); // hexagonal petals
                const lMat = new THREE.MeshPhysicalMaterial({ color: 0xffd700, emissive: 0x885500, metalness: 1.0, roughness: 0.1 });
                const lotus = new THREE.Mesh(lGeo, lMat);
                lotus.position.set((Math.random() - 0.5) * 150, 1 + Math.random() * 5, (Math.random() - 0.5) * 150);
                lotus.rotation.x = Math.PI / 2;
                scene.add(lotus); activeElements.push(lotus);
                lotus.userData = { type: 'hover', baseY: lotus.position.y, phase: i };
            }

            const pts = makeSoftParticles('rgba(135,206,235,0.6)', 2000, 200);
            pts.userData = { type: 'dust' };
            scene.add(new THREE.AmbientLight(0x021122));
            const light = new THREE.PointLight(0x87CEEB, 2, 200); light.position.y = 20; scene.add(light); activeElements.push(light);
        }

        // 2. KAILASH
        function buildKailash() {
            // Jagged, abstract ice/rock mountains
            for (let i = 0; i < 15; i++) {
                const geo = new THREE.ConeGeometry(10 + Math.random() * 15, 50 + Math.random() * 80, 4);
                const pos = geo.attributes.position;
                for (let j = 0; j < pos.count; j++) { pos.setY(j, pos.getY(j) + (Math.random() - 0.5) * 5); } // organic
                geo.computeVertexNormals();
                const mat = new THREE.MeshStandardMaterial({ color: 0x0a1a3a, roughness: 0.8, metalness: 0.2, flatShading: true });
                const mt = new THREE.Mesh(geo, mat);
                mt.position.set((Math.random() - 0.5) * 150, 0, (Math.random() - 0.5) * 100 - 50);
                scene.add(mt); activeElements.push(mt);
            }

            // Massive Crescent Moon behind
            const mGeo = new THREE.TorusGeometry(80, 2, 16, 100, Math.PI);
            const mMat = new THREE.MeshBasicMaterial({ color: 0xe0ffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
            const moon = new THREE.Mesh(mGeo, mMat);
            moon.position.set(0, 50, -100);
            scene.add(moon); activeElements.push(moon);

            const pts = makeSoftParticles('rgba(255,255,255,0.4)', 3000, 200);
            pts.userData = { type: 'snow' };
            scene.add(new THREE.AmbientLight(0x000211));
            const light = new THREE.DirectionalLight(0xe0ffff, 2.0); light.position.set(0, 50, -50); scene.add(light); activeElements.push(light);
        }

        // 3. BRAHMALOKA
        function buildBrahmaloka() {
            // Golden geometric architectural rings and platforms
            for (let i = 0; i < 6; i++) {
                const geo = new THREE.TorusGeometry(20 + i * 15, 1, 4, 64);
                const mat = new THREE.MeshPhysicalMaterial({ color: 0xffd700, roughness: 0.2, metalness: 1.0, emissive: 0x443300 });
                const ring = new THREE.Mesh(geo, mat);
                ring.rotation.x = Math.PI / 2;
                ring.position.y = (Math.random() - 0.5) * 20;
                scene.add(ring); activeElements.push(ring);
                ring.userData = { type: 'rotate', speed: (i % 2 == 0 ? 1 : -1) * 0.002 };
            }

            // Floating glowing cubes (Vedas knowledge abstractions)
            for (let i = 0; i < 50; i++) {
                const bGeo = new THREE.BoxGeometry(2, 2, 2);
                const bMat = new THREE.MeshBasicMaterial({ color: 0xffeedd, wireframe: true, transparent: true, opacity: 0.6 });
                const box = new THREE.Mesh(bGeo, bMat);
                box.position.set((Math.random() - 0.5) * 150, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 150);
                scene.add(box); activeElements.push(box);
                box.userData = { type: 'hover', baseY: box.position.y, phase: i, rotSpeed: 0.01 };
            }

            scene.add(new THREE.AmbientLight(0x221100));
            const light = new THREE.PointLight(0xffd700, 3, 200); scene.add(light); activeElements.push(light);
        }

        // 4. GOLOKA
        function buildGoloka() {
            const geo = new THREE.PlaneGeometry(300, 300, 32, 32);
            const pos = geo.attributes.position;
            for (let j = 0; j < pos.count; j++) {
                const x = pos.getX(j); const y = pos.getY(j);
                pos.setZ(j, Math.sin(x * 0.05) * 4 + Math.cos(y * 0.05) * 4); // soft grassy hills
            }
            geo.computeVertexNormals();
            const mat = new THREE.MeshStandardMaterial({ color: 0x054411, roughness: 1.0, flatShading: true });
            const ground = new THREE.Mesh(geo, mat);
            ground.rotation.x = -Math.PI / 2;
            scene.add(ground); activeElements.push(ground);

            // Abstract Kadamba Trees (soft glowing spheres on thin trunks)
            for (let i = 0; i < 25; i++) {
                const g = new THREE.Group();
                const tGeo = new THREE.CylinderGeometry(0.2, 0.4, 20);
                const tMat = new THREE.MeshStandardMaterial({ color: 0x221100 });
                const trunk = new THREE.Mesh(tGeo, tMat);
                trunk.position.y = 10; g.add(trunk);

                const cGeo = new THREE.SphereGeometry(6, 16, 16);
                const cMat = new THREE.MeshPhysicalMaterial({ color: 0x22ff55, transparent: true, opacity: 0.4, transmission: 1.0 });
                const canopy = new THREE.Mesh(cGeo, cMat);
                canopy.position.y = 20; g.add(canopy);

                g.position.set((Math.random() - 0.5) * 200, 0, (Math.random() - 0.5) * 200);
                scene.add(g); activeElements.push(g);
            }

            const pts = makeSoftParticles('rgba(144,238,144,0.8)', 2000, 200);
            pts.userData = { type: 'fireflies' };
            scene.add(new THREE.AmbientLight(0x021a05));
            const light = new THREE.DirectionalLight(0xaaffaa, 1.5); light.position.set(50, 50, 0); scene.add(light); activeElements.push(light);
        }

        // 5. DWARAKA
        function buildDwaraka() {
            const geo = new THREE.PlaneGeometry(400, 400, 64, 64);
            const mat = new THREE.MeshPhysicalMaterial({ color: 0x051a22, roughness: 0.1, transmission: 0.8, clearcoat: 1.0 });
            const ocean = new THREE.Mesh(geo, mat); ocean.rotation.x = -Math.PI / 2;
            scene.add(ocean); activeElements.push(ocean); ocean.userData = { type: 'wave' };

            // Massive Golden Spires rising from water
            for (let i = 0; i < 30; i++) {
                const sGeo = new THREE.BoxGeometry(5 + Math.random() * 10, 20 + Math.random() * 80, 5 + Math.random() * 10);
                const sMat = new THREE.MeshPhysicalMaterial({ color: 0xffa500, metalness: 0.9, roughness: 0.2, emissive: 0x331100 });
                const spire = new THREE.Mesh(sGeo, sMat);
                spire.position.set((Math.random() - 0.5) * 150, Math.random() * 20, (Math.random() - 0.5) * 150);
                scene.add(spire); activeElements.push(spire);
            }

            const sunset = new THREE.DirectionalLight(0xff4500, 3.0); sunset.position.set(0, 20, -200);
            scene.add(sunset); activeElements.push(sunset);
            scene.add(new THREE.AmbientLight(0x220500));
        }

        // 6. KURUKSHETRA
        function buildKurukshetra() {
            const geo = new THREE.PlaneGeometry(300, 300, 32, 32);
            const pos = geo.attributes.position;
            for (let j = 0; j < pos.count; j++) pos.setZ(j, (Math.random() - 0.5) * 3);
            geo.computeVertexNormals();
            const mat = new THREE.MeshStandardMaterial({ color: 0x2a0500, roughness: 1.0 });
            const ground = new THREE.Mesh(geo, mat); ground.rotation.x = -Math.PI / 2;
            scene.add(ground); activeElements.push(ground);

            // Broken Abstract Weapons (Glowing red/gold cylinders embedded in earth)
            for (let i = 0; i < 40; i++) {
                const wGeo = new THREE.CylinderGeometry(0.5, 0.5, 10 + Math.random() * 20);
                const wMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff0000, emissiveIntensity: Math.random() * 0.5 });
                const weapon = new THREE.Mesh(wGeo, wMat);
                weapon.position.set((Math.random() - 0.5) * 150, Math.random() * 5, (Math.random() - 0.5) * 150);
                weapon.rotation.z = (Math.random() - 0.5) * Math.PI;
                weapon.rotation.x = (Math.random() - 0.5) * Math.PI;
                scene.add(weapon); activeElements.push(weapon);
            }

            const pts = makeSoftParticles('rgba(255,50,0,0.5)', 3000, 200);
            pts.userData = { type: 'ash' };
            scene.add(new THREE.AmbientLight(0x1a0200));
            const light = new THREE.PointLight(0xff2200, 2, 200); light.position.y = 20; scene.add(light); activeElements.push(light);
        }

        // 7. AYODHYA
        function buildAyodhya() {
            // White marble abstract flat platforms perfectly arranged
            for (let i = 0; i < 10; i++) {
                const geo = new THREE.CylinderGeometry(20 + i * 10, 20 + i * 10, 2, 8);
                const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, clearcoat: 1.0 });
                const plat = new THREE.Mesh(geo, mat);
                plat.position.y = -i * 2;
                scene.add(plat); activeElements.push(plat);
            }

            // Golden pillars
            for (let j = 0; j < 8; j++) {
                const angle = (j / 8) * Math.PI * 2;
                const pGeo = new THREE.CylinderGeometry(2, 2, 60);
                const pMat = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.8, roughness: 0.2 });
                const pillar = new THREE.Mesh(pGeo, pMat);
                pillar.position.set(Math.cos(angle) * 40, 30, Math.sin(angle) * 40);
                scene.add(pillar); activeElements.push(pillar);
            }

            const pts = makeSoftParticles('rgba(255,250,205,0.7)', 1500, 150);
            pts.userData = { type: 'dust' };
            scene.add(new THREE.AmbientLight(0x0f1115));
            const light = new THREE.DirectionalLight(0xfff8dc, 2.0); light.position.set(50, 100, 50); scene.add(light); activeElements.push(light);
        }

        // 8. NAGALOKA
        function buildNagaloka() {
            // Serpentine winding tunnel structure (abstract)
            const points = [];
            for (let i = 0; i < 100; i++) {
                points.push(new THREE.Vector3(Math.sin(i * 0.1) * 30, i * 2 - 50, Math.cos(i * 0.15) * 30));
            }
            const curve = new THREE.CatmullRomCurve3(points);
            const geo = new THREE.TubeGeometry(curve, 100, 20, 16, false);
            const mat = new THREE.MeshStandardMaterial({ color: 0x051a11, roughness: 0.8, side: THREE.BackSide });
            const tunnel = new THREE.Mesh(geo, mat);
            scene.add(tunnel); activeElements.push(tunnel);

            // Giant glowing emerald crystals embedded inside
            for (let i = 0; i < 30; i++) {
                const cGeo = new THREE.OctahedronGeometry(3 + Math.random() * 5, 0);
                const cMat = new THREE.MeshPhysicalMaterial({ color: 0x00fa9a, emissive: 0x00aa55, emissiveIntensity: 0.6, transparent: true, opacity: 0.8 });
                const crystal = new THREE.Mesh(cGeo, cMat);
                crystal.position.set(Math.sin(i * 3.3) * 15, i * 6 - 50, Math.cos(i * 5) * 15);
                crystal.rotation.set(Math.random(), Math.random(), Math.random());
                scene.add(crystal); activeElements.push(crystal);
            }

            scene.add(new THREE.AmbientLight(0x001105));
            const light = new THREE.PointLight(0x00fa9a, 3, 100); scene.add(light); activeElements.push(light);
            light.userData = { type: 'mindLight' }; // reuse floating logic
        }

        // 9. DANDAKARANYA
        function buildDandaka() {
            // Cursed dark forest elements
            for (let i = 0; i < 30; i++) {
                const points = [];
                for (let y = 0; y < 50; y += 5) points.push(new THREE.Vector3((Math.random() - 0.5) * 5 + Math.sin(y * 0.2) * 5, y, (Math.random() - 0.5) * 5 + Math.cos(y * 0.2) * 5));
                const curve = new THREE.CatmullRomCurve3(points);
                const rGeo = new THREE.TubeGeometry(curve, 32, 1 + Math.random() * 2, 8, false);
                const rMat = new THREE.MeshStandardMaterial({ color: 0x0a0515, roughness: 1.0 });
                const root = new THREE.Mesh(rGeo, rMat);
                root.position.set((Math.random() - 0.5) * 150, -10, (Math.random() - 0.5) * 150);
                if (Math.random() > 0.5) root.rotation.x = Math.PI / 2; // lay some on ground
                scene.add(root); activeElements.push(root);
            }

            // Floating purple will-o-wisps
            for (let i = 0; i < 20; i++) {
                const wGeo = new THREE.SphereGeometry(1.5, 16, 16);
                const wMat = new THREE.MeshBasicMaterial({ color: 0x9370db, transparent: true, opacity: 0.8 });
                const wisp = new THREE.Mesh(wGeo, wMat);
                wisp.position.set((Math.random() - 0.5) * 150, Math.random() * 30, (Math.random() - 0.5) * 150);
                scene.add(wisp); activeElements.push(wisp);
                wisp.userData = { type: 'hover', baseY: wisp.position.y, phase: i, rotSpeed: 0 };
            }

            scene.add(new THREE.AmbientLight(0x110022));
            const fogLight = new THREE.DirectionalLight(0x4b0082, 2.0); fogLight.position.set(0, 50, 50); scene.add(fogLight); activeElements.push(fogLight);
        }

        // 10. SURYA
        function buildSurya() {
            // Massive Solar Chariot Wheel (Abstract)
            const wGroup = new THREE.Group();

            const rimGeo = new THREE.TorusGeometry(30, 2, 32, 100);
            const rimMat = new THREE.MeshPhysicalMaterial({ color: 0xff4500, emissive: 0xff2200, emissiveIntensity: 1.0, wireframe: true });
            wGroup.add(new THREE.Mesh(rimGeo, rimMat));

            for (let i = 0; i < 12; i++) {
                const angle = (i / 12) * Math.PI * 2;
                const spokeGeo = new THREE.CylinderGeometry(0.5, 0.5, 60);
                const spoke = new THREE.Mesh(spokeGeo, rimMat);
                spoke.rotation.z = angle;
                wGroup.add(spoke);
            }

            // Central blinding sun
            const sGeo = new THREE.SphereGeometry(10, 32, 32);
            const sMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
            wGroup.add(new THREE.Mesh(sGeo, sMat));

            scene.add(wGroup); activeElements.push(wGroup);
            wGroup.userData = { type: 'rotate', speed: 0.01 };

            // Solar flares
            const pts = makeSoftParticles('rgba(255,100,0,0.8)', 5000, 150);
            pts.userData = { type: 'flares' };

            scene.add(new THREE.AmbientLight(0x220200));
            const light = new THREE.PointLight(0xffffff, 5, 500); scene.add(light); activeElements.push(light);
        }

        // ==========================================
        // ANIMATION LOOP
        // ==========================================
        function animate() {
            requestAnimationFrame(animate);
            time += 0.012;

            activeElements.forEach(el => {
                const u = el.userData;
                if (!u || !u.type) return;

                if (u.type === 'hover') {
                    el.position.y = u.baseY + Math.sin(time * 2 + u.phase) * 2;
                    if (u.rotSpeed) { el.rotation.y += u.rotSpeed; el.rotation.x += u.rotSpeed * 0.5; }
                }
                if (u.type === 'rotate') { el.rotation.y += u.speed; el.rotation.z += u.speed * 0.5; }
                if (u.type === 'wave') {
                    const pos = el.geometry.attributes.position;
                    for (let i = 0; i < pos.count; i++) {
                        const x = pos.getX(i); const y = pos.getY(i);
                        pos.setZ(i, Math.sin(x * 0.05 + time) * 3 + Math.cos(y * 0.05 + time) * 3);
                    }
                    pos.needsUpdate = true;
                }
                if (u.type === 'dust' || u.type === 'snow' || u.type === 'ash') {
                    const multi = u.type === 'snow' ? -1 : 1;
                    const pos = el.geometry.attributes.position.array;
                    for (let i = 0; i < pos.length; i += 3) {
                        pos[i + 1] += (0.1) * multi;
                        pos[i] += Math.sin(time + pos[i + 1] * 0.1) * 0.05;
                        if (u.type === 'snow' && pos[i + 1] < -100) pos[i + 1] = 100;
                        if (u.type !== 'snow' && pos[i + 1] > 100) pos[i + 1] = -100;
                    }
                    el.geometry.attributes.position.needsUpdate = true;
                }
                if (u.type === 'fireflies') {
                    const pos = el.geometry.attributes.position.array;
                    for (let i = 0; i < pos.length; i += 3) {
                        pos[i] += Math.sin(time * 0.5 + pos[i + 1]) * 0.1;
                        pos[i + 1] += Math.sin(time * 0.2 + pos[i]) * 0.05;
                        pos[i + 2] += Math.cos(time * 0.3 + pos[i + 1]) * 0.1;
                    }
                    el.geometry.attributes.position.needsUpdate = true;
                }
                if (u.type === 'flares') {
                    const pos = el.geometry.attributes.position.array;
                    for (let i = 0; i < pos.length; i += 3) {
                        pos[i] *= 1.01; pos[i + 1] *= 1.01; pos[i + 2] *= 1.01; // expand outward
                        if (Math.abs(pos[i]) > 200 || Math.abs(pos[i + 1]) > 200) {
                            pos[i] = (Math.random() - 0.5) * 20; pos[i + 1] = (Math.random() - 0.5) * 20; pos[i + 2] = (Math.random() - 0.5) * 20;
                        }
                    }
                    el.geometry.attributes.position.needsUpdate = true;
                }
                if (u.type === 'mindLight') {
                    el.position.set(Math.sin(time) * 40, Math.cos(time * 0.5) * 20 - 20, Math.sin(time * 0.8) * 40);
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
