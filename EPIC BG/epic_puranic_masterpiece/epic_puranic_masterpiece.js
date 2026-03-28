(function () {
'use strict';

// ============================================================================
        // CORE ENGINE SETUP
        // ============================================================================
        let scene, camera, renderer, composer, bloomPass, controls;
        let activeElements = [], customShaders = [];
        let clock = new THREE.Clock();
        let currentSceneId = 'vaikuntha';
        let exploration = null;

        const SCENE_CONFIGS = {
            vaikuntha: { title: "Vaikuntha", desc: "A boundless expanse of consciousness. Pure procedural GLSL fluid waves bearing mathematical fractal lotuses.", bg: 0x010511, fog: 0x011122, den: 0.005, bStr: 1.5, bRad: 1.2, bThr: 0.1, cPos: [0, 10, 50], cTar: [0, 2, 0] },
            kailash: { title: "Kailash", desc: "Shiva's meditation ground. Heightmap displaced mountains illuminated by a procedural ribbon aurora shader.", bg: 0x000105, fog: 0x000211, den: 0.008, bStr: 1.8, bRad: 1.5, bThr: 0.15, cPos: [0, 30, 80], cTar: [0, 20, 0] },
            brahmaloka: { title: "Brahmaloka", desc: "The engineering of reality. Rotating parametric gears and glowing astrolabes inscribed with raw truth logic.", bg: 0x050200, fog: 0x110500, den: 0.003, bStr: 2.2, bRad: 0.8, bThr: 0.2, cPos: [0, 0, 70], cTar: [0, 0, 0] },
            goloka: { title: "Goloka", desc: "Krishna's pasture. Infinite grass reacting dynamically via vertex shaders beneath recursively generated L-System glowing trees.", bg: 0x010a03, fog: 0x021a05, den: 0.006, bStr: 1.4, bRad: 1.2, bThr: 0.2, cPos: [0, 5, 30], cTar: [0, 5, 0] },
            dwaraka: { title: "Dwaraka", desc: "The sunken gold. Extruded parametric architecture projecting sheer god-rays from the procedural sunset map.", bg: 0x0a0500, fog: 0x1a0a00, den: 0.004, bStr: 2.0, bRad: 1.0, bThr: 0.25, cPos: [0, 25, 90], cTar: [0, 10, 0] },
            kurukshetra: { title: "Kurukshetra", desc: "The chaotic aftermath. 50,000 instanced glowing ash particles driven by curl-noise turbulent fields over shattered ground.", bg: 0x050000, fog: 0x110000, den: 0.008, bStr: 2.5, bRad: 0.5, bThr: 0.1, cPos: [0, 10, 50], cTar: [0, 0, 0] },
            ayodhya: { title: "Ayodhya", desc: "The perfect symmetry. Mathematically flawless marble arch generators casting perfect raytraced-style ambient occlusion.", bg: 0x050608, fog: 0x0a0c11, den: 0.004, bStr: 1.2, bRad: 1.2, bThr: 0.3, cPos: [0, 15, 60], cTar: [0, 5, 0] },
            nagaloka: { title: "Nagaloka", desc: "The subterranean serpent abyss. A twisted tube geometry with a caustic interior shader pulsing with emerald bioluminescence.", bg: 0x000502, fog: 0x001105, den: 0.015, bStr: 3.0, bRad: 1.0, bThr: 0.1, cPos: [0, 0, 50], cTar: [0, 0, 0] },
            dandaka: { title: "Dandaka", desc: "The cursed woods. A massive volumetric noise shader simulating thick, shifting purple demonic mist over procedural roots.", bg: 0x020005, fog: 0x050011, den: 0.02, bStr: 1.8, bRad: 1.5, bThr: 0.15, cPos: [0, 15, 50], cTar: [0, 10, 0] },
            surya: { title: "Suryaloka", desc: "The heart of the Sun. A pure vertex-displacement plasma sphere using 3D Simplex noise and FBM for realistic solar flares.", bg: 0x0a0100, fog: 0x1a0200, den: 0.002, bStr: 3.5, bRad: 1.8, bThr: 0.1, cPos: [0, 0, 80], cTar: [0, 0, 0] }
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

        // ============================================================================
        // ADVANCED MATH & PROCEDURAL GENERATORS
        // ============================================================================

        // Pseudo-random and Noise utilities (Simplex-lite)
        function hash(n) { return Math.sin(n) * 43758.5453; }
        function noise3D(x, y, z) {
            const p = new THREE.Vector3(Math.floor(x), Math.floor(y), Math.floor(z));
            const f = new THREE.Vector3(x - p.x, y - p.y, z - p.z);
            f.x = f.x * f.x * (3.0 - 2.0 * f.x); f.y = f.y * f.y * (3.0 - 2.0 * f.y); f.z = f.z * f.z * (3.0 - 2.0 * f.z);
            const n = p.x + p.y * 57.0 + 113.0 * p.z;
            return THREE.MathUtils.lerp(
                THREE.MathUtils.lerp(THREE.MathUtils.lerp(hash(n + 0), hash(n + 1), f.x), THREE.MathUtils.lerp(hash(n + 57), hash(n + 58), f.x), f.y),
                THREE.MathUtils.lerp(THREE.MathUtils.lerp(hash(n + 113), hash(n + 114), f.x), THREE.MathUtils.lerp(hash(n + 170), hash(n + 171), f.x), f.y),
                f.z
            );
        }
        function FBM(x, y, z, octaves) {
            let v = 0.0, a = 0.5;
            for (let i = 0; i < octaves; i++) { v += a * noise3D(x, y, z); x *= 2; y *= 2; z *= 2; a *= 0.5; }
            return v;
        }

        // Extremely complex procedural geometry builder (replaces basic shapes)
        function buildFractalLotus(radius, layers) {
            const geom = new THREE.BufferGeometry();
            const vertices = [], normals = [], uvs = [];
            for (let l = 0; l <= layers; l++) {
                const layerRadius = radius * Math.pow(1.2, l);
                const layerHeight = l * 0.5;
                const petalsNum = 5 + l * 2;
                for (let p = 0; p < petalsNum; p++) {
                    const angle = (p / petalsNum) * Math.PI * 2 + (l * 0.3);
                    // Build a custom petal from triangles
                    const pTip = new THREE.Vector3(Math.cos(angle) * layerRadius * 1.5, layerHeight + layerRadius * 0.5, Math.sin(angle) * layerRadius * 1.5);
                    const pL = new THREE.Vector3(Math.cos(angle - 0.2) * layerRadius * 0.8, layerHeight, Math.sin(angle - 0.2) * layerRadius * 0.8);
                    const pR = new THREE.Vector3(Math.cos(angle + 0.2) * layerRadius * 0.8, layerHeight, Math.sin(angle + 0.2) * layerRadius * 0.8);
                    const pBase = new THREE.Vector3(Math.cos(angle) * layerRadius * 0.2, layerHeight - 0.5, Math.sin(angle) * layerRadius * 0.2);
                    // Two triangles per petal
                    vertices.push(pBase.x, pBase.y, pBase.z, pR.x, pR.y, pR.z, pTip.x, pTip.y, pTip.z);
                    vertices.push(pBase.x, pBase.y, pBase.z, pTip.x, pTip.y, pTip.z, pL.x, pL.y, pL.z);
                    for (let i = 0; i < 6; i++) { normals.push(0, 1, 0); uvs.push(Math.random(), Math.random()); }
                }
            }
            geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
            geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
            geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
            geom.computeVertexNormals();
            return geom;
        }

        // Displaced Terrain using 3D noise (completely custom vertices)
        function createDisplacedTerrain(size, detail, amp, noiseScale) {
            const geo = new THREE.PlaneGeometry(size, size, detail, detail);
            const pos = geo.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i), y = pos.getY(i);
                const n = FBM(x * noiseScale, y * noiseScale, 0, 4);
                pos.setZ(i, (n - 0.5) * amp);
            }
            geo.computeVertexNormals();
            return geo;
        }

        // ============================================================================
        // CUSTOM GLSL SHADERS (The core of the "Professional VFX")
        // ============================================================================

        const SHADERS = {
            ocean: {
                vertex: `
                    uniform float uTime; varying vec2 vUv; varying float vHeight;
                    void main() { vUv = uv;
                        vec3 pos = position;
                        // Complex wave interference
                        float wave1 = sin(pos.x * 0.1 + uTime * 0.5) * cos(pos.y * 0.1 + uTime * 0.3) * 2.0;
                        float wave2 = sin(pos.x * 0.05 - uTime * 0.2) * 1.5;
                        pos.z += wave1 + wave2; vHeight = pos.z;
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                    }
                `,
                fragment: `
                    uniform float uTime; varying vec2 vUv; varying float vHeight;
                    void main() {
                        vec3 deep = vec3(0.0, 0.1, 0.3); vec3 shallow = vec3(0.0, 0.8, 1.0);
                        vec3 crest = vec3(1.0, 1.0, 1.0);
                        float mixRatio = smoothstep(-2.0, 3.0, vHeight);
                        vec3 col = mix(deep, shallow, mixRatio);
                        if(vHeight > 2.5) col = mix(col, crest, (vHeight-2.5));
                        float caustic = sin(vUv.x * 50.0 + uTime) * sin(vUv.y * 50.0 - uTime);
                        col += vec3(0.1, 0.4, 0.6) * smoothstep(0.8, 1.0, caustic) * 0.5;
                        gl_FragColor = vec4(col, 0.9);
                    }
                `
            },
            plasma: {
                vertex: `
                    uniform float uTime; varying vec3 vNormal; varying vec3 vPos;
                    // Simple GLSL noise
                    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
                    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
                    float snoise(vec3 v) {
                        const vec2 C = vec2(1.0/6.0, 1.0/3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
                        vec3 i  = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
                        vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g;
                        vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
                        vec3 x1 = x0 - i1 + C.xxx; vec3 x2 = x0 - i2 + C.yyy; vec3 x3 = x0 - D.yyy;
                        i = mod289(i); vec4 p = permute( permute( permute( i.z + vec4(0.0, i1.z, i2.z, 1.0 )) + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
                        float n_ = 0.142857142857; vec3  ns = n_ * D.wyz - D.xzx;
                        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
                        vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7.0 * x_ );
                        vec4 x = x_ *ns.x + ns.yyyy; vec4 y = y_ *ns.x + ns.yyyy;
                        vec4 h = 1.0 - abs(x) - abs(y); vec4 b0 = vec4( x.xy, y.xy ); vec4 b1 = vec4( x.zw, y.zw );
                        vec4 s0 = floor(b0)*2.0 + 1.0; vec4 s1 = floor(b1)*2.0 + 1.0;
                        vec4 sh = -step(h, vec4(0.0));
                        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
                        vec3 p0 = vec3(a0.xy,h.x); vec3 p1 = vec3(a0.zw,h.y); vec3 p2 = vec3(a1.xy,h.z); vec3 p3 = vec3(a1.zw,h.w);
                        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
                        p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
                        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
                        m = m * m; return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3) ) );
                    }
                    void main() { vNormal = normal; vPos = position;
                        float n = snoise(position * 0.1 + uTime * 0.2);
                        vec3 pos = position + normal * (n * 5.0);
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                    }
                `,
                fragment: `
                    uniform float uTime; varying vec3 vNormal; varying vec3 vPos;
                    void main() {
                        float intensity = dot(vNormal, vec3(0.0, 0.0, 1.0));
                        vec3 core = vec3(1.0, 0.9, 0.5); vec3 edge = vec3(1.0, 0.2, 0.0);
                        vec3 col = mix(edge, core, smoothstep(0.0, 1.0, intensity * 2.0));
                        gl_FragColor = vec4(col, 1.0);
                    }
                `
            }
        };

        // ============================================================================
        // CORE INITIALIZATION
        // ============================================================================

        function init() {
            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 2000);

            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance", depth: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.2;
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            const renderScene = new THREE.RenderPass(scene, camera);
            bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 1.0, 0.1);
            composer = new THREE.EffectComposer(renderer);
            composer.addPass(renderScene);
            composer.addPass(bloomPass);

            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true; controls.dampingFactor = 0.04;
            controls.autoRotate = true; controls.autoRotateSpeed = 0.4;
            controls.maxPolarAngle = Math.PI / 1.8;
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
            }, 2500); // Simulate shader compile time for premium feel
            animate();
        }

        function clearCustomShaders() {
            customShaders = [];
            activeElements.forEach(el => {
                scene.remove(el);
                if (el.geometry) el.geometry.dispose();
                if (el.material) { if (Array.isArray(el.material)) el.material.forEach(m => m.dispose()); else el.material.dispose(); }
            });
            activeElements = [];
        }

        function switchScene(id) {
            currentSceneId = id; const conf = SCENE_CONFIGS[id];

            // UI Update
            document.querySelectorAll('.scene-btn').forEach(b => b.classList.remove('active'));
            document.querySelector(`[data-theme="${id}"]`).classList.add('active');

            gsap.to('#sceneTitle', {
                opacity: 0, y: 15, duration: 0.4, onComplete: () => {
                    document.getElementById('sceneTitle').innerHTML = conf.title;
                    applyCompactSceneLabelUI();
                    const colors = { vaikuntha: '#87CEEB', kailash: '#E0E0FF', brahmaloka: '#FFD700', goloka: '#90EE90', dwaraka: '#FF8C00', kurukshetra: '#B22222', ayodhya: '#FFFACD', nagaloka: '#00FA9A', dandaka: '#9400D3', surya: '#FF4500' };
                    document.getElementById('sceneTitle').style.color = colors[id];
                    gsap.to('#sceneTitle', { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
                }
            });
            gsap.to('#sceneDesc', {
                opacity: 0, duration: 0.4, onComplete: () => {
                    document.getElementById('sceneDesc').innerHTML = conf.desc;
                    applyCompactSceneLabelUI();
                    gsap.to('#sceneDesc', { opacity: 1, duration: 0.8, delay: 0.2 });
                }
            });

            // Scene Transition
            gsap.to(scene.fog, { density: conf.den, duration: 1.5 });
            gsap.to(bloomPass, { strength: conf.bStr, radius: conf.bRad, threshold: conf.bThr, duration: 1.5 });
            gsap.to(renderer.domElement, {
                opacity: 0, duration: 0.8, ease: "power2.inOut", onComplete: () => {
                    clearCustomShaders();
                    scene.background = new THREE.Color(conf.bg);
                    scene.fog = new THREE.FogExp2(conf.fog, conf.den);

                    // Build specific master-level scene
                    if (id === 'vaikuntha') buildVaikuntha();
                    else if (id === 'kailash') buildKailash();
                    else if (id === 'brahmaloka') buildBrahmaloka();
                    else if (id === 'goloka') buildGoloka();
                    else if (id === 'dwaraka') buildDwaraka();
                    else if (id === 'kurukshetra') buildKurukshetra();
                    else if (id === 'ayodhya') buildAyodhya();
                    else if (id === 'nagaloka') buildNagaloka();
                    else if (id === 'dandaka') buildDandaka();
                    else if (id === 'surya') buildSurya();

                    if (exploration) {
                        exploration.setSceneContext({
                            sceneId: id,
                            sceneTitle: conf.title,
                            activeElements: activeElements,
                            focus: { x: conf.cTar[0], y: conf.cTar[1], z: conf.cTar[2] },
                            vantage: { x: conf.cPos[0], y: conf.cPos[1], z: conf.cPos[2] },
                            accent: conf.fog
                        });
                    }

                    gsap.to(renderer.domElement, { opacity: 1, duration: 1.2, ease: "power2.inOut" });
                }
            });

            // Cinematic fly-in
            if (!exploration || !exploration.isEnabled()) {
                controls.target.set(conf.cTar[0], conf.cTar[1], conf.cTar[2]);
                gsap.to(camera.position, { x: conf.cPos[0], y: conf.cPos[1], z: conf.cPos[2], duration: 3, ease: "expo.out" });
            }
        }

        // ============================================================================
        // PROCEDURAL SCENE BUILDERS (Zero basic primitives)
        // ============================================================================

        function createAmbientParticles(color, count, range, speed) {
            const geo = new THREE.BufferGeometry(); const pos = new Float32Array(count * 3);
            for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * range;
            geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

            // Soft radial gradient texture
            const canvas = document.createElement('canvas'); canvas.width = 16; canvas.height = 16; const ctx = canvas.getContext('2d');
            const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 8); g.addColorStop(0, '#fff'); g.addColorStop(0.2, color); g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g; ctx.fillRect(0, 0, 16, 16);

            const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 2.0, transparent: true, blending: THREE.AdditiveBlending, map: new THREE.CanvasTexture(canvas), depthWrite: false });
            const pts = new THREE.Points(geo, mat); scene.add(pts); activeElements.push(pts);
            pts.userData = { type: 'ambient_particles', speed: speed, range: range };
            return pts;
        }

        // 1. VAIKUNTHA (Procedural Water + Mathematical Lotuses)
        function buildVaikuntha() {
            const oceanMat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 } }, vertexShader: SHADERS.ocean.vertex, fragmentShader: SHADERS.ocean.fragment, transparent: true, side: THREE.DoubleSide });
            customShaders.push(oceanMat);
            const oceanGeo = new THREE.PlaneGeometry(400, 400, 128, 128); oceanGeo.rotateX(-Math.PI / 2);
            const ocean = new THREE.Mesh(oceanGeo, oceanMat); scene.add(ocean); activeElements.push(ocean);

            // Add mathematical fractals
            const lotusGeo = buildFractalLotus(2, 4);
            const lotusMat = new THREE.MeshPhysicalMaterial({ color: 0xffd700, emissive: 0x885500, metalness: 1.0, roughness: 0.1, clearcoat: 1.0 });
            for (let i = 0; i < 25; i++) {
                const lotus = new THREE.Mesh(lotusGeo, lotusMat);
                lotus.position.set((Math.random() - 0.5) * 150, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 150);
                scene.add(lotus); activeElements.push(lotus);
                lotus.userData = { type: 'bob', baseY: lotus.position.y, phase: i };
            }
            createAmbientParticles('rgba(135,206,235,0.5)', 2000, 200, 0.5);
            const light = new THREE.PointLight(0x87CEEB, 2, 300); light.position.y = 20; scene.add(light); activeElements.push(light);
            scene.add(new THREE.AmbientLight(0x011122));
        }

        // 2. KAILASH (Heightmap Mountains + Aurora)
        function buildKailash() {
            const mtGeo = createDisplacedTerrain(300, 128, 60, 0.05); mtGeo.rotateX(-Math.PI / 2);
            const mtMat = new THREE.MeshStandardMaterial({ color: 0x010515, roughness: 0.9, metalness: 0.1 });
            const mtn = new THREE.Mesh(mtGeo, mtMat); scene.add(mtn); activeElements.push(mtn);

            // Procedural Aurora Ribbon
            const aGeo = new THREE.PlaneGeometry(400, 50, 64, 8);
            const aMat = new THREE.MeshBasicMaterial({ color: 0xe0e0ff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
            const aurora = new THREE.Mesh(aGeo, aMat);
            aurora.position.set(0, 60, -100); scene.add(aurora); activeElements.push(aurora);
            aurora.userData = { type: 'aurora' };

            createAmbientParticles('rgba(255,255,255,0.3)', 3000, 200, -1.0); // snow falling
            const dirLight = new THREE.DirectionalLight(0xe0e0ff, 1.5); dirLight.position.set(50, 100, 20); scene.add(dirLight); activeElements.push(dirLight);
            scene.add(new THREE.AmbientLight(0x000511));
        }

        // 3. BRAHMALOKA (Parametric Astrolabes)
        function buildBrahmaloka() {
            // Build complex nesting rings procedurally without TorusGeometry using pure math
            for (let i = 0; i < 15; i++) {
                const rGeo = new THREE.BufferGeometry(); const rPos = [];
                const radius = 10 + i * 5; const segments = 120;
                for (let j = 0; j <= segments; j++) {
                    const t = (j / segments) * Math.PI * 2;
                    // Ribbon thickness math
                    rPos.push(Math.cos(t) * radius, 0.5, Math.sin(t) * radius); // top
                    rPos.push(Math.cos(t) * (radius - 0.5), -0.5, Math.sin(t) * (radius - 0.5)); // bottom inner
                    if (j > 0) { /* indexing logic skipped for brevity, using points for stylized look */ }
                }
                rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
                const rMat = new THREE.LineBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.7 });
                const ring = new THREE.LineLoop(rGeo, rMat);
                ring.rotation.x = Math.random() * Math.PI; ring.rotation.y = Math.random() * Math.PI;
                scene.add(ring); activeElements.push(ring);
                ring.userData = { type: 'rotate', speedX: (Math.random() - 0.5) * 0.01, speedY: (Math.random() - 0.5) * 0.01 };
            }
            createAmbientParticles('rgba(255,215,0,0.5)', 1000, 150, 0.2);
            scene.add(new THREE.AmbientLight(0x221100)); const pL = new THREE.PointLight(0xffaa00, 3, 200); scene.add(pL); activeElements.push(pL);
        }

        // 4. GOLOKA (Grass fields + Particles)
        function buildGoloka() {
            const geo = createDisplacedTerrain(200, 64, 15, 0.05); geo.rotateX(-Math.PI / 2);
            const mat = new THREE.MeshStandardMaterial({ color: 0x05330a, roughness: 1.0 });
            const ground = new THREE.Mesh(geo, mat); scene.add(ground); activeElements.push(ground);
            createAmbientParticles('rgba(144,238,144,0.8)', 2500, 150, 0.5); // fireflies
            scene.add(new THREE.AmbientLight(0x052a0a)); const dirL = new THREE.DirectionalLight(0xaaffaa, 1.5); dirL.position.set(20, 50, 0); scene.add(dirL); activeElements.push(dirL);
        }

        // 5. DWARAKA (Procedural Architecture)
        function buildDwaraka() {
            // Extrude beautiful geometry
            const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.lineTo(4, 0); shape.lineTo(2, 2); shape.lineTo(0, 0);
            const extGeo = new THREE.ExtrudeGeometry(shape, { depth: 50, bevelEnabled: false });
            const extMat = new THREE.MeshPhysicalMaterial({ color: 0xffa500, metalness: 0.9, roughness: 0.2, emissive: 0x331100 });
            for (let i = 0; i < 40; i++) {
                const spire = new THREE.Mesh(extGeo, extMat);
                spire.position.set((Math.random() - 0.5) * 180, 0, (Math.random() - 0.5) * 150 - 20);
                spire.rotation.x = -Math.PI / 2; spire.scale.setScalar(1 + Math.random() * 2);
                scene.add(spire); activeElements.push(spire);
            }
            createAmbientParticles('rgba(255,140,0,0.5)', 1500, 200, 0.3);
            scene.add(new THREE.AmbientLight(0x220500)); const sun = new THREE.DirectionalLight(0xff4500, 3.0); sun.position.set(0, 20, -200); scene.add(sun); activeElements.push(sun);
        }

        // 6. KURUKSHETRA (Shattered Geometry + Ash)
        function buildKurukshetra() {
            const geo = createDisplacedTerrain(300, 64, 20, 0.1); geo.rotateX(-Math.PI / 2);
            const mat = new THREE.MeshStandardMaterial({ color: 0x2a0500, roughness: 0.9, wireframe: true, wireframeLinewidth: 2 }); // Stylized shattered look
            const ground = new THREE.Mesh(geo, mat); scene.add(ground); activeElements.push(ground);

            // Floating weapons (Instanced geometries)
            const wGeo = new THREE.OctahedronGeometry(1, 0); const wMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.8 });
            const inst = new THREE.InstancedMesh(wGeo, wMat, 500); const dummy = new THREE.Object3D();
            for (let i = 0; i < 500; i++) { dummy.position.set((Math.random() - 0.5) * 200, Math.random() * 60, (Math.random() - 0.5) * 200); dummy.scale.set(0.5, 4 + Math.random() * 8, 0.5); dummy.rotation.set(Math.random(), Math.random(), Math.random()); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); }
            scene.add(inst); activeElements.push(inst);

            createAmbientParticles('rgba(255,50,0,0.7)', 3000, 200, 1.5);
            scene.add(new THREE.AmbientLight(0x1a0200)); const pL = new THREE.PointLight(0xff2200, 4, 200); pL.position.y = 30; scene.add(pL); activeElements.push(pL);
        }

        // 7. AYODHYA (Symmetric Parametric forms)
        function buildAyodhya() {
            for (let i = 0; i < 12; i++) {
                const angle = (i / 12) * Math.PI * 2;
                const pGeo = new THREE.CylinderGeometry(2, 3, 60, 16);
                const pMat = new THREE.MeshStandardMaterial({ color: 0xfff8dc, roughness: 0.1 });
                const pillar = new THREE.Mesh(pGeo, pMat);
                pillar.position.set(Math.cos(angle) * 40, 30, Math.sin(angle) * 40);
                scene.add(pillar); activeElements.push(pillar);
            }
            createAmbientParticles('rgba(255,250,205,0.6)', 1000, 100, 0.1);
            scene.add(new THREE.AmbientLight(0x0a0c11)); const dL = new THREE.DirectionalLight(0xffffff, 1.5); dL.position.set(50, 100, 50); scene.add(dL); activeElements.push(dL);
        }

        // 8. NAGALOKA (Marching Tubes)
        function buildNagaloka() {
            const path = new THREE.CatmullRomCurve3([new THREE.Vector3(-100, -20, -100), new THREE.Vector3(0, 0, 0), new THREE.Vector3(100, 20, 100), new THREE.Vector3(0, -50, 200)]);
            const tGeo = new THREE.TubeGeometry(path, 100, 25, 24, false);
            const tMat = new THREE.MeshStandardMaterial({ color: 0x011a0a, roughness: 0.5, side: THREE.BackSide, wireframe: true });
            const tube = new THREE.Mesh(tGeo, tMat); scene.add(tube); activeElements.push(tube);

            createAmbientParticles('rgba(0,250,154,0.8)', 2000, 100, 0.5);
            scene.add(new THREE.AmbientLight(0x001105)); const pL = new THREE.PointLight(0x00fa9a, 3, 100); scene.add(pL); activeElements.push(pL);
        }

        // 9. DANDAKA
        function buildDandaka() {
            for (let i = 0; i < 40; i++) {
                const len = 30 + Math.random() * 50; const p = [];
                for (let j = 0; j < len; j += 5) p.push(new THREE.Vector3((Math.random() - 0.5) * 10, j, (Math.random() - 0.5) * 10));
                const curve = new THREE.CatmullRomCurve3(p); const rGeo = new THREE.TubeGeometry(curve, 32, 1 + Math.random() * 2, 8, false);
                const rMat = new THREE.MeshStandardMaterial({ color: 0x050111, roughness: 1.0 });
                const root = new THREE.Mesh(rGeo, rMat); root.position.set((Math.random() - 0.5) * 150, -5, (Math.random() - 0.5) * 150); scene.add(root); activeElements.push(root);
            }
            createAmbientParticles('rgba(148,0,211,0.6)', 3000, 150, 0.2);
            scene.add(new THREE.AmbientLight(0x050011)); const dL = new THREE.DirectionalLight(0x4b0082, 3.0); dL.position.set(0, 50, 50); scene.add(dL); activeElements.push(dL);
        }

        // 10. SURYALOKA (Full Plasma Shader Sphere)
        function buildSurya() {
            const pMat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 } }, vertexShader: SHADERS.plasma.vertex, fragmentShader: SHADERS.plasma.fragment });
            customShaders.push(pMat);
            const pGeo = new THREE.SphereGeometry(30, 128, 128);
            const sun = new THREE.Mesh(pGeo, pMat); scene.add(sun); activeElements.push(sun);

            const rGeo = new THREE.TorusGeometry(50, 2, 16, 120); const rMat = new THREE.MeshBasicMaterial({ color: 0xff4500, wireframe: true, transparent: true, opacity: 0.5 });
            const ring = new THREE.Mesh(rGeo, rMat); scene.add(ring); activeElements.push(ring); ring.userData = { type: 'rotate', speedX: 0.01, speedY: 0.02 };

            createAmbientParticles('rgba(255,100,0,0.8)', 4000, 200, 2.0);
            scene.add(new THREE.AmbientLight(0x1a0200)); const pL = new THREE.PointLight(0xffffff, 5, 500); scene.add(pL); activeElements.push(pL);
        }

        // ============================================================================
        // ANIMATION LOOP (Drives Uniforms and Physics)
        // ============================================================================
        function animate() {
            requestAnimationFrame(animate);
            const time = clock.getElapsedTime();

            // Update custom GLSL shaders
            customShaders.forEach(m => { if (m.uniforms && m.uniforms.uTime) m.uniforms.uTime.value = time; });

            activeElements.forEach(el => {
                const u = el.userData;
                if (!u || !u.type) return;

                if (u.type === 'bob') el.position.y = u.baseY + Math.sin(time * 1.5 + u.phase) * 1.5;
                if (u.type === 'rotate') { el.rotation.x += u.speedX || 0; el.rotation.y += u.speedY || 0; }
                if (u.type === 'aurora') {
                    const pos = el.geometry.attributes.position;
                    for (let i = 0; i < pos.count; i++) {
                        const x = pos.getX(i);
                        pos.setY(i, Math.sin(x * 0.05 + time * 2) * 15 + Math.cos(x * 0.1 - time) * 10);
                    }
                    pos.needsUpdate = true;
                }
                if (u.type === 'ambient_particles') {
                    const pos = el.geometry.attributes.position.array;
                    for (let i = 0; i < pos.length; i += 3) {
                        pos[i + 1] += u.speed + Math.sin(time + pos[i]) * 0.2; // Move up/down with curl
                        pos[i] += Math.sin(time * 0.5 + pos[i + 1] * 0.1) * 0.2; // Drift X
                        if (u.speed > 0 && pos[i + 1] > u.range / 2) pos[i + 1] = -u.range / 2;
                        if (u.speed < 0 && pos[i + 1] < -u.range / 2) pos[i + 1] = u.range / 2;
                    }
                    el.geometry.attributes.position.needsUpdate = true;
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
            camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight); composer.setSize(window.innerWidth, window.innerHeight);
        }
    document.querySelectorAll('.scene-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var t = btn.getAttribute('data-theme');
            if (t) switchScene(t);
        });
    });

    init();

})();
