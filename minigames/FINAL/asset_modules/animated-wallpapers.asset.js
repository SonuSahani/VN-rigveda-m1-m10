/*
This file: JS for the animated-wallpapers scene. What this code does: This JS file runs the Animated Wallpapers scene. It renders the live wallpaper canvas and changes the visual mood between divine, nebula, stars, sacred, aurora, fire, ocean, smoke, bokeh, and geometric modes. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching animated-wallpapers.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('animated-wallpapers', target)
*/

const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');
        let W, H;
        let current = 'divine';
        let time = 0;

        function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
        resize();
        window.addEventListener('resize', resize);

        // Pre-generate random values for consistency
        const randoms = [];
        for (let i = 0; i < 2000; i++) randoms.push(Math.random());
        function rand(i) { return randoms[i % randoms.length]; }

        // ========== DIVINE GOLD ==========
        function drawDivine() {
            // Rich gradient background
            const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H));
            bg.addColorStop(0, '#1a1408');
            bg.addColorStop(0.3, '#12100a');
            bg.addColorStop(0.6, '#0a0906');
            bg.addColorStop(1, '#050404');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // Multiple golden glow layers
            for (let i = 0; i < 5; i++) {
                const x = W * (0.3 + rand(i) * 0.4);
                const y = H * (0.3 + rand(i + 100) * 0.4);
                const r = 150 + rand(i + 200) * 200;
                const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
                glow.addColorStop(0, `rgba(212,175,55,${0.08 - i * 0.01})`);
                glow.addColorStop(0.5, `rgba(180,140,40,${0.04 - i * 0.005})`);
                glow.addColorStop(1, 'transparent');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }

            // Dense particle field (500+ particles)
            for (let i = 0; i < 600; i++) {
                const x = (rand(i) * W + time * 0.02 * (rand(i + 500) - 0.5)) % W;
                const y = (rand(i + 100) * H - time * 0.01 * rand(i + 600)) % H;
                const size = rand(i + 200) * 1.2 + 0.2;
                const opacity = rand(i + 300) * 0.4 + 0.1;
                const twinkle = Math.sin(time * 0.002 + i) * 0.2 + 0.8;

                ctx.beginPath();
                ctx.arc(x < 0 ? x + W : x, y < 0 ? y + H : y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212,175,55,${opacity * twinkle})`;
                ctx.fill();
            }

            // Decorative golden lines/rays from center
            ctx.strokeStyle = 'rgba(212,175,55,0.03)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 36; i++) {
                const angle = (i / 36) * Math.PI * 2 + time * 0.0001;
                ctx.beginPath();
                ctx.moveTo(W / 2, H / 2);
                ctx.lineTo(W / 2 + Math.cos(angle) * Math.max(W, H), H / 2 + Math.sin(angle) * Math.max(W, H));
                ctx.stroke();
            }

            // Texture overlay - fine noise
            for (let i = 0; i < 3000; i++) {
                const x = rand(i + 1000) * W;
                const y = rand(i + 1100) * H;
                ctx.fillStyle = `rgba(255,255,255,${rand(i + 1200) * 0.02})`;
                ctx.fillRect(x, y, 1, 1);
            }

            // Vignette
            const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
            vig.addColorStop(0, 'transparent');
            vig.addColorStop(1, 'rgba(0,0,0,0.4)');
            ctx.fillStyle = vig;
            ctx.fillRect(0, 0, W, H);
        }

        // ========== COSMIC NEBULA ==========
        function drawNebula() {
            ctx.fillStyle = '#020206';
            ctx.fillRect(0, 0, W, H);

            // Many nebula clouds
            const clouds = [
                { x: 0.2, y: 0.25, r: 400, c: [120, 60, 180] },
                { x: 0.75, y: 0.35, r: 350, c: [60, 100, 180] },
                { x: 0.5, y: 0.65, r: 380, c: [180, 60, 120] },
                { x: 0.15, y: 0.7, r: 300, c: [100, 80, 160] },
                { x: 0.85, y: 0.75, r: 280, c: [80, 120, 180] },
                { x: 0.4, y: 0.2, r: 250, c: [160, 80, 140] },
                { x: 0.65, y: 0.8, r: 320, c: [100, 60, 140] },
                { x: 0.3, y: 0.5, r: 280, c: [140, 100, 180] }
            ];

            clouds.forEach((cloud, i) => {
                const px = cloud.x * W + Math.sin(time * 0.0001 + i) * 15;
                const py = cloud.y * H + Math.cos(time * 0.00012 + i) * 12;

                // Multiple layers per cloud
                for (let layer = 0; layer < 3; layer++) {
                    const r = cloud.r * (1 - layer * 0.25);
                    const opacity = 0.15 - layer * 0.04;
                    const glow = ctx.createRadialGradient(px, py, 0, px, py, r);
                    glow.addColorStop(0, `rgba(${cloud.c[0]},${cloud.c[1]},${cloud.c[2]},${opacity})`);
                    glow.addColorStop(0.4, `rgba(${cloud.c[0]},${cloud.c[1]},${cloud.c[2]},${opacity * 0.5})`);
                    glow.addColorStop(1, 'transparent');
                    ctx.fillStyle = glow;
                    ctx.beginPath();
                    ctx.arc(px, py, r, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            // Dense star field (800 stars)
            for (let i = 0; i < 800; i++) {
                const x = rand(i) * W;
                const y = rand(i + 100) * H;
                const size = rand(i + 200) * 1.5 + 0.2;
                const brightness = rand(i + 300) * 0.6 + 0.2;
                const twinkle = Math.sin(time * 0.003 + i * 0.5) * 0.3 + 0.7;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);

                // Color variation
                const hue = rand(i + 400) * 60 + 200; // Blue to purple
                ctx.fillStyle = `hsla(${hue}, 30%, ${60 + rand(i + 500) * 30}%, ${brightness * twinkle})`;
                ctx.fill();
            }

            // Shooting stars occasionally
            const shootingStarPhase = (time * 0.01) % 100;
            if (shootingStarPhase < 5) {
                const startX = rand(Math.floor(time / 100)) * W;
                const startY = rand(Math.floor(time / 100) + 1) * H * 0.5;
                const progress = shootingStarPhase / 5;

                ctx.strokeStyle = `rgba(255,255,255,${1 - progress})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(startX + 100 * progress, startY + 50 * progress);
                ctx.stroke();
            }

            // Fine dust texture
            for (let i = 0; i < 2000; i++) {
                const x = rand(i + 2000) * W;
                const y = rand(i + 2100) * H;
                ctx.fillStyle = `rgba(255,255,255,${rand(i + 2200) * 0.015})`;
                ctx.fillRect(x, y, 1, 1);
            }
        }

        // ========== STARFIELD ==========
        function drawStars() {
            // Deep space gradient
            const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H));
            bg.addColorStop(0, '#08080f');
            bg.addColorStop(0.5, '#040408');
            bg.addColorStop(1, '#020204');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // Distant galaxies (blurred blobs)
            for (let i = 0; i < 8; i++) {
                const x = rand(i + 3000) * W;
                const y = rand(i + 3100) * H;
                const r = 40 + rand(i + 3200) * 80;
                const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
                glow.addColorStop(0, `rgba(${150 + rand(i + 3300) * 50},${120 + rand(i + 3400) * 40},${180 + rand(i + 3500) * 40},0.08)`);
                glow.addColorStop(1, 'transparent');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }

            // Milky way band
            ctx.save();
            ctx.translate(W / 2, H / 2);
            ctx.rotate(-0.3);
            const milky = ctx.createLinearGradient(-W, 0, W, 0);
            milky.addColorStop(0, 'transparent');
            milky.addColorStop(0.3, 'rgba(200,180,220,0.03)');
            milky.addColorStop(0.5, 'rgba(180,160,200,0.05)');
            milky.addColorStop(0.7, 'rgba(200,180,220,0.03)');
            milky.addColorStop(1, 'transparent');
            ctx.fillStyle = milky;
            ctx.fillRect(-W, -H * 0.15, W * 2, H * 0.3);
            ctx.restore();

            // 1000+ stars with varying sizes and colors
            for (let i = 0; i < 1200; i++) {
                const x = rand(i) * W;
                const y = rand(i + 100) * H;
                const baseSize = rand(i + 200);
                const size = baseSize < 0.9 ? baseSize * 1 + 0.2 : baseSize * 2 + 1; // Mostly small, few large
                const brightness = rand(i + 300) * 0.7 + 0.2;
                const twinkle = Math.sin(time * 0.002 + i) * 0.2 + 0.8;

                // Star color temperature
                const temp = rand(i + 400);
                let color;
                if (temp < 0.3) color = `rgba(255,200,180,${brightness * twinkle})`; // Warm
                else if (temp < 0.7) color = `rgba(255,255,255,${brightness * twinkle})`; // White
                else color = `rgba(200,220,255,${brightness * twinkle})`; // Cool

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.fill();

                // Larger stars get a cross/diffraction spike
                if (size > 1.5) {
                    ctx.strokeStyle = `rgba(255,255,255,${brightness * twinkle * 0.3})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(x - size * 2, y);
                    ctx.lineTo(x + size * 2, y);
                    ctx.moveTo(x, y - size * 2);
                    ctx.lineTo(x, y + size * 2);
                    ctx.stroke();
                }
            }
        }

        // ========== SACRED PATTERN ==========
        function drawSacred() {
            ctx.fillStyle = '#080610';
            ctx.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const maxR = Math.min(W, H) * 0.45;

            // Background radial glow
            const bgGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 1.2);
            bgGlow.addColorStop(0, 'rgba(212,175,55,0.08)');
            bgGlow.addColorStop(0.5, 'rgba(180,140,60,0.04)');
            bgGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = bgGlow;
            ctx.beginPath();
            ctx.arc(cx, cy, maxR * 1.2, 0, Math.PI * 2);
            ctx.fill();

            // Multiple concentric rings with different patterns
            ctx.strokeStyle = 'rgba(212,175,55,0.15)';
            ctx.lineWidth = 1;

            for (let ring = 1; ring <= 12; ring++) {
                const r = maxR * ring / 12;
                const segments = 6 + ring * 3;
                const rotSpeed = (ring % 2 === 0 ? 1 : -1) * 0.00003;
                const rotation = time * rotSpeed;

                // Main ring
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.stroke();

                // Decorative points on ring
                for (let i = 0; i < segments; i++) {
                    const angle = (i / segments) * Math.PI * 2 + rotation;
                    const px = cx + Math.cos(angle) * r;
                    const py = cy + Math.sin(angle) * r;

                    // Small circles at intersections
                    ctx.beginPath();
                    ctx.arc(px, py, 2, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(212,175,55,0.2)';
                    ctx.fill();

                    // Connecting lines to center (every other ring)
                    if (ring % 3 === 0) {
                        ctx.beginPath();
                        ctx.moveTo(cx, cy);
                        ctx.lineTo(px, py);
                        ctx.strokeStyle = 'rgba(212,175,55,0.03)';
                        ctx.stroke();
                    }

                    // Petal shapes on outer rings
                    if (ring > 8) {
                        ctx.save();
                        ctx.translate(px, py);
                        ctx.rotate(angle + Math.PI / 2);
                        ctx.beginPath();
                        ctx.ellipse(0, -8, 3, 12, 0, 0, Math.PI * 2);
                        ctx.strokeStyle = 'rgba(212,175,55,0.1)';
                        ctx.stroke();
                        ctx.restore();
                    }
                }
                ctx.strokeStyle = 'rgba(212,175,55,0.15)';
            }

            // Central Om symbol (simplified geometric)
            ctx.fillStyle = 'rgba(212,175,55,0.3)';
            ctx.font = `${maxR * 0.2}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('à¥', cx, cy);

            // Floating particles around mandala
            for (let i = 0; i < 200; i++) {
                const angle = rand(i) * Math.PI * 2 + time * 0.0001;
                const dist = rand(i + 100) * maxR * 1.3;
                const x = cx + Math.cos(angle) * dist;
                const y = cy + Math.sin(angle) * dist;
                const size = rand(i + 200) * 1 + 0.3;
                const opacity = rand(i + 300) * 0.3 + 0.1;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212,175,55,${opacity})`;
                ctx.fill();
            }
        }

        // ========== AURORA ==========
        function drawAurora() {
            // Night sky base
            const bg = ctx.createLinearGradient(0, 0, 0, H);
            bg.addColorStop(0, '#020208');
            bg.addColorStop(0.4, '#040410');
            bg.addColorStop(1, '#080815');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // Dense star background
            for (let i = 0; i < 400; i++) {
                const x = rand(i) * W;
                const y = rand(i + 100) * H * 0.7;
                const size = rand(i + 200) * 0.8 + 0.2;
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${rand(i + 300) * 0.5 + 0.2})`;
                ctx.fill();
            }

            // Multiple aurora bands
            const bands = [
                { baseY: 0.2, color: [50, 200, 120], amplitude: 40, frequency: 0.003 },
                { baseY: 0.25, color: [80, 180, 150], amplitude: 35, frequency: 0.004 },
                { baseY: 0.3, color: [100, 160, 200], amplitude: 45, frequency: 0.0025 },
                { baseY: 0.35, color: [60, 200, 180], amplitude: 30, frequency: 0.0035 },
                { baseY: 0.28, color: [150, 100, 200], amplitude: 25, frequency: 0.005 }
            ];

            bands.forEach((band, bi) => {
                // Multiple vertical curtains per band
                for (let curtain = 0; curtain < 8; curtain++) {
                    const offsetX = curtain * W / 6;
                    ctx.beginPath();

                    for (let x = offsetX; x < offsetX + W / 8; x += 3) {
                        const wave1 = Math.sin(x * band.frequency + time * 0.0003 + bi) * band.amplitude;
                        const wave2 = Math.sin(x * band.frequency * 2 + time * 0.0004) * band.amplitude * 0.5;
                        const y = H * band.baseY + wave1 + wave2;

                        if (x === offsetX) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }

                    // Fade down
                    const lastX = offsetX + W / 8;
                    ctx.lineTo(lastX, H * 0.7);
                    ctx.lineTo(offsetX, H * 0.7);
                    ctx.closePath();

                    const grad = ctx.createLinearGradient(0, H * band.baseY, 0, H * 0.7);
                    grad.addColorStop(0, `rgba(${band.color[0]},${band.color[1]},${band.color[2]},0.15)`);
                    grad.addColorStop(0.3, `rgba(${band.color[0]},${band.color[1]},${band.color[2]},0.08)`);
                    grad.addColorStop(1, 'transparent');
                    ctx.fillStyle = grad;
                    ctx.fill();
                }
            });

            // Ground silhouette
            ctx.fillStyle = '#050508';
            ctx.beginPath();
            ctx.moveTo(0, H);
            for (let x = 0; x <= W; x += 30) {
                const y = H * 0.85 - Math.sin(x * 0.01) * 15 - rand(Math.floor(x / 30)) * 20;
                ctx.lineTo(x, y);
            }
            ctx.lineTo(W, H);
            ctx.fill();
        }

        // ========== ETERNAL FLAME ==========
        function drawFire() {
            // Dark warm background
            const bg = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, H);
            bg.addColorStop(0, '#1a0a05');
            bg.addColorStop(0.5, '#0a0504');
            bg.addColorStop(1, '#030202');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // Ambient glow on walls/ceiling
            const ambientGlow = ctx.createRadialGradient(W / 2, H * 0.9, 0, W / 2, H * 0.9, H * 0.8);
            ambientGlow.addColorStop(0, 'rgba(255,100,30,0.15)');
            ambientGlow.addColorStop(0.5, 'rgba(255,60,20,0.05)');
            ambientGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = ambientGlow;
            ctx.fillRect(0, 0, W, H);

            // Fire particles (500+)
            for (let i = 0; i < 600; i++) {
                const baseX = W / 2 + (rand(i) - 0.5) * 200;
                const speed = rand(i + 100) * 2 + 0.5;
                const life = ((time * speed * 0.05 + rand(i + 200) * 500) % 500) / 500;

                const x = baseX + Math.sin(life * Math.PI * 3 + i) * 30 * life;
                const y = H * 0.95 - life * H * 0.7;
                const size = (1 - life) * 3 + 0.5;

                // Color transition: white -> yellow -> orange -> red -> transparent
                let r, g, b, a;
                if (life < 0.1) { r = 255; g = 255; b = 200; a = life * 8; }
                else if (life < 0.3) { r = 255; g = 200; b = 50; a = 0.8; }
                else if (life < 0.6) { r = 255; g = 100 + (0.6 - life) * 300; b = 30; a = 0.7; }
                else { r = 200; g = 50; b = 20; a = (1 - life) * 2; }

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(a, 0.8)})`;
                ctx.fill();
            }

            // Core flame glow
            const coreGlow = ctx.createRadialGradient(W / 2, H * 0.85, 0, W / 2, H * 0.85, 150);
            coreGlow.addColorStop(0, 'rgba(255,220,150,0.5)');
            coreGlow.addColorStop(0.3, 'rgba(255,150,50,0.3)');
            coreGlow.addColorStop(0.6, 'rgba(255,80,30,0.15)');
            coreGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = coreGlow;
            ctx.beginPath();
            ctx.arc(W / 2, H * 0.85, 150, 0, Math.PI * 2);
            ctx.fill();

            // Embers floating up
            for (let i = 0; i < 100; i++) {
                const emberLife = ((time * 0.02 + rand(i + 500) * 1000) % 1000) / 1000;
                const x = W / 2 + (rand(i + 600) - 0.5) * 400 + Math.sin(emberLife * Math.PI * 4) * 20;
                const y = H * 0.9 - emberLife * H * 0.8;
                const size = (1 - emberLife) * 1.5 + 0.3;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,${150 - emberLife * 100},50,${(1 - emberLife) * 0.6})`;
                ctx.fill();
            }

            // Ground
            ctx.fillStyle = '#0a0505';
            ctx.fillRect(0, H * 0.92, W, H * 0.08);
        }

        // ========== OCEAN DEEP ==========
        function drawOcean() {
            // Deep ocean gradient
            const bg = ctx.createLinearGradient(0, 0, 0, H);
            bg.addColorStop(0, '#0a1520');
            bg.addColorStop(0.3, '#0a2535');
            bg.addColorStop(0.6, '#082030');
            bg.addColorStop(1, '#051015');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // Light rays from surface
            for (let i = 0; i < 12; i++) {
                const x = W * (0.1 + rand(i) * 0.8);
                const width = 30 + rand(i + 100) * 50;
                const sway = Math.sin(time * 0.001 + i) * 20;

                ctx.beginPath();
                ctx.moveTo(x - width / 2 + sway, 0);
                ctx.lineTo(x + width / 2 + sway, 0);
                ctx.lineTo(x + width * 0.3 + sway * 0.5, H);
                ctx.lineTo(x - width * 0.3 + sway * 0.5, H);
                ctx.closePath();

                const rayGrad = ctx.createLinearGradient(0, 0, 0, H);
                rayGrad.addColorStop(0, 'rgba(100,180,220,0.08)');
                rayGrad.addColorStop(0.5, 'rgba(80,150,200,0.03)');
                rayGrad.addColorStop(1, 'transparent');
                ctx.fillStyle = rayGrad;
                ctx.fill();
            }

            // Caustic patterns (light patterns on seafloor)
            for (let i = 0; i < 50; i++) {
                const x = (rand(i + 200) * W + time * 0.1) % W;
                const y = H * 0.7 + rand(i + 300) * H * 0.25;
                const size = rand(i + 400) * 30 + 10;
                const opacity = rand(i + 500) * 0.05 + 0.02;

                ctx.beginPath();
                ctx.ellipse(x, y, size, size * 0.6, rand(i + 600) * Math.PI, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(150,200,220,${opacity})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            // Floating particles (marine snow)
            for (let i = 0; i < 300; i++) {
                const x = rand(i) * W;
                const y = (rand(i + 100) * H + time * 0.02 * rand(i + 700)) % H;
                const size = rand(i + 200) * 1 + 0.2;
                const opacity = rand(i + 300) * 0.3 + 0.1;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(180,220,240,${opacity})`;
                ctx.fill();
            }

            // Bubbles
            for (let i = 0; i < 40; i++) {
                const baseX = rand(i + 800) * W;
                const phase = ((time * 0.03 * (rand(i + 900) + 0.3) + rand(i + 1000) * 500) % 500) / 500;
                const x = baseX + Math.sin(phase * Math.PI * 2) * 10;
                const y = H - phase * H;
                const size = rand(i + 1100) * 4 + 2;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(200,240,255,${0.3 - phase * 0.2})`;
                ctx.lineWidth = 1;
                ctx.stroke();

                // Highlight
                ctx.beginPath();
                ctx.arc(x - size * 0.3, y - size * 0.3, size * 0.3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${0.2 - phase * 0.15})`;
                ctx.fill();
            }

            // Distant fish silhouettes
            for (let i = 0; i < 8; i++) {
                const x = (rand(i + 1200) * W + time * 0.05 * (rand(i + 1300) + 0.2)) % (W + 50) - 25;
                const y = H * 0.3 + rand(i + 1400) * H * 0.4;
                const size = rand(i + 1500) * 15 + 8;

                ctx.save();
                ctx.translate(x, y);
                ctx.scale(1, 0.6);
                ctx.beginPath();
                ctx.ellipse(0, 0, size, size * 0.5, 0, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(40,80,100,0.3)`;
                ctx.fill();
                // Tail
                ctx.beginPath();
                ctx.moveTo(-size, 0);
                ctx.lineTo(-size - 8, -5);
                ctx.lineTo(-size - 8, 5);
                ctx.fill();
                ctx.restore();
            }
        }

        // ========== MYSTICAL SMOKE ==========
        function drawSmoke() {
            ctx.fillStyle = '#080810';
            ctx.fillRect(0, 0, W, H);

            // Multiple smoke columns
            for (let col = 0; col < 8; col++) {
                const baseX = W * 0.1 + col * W * 0.1;

                // Each column has multiple strands
                for (let strand = 0; strand < 3; strand++) {
                    ctx.beginPath();

                    const offsetX = (strand - 1) * 20;
                    let prevX = baseX + offsetX;
                    let prevY = H;
                    ctx.moveTo(prevX, prevY);

                    for (let y = H; y > H * 0.1; y -= 8) {
                        const progress = 1 - y / H;
                        const sway = Math.sin(y * 0.008 + time * 0.0015 + col + strand * 0.5) * 40 * progress;
                        const turbulence = Math.sin(y * 0.02 + time * 0.002) * 15 * progress;
                        const x = baseX + offsetX + sway + turbulence;
                        ctx.lineTo(x, y);
                        prevX = x;
                        prevY = y;
                    }

                    const smokeGrad = ctx.createLinearGradient(baseX, H, baseX, H * 0.1);
                    smokeGrad.addColorStop(0, `rgba(${120 + col * 10},${100 + col * 8},${140 + col * 5},0.15)`);
                    smokeGrad.addColorStop(0.4, `rgba(${100 + col * 8},${80 + col * 6},${120 + col * 4},0.08)`);
                    smokeGrad.addColorStop(1, 'transparent');
                    ctx.strokeStyle = smokeGrad;
                    ctx.lineWidth = 25 + strand * 10;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }
            }

            // Floating embers/particles in smoke
            for (let i = 0; i < 150; i++) {
                const x = rand(i) * W;
                const y = (rand(i + 100) * H * 0.8 - time * 0.02 * rand(i + 200));
                const yMod = y < 0 ? y + H : y;
                const size = rand(i + 300) * 1 + 0.3;
                const opacity = rand(i + 400) * 0.25 + 0.05;

                ctx.beginPath();
                ctx.arc(x + Math.sin(time * 0.001 + i) * 5, yMod, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(180,160,200,${opacity})`;
                ctx.fill();
            }
        }

        // ========== BOKEH LIGHTS ==========
        function drawBokeh() {
            const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.8);
            bg.addColorStop(0, '#1a1528');
            bg.addColorStop(0.5, '#100a18');
            bg.addColorStop(1, '#080510');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // Many bokeh circles with varying sizes
            const bokehs = [];
            for (let i = 0; i < 25; i++) {
                bokehs.push({
                    x: rand(i) * W,
                    y: rand(i + 100) * H,
                    r: rand(i + 200) * 80 + 30,
                    hue: 25 + rand(i + 300) * 35,
                    speed: rand(i + 400) * 0.0001 + 0.00005
                });
            }

            bokehs.forEach((b, i) => {
                const x = b.x + Math.sin(time * b.speed + i) * 15;
                const y = b.y + Math.cos(time * b.speed * 0.8 + i) * 12;
                const pulse = 1 + Math.sin(time * 0.001 + i * 0.5) * 0.15;
                const r = b.r * pulse;

                // Outer glow
                const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r);
                glow.addColorStop(0, `hsla(${b.hue}, 60%, 55%, 0.2)`);
                glow.addColorStop(0.5, `hsla(${b.hue}, 50%, 45%, 0.08)`);
                glow.addColorStop(1, 'transparent');
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();

                // Rim highlight
                ctx.strokeStyle = `hsla(${b.hue}, 60%, 60%, 0.15)`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(x, y, r * 0.75, 0, Math.PI * 2);
                ctx.stroke();

                // Inner bright spot
                ctx.beginPath();
                ctx.arc(x, y, r * 0.15, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${b.hue}, 50%, 70%, 0.25)`;
                ctx.fill();
            });

            // Tiny sparkles throughout
            for (let i = 0; i < 200; i++) {
                const x = rand(i + 500) * W;
                const y = rand(i + 600) * H;
                const size = rand(i + 700) * 1 + 0.3;
                const twinkle = Math.sin(time * 0.003 + i) * 0.3 + 0.5;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,220,180,${twinkle * 0.3})`;
                ctx.fill();
            }
        }

        // ========== SACRED GEOMETRY ==========
        function drawGeometric() {
            ctx.fillStyle = '#0a0815';
            ctx.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const baseR = Math.min(W, H) * 0.35;

            // Background glow
            const bgGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseR * 1.5);
            bgGlow.addColorStop(0, 'rgba(100,80,150,0.1)');
            bgGlow.addColorStop(0.5, 'rgba(80,60,120,0.05)');
            bgGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = bgGlow;
            ctx.beginPath();
            ctx.arc(cx, cy, baseR * 1.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = 'rgba(212,175,55,0.12)';
            ctx.lineWidth = 1;

            // Flower of life pattern - overlapping circles
            const circleR = baseR / 3;
            const positions = [[0, 0]];

            // First ring of 6
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2 + time * 0.00002;
                positions.push([Math.cos(angle) * circleR, Math.sin(angle) * circleR]);
            }

            // Second ring of 12
            for (let i = 0; i < 12; i++) {
                const angle = (i / 12) * Math.PI * 2 + Math.PI / 12 + time * 0.00002;
                positions.push([Math.cos(angle) * circleR * 2, Math.sin(angle) * circleR * 2]);
            }

            // Third ring
            for (let i = 0; i < 18; i++) {
                const angle = (i / 18) * Math.PI * 2 + time * 0.00002;
                positions.push([Math.cos(angle) * circleR * 3, Math.sin(angle) * circleR * 3]);
            }

            positions.forEach(([px, py]) => {
                ctx.beginPath();
                ctx.arc(cx + px, cy + py, circleR, 0, Math.PI * 2);
                ctx.stroke();
            });

            // Hexagon overlay
            for (let ring = 1; ring <= 3; ring++) {
                const r = circleR * ring;
                ctx.beginPath();
                for (let i = 0; i <= 6; i++) {
                    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2 + time * 0.00003 * ring;
                    const px = cx + Math.cos(angle) * r;
                    const py = cy + Math.sin(angle) * r;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.stroke();
            }

            // Inner triangles
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
                ctx.moveTo(cx, cy);
                ctx.lineTo(cx + Math.cos(angle) * circleR * 3, cy + Math.sin(angle) * circleR * 3);
            }
            ctx.strokeStyle = 'rgba(212,175,55,0.05)';
            ctx.stroke();

            // Intersection dots
            positions.forEach(([px, py], i) => {
                ctx.beginPath();
                ctx.arc(cx + px, cy + py, 2, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(212,175,55,0.2)';
                ctx.fill();
            });

            // Floating particles
            for (let i = 0; i < 150; i++) {
                const angle = rand(i) * Math.PI * 2 + time * 0.00005;
                const dist = rand(i + 100) * baseR * 1.4;
                const x = cx + Math.cos(angle) * dist;
                const y = cy + Math.sin(angle) * dist;
                const size = rand(i + 200) * 1 + 0.2;

                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212,175,55,${rand(i + 300) * 0.2 + 0.05})`;
                ctx.fill();
            }
        }

        // ========== MAIN ==========
        function setWP(name, btn) {
            current = name;
            const names = {
                divine: 'Divine Gold', nebula: 'Cosmic Nebula', stars: 'Starfield',
                sacred: 'Sacred Pattern', aurora: 'Aurora', fire: 'Eternal Flame',
                ocean: 'Ocean Deep', smoke: 'Mystical Smoke', bokeh: 'Bokeh Lights', geometric: 'Sacred Geometry'
            };
            document.querySelectorAll('.wp-btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
        }

        function render() {
            switch (current) {
                case 'divine': drawDivine(); break;
                case 'nebula': drawNebula(); break;
                case 'stars': drawStars(); break;
                case 'sacred': drawSacred(); break;
                case 'aurora': drawAurora(); break;
                case 'fire': drawFire(); break;
                case 'ocean': drawOcean(); break;
                case 'smoke': drawSmoke(); break;
                case 'bokeh': drawBokeh(); break;
                case 'geometric': drawGeometric(); break;
            }
        }

        function animate() {
            time++;
            render();
            requestAnimationFrame(animate);
        }

        animate();

