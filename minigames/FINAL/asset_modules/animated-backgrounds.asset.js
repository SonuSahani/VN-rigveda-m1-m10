/*
This file: JS for the animated-backgrounds scene. What this code does: This JS file runs the Animated Backgrounds scene. It paints the full-screen canvas backgrounds, switches between temple/forest/night/river/dawn/fire/cosmic/mountain looks, and updates the current scene label. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching animated-backgrounds.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('animated-backgrounds', target)
*/

const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');
        let W, H;
        let currentScene = 'temple';
        let particles = [];
        let time = 0;

        function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
        resize();
        window.addEventListener('resize', resize);

        // ========== SCENES ==========
        const scenes = {
            temple: { name: 'Sacred Temple', particleCount: 40 },
            forest: { name: 'Divine Forest', particleCount: 60 },
            night: { name: 'Starry Night', particleCount: 300 },
            river: { name: 'Sacred River', particleCount: 30 },
            dawn: { name: 'Divine Dawn', particleCount: 25 },
            fire: { name: 'Sacrificial Fire', particleCount: 80 },
            cosmic: { name: 'Cosmic Realm', particleCount: 150 },
            mountain: { name: 'Holy Mountains', particleCount: 20 }
        };

        // ========== TINY PARTICLE CLASS ==========
        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * W;
                this.y = Math.random() * H;
                this.size = Math.random() * 1.2 + 0.3; // Very small
                this.baseOpacity = Math.random() * 0.3 + 0.1;
                this.opacity = this.baseOpacity;
                this.phase = Math.random() * Math.PI * 2;

                // Very slow, subtle movement
                this.vx = (Math.random() - 0.5) * 0.05;
                this.vy = (Math.random() - 0.5) * 0.05;

                if (currentScene === 'fire') {
                    this.x = W * 0.5 + (Math.random() - 0.5) * 150;
                    this.y = H * 0.9;
                    this.vy = -Math.random() * 0.3 - 0.1;
                    this.size = Math.random() * 1 + 0.5;
                } else if (currentScene === 'night') {
                    this.vx = 0; this.vy = 0;
                    this.size = Math.random() * 1 + 0.2;
                } else if (currentScene === 'river') {
                    this.y = H * 0.65 + Math.random() * H * 0.25;
                    this.vx = Math.random() * 0.08 + 0.02;
                }
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.phase += 0.01;

                // Subtle twinkle
                if (currentScene === 'night' || currentScene === 'cosmic') {
                    this.opacity = this.baseOpacity + Math.sin(this.phase) * 0.15;
                }

                if (currentScene === 'fire') {
                    this.opacity = this.baseOpacity * (1 - (H * 0.9 - this.y) / (H * 0.6));
                    if (this.y < H * 0.3) this.reset();
                }

                if (this.x < -5 || this.x > W + 5 || this.y < -5 || this.y > H + 5) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

                let color;
                switch (currentScene) {
                    case 'temple': color = `rgba(212,175,55,${this.opacity})`; break;
                    case 'forest': color = `rgba(150,220,120,${this.opacity})`; break;
                    case 'night': case 'cosmic': color = `rgba(255,255,255,${this.opacity})`; break;
                    case 'river': color = `rgba(180,220,255,${this.opacity})`; break;
                    case 'dawn': color = `rgba(255,200,150,${this.opacity})`; break;
                    case 'fire': color = `rgba(255,${150 + Math.random() * 50},50,${this.opacity})`; break;
                    case 'mountain': color = `rgba(200,220,255,${this.opacity})`; break;
                    default: color = `rgba(255,255,255,${this.opacity})`;
                }
                ctx.fillStyle = color;
                ctx.fill();
            }
        }

        // ========== DETAILED BACKGROUND DRAWING ==========
        function drawBackground() {
            switch (currentScene) {
                case 'temple': drawTempleScene(); break;
                case 'forest': drawForestScene(); break;
                case 'night': drawNightScene(); break;
                case 'river': drawRiverScene(); break;
                case 'dawn': drawDawnScene(); break;
                case 'fire': drawFireScene(); break;
                case 'cosmic': drawCosmicScene(); break;
                case 'mountain': drawMountainScene(); break;
            }
        }

        // ===== TEMPLE =====
        function drawTempleScene() {
            // Sky gradient
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#0a0812');
            sky.addColorStop(0.4, '#1a1025');
            sky.addColorStop(0.7, '#251530');
            sky.addColorStop(1, '#0a0810');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);

            // Distant temple silhouette
            ctx.fillStyle = '#151018';
            ctx.beginPath();
            ctx.moveTo(W * 0.3, H * 0.5);
            ctx.lineTo(W * 0.35, H * 0.25);
            ctx.lineTo(W * 0.4, H * 0.5);
            ctx.lineTo(W * 0.6, H * 0.5);
            ctx.lineTo(W * 0.65, H * 0.2);
            ctx.lineTo(W * 0.7, H * 0.5);
            ctx.lineTo(W * 0.7, H);
            ctx.lineTo(W * 0.3, H);
            ctx.fill();

            // Pillars (detailed)
            for (let i = 0; i < 7; i++) {
                const x = W * 0.1 + i * W * 0.12;
                drawPillar(x, H * 0.35, 20, H * 0.4);
            }

            // Floor
            ctx.fillStyle = '#0c0a10';
            ctx.fillRect(0, H * 0.75, W, H * 0.25);

            // Floor tiles pattern
            ctx.strokeStyle = 'rgba(212,175,55,0.05)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 20; i++) {
                ctx.beginPath();
                ctx.moveTo(i * W / 15, H * 0.75);
                ctx.lineTo(i * W / 15 + W * 0.1, H);
                ctx.stroke();
            }

            // Diyas (small oil lamps) - very subtle glow
            for (let i = 0; i < 12; i++) {
                const x = W * 0.08 + i * W * 0.08;
                const flicker = Math.sin(time * 0.05 + i * 0.7) * 2;

                // Outer glow
                const glow = ctx.createRadialGradient(x, H * 0.74, 0, x, H * 0.74, 25 + flicker);
                glow.addColorStop(0, 'rgba(255,180,80,0.15)');
                glow.addColorStop(1, 'transparent');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(x, H * 0.74, 25 + flicker, 0, Math.PI * 2);
                ctx.fill();

                // Flame
                ctx.fillStyle = `rgba(255,200,100,${0.6 + Math.sin(time * 0.08 + i) * 0.2})`;
                ctx.beginPath();
                ctx.arc(x, H * 0.74, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function drawPillar(x, y, w, h) {
            // Main shaft
            const grad = ctx.createLinearGradient(x, 0, x + w, 0);
            grad.addColorStop(0, '#1a1520');
            grad.addColorStop(0.5, '#252030');
            grad.addColorStop(1, '#1a1520');
            ctx.fillStyle = grad;
            ctx.fillRect(x, y, w, h);

            // Base
            ctx.fillStyle = '#201825';
            ctx.fillRect(x - 5, y + h - 15, w + 10, 15);
            ctx.fillRect(x - 8, y + h - 5, w + 16, 5);

            // Capital
            ctx.fillRect(x - 5, y, w + 10, 12);
            ctx.fillRect(x - 8, y + 12, w + 16, 5);

            // Subtle carving lines
            ctx.strokeStyle = 'rgba(212,175,55,0.03)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(x + 3, y + 20 + i * h / 6);
                ctx.lineTo(x + w - 3, y + 20 + i * h / 6);
                ctx.stroke();
            }
        }

        // ===== FOREST =====
        function drawForestScene() {
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#050a08');
            sky.addColorStop(0.5, '#0a1510');
            sky.addColorStop(1, '#030805');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);

            // Far trees (many, small)
            ctx.fillStyle = '#0a1812';
            for (let i = 0; i < 40; i++) {
                const x = i * W / 30 - 20;
                const h = 80 + Math.sin(i * 0.5) * 40;
                drawTree(x, H * 0.55, h, 0.6);
            }

            // Mid trees
            ctx.fillStyle = '#081510';
            for (let i = 0; i < 25; i++) {
                const x = i * W / 18 - 30;
                const h = 120 + Math.sin(i * 0.7) * 50;
                drawTree(x, H * 0.6, h, 0.8);
            }

            // Near trees
            ctx.fillStyle = '#051008';
            for (let i = 0; i < 12; i++) {
                const x = i * W / 8 - 50;
                const h = 200 + Math.sin(i * 0.9) * 60;
                drawTree(x, H * 0.7, h, 1);
            }

            // Ground with grass suggestion
            ctx.fillStyle = '#030805';
            ctx.fillRect(0, H * 0.7, W, H * 0.3);

            // Subtle mist
            const mist = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.7);
            mist.addColorStop(0, 'transparent');
            mist.addColorStop(1, 'rgba(100,150,120,0.08)');
            ctx.fillStyle = mist;
            ctx.fillRect(0, H * 0.5, W, H * 0.2);
        }

        function drawTree(x, baseY, h, scale) {
            const w = 25 * scale;
            // Trunk
            ctx.fillRect(x + w * 0.4, baseY - h * 0.15, w * 0.2, h * 0.15);
            // Foliage layers
            for (let j = 0; j < 4; j++) {
                ctx.beginPath();
                ctx.moveTo(x, baseY - j * h * 0.2);
                ctx.lineTo(x + w * 0.5, baseY - h * 0.25 - j * h * 0.2);
                ctx.lineTo(x + w, baseY - j * h * 0.2);
                ctx.fill();
            }
        }

        // ===== NIGHT =====
        function drawNightScene() {
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#020208');
            sky.addColorStop(0.5, '#050510');
            sky.addColorStop(1, '#0a0a15');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);

            // Moon
            const moonX = W * 0.75, moonY = H * 0.18, moonR = 40;
            const moonGlow = ctx.createRadialGradient(moonX, moonY, moonR * 0.3, moonX, moonY, moonR * 4);
            moonGlow.addColorStop(0, 'rgba(200,210,230,0.15)');
            moonGlow.addColorStop(0.5, 'rgba(150,160,200,0.05)');
            moonGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = moonGlow;
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR * 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#e8eef8';
            ctx.beginPath();
            ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
            ctx.fill();

            // Moon craters (subtle)
            ctx.fillStyle = 'rgba(180,190,210,0.3)';
            ctx.beginPath();
            ctx.arc(moonX - 10, moonY - 5, 8, 0, Math.PI * 2);
            ctx.arc(moonX + 12, moonY + 8, 5, 0, Math.PI * 2);
            ctx.arc(moonX - 5, moonY + 12, 4, 0, Math.PI * 2);
            ctx.fill();

            // Ground silhouette
            ctx.fillStyle = '#050508';
            ctx.beginPath();
            ctx.moveTo(0, H * 0.8);
            for (let x = 0; x <= W; x += 30) {
                ctx.lineTo(x, H * 0.8 - Math.sin(x * 0.01) * 20 - Math.random() * 5);
            }
            ctx.lineTo(W, H);
            ctx.lineTo(0, H);
            ctx.fill();
        }

        // ===== RIVER =====
        function drawRiverScene() {
            const sky = ctx.createLinearGradient(0, 0, 0, H * 0.5);
            sky.addColorStop(0, '#0a1218');
            sky.addColorStop(1, '#152025');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);

            // Banks
            ctx.fillStyle = '#0a1015';
            ctx.fillRect(0, H * 0.55, W, H * 0.1);

            // Water
            const water = ctx.createLinearGradient(0, H * 0.6, 0, H);
            water.addColorStop(0, '#152535');
            water.addColorStop(0.5, '#1a3040');
            water.addColorStop(1, '#101825');
            ctx.fillStyle = water;
            ctx.fillRect(0, H * 0.6, W, H * 0.4);

            // Water reflections (subtle horizontal lines)
            ctx.strokeStyle = 'rgba(150,200,255,0.03)';
            ctx.lineWidth = 1;
            for (let y = H * 0.62; y < H; y += 8) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                for (let x = 0; x < W; x += 20) {
                    ctx.lineTo(x, y + Math.sin(x * 0.02 + time * 0.01) * 1.5);
                }
                ctx.stroke();
            }

            // Lotuses
            for (let i = 0; i < 6; i++) {
                const x = W * 0.1 + i * W * 0.15;
                const y = H * 0.68 + Math.sin(time * 0.015 + i) * 2;
                drawLotus(x, y);
            }
        }

        function drawLotus(x, y) {
            // Leaf
            ctx.fillStyle = 'rgba(60,100,80,0.6)';
            ctx.beginPath();
            ctx.ellipse(x, y + 5, 12, 6, 0, 0, Math.PI * 2);
            ctx.fill();

            // Petals
            ctx.fillStyle = 'rgba(255,180,200,0.8)';
            for (let i = 0; i < 6; i++) {
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(i * Math.PI / 3);
                ctx.beginPath();
                ctx.ellipse(0, -6, 3, 7, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            // Center
            ctx.fillStyle = 'rgba(255,220,100,0.9)';
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        // ===== DAWN =====
        function drawDawnScene() {
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#1a1520');
            sky.addColorStop(0.3, '#3a2035');
            sky.addColorStop(0.5, '#6a3545');
            sky.addColorStop(0.7, '#8a4550');
            sky.addColorStop(1, '#2a1520');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);

            // Sun
            const sunX = W * 0.5, sunY = H * 0.45;
            const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 200);
            sunGlow.addColorStop(0, 'rgba(255,200,120,0.4)');
            sunGlow.addColorStop(0.3, 'rgba(255,150,100,0.15)');
            sunGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = sunGlow;
            ctx.beginPath();
            ctx.arc(sunX, sunY, 200, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(255,220,180,0.9)';
            ctx.beginPath();
            ctx.arc(sunX, sunY, 35, 0, Math.PI * 2);
            ctx.fill();

            // Horizon hills
            ctx.fillStyle = '#201520';
            ctx.beginPath();
            ctx.moveTo(0, H * 0.7);
            for (let x = 0; x <= W; x += 40) {
                ctx.lineTo(x, H * 0.7 - Math.sin(x * 0.008) * 30 - Math.sin(x * 0.003) * 50);
            }
            ctx.lineTo(W, H);
            ctx.lineTo(0, H);
            ctx.fill();

            // Ground
            ctx.fillStyle = '#151015';
            ctx.fillRect(0, H * 0.75, W, H * 0.25);
        }

        // ===== FIRE =====
        function drawFireScene() {
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#0a0505');
            sky.addColorStop(0.4, '#1a0a08');
            sky.addColorStop(0.7, '#251510');
            sky.addColorStop(1, '#0a0505');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);

            // Fire glow on ceiling
            const ceilingGlow = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, H * 0.8);
            ceilingGlow.addColorStop(0, 'rgba(255,100,30,0.1)');
            ceilingGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = ceilingGlow;
            ctx.fillRect(0, 0, W, H);

            // Fire pit
            ctx.fillStyle = '#0a0505';
            ctx.beginPath();
            ctx.ellipse(W / 2, H * 0.88, 100, 25, 0, 0, Math.PI * 2);
            ctx.fill();

            // Fire base glow
            const fireGlow = ctx.createRadialGradient(W / 2, H * 0.82, 0, W / 2, H * 0.82, 120);
            fireGlow.addColorStop(0, 'rgba(255,150,50,0.4)');
            fireGlow.addColorStop(0.5, 'rgba(255,80,20,0.15)');
            fireGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = fireGlow;
            ctx.beginPath();
            ctx.arc(W / 2, H * 0.82, 120, 0, Math.PI * 2);
            ctx.fill();

            // Ground
            ctx.fillStyle = '#080505';
            ctx.fillRect(0, H * 0.9, W, H * 0.1);
        }

        // ===== COSMIC =====
        function drawCosmicScene() {
            ctx.fillStyle = '#030308';
            ctx.fillRect(0, 0, W, H);

            // Nebula clouds (very subtle)
            const nebulaColors = [
                { x: W * 0.3, y: H * 0.3, color: 'rgba(100,50,150,0.08)' },
                { x: W * 0.7, y: H * 0.5, color: 'rgba(50,100,150,0.06)' },
                { x: W * 0.5, y: H * 0.7, color: 'rgba(150,50,100,0.05)' }
            ];

            nebulaColors.forEach(n => {
                const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 300);
                glow.addColorStop(0, n.color);
                glow.addColorStop(1, 'transparent');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(n.x, n.y, 300, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        // ===== MOUNTAIN =====
        function drawMountainScene() {
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#101520');
            sky.addColorStop(0.4, '#1a2535');
            sky.addColorStop(0.7, '#253545');
            sky.addColorStop(1, '#152030');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);

            // Far mountains
            drawMountainRange(H * 0.4, '#1a2535', 0.08);
            drawMountainRange(H * 0.45, '#182030', 0.1);
            drawMountainRange(H * 0.5, '#152028', 0.12);
            drawMountainRange(H * 0.55, '#121820', 0.15);

            // Snow caps
            ctx.fillStyle = 'rgba(220,230,250,0.4)';
            for (let i = 0; i < 8; i++) {
                const x = W * 0.05 + i * W * 0.12;
                const peakY = H * 0.35 + Math.sin(i * 1.5) * 30;
                ctx.beginPath();
                ctx.moveTo(x, peakY);
                ctx.lineTo(x + 25, peakY + 40);
                ctx.lineTo(x - 25, peakY + 40);
                ctx.fill();
            }

            // Mist
            const mist = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.7);
            mist.addColorStop(0, 'transparent');
            mist.addColorStop(1, 'rgba(150,170,200,0.1)');
            ctx.fillStyle = mist;
            ctx.fillRect(0, H * 0.5, W, H * 0.2);

            // Ground
            ctx.fillStyle = '#0a1018';
            ctx.fillRect(0, H * 0.7, W, H * 0.3);
        }

        function drawMountainRange(baseY, color, variation) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(0, H);
            for (let x = 0; x <= W; x += 25) {
                const y = baseY - Math.sin(x * 0.004) * H * variation - Math.sin(x * 0.015) * 20;
                ctx.lineTo(x, y);
            }
            ctx.lineTo(W, H);
            ctx.fill();
        }

        // ========== MAIN ==========
        function setScene(name, btn) {
            currentScene = name;
            particles = [];
            const scene = scenes[name];
            for (let i = 0; i < scene.particleCount; i++) {
                particles.push(new Particle());
            }
            document.getElementById('sceneName').textContent = scene.name;
            document.querySelectorAll('.scene-btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
        }

        function animate() {
            time += 0.1; // Slower time
            drawBackground();
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animate);
        }

        function init() {
            resize();
            const scene = scenes['temple'];
            for (let i = 0; i < scene.particleCount; i++) {
                particles.push(new Particle());
            }
            document.querySelector('.scene-btn').classList.add('active');
            animate();
        }

        init();

