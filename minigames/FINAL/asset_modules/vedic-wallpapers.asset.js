/*
This file: JS for the vedic-wallpapers scene. What this code does: This JS file runs the Vedic Wallpapers scene. It switches the sacred cosmic wallpaper between Meru, Lokas, Shesha, Chakra, Yantra, Samudra, Kalpa, and Hiranyagarbha themes. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching vedic-wallpapers.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('vedic-wallpapers', target)
*/

const C = document.getElementById('canvas');
        const X = C.getContext('2d');
        let W, H, t = 0, mode = 'meru';
        const R = []; for (let i = 0; i < 5000; i++) R.push(Math.random());
        const r = i => R[Math.abs(i) % R.length];

        function resize() { W = C.width = innerWidth; H = C.height = innerHeight; }
        resize(); addEventListener('resize', resize);

        // ===== MOUNT MERU - The cosmic mountain at the center of the universe =====
        function meru() {
            // Cosmic sky
            const sky = X.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#0a0515');
            sky.addColorStop(0.3, '#150a20');
            sky.addColorStop(0.6, '#1a1025');
            sky.addColorStop(1, '#0a0810');
            X.fillStyle = sky;
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H;
            const meruHeight = H * 0.85;

            // Cosmic stars
            for (let i = 0; i < 200; i++) {
                const x = r(i) * W;
                const y = r(i + 100) * H * 0.6;
                const twinkle = Math.sin(t * 0.003 + i) * 0.3 + 0.7;
                X.beginPath();
                X.arc(x, y, r(i + 200) * 1.5 + 0.3, 0, Math.PI * 2);
                X.fillStyle = `rgba(255,255,255,${twinkle * 0.5})`;
                X.fill();
            }

            // Mount Meru - Golden mountain
            const meruGrad = X.createLinearGradient(cx - 200, cy, cx + 200, cy - meruHeight);
            meruGrad.addColorStop(0, '#3a2a15');
            meruGrad.addColorStop(0.3, '#5a4020');
            meruGrad.addColorStop(0.5, '#8a6530');
            meruGrad.addColorStop(0.7, '#c49a40');
            meruGrad.addColorStop(1, '#ffd700');

            X.beginPath();
            X.moveTo(cx - 250, cy);
            X.lineTo(cx - 150, cy - meruHeight * 0.3);
            X.lineTo(cx - 80, cy - meruHeight * 0.6);
            X.lineTo(cx - 30, cy - meruHeight * 0.85);
            X.lineTo(cx, cy - meruHeight);
            X.lineTo(cx + 30, cy - meruHeight * 0.85);
            X.lineTo(cx + 80, cy - meruHeight * 0.6);
            X.lineTo(cx + 150, cy - meruHeight * 0.3);
            X.lineTo(cx + 250, cy);
            X.fillStyle = meruGrad;
            X.fill();

            // Divine glow at peak
            const peakGlow = X.createRadialGradient(cx, cy - meruHeight, 0, cx, cy - meruHeight, 150);
            peakGlow.addColorStop(0, 'rgba(255,215,0,0.6)');
            peakGlow.addColorStop(0.3, 'rgba(255,180,50,0.3)');
            peakGlow.addColorStop(0.6, 'rgba(255,150,30,0.1)');
            peakGlow.addColorStop(1, 'transparent');
            X.fillStyle = peakGlow;
            X.beginPath();
            X.arc(cx, cy - meruHeight, 150, 0, Math.PI * 2);
            X.fill();

            // Orbiting celestial bodies (Sun, Moon, Stars)
            for (let i = 0; i < 7; i++) {
                const orbitR = 100 + i * 50;
                const angle = t * 0.0005 * (7 - i) + (i * Math.PI / 3.5);
                const ox = cx + Math.cos(angle) * orbitR;
                const oy = cy - meruHeight * 0.7 + Math.sin(angle) * orbitR * 0.3;

                // Orbit path
                X.strokeStyle = `rgba(212,175,55,${0.1 - i * 0.01})`;
                X.lineWidth = 1;
                X.beginPath();
                X.ellipse(cx, cy - meruHeight * 0.7, orbitR, orbitR * 0.3, 0, 0, Math.PI * 2);
                X.stroke();

                // Celestial body
                const bodyGlow = X.createRadialGradient(ox, oy, 0, ox, oy, 15);
                const hue = i === 0 ? 45 : (i === 1 ? 200 : 280 + i * 20);
                bodyGlow.addColorStop(0, `hsla(${hue}, 80%, 70%, 0.8)`);
                bodyGlow.addColorStop(0.5, `hsla(${hue}, 70%, 50%, 0.3)`);
                bodyGlow.addColorStop(1, 'transparent');
                X.fillStyle = bodyGlow;
                X.beginPath();
                X.arc(ox, oy, 15, 0, Math.PI * 2);
                X.fill();
            }

            // Floating golden particles
            particles(100, 'rgba(212,175,55,');
            vignette();
        }

        // ===== 14 LOKAS - The cosmic realms =====
        function lokas() {
            X.fillStyle = '#050308';
            X.fillRect(0, 0, W, H);

            const cx = W / 2;
            const lokaHeight = H / 16;

            // 14 Lokas with names
            const lokaData = [
                { name: 'à¤¸à¤¤à¥à¤¯à¤²à¥‹à¤•', en: 'Satya', color: [255, 255, 255], type: 'upper' },
                { name: 'à¤¤à¤ªà¥‹à¤²à¥‹à¤•', en: 'Tapa', color: [255, 240, 200], type: 'upper' },
                { name: 'à¤œà¤¨à¤²à¥‹à¤•', en: 'Jana', color: [255, 220, 150], type: 'upper' },
                { name: 'à¤®à¤¹à¤°à¥à¤²à¥‹à¤•', en: 'Mahar', color: [255, 200, 100], type: 'upper' },
                { name: 'à¤¸à¥à¤µà¤°à¥à¤—à¤²à¥‹à¤•', en: 'Svarga', color: [255, 180, 80], type: 'upper' },
                { name: 'à¤­à¥à¤µà¤°à¥à¤²à¥‹à¤•', en: 'Bhuvar', color: [200, 180, 150], type: 'upper' },
                { name: 'à¤­à¥‚à¤²à¥‹à¤•', en: 'Bhu', color: [100, 150, 100], type: 'middle' },
                { name: 'à¤…à¤¤à¤²', en: 'Atala', color: [150, 100, 80], type: 'lower' },
                { name: 'à¤µà¤¿à¤¤à¤²', en: 'Vitala', color: [130, 80, 60], type: 'lower' },
                { name: 'à¤¸à¥à¤¤à¤²', en: 'Sutala', color: [110, 60, 50], type: 'lower' },
                { name: 'à¤¤à¤²à¤¾à¤¤à¤²', en: 'Talatala', color: [90, 50, 40], type: 'lower' },
                { name: 'à¤®à¤¹à¤¾à¤¤à¤²', en: 'Mahatala', color: [70, 40, 35], type: 'lower' },
                { name: 'à¤°à¤¸à¤¾à¤¤à¤²', en: 'Rasatala', color: [50, 30, 30], type: 'lower' },
                { name: 'à¤ªà¤¾à¤¤à¤¾à¤²', en: 'Patala', color: [30, 20, 25], type: 'lower' }
            ];

            lokaData.forEach((loka, i) => {
                const y = lokaHeight * (i + 1);
                const pulse = Math.sin(t * 0.002 + i * 0.5) * 0.1 + 0.9;

                // Loka layer
                const grad = X.createLinearGradient(0, y - lokaHeight, 0, y);
                grad.addColorStop(0, `rgba(${loka.color[0]},${loka.color[1]},${loka.color[2]},0.15)`);
                grad.addColorStop(0.5, `rgba(${loka.color[0]},${loka.color[1]},${loka.color[2]},0.08)`);
                grad.addColorStop(1, `rgba(${loka.color[0]},${loka.color[1]},${loka.color[2]},0.03)`);
                X.fillStyle = grad;
                X.fillRect(0, y - lokaHeight, W, lokaHeight);

                // Separation line
                X.strokeStyle = `rgba(${loka.color[0]},${loka.color[1]},${loka.color[2]},${0.3 * pulse})`;
                X.lineWidth = 1;
                X.beginPath();
                X.moveTo(0, y);
                X.lineTo(W, y);
                X.stroke();

                // Loka name
                X.font = '12px "Noto Serif Devanagari", serif';
                X.fillStyle = `rgba(${loka.color[0]},${loka.color[1]},${loka.color[2]},${0.6 * pulse})`;
                X.textAlign = 'center';
                X.fillText(loka.name, cx - 50, y - lokaHeight / 2 + 4);
                X.font = '10px Cinzel, serif';
                X.fillText(loka.en, cx + 50, y - lokaHeight / 2 + 4);

                // Energy particles in each loka
                for (let p = 0; p < 10; p++) {
                    const px = r(i * 100 + p) * W;
                    const py = y - lokaHeight / 2 + (r(i * 100 + p + 50) - 0.5) * lokaHeight * 0.6;
                    X.beginPath();
                    X.arc(px, py, 1.5, 0, Math.PI * 2);
                    X.fillStyle = `rgba(${loka.color[0]},${loka.color[1]},${loka.color[2]},${0.4 * pulse})`;
                    X.fill();
                }
            });

            // Central axis (Meru)
            X.strokeStyle = 'rgba(212,175,55,0.15)';
            X.lineWidth = 3;
            X.beginPath();
            X.moveTo(cx, 0);
            X.lineTo(cx, H);
            X.stroke();

            vignette();
        }

        // ===== SHESHA - The cosmic serpent =====
        function shesha() {
            X.fillStyle = '#050510';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;

            // Cosmic ocean underneath
            const ocean = X.createLinearGradient(0, H * 0.6, 0, H);
            ocean.addColorStop(0, 'rgba(30,50,80,0.3)');
            ocean.addColorStop(1, 'rgba(10,20,40,0.8)');
            X.fillStyle = ocean;
            X.fillRect(0, H * 0.6, W, H * 0.4);

            // Coiled serpent body
            X.strokeStyle = 'rgba(100,80,150,0.4)';
            X.lineWidth = 40;
            X.lineCap = 'round';

            for (let coil = 0; coil < 5; coil++) {
                X.beginPath();
                const baseY = cy + coil * 30;
                for (let i = 0; i <= 100; i++) {
                    const progress = i / 100;
                    const angle = progress * Math.PI * 4 + t * 0.0003;
                    const radius = 150 - coil * 20;
                    const x = cx + Math.cos(angle) * radius * (1 - progress * 0.3);
                    const y = baseY + Math.sin(angle) * 30;
                    if (i === 0) X.moveTo(x, y);
                    else X.lineTo(x, y);
                }
                X.strokeStyle = `rgba(${80 + coil * 20},${60 + coil * 15},${120 + coil * 20},${0.3 - coil * 0.04})`;
                X.stroke();
            }

            // Serpent heads (thousand hoods - represented as 7 main)
            for (let head = 0; head < 7; head++) {
                const angle = (head / 7) * Math.PI - Math.PI / 2 + Math.sin(t * 0.001) * 0.1;
                const dist = 120 + Math.abs(head - 3) * 15;
                const hx = cx + Math.cos(angle) * dist;
                const hy = cy - 100 + Math.sin(angle) * 30 - Math.abs(head - 3) * 10;

                // Hood
                X.beginPath();
                X.ellipse(hx, hy, 25, 35, angle + Math.PI / 2, 0, Math.PI * 2);
                const hoodGrad = X.createRadialGradient(hx, hy, 0, hx, hy, 35);
                hoodGrad.addColorStop(0, 'rgba(120,100,180,0.6)');
                hoodGrad.addColorStop(0.7, 'rgba(80,60,140,0.4)');
                hoodGrad.addColorStop(1, 'rgba(50,40,100,0.2)');
                X.fillStyle = hoodGrad;
                X.fill();

                // Eye
                X.beginPath();
                X.arc(hx, hy - 5, 3, 0, Math.PI * 2);
                X.fillStyle = 'rgba(255,200,100,0.8)';
                X.fill();
            }

            // Vishnu resting (simplified silhouette)
            X.fillStyle = 'rgba(50,80,150,0.4)';
            X.beginPath();
            X.ellipse(cx, cy - 20, 100, 30, 0, 0, Math.PI * 2);
            X.fill();

            // Divine aura
            const aura = X.createRadialGradient(cx, cy - 20, 0, cx, cy - 20, 200);
            aura.addColorStop(0, 'rgba(100,150,255,0.2)');
            aura.addColorStop(0.5, 'rgba(80,100,200,0.08)');
            aura.addColorStop(1, 'transparent');
            X.fillStyle = aura;
            X.beginPath();
            X.arc(cx, cy - 20, 200, 0, Math.PI * 2);
            X.fill();

            particles(80, 'rgba(150,130,200,');
            vignette();
        }

        // ===== SEVEN CHAKRAS - Energy centers =====
        function chakra() {
            X.fillStyle = '#0a0510';
            X.fillRect(0, 0, W, H);

            const cx = W / 2;
            const chakras = [
                { name: 'à¤¸à¤¹à¤¸à¥à¤°à¤¾à¤°', y: 0.1, color: [200, 100, 255], petals: 1000 },
                { name: 'à¤†à¤œà¥à¤žà¤¾', y: 0.22, color: [100, 100, 255], petals: 2 },
                { name: 'à¤µà¤¿à¤¶à¥à¤¦à¥à¤§', y: 0.34, color: [100, 200, 255], petals: 16 },
                { name: 'à¤…à¤¨à¤¾à¤¹à¤¤', y: 0.46, color: [100, 255, 100], petals: 12 },
                { name: 'à¤®à¤£à¤¿à¤ªà¥à¤°', y: 0.58, color: [255, 255, 100], petals: 10 },
                { name: 'à¤¸à¥à¤µà¤¾à¤§à¤¿à¤·à¥à¤ à¤¾à¤¨', y: 0.7, color: [255, 150, 50], petals: 6 },
                { name: 'à¤®à¥‚à¤²à¤¾à¤§à¤¾à¤°', y: 0.82, color: [255, 50, 50], petals: 4 }
            ];

            // Central channel (Sushumna)
            const sushumna = X.createLinearGradient(cx, H * 0.05, cx, H * 0.9);
            chakras.forEach((c, i) => {
                sushumna.addColorStop(i / 6, `rgba(${c.color[0]},${c.color[1]},${c.color[2]},0.3)`);
            });
            X.strokeStyle = sushumna;
            X.lineWidth = 8;
            X.beginPath();
            X.moveTo(cx, H * 0.05);
            X.lineTo(cx, H * 0.9);
            X.stroke();

            // Draw each chakra
            chakras.forEach((c, i) => {
                const y = H * c.y;
                const pulse = Math.sin(t * 0.003 + i) * 0.15 + 1;
                const rotation = t * 0.001 * (i % 2 === 0 ? 1 : -1);

                // Outer glow
                const glow = X.createRadialGradient(cx, y, 0, cx, y, 80 * pulse);
                glow.addColorStop(0, `rgba(${c.color[0]},${c.color[1]},${c.color[2]},0.4)`);
                glow.addColorStop(0.5, `rgba(${c.color[0]},${c.color[1]},${c.color[2]},0.15)`);
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(cx, y, 80 * pulse, 0, Math.PI * 2);
                X.fill();

                // Petals
                const petalCount = Math.min(c.petals, 16);
                for (let p = 0; p < petalCount; p++) {
                    const angle = (p / petalCount) * Math.PI * 2 + rotation;
                    X.save();
                    X.translate(cx, y);
                    X.rotate(angle);
                    X.beginPath();
                    X.ellipse(35 * pulse, 0, 12, 6, 0, 0, Math.PI * 2);
                    X.fillStyle = `rgba(${c.color[0]},${c.color[1]},${c.color[2]},0.4)`;
                    X.fill();
                    X.restore();
                }

                // Center
                X.beginPath();
                X.arc(cx, y, 15 * pulse, 0, Math.PI * 2);
                X.fillStyle = `rgba(${c.color[0]},${c.color[1]},${c.color[2]},0.8)`;
                X.fill();

                // Sanskrit name
                X.font = '14px "Noto Serif Devanagari", serif';
                X.fillStyle = `rgba(${c.color[0]},${c.color[1]},${c.color[2]},0.7)`;
                X.textAlign = 'left';
                X.fillText(c.name, cx + 100, y + 5);
            });

            // Kundalini energy rising
            for (let i = 0; i < 50; i++) {
                const progress = ((t * 0.002 + r(i) * 5) % 5) / 5;
                const y = H * 0.9 - progress * H * 0.85;
                const sway = Math.sin(progress * Math.PI * 6 + t * 0.002) * 20;

                X.beginPath();
                X.arc(cx + sway, y, 2, 0, Math.PI * 2);
                const idx = Math.floor(progress * 7);
                const c = chakras[Math.min(idx, 6)];
                X.fillStyle = `rgba(${c.color[0]},${c.color[1]},${c.color[2]},${0.5 * (1 - progress)})`;
                X.fill();
            }

            vignette();
        }

        // ===== SRI YANTRA - Sacred geometry =====
        function yantra() {
            X.fillStyle = '#0a0508';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const size = Math.min(W, H) * 0.4;

            // Outer glow
            const outerGlow = X.createRadialGradient(cx, cy, 0, cx, cy, size * 1.2);
            outerGlow.addColorStop(0, 'rgba(212,175,55,0.15)');
            outerGlow.addColorStop(0.5, 'rgba(180,140,40,0.05)');
            outerGlow.addColorStop(1, 'transparent');
            X.fillStyle = outerGlow;
            X.beginPath();
            X.arc(cx, cy, size * 1.2, 0, Math.PI * 2);
            X.fill();

            // Bhupura (outer square)
            X.strokeStyle = 'rgba(212,175,55,0.4)';
            X.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
                const s = size * (1.1 - i * 0.05);
                X.strokeRect(cx - s, cy - s, s * 2, s * 2);
            }

            // Lotus petals (16 outer, 8 inner)
            X.strokeStyle = 'rgba(212,175,55,0.3)';
            X.lineWidth = 1;

            // Outer 16 petals
            for (let i = 0; i < 16; i++) {
                const angle = (i / 16) * Math.PI * 2 + t * 0.0001;
                X.save();
                X.translate(cx, cy);
                X.rotate(angle);
                X.beginPath();
                X.ellipse(size * 0.85, 0, size * 0.12, size * 0.04, 0, 0, Math.PI * 2);
                X.stroke();
                X.restore();
            }

            // Inner 8 petals
            for (let i = 0; i < 8; i++) {
                const angle = (i / 8) * Math.PI * 2 - t * 0.0001;
                X.save();
                X.translate(cx, cy);
                X.rotate(angle);
                X.beginPath();
                X.ellipse(size * 0.7, 0, size * 0.1, size * 0.035, 0, 0, Math.PI * 2);
                X.stroke();
                X.restore();
            }

            // 9 interlocking triangles (simplified)
            X.strokeStyle = 'rgba(212,175,55,0.5)';
            X.lineWidth = 1.5;

            // 4 upward triangles (Shiva)
            for (let i = 0; i < 4; i++) {
                const s = size * (0.6 - i * 0.1);
                const yOff = i * size * 0.08;
                X.beginPath();
                X.moveTo(cx, cy - s + yOff);
                X.lineTo(cx - s * 0.866, cy + s * 0.5 + yOff);
                X.lineTo(cx + s * 0.866, cy + s * 0.5 + yOff);
                X.closePath();
                X.stroke();
            }

            // 5 downward triangles (Shakti)
            for (let i = 0; i < 5; i++) {
                const s = size * (0.55 - i * 0.08);
                const yOff = -i * size * 0.06;
                X.beginPath();
                X.moveTo(cx, cy + s + yOff);
                X.lineTo(cx - s * 0.866, cy - s * 0.5 + yOff);
                X.lineTo(cx + s * 0.866, cy - s * 0.5 + yOff);
                X.closePath();
                X.stroke();
            }

            // Central bindu
            const bindu = X.createRadialGradient(cx, cy, 0, cx, cy, 15);
            bindu.addColorStop(0, 'rgba(255,50,50,0.8)');
            bindu.addColorStop(0.5, 'rgba(255,100,50,0.4)');
            bindu.addColorStop(1, 'transparent');
            X.fillStyle = bindu;
            X.beginPath();
            X.arc(cx, cy, 15, 0, Math.PI * 2);
            X.fill();

            particles(60, 'rgba(212,175,55,');
            vignette();
        }

        // ===== COSMIC OCEAN - Kshira Sagara =====
        function samudra() {
            const sky = X.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#0a1520');
            sky.addColorStop(0.4, '#102030');
            sky.addColorStop(1, '#081018');
            X.fillStyle = sky;
            X.fillRect(0, 0, W, H);

            // Churning of the ocean (Samudra Manthan)
            const cx = W / 2, cy = H * 0.5;

            // Ocean waves
            for (let wave = 0; wave < 8; wave++) {
                const baseY = H * 0.5 + wave * 30;
                X.beginPath();
                X.moveTo(0, baseY);
                for (let x = 0; x <= W; x += 10) {
                    const y = baseY + Math.sin(x * 0.01 + t * 0.002 + wave) * 20 + Math.sin(x * 0.02 + t * 0.003) * 10;
                    X.lineTo(x, y);
                }
                X.lineTo(W, H);
                X.lineTo(0, H);

                const waveGrad = X.createLinearGradient(0, baseY, 0, H);
                waveGrad.addColorStop(0, `rgba(100,150,200,${0.15 - wave * 0.015})`);
                waveGrad.addColorStop(1, 'rgba(30,60,100,0.3)');
                X.fillStyle = waveGrad;
                X.fill();
            }

            // Mount Mandara (churning rod)
            X.fillStyle = 'rgba(80,60,40,0.8)';
            X.fillRect(cx - 15, H * 0.2, 30, H * 0.6);

            // Vasuki (serpent rope) wrapped around
            X.strokeStyle = 'rgba(100,150,100,0.6)';
            X.lineWidth = 8;
            for (let i = 0; i < 10; i++) {
                const y = H * 0.25 + i * H * 0.05;
                const offset = Math.sin(t * 0.003 + i) * 30;
                X.beginPath();
                X.arc(cx + offset, y, 20, 0, Math.PI * 2);
                X.stroke();
            }

            // Emerging treasures (glowing orbs)
            for (let i = 0; i < 5; i++) {
                const angle = (i / 5) * Math.PI + t * 0.0005;
                const x = cx + Math.cos(angle) * 150;
                const y = cy - 50 + Math.sin(t * 0.002 + i) * 20;

                const treasureGlow = X.createRadialGradient(x, y, 0, x, y, 30);
                const hue = [45, 180, 320, 60, 280][i];
                treasureGlow.addColorStop(0, `hsla(${hue}, 80%, 60%, 0.6)`);
                treasureGlow.addColorStop(0.5, `hsla(${hue}, 70%, 50%, 0.2)`);
                treasureGlow.addColorStop(1, 'transparent');
                X.fillStyle = treasureGlow;
                X.beginPath();
                X.arc(x, y, 30, 0, Math.PI * 2);
                X.fill();
            }

            particles(100, 'rgba(150,200,255,');
            vignette();
        }

        // ===== KALPA - Cosmic time cycles =====
        function kalpa() {
            X.fillStyle = '#050308';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;

            // Multiple time wheels (Yugas within Kalpas)
            const wheels = [
                { r: 250, segments: 4, names: ['à¤•à¥ƒà¤¤', 'à¤¤à¥à¤°à¥‡à¤¤à¤¾', 'à¤¦à¥à¤µà¤¾à¤ªà¤°', 'à¤•à¤²à¤¿'], speed: 0.0001 },
                { r: 180, segments: 12, speed: 0.0003 },
                { r: 120, segments: 24, speed: 0.0005 },
                { r: 70, segments: 60, speed: 0.001 }
            ];

            wheels.forEach((wheel, wi) => {
                const rot = t * wheel.speed;

                // Wheel rim
                X.strokeStyle = `rgba(212,175,55,${0.3 - wi * 0.05})`;
                X.lineWidth = 2;
                X.beginPath();
                X.arc(cx, cy, wheel.r, 0, Math.PI * 2);
                X.stroke();

                // Segments
                for (let i = 0; i < wheel.segments; i++) {
                    const angle = (i / wheel.segments) * Math.PI * 2 + rot;
                    const nextAngle = ((i + 1) / wheel.segments) * Math.PI * 2 + rot;

                    // Spoke
                    X.beginPath();
                    X.moveTo(cx, cy);
                    X.lineTo(cx + Math.cos(angle) * wheel.r, cy + Math.sin(angle) * wheel.r);
                    X.strokeStyle = `rgba(212,175,55,${0.15 - wi * 0.02})`;
                    X.stroke();

                    // Segment fill (alternating)
                    if (i % 2 === 0) {
                        X.beginPath();
                        X.moveTo(cx, cy);
                        X.arc(cx, cy, wheel.r, angle, nextAngle);
                        X.fillStyle = `rgba(212,175,55,${0.05 - wi * 0.01})`;
                        X.fill();
                    }

                    // Yuga names on outer wheel
                    if (wi === 0 && wheel.names) {
                        const midAngle = (angle + nextAngle) / 2;
                        const tx = cx + Math.cos(midAngle) * (wheel.r - 30);
                        const ty = cy + Math.sin(midAngle) * (wheel.r - 30);
                        X.font = '12px "Noto Serif Devanagari", serif';
                        X.fillStyle = 'rgba(212,175,55,0.6)';
                        X.textAlign = 'center';
                        X.fillText(wheel.names[i], tx, ty + 4);
                    }
                }
            });

            // Center - Brahma
            const brahmaGlow = X.createRadialGradient(cx, cy, 0, cx, cy, 40);
            brahmaGlow.addColorStop(0, 'rgba(255,200,100,0.6)');
            brahmaGlow.addColorStop(0.5, 'rgba(212,175,55,0.2)');
            brahmaGlow.addColorStop(1, 'transparent');
            X.fillStyle = brahmaGlow;
            X.beginPath();
            X.arc(cx, cy, 40, 0, Math.PI * 2);
            X.fill();

            // Central Om
            X.font = '24px "Noto Serif Devanagari", serif';
            X.fillStyle = 'rgba(255,220,150,0.8)';
            X.textAlign = 'center';
            X.textBaseline = 'middle';
            X.fillText('à¥', cx, cy);

            particles(80, 'rgba(212,175,55,');
            vignette();
        }

        // ===== HIRANYAGARBHA - The Golden Cosmic Egg =====
        function hiranyagarbha() {
            X.fillStyle = '#030305';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const eggW = Math.min(W, H) * 0.35;
            const eggH = eggW * 1.3;

            // Primordial waters
            for (let i = 0; i < 100; i++) {
                const x = r(i) * W;
                const y = r(i + 100) * H;
                const wave = Math.sin(x * 0.01 + t * 0.001) * 20;

                X.beginPath();
                X.arc(x, y + wave, r(i + 200) * 2 + 0.5, 0, Math.PI * 2);
                X.fillStyle = `rgba(50,80,120,${r(i + 300) * 0.2})`;
                X.fill();
            }

            // Outer cosmic glow
            const cosmicGlow = X.createRadialGradient(cx, cy, eggW * 0.5, cx, cy, eggW * 2);
            cosmicGlow.addColorStop(0, 'rgba(255,200,100,0.2)');
            cosmicGlow.addColorStop(0.3, 'rgba(255,180,80,0.1)');
            cosmicGlow.addColorStop(0.6, 'rgba(212,175,55,0.05)');
            cosmicGlow.addColorStop(1, 'transparent');
            X.fillStyle = cosmicGlow;
            X.beginPath();
            X.arc(cx, cy, eggW * 2, 0, Math.PI * 2);
            X.fill();

            // The Golden Egg
            const pulse = 1 + Math.sin(t * 0.001) * 0.02;
            const eggGrad = X.createRadialGradient(cx - eggW * 0.2, cy - eggH * 0.2, 0, cx, cy, eggW * 1.2);
            eggGrad.addColorStop(0, '#ffd700');
            eggGrad.addColorStop(0.3, '#daa520');
            eggGrad.addColorStop(0.6, '#b8860b');
            eggGrad.addColorStop(0.8, '#8b6914');
            eggGrad.addColorStop(1, '#5c4a0a');

            X.beginPath();
            X.ellipse(cx, cy, eggW * pulse, eggH * pulse, 0, 0, Math.PI * 2);
            X.fillStyle = eggGrad;
            X.fill();

            // Inner light (Brahma within)
            const innerLight = X.createRadialGradient(cx, cy, 0, cx, cy, eggW * 0.8);
            innerLight.addColorStop(0, 'rgba(255,255,200,0.4)');
            innerLight.addColorStop(0.3, 'rgba(255,240,150,0.2)');
            innerLight.addColorStop(0.6, 'rgba(255,220,100,0.1)');
            innerLight.addColorStop(1, 'transparent');
            X.fillStyle = innerLight;
            X.beginPath();
            X.ellipse(cx, cy, eggW * 0.8, eggH * 0.8, 0, 0, Math.PI * 2);
            X.fill();

            // Highlight
            X.beginPath();
            X.ellipse(cx - eggW * 0.25, cy - eggH * 0.3, eggW * 0.15, eggH * 0.1, -0.5, 0, Math.PI * 2);
            X.fillStyle = 'rgba(255,255,255,0.3)';
            X.fill();

            // Radiating creation energy
            for (let i = 0; i < 12; i++) {
                const angle = (i / 12) * Math.PI * 2 + t * 0.0002;
                const rayLen = eggW * 1.5 + Math.sin(t * 0.002 + i) * 30;

                X.beginPath();
                X.moveTo(cx + Math.cos(angle) * eggW, cy + Math.sin(angle) * eggH);
                X.lineTo(cx + Math.cos(angle) * rayLen, cy + Math.sin(angle) * rayLen * 0.8);
                X.strokeStyle = `rgba(255,200,100,${0.15 + Math.sin(t * 0.003 + i) * 0.05})`;
                X.lineWidth = 2;
                X.stroke();
            }

            particles(100, 'rgba(255,200,100,');
            vignette();
        }

        // ===== HELPERS =====
        function particles(count, colorBase) {
            for (let i = 0; i < count; i++) {
                const x = r(i + 2000) * W;
                const y = (r(i + 2100) * H + t * 0.008 * r(i + 2200)) % H;
                const size = r(i + 2300) * 1.5 + 0.3;
                const opacity = r(i + 2400) * 0.35 + 0.1;
                const twinkle = Math.sin(t * 0.002 + i) * 0.2 + 0.8;

                X.beginPath();
                X.arc(x, y, size, 0, Math.PI * 2);
                X.fillStyle = colorBase + (opacity * twinkle) + ')';
                X.fill();
            }
        }

        function vignette() {
            const v = X.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.7);
            v.addColorStop(0, 'transparent');
            v.addColorStop(1, 'rgba(0,0,0,0.55)');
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
                case 'meru': meru(); break;
                case 'lokas': lokas(); break;
                case 'shesha': shesha(); break;
                case 'chakra': chakra(); break;
                case 'yantra': yantra(); break;
                case 'samudra': samudra(); break;
                case 'kalpa': kalpa(); break;
                case 'hiranyagarbha': hiranyagarbha(); break;
            }
            requestAnimationFrame(loop);
        }

        loop();

