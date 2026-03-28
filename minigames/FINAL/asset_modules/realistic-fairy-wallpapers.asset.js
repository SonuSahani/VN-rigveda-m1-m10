/*
This file: JS for the realistic-fairy-wallpapers scene. What this code does: This JS file runs the Realistic Fairy Wallpapers scene. It changes the ethereal background between seraphim, forest spirit, stardust, lotus pond, divine light, and moonlight modes. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching realistic-fairy-wallpapers.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('realistic-fairy-wallpapers', target)
*/

/**
         * REALISTIC PARTICLE ENGINE
         * Uses typed arrays for performance with thousands of particles
         */

        const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d'); // Removed alpha: false to be safe

        let width, height;
        let time = 0;
        let mode = 'seraphim';
        let particles = [];
        let mouse = { x: 0, y: 0 };

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.z = Math.random() * 2 + 0.5; // Depth
                this.size = Math.random() * 2;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.life = Math.random();
                this.decay = 0.001 + Math.random() * 0.005;
                this.hue = 0;
            }
        }

        // Settings for current mode
        let config = {};

        function init_particles() {
            particles = [];
            let count = 0;

            if (mode === 'seraphim') count = 400;
            else if (mode === 'forest_spirit') count = 800;
            else if (mode === 'stardust') count = 1200;
            else if (mode === 'lotus_pond') count = 300;
            else if (mode === 'divine_light') count = 600;
            else if (mode === 'moonlight') count = 500;

            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init_particles();
        }

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', e => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        // Initialize with default
        resize();

        function switchMode(newMode) {
            mode = newMode;
            time = 0;
            init_particles();

            // UI Update
            document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            event.currentTarget.classList.add('active');
        }

        // --- DRAWING FUNCTIONS ---

        function drawSeraphim() {
            // Ethereal Pink/Gold Background
            const grad = ctx.createLinearGradient(0, 0, width, height);
            grad.addColorStop(0, '#1a0b14');
            grad.addColorStop(0.5, '#2d1b2a');
            grad.addColorStop(1, '#1a0b14');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Volumetric Lighting (simulated with large soft circles)
            ctx.globalCompositeOperation = 'screen';
            for (let i = 0; i < 3; i++) {
                const t_offset = time * 0.2 + i * 2;
                const x = width / 2 + Math.sin(t_offset) * 200;
                const y = height / 2 + Math.cos(t_offset * 0.7) * 100;
                const grad = ctx.createRadialGradient(x, y, 0, x, y, 600);
                grad.addColorStop(0, 'rgba(255, 200, 150, 0.08)');
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(x, y, 600, 0, Math.PI * 2);
                ctx.fill();
            }

            // Feathers (Procedural)
            ctx.globalCompositeOperation = 'source-over';
            const featherCount = 12;
            for (let i = 0; i < featherCount; i++) {
                const t_val = time * 0.5 + i;
                const x = width / 2 + Math.cos(t_val * 0.3) * (300 + Math.sin(time) * 50);
                const y = height / 2 + Math.sin(t_val * 0.2) * 200;
                const rotation = Math.sin(t_val * 0.4) * 0.5 + (i % 2 === 0 ? 0.5 : -0.5);
                const scale = 1 + Math.sin(t_val * 0.1) * 0.2;

                drawRealisticFeather(x, y, rotation, scale, i);
            }

            // Glitter particles
            ctx.globalCompositeOperation = 'screen';
            particles.forEach(p => {
                p.y -= p.z * 0.5; // Float up
                p.x += Math.sin(time + p.z) * 0.5;
                if (p.y < -50) p.y = height + 50;

                const alpha = Math.sin(time * 2 + p.x) * 0.5 + 0.5;
                ctx.fillStyle = `rgba(255, 220, 180, ${alpha * 0.6})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * (alpha + 0.5), 0, Math.PI * 2);
                ctx.fill();
            });
        }

        function drawRealisticFeather(x, y, rotation, scale, seed) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rotation);
            ctx.scale(scale, scale);

            // Feather Spine (Rachis)
            ctx.beginPath();
            ctx.moveTo(0, -100);
            ctx.quadraticCurveTo(5, 0, 0, 100);
            ctx.strokeStyle = 'rgba(255, 240, 245, 0.3)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Barbs (Vanes)
            const barbCount = 60;
            for (let j = 0; j < barbCount; j++) {
                const progress = j / barbCount; // 0 to 1 along spine
                const yPos = -90 + progress * 170;
                const width = Math.sin(progress * Math.PI) * 40; // Leaf shape

                // Left side
                ctx.beginPath();
                ctx.moveTo(0, yPos);
                ctx.quadraticCurveTo(-width / 2, yPos - 5, -width - Math.random() * 5, yPos - 10);
                ctx.strokeStyle = `rgba(255, 230, 240, ${0.05 + progress * 0.1})`;
                ctx.lineWidth = 1;
                ctx.stroke();

                // Right side
                ctx.beginPath();
                ctx.moveTo(0, yPos);
                ctx.quadraticCurveTo(width / 2, yPos - 5, width + Math.random() * 5, yPos - 10);
                ctx.strokeStyle = `rgba(255, 230, 240, ${0.05 + progress * 0.1})`;
                ctx.stroke();
            }
            ctx.restore();
        }

        function drawForestSpirit() {
            // Deep magical forest green
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, '#0a1a10');
            grad.addColorStop(1, '#051005');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Floating Light Orbs (Kodama)
            ctx.globalCompositeOperation = 'screen';

            particles.forEach((p, i) => {
                // Complex motion: swirl + rise
                const noise = Math.sin(p.x * 0.01 + time) * 2;
                p.y -= p.z * 0.2;
                p.x += Math.cos(time * 0.5 + p.y * 0.01) + noise * 0.1;

                if (p.y < -50) { p.y = height + 50; p.x = Math.random() * width; }

                const size = p.size * (2 + Math.cos(time * 3 + i) * 0.5);
                const opacity = Math.min(1, p.life) * 0.6;

                // Glow
                const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 4);
                g.addColorStop(0, `rgba(150, 255, 180, ${opacity})`);
                g.addColorStop(1, 'transparent');

                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(p.x, p.y, size * 4, 0, Math.PI * 2);
                ctx.fill();

                // Core
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(p.x, p.y, size * 0.5, 0, Math.PI * 2);
                ctx.fill();
            });

            // Subtle Fern Silhouettes in foreground
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#020502';
            // Draw visual noise for foliage
            // (Simplified for performance, usually would be images)

            // Vignette
            const v = ctx.createRadialGradient(width / 2, height / 2, width * 0.3, width / 2, height / 2, width);
            v.addColorStop(0, 'transparent');
            v.addColorStop(1, 'rgba(0,0,0,0.8)');
            ctx.fillStyle = v;
            ctx.fillRect(0, 0, width, height);
        }

        function drawStardust() {
            // Space Nebula Gradient
            const grad = ctx.createLinearGradient(0, 0, width, height);
            grad.addColorStop(0, '#0b001a');
            grad.addColorStop(0.5, '#1a0525');
            grad.addColorStop(1, '#050010');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Clouds (Procedural noise simulation using layered circles with low alpha)
            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < 15; i++) {
                const x = (time * 10 + i * 200) % (width + 400) - 200;
                const y = height / 2 + Math.sin(time * 0.5 + i) * 200;
                const r = 200 + i * 20;

                const cloud = ctx.createRadialGradient(x, y, 0, x, y, r);
                cloud.addColorStop(0, `rgba(${100 + i * 10}, 50, ${200 - i * 5}, 0.05)`);
                cloud.addColorStop(1, 'transparent');

                ctx.fillStyle = cloud;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }

            // Stars with diffraction spikes
            particles.forEach(p => {
                const twinkle = Math.pow(Math.sin(time * 3 + p.x), 10); // Sudden flashes
                const alpha = 0.2 + twinkle * 0.8;

                p.x += p.vx * 0.1;
                p.y += p.vy * 0.1;

                // Wrap
                if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;

                const color = `rgba(200, 220, 255, ${alpha})`;

                // Draw Star
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * (1 + twinkle), 0, Math.PI * 2);
                ctx.fill();

                if (twinkle > 0.8 && p.size > 1.5) {
                    ctx.strokeStyle = `rgba(255,255,255,${twinkle * 0.5})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(p.x - 10, p.y); ctx.lineTo(p.x + 10, p.y);
                    ctx.moveTo(p.x, p.y - 10); ctx.lineTo(p.x, p.y + 10);
                    ctx.stroke();
                }
            });
        }

        function drawLotusPond() {
            // Water Gradient
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, '#0a151a');
            grad.addColorStop(1, '#020508');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Water Ripples (Caustics approximation)
            ctx.strokeStyle = 'rgba(100, 200, 255, 0.05)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                for (let x = 0; x < width; x += 20) {
                    const y = height / 2 + Math.sin(x * 0.01 + time + i) * 50 + (i * 50);
                    ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            // Draw Lotus Flowers (Procedurally acting)
            const flowers = [
                { x: width * 0.2, y: height * 0.7, hue: 320 },
                { x: width * 0.5, y: height * 0.8, hue: 340 },
                { x: width * 0.8, y: height * 0.65, hue: 300 }
            ];

            ctx.globalCompositeOperation = 'source-over';
            flowers.forEach((f, i) => {
                const sway = Math.sin(time + i) * 5;
                drawRealisticLotus(f.x + sway, f.y, f.hue, 1 + Math.sin(time * 0.5 + i) * 0.05);
            });

            // Fireflies reflecting
            ctx.globalCompositeOperation = 'screen';
            particles.forEach(p => {
                p.x += Math.sin(time + p.y * 0.1) * 0.5;
                p.y -= 0.2;
                if (p.y < height * 0.5) { p.y = height; p.x = Math.random() * width; }

                const alpha = Math.sin(time * 3 + p.x) * 0.5 + 0.5;
                ctx.fillStyle = `rgba(255, 255, 100, ${alpha * 0.5})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                // Reflection
                ctx.fillStyle = `rgba(255, 255, 100, ${alpha * 0.1})`;
                ctx.beginPath();
                ctx.arc(p.x, height - (p.y - height) + 50, p.size * 2, 0, Math.PI * 2); // Fake reflection math
                ctx.fill();
            });
        }

        function drawRealisticLotus(x, y, hue, scale) {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(scale, scale);

            // Shadow/Reflection base
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.beginPath();
            ctx.ellipse(0, 10, 60, 15, 0, 0, Math.PI * 2);
            ctx.fill();

            // Petals - layers back to front
            const petalLayers = 3;
            for (let l = 0; l < petalLayers; l++) {
                const count = 5 + l * 2;
                for (let p = 0; p < count; p++) {
                    ctx.save();
                    const angle = (Math.PI / (count - 1)) * p + Math.PI; // Fan shape
                    ctx.rotate(angle);

                    const grad = ctx.createLinearGradient(0, 0, 0, 50 - l * 10);
                    grad.addColorStop(0, `hsla(${hue}, 80%, 90%, 1)`); // White tip
                    grad.addColorStop(0.5, `hsla(${hue}, 70%, 60%, 1)`); // Pink mid
                    grad.addColorStop(1, `hsla(${hue}, 90%, 40%, 1)`); // Dark base

                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    // Petal shape
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(15, 20, 0, 60 - l * 10);
                    ctx.quadraticCurveTo(-15, 20, 0, 0);
                    ctx.fill();

                    // Petal outline for definition
                    ctx.strokeStyle = `hsla(${hue}, 80%, 30%, 0.3)`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();

                    ctx.restore();
                }
            }

            // Center glow
            const centerGlow = ctx.createRadialGradient(0, -10, 0, 0, -10, 20);
            centerGlow.addColorStop(0, 'rgba(255, 255, 200, 0.8)');
            centerGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = centerGlow;
            ctx.beginPath();
            ctx.arc(0, -10, 20, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }

        function drawDivineLight() {
            // Golden Heaven
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, '#fff5e6');
            grad.addColorStop(0.5, '#ffd700');
            grad.addColorStop(1, '#daa520');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Rays
            ctx.globalCompositeOperation = 'overlay';
            const cx = width / 2;
            const cy = height * 0.3;
            const rays = 24;

            for (let i = 0; i < rays; i++) {
                const angle = (i / rays) * Math.PI * 2 + time * 0.05;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                const len = Math.max(width, height);
                ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
                ctx.lineTo(cx + Math.cos(angle + 0.1) * len, cy + Math.sin(angle + 0.1) * len);

                const rayGrad = ctx.createLinearGradient(cx, cy, cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
                rayGrad.addColorStop(0, 'rgba(255,255,255,0.4)');
                rayGrad.addColorStop(1, 'transparent');

                ctx.fillStyle = rayGrad;
                ctx.fill();
            }

            // Ascending Souls/Sparks
            ctx.globalCompositeOperation = 'normal';
            particles.forEach(p => {
                p.y -= (p.z * 2);
                p.x += Math.sin(p.y * 0.01) * 2;

                if (p.y < 0) { p.y = height; p.x = Math.random() * width; }

                const alpha = Math.min(1, p.y / height); // Fade out at top
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            // Central blinding light source
            const center = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300);
            center.addColorStop(0, 'rgba(255, 255, 255, 1)');
            center.addColorStop(0.2, 'rgba(255, 255, 220, 0.5)');
            center.addColorStop(1, 'transparent');
            ctx.fillStyle = center;
            ctx.beginPath();
            ctx.arc(cx, cy, 300, 0, Math.PI * 2);
            ctx.fill();
        }

        function drawMoonlight() {
            // Cold blue night
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, '#050a15');
            grad.addColorStop(1, '#020205');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Moon with texture
            const mx = width * 0.8;
            const my = height * 0.2;
            const mr = 80;

            ctx.globalCompositeOperation = 'source-over';

            // Glow
            const glow = ctx.createRadialGradient(mx, my, mr, mx, my, mr * 5);
            glow.addColorStop(0, 'rgba(200, 220, 255, 0.2)');
            glow.addColorStop(1, 'transparent');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(mx, my, mr * 5, 0, Math.PI * 2);
            ctx.fill();

            // Moon Body
            ctx.fillStyle = '#eef';
            ctx.beginPath();
            ctx.arc(mx, my, mr, 0, Math.PI * 2);
            ctx.fill();

            // Craters (Static visual noise)
            ctx.fillStyle = 'rgba(200, 200, 220, 0.3)';
            ctx.beginPath(); ctx.arc(mx - 20, my + 10, 15, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(mx + 30, my - 10, 10, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(mx + 10, my + 40, 8, 0, Math.PI * 2); ctx.fill();

            // Clouds moving across moon
            ctx.globalCompositeOperation = 'source-over';
            for (let i = 0; i < 3; i++) {
                const cx = (time * 15 + i * 300) % (width + 600) - 300;
                const cy = my + Math.sin(time * 0.5 + i) * 30;

                const cloud = ctx.createRadialGradient(cx, cy, 0, cx, cy, 150);
                cloud.addColorStop(0, 'rgba(10, 15, 30, 0.9)');
                cloud.addColorStop(0.7, 'rgba(10, 15, 30, 0.5)');
                cloud.addColorStop(1, 'transparent');

                ctx.fillStyle = cloud;
                ctx.beginPath();
                ctx.ellipse(cx, cy, 200, 80, 0, 0, Math.PI * 2);
                ctx.fill();
            }

            // Rain/Mist
            ctx.globalCompositeOperation = 'screen';
            ctx.strokeStyle = 'rgba(200, 220, 255, 0.1)';
            ctx.lineWidth = 1;
            particles.forEach(p => {
                p.y += p.z * 5; // Fall down fast
                p.x -= 1;

                if (p.y > height) { p.y = -10; p.x = Math.random() * width; }

                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x - 2, p.y + 10);
                ctx.stroke();
            });
        }

        // --- ANIMATION LOOP ---

        function animate() {
            time += 0.01;
            ctx.globalCompositeOperation = 'source-over';
            ctx.clearRect(0, 0, width, height); // Clear

            switch (mode) {
                case 'seraphim': drawSeraphim(); break;
                case 'forest_spirit': drawForestSpirit(); break;
                case 'stardust': drawStardust(); break;
                case 'lotus_pond': drawLotusPond(); break;
                case 'divine_light': drawDivineLight(); break;
                case 'moonlight': drawMoonlight(); break;
            }

            requestAnimationFrame(animate);
        }

        animate();

