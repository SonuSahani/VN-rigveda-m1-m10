/*
This file: JS for the divine-realm scene. What this code does: This JS file runs the Divine Realm scene. It builds the large Three.js realm, manages time-of-day and effects, and powers the dialogue and post-processing-heavy sacred environment. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching divine-realm.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('divine-realm', target)
*/

// ========================================
        // PROFESSIONAL DIVINE REALM SCENE
        // ========================================
        let scene, camera, renderer, composer;
        let terrain, cloudLayers = [], particleSystems = [], godRays;
        let time = 0;
        let timeOfDay = 'sunset';

        const effectsVisible = {
            terrain: true,
            clouds: true,
            particles: true,
            godrays: true
        };

        // Simplex noise for procedural generation
        const SimplexNoise = (function () {
            const F2 = 0.5 * (Math.sqrt(3) - 1);
            const G2 = (3 - Math.sqrt(3)) / 6;
            const F3 = 1 / 3;
            const G3 = 1 / 6;

            const grad3 = [[1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0], [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1], [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]];

            let perm = new Array(512);
            let gradP = new Array(512);

            function seed(s) {
                if (s > 0 && s < 1) s *= 65536;
                s = Math.floor(s);
                if (s < 256) s |= s << 8;
                const p = [];
                for (let i = 0; i < 256; i++) {
                    let v;
                    if (i & 1) v = (i ^ (s & 255));
                    else v = (i ^ ((s >> 8) & 255));
                    p[i] = v;
                }
                for (let i = 0; i < 512; i++) {
                    perm[i] = p[i & 255];
                    gradP[i] = grad3[perm[i] % 12];
                }
            }

            seed(Math.random() * 65536);

            function noise2D(x, y) {
                let n0, n1, n2;
                const s = (x + y) * F2;
                const i = Math.floor(x + s);
                const j = Math.floor(y + s);
                const t = (i + j) * G2;
                const X0 = i - t;
                const Y0 = j - t;
                const x0 = x - X0;
                const y0 = y - Y0;

                let i1, j1;
                if (x0 > y0) { i1 = 1; j1 = 0; }
                else { i1 = 0; j1 = 1; }

                const x1 = x0 - i1 + G2;
                const y1 = y0 - j1 + G2;
                const x2 = x0 - 1 + 2 * G2;
                const y2 = y0 - 1 + 2 * G2;

                const ii = i & 255;
                const jj = j & 255;
                const gi0 = gradP[ii + perm[jj]];
                const gi1 = gradP[ii + i1 + perm[jj + j1]];
                const gi2 = gradP[ii + 1 + perm[jj + 1]];

                let t0 = 0.5 - x0 * x0 - y0 * y0;
                if (t0 < 0) n0 = 0;
                else {
                    t0 *= t0;
                    n0 = t0 * t0 * (gi0[0] * x0 + gi0[1] * y0);
                }

                let t1 = 0.5 - x1 * x1 - y1 * y1;
                if (t1 < 0) n1 = 0;
                else {
                    t1 *= t1;
                    n1 = t1 * t1 * (gi1[0] * x1 + gi1[1] * y1);
                }

                let t2 = 0.5 - x2 * x2 - y2 * y2;
                if (t2 < 0) n2 = 0;
                else {
                    t2 *= t2;
                    n2 = t2 * t2 * (gi2[0] * x2 + gi2[1] * y2);
                }

                return 70 * (n0 + n1 + n2);
            }

            function fbm(x, y, octaves, persistence, lacunarity) {
                let total = 0;
                let frequency = 1;
                let amplitude = 1;
                let maxValue = 0;

                for (let i = 0; i < octaves; i++) {
                    total += noise2D(x * frequency, y * frequency) * amplitude;
                    maxValue += amplitude;
                    amplitude *= persistence;
                    frequency *= lacunarity;
                }

                return total / maxValue;
            }

            return { noise2D, fbm, seed };
        })();

        function init() {
            scene = new THREE.Scene();

            camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 10000);
            camera.position.set(0, 150, 600);
            camera.lookAt(0, 100, -500);

            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 0.8;
            renderer.outputEncoding = THREE.sRGBEncoding;
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            // Post-processing
            composer = new THREE.EffectComposer(renderer);
            composer.addPass(new THREE.RenderPass(scene, camera));

            const bloomPass = new THREE.UnrealBloomPass(
                new THREE.Vector2(window.innerWidth, window.innerHeight),
                0.8,  // strength
                0.4,  // radius
                0.85  // threshold
            );
            composer.addPass(bloomPass);

            // Create scene elements
            createProceduralSky();
            createSun();
            createProceduralTerrain();
            createRealisticClouds();
            createAtmosphericParticles();
            createGodRays();
            createWater();
            createDistantTemples();
            createLighting();

            window.addEventListener('resize', onResize);
            window.addEventListener('keydown', onKeyDown);

            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
            }, 2000);

            animate();
        }

        // ========================================
        // PROCEDURAL SKY WITH ATMOSPHERIC SCATTERING
        // ========================================
        function createProceduralSky() {
            const skyShader = {
                uniforms: {
                    topColor: { value: new THREE.Color(0x0a0a2a) },
                    horizonColor: { value: new THREE.Color(0xff6b35) },
                    bottomColor: { value: new THREE.Color(0x1a0a10) },
                    sunPosition: { value: new THREE.Vector3(0, 0.2, -1) },
                    sunColor: { value: new THREE.Color(0xffdd77) },
                    offset: { value: 20 },
                    exponent: { value: 0.6 }
                },
                vertexShader: `
                    varying vec3 vWorldPosition;
                    void main() {
                        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                        vWorldPosition = worldPosition.xyz;
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                    }
                `,
                fragmentShader: `
                    uniform vec3 topColor;
                    uniform vec3 horizonColor;
                    uniform vec3 bottomColor;
                    uniform vec3 sunPosition;
                    uniform vec3 sunColor;
                    uniform float offset;
                    uniform float exponent;
                    varying vec3 vWorldPosition;
                    
                    void main() {
                        float h = normalize(vWorldPosition + offset).y;
                        
                        // Sky gradient
                        vec3 skyColor;
                        if (h > 0.0) {
                            skyColor = mix(horizonColor, topColor, pow(h, exponent));
                        } else {
                            skyColor = mix(horizonColor, bottomColor, pow(-h, 0.5));
                        }
                        
                        // Sun glow
                        vec3 sunDir = normalize(sunPosition);
                        vec3 viewDir = normalize(vWorldPosition);
                        float sunDot = dot(viewDir, sunDir);
                        float sunGlow = pow(max(0.0, sunDot), 32.0) * 0.5;
                        float sunCore = pow(max(0.0, sunDot), 256.0) * 2.0;
                        
                        skyColor += sunColor * (sunGlow + sunCore);
                        
                        // Atmospheric haze near horizon
                        float haze = 1.0 - abs(h);
                        haze = pow(haze, 3.0) * 0.3;
                        skyColor = mix(skyColor, horizonColor, haze);
                        
                        gl_FragColor = vec4(skyColor, 1.0);
                    }
                `
            };

            const skyGeo = new THREE.SphereGeometry(5000, 64, 64);
            const skyMat = new THREE.ShaderMaterial({
                uniforms: skyShader.uniforms,
                vertexShader: skyShader.vertexShader,
                fragmentShader: skyShader.fragmentShader,
                side: THREE.BackSide
            });

            const sky = new THREE.Mesh(skyGeo, skyMat);
            sky.name = 'sky';
            scene.add(sky);
        }

        // ========================================
        // SUN
        // ========================================
        function createSun() {
            const sunGeo = new THREE.SphereGeometry(80, 32, 32);
            const sunMat = new THREE.MeshBasicMaterial({
                color: 0xffaa33,
                transparent: true,
                opacity: 0.95
            });
            const sun = new THREE.Mesh(sunGeo, sunMat);
            sun.position.set(-800, 200, -2000);
            sun.name = 'sun';
            scene.add(sun);

            // Sun corona
            const coronaGeo = new THREE.SphereGeometry(150, 32, 32);
            const coronaMat = new THREE.MeshBasicMaterial({
                color: 0xff6622,
                transparent: true,
                opacity: 0.3
            });
            const corona = new THREE.Mesh(coronaGeo, coronaMat);
            sun.add(corona);

            // Outer glow
            const glowGeo = new THREE.SphereGeometry(300, 32, 32);
            const glowMat = new THREE.MeshBasicMaterial({
                color: 0xff4400,
                transparent: true,
                opacity: 0.1
            });
            const glow = new THREE.Mesh(glowGeo, glowMat);
            sun.add(glow);
        }

        // ========================================
        // PROCEDURAL TERRAIN WITH NOISE
        // ========================================
        function createProceduralTerrain() {
            const terrainGroup = new THREE.Group();
            terrainGroup.name = 'terrain';

            // Create multiple mountain ranges at different distances
            const ranges = [
                { z: -3000, scale: 1.5, color1: 0x1a1a2e, color2: 0x2d2d4a, snowLine: 0.7 },
                { z: -2000, scale: 1.2, color1: 0x252540, color2: 0x3a3a5a, snowLine: 0.75 },
                { z: -1200, scale: 1.0, color1: 0x2a2a45, color2: 0x454565, snowLine: 0.8 },
                { z: -600, scale: 0.7, color1: 0x353555, color2: 0x505070, snowLine: 0.85 }
            ];

            ranges.forEach((range, rangeIndex) => {
                const width = 6000;
                const depth = 400;
                const segmentsX = 200;
                const segmentsY = 20;

                const geometry = new THREE.PlaneGeometry(width, depth, segmentsX, segmentsY);
                const positions = geometry.attributes.position.array;
                const colors = new Float32Array(positions.length);

                for (let i = 0; i < positions.length; i += 3) {
                    const x = positions[i];
                    const y = positions[i + 1];

                    // Multi-octave noise for realistic mountains
                    let height = 0;
                    height += SimplexNoise.fbm(x * 0.0008, rangeIndex * 100, 6, 0.5, 2.0) * 400 * range.scale;
                    height += SimplexNoise.fbm(x * 0.003, rangeIndex * 100 + 50, 4, 0.5, 2.0) * 150 * range.scale;
                    height += SimplexNoise.fbm(x * 0.01, rangeIndex * 100 + 100, 3, 0.5, 2.0) * 50 * range.scale;

                    // Add some peaks
                    const peakNoise = SimplexNoise.noise2D(x * 0.001, rangeIndex * 10);
                    if (peakNoise > 0.3) {
                        height += (peakNoise - 0.3) * 300 * range.scale;
                    }

                    // Ensure minimum height and taper at edges
                    const edgeFactor = 1 - Math.pow(Math.abs(x) / (width * 0.5), 2);
                    height *= Math.max(0, edgeFactor);
                    height = Math.max(0, height);

                    positions[i + 2] = height;

                    // Vertex colors for gradient and snow
                    const normalizedHeight = height / (600 * range.scale);
                    const color = new THREE.Color();

                    if (normalizedHeight > range.snowLine) {
                        // Snow caps with variation
                        const snowBlend = (normalizedHeight - range.snowLine) / (1 - range.snowLine);
                        color.setHex(range.color2).lerp(new THREE.Color(0xeeeeff), snowBlend * 0.8);
                    } else {
                        // Mountain body gradient
                        color.setHex(range.color1).lerp(new THREE.Color(range.color2), normalizedHeight);
                    }

                    colors[i] = color.r;
                    colors[i + 1] = color.g;
                    colors[i + 2] = color.b;
                }

                geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
                geometry.computeVertexNormals();

                const material = new THREE.MeshStandardMaterial({
                    vertexColors: true,
                    roughness: 0.9,
                    metalness: 0.1,
                    flatShading: true
                });

                const mesh = new THREE.Mesh(geometry, material);
                mesh.rotation.x = -Math.PI / 2;
                mesh.position.set(0, -50, range.z);

                terrainGroup.add(mesh);
            });

            // Ground plane
            const groundGeo = new THREE.PlaneGeometry(10000, 5000);
            const groundMat = new THREE.MeshStandardMaterial({
                color: 0x1a1a25,
                roughness: 0.95,
                metalness: 0.0
            });
            const ground = new THREE.Mesh(groundGeo, groundMat);
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -50;
            terrainGroup.add(ground);

            scene.add(terrainGroup);
            terrain = terrainGroup;
        }

        // ========================================
        // REALISTIC VOLUMETRIC CLOUDS
        // ========================================
        function createRealisticClouds() {
            const cloudShader = {
                uniforms: {
                    time: { value: 0 },
                    opacity: { value: 0.6 },
                    cloudColor: { value: new THREE.Color(0xfff5e6) },
                    sunColor: { value: new THREE.Color(0xffaa55) }
                },
                vertexShader: `
                    varying vec2 vUv;
                    varying vec3 vPosition;
                    void main() {
                        vUv = uv;
                        vPosition = position;
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                    }
                `,
                fragmentShader: `
                    uniform float time;
                    uniform float opacity;
                    uniform vec3 cloudColor;
                    uniform vec3 sunColor;
                    varying vec2 vUv;
                    varying vec3 vPosition;
                    
                    // Simplex noise functions
                    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
                    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
                    
                    float snoise(vec3 v) {
                        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
                        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
                        vec3 i = floor(v + dot(v, C.yyy));
                        vec3 x0 = v - i + dot(i, C.xxx);
                        vec3 g = step(x0.yzx, x0.xyz);
                        vec3 l = 1.0 - g;
                        vec3 i1 = min(g.xyz, l.zxy);
                        vec3 i2 = max(g.xyz, l.zxy);
                        vec3 x1 = x0 - i1 + C.xxx;
                        vec3 x2 = x0 - i2 + C.yyy;
                        vec3 x3 = x0 - D.yyy;
                        i = mod289(i);
                        vec4 p = permute(permute(permute(
                            i.z + vec4(0.0, i1.z, i2.z, 1.0))
                            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
                        float n_ = 0.142857142857;
                        vec3 ns = n_ * D.wyz - D.xzx;
                        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
                        vec4 x_ = floor(j * ns.z);
                        vec4 y_ = floor(j - 7.0 * x_);
                        vec4 x = x_ *ns.x + ns.yyyy;
                        vec4 y = y_ *ns.x + ns.yyyy;
                        vec4 h = 1.0 - abs(x) - abs(y);
                        vec4 b0 = vec4(x.xy, y.xy);
                        vec4 b1 = vec4(x.zw, y.zw);
                        vec4 s0 = floor(b0)*2.0 + 1.0;
                        vec4 s1 = floor(b1)*2.0 + 1.0;
                        vec4 sh = -step(h, vec4(0.0));
                        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
                        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
                        vec3 p0 = vec3(a0.xy, h.x);
                        vec3 p1 = vec3(a0.zw, h.y);
                        vec3 p2 = vec3(a1.xy, h.z);
                        vec3 p3 = vec3(a1.zw, h.w);
                        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
                        p0 *= norm.x;
                        p1 *= norm.y;
                        p2 *= norm.z;
                        p3 *= norm.w;
                        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
                        m = m * m;
                        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
                    }
                    
                    float fbm(vec3 p) {
                        float value = 0.0;
                        float amplitude = 0.5;
                        float frequency = 1.0;
                        for (int i = 0; i < 5; i++) {
                            value += amplitude * snoise(p * frequency);
                            amplitude *= 0.5;
                            frequency *= 2.0;
                        }
                        return value;
                    }
                    
                    void main() {
                        vec3 pos = vec3(vUv * 4.0, time * 0.02);
                        float noise = fbm(pos);
                        noise = (noise + 1.0) * 0.5;
                        noise = smoothstep(0.3, 0.7, noise);
                        
                        // Edge fade
                        float edgeFade = 1.0 - pow(length(vUv - 0.5) * 2.0, 2.0);
                        edgeFade = max(0.0, edgeFade);
                        
                        // Lighting from sun
                        float sunLight = smoothstep(-0.5, 0.5, vUv.x - 0.3);
                        vec3 finalColor = mix(cloudColor, sunColor, sunLight * 0.4);
                        
                        float alpha = noise * edgeFade * opacity;
                        gl_FragColor = vec4(finalColor, alpha);
                    }
                `
            };

            // Create multiple cloud layers
            const cloudConfigs = [
                { y: 400, z: -1500, scale: 2000, opacity: 0.5 },
                { y: 350, z: -1000, scale: 1500, opacity: 0.4 },
                { y: 500, z: -2000, scale: 2500, opacity: 0.6 },
                { y: 300, z: -800, scale: 1200, opacity: 0.35 },
                { y: 450, z: -1800, scale: 1800, opacity: 0.45 }
            ];

            cloudConfigs.forEach((config, index) => {
                const cloudGeo = new THREE.PlaneGeometry(config.scale, config.scale * 0.4, 32, 32);
                const cloudMat = new THREE.ShaderMaterial({
                    uniforms: {
                        ...cloudShader.uniforms,
                        opacity: { value: config.opacity }
                    },
                    vertexShader: cloudShader.vertexShader,
                    fragmentShader: cloudShader.fragmentShader,
                    transparent: true,
                    depthWrite: false,
                    side: THREE.DoubleSide
                });

                const cloud = new THREE.Mesh(cloudGeo, cloudMat);
                cloud.position.set((Math.random() - 0.5) * 2000, config.y, config.z);
                cloud.rotation.x = -Math.PI / 6;
                cloud.userData = { speed: 0.1 + Math.random() * 0.1, index };

                scene.add(cloud);
                cloudLayers.push(cloud);
            });
        }

        // ========================================
        // ATMOSPHERIC PARTICLES (Dust, pollen, fireflies)
        // ========================================
        function createAtmosphericParticles() {
            // Golden dust particles
            const dustCount = 5000;
            const dustPositions = new Float32Array(dustCount * 3);
            const dustColors = new Float32Array(dustCount * 3);
            const dustSizes = new Float32Array(dustCount);

            for (let i = 0; i < dustCount; i++) {
                const i3 = i * 3;
                dustPositions[i3] = (Math.random() - 0.5) * 3000;
                dustPositions[i3 + 1] = Math.random() * 500 + 50;
                dustPositions[i3 + 2] = (Math.random() - 0.5) * 2000 - 500;

                // Golden to white color variation
                const brightness = 0.7 + Math.random() * 0.3;
                dustColors[i3] = brightness;
                dustColors[i3 + 1] = brightness * 0.85;
                dustColors[i3 + 2] = brightness * 0.6;

                dustSizes[i] = Math.random() * 4 + 1;
            }

            const dustGeo = new THREE.BufferGeometry();
            dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
            dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));
            dustGeo.setAttribute('size', new THREE.BufferAttribute(dustSizes, 1));

            const dustMat = new THREE.PointsMaterial({
                size: 3,
                vertexColors: true,
                transparent: true,
                opacity: 0.6,
                blending: THREE.AdditiveBlending,
                sizeAttenuation: true
            });

            const dustParticles = new THREE.Points(dustGeo, dustMat);
            dustParticles.name = 'dustParticles';
            scene.add(dustParticles);
            particleSystems.push(dustParticles);

            // Firefly-like particles
            const fireflyCount = 200;
            const fireflyPositions = new Float32Array(fireflyCount * 3);
            const fireflySizes = new Float32Array(fireflyCount);

            for (let i = 0; i < fireflyCount; i++) {
                const i3 = i * 3;
                fireflyPositions[i3] = (Math.random() - 0.5) * 2000;
                fireflyPositions[i3 + 1] = Math.random() * 200 + 20;
                fireflyPositions[i3 + 2] = (Math.random() - 0.5) * 1000 - 200;
                fireflySizes[i] = Math.random() * 8 + 4;
            }

            const fireflyGeo = new THREE.BufferGeometry();
            fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));

            const fireflyMat = new THREE.PointsMaterial({
                size: 6,
                color: 0xffdd44,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending
            });

            const fireflyParticles = new THREE.Points(fireflyGeo, fireflyMat);
            fireflyParticles.name = 'fireflyParticles';
            scene.add(fireflyParticles);
            particleSystems.push(fireflyParticles);
        }

        // ========================================
        // GOD RAYS (Crepuscular rays)
        // ========================================
        function createGodRays() {
            const rayCount = 12;
            const rayGroup = new THREE.Group();
            rayGroup.name = 'godRays';

            for (let i = 0; i < rayCount; i++) {
                const rayGeo = new THREE.PlaneGeometry(50 + Math.random() * 100, 2000);
                const rayMat = new THREE.MeshBasicMaterial({
                    color: 0xffdd88,
                    transparent: true,
                    opacity: 0.03 + Math.random() * 0.03,
                    side: THREE.DoubleSide,
                    blending: THREE.AdditiveBlending
                });

                const ray = new THREE.Mesh(rayGeo, rayMat);

                const angle = (i / rayCount) * Math.PI * 0.4 - Math.PI * 0.2;
                ray.position.set(-800 + i * 100, 400, -1500);
                ray.rotation.z = angle;
                ray.rotation.y = Math.PI / 6;

                rayGroup.add(ray);
            }

            scene.add(rayGroup);
            godRays = rayGroup;
        }

        // ========================================
        // WATER / LAKE
        // ========================================
        function createWater() {
            const waterGeo = new THREE.PlaneGeometry(4000, 2000, 64, 64);
            const waterMat = new THREE.MeshStandardMaterial({
                color: 0x1a3050,
                metalness: 0.9,
                roughness: 0.1,
                transparent: true,
                opacity: 0.8
            });

            const water = new THREE.Mesh(waterGeo, waterMat);
            water.rotation.x = -Math.PI / 2;
            water.position.set(0, -45, -800);
            water.name = 'water';
            scene.add(water);
        }

        // ========================================
        // DISTANT TEMPLE SILHOUETTES
        // ========================================
        function createDistantTemples() {
            const templeGroup = new THREE.Group();
            templeGroup.name = 'temples';

            const templePositions = [
                { x: -1200, z: -2500, scale: 1.2 },
                { x: 0, z: -2800, scale: 1.5 },
                { x: 1000, z: -2300, scale: 1.0 },
                { x: -600, z: -2000, scale: 0.8 },
                { x: 800, z: -2600, scale: 1.1 }
            ];

            templePositions.forEach(pos => {
                const temple = new THREE.Group();

                // Main structure
                const baseGeo = new THREE.BoxGeometry(60 * pos.scale, 100 * pos.scale, 40 * pos.scale);
                const baseMat = new THREE.MeshStandardMaterial({
                    color: 0x0a0a15,
                    roughness: 0.9
                });
                const base = new THREE.Mesh(baseGeo, baseMat);
                temple.add(base);

                // Shikhara (spire) - more detailed
                const spireGeo = new THREE.ConeGeometry(25 * pos.scale, 120 * pos.scale, 8);
                const spire = new THREE.Mesh(spireGeo, baseMat);
                spire.position.y = 110 * pos.scale;
                temple.add(spire);

                // Golden finial
                const finialGeo = new THREE.SphereGeometry(8 * pos.scale, 16, 16);
                const finialMat = new THREE.MeshBasicMaterial({
                    color: 0xffaa33,
                    transparent: true,
                    opacity: 0.9
                });
                const finial = new THREE.Mesh(finialGeo, finialMat);
                finial.position.y = 175 * pos.scale;
                temple.add(finial);

                // Secondary spires
                for (let i = 0; i < 4; i++) {
                    const angle = (i / 4) * Math.PI * 2;
                    const smallSpire = new THREE.Mesh(
                        new THREE.ConeGeometry(12 * pos.scale, 60 * pos.scale, 6),
                        baseMat
                    );
                    smallSpire.position.set(
                        Math.cos(angle) * 30 * pos.scale,
                        70 * pos.scale,
                        Math.sin(angle) * 20 * pos.scale
                    );
                    temple.add(smallSpire);
                }

                temple.position.set(pos.x, 100, pos.z);
                templeGroup.add(temple);
            });

            scene.add(templeGroup);
        }

        // ========================================
        // LIGHTING
        // ========================================
        function createLighting() {
            // Ambient
            const ambient = new THREE.AmbientLight(0x404060, 0.4);
            scene.add(ambient);

            // Sun directional light
            const sunLight = new THREE.DirectionalLight(0xffaa55, 1.2);
            sunLight.position.set(-500, 300, -1000);
            scene.add(sunLight);

            // Fill light
            const fillLight = new THREE.DirectionalLight(0x6688cc, 0.3);
            fillLight.position.set(500, 200, 500);
            scene.add(fillLight);

            // Hemisphere light
            const hemiLight = new THREE.HemisphereLight(0xffddaa, 0x222244, 0.5);
            scene.add(hemiLight);
        }

        // ========================================
        // ANIMATION
        // ========================================
        function animate() {
            requestAnimationFrame(animate);
            time += 0.016;

            // Animate clouds
            cloudLayers.forEach(cloud => {
                if (cloud.visible) {
                    cloud.material.uniforms.time.value = time;
                    cloud.position.x += cloud.userData.speed;
                    if (cloud.position.x > 2000) cloud.position.x = -2000;
                }
            });

            // Animate particles
            particleSystems.forEach(ps => {
                if (ps.visible) {
                    const positions = ps.geometry.attributes.position.array;
                    for (let i = 0; i < positions.length; i += 3) {
                        // Gentle floating motion
                        positions[i] += Math.sin(time + i) * 0.1;
                        positions[i + 1] += Math.sin(time * 0.5 + i * 0.1) * 0.05;

                        // Reset particles that float too high
                        if (positions[i + 1] > 600) {
                            positions[i + 1] = 50;
                        }
                    }
                    ps.geometry.attributes.position.needsUpdate = true;
                }
            });

            // Animate god rays
            if (godRays && godRays.visible) {
                godRays.children.forEach((ray, i) => {
                    ray.material.opacity = 0.02 + Math.sin(time * 0.5 + i) * 0.015;
                });
            }

            // Subtle camera movement
            camera.position.x = Math.sin(time * 0.1) * 20;
            camera.position.y = 150 + Math.sin(time * 0.15) * 10;

            composer.render();
        }

        // ========================================
        // CONTROLS
        // ========================================
        function toggleEffect(effect) {
            effectsVisible[effect] = !effectsVisible[effect];

            switch (effect) {
                case 'terrain':
                    if (terrain) terrain.visible = effectsVisible.terrain;
                    break;
                case 'clouds':
                    cloudLayers.forEach(c => c.visible = effectsVisible.clouds);
                    break;
                case 'particles':
                    particleSystems.forEach(p => p.visible = effectsVisible.particles);
                    break;
                case 'godrays':
                    if (godRays) godRays.visible = effectsVisible.godrays;
                    break;
            }
        }

        function changeTimeOfDay() {
            const times = ['dawn', 'day', 'sunset', 'night'];
            const currentIndex = times.indexOf(timeOfDay);
            timeOfDay = times[(currentIndex + 1) % times.length];

            // Update sky colors based on time
            const sky = scene.getObjectByName('sky');
            if (sky) {
                const palettes = {
                    dawn: { top: 0x1a0a3a, horizon: 0xff8866, bottom: 0x2a1020 },
                    day: { top: 0x1e4488, horizon: 0x88ccff, bottom: 0x445588 },
                    sunset: { top: 0x0a0a2a, horizon: 0xff6b35, bottom: 0x1a0a10 },
                    night: { top: 0x000011, horizon: 0x112244, bottom: 0x000008 }
                };
                const p = palettes[timeOfDay];
                sky.material.uniforms.topColor.value.setHex(p.top);
                sky.material.uniforms.horizonColor.value.setHex(p.horizon);
                sky.material.uniforms.bottomColor.value.setHex(p.bottom);
            }

            console.log('Time:', timeOfDay);
        }

        function onResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            composer.setSize(window.innerWidth, window.innerHeight);
        }

        function onKeyDown(event) {
            if (event.code === 'Space') {
                event.preventDefault();
                changeTimeOfDay();
            }
        }

        // ========================================
        // DIALOGUE
        // ========================================
        const dialogues = [
            { speaker: "Apsara", text: "Behold the Divine Realm... where mountains touch the heavens and sacred temples stand eternal.", showApsara: true, showGandharva: false },
            { speaker: "Gandharva", text: "These peaks have witnessed the birth of the Vedas. Each stone resonates with ancient hymns.", showApsara: true, showGandharva: true },
            { speaker: "Apsara", text: "The golden light you see... it is Agni's blessing, the sacred fire that illuminates all worlds.", showApsara: true, showGandharva: true },
            { speaker: "Gandharva", text: "Look at how the clouds dance with the god rays. This is the breath of Vayu, painting the sky.", showApsara: true, showGandharva: true },
            { speaker: "Apsara", text: "The temples in the distance guard knowledge older than time itself.", showApsara: true, showGandharva: true },
            { speaker: "Gandharva", text: "May this vision stay with you, Seeker. It is a glimpse of what awaits the enlightened.", showApsara: true, showGandharva: true }
        ];

        let currentDialogueIndex = -1;

        function startDialogue() {
            currentDialogueIndex = 0;
            document.getElementById('dialogueOverlay').style.display = 'block';
            document.getElementById('canvas-container').classList.add('blurred');
            document.getElementById('blurOverlay').classList.add('active');
            showDialogue();
        }

        function showDialogue() {
            if (currentDialogueIndex < 0 || currentDialogueIndex >= dialogues.length) {
                endDialogue();
                return;
            }

            const d = dialogues[currentDialogueIndex];
            document.getElementById('speakerName').textContent = d.speaker;
            typeText(d.text);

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
            const el = document.getElementById('dialogueText');
            el.textContent = '';
            let i = 0;
            const interval = setInterval(() => {
                if (i < text.length) {
                    el.textContent += text[i];
                    i++;
                } else {
                    clearInterval(interval);
                }
            }, 25);
        }

        function nextDialogue() {
            currentDialogueIndex++;
            if (currentDialogueIndex >= dialogues.length) endDialogue();
            else showDialogue();
        }

        function previousDialogue() {
            if (currentDialogueIndex > 0) {
                currentDialogueIndex--;
                showDialogue();
            }
        }

        function endDialogue() {
            document.getElementById('dialogueOverlay').style.display = 'none';
            document.getElementById('apsaraSprite').classList.remove('show', 'speaking', 'non-speaking');
            document.getElementById('gandharvaSprite').classList.remove('show', 'speaking', 'non-speaking');
            document.getElementById('canvas-container').classList.remove('blurred');
            document.getElementById('blurOverlay').classList.remove('active');
            currentDialogueIndex = -1;
        }

        init();

