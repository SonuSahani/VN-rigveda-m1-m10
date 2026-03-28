/*
This file: JS for the genshin-wallpapers scene. What this code does: This JS file runs the Genshin Wallpapers scene. It swaps the animated wallpaper mood between region-based looks like Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Celestia, Abyss, and Wish. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching genshin-wallpapers.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('genshin-wallpapers', target)
*/

const C = document.getElementById('canvas');
        const X = C.getContext('2d');
        let W, H, t = 0, mode = 'mondstadt';
        const R = []; for (let i = 0; i < 3000; i++) R.push(Math.random());
        const r = i => R[i % R.length];

        function resize() { W = C.width = innerWidth; H = C.height = innerHeight; }
        resize(); addEventListener('resize', resize);

        // ===== MONDSTADT - Soft blue-green with floating dandelions =====
        function mondstadt() {
            // Gradient sky
            const g = X.createLinearGradient(0, 0, W, H);
            g.addColorStop(0, '#1a3a4a');
            g.addColorStop(0.3, '#2a4a5a');
            g.addColorStop(0.6, '#3a5a6a');
            g.addColorStop(1, '#2a4a55');
            X.fillStyle = g;
            X.fillRect(0, 0, W, H);

            // Soft light beams
            for (let i = 0; i < 5; i++) {
                const x = W * (0.2 + r(i) * 0.6);
                const grad = X.createLinearGradient(x, 0, x + 100, H);
                grad.addColorStop(0, 'rgba(200,230,255,0.03)');
                grad.addColorStop(0.5, 'rgba(180,220,240,0.01)');
                grad.addColorStop(1, 'transparent');
                X.fillStyle = grad;
                X.fillRect(x - 50, 0, 150, H);
            }

            // Floating dandelion seeds
            for (let i = 0; i < 80; i++) {
                const x = (r(i) * W + t * 0.1 * (r(i + 100) + 0.3)) % (W + 50) - 25;
                const y = (r(i + 50) * H + Math.sin(t * 0.002 + i) * 20 - t * 0.02 * r(i + 200)) % (H + 50) - 25;
                const size = r(i + 150) * 2 + 1;
                const opacity = r(i + 200) * 0.4 + 0.2;

                // Seed center
                X.beginPath();
                X.arc(x, y, size * 0.5, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,255,255,${opacity})`;
                X.fill();

                // Delicate strands
                X.strokeStyle = `rgba(255,255,255,${opacity * 0.5})`;
                X.lineWidth = 0.5;
                for (let j = 0; j < 6; j++) {
                    const angle = (j / 6) * Math.PI * 2 + t * 0.0005;
                    X.beginPath();
                    X.moveTo(x, y);
                    X.lineTo(x + Math.cos(angle) * size * 3, y + Math.sin(angle) * size * 3);
                    X.stroke();
                }
            }

            // Soft vignette
            vignette('rgba(20,50,60,0.4)');
        }

        // ===== LIYUE - Warm amber with flowing clouds =====
        function liyue() {
            const g = X.createRadialGradient(W * 0.7, H * 0.3, 0, W * 0.5, H * 0.5, Math.max(W, H));
            g.addColorStop(0, '#4a3020');
            g.addColorStop(0.3, '#3a2518');
            g.addColorStop(0.7, '#2a1a12');
            g.addColorStop(1, '#1a100a');
            X.fillStyle = g;
            X.fillRect(0, 0, W, H);

            // Golden mist layers
            for (let layer = 0; layer < 5; layer++) {
                const yBase = H * (0.3 + layer * 0.12);
                X.beginPath();
                X.moveTo(0, yBase);
                for (let x = 0; x <= W; x += 20) {
                    const wave = Math.sin(x * 0.003 + t * 0.0003 + layer) * 30;
                    const wave2 = Math.sin(x * 0.006 + t * 0.0004) * 15;
                    X.lineTo(x, yBase + wave + wave2);
                }
                X.lineTo(W, H);
                X.lineTo(0, H);

                const mist = X.createLinearGradient(0, yBase, 0, yBase + 200);
                mist.addColorStop(0, `rgba(212,175,55,${0.06 - layer * 0.01})`);
                mist.addColorStop(1, 'transparent');
                X.fillStyle = mist;
                X.fill();
            }

            // Floating golden particles
            particles('rgba(212,175,55,', 150, 0.4);

            // Lantern glows
            for (let i = 0; i < 8; i++) {
                const x = W * (0.1 + r(i + 500) * 0.8);
                const y = H * (0.2 + r(i + 600) * 0.4) + Math.sin(t * 0.001 + i) * 10;
                const glow = X.createRadialGradient(x, y, 0, x, y, 60);
                glow.addColorStop(0, 'rgba(255,180,80,0.15)');
                glow.addColorStop(0.5, 'rgba(255,150,50,0.05)');
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(x, y, 60, 0, Math.PI * 2);
                X.fill();
            }

            vignette('rgba(30,20,10,0.5)');
        }

        // ===== INAZUMA - Purple storm with lightning =====
        function inazuma() {
            const g = X.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, '#1a1530');
            g.addColorStop(0.4, '#251840');
            g.addColorStop(0.7, '#301a45');
            g.addColorStop(1, '#150a20');
            X.fillStyle = g;
            X.fillRect(0, 0, W, H);

            // Storm clouds
            for (let i = 0; i < 12; i++) {
                const x = (r(i) * W + t * 0.02 * (r(i + 100) - 0.5)) % (W + 400) - 200;
                const y = H * (0.1 + r(i + 50) * 0.3);
                const size = 150 + r(i + 150) * 150;

                const cloud = X.createRadialGradient(x, y, 0, x, y, size);
                cloud.addColorStop(0, 'rgba(80,50,120,0.15)');
                cloud.addColorStop(0.5, 'rgba(60,40,100,0.08)');
                cloud.addColorStop(1, 'transparent');
                X.fillStyle = cloud;
                X.beginPath();
                X.arc(x, y, size, 0, Math.PI * 2);
                X.fill();
            }

            // Lightning flash (occasional)
            if (Math.sin(t * 0.005) > 0.98) {
                X.fillStyle = 'rgba(200,180,255,0.1)';
                X.fillRect(0, 0, W, H);
            }

            // Electric particles
            for (let i = 0; i < 100; i++) {
                const x = r(i) * W;
                const y = (r(i + 100) * H + t * 0.03 * r(i + 200)) % H;
                const size = r(i + 300) * 1.5 + 0.5;
                const flash = Math.sin(t * 0.01 + i * 0.5) > 0.7 ? 1 : 0.3;

                X.beginPath();
                X.arc(x, y, size, 0, Math.PI * 2);
                X.fillStyle = `rgba(180,150,255,${r(i + 400) * 0.4 * flash})`;
                X.fill();
            }

            // Sakura petals
            for (let i = 0; i < 40; i++) {
                const x = (r(i + 700) * W + t * 0.05) % (W + 30) - 15;
                const y = (r(i + 800) * H + t * 0.03) % (H + 30) - 15;
                const rot = t * 0.002 + r(i + 900) * Math.PI * 2;

                X.save();
                X.translate(x, y);
                X.rotate(rot);
                X.beginPath();
                X.ellipse(0, 0, 4, 2, 0, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,200,220,${r(i + 1000) * 0.3 + 0.1})`;
                X.fill();
                X.restore();
            }

            vignette('rgba(20,10,35,0.5)');
        }

        // ===== SUMERU - Green with floating spores =====
        function sumeru() {
            const g = X.createRadialGradient(W * 0.5, H * 0.6, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
            g.addColorStop(0, '#1a3020');
            g.addColorStop(0.4, '#152818');
            g.addColorStop(0.7, '#0f2012');
            g.addColorStop(1, '#0a150a');
            X.fillStyle = g;
            X.fillRect(0, 0, W, H);

            // Dendro energy streams
            for (let i = 0; i < 6; i++) {
                X.beginPath();
                const startX = r(i) * W;
                X.moveTo(startX, H);
                for (let y = H; y > 0; y -= 10) {
                    const sway = Math.sin(y * 0.005 + t * 0.001 + i) * 50;
                    X.lineTo(startX + sway, y);
                }
                X.strokeStyle = `rgba(100,200,80,${0.03 + r(i + 100) * 0.02})`;
                X.lineWidth = 30;
                X.lineCap = 'round';
                X.stroke();
            }

            // Glowing spores
            for (let i = 0; i < 120; i++) {
                const phase = (t * 0.001 + r(i) * 10) % 10;
                const x = r(i) * W + Math.sin(phase + i) * 20;
                const y = H - phase / 10 * H;
                const size = r(i + 100) * 2 + 1;
                const glow = Math.sin(t * 0.003 + i) * 0.3 + 0.5;

                const spore = X.createRadialGradient(x, y, 0, x, y, size * 4);
                spore.addColorStop(0, `rgba(150,255,100,${0.3 * glow})`);
                spore.addColorStop(0.5, `rgba(100,200,80,${0.1 * glow})`);
                spore.addColorStop(1, 'transparent');
                X.fillStyle = spore;
                X.beginPath();
                X.arc(x, y, size * 4, 0, Math.PI * 2);
                X.fill();

                X.beginPath();
                X.arc(x, y, size, 0, Math.PI * 2);
                X.fillStyle = `rgba(200,255,150,${0.5 * glow})`;
                X.fill();
            }

            vignette('rgba(10,30,15,0.5)');
        }

        // ===== FONTAINE - Blue water with bubbles =====
        function fontaine() {
            const g = X.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, '#1a2a40');
            g.addColorStop(0.3, '#1a3550');
            g.addColorStop(0.6, '#154055');
            g.addColorStop(1, '#0a2030');
            X.fillStyle = g;
            X.fillRect(0, 0, W, H);

            // Water caustics
            for (let i = 0; i < 30; i++) {
                const x = (r(i) * W + t * 0.05) % (W + 100) - 50;
                const y = r(i + 100) * H;
                const size = r(i + 200) * 40 + 20;

                X.beginPath();
                X.ellipse(x, y, size, size * 0.6, r(i + 300) * Math.PI, 0, Math.PI * 2);
                X.strokeStyle = `rgba(150,200,255,${r(i + 400) * 0.04 + 0.01})`;
                X.lineWidth = 2;
                X.stroke();
            }

            // Rising bubbles
            for (let i = 0; i < 60; i++) {
                const phase = (t * 0.002 * (r(i + 500) + 0.5) + r(i) * 20) % 20;
                const x = r(i) * W + Math.sin(phase * 0.5) * 15;
                const y = H - phase / 20 * H * 1.1;
                const size = r(i + 600) * 5 + 2;

                X.beginPath();
                X.arc(x, y, size, 0, Math.PI * 2);
                X.strokeStyle = `rgba(200,230,255,${0.4 - phase / 50})`;
                X.lineWidth = 1;
                X.stroke();

                // Highlight
                X.beginPath();
                X.arc(x - size * 0.3, y - size * 0.3, size * 0.25, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,255,255,${0.3 - phase / 70})`;
                X.fill();
            }

            // Floating light orbs
            for (let i = 0; i < 15; i++) {
                const x = W * (0.1 + r(i + 700) * 0.8) + Math.sin(t * 0.0005 + i) * 30;
                const y = H * (0.2 + r(i + 800) * 0.6) + Math.cos(t * 0.0006 + i) * 25;
                const glow = X.createRadialGradient(x, y, 0, x, y, 50);
                glow.addColorStop(0, 'rgba(150,200,255,0.2)');
                glow.addColorStop(0.5, 'rgba(100,180,255,0.08)');
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(x, y, 50, 0, Math.PI * 2);
                X.fill();
            }

            vignette('rgba(10,25,40,0.5)');
        }

        // ===== CELESTIA - Divine white/gold =====
        function celestia() {
            const g = X.createRadialGradient(W * 0.5, H * 0.3, 0, W * 0.5, H * 0.5, Math.max(W, H));
            g.addColorStop(0, '#3a3530');
            g.addColorStop(0.2, '#2a2825');
            g.addColorStop(0.5, '#1a1818');
            g.addColorStop(1, '#0a0a0a');
            X.fillStyle = g;
            X.fillRect(0, 0, W, H);

            // Divine rays
            X.save();
            X.translate(W * 0.5, H * 0.2);
            for (let i = 0; i < 24; i++) {
                const angle = (i / 24) * Math.PI * 2 + t * 0.0001;
                const length = Math.max(W, H);
                const width = 30 + Math.sin(t * 0.002 + i) * 10;

                X.beginPath();
                X.moveTo(0, 0);
                X.lineTo(Math.cos(angle - 0.02) * length, Math.sin(angle - 0.02) * length);
                X.lineTo(Math.cos(angle + 0.02) * length, Math.sin(angle + 0.02) * length);
                X.fillStyle = `rgba(255,240,200,${0.02 + Math.sin(t * 0.001 + i) * 0.01})`;
                X.fill();
            }
            X.restore();

            // Central glow
            const glow = X.createRadialGradient(W * 0.5, H * 0.2, 0, W * 0.5, H * 0.2, 200);
            glow.addColorStop(0, 'rgba(255,240,200,0.3)');
            glow.addColorStop(0.3, 'rgba(255,220,150,0.15)');
            glow.addColorStop(0.6, 'rgba(212,175,55,0.05)');
            glow.addColorStop(1, 'transparent');
            X.fillStyle = glow;
            X.beginPath();
            X.arc(W * 0.5, H * 0.2, 200, 0, Math.PI * 2);
            X.fill();

            // Ascending light particles
            particles('rgba(255,240,200,', 200, 0.5, true);

            vignette('rgba(5,5,5,0.6)');
        }

        // ===== ABYSS - Dark void with corruption =====
        function abyss() {
            X.fillStyle = '#030306';
            X.fillRect(0, 0, W, H);

            // Void tendrils
            for (let i = 0; i < 8; i++) {
                X.beginPath();
                const baseX = r(i) * W;
                for (let y = 0; y < H; y += 5) {
                    const sway = Math.sin(y * 0.008 + t * 0.001 + i) * 60 * (y / H);
                    const x = baseX + sway;
                    if (y === 0) X.moveTo(x, y);
                    else X.lineTo(x, y);
                }
                X.strokeStyle = `rgba(80,50,120,${0.1 + r(i + 100) * 0.05})`;
                X.lineWidth = 40;
                X.lineCap = 'round';
                X.stroke();
            }

            // Corruption nodes
            for (let i = 0; i < 10; i++) {
                const x = r(i + 200) * W;
                const y = r(i + 300) * H;
                const pulse = Math.sin(t * 0.002 + i) * 0.3 + 0.7;
                const glow = X.createRadialGradient(x, y, 0, x, y, 80 * pulse);
                glow.addColorStop(0, 'rgba(120,80,180,0.2)');
                glow.addColorStop(0.5, 'rgba(80,40,140,0.08)');
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(x, y, 80 * pulse, 0, Math.PI * 2);
                X.fill();
            }

            // Abyss particles
            for (let i = 0; i < 150; i++) {
                const x = r(i) * W;
                const y = (r(i + 100) * H - t * 0.01 * r(i + 400)) % (H + 20) - 10;
                const yMod = y < 0 ? y + H + 20 : y;
                const size = r(i + 200) * 1.5 + 0.5;
                const flicker = Math.sin(t * 0.005 + i * 0.3) > 0.5 ? 1 : 0.5;

                X.beginPath();
                X.arc(x, yMod, size, 0, Math.PI * 2);
                X.fillStyle = `rgba(150,100,200,${r(i + 300) * 0.3 * flicker})`;
                X.fill();
            }

            vignette('rgba(0,0,0,0.7)');
        }

        // ===== WISH - Constellation pattern =====
        function wish() {
            const g = X.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.7);
            g.addColorStop(0, '#1a1525');
            g.addColorStop(0.3, '#12101a');
            g.addColorStop(0.7, '#0a0810');
            g.addColorStop(1, '#050508');
            X.fillStyle = g;
            X.fillRect(0, 0, W, H);

            // Constellation lines
            const stars = [];
            for (let i = 0; i < 30; i++) {
                stars.push({ x: r(i) * W, y: r(i + 100) * H, size: r(i + 200) * 2 + 1 });
            }

            X.strokeStyle = 'rgba(200,180,255,0.08)';
            X.lineWidth = 1;
            for (let i = 0; i < stars.length; i++) {
                for (let j = i + 1; j < stars.length; j++) {
                    const dist = Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y);
                    if (dist < 200) {
                        X.beginPath();
                        X.moveTo(stars[i].x, stars[i].y);
                        X.lineTo(stars[j].x, stars[j].y);
                        X.stroke();
                    }
                }
            }

            // Stars with glow
            stars.forEach((s, i) => {
                const pulse = Math.sin(t * 0.002 + i) * 0.3 + 0.7;
                const glow = X.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 6);
                glow.addColorStop(0, `rgba(220,200,255,${0.4 * pulse})`);
                glow.addColorStop(0.5, `rgba(180,160,220,${0.15 * pulse})`);
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(s.x, s.y, s.size * 6, 0, Math.PI * 2);
                X.fill();

                X.beginPath();
                X.arc(s.x, s.y, s.size, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,250,255,${0.8 * pulse})`;
                X.fill();
            });

            // Shooting star
            const shootPhase = (t * 0.008) % 100;
            if (shootPhase < 8) {
                const startX = r(Math.floor(t / 100) * 13) * W * 0.5 + W * 0.25;
                const startY = r(Math.floor(t / 100) * 17) * H * 0.3;
                const progress = shootPhase / 8;

                X.beginPath();
                X.moveTo(startX + progress * 150, startY + progress * 80);
                X.lineTo(startX + progress * 150 - 50, startY + progress * 80 - 25);

                const trail = X.createLinearGradient(startX + progress * 150, startY + progress * 80, startX + progress * 150 - 50, startY + progress * 80 - 25);
                trail.addColorStop(0, `rgba(255,255,255,${0.8 * (1 - progress)})`);
                trail.addColorStop(1, 'transparent');
                X.strokeStyle = trail;
                X.lineWidth = 3;
                X.stroke();
            }

            // Floating wish particles (golden)
            for (let i = 0; i < 80; i++) {
                const x = (r(i + 500) * W + t * 0.02) % (W + 20) - 10;
                const y = (r(i + 600) * H - t * 0.015) % (H + 20) - 10;
                const yMod = y < 0 ? y + H + 20 : y;
                const size = r(i + 700) * 1.2 + 0.3;

                X.beginPath();
                X.arc(x, yMod, size, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,220,100,${r(i + 800) * 0.4 + 0.1})`;
                X.fill();
            }

            vignette('rgba(10,8,20,0.6)');
        }

        // ===== HELPERS =====
        function particles(colorBase, count, maxOp, ascending = false) {
            for (let i = 0; i < count; i++) {
                const x = r(i) * W;
                const dir = ascending ? -1 : 1;
                const y = (r(i + 100) * H + dir * t * 0.01 * r(i + 200)) % (H + 20) - 10;
                const yMod = y < 0 ? y + H + 20 : (y > H + 10 ? y - H - 20 : y);
                const size = r(i + 300) * 1.2 + 0.3;
                const op = r(i + 400) * maxOp + 0.1;
                const twinkle = Math.sin(t * 0.002 + i) * 0.3 + 0.7;

                X.beginPath();
                X.arc(x, yMod, size, 0, Math.PI * 2);
                X.fillStyle = colorBase + (op * twinkle) + ')';
                X.fill();
            }
        }

        function vignette(color) {
            const v = X.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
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
                case 'mondstadt': mondstadt(); break;
                case 'liyue': liyue(); break;
                case 'inazuma': inazuma(); break;
                case 'sumeru': sumeru(); break;
                case 'fontaine': fontaine(); break;
                case 'celestia': celestia(); break;
                case 'abyss': abyss(); break;
                case 'wish': wish(); break;
            }
            requestAnimationFrame(loop);
        }

        loop();

