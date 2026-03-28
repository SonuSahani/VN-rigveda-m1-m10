/*
This file: JS for the world-map scene. What this code does: This JS file runs the World Map scene. It draws the map, particles, node connections, realm locations, tooltips, and interactive progression states. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching world-map.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('world-map', target)
*/

const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let connections = [];
        let hoverLocation = null;

        const locations = [
            { id: 1, name: 'Mandala I', sanskrit: 'à¤ªà¥à¤°à¤¥à¤® à¤®à¤£à¥à¤¡à¤²', x: 0.2, y: 0.3, status: 'completed', desc: 'Hymns to Agni and the sacred fire rituals.' },
            { id: 2, name: 'Mandala II', sanskrit: 'à¤¦à¥à¤µà¤¿à¤¤à¥€à¤¯ à¤®à¤£à¥à¤¡à¤²', x: 0.35, y: 0.25, status: 'completed', desc: 'The family book of sage Gritsamada.' },
            { id: 3, name: 'Mandala III', sanskrit: 'à¤¤à¥ƒà¤¤à¥€à¤¯ à¤®à¤£à¥à¤¡à¤²', x: 0.5, y: 0.2, status: 'available', desc: 'Contains the sacred Gayatri Mantra.' },
            { id: 4, name: 'Mandala IV', sanskrit: 'à¤šà¤¤à¥à¤°à¥à¤¥ à¤®à¤£à¥à¤¡à¤²', x: 0.65, y: 0.25, status: 'locked', desc: 'Hymns by the sage Vamadeva.' },
            { id: 5, name: 'Mandala V', sanskrit: 'à¤ªà¤žà¥à¤šà¤® à¤®à¤£à¥à¤¡à¤²', x: 0.8, y: 0.35, status: 'locked', desc: 'The Atri family collection.' },
            { id: 6, name: 'Mandala VI', sanskrit: 'à¤·à¤·à¥à¤  à¤®à¤£à¥à¤¡à¤²', x: 0.75, y: 0.5, status: 'locked', desc: 'Hymns of Bharadvaja.' },
            { id: 7, name: 'Mandala VII', sanskrit: 'à¤¸à¤ªà¥à¤¤à¤® à¤®à¤£à¥à¤¡à¤²', x: 0.6, y: 0.6, status: 'locked', desc: 'The Vasishtha family book.' },
            { id: 8, name: 'Mandala VIII', sanskrit: 'à¤…à¤·à¥à¤Ÿà¤® à¤®à¤£à¥à¤¡à¤²', x: 0.4, y: 0.65, status: 'locked', desc: 'Contains Kanva hymns.' },
            { id: 9, name: 'Mandala IX', sanskrit: 'à¤¨à¤µà¤® à¤®à¤£à¥à¤¡à¤²', x: 0.25, y: 0.55, status: 'locked', desc: 'Dedicated entirely to Soma.' },
            { id: 10, name: 'Mandala X', sanskrit: 'à¤¦à¤¶à¤® à¤®à¤£à¥à¤¡à¤²', x: 0.5, y: 0.8, status: 'locked', desc: 'Contains the Nasadiya Sukta.' }
        ];

        // Create connections
        for (let i = 0; i < locations.length - 1; i++) {
            connections.push({ from: i, to: i + 1 });
        }

        function resize() {
            width = canvas.width = innerWidth;
            height = canvas.height = innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Particles
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * width, y: Math.random() * height,
                size: Math.random() * 1.5 + 0.5, speed: Math.random() * 0.3 + 0.1,
                opacity: Math.random() * 0.3 + 0.1
            });
        }

        function getColor(status) {
            if (status === 'completed') return '#6f6';
            if (status === 'available') return '#D4AF37';
            return '#666';
        }

        function draw() {
            ctx.fillStyle = '#0a0a12';
            ctx.fillRect(0, 0, width, height);

            // Draw particles
            particles.forEach(p => {
                p.y -= p.speed;
                if (p.y < 0) { p.y = height; p.x = Math.random() * width; }
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212,175,55,${p.opacity})`;
                ctx.fill();
            });

            // Draw connections
            connections.forEach(c => {
                const from = locations[c.from];
                const to = locations[c.to];
                const fromX = from.x * width, fromY = from.y * height;
                const toX = to.x * width, toY = to.y * height;

                ctx.beginPath();
                ctx.moveTo(fromX, fromY);
                ctx.lineTo(toX, toY);
                ctx.strokeStyle = from.status !== 'locked' && to.status !== 'locked' ? 'rgba(212,175,55,0.4)' : 'rgba(100,100,100,0.3)';
                ctx.lineWidth = 2;
                ctx.stroke();
            });

            // Draw locations
            locations.forEach((loc, i) => {
                const x = loc.x * width;
                const y = loc.y * height;
                const radius = hoverLocation === i ? 18 : 14;
                const color = getColor(loc.status);

                // Glow
                if (loc.status !== 'locked') {
                    ctx.beginPath();
                    ctx.arc(x, y, radius + 10, 0, Math.PI * 2);
                    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius + 10);
                    gradient.addColorStop(0, color + '40');
                    gradient.addColorStop(1, 'transparent');
                    ctx.fillStyle = gradient;
                    ctx.fill();
                }

                // Circle
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.fill();

                // Number
                ctx.fillStyle = loc.status === 'locked' ? '#333' : '#000';
                ctx.font = 'bold 12px Cinzel';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(loc.id, x, y);
            });

            requestAnimationFrame(draw);
        }
        draw();

        // Mouse interaction
        const tooltip = document.getElementById('tooltip');
        canvas.addEventListener('mousemove', (e) => {
            const mx = e.clientX, my = e.clientY;
            hoverLocation = null;

            locations.forEach((loc, i) => {
                const x = loc.x * width, y = loc.y * height;
                const dist = Math.hypot(mx - x, my - y);
                if (dist < 25) hoverLocation = i;
            });

            if (hoverLocation !== null) {
                const loc = locations[hoverLocation];
                document.getElementById('tooltipName').textContent = loc.name;
                document.getElementById('tooltipSanskrit').textContent = loc.sanskrit;
                document.getElementById('tooltipDesc').textContent = loc.desc;
                const statusEl = document.getElementById('tooltipStatus');
                statusEl.textContent = loc.status.toUpperCase();
                statusEl.className = 'tooltip-status ' + (loc.status === 'locked' ? 'locked' : 'unlocked');
                tooltip.style.left = (mx + 20) + 'px';
                tooltip.style.top = (my - 20) + 'px';
                tooltip.classList.add('visible');
                canvas.style.cursor = loc.status !== 'locked' ? 'pointer' : 'not-allowed';
            } else {
                tooltip.classList.remove('visible');
                canvas.style.cursor = 'default';
            }
        });

        canvas.addEventListener('click', () => {
            if (hoverLocation !== null) {
                const loc = locations[hoverLocation];
                if (loc.status !== 'locked') alert(`Starting ${loc.name}!`);
            }
        });

