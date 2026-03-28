/*
This file: JS for the fairy-wallpapers scene. What this code does: This JS file runs the Fairy Wallpapers scene. It switches magical wallpaper looks such as fairy dust, angel wings, enchanted bloom, halo, pixie lights, feathers, crystal garden, and celestial dream. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching fairy-wallpapers.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('fairy-wallpapers', target)
*/

const C = document.getElementById('canvas');
        const X = C.getContext('2d');
        let W, H, t = 0, mode = 'fairy';
        const R = []; for (let i = 0; i < 5000; i++) R.push(Math.random());
        const r = i => R[Math.abs(i) % R.length];

        function resize() { W = C.width = innerWidth; H = C.height = innerHeight; }
        resize(); addEventListener('resize', resize);

        // ===== FAIRY DUST - Magical floating sparkles =====
        function fairy() {
            // Dreamy gradient
            const bg = X.createRadialGradient(W * 0.3, H * 0.3, 0, W * 0.5, H * 0.5, Math.max(W, H));
            bg.addColorStop(0, '#2a1a35');
            bg.addColorStop(0.3, '#1a1025');
            bg.addColorStop(0.6, '#150a20');
            bg.addColorStop(1, '#0a0510');
            X.fillStyle = bg;
            X.fillRect(0, 0, W, H);

            // Soft light sources
            for (let i = 0; i < 5; i++) {
                const x = W * (0.2 + r(i) * 0.6);
                const y = H * (0.2 + r(i + 50) * 0.6);
                const glow = X.createRadialGradient(x, y, 0, x, y, 200);
                glow.addColorStop(0, `rgba(255,${180 + r(i + 100) * 40},${220 + r(i + 150) * 35},0.08)`);
                glow.addColorStop(0.5, `rgba(200,150,255,0.03)`);
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(x, y, 200, 0, Math.PI * 2);
                X.fill();
            }

            // Fairy dust particles with trails
            for (let i = 0; i < 150; i++) {
                const baseX = r(i) * W;
                const speed = r(i + 100) * 0.5 + 0.2;
                const phase = (t * speed * 0.01 + r(i + 200) * 100) % 100;
                const x = baseX + Math.sin(phase * 0.1 + i) * 50;
                const y = (r(i + 300) * H - phase * 2) % (H + 50);
                const yMod = y < -25 ? y + H + 50 : y;

                // Sparkle glow
                const size = 2 + Math.sin(t * 0.01 + i) * 1;
                const sparkleGlow = X.createRadialGradient(x, yMod, 0, x, yMod, size * 5);
                const hue = 280 + r(i + 400) * 60;
                sparkleGlow.addColorStop(0, `hsla(${hue}, 80%, 80%, 0.8)`);
                sparkleGlow.addColorStop(0.3, `hsla(${hue}, 70%, 60%, 0.3)`);
                sparkleGlow.addColorStop(1, 'transparent');
                X.fillStyle = sparkleGlow;
                X.beginPath();
                X.arc(x, yMod, size * 5, 0, Math.PI * 2);
                X.fill();

                // Core sparkle
                X.beginPath();
                X.arc(x, yMod, size * 0.5, 0, Math.PI * 2);
                X.fillStyle = 'rgba(255,255,255,0.9)';
                X.fill();

                // Star shape for some
                if (i % 5 === 0) {
                    drawStar(x, yMod, 4, size * 2, size * 0.8, `hsla(${hue}, 90%, 85%, 0.6)`);
                }
            }

            vignette('rgba(20,10,30,0.5)');
        }

        // ===== ANGEL WINGS - Soft feathered patterns =====
        function wings() {
            const bg = X.createLinearGradient(0, 0, W, H);
            bg.addColorStop(0, '#1a1520');
            bg.addColorStop(0.5, '#201828');
            bg.addColorStop(1, '#151018');
            X.fillStyle = bg;
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;

            // Wing shapes (left and right)
            [-1, 1].forEach(side => {
                // Multiple feather layers
                for (let layer = 0; layer < 5; layer++) {
                    const layerOffset = layer * 30;

                    for (let f = 0; f < 15; f++) {
                        const progress = f / 15;
                        const angle = (side * progress * Math.PI * 0.4) - side * 0.2;
                        const dist = 80 + progress * 200 + layerOffset;
                        const breathe = Math.sin(t * 0.002 + f * 0.2 + layer) * 10;

                        const fx = cx + side * (dist + breathe) * Math.cos(angle);
                        const fy = cy - 50 + (dist + breathe) * Math.sin(angle) * 0.5;

                        // Feather
                        X.save();
                        X.translate(fx, fy);
                        X.rotate(angle * side + Math.PI / 2);

                        const featherLen = 40 - layer * 5;
                        const featherGrad = X.createLinearGradient(0, -featherLen, 0, featherLen);
                        featherGrad.addColorStop(0, 'transparent');
                        featherGrad.addColorStop(0.3, `rgba(255,255,255,${0.15 - layer * 0.02})`);
                        featherGrad.addColorStop(0.5, `rgba(255,240,255,${0.25 - layer * 0.03})`);
                        featherGrad.addColorStop(0.7, `rgba(255,255,255,${0.15 - layer * 0.02})`);
                        featherGrad.addColorStop(1, 'transparent');

                        X.beginPath();
                        X.ellipse(0, 0, 8 - layer, featherLen, 0, 0, Math.PI * 2);
                        X.fillStyle = featherGrad;
                        X.fill();

                        X.restore();
                    }
                }
            });

            // Central divine light
            const divine = X.createRadialGradient(cx, cy - 80, 0, cx, cy - 80, 150);
            divine.addColorStop(0, 'rgba(255,255,255,0.3)');
            divine.addColorStop(0.3, 'rgba(255,240,255,0.15)');
            divine.addColorStop(0.6, 'rgba(255,220,255,0.05)');
            divine.addColorStop(1, 'transparent');
            X.fillStyle = divine;
            X.beginPath();
            X.arc(cx, cy - 80, 150, 0, Math.PI * 2);
            X.fill();

            // Floating feather particles
            for (let i = 0; i < 30; i++) {
                const x = r(i) * W;
                const y = (r(i + 100) * H + t * 0.02 * r(i + 200)) % H;
                const rot = Math.sin(t * 0.002 + i) * 0.5;

                X.save();
                X.translate(x, y);
                X.rotate(rot);
                X.beginPath();
                X.ellipse(0, 0, 3, 10, 0, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,255,255,${r(i + 300) * 0.2 + 0.1})`;
                X.fill();
                X.restore();
            }

            vignette('rgba(15,10,20,0.5)');
        }

        // ===== ENCHANTED BLOOM - Magical flowers =====
        function bloom() {
            const bg = X.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.7);
            bg.addColorStop(0, '#1a1520');
            bg.addColorStop(0.5, '#15101a');
            bg.addColorStop(1, '#0a0810');
            X.fillStyle = bg;
            X.fillRect(0, 0, W, H);

            // Magical flowers
            for (let f = 0; f < 12; f++) {
                const x = r(f) * W;
                const y = r(f + 50) * H;
                const bloomPhase = Math.sin(t * 0.001 + f) * 0.2 + 0.8;

                drawFlower(x, y, 30 * bloomPhase, 8, f);
            }

            // Floating petals
            for (let i = 0; i < 60; i++) {
                const x = (r(i + 200) * W + t * 0.03 * (r(i + 300) - 0.3)) % (W + 40) - 20;
                const y = (r(i + 400) * H + t * 0.02) % (H + 40) - 20;
                const rot = t * 0.002 + r(i + 500) * Math.PI * 2;
                const hue = 300 + r(i + 600) * 60;

                X.save();
                X.translate(x, y);
                X.rotate(rot);
                X.beginPath();
                X.ellipse(0, 0, 4, 8, 0, 0, Math.PI * 2);
                X.fillStyle = `hsla(${hue}, 60%, 70%, ${r(i + 700) * 0.3 + 0.1})`;
                X.fill();
                X.restore();
            }

            // Pollen/sparkle particles
            for (let i = 0; i < 100; i++) {
                const x = r(i + 800) * W;
                const y = (r(i + 900) * H - t * 0.01) % H;
                const yMod = y < 0 ? y + H : y;
                const twinkle = Math.sin(t * 0.005 + i) * 0.4 + 0.6;

                X.beginPath();
                X.arc(x, yMod, 1.5, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,220,${180 + r(i + 1000) * 50},${twinkle * 0.5})`;
                X.fill();
            }

            vignette('rgba(15,10,18,0.5)');
        }

        function drawFlower(x, y, size, petals, seed) {
            const pulse = Math.sin(t * 0.002 + seed) * 0.1 + 1;

            // Glow
            const glow = X.createRadialGradient(x, y, 0, x, y, size * 2);
            glow.addColorStop(0, `hsla(${300 + r(seed) * 60}, 60%, 60%, 0.2)`);
            glow.addColorStop(1, 'transparent');
            X.fillStyle = glow;
            X.beginPath();
            X.arc(x, y, size * 2, 0, Math.PI * 2);
            X.fill();

            // Petals
            for (let p = 0; p < petals; p++) {
                const angle = (p / petals) * Math.PI * 2 + t * 0.0003;
                const hue = 300 + r(seed + p) * 60;

                X.save();
                X.translate(x, y);
                X.rotate(angle);
                X.beginPath();
                X.ellipse(size * 0.6 * pulse, 0, size * 0.4, size * 0.15, 0, 0, Math.PI * 2);
                X.fillStyle = `hsla(${hue}, 70%, 65%, 0.5)`;
                X.fill();
                X.restore();
            }

            // Center
            X.beginPath();
            X.arc(x, y, size * 0.2, 0, Math.PI * 2);
            X.fillStyle = 'rgba(255,220,150,0.8)';
            X.fill();
        }

        // ===== DIVINE HALO - Angelic rings of light =====
        function halo() {
            X.fillStyle = '#0a0815';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H * 0.35;

            // Multiple halos
            for (let h = 0; h < 5; h++) {
                const radius = 80 + h * 40;
                const tilt = 0.25;
                const breathe = Math.sin(t * 0.002 + h) * 5;
                const rot = t * 0.0002 * (h % 2 === 0 ? 1 : -1);

                // Halo glow
                X.strokeStyle = `rgba(255,${220 - h * 20},${180 - h * 30},${0.4 - h * 0.06})`;
                X.lineWidth = 15 - h * 2;
                X.beginPath();
                X.ellipse(cx, cy, radius + breathe, (radius + breathe) * tilt, rot, 0, Math.PI * 2);
                X.stroke();

                // Inner bright line
                X.strokeStyle = `rgba(255,255,${220 - h * 30},${0.6 - h * 0.1})`;
                X.lineWidth = 2;
                X.beginPath();
                X.ellipse(cx, cy, radius + breathe, (radius + breathe) * tilt, rot, 0, Math.PI * 2);
                X.stroke();

                // Sparkles on halo
                for (let s = 0; s < 12; s++) {
                    const angle = (s / 12) * Math.PI * 2 + rot;
                    const sx = cx + Math.cos(angle) * (radius + breathe);
                    const sy = cy + Math.sin(angle) * (radius + breathe) * tilt;
                    const sparkle = Math.sin(t * 0.005 + s + h) > 0.7;

                    if (sparkle) {
                        drawStar(sx, sy, 4, 5, 2, 'rgba(255,255,255,0.8)');
                    }
                }
            }

            // Central divine light
            const light = X.createRadialGradient(cx, cy, 0, cx, cy, 250);
            light.addColorStop(0, 'rgba(255,250,230,0.4)');
            light.addColorStop(0.2, 'rgba(255,240,200,0.2)');
            light.addColorStop(0.5, 'rgba(255,220,180,0.08)');
            light.addColorStop(1, 'transparent');
            X.fillStyle = light;
            X.beginPath();
            X.arc(cx, cy, 250, 0, Math.PI * 2);
            X.fill();

            // Light rays
            for (let i = 0; i < 24; i++) {
                const angle = (i / 24) * Math.PI * 2 + t * 0.0001;
                const length = 300 + Math.sin(t * 0.002 + i) * 50;

                X.beginPath();
                X.moveTo(cx, cy);
                X.lineTo(cx + Math.cos(angle) * length, cy + Math.sin(angle) * length);
                X.strokeStyle = `rgba(255,240,200,${0.05 + Math.sin(t * 0.003 + i) * 0.02})`;
                X.lineWidth = 2;
                X.stroke();
            }

            // Ascending particles
            for (let i = 0; i < 80; i++) {
                const x = r(i) * W;
                const y = (H - (t * 0.02 + r(i + 100) * H) % (H + 50)) + 25;

                X.beginPath();
                X.arc(x, y, 1.5, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,240,200,${r(i + 200) * 0.4})`;
                X.fill();
            }

            vignette('rgba(10,8,20,0.5)');
        }

        // ===== PIXIE LIGHTS - Dancing orbs of light =====
        function pixie() {
            const bg = X.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H));
            bg.addColorStop(0, '#1a1525');
            bg.addColorStop(0.5, '#120a18');
            bg.addColorStop(1, '#080510');
            X.fillStyle = bg;
            X.fillRect(0, 0, W, H);

            // Dancing pixie lights
            for (let i = 0; i < 25; i++) {
                const baseX = r(i) * W;
                const baseY = r(i + 50) * H;
                const orbitR = 30 + r(i + 100) * 50;
                const speed = r(i + 150) * 0.003 + 0.001;

                const x = baseX + Math.cos(t * speed + i) * orbitR;
                const y = baseY + Math.sin(t * speed * 1.3 + i) * orbitR * 0.6;

                // Trail
                for (let trail = 0; trail < 8; trail++) {
                    const tx = baseX + Math.cos(t * speed + i - trail * 0.1) * orbitR;
                    const ty = baseY + Math.sin(t * speed * 1.3 + i - trail * 0.1) * orbitR * 0.6;
                    const opacity = (8 - trail) / 8 * 0.3;

                    X.beginPath();
                    X.arc(tx, ty, 6 - trail * 0.5, 0, Math.PI * 2);
                    const hue = 280 + r(i + 200) * 80;
                    X.fillStyle = `hsla(${hue}, 70%, 70%, ${opacity})`;
                    X.fill();
                }

                // Main orb glow
                const orbGlow = X.createRadialGradient(x, y, 0, x, y, 30);
                const hue = 280 + r(i + 200) * 80;
                orbGlow.addColorStop(0, `hsla(${hue}, 80%, 80%, 0.8)`);
                orbGlow.addColorStop(0.3, `hsla(${hue}, 70%, 60%, 0.4)`);
                orbGlow.addColorStop(0.6, `hsla(${hue}, 60%, 50%, 0.1)`);
                orbGlow.addColorStop(1, 'transparent');
                X.fillStyle = orbGlow;
                X.beginPath();
                X.arc(x, y, 30, 0, Math.PI * 2);
                X.fill();

                // Core
                X.beginPath();
                X.arc(x, y, 4, 0, Math.PI * 2);
                X.fillStyle = 'rgba(255,255,255,0.9)';
                X.fill();
            }

            // Ambient sparkles
            for (let i = 0; i < 100; i++) {
                const x = r(i + 500) * W;
                const y = r(i + 600) * H;
                const twinkle = Math.sin(t * 0.008 + i) > 0.6 ? 1 : 0.2;

                X.beginPath();
                X.arc(x, y, 1, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,255,255,${twinkle * 0.5})`;
                X.fill();
            }

            vignette('rgba(8,5,15,0.5)');
        }

        // ===== FLOATING FEATHERS - Gentle falling =====
        function feather() {
            const bg = X.createLinearGradient(0, 0, 0, H);
            bg.addColorStop(0, '#151520');
            bg.addColorStop(0.5, '#1a1825');
            bg.addColorStop(1, '#10101a');
            X.fillStyle = bg;
            X.fillRect(0, 0, W, H);

            // Soft light beams
            for (let i = 0; i < 3; i++) {
                const x = W * (0.3 + i * 0.2);
                const beamGrad = X.createLinearGradient(x - 100, 0, x + 100, H);
                beamGrad.addColorStop(0, 'rgba(255,255,255,0.03)');
                beamGrad.addColorStop(0.5, 'rgba(255,240,255,0.01)');
                beamGrad.addColorStop(1, 'transparent');
                X.fillStyle = beamGrad;
                X.fillRect(x - 100, 0, 200, H);
            }

            // Falling feathers
            for (let i = 0; i < 40; i++) {
                const phase = (t * 0.01 * (r(i) + 0.3) + r(i + 100) * 100) % 120;
                const x = r(i + 200) * W + Math.sin(phase * 0.1) * 80;
                const y = -20 + phase / 120 * (H + 60);
                const rot = Math.sin(phase * 0.05 + i) * 0.8 + phase * 0.02;
                const scale = 0.5 + r(i + 300) * 0.8;

                drawFeather(x, y, rot, scale, i);
            }

            // Soft particles
            for (let i = 0; i < 60; i++) {
                const x = r(i + 500) * W;
                const y = (r(i + 600) * H + t * 0.01) % H;

                X.beginPath();
                X.arc(x, y, 1, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,255,255,${r(i + 700) * 0.2})`;
                X.fill();
            }

            vignette('rgba(10,10,18,0.5)');
        }

        function drawFeather(x, y, rot, scale, seed) {
            X.save();
            X.translate(x, y);
            X.rotate(rot);
            X.scale(scale, scale);

            // Feather shape
            const grad = X.createLinearGradient(-30, 0, 30, 0);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(0.3, `rgba(255,255,255,${0.3 + r(seed) * 0.2})`);
            grad.addColorStop(0.5, `rgba(255,250,255,${0.5 + r(seed + 10) * 0.2})`);
            grad.addColorStop(0.7, `rgba(255,255,255,${0.3 + r(seed + 20) * 0.2})`);
            grad.addColorStop(1, 'transparent');

            X.fillStyle = grad;
            X.beginPath();
            X.ellipse(0, 0, 25, 6, 0, 0, Math.PI * 2);
            X.fill();

            // Quill
            X.strokeStyle = 'rgba(255,255,255,0.4)';
            X.lineWidth = 1;
            X.beginPath();
            X.moveTo(-25, 0);
            X.lineTo(25, 0);
            X.stroke();

            X.restore();
        }

        // ===== CRYSTAL GARDEN - Glowing crystals =====
        function crystal() {
            X.fillStyle = '#0a0812';
            X.fillRect(0, 0, W, H);

            // Ground glow
            const groundGlow = X.createLinearGradient(0, H * 0.7, 0, H);
            groundGlow.addColorStop(0, 'transparent');
            groundGlow.addColorStop(1, 'rgba(100,80,150,0.15)');
            X.fillStyle = groundGlow;
            X.fillRect(0, H * 0.7, W, H * 0.3);

            // Crystal formations
            const crystals = [
                { x: 0.15, h: 0.35, hue: 280, w: 0.03 },
                { x: 0.25, h: 0.25, hue: 300, w: 0.025 },
                { x: 0.35, h: 0.4, hue: 260, w: 0.035 },
                { x: 0.5, h: 0.5, hue: 290, w: 0.04 },
                { x: 0.6, h: 0.3, hue: 320, w: 0.028 },
                { x: 0.72, h: 0.38, hue: 270, w: 0.032 },
                { x: 0.85, h: 0.28, hue: 310, w: 0.025 }
            ];

            crystals.forEach((c, i) => {
                const x = W * c.x;
                const height = H * c.h;
                const width = W * c.w;
                const baseY = H * 0.85;
                const pulse = Math.sin(t * 0.002 + i) * 0.05 + 1;

                // Crystal glow
                const glow = X.createRadialGradient(x, baseY - height / 2, 0, x, baseY - height / 2, height);
                glow.addColorStop(0, `hsla(${c.hue}, 60%, 60%, 0.15)`);
                glow.addColorStop(0.5, `hsla(${c.hue}, 50%, 50%, 0.05)`);
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(x, baseY - height / 2, height, 0, Math.PI * 2);
                X.fill();

                // Crystal shape
                X.beginPath();
                X.moveTo(x, baseY - height * pulse);
                X.lineTo(x - width, baseY - height * 0.3);
                X.lineTo(x - width * 0.5, baseY);
                X.lineTo(x + width * 0.5, baseY);
                X.lineTo(x + width, baseY - height * 0.3);
                X.closePath();

                const crystalGrad = X.createLinearGradient(x - width, baseY, x + width, baseY - height);
                crystalGrad.addColorStop(0, `hsla(${c.hue}, 50%, 30%, 0.8)`);
                crystalGrad.addColorStop(0.5, `hsla(${c.hue}, 60%, 50%, 0.6)`);
                crystalGrad.addColorStop(1, `hsla(${c.hue}, 70%, 70%, 0.9)`);
                X.fillStyle = crystalGrad;
                X.fill();

                // Highlight
                X.beginPath();
                X.moveTo(x - width * 0.2, baseY - height * 0.8);
                X.lineTo(x, baseY - height * pulse);
                X.lineTo(x + width * 0.3, baseY - height * 0.6);
                X.fillStyle = `hsla(${c.hue}, 80%, 85%, 0.4)`;
                X.fill();
            });

            // Magical particles rising from crystals
            for (let i = 0; i < 80; i++) {
                const x = r(i) * W;
                const y = (H * 0.9 - t * 0.02 * r(i + 100) - r(i + 200) * H * 0.5) % (H * 0.7) + H * 0.2;
                const hue = 260 + r(i + 300) * 80;

                X.beginPath();
                X.arc(x, y, 1.5, 0, Math.PI * 2);
                X.fillStyle = `hsla(${hue}, 70%, 70%, ${r(i + 400) * 0.4})`;
                X.fill();
            }

            vignette('rgba(10,8,18,0.5)');
        }

        // ===== CELESTIAL DREAM - Moon and stars =====
        function celestial() {
            const bg = X.createLinearGradient(0, 0, 0, H);
            bg.addColorStop(0, '#0a0815');
            bg.addColorStop(0.4, '#120a1a');
            bg.addColorStop(0.7, '#1a1025');
            bg.addColorStop(1, '#0a0810');
            X.fillStyle = bg;
            X.fillRect(0, 0, W, H);

            // Moon
            const moonX = W * 0.7, moonY = H * 0.25, moonR = 60;

            // Moon glow
            const moonGlow = X.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, moonR * 4);
            moonGlow.addColorStop(0, 'rgba(200,210,255,0.2)');
            moonGlow.addColorStop(0.3, 'rgba(180,190,230,0.1)');
            moonGlow.addColorStop(0.6, 'rgba(150,160,200,0.03)');
            moonGlow.addColorStop(1, 'transparent');
            X.fillStyle = moonGlow;
            X.beginPath();
            X.arc(moonX, moonY, moonR * 4, 0, Math.PI * 2);
            X.fill();

            // Moon surface
            const moonSurface = X.createRadialGradient(moonX - 15, moonY - 15, 0, moonX, moonY, moonR);
            moonSurface.addColorStop(0, '#f5f5ff');
            moonSurface.addColorStop(0.5, '#e8e8f5');
            moonSurface.addColorStop(1, '#d0d0e8');
            X.fillStyle = moonSurface;
            X.beginPath();
            X.arc(moonX, moonY, moonR, 0, Math.PI * 2);
            X.fill();

            // Stars
            for (let i = 0; i < 150; i++) {
                const x = r(i) * W;
                const y = r(i + 100) * H;
                const size = r(i + 200) * 2 + 0.5;
                const twinkle = Math.sin(t * 0.003 + i * 0.5) * 0.3 + 0.7;

                if (size > 1.5) {
                    drawStar(x, y, 4, size * 2, size * 0.8, `rgba(255,255,255,${twinkle * 0.6})`);
                } else {
                    X.beginPath();
                    X.arc(x, y, size, 0, Math.PI * 2);
                    X.fillStyle = `rgba(255,255,255,${twinkle * 0.5})`;
                    X.fill();
                }
            }

            // Clouds/mist
            for (let i = 0; i < 5; i++) {
                const x = (r(i + 500) * W + t * 0.02) % (W + 300) - 150;
                const y = H * (0.5 + r(i + 600) * 0.3);

                for (let c = 0; c < 5; c++) {
                    const cloudGlow = X.createRadialGradient(x + c * 30, y, 0, x + c * 30, y, 60);
                    cloudGlow.addColorStop(0, 'rgba(100,100,150,0.08)');
                    cloudGlow.addColorStop(1, 'transparent');
                    X.fillStyle = cloudGlow;
                    X.beginPath();
                    X.arc(x + c * 30, y, 60, 0, Math.PI * 2);
                    X.fill();
                }
            }

            // Shooting star (occasional)
            const shootPhase = (t * 0.008) % 80;
            if (shootPhase < 6) {
                const startX = r(Math.floor(t / 80)) * W * 0.5 + W * 0.2;
                const startY = r(Math.floor(t / 80) + 1) * H * 0.3;
                const progress = shootPhase / 6;

                X.beginPath();
                X.moveTo(startX + progress * 120, startY + progress * 60);
                X.lineTo(startX + progress * 120 - 40, startY + progress * 60 - 20);
                X.strokeStyle = `rgba(255,255,255,${0.8 - progress * 0.7})`;
                X.lineWidth = 2;
                X.stroke();
            }

            vignette('rgba(10,8,20,0.5)');
        }

        // ===== HELPERS =====
        function drawStar(x, y, points, outer, inner, color) {
            X.beginPath();
            for (let i = 0; i < points * 2; i++) {
                const radius = i % 2 === 0 ? outer : inner;
                const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
                const px = x + Math.cos(angle) * radius;
                const py = y + Math.sin(angle) * radius;
                if (i === 0) X.moveTo(px, py);
                else X.lineTo(px, py);
            }
            X.closePath();
            X.fillStyle = color;
            X.fill();
        }

        function vignette(color) {
            const v = X.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.7);
            v.addColorStop(0, 'transparent');
            v.addColorStop(1, color);
            X.fillStyle = v;
            X.fillRect(0, 0, W, H);
        }

        function set(m, btn) {
            mode = m;
            document.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
        }

        function loop() {
            t++;
            switch (mode) {
                case 'fairy': fairy(); break;
                case 'wings': wings(); break;
                case 'bloom': bloom(); break;
                case 'halo': halo(); break;
                case 'pixie': pixie(); break;
                case 'feather': feather(); break;
                case 'crystal': crystal(); break;
                case 'celestial': celestial(); break;
            }
            requestAnimationFrame(loop);
        }

        loop();

