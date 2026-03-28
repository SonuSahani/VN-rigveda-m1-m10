(function () {
'use strict';

let scene, camera, renderer, composer, bloomPass, controls;
        let activeElements = []; // Store elements to clean up when switching
        let time = 0;
        let currentSceneId = 'varuna';
        let animationFrameId;
        let exploration = null;

        const SCENES = {
            varuna: {
                title: "Varuna's Cosmic Ocean",
                desc: "The boundless waters of Ṛta, where stars are born and truth flows eternal.",
                bgColor: 0x020a15,
                fogColor: 0x020a15,
                fogDensity: 0.015,
                bloomStrength: 1.5,
                bloomThreshold: 0.2
            },
            agni: {
                title: "Agni's Eternal Flame",
                desc: "The sacred hearth of the universe. The fire that consumes and purifies all.",
                bgColor: 0x1a0500,
                fogColor: 0x1a0500,
                fogDensity: 0.012,
                bloomStrength: 2.2,
                bloomThreshold: 0.1
            },
            indra: {
                title: "Indra's Thunder Court",
                desc: "The storm realm of Svarga. Golden lightning strikes the dark clouds of Vritra.",
                bgColor: 0x0a0a10,
                fogColor: 0x0a0a10,
                fogDensity: 0.008,
                bloomStrength: 1.8,
                bloomThreshold: 0.15
            },
            void: {
                title: "The Nasadiya Void",
                desc: "\"There was neither non-existence nor existence then...\" The space before creation.",
                bgColor: 0x000000,
                fogColor: 0x000000,
                fogDensity: 0.005,
                bloomStrength: 2.5,
                bloomThreshold: 0.1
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
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.2;
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            // Post Processing
            const renderScene = new THREE.RenderPass(scene, camera);
            bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);

            composer = new THREE.EffectComposer(renderer);
            composer.addPass(renderScene);
            composer.addPass(bloomPass);

            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.maxPolarAngle = Math.PI / 1.5;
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

            // Hide loading
            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
                switchScene('varuna');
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
            const _activeBtn = document.querySelector('[data-theme="' + sceneId + '"]');
            if (_activeBtn) _activeBtn.classList.add('active');

            const info = SCENES[sceneId];
            const titleEl = document.getElementById('sceneTitle');
            const descEl = document.getElementById('sceneDesc');

            gsap.to(titleEl, {
                opacity: 0, y: 20, duration: 0.3, onComplete: () => {
                    titleEl.innerHTML = info.title;
                    applyCompactSceneLabelUI();
                    if (sceneId === 'varuna') titleEl.style.color = '#87CEEB';
                    if (sceneId === 'agni') titleEl.style.color = '#FF8C42';
                    if (sceneId === 'indra') titleEl.style.color = '#D4AF37';
                    if (sceneId === 'void') titleEl.style.color = '#FFFFFF';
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

            gsap.to(scene.fog, { density: config.fogDensity, duration: 2 });
            gsap.to(bloomPass, { strength: config.bloomStrength, threshold: config.bloomThreshold, duration: 2 });

            let camOpts = { x: 0, y: 15, z: 45, tx: 0, ty: 5, tz: 0, angle: Math.PI / 1.5 };
            if (sceneId === 'agni') camOpts = { x: 0, y: 5, z: 35, tx: 0, ty: 5, tz: 0, angle: Math.PI / 1.5 };
            if (sceneId === 'indra') camOpts = { x: 0, y: 20, z: 55, tx: 0, ty: 5, tz: 0, angle: Math.PI / 1.5 };
            if (sceneId === 'void') camOpts = { x: 0, y: 0, z: 30, tx: 0, ty: 0, tz: 0, angle: Math.PI / 1.5 };

            // Fade to black, rebuild, fade in
            gsap.to(renderer.domElement, {
                opacity: 0, duration: 0.5, onComplete: () => {
                    clearScene();
                    scene.background = new THREE.Color(config.bgColor);
                    scene.fog = new THREE.FogExp2(config.fogColor, config.fogDensity);

                    if (sceneId === 'varuna') buildVaruna();
                    if (sceneId === 'agni') buildAgni();
                    if (sceneId === 'indra') buildIndra();
                    if (sceneId === 'void') buildVoid();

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

                    gsap.to(renderer.domElement, { opacity: 1, duration: 1 });
                }
            });

            controls.maxPolarAngle = camOpts.angle;
            if (!exploration || !exploration.isEnabled()) {
                gsap.to(camera.position, { x: camOpts.x, y: camOpts.y, z: camOpts.z, duration: 2.5, ease: "power2.inOut" });
                gsap.to(controls.target, { x: camOpts.tx, y: camOpts.ty, z: camOpts.tz, duration: 2.5, ease: "power2.inOut" });
            }
        }

        // ==========================================
        // SCENE BUILDERS
        // ==========================================

        function buildVaruna() {
            // Cosmic Ocean Waves
            const geo = new THREE.PlaneGeometry(200, 200, 64, 64);
            const mat = new THREE.MeshStandardMaterial({
                color: 0x051530, roughness: 0.05, metalness: 0.9, wireframe: false,
                emissive: 0x001133, emissiveIntensity: 0.5, transparent: true, opacity: 0.9
            });
            const ocean = new THREE.Mesh(geo, mat);
            ocean.rotation.x = -Math.PI / 2;
            ocean.position.y = -5;
            scene.add(ocean);
            activeElements.push(ocean);
            ocean.userData = { type: 'ocean' };

            // Stars / Droplets
            const pGeo = new THREE.BufferGeometry();
            const pCount = 2000;
            const pos = new Float32Array(pCount * 3);
            for (let i = 0; i < pCount * 3; i += 3) {
                pos[i] = (Math.random() - 0.5) * 150;
                pos[i + 1] = Math.random() * 50;
                pos[i + 2] = (Math.random() - 0.5) * 150;
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0x87CEEB, size: 0.2, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
            const particles = new THREE.Points(pGeo, pMat);
            scene.add(particles);
            activeElements.push(particles);
            particles.userData = { type: 'rain' };

            // Light
            const light = new THREE.PointLight(0x87CEEB, 2, 100);
            light.position.set(0, 20, 0);
            scene.add(light);
            activeElements.push(light);
            scene.add(new THREE.AmbientLight(0x020a15));
        }

        function buildAgni() {
            // Eternal Hearth Ground
            const geo = new THREE.PlaneGeometry(100, 100);
            const mat = new THREE.MeshStandardMaterial({ color: 0x110500, roughness: 0.9 });
            const ground = new THREE.Mesh(geo, mat);
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -2;
            scene.add(ground);
            activeElements.push(ground);

            // Fire Particles (Huge ember storm)
            const pGeo = new THREE.BufferGeometry();
            const pCount = 3000;
            const pos = new Float32Array(pCount * 3);
            const colors = new Float32Array(pCount * 3);
            for (let i = 0; i < pCount * 3; i += 3) {
                pos[i] = (Math.random() - 0.5) * 60;
                pos[i + 1] = (Math.random() - 0.5) * 40;
                pos[i + 2] = (Math.random() - 0.5) * 60;

                const c = Math.random();
                if (c > 0.6) { colors[i] = 1; colors[i + 1] = 0.3; colors[i + 2] = 0; } // Red/Orange
                else if (c > 0.3) { colors[i] = 1; colors[i + 1] = 0.6; colors[i + 2] = 0; } // Orange
                else { colors[i] = 1; colors[i + 1] = 0.9; colors[i + 2] = 0.2; } // Yellow
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            const pMat = new THREE.PointsMaterial({ size: 0.3, vertexColors: true, blending: THREE.AdditiveBlending, transparent: true });
            const fire = new THREE.Points(pGeo, pMat);
            scene.add(fire);
            activeElements.push(fire);
            fire.userData = { type: 'fire' };

            // Center massive flame core
            const coreGeo = new THREE.SphereGeometry(3, 32, 32);
            const coreMat = new THREE.MeshBasicMaterial({ color: 0xFF5500, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
            const core = new THREE.Mesh(coreGeo, coreMat);
            core.position.y = 5;
            scene.add(core);
            activeElements.push(core);
            core.userData = { type: 'core' };

            const light = new THREE.PointLight(0xFF4400, 3, 100);
            light.position.set(0, 5, 0);
            scene.add(light);
            activeElements.push(light);
        }

        function buildIndra() {
            // Thunder Clouds (Boxes acting as massive geometric clouds)
            for (let i = 0; i < 20; i++) {
                const w = 15 + Math.random() * 20;
                const h = 5 + Math.random() * 10;
                const geo = new THREE.BoxGeometry(w, h, w);
                const mat = new THREE.MeshStandardMaterial({
                    color: 0x111115, roughness: 1, metalness: 0.1,
                    emissive: 0x050510
                });
                const cloud = new THREE.Mesh(geo, mat);
                cloud.position.set(
                    (Math.random() - 0.5) * 100,
                    (Math.random() - 0.5) * 30,
                    (Math.random() - 0.5) * 100
                );
                scene.add(cloud);
                activeElements.push(cloud);
                cloud.userData = { type: 'cloud', rSpeed: (Math.random() - 0.5) * 0.002 };
            }

            // Vajra / Lightning Core
            const coreGeo = new THREE.OctahedronGeometry(4, 0);
            const coreMat = new THREE.MeshStandardMaterial({ color: 0xFFD700, emissive: 0xFFD700, emissiveIntensity: 1, wireframe: true });
            const core = new THREE.Mesh(coreGeo, coreMat);
            core.position.y = 10;
            scene.add(core);
            activeElements.push(core);
            core.userData = { type: 'vajra' };

            const light = new THREE.PointLight(0xD4AF37, 2, 100);
            light.position.set(0, 10, 0);
            scene.add(light);
            activeElements.push(light);

            // Ambient Lightning
            const lightning = new THREE.DirectionalLight(0xE0FFFF, 0);
            lightning.position.set(0, 50, 0);
            scene.add(lightning);
            activeElements.push(lightning);
            lightning.userData = { type: 'lightning' };
        }

        function buildVoid() {
            // Massive Geometric Rings
            for (let i = 1; i <= 15; i++) {
                const geo = new THREE.TorusGeometry(i * 3, 0.05, 16, 100);
                const mat = new THREE.MeshBasicMaterial({
                    color: 0xFFFFFF, transparent: true, opacity: 0.1 + (15 - i) * 0.02,
                    blending: THREE.AdditiveBlending
                });
                const ring = new THREE.Mesh(geo, mat);
                ring.rotation.x = Math.PI / 2;
                scene.add(ring);
                activeElements.push(ring);
                ring.userData = { type: 'voidRing', speed: 0.001 * i * (i % 2 == 0 ? 1 : -1) };
            }

            // Central Singularity
            const coreGeo = new THREE.SphereGeometry(1, 32, 32);
            const coreMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
            const core = new THREE.Mesh(coreGeo, coreMat);
            scene.add(core);
            activeElements.push(core);
            core.userData = { type: 'singularity' };

            // Stardust
            const pGeo = new THREE.BufferGeometry();
            const pCount = 5000;
            const pos = new Float32Array(pCount * 3);
            for (let i = 0; i < pCount * 3; i += 3) {
                const radius = 2 + Math.random() * 80;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos((Math.random() * 2) - 1);
                pos[i] = radius * Math.sin(phi) * Math.cos(theta);
                pos[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
                pos[i + 2] = radius * Math.cos(phi);
            }
            pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            const pMat = new THREE.PointsMaterial({ color: 0xFFFFFF, size: 0.1, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending });
            const stars = new THREE.Points(pGeo, pMat);
            scene.add(stars);
            activeElements.push(stars);
            stars.userData = { type: 'stars' };
        }

        // ==========================================
        // ANIMATION LOOP
        // ==========================================

        function animate() {
            animationFrameId = requestAnimationFrame(animate);
            time += 0.01;

            scene.rotation.y += 0.0005;

            activeElements.forEach(el => {
                const u = el.userData;
                if (!u || !u.type) return;

                if (currentSceneId === 'varuna') {
                    if (u.type === 'ocean') {
                        const pos = el.geometry.attributes.position;
                        for (let i = 0; i < pos.count; i++) {
                            const x = pos.getX(i);
                            const y = pos.getY(i);
                            // Sine wave rippling
                            pos.setZ(i, Math.sin(x * 0.2 + time * 2) * Math.cos(y * 0.2 + time) * 1.5);
                        }
                        pos.needsUpdate = true;
                    }
                    if (u.type === 'rain') {
                        el.rotation.y += 0.001;
                    }
                }

                if (currentSceneId === 'agni') {
                    if (u.type === 'fire') {
                        const pos = el.geometry.attributes.position;
                        for (let i = 0; i < pos.count * 3; i += 3) {
                            pos.array[i + 1] += 0.1 + Math.random() * 0.1; // rise up
                            pos.array[i] += Math.sin(time + pos.array[i + 1] * 0.1) * 0.05; // wiggle x
                            if (pos.array[i + 1] > 30) pos.array[i + 1] = -10; // wrap
                        }
                        pos.needsUpdate = true;
                    }
                    if (u.type === 'core') {
                        const scale = 1 + Math.sin(time * 5) * 0.1 + Math.random() * 0.05;
                        el.scale.set(scale, scale, scale);
                    }
                }

                if (currentSceneId === 'indra') {
                    if (u.type === 'cloud') {
                        el.rotation.y += u.rSpeed;
                        el.position.y += Math.sin(time + el.position.x) * 0.02;
                    }
                    if (u.type === 'vajra') {
                        el.rotation.x += 0.01;
                        el.rotation.y += 0.02;
                    }
                    if (u.type === 'lightning') {
                        // Flash lightning randomly
                        if (Math.random() > 0.98) {
                            el.intensity = 5 + Math.random() * 10;
                            scene.background = new THREE.Color(0x333344);
                        } else {
                            el.intensity = Math.max(0, el.intensity - 0.5);
                            if (el.intensity <= 0) scene.background = new THREE.Color(0x0a0a10);
                        }
                    }
                }

                if (currentSceneId === 'void') {
                    if (u.type === 'voidRing') {
                        el.rotation.z += u.speed;
                        el.scale.setScalar(1 + Math.sin(time + u.speed * 1000) * 0.02);
                    }
                    if (u.type === 'singularity') {
                        const s = 1 + Math.sin(time * 2) * 0.2;
                        el.scale.set(s, s, s);
                    }
                    if (u.type === 'stars') {
                        el.rotation.y += 0.0005;
                        el.rotation.x += 0.0002;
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
