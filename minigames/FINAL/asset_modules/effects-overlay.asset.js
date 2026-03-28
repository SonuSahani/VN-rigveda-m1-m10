/*
This file: JS for the effects-overlay scene. What this code does: This JS file runs the Effects Overlay scene. It toggles layered weather and divine effects like rain, lightning, fire, wind, sun, water, moon, storm, dawn, blessing, and cosmic energy. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching effects-overlay.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('effects-overlay', target)
*/

// Effect Management
        const activeEffects = new Set();
        const effectIntervals = {};

        const effectInfo = {
            rain: { name: 'Rain', deity: 'Parjanya - God of Rain' },
            lightning: { name: 'Lightning', deity: 'Indra - King of Gods' },
            fire: { name: 'Sacred Fire', deity: 'Agni - God of Fire' },
            wind: { name: 'Divine Wind', deity: 'Vayu - God of Wind' },
            sun: { name: 'Sun Rays', deity: 'Surya - Sun God' },
            water: { name: 'Cosmic Waters', deity: 'Varuna - God of Waters' },
            moon: { name: 'Moonlight', deity: 'Soma - Moon God' },
            storm: { name: 'Storm', deity: 'Maruts - Storm Gods' },
            dawn: { name: 'Dawn Light', deity: 'Ushas - Goddess of Dawn' },
            blessing: { name: 'Divine Blessing', deity: 'All Devas' },
            cosmic: { name: 'Cosmic View', deity: 'Dyaus Pita - Sky Father' },
            earthquake: { name: 'Earthquake', deity: 'Prithvi - Earth Goddess' }
        };

        function showEffectInfo(effectKey) {
            const display = document.getElementById('activeEffectDisplay');
            const info = effectInfo[effectKey];
            if (info) {
                document.getElementById('activeEffectName').textContent = info.name;
                document.getElementById('activeEffectDeity').textContent = info.deity;
                display.style.display = 'block';
            }
        }

        function hideEffectInfo() {
            document.getElementById('activeEffectDisplay').style.display = 'none';
        }

        // Rain Effect
        function createRain() {
            const container = document.getElementById('rainEffect');
            container.innerHTML = '';
            for (let i = 0; i < 150; i++) {
                const drop = document.createElement('div');
                drop.className = 'rain-drop';
                drop.style.left = Math.random() * 100 + '%';
                drop.style.animationDuration = (0.5 + Math.random() * 0.5) + 's';
                drop.style.animationDelay = Math.random() * 2 + 's';
                drop.style.height = (15 + Math.random() * 15) + 'px';
                container.appendChild(drop);
            }
        }

        function startRain() {
            createRain();
            document.getElementById('rainEffect').style.display = 'block';
            document.getElementById('rainSplash').style.display = 'block';
            activeEffects.add('rain');
            showEffectInfo('rain');
        }

        function stopRain() {
            document.getElementById('rainEffect').style.display = 'none';
            document.getElementById('rainSplash').style.display = 'none';
            activeEffects.delete('rain');
        }

        // Lightning Effect
        function triggerLightning() {
            showEffectInfo('lightning');
            const overlay = document.getElementById('lightningOverlay');
            const bolt = document.getElementById('lightningBolt');
            bolt.style.left = (20 + Math.random() * 60) + '%';
            bolt.style.transform = `rotate(${-10 + Math.random() * 20}deg)`;
            overlay.style.display = 'block';
            bolt.style.display = 'block';
            overlay.style.opacity = '0.8';
            setTimeout(() => overlay.style.opacity = '0', 50);
            setTimeout(() => overlay.style.opacity = '0.6', 100);
            setTimeout(() => overlay.style.opacity = '0', 150);
            setTimeout(() => overlay.style.opacity = '0.3', 200);
            setTimeout(() => {
                overlay.style.opacity = '0';
                overlay.style.display = 'none';
                bolt.style.display = 'none';
            }, 300);
            document.body.classList.add('thunder-shake');
            setTimeout(() => document.body.classList.remove('thunder-shake'), 500);
            setTimeout(hideEffectInfo, 1000);
        }

        // Fire Effect
        function createFire() {
            const container = document.getElementById('fireEffect');
            container.innerHTML = '';
            for (let i = 0; i < 80; i++) {
                const particle = document.createElement('div');
                particle.className = 'fire-particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDuration = (1 + Math.random() * 1.5) + 's';
                particle.style.animationDelay = Math.random() * 2 + 's';
                const hue = Math.floor(Math.random() * 30 + 10);
                particle.style.background = `radial-gradient(circle, hsl(${hue}, 100%, 70%) 0%, hsl(${hue - 10}, 100%, 50%) 50%, hsl(${hue - 20}, 100%, 30%) 100%)`;
                particle.style.width = (5 + Math.random() * 10) + 'px';
                particle.style.height = (5 + Math.random() * 10) + 'px';
                container.appendChild(particle);
            }
        }

        function startFire() {
            createFire();
            document.getElementById('fireEffect').style.display = 'block';
            document.getElementById('fireGlow').style.display = 'block';
            activeEffects.add('fire');
            showEffectInfo('fire');
        }

        function stopFire() {
            document.getElementById('fireEffect').style.display = 'none';
            document.getElementById('fireGlow').style.display = 'none';
            activeEffects.delete('fire');
        }

        // Wind Effect
        function createWind() {
            const container = document.getElementById('windEffect');
            container.innerHTML = '';
            for (let i = 0; i < 30; i++) {
                const streak = document.createElement('div');
                streak.className = 'wind-streak';
                streak.style.top = Math.random() * 100 + '%';
                streak.style.width = (100 + Math.random() * 200) + 'px';
                streak.style.animationDuration = (1 + Math.random() * 1) + 's';
                streak.style.animationDelay = Math.random() * 3 + 's';
                container.appendChild(streak);
            }
            for (let i = 0; i < 15; i++) {
                const leaf = document.createElement('div');
                leaf.className = 'wind-leaves';
                leaf.style.top = Math.random() * 80 + '%';
                leaf.style.animationDuration = (3 + Math.random() * 2) + 's';
                leaf.style.animationDelay = Math.random() * 5 + 's';
                container.appendChild(leaf);
            }
        }

        function startWind() {
            createWind();
            document.getElementById('windEffect').style.display = 'block';
            activeEffects.add('wind');
            showEffectInfo('wind');
        }

        function stopWind() {
            document.getElementById('windEffect').style.display = 'none';
            activeEffects.delete('wind');
        }

        // Sun Effect
        function createSun() {
            const container = document.getElementById('sunEffect');
            container.innerHTML = '';
            const orb = document.createElement('div');
            orb.className = 'sun-orb';
            container.appendChild(orb);
            for (let i = 0; i < 12; i++) {
                const ray = document.createElement('div');
                ray.className = 'sun-ray';
                const angle = (i / 12) * 360 - 90;
                ray.style.transform = `translateX(-50%) rotate(${angle}deg)`;
                ray.style.animationDelay = (i * 0.15) + 's';
                container.appendChild(ray);
            }
        }

        function startSun() {
            createSun();
            document.getElementById('sunEffect').style.display = 'block';
            activeEffects.add('sun');
            showEffectInfo('sun');
        }

        function stopSun() {
            document.getElementById('sunEffect').style.display = 'none';
            activeEffects.delete('sun');
        }

        // Water Effect
        function createWater() {
            const container = document.getElementById('waterEffect');
            container.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                const wave = document.createElement('div');
                wave.className = 'water-wave';
                wave.style.bottom = (i * 30) + 'px';
                wave.style.opacity = 0.4 - (i * 0.1);
                wave.style.animationDuration = (4 + i) + 's';
                wave.style.animationDelay = (i * 0.5) + 's';
                container.appendChild(wave);
            }
            for (let i = 0; i < 30; i++) {
                const bubble = document.createElement('div');
                bubble.className = 'water-bubble';
                bubble.style.left = Math.random() * 100 + '%';
                bubble.style.bottom = Math.random() * 50 + '%';
                bubble.style.width = (5 + Math.random() * 15) + 'px';
                bubble.style.height = bubble.style.width;
                bubble.style.animationDuration = (4 + Math.random() * 4) + 's';
                bubble.style.animationDelay = Math.random() * 5 + 's';
                container.appendChild(bubble);
            }
        }

        function startWater() {
            createWater();
            document.getElementById('waterEffect').style.display = 'block';
            activeEffects.add('water');
            showEffectInfo('water');
        }

        function stopWater() {
            document.getElementById('waterEffect').style.display = 'none';
            activeEffects.delete('water');
        }

        // Moon Effect
        function createMoon() {
            const container = document.getElementById('moonEffect');
            container.innerHTML = '';
            const overlay = document.createElement('div');
            overlay.className = 'moon-overlay';
            container.appendChild(overlay);
            const orb = document.createElement('div');
            orb.className = 'moon-orb';
            container.appendChild(orb);
            for (let i = 0; i < 100; i++) {
                const star = document.createElement('div');
                star.className = 'moon-star';
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 60 + '%';
                star.style.width = (2 + Math.random() * 3) + 'px';
                star.style.height = star.style.width;
                star.style.animationDuration = (1.5 + Math.random() * 2) + 's';
                star.style.animationDelay = Math.random() * 3 + 's';
                container.appendChild(star);
            }
        }

        function startMoon() {
            createMoon();
            document.getElementById('moonEffect').style.display = 'block';
            activeEffects.add('moon');
            showEffectInfo('moon');
        }

        function stopMoon() {
            document.getElementById('moonEffect').style.display = 'none';
            activeEffects.delete('moon');
        }

        // Storm Effect
        function createStorm() {
            const container = document.getElementById('stormEffect');
            container.innerHTML = '';
            const overlay = document.createElement('div');
            overlay.className = 'storm-overlay';
            container.appendChild(overlay);
            for (let i = 0; i < 5; i++) {
                const cloud = document.createElement('div');
                cloud.className = 'storm-cloud';
                cloud.style.left = (i * 20) + '%';
                cloud.style.width = (200 + Math.random() * 200) + 'px';
                cloud.style.animationDuration = (15 + Math.random() * 10) + 's';
                cloud.style.animationDelay = (i * 2) + 's';
                container.appendChild(cloud);
            }
        }

        function startStorm() {
            createStorm();
            document.getElementById('stormEffect').style.display = 'block';
            startRain();
            activeEffects.add('storm');
            showEffectInfo('storm');
            effectIntervals.storm = setInterval(() => {
                if (activeEffects.has('storm')) triggerLightning();
            }, 3000 + Math.random() * 4000);
        }

        function stopStorm() {
            document.getElementById('stormEffect').style.display = 'none';
            stopRain();
            if (effectIntervals.storm) {
                clearInterval(effectIntervals.storm);
                delete effectIntervals.storm;
            }
            activeEffects.delete('storm');
        }

        // Dawn Effect
        function createDawn() {
            const container = document.getElementById('dawnEffect');
            container.innerHTML = '';
            const gradient = document.createElement('div');
            gradient.className = 'dawn-gradient';
            container.appendChild(gradient);
            for (let i = 0; i < 8; i++) {
                const ray = document.createElement('div');
                ray.className = 'dawn-ray';
                const spread = (i - 3.5) * 15;
                ray.style.left = `calc(50% + ${spread}%)`;
                ray.style.transform = `rotate(${spread * 0.5}deg)`;
                ray.style.animationDelay = (i * 0.3) + 's';
                container.appendChild(ray);
            }
        }

        function startDawn() {
            createDawn();
            document.getElementById('dawnEffect').style.display = 'block';
            activeEffects.add('dawn');
            showEffectInfo('dawn');
        }

        function stopDawn() {
            document.getElementById('dawnEffect').style.display = 'none';
            activeEffects.delete('dawn');
        }

        // Blessing Effect
        function triggerBlessing() {
            const container = document.getElementById('blessingEffect');
            container.innerHTML = '';
            showEffectInfo('blessing');
            const light = document.createElement('div');
            light.className = 'blessing-light';
            container.appendChild(light);
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'blessing-particle';
                particle.style.left = (30 + Math.random() * 40) + '%';
                particle.style.top = (20 + Math.random() * 60) + '%';
                particle.style.animationDuration = (2 + Math.random() * 2) + 's';
                particle.style.animationDelay = (Math.random() * 2) + 's';
                container.appendChild(particle);
            }
            container.style.display = 'block';
            document.body.style.transition = 'filter 1s';
            document.body.style.filter = 'brightness(1.2) saturate(1.1)';
            setTimeout(() => {
                document.body.style.filter = '';
                container.style.display = 'none';
                hideEffectInfo();
            }, 4000);
        }

        // Cosmic Effect
        function createCosmic() {
            const container = document.getElementById('cosmicEffect');
            container.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                const nebula = document.createElement('div');
                nebula.className = 'cosmic-nebula';
                nebula.style.left = (Math.random() * 80) + '%';
                nebula.style.top = (Math.random() * 80) + '%';
                nebula.style.animationDelay = (i * 3) + 's';
                const colors = ['rgba(138, 43, 226, 0.3)', 'rgba(0, 100, 200, 0.3)', 'rgba(200, 50, 100, 0.3)'];
                nebula.style.background = `radial-gradient(ellipse at center, ${colors[i]} 0%, transparent 70%)`;
                container.appendChild(nebula);
            }
            for (let i = 0; i < 200; i++) {
                const star = document.createElement('div');
                star.className = 'cosmic-star';
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 100 + '%';
                star.style.width = (1 + Math.random() * 3) + 'px';
                star.style.height = star.style.width;
                star.style.animationDuration = (2 + Math.random() * 3) + 's';
                star.style.animationDelay = Math.random() * 3 + 's';
                container.appendChild(star);
            }
        }

        function startCosmic() {
            createCosmic();
            document.getElementById('cosmicEffect').style.display = 'block';
            activeEffects.add('cosmic');
            showEffectInfo('cosmic');
        }

        function stopCosmic() {
            document.getElementById('cosmicEffect').style.display = 'none';
            activeEffects.delete('cosmic');
        }

        // Earthquake Effect
        function triggerEarthquake() {
            showEffectInfo('earthquake');
            document.body.classList.add('earthquake-active');
            const container = document.getElementById('effectsContainer');
            for (let i = 0; i < 5; i++) {
                const crack = document.createElement('div');
                crack.className = 'earthquake-crack';
                crack.style.left = (10 + Math.random() * 80) + '%';
                crack.style.transform = `rotate(${-5 + Math.random() * 10}deg)`;
                container.appendChild(crack);
            }
            document.body.style.filter = 'sepia(0.2) brightness(0.9)';
            setTimeout(() => {
                document.body.classList.remove('earthquake-active');
                document.body.style.filter = '';
                document.querySelectorAll('.earthquake-crack').forEach(c => c.remove());
                hideEffectInfo();
            }, 2000);
        }

        // Thunder Storm Combo
        function triggerThunderCombo() {
            startStorm();
            startWind();
            let count = 0;
            const interval = setInterval(() => {
                triggerLightning();
                count++;
                if (count >= 5) clearInterval(interval);
            }, 500);
        }

        // Toggle & Control
        function toggleEffect(effect) {
            const btn = event.target.closest('.control-btn');
            if (activeEffects.has(effect)) {
                switch (effect) {
                    case 'rain': stopRain(); break;
                    case 'fire': stopFire(); break;
                    case 'wind': stopWind(); break;
                    case 'sun': stopSun(); break;
                    case 'water': stopWater(); break;
                    case 'moon': stopMoon(); break;
                    case 'storm': stopStorm(); break;
                    case 'dawn': stopDawn(); break;
                    case 'cosmic': stopCosmic(); break;
                }
                btn.classList.remove('active');
                if (activeEffects.size === 0) hideEffectInfo();
            } else {
                switch (effect) {
                    case 'rain': startRain(); break;
                    case 'fire': startFire(); break;
                    case 'wind': startWind(); break;
                    case 'sun': startSun(); break;
                    case 'water': startWater(); break;
                    case 'moon': startMoon(); break;
                    case 'storm': startStorm(); break;
                    case 'dawn': startDawn(); break;
                    case 'cosmic': startCosmic(); break;
                }
                btn.classList.add('active');
            }
        }

        function stopAllEffects() {
            stopRain(); stopFire(); stopWind(); stopSun();
            stopWater(); stopMoon(); stopStorm(); stopDawn(); stopCosmic();
            Object.keys(effectIntervals).forEach(key => {
                clearInterval(effectIntervals[key]);
                delete effectIntervals[key];
            });
            document.querySelectorAll('.control-btn').forEach(btn => btn.classList.remove('active'));
            hideEffectInfo();
            activeEffects.clear();
        }

        console.log('Divine Effects System Initialized (CSS Version)');

