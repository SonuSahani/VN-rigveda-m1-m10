/*
This file: JS for the dimensional-wallpapers scene. What this code does: This JS file runs the Dimensional Wallpapers scene. It draws abstract dimensional visuals like fractal, tesseract, hypercube, multiverse, recursive, void, singularity, and metaverse modes. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching dimensional-wallpapers.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('dimensional-wallpapers', target)
*/

const C = document.getElementById('canvas');
        const X = C.getContext('2d');
        let W, H, t = 0, mode = 'fractal';
        const R = []; for (let i = 0; i < 5000; i++) R.push(Math.random());
        const r = i => R[Math.abs(i) % R.length];

        function resize() { W = C.width = innerWidth; H = C.height = innerHeight; }
        resize(); addEventListener('resize', resize);

        // ===== FRACTAL INFINITY - Mandelbrot-inspired recursive patterns =====
        function fractal() {
            X.fillStyle = '#030108';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const maxR = Math.min(W, H) * 0.45;

            // Fractal spiral arms
            for (let arm = 0; arm < 5; arm++) {
                const baseAngle = (arm / 5) * Math.PI * 2 + t * 0.0002;

                for (let i = 0; i < 150; i++) {
                    const progress = i / 150;
                    const spiralR = progress * maxR;
                    const angle = baseAngle + progress * Math.PI * 4 + Math.sin(progress * 10 + t * 0.001) * 0.3;
                    const x = cx + Math.cos(angle) * spiralR;
                    const y = cy + Math.sin(angle) * spiralR;
                    const size = (1 - progress) * 8 + 2;

                    // Fractal branching at each point
                    for (let branch = 0; branch < 3; branch++) {
                        const branchAngle = angle + (branch - 1) * 0.5;
                        const branchLen = size * 3;
                        const bx = x + Math.cos(branchAngle) * branchLen;
                        const by = y + Math.sin(branchAngle) * branchLen;

                        X.beginPath();
                        X.arc(bx, by, size * 0.3, 0, Math.PI * 2);
                        const hue = 260 + progress * 60;
                        X.fillStyle = `hsla(${hue}, 70%, 60%, ${0.3 * (1 - progress)})`;
                        X.fill();
                    }

                    X.beginPath();
                    X.arc(x, y, size, 0, Math.PI * 2);
                    const hue = 260 + progress * 60;
                    X.fillStyle = `hsla(${hue}, 80%, 50%, ${0.5 * (1 - progress)})`;
                    X.fill();
                }
            }

            // Central singularity
            const glow = X.createRadialGradient(cx, cy, 0, cx, cy, 100);
            glow.addColorStop(0, 'rgba(200,150,255,0.8)');
            glow.addColorStop(0.3, 'rgba(150,100,255,0.4)');
            glow.addColorStop(0.6, 'rgba(100,50,200,0.15)');
            glow.addColorStop(1, 'transparent');
            X.fillStyle = glow;
            X.beginPath();
            X.arc(cx, cy, 100, 0, Math.PI * 2);
            X.fill();

            // Recursive circles fading into infinity
            for (let ring = 0; ring < 20; ring++) {
                const radius = 50 + ring * 30;
                const rot = t * 0.0001 * (ring % 2 === 0 ? 1 : -1);

                X.strokeStyle = `rgba(150,100,255,${0.2 - ring * 0.008})`;
                X.lineWidth = 1;
                X.beginPath();
                X.arc(cx, cy, radius, rot, rot + Math.PI * 2);
                X.stroke();

                // Points on ring
                const points = 6 + ring;
                for (let p = 0; p < points; p++) {
                    const angle = (p / points) * Math.PI * 2 + rot;
                    const px = cx + Math.cos(angle) * radius;
                    const py = cy + Math.sin(angle) * radius;
                    X.beginPath();
                    X.arc(px, py, 2, 0, Math.PI * 2);
                    X.fillStyle = `rgba(200,150,255,${0.3 - ring * 0.01})`;
                    X.fill();
                }
            }

            vignette();
        }

        // ===== 4D TESSERACT - Rotating hypercube projection =====
        function tesseract() {
            X.fillStyle = '#020208';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const size = Math.min(W, H) * 0.2;

            // 4D rotation angles
            const angleXY = t * 0.001;
            const angleZW = t * 0.0007;

            // 16 vertices of tesseract in 4D
            const vertices4D = [];
            for (let i = 0; i < 16; i++) {
                vertices4D.push([
                    (i & 1 ? 1 : -1),
                    (i & 2 ? 1 : -1),
                    (i & 4 ? 1 : -1),
                    (i & 8 ? 1 : -1)
                ]);
            }

            // Project to 3D then 2D
            const projected = vertices4D.map(v => {
                // Rotate in XY plane
                let x = v[0] * Math.cos(angleXY) - v[1] * Math.sin(angleXY);
                let y = v[0] * Math.sin(angleXY) + v[1] * Math.cos(angleXY);
                let z = v[2];
                let w = v[3];

                // Rotate in ZW plane
                const z2 = z * Math.cos(angleZW) - w * Math.sin(angleZW);
                const w2 = z * Math.sin(angleZW) + w * Math.cos(angleZW);

                // Perspective projection from 4D to 3D
                const dist4D = 3;
                const scale4D = dist4D / (dist4D - w2);
                x *= scale4D;
                y *= scale4D;
                const z3D = z2 * scale4D;

                // Perspective projection from 3D to 2D
                const dist3D = 4;
                const scale3D = dist3D / (dist3D - z3D);

                return {
                    x: cx + x * size * scale3D,
                    y: cy + y * size * scale3D,
                    depth: z3D + w2,
                    scale: scale3D * scale4D
                };
            });

            // Draw edges (connect vertices that differ in exactly one coordinate)
            X.lineWidth = 1;
            for (let i = 0; i < 16; i++) {
                for (let j = i + 1; j < 16; j++) {
                    const diff = i ^ j;
                    // Check if exactly one bit differs (power of 2)
                    if ((diff & (diff - 1)) === 0) {
                        const depth = (projected[i].depth + projected[j].depth) / 2;
                        const opacity = 0.3 + depth * 0.1;
                        X.strokeStyle = `rgba(100,150,255,${Math.max(0.05, Math.min(0.5, opacity))})`;
                        X.beginPath();
                        X.moveTo(projected[i].x, projected[i].y);
                        X.lineTo(projected[j].x, projected[j].y);
                        X.stroke();
                    }
                }
            }

            // Draw vertices
            projected.forEach((p, i) => {
                const glow = X.createRadialGradient(p.x, p.y, 0, p.x, p.y, 15 * p.scale);
                glow.addColorStop(0, `rgba(150,200,255,${0.5 * p.scale})`);
                glow.addColorStop(0.5, `rgba(100,150,255,${0.2 * p.scale})`);
                glow.addColorStop(1, 'transparent');
                X.fillStyle = glow;
                X.beginPath();
                X.arc(p.x, p.y, 15 * p.scale, 0, Math.PI * 2);
                X.fill();

                X.beginPath();
                X.arc(p.x, p.y, 3 * p.scale, 0, Math.PI * 2);
                X.fillStyle = `rgba(200,230,255,${0.8 * p.scale})`;
                X.fill();
            });

            // Dimensional particles
            particles(80, 'rgba(100,150,255,');

            vignette();
        }

        // ===== 5D HYPERCUBE - Even more complex geometry =====
        function hypercube() {
            X.fillStyle = '#050310';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const size = Math.min(W, H) * 0.15;

            // Multiple nested cubes representing dimensions
            for (let dim = 0; dim < 5; dim++) {
                const scale = 1 + dim * 0.4;
                const rot = t * 0.0005 * (dim + 1) * (dim % 2 === 0 ? 1 : -1);
                const hue = 280 - dim * 20;

                X.strokeStyle = `hsla(${hue}, 70%, 60%, ${0.3 - dim * 0.04})`;
                X.lineWidth = 2 - dim * 0.3;

                // Draw cube edges
                const points = [];
                for (let i = 0; i < 8; i++) {
                    const x = (i & 1 ? 1 : -1) * size * scale;
                    const y = (i & 2 ? 1 : -1) * size * scale;
                    const z = (i & 4 ? 1 : -1) * size * scale;

                    // Rotate
                    const x2 = x * Math.cos(rot) - z * Math.sin(rot);
                    const z2 = x * Math.sin(rot) + z * Math.cos(rot);
                    const y2 = y * Math.cos(rot * 0.7) - z2 * Math.sin(rot * 0.7);
                    const z3 = y * Math.sin(rot * 0.7) + z2 * Math.cos(rot * 0.7);

                    const perspective = 3 / (3 - z3 / size);
                    points.push({
                        x: cx + x2 * perspective,
                        y: cy + y2 * perspective
                    });
                }

                // Connect edges
                const edges = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
                edges.forEach(([a, b]) => {
                    X.beginPath();
                    X.moveTo(points[a].x, points[a].y);
                    X.lineTo(points[b].x, points[b].y);
                    X.stroke();
                });
            }

            // Energy streams between dimensions
            for (let i = 0; i < 20; i++) {
                const angle = (i / 20) * Math.PI * 2 + t * 0.0003;
                const r1 = size * 1.2;
                const r2 = size * 2.5;

                X.beginPath();
                X.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
                X.lineTo(cx + Math.cos(angle + 0.1) * r2, cy + Math.sin(angle + 0.1) * r2);
                X.strokeStyle = `rgba(200,100,255,${0.1 + Math.sin(t * 0.002 + i) * 0.05})`;
                X.lineWidth = 1;
                X.stroke();
            }

            particles(100, 'rgba(180,120,255,');
            vignette();
        }

        // ===== MULTIVERSE - Multiple bubble universes =====
        function multiverse() {
            X.fillStyle = '#020205';
            X.fillRect(0, 0, W, H);

            // Universe bubbles
            const universes = [];
            for (let i = 0; i < 15; i++) {
                universes.push({
                    x: r(i) * W,
                    y: r(i + 100) * H,
                    radius: 50 + r(i + 200) * 100,
                    hue: r(i + 300) * 360,
                    phase: r(i + 400) * Math.PI * 2
                });
            }

            // Draw universe bubbles
            universes.forEach((u, i) => {
                const pulse = 1 + Math.sin(t * 0.001 + u.phase) * 0.1;
                const radius = u.radius * pulse;

                // Outer membrane
                const membrane = X.createRadialGradient(u.x, u.y, radius * 0.8, u.x, u.y, radius);
                membrane.addColorStop(0, 'transparent');
                membrane.addColorStop(0.7, `hsla(${u.hue}, 60%, 40%, 0.1)`);
                membrane.addColorStop(1, `hsla(${u.hue}, 70%, 50%, 0.3)`);
                X.fillStyle = membrane;
                X.beginPath();
                X.arc(u.x, u.y, radius, 0, Math.PI * 2);
                X.fill();

                // Inner glow
                const inner = X.createRadialGradient(u.x, u.y, 0, u.x, u.y, radius * 0.6);
                inner.addColorStop(0, `hsla(${u.hue}, 80%, 60%, 0.2)`);
                inner.addColorStop(0.5, `hsla(${u.hue}, 70%, 50%, 0.08)`);
                inner.addColorStop(1, 'transparent');
                X.fillStyle = inner;
                X.beginPath();
                X.arc(u.x, u.y, radius * 0.6, 0, Math.PI * 2);
                X.fill();

                // Stars inside universe
                for (let s = 0; s < 20; s++) {
                    const angle = r(i * 100 + s) * Math.PI * 2;
                    const dist = r(i * 100 + s + 50) * radius * 0.7;
                    const sx = u.x + Math.cos(angle) * dist;
                    const sy = u.y + Math.sin(angle) * dist;
                    X.beginPath();
                    X.arc(sx, sy, 1, 0, Math.PI * 2);
                    X.fillStyle = `hsla(${u.hue + 30}, 50%, 80%, 0.5)`;
                    X.fill();
                }
            });

            // Quantum connections between universes
            X.strokeStyle = 'rgba(150,100,255,0.05)';
            X.lineWidth = 1;
            for (let i = 0; i < universes.length; i++) {
                for (let j = i + 1; j < universes.length; j++) {
                    if (r(i * 20 + j) > 0.7) {
                        X.beginPath();
                        X.moveTo(universes[i].x, universes[i].y);
                        X.lineTo(universes[j].x, universes[j].y);
                        X.stroke();
                    }
                }
            }

            particles(150, 'rgba(200,180,255,');
            vignette();
        }

        // ===== RECURSIVE REALITY - Infinite zoom effect =====
        function recursive() {
            X.fillStyle = '#030308';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const zoom = 1 + (t * 0.001) % 3;

            // Recursive squares
            for (let layer = 0; layer < 15; layer++) {
                const scale = Math.pow(1.3, layer) / zoom;
                const rot = t * 0.0002 * (layer + 1);
                const size = 30 * scale;

                if (size > 5 && size < Math.max(W, H)) {
                    X.save();
                    X.translate(cx, cy);
                    X.rotate(rot);

                    X.strokeStyle = `rgba(100,200,255,${0.3 / (layer * 0.3 + 1)})`;
                    X.lineWidth = 1;
                    X.strokeRect(-size / 2, -size / 2, size, size);

                    // Corner details
                    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
                    corners.forEach(([dx, dy]) => {
                        X.beginPath();
                        X.arc(dx * size / 2, dy * size / 2, 3, 0, Math.PI * 2);
                        X.fillStyle = `rgba(150,220,255,${0.4 / (layer * 0.2 + 1)})`;
                        X.fill();
                    });

                    X.restore();
                }
            }

            // Recursive triangles
            function drawTriangle(x, y, size, depth, rot) {
                if (depth > 6 || size < 5) return;

                X.save();
                X.translate(x, y);
                X.rotate(rot);

                X.strokeStyle = `rgba(255,150,200,${0.2 / (depth * 0.3 + 1)})`;
                X.beginPath();
                X.moveTo(0, -size);
                X.lineTo(-size * 0.866, size * 0.5);
                X.lineTo(size * 0.866, size * 0.5);
                X.closePath();
                X.stroke();

                X.restore();

                // Recursive call
                const newSize = size * 0.5;
                drawTriangle(x, y - size * 0.3, newSize, depth + 1, rot + t * 0.0001);
            }

            drawTriangle(cx, cy, Math.min(W, H) * 0.3, 0, t * 0.0002);

            particles(80, 'rgba(150,200,255,');
            vignette();
        }

        // ===== VOID BETWEEN - The space between dimensions =====
        function voidBetween() {
            X.fillStyle = '#000';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;

            // Void rifts
            for (let rift = 0; rift < 5; rift++) {
                X.beginPath();
                const startX = W * r(rift);
                const startY = H * r(rift + 10);

                X.moveTo(startX, startY);
                for (let i = 0; i < 50; i++) {
                    const progress = i / 50;
                    const sway = Math.sin(progress * Math.PI * 4 + t * 0.001 + rift) * 50;
                    const x = startX + (cx - startX) * progress + sway;
                    const y = startY + (cy - startY) * progress;
                    X.lineTo(x, y);
                }

                X.strokeStyle = `rgba(100,50,150,${0.2 + r(rift + 20) * 0.1})`;
                X.lineWidth = 20 + r(rift + 30) * 30;
                X.lineCap = 'round';
                X.stroke();
            }

            // Central void
            const voidGrad = X.createRadialGradient(cx, cy, 0, cx, cy, 200);
            voidGrad.addColorStop(0, 'rgba(0,0,0,1)');
            voidGrad.addColorStop(0.5, 'rgba(20,10,40,0.8)');
            voidGrad.addColorStop(0.8, 'rgba(50,20,80,0.3)');
            voidGrad.addColorStop(1, 'transparent');
            X.fillStyle = voidGrad;
            X.beginPath();
            X.arc(cx, cy, 200, 0, Math.PI * 2);
            X.fill();

            // Reality fragments being pulled in
            for (let i = 0; i < 60; i++) {
                const angle = r(i) * Math.PI * 2 + t * 0.0005;
                const dist = 100 + r(i + 100) * 300 - (t * 0.02 + r(i + 200) * 100) % 300;
                const x = cx + Math.cos(angle) * dist;
                const y = cy + Math.sin(angle) * dist;
                const size = 2 + r(i + 300) * 3;

                X.beginPath();
                X.arc(x, y, size, 0, Math.PI * 2);
                X.fillStyle = `rgba(150,100,200,${0.5 * (dist / 400)})`;
                X.fill();
            }

            vignette();
        }

        // ===== SINGULARITY - Event horizon =====
        function singularity() {
            X.fillStyle = '#000';
            X.fillRect(0, 0, W, H);

            const cx = W / 2, cy = H / 2;
            const eventHorizon = Math.min(W, H) * 0.15;

            // Accretion disk
            for (let ring = 0; ring < 30; ring++) {
                const radius = eventHorizon + ring * 8;
                const brightness = 1 - ring / 30;
                const hue = 30 - ring;

                for (let i = 0; i < 100; i++) {
                    const angle = (i / 100) * Math.PI * 2 + t * 0.001 * (1 + ring * 0.1);
                    const wobble = Math.sin(angle * 3 + t * 0.002) * 5;
                    const x = cx + Math.cos(angle) * (radius + wobble);
                    const y = cy + Math.sin(angle) * (radius + wobble) * 0.3;

                    X.beginPath();
                    X.arc(x, y, 2, 0, Math.PI * 2);
                    X.fillStyle = `hsla(${hue}, 100%, ${50 + brightness * 30}%, ${brightness * 0.4})`;
                    X.fill();
                }
            }

            // Event horizon (pure black)
            X.fillStyle = '#000';
            X.beginPath();
            X.arc(cx, cy, eventHorizon, 0, Math.PI * 2);
            X.fill();

            // Photon ring
            X.strokeStyle = 'rgba(255,200,100,0.8)';
            X.lineWidth = 3;
            X.beginPath();
            X.arc(cx, cy, eventHorizon, 0, Math.PI * 2);
            X.stroke();

            // Light bending around singularity
            for (let i = 0; i < 20; i++) {
                const startAngle = (i / 20) * Math.PI * 2;
                X.beginPath();
                for (let j = 0; j < 50; j++) {
                    const progress = j / 50;
                    const angle = startAngle + progress * Math.PI * 0.5;
                    const radius = eventHorizon * 1.5 + progress * 200;
                    const x = cx + Math.cos(angle) * radius;
                    const y = cy + Math.sin(angle) * radius * 0.3;
                    if (j === 0) X.moveTo(x, y);
                    else X.lineTo(x, y);
                }
                X.strokeStyle = `rgba(255,150,50,${0.1 - i * 0.004})`;
                X.lineWidth = 1;
                X.stroke();
            }

            vignette();
        }

        // ===== METAVERSE GRID - Digital reality mesh =====
        function metaverse() {
            X.fillStyle = '#050510';
            X.fillRect(0, 0, W, H);

            const gridSize = 40;
            const perspective = H * 0.4;
            const horizon = H * 0.5;

            // Ground grid
            X.strokeStyle = 'rgba(0,200,255,0.15)';
            X.lineWidth = 1;

            // Horizontal lines
            for (let i = 0; i < 20; i++) {
                const z = i * 50 + (t * 0.5) % 50;
                const y = horizon + perspective / (z / 100 + 1);
                const spread = W * (z / 100 + 0.5);

                X.beginPath();
                X.moveTo(W / 2 - spread, y);
                X.lineTo(W / 2 + spread, y);
                X.stroke();
            }

            // Vertical lines
            for (let i = -15; i <= 15; i++) {
                X.beginPath();
                X.moveTo(W / 2 + i * 5, horizon);
                X.lineTo(W / 2 + i * gridSize * 3, H);
                X.stroke();
            }

            // Floating data nodes
            for (let i = 0; i < 30; i++) {
                const x = r(i) * W;
                const y = r(i + 100) * H * 0.6 + H * 0.2;
                const pulse = Math.sin(t * 0.003 + i) * 0.3 + 0.7;

                const nodeGlow = X.createRadialGradient(x, y, 0, x, y, 30);
                nodeGlow.addColorStop(0, `rgba(0,200,255,${0.4 * pulse})`);
                nodeGlow.addColorStop(0.5, `rgba(0,150,255,${0.15 * pulse})`);
                nodeGlow.addColorStop(1, 'transparent');
                X.fillStyle = nodeGlow;
                X.beginPath();
                X.arc(x, y, 30, 0, Math.PI * 2);
                X.fill();

                // Connection lines
                for (let j = i + 1; j < Math.min(i + 5, 30); j++) {
                    const x2 = r(j) * W;
                    const y2 = r(j + 100) * H * 0.6 + H * 0.2;
                    const dist = Math.hypot(x - x2, y - y2);
                    if (dist < 200) {
                        X.beginPath();
                        X.moveTo(x, y);
                        X.lineTo(x2, y2);
                        X.strokeStyle = `rgba(0,200,255,${0.1 * (1 - dist / 200)})`;
                        X.stroke();
                    }
                }
            }

            // Digital rain effect
            for (let i = 0; i < 50; i++) {
                const x = r(i + 500) * W;
                const y = (t * 0.5 + r(i + 600) * H) % H;
                X.fillStyle = `rgba(0,255,200,${r(i + 700) * 0.3})`;
                X.fillRect(x, y, 2, 10);
            }

            vignette();
        }

        // ===== HELPERS =====
        function particles(count, colorBase) {
            for (let i = 0; i < count; i++) {
                const x = r(i + 1000) * W;
                const y = (r(i + 1100) * H + t * 0.01 * r(i + 1200)) % H;
                const size = r(i + 1300) * 1.5 + 0.3;
                const opacity = r(i + 1400) * 0.4 + 0.1;

                X.beginPath();
                X.arc(x, y, size, 0, Math.PI * 2);
                X.fillStyle = colorBase + opacity + ')';
                X.fill();
            }
        }

        function vignette() {
            const v = X.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
            v.addColorStop(0, 'transparent');
            v.addColorStop(1, 'rgba(0,0,0,0.6)');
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
                case 'fractal': fractal(); break;
                case 'tesseract': tesseract(); break;
                case 'hypercube': hypercube(); break;
                case 'multiverse': multiverse(); break;
                case 'recursive': recursive(); break;
                case 'void': voidBetween(); break;
                case 'singularity': singularity(); break;
                case 'metaverse': metaverse(); break;
            }
            requestAnimationFrame(loop);
        }

        loop();

