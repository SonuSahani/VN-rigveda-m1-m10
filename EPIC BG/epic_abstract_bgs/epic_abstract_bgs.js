(function () {
    'use strict';

    let scene, camera, renderer, composer, bloomPass, controls;
    let activeElements = [];
    let time = 0;
    let currentSceneId = 'padma';
    let exploration = null;

    const SCENES = {
        padma: {
            title: "Padma",
            desc: "The Cosmic Lotus. A graceful, infinitely unfolding abstract flower composed entirely of soft, glowing pink and gold light.",
            bgColor: 0x0a0508, fogColor: 0x150510, fogDensity: 0.005,
            bloomStrength: 1.5, bloomRadius: 1.2, bloomThreshold: 0.1
        },
        samsara: {
            title: "Samsara",
            desc: "The Gentle Cycle. Slowly rotating, massive translucent rings of deep blue and silver water drifting through an eternal sky.",
            bgColor: 0x020a15, fogColor: 0x051525, fogDensity: 0.003,
            bloomStrength: 1.2, bloomRadius: 1.5, bloomThreshold: 0.2
        },
        nada: {
            title: "Nada",
            desc: "Divine Resonance. Elegant ribbons of smooth violet and magenta energy undulating gracefully through absolute darkness.",
            bgColor: 0x050011, fogColor: 0x0a0022, fogDensity: 0.008,
            bloomStrength: 1.8, bloomRadius: 1.0, bloomThreshold: 0.15
        },
        prana: {
            title: "Prana",
            desc: "The Breath of Life. Thousands of soft, glowing teal and jade motes flowing lazily along invisible, harmonious cosmic currents.",
            bgColor: 0x00110a, fogColor: 0x051a11, fogDensity: 0.006,
            bloomStrength: 1.4, bloomRadius: 1.0, bloomThreshold: 0.1
        },
        sutra: {
            title: "Sutra",
            desc: "The Weave of Fate. Smooth, intersecting golden threads forming a vast, beautifully complex macro-structure of destiny.",
            bgColor: 0x110d00, fogColor: 0x1a1505, fogDensity: 0.004,
            bloomStrength: 1.6, bloomRadius: 1.2, bloomThreshold: 0.2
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

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance", alpha: false });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // optimize
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.0;
        document.getElementById('canvas-container').appendChild(renderer.domElement);

        const renderScene = new THREE.RenderPass(scene, camera);
        // Large radius, soft threshold for that Genshin smooth glow
        bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 1.0, 0.1);
        composer = new THREE.EffectComposer(renderer);
        composer.addPass(renderScene);
        composer.addPass(bloomPass);

        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.03; // much smoother, slower damping
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.5; // very slow cinematic rotation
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

        document.querySelectorAll('.scene-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const theme = btn.getAttribute('data-theme');
                if (theme) switchScene(theme);
            });
        });

        setTimeout(function () {
            document.getElementById('loading').classList.add('hidden');
            switchScene('padma');
        }, 1500);

        animate();
    }

    function clearScene() {
        activeElements.forEach(function (el) {
            scene.remove(el);
            if (el.geometry) el.geometry.dispose();
            if (el.material) {
                if (Array.isArray(el.material)) el.material.forEach(function (m) { m.dispose(); });
                else el.material.dispose();
            }
        });
        activeElements = [];
    }

    function updateUI(sceneId) {
        applyCompactSceneLabelUI();
        document.querySelectorAll('.scene-btn').forEach(function (b) { b.classList.remove('active'); });
        document.querySelector('[data-theme="' + sceneId + '"]').classList.add('active');

        const info = SCENES[sceneId];
        const titleEl = document.getElementById('sceneTitle');
        const descEl = document.getElementById('sceneDesc');

        gsap.to(titleEl, {
            opacity: 0, y: 20, duration: 0.5, ease: "power2.in", onComplete: function () {
                titleEl.innerHTML = info.title;
                applyCompactSceneLabelUI();
                if (sceneId === 'padma') titleEl.style.color = '#FFE4E1';
                if (sceneId === 'samsara') titleEl.style.color = '#E0FFFF';
                if (sceneId === 'nada') titleEl.style.color = '#D8BFD8';
                if (sceneId === 'prana') titleEl.style.color = '#E0FFF0';
                if (sceneId === 'sutra') titleEl.style.color = '#FFFACD';

                gsap.to(titleEl, { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" });
            }
        });

        gsap.to(descEl, {
            opacity: 0, duration: 0.5, ease: "power2.in", onComplete: function () {
                descEl.innerHTML = info.desc;
                applyCompactSceneLabelUI();
                gsap.to(descEl, { opacity: 1, duration: 1.2, delay: 0.2, ease: "power2.out" });
            }
        });
    }

    function switchScene(sceneId) {
        currentSceneId = sceneId;
        const config = SCENES[sceneId];
        updateUI(sceneId);

        gsap.to(scene.fog, { density: config.fogDensity, duration: 2 });
        gsap.to(bloomPass, { strength: config.bloomStrength, radius: config.bloomRadius, threshold: config.bloomThreshold, duration: 2 });

        gsap.to(renderer.domElement, {
            opacity: 0, duration: 0.8, ease: "power2.inOut", onComplete: function () {
                clearScene();
                scene.background = new THREE.Color(config.bgColor);
                scene.fog = new THREE.FogExp2(config.fogColor, config.fogDensity);

                if (sceneId === 'padma') buildPadma();
                if (sceneId === 'samsara') buildSamsara();
                if (sceneId === 'nada') buildNada();
                if (sceneId === 'prana') buildPrana();
                if (sceneId === 'sutra') buildSutra();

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

                gsap.to(renderer.domElement, { opacity: 1, duration: 1.5, ease: "power2.inOut" });
            }
        });

        // Very soft, far away cinematic angles
        let camOpts = { x: 0, y: 20, z: 60, tx: 0, ty: 5, tz: 0, angle: Math.PI / 2 };
        if (sceneId === 'samsara') camOpts = { x: 0, y: 30, z: 120, tx: 0, ty: 10, tz: 0, angle: Math.PI / 2.2 };
        if (sceneId === 'nada') camOpts = { x: 40, y: 20, z: 80, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2 };
        if (sceneId === 'prana') camOpts = { x: 0, y: 10, z: 50, tx: 0, ty: 0, tz: 0, angle: Math.PI / 1.8 };
        if (sceneId === 'sutra') camOpts = { x: 0, y: 50, z: 100, tx: 0, ty: 0, tz: 0, angle: Math.PI / 2.5 };

        controls.maxPolarAngle = camOpts.angle;
        if (!exploration || !exploration.isEnabled()) {
            controls.target.set(camOpts.tx, camOpts.ty, camOpts.tz);
            gsap.to(camera.position, { x: camOpts.x, y: camOpts.y, z: camOpts.z, duration: 3, ease: "sine.inOut" });
        }
    }

    // ==========================================
    // SMOOTH ABSTRACT BUILDERS
    // ==========================================

    function buildPadma() {
        // Giant abstract layered petals
        for (let layer = 0; layer < 5; layer++) {
            const numPetals = 8;
            const radius = 5 + layer * 5;
            const scaleY = 1 + layer * 0.4;

            for (let i = 0; i < numPetals; i++) {
                const angle = (i / numPetals) * Math.PI * 2 + (layer * 0.5);

                // Creates a teardrop/petal shape smoothly
                const geo = new THREE.SphereGeometry(3 + layer, 32, 32);
                const pos = geo.attributes.position;
                for (let j = 0; j < pos.count; j++) {
                    let y = pos.getY(j);
                    if (y > 0) pos.setY(j, y * 2.5); // point the tip
                    else pos.setY(j, y * 0.5); // flatten base
                }
                geo.computeVertexNormals();

                const mat = new THREE.MeshPhysicalMaterial({
                    color: 0xffb6c1, emissive: 0xff69b4, emissiveIntensity: 0.2 - (layer * 0.03),
                    transmission: 0.9, opacity: 1, transparent: true,
                    roughness: 0.2, metalness: 0.1, clearcoat: 1.0,
                    side: THREE.DoubleSide
                });

                const petal = new THREE.Mesh(geo, mat);
                petal.position.set(Math.cos(angle) * radius, layer * 2, Math.sin(angle) * radius);

                // Lean outward based on layer
                petal.rotation.y = -angle;
                petal.rotation.x = Math.PI - (0.2 + layer * 0.2);

                scene.add(petal);
                activeElements.push(petal);
                petal.userData = { type: 'petal', layer: layer, baseRx: petal.rotation.x, baseRy: petal.rotation.y, phase: i };
            }
        }

        // Core
        const cGeo = new THREE.SphereGeometry(6, 64, 64);
        const cMat = new THREE.MeshBasicMaterial({ color: 0xfff0dd, transparent: true, opacity: 0.9 });
        const core = new THREE.Mesh(cGeo, cMat);
        core.position.y = 5;
        scene.add(core);
        activeElements.push(core);
        core.userData = { type: 'core' };

        // Ambient dust
        createSoftDust(0xffe4e1, 1000, 60);

        const light = new THREE.PointLight(0xfff0dd, 2, 100);
        light.position.y = 10;
        scene.add(light);
        activeElements.push(light);
        scene.add(new THREE.AmbientLight(0x1a0510));
    }

    function buildSamsara() {
        // Massive interlocking rings (Mandala-like but totally smooth)
        for (let i = 0; i < 8; i++) {
            const geo = new THREE.TorusGeometry(10 + i * 8, 0.4 + i * 0.2, 32, 100);
            const mat = new THREE.MeshPhysicalMaterial({
                color: 0x87cefa, emissive: 0x00bfff, emissiveIntensity: 0.2 + (0.5 * (i % 2)),
                transparent: true, opacity: 0.5 + Math.random() * 0.3,
                roughness: 0.1, transmission: 0.9, clearcoat: 1.0
            });
            const ring = new THREE.Mesh(geo, mat);

            ring.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.4;
            ring.rotation.y = (Math.random() - 0.5) * 0.4;

            scene.add(ring);
            activeElements.push(ring);
            ring.userData = { type: 'samsara_ring', speedX: (Math.random() - 0.5) * 0.002, speedY: (Math.random() - 0.5) * 0.002, speedZ: (i % 2 == 0 ? 1 : -1) * 0.003 };
        }

        // Central flowing sphere
        const cGeo = new THREE.SphereGeometry(5, 64, 64);
        const cMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4, transmission: 1, roughness: 0 });
        const center = new THREE.Mesh(cGeo, cMat);
        scene.add(center);
        activeElements.push(center);
        center.userData = { type: 'samsara_center' };

        createSoftDust(0x87ceeb, 1500, 100);

        const light = new THREE.PointLight(0xffffff, 2, 200);
        scene.add(light);
        activeElements.push(light);
        scene.add(new THREE.AmbientLight(0x05101a));
    }

    function buildNada() {
        // Undulating sound ribbons
        const numRibbons = 12;
        for (let i = 0; i < numRibbons; i++) {
            const points = [];
            for (let j = 0; j < 100; j++) { points.push(new THREE.Vector3(j - 50, 0, 0)); }

            const curve = new THREE.CatmullRomCurve3(points);
            const geo = new THREE.TubeGeometry(curve, 120, 1 + Math.random(), 16, false);

            const hue = 0.75 + Math.random() * 0.15; // purples/magentas
            const mat = new THREE.MeshPhysicalMaterial({
                color: new THREE.Color().setHSL(hue, 0.8, 0.6),
                emissive: new THREE.Color().setHSL(hue, 1.0, 0.4),
                emissiveIntensity: 0.6,
                transparent: true, opacity: 0.6,
                roughness: 0.2, transmission: 0.5, side: THREE.DoubleSide
            });

            const ribbon = new THREE.Mesh(geo, mat);
            ribbon.position.y = (Math.random() - 0.5) * 40;
            ribbon.position.z = (Math.random() - 0.5) * 60;
            scene.add(ribbon);
            activeElements.push(ribbon);

            // Store original flat positions
            const initPoints = [];
            for (let k = 0; k < 100; k++) initPoints.push(new THREE.Vector3(k - 50, 0, 0));

            ribbon.userData = {
                type: 'ribbon',
                points: initPoints,
                freq: 0.05 + Math.random() * 0.05,
                amp: 5 + Math.random() * 10,
                phaseOffset: Math.random() * Math.PI * 2
            };
        }

        createSoftDust(0xdda0dd, 1000, 80);
        scene.add(new THREE.AmbientLight(0x0a0022));
    }

    function buildPrana() {
        // Massive flowing river of gentle motes
        const pGeo = new THREE.BufferGeometry();
        const count = 20000;
        const pos = new Float32Array(count * 3);
        const bases = new Float32Array(count * 3);
        const phases = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            // Generate in a very wide, long river shape
            const x = (Math.random() - 0.5) * 200;
            const y = (Math.random() - 0.5) * 30;
            const z = (Math.random() - 0.5) * 80;

            pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
            bases[i * 3] = x; bases[i * 3 + 1] = y; bases[i * 3 + 2] = z;
            phases[i] = Math.random() * Math.PI * 2;
        }

        pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

        // Soft circular particle texture for Genshin-style smooth orbs
        const canvas = document.createElement('canvas'); canvas.width = 32; canvas.height = 32;
        const ctx = canvas.getContext('2d');
        const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(152,251,152,0.8)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 32, 32);
        const tex = new THREE.CanvasTexture(canvas);

        const pMat = new THREE.PointsMaterial({
            color: 0xffffff, size: 2.5, transparent: true, opacity: 0.6,
            blending: THREE.AdditiveBlending, map: tex, depthWrite: false
        });

        const pranaGroup = new THREE.Points(pGeo, pMat);
        scene.add(pranaGroup);
        activeElements.push(pranaGroup);
        pranaGroup.userData = { type: 'prana_motes', bases: bases, phases: phases, count: count };

        // A few massive, purely abstract soft spheres floating slowly
        for (let i = 0; i < 5; i++) {
            const sGeo = new THREE.SphereGeometry(10 + Math.random() * 15, 64, 64);
            const sMat = new THREE.MeshPhysicalMaterial({
                color: 0x98fB98, emissive: 0x00fa9a, emissiveIntensity: 0.1,
                transmission: 1.0, opacity: 0.4, transparent: true, roughness: 0, clearcoat: 1
            });
            const sphere = new THREE.Mesh(sGeo, sMat);
            sphere.position.set((Math.random() - 0.5) * 100, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 50);
            scene.add(sphere);
            activeElements.push(sphere);
            sphere.userData = { type: 'prana_sphere', basePos: sphere.position.clone(), speed: 0.005 + Math.random() * 0.01 };
        }

        scene.add(new THREE.AmbientLight(0x052211));
    }

    function buildSutra() {
        // The golden weave. Intersecting curved splines globally.
        for (let i = 0; i < 30; i++) {
            const points = [];
            // Create massive sweeping arcs that criss-cross
            const startX = (Math.random() - 0.5) * 200; const startZ = (Math.random() - 0.5) * 200;
            const endX = (Math.random() - 0.5) * 200; const endZ = (Math.random() - 0.5) * 200;

            points.push(new THREE.Vector3(startX, -50, startZ));
            points.push(new THREE.Vector3(startX * 0.5, 20 + Math.random() * 30, startZ * 0.5));
            points.push(new THREE.Vector3(endX * 0.5, 40 + Math.random() * 30, endZ * 0.5));
            points.push(new THREE.Vector3(endX, -50, endZ));

            const curve = new THREE.CatmullRomCurve3(points);
            const tGeo = new THREE.TubeGeometry(curve, 100, 0.4 + Math.random() * 0.6, 8, false);

            const tMat = new THREE.MeshPhysicalMaterial({
                color: 0xffdf00, emissive: 0xb8860b, emissiveIntensity: 0.5,
                metalness: 0.8, roughness: 0.2, transparent: true, opacity: 0.7
            });

            const thread = new THREE.Mesh(tGeo, tMat);
            scene.add(thread);
            activeElements.push(thread);
            thread.userData = { type: 'thread', rSpeed: (Math.random() - 0.5) * 0.001 };
        }

        createSoftDust(0xfffacd, 2000, 100);
        scene.add(new THREE.AmbientLight(0x1a1505));
        const light = new THREE.PointLight(0xffdf00, 2, 200);
        light.position.y = 30;
        scene.add(light);
        activeElements.push(light);
    }

    // Generic soft dust generator for atmosphere
    function createSoftDust(colorHex, count, spread) {
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i += 3) {
            pos[i] = (Math.random() - 0.5) * spread * 2;
            pos[i + 1] = (Math.random() - 0.5) * spread * 2;
            pos[i + 2] = (Math.random() - 0.5) * spread * 2;
        }
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

        const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16;
        const ctx = canvas.getContext('2d');
        const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 16, 16);
        const tex = new THREE.CanvasTexture(canvas);

        const mat = new THREE.PointsMaterial({
            color: colorHex, size: 1.5, transparent: true, opacity: 0.3,
            blending: THREE.AdditiveBlending, map: tex, depthWrite: false
        });
        const dust = new THREE.Points(geo, mat);
        scene.add(dust);
        activeElements.push(dust);
        dust.userData = { type: 'dust' };
    }

    // ==========================================
    // ANIMATION LOOP (Smooth, Sine-wave driven)
    // ==========================================
    function animate() {
        requestAnimationFrame(animate);
        time += 0.012; // Slower, smoother time step

        activeElements.forEach(function (el) {
            const u = el.userData;
            if (!u || !u.type) return;

            if (u.type === 'dust') {
                el.rotation.y += 0.0005;
                el.rotation.x += 0.0002;
            }

            if (currentSceneId === 'padma') {
                if (u.type === 'petal') {
                    // Smooth breathing open/close
                    const breathe = Math.sin(time + u.layer * 0.5) * 0.1;
                    el.rotation.x = u.baseRx + breathe;
                }
                if (u.type === 'core') {
                    const s = 1 + Math.sin(time * 2) * 0.05;
                    el.scale.set(s, s, s);
                }
            }

            if (currentSceneId === 'samsara') {
                if (u.type === 'samsara_ring') {
                    el.rotation.x += u.speedX;
                    el.rotation.y += u.speedY;
                    el.rotation.z += u.speedZ;
                }
                if (u.type === 'samsara_center') {
                    const s = 1 + Math.sin(time * 1.5) * 0.1;
                    el.scale.set(s, s, s);
                }
            }

            if (currentSceneId === 'nada') {
                if (u.type === 'ribbon') {
                    const pts = u.points;
                    const newPts = [];
                    for (let i = 0; i < pts.length; i++) {
                        // Undulate vertices smoothly like a ribbon in water
                        const y = Math.sin(time * 2 + i * u.freq + u.phaseOffset) * u.amp;
                        const z = Math.cos(time * 1.5 + i * (u.freq * 0.8) + u.phaseOffset) * (u.amp * 0.5);
                        newPts.push(new THREE.Vector3(pts[i].x, pts[i].y + y, pts[i].z + z));
                    }
                    const curve = new THREE.CatmullRomCurve3(newPts);
                    const newGeo = new THREE.TubeGeometry(curve, 120, 1.5, 16, false);
                    el.geometry.dispose();
                    el.geometry = newGeo;
                }
            }

            if (currentSceneId === 'prana') {
                if (u.type === 'prana_motes') {
                    const pos = el.geometry.attributes.position.array;
                    const bases = u.bases;
                    for (let i = 0; i < u.count; i++) {
                        // Flow continuously along X, waving smoothly on Y and Z
                        const x = pos[i * 3];
                        let newX = x + 0.2; // flow speed
                        if (newX > 100) newX = -100;

                        const waveY = Math.sin(time + newX * 0.05 + u.phases[i]) * 5;
                        const waveZ = Math.cos(time * 0.8 + newX * 0.03 + u.phases[i]) * 3;

                        pos[i * 3] = newX;
                        pos[i * 3 + 1] = bases[i * 3 + 1] + waveY;
                        pos[i * 3 + 2] = bases[i * 3 + 2] + waveZ;
                    }
                    el.geometry.attributes.position.needsUpdate = true;
                }
                if (u.type === 'prana_sphere') {
                    el.position.y = u.basePos.y + Math.sin(time * u.speed * 100) * 10;
                    el.rotation.y += u.speed;
                }
            }

            if (currentSceneId === 'sutra') {
                if (u.type === 'thread') {
                    el.rotation.y += u.rSpeed;
                }
            }
        });

        if (exploration) {
            exploration.update();
        }
        if (!exploration || !exploration.isEnabled()) {
            controls.update(); // autoRotate is true, handles camera panning gracefully
        }
        composer.render();
    }

    function onResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        composer.setSize(window.innerWidth, window.innerHeight);
    }

    init();
})();
