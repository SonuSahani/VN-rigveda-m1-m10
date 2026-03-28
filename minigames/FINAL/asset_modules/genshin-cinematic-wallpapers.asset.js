/*
This file: JS for the genshin-cinematic-wallpapers scene. What this code does: This JS file runs the Genshin Cinematic Wallpapers scene. It changes the live cinematic background between multiple anime-style region scenes and updates the title/subtitle overlay. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching genshin-cinematic-wallpapers.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('genshin-cinematic-wallpapers', target)
*/

const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');

        let width, height;
        let time = 0;
        let scene = 'euthymia';

        // Settings
        const config = {
            cameraBaseX: 0,
            cameraBaseY: 0,
            cameraZoom: 1
        };

        class Particle {
            constructor(type) {
                this.type = type; // 'dust', 'petal', 'ember', 'spark', 'cloud'
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.z = Math.random() * 3 + 0.1; // Depth (affects parallax)
                this.size = Math.random() * 2 + 0.5;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.life = Math.random();
                this.hue = 0;

                // Type specific overrides
                if (this.type === 'cloud') {
                    this.size = 100 + Math.random() * 200;
                    this.z = Math.random() * 0.5 + 0.1; // Far away
                }
            }
        }

        let particles = [];

        function init_particles() {
            particles = [];
            // Base particles for all scenes
            for (let i = 0; i < 300; i++) particles.push(new Particle('dust'));
            for (let i = 0; i < 20; i++) particles.push(new Particle('cloud'));
        }

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            // Re-init not always needed, just lets update loop handle it
        }
        window.addEventListener('resize', resize);
        resize();
        init_particles();

        // --- CAMERA SYSTEM ---
        function updateCamera() {
            // Cinematic slow pan
            const panSpeed = 0.0001;
            config.cameraBaseX = Math.sin(time * panSpeed) * 50;
            config.cameraBaseY = Math.cos(time * panSpeed * 0.7) * 30;

            // Breathing zoom
            config.cameraZoom = 1 + Math.sin(time * 0.0003) * 0.05;
        }

        function switchScene(newScene) {
            scene = newScene;
            time = 0; // Reset animation time creates a nice cut effect or we could keep it flowing
            updateTitle();

            // Reset particles slightly for new feel
            particles.forEach(p => {
                if (Math.random() > 0.5) p.reset();
                // Change types based on scene? Simplified here.
            });

            document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            event.currentTarget.classList.add('active');
        }

        function updateTitle() {
            const container = document.getElementById('titleContainer');
            const main = document.getElementById('mainTitle');
            const sub = document.getElementById('subTitle');

            container.classList.remove('visible');
            setTimeout(() => {
                const titles = {
                    euthymia: ['PLANE OF EUTHYMIA', 'Inazuma â€¢ Mindscape'],
                    jade_chamber: ['THE JADE CHAMBER', 'Liyue â€¢ Sky Palaces'],
                    enkanomiya: ['ENKANOMIYA', 'The Dark Sea'],
                    stormterror: ['STORMTERROR\'S LAIR', 'Mondstadt â€¢ Old Ruins'],
                    chasm: ['THE CHASM', 'Underground Mines'],
                    irminsul: ['TREE OF DREAMS', 'Sumeru â€¢ Vanarana'],
                    celestia: ['CELESTIA', 'The Divine Realm'],
                    mare_jivari: ['MARE JIVARI', 'Natlan â€¢ Sea of Ashes']
                };

                main.innerText = titles[scene][0];
                sub.innerText = titles[scene][1];
                container.classList.add('visible');
            }, 300); // Wait for fade out
        }

        // Initial title
        setTimeout(updateTitle, 100);


        // --- RENDERING HELPERS ---

        function drawGradient(colors) {
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            colors.forEach((c, i) => grad.addColorStop(i / (colors.length - 1), c));
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
        }

        function drawGodRays(color, count = 5) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            ctx.translate(width / 2 + config.cameraBaseX, -100);
            ctx.rotate(Math.PI * 0.15); // Slanted rays

            for (let i = 0; i < count; i++) {
                const x = (time * 20 + i * 300) % (width * 2) - width;
                const w = 50 + Math.sin(i) * 20;

                const grad = ctx.createLinearGradient(x, 0, x, height * 1.5);
                grad.addColorStop(0, color);
                grad.addColorStop(1, 'transparent');

                ctx.fillStyle = grad;
                ctx.fillRect(x, 0, w, height * 1.5);
            }
            ctx.restore();
        }

        function drawVignette(strength = 0.6, color = 'rgba(0,0,0,') {
            const grad = ctx.createRadialGradient(width / 2, height / 2, width * 0.4, width / 2, height / 2, width * 0.8);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, color + strength + ')');
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
        }

        // --- SCENES ---

        function sceneEuthymia() {
            // Dark Red/Black Void
            drawGradient(['#2a0a10', '#1a0508', '#000000']);

            // Dramatic red glow at bottom
            const glow = ctx.createRadialGradient(width / 2, height, 0, width / 2, height, 400);
            glow.addColorStop(0, 'rgba(255, 50, 80, 0.4)');
            glow.addColorStop(1, 'transparent');
            ctx.globalCompositeOperation = 'screen';
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, width, height);

            // Torii Gate Silhouettes (Procedural)
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#110505';

            // Draw a few repeating gates fading into distance
            for (let i = 0; i < 5; i++) {
                const scale = 1 - i * 0.15;
                const y = height - 100 - i * 50 + config.cameraBaseY * (1 - scale);
                const w = 300 * scale;
                const h = 250 * scale;
                const x = width / 2 - w / 2 + (Math.sin(time * 0.001 + i) * 20); // Floating effect

                if (i === 0) ctx.fillStyle = '#000'; // Foreground darkest
                else ctx.fillStyle = `rgba(30, 10, 15, ${0.5 - i * 0.1})`;

                // Gate Pillars
                ctx.fillRect(x, y, 20 * scale, h); // Left
                ctx.fillRect(x + w - 20 * scale, y, 20 * scale, h); // Right
                // Top beams
                ctx.fillRect(x - 20 * scale, y + 40 * scale, w + 40 * scale, 20 * scale);
                ctx.fillRect(x - 40 * scale, y, w + 80 * scale, 25 * scale);
            }

            // Electro Particles
            particles.forEach(p => {
                p.y -= 1; if (p.y < 0) p.y = height;
                const alpha = Math.sin(time * 5 + p.x) * 0.5 + 0.5;
                ctx.fillStyle = `rgba(200, 100, 255, ${alpha})`;
                ctx.fillRect(p.x, p.y, 2, 2); // Square static sparks
            });
        }

        function sceneJadeChamber() {
            // Golden Sunset
            drawGradient(['#6a3b2a', '#d4af37', '#e6c890', '#90a0d0']); // Sky to horizon

            drawGodRays('rgba(255, 220, 150, 0.15)');

            // Clouds below
            ctx.globalCompositeOperation = 'screen';
            particles.filter(p => p.type === 'cloud').forEach((p, i) => {
                const x = (p.x + time * 5) % (width + 400) - 200;
                const y = height - p.y * 0.3; // Low lying clouds

                const g = ctx.createRadialGradient(x, y, 0, x, y, p.size);
                g.addColorStop(0, 'rgba(255, 240, 220, 0.2)');
                g.addColorStop(1, 'transparent');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            // Jade Chamber Silhouette
            ctx.globalCompositeOperation = 'source-over';
            const jx = width / 2 + config.cameraBaseX * 0.5;
            const jy = height / 2 + Math.sin(time * 0.001) * 10;

            ctx.fillStyle = '#2a1a10';
            ctx.beginPath();
            // Main platform
            ctx.moveTo(jx - 100, jy);
            ctx.lineTo(jx + 100, jy);
            ctx.lineTo(jx, jy + 80); // Bottom point
            ctx.fill();
            // Building
            ctx.fillRect(jx - 60, jy - 60, 120, 60);
            // Roof
            ctx.beginPath();
            ctx.moveTo(jx - 80, jy - 60);
            ctx.lineTo(jx + 80, jy - 60);
            ctx.lineTo(jx, jy - 100);
            ctx.fill();

            // Geoculi / Paper pieces
            ctx.fillStyle = 'rgba(255, 230, 180, 0.8)';
            particles.filter(p => p.type === 'dust').forEach(p => {
                p.x += Math.sin(time + p.y) * 0.5;
                p.y += 0.5; if (p.y > height) p.y = 0;
                ctx.fillRect(p.x, p.y, 3, 4); // Paper shape
            });
        }

        function sceneEnkanomiya() {
            // Abyss Blue/Purple
            drawGradient(['#050510', '#0a0a20', '#151025']);

            // Artificial Sun (Dainichi Mikoshi)
            const sunX = width / 2;
            const sunY = height * 0.4;

            ctx.globalCompositeOperation = 'screen';
            const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 600);
            sunGlow.addColorStop(0, 'rgba(200, 220, 255, 0.8)');
            sunGlow.addColorStop(0.1, 'rgba(100, 150, 255, 0.4)');
            sunGlow.addColorStop(0.5, 'rgba(50, 20, 80, 0.1)');
            sunGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = sunGlow;
            ctx.fillRect(0, 0, width, height);

            // Tall Triangular Towers
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#080812';
            for (let i = 0; i < 3; i++) {
                const x = width * (0.2 + i * 0.3);
                const w = 60;
                ctx.beginPath();
                ctx.moveTo(x, height);
                ctx.lineTo(x + w, height);
                ctx.lineTo(x + w / 2, height * 0.6); // Sharp peak
                ctx.fill();

                // Glowing runes on towers
                ctx.fillStyle = 'rgba(100, 200, 255, 0.3)';
                for (let r = 0; r < 5; r++) {
                    ctx.fillRect(x + w / 2 - 2, height * (0.7 + r * 0.05), 4, 10);
                }
                ctx.fillStyle = '#080812'; // Reset
            }

            // Ghost Fish (Rays)
            particles.forEach(p => {
                p.y -= p.z * 1.5; if (p.y < -100) p.y = height + 100;
                const x = p.x + Math.sin(p.y * 0.01) * 50;

                ctx.strokeStyle = `rgba(100, 200, 255, ${p.life * 0.3})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(x, p.y);
                ctx.lineTo(x, p.y + 20); // Vertical ray trail
                ctx.stroke();
            });
        }

        function sceneStormterror() {
            drawGradient(['#0a1515', '#0f2025', '#103035']);

            // Wind Barriers
            ctx.strokeStyle = 'rgba(100, 255, 255, 0.1)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let i = 0; i < width; i += 20) {
                const y = height / 2 + Math.sin(i * 0.01 + time * 0.05) * 100;
                ctx.moveTo(i, 0);
                ctx.lineTo(i, height); // Vertical wind lines
            }
            ctx.stroke();

            // Broken Ruins floating (Circles)
            ctx.fillStyle = '#0a1010';
            for (let i = 0; i < 5; i++) {
                const x = width * (0.1 + i * 0.2) + Math.sin(time * 0.002 + i) * 20;
                const y = height * (0.2 + i * 0.1) + Math.cos(time * 0.003 + i) * 20;
                ctx.beginPath();
                ctx.arc(x, y, 40 + i * 10, 0, Math.PI * 2); // Ring
                ctx.fill();
                ctx.globalCompositeOperation = 'destination-out';
                ctx.beginPath(); ctx.arc(x, y, 30 + i * 10, 0, Math.PI * 2); ctx.fill();
                ctx.globalCompositeOperation = 'source-over';
            }

            // Anemo Particles (Feathers/Leaves)
            ctx.fillStyle = 'rgba(100, 255, 200, 0.6)';
            particles.forEach(p => {
                const angle = time + p.x;
                p.x += Math.cos(angle) * 2;
                p.y += Math.sin(angle) * 2 - 1; // Upward spiral
                if (p.y < 0) p.y = height; if (p.x > width) p.x = 0; if (p.x < 0) p.x = width;

                ctx.beginPath();
                ctx.ellipse(p.x, p.y, 4, 8, angle, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        function sceneChasm() {
            drawGradient(['#050305', '#150a15', '#201025']);

            // Mud/Darkness
            drawVignette(0.8, 'rgba(10,0,10,');

            // Luminescent Mushrooms
            for (let i = 0; i < 8; i++) {
                const x = width * (0.1 + i * 0.12);
                const y = height - 50 - Math.sin(i) * 50;

                // Stem
                ctx.fillStyle = '#333';
                ctx.fillRect(x - 5, y, 10, 60);
                // Cap
                const glow = ctx.createRadialGradient(x, y, 0, x, y, 40);
                glow.addColorStop(0, 'rgba(100, 200, 255, 0.8)');
                glow.addColorStop(1, 'transparent');
                ctx.globalCompositeOperation = 'screen';
                ctx.fillStyle = glow;
                ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI, true); ctx.fill();
                ctx.globalCompositeOperation = 'source-over';
            }

            // Falling Dust
            ctx.fillStyle = 'rgba(200, 200, 255, 0.3)';
            particles.forEach(p => {
                p.y += p.z; if (p.y > height) p.y = 0;
                ctx.fillRect(p.x, p.y, 1, 1);
            });
        }

        function sceneIrminsul() {
            drawGradient(['#1a0515', '#2d0a25', '#401035']);

            // Giant Tree Trunk (Glowing white/pink)
            const cx = width / 2;
            const grad = ctx.createLinearGradient(cx - 100, height, cx + 100, height);
            grad.addColorStop(0, '#000');
            grad.addColorStop(0.5, '#eeccee'); // White-ish center
            grad.addColorStop(1, '#000');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(cx - 50, height);
            ctx.lineTo(cx - 30, height * 0.5); // Trunk tapers
            ctx.quadraticCurveTo(cx - 100, height * 0.3, cx - 200, height * 0.2); // Left branch
            ctx.lineTo(cx + 200, height * 0.2); // Right branch join
            ctx.quadraticCurveTo(cx + 100, height * 0.3, cx + 30, height * 0.5);
            ctx.lineTo(cx + 50, height);
            ctx.fill();

            // Dendro particles / Memories
            ctx.globalCompositeOperation = 'screen';
            particles.forEach(p => {
                p.y -= 0.5; if (p.y < 0) p.y = height;
                const x = p.x + Math.sin(p.y * 0.02 + time) * 20;

                const g = ctx.createRadialGradient(x, p.y, 0, x, p.y, 10);
                g.addColorStop(0, 'rgba(255, 100, 200, 0.6)');
                g.addColorStop(1, 'transparent');
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(x, p.y, 10, 0, Math.PI * 2); ctx.fill();
            });
        }

        function sceneCelestia() {
            drawGradient(['#87CEEB', '#B0E0E6', '#E0FFFF']); // Midday bright

            drawGodRays('rgba(255,255,255,0.4)', 8);

            // Floating Island Complex (High in sky)
            const cx = width / 2 + Math.sin(time * 0.0005) * 30;
            const cy = height * 0.2 + Math.cos(time * 0.0005) * 10;

            ctx.fillStyle = '#667';
            // Central Island
            ctx.beginPath(); ctx.arc(cx, cy, 60, 0, Math.PI * 2); ctx.fill();
            // Satellite islands
            ctx.beginPath(); ctx.arc(cx - 100, cy + 20, 30, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(cx + 120, cy - 10, 40, 0, Math.PI * 2); ctx.fill();

            // Clouds mostly here
            ctx.globalCompositeOperation = 'screen';
            particles.filter(p => p.type === 'cloud').forEach(p => {
                const x = (p.x + time * 2) % (width + 400) - 200;
                const g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.size);
                g.addColorStop(0, 'rgba(255,255,255,0.6)');
                g.addColorStop(1, 'transparent');
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
            });
        }

        function sceneMareJivari() {
            drawGradient(['#301010', '#502010', '#803010']); // Red heat

            // Heat Haze (Wobble effect simulated by particles or lines)
            // Just use rising heat particles

            particles.forEach(p => {
                p.y -= p.z * 2; if (p.y < 0) p.y = height;
                const x = p.x + Math.sin(p.y * 0.05 + time * 0.1) * 5; // Wiggle

                ctx.fillStyle = `rgba(255, 100, 50, ${p.life * 0.5})`;
                ctx.fillRect(x, p.y, 2, 2);
            });

            drawVignette(0.4, 'rgba(50,10,0,');
        }

        // --- LOOP ---

        function animate() {
            time += 1; // Frames
            ctx.clearRect(0, 0, width, height);
            updateCamera();

            ctx.save();
            // Apply subtle camera transform
            const scale = config.cameraZoom;
            ctx.translate(width / 2, height / 2);
            ctx.scale(scale, scale);
            ctx.translate(-width / 2, -height / 2);

            // Render Scene
            if (scene === 'euthymia') sceneEuthymia();
            else if (scene === 'jade_chamber') sceneJadeChamber();
            else if (scene === 'enkanomiya') sceneEnkanomiya();
            else if (scene === 'stormterror') sceneStormterror();
            else if (scene === 'chasm') sceneChasm();
            else if (scene === 'irminsul') sceneIrminsul();
            else if (scene === 'celestia') sceneCelestia();
            else if (scene === 'mare_jivari') sceneMareJivari();

            ctx.restore();

            requestAnimationFrame(animate);
        }

        animate();

