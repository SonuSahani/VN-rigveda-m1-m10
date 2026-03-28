/*
This file: JS for the unlock-screens scene. What this code does: This JS file runs the Unlock Screens scene. It opens and closes the unlock overlays for mandala unlocks, deity encounters, blessings, and the cosmic map screen. When to use it: Load this when you want this exact scene behavior in the game. Use with: The matching unlock-screens.asset.css file and the manifest markup from FINAL/final_assets.js. Quick load example: FinalAssetsHub.mount('unlock-screens', target)
*/

// Deity data - all use gold monocolor
        const goldColor = '#D4AF37';
        const deities = {
            agni: {
                icon: 'icon-fire',
                name: 'AGNI',
                epithet: '"The Sacred Flame"',
                domain: 'God of Fire | Messenger of the Gods | Keeper of Sacrifice'
            },
            indra: {
                icon: 'icon-thunder',
                name: 'INDRA',
                epithet: '"King of the Devas"',
                domain: 'God of Thunder | Slayer of Vritra | Lord of Storms'
            },
            varuna: {
                icon: 'icon-water',
                name: 'VARUNA',
                epithet: '"Guardian of Cosmic Order"',
                domain: 'God of Waters | Keeper of Rta | All-Seeing One'
            },
            soma: {
                icon: 'icon-moon',
                name: 'SOMA',
                epithet: '"Lord of the Sacred Drink"',
                domain: 'God of the Moon | Giver of Immortality | Inspirer of Poetry'
            }
        };

        // Create particles
        function createParticles(containerId, color = '#D4AF37') {
            const container = document.getElementById(containerId);
            container.innerHTML = '';

            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 4 + 's';
                particle.style.animationDuration = (3 + Math.random() * 3) + 's';
                particle.style.background = color;
                particle.style.width = (2 + Math.random() * 4) + 'px';
                particle.style.height = particle.style.width;
                container.appendChild(particle);
            }
        }

        // Create blessing rays
        function createBlessingRays() {
            const container = document.getElementById('blessingRays');
            container.innerHTML = '';

            for (let i = 0; i < 12; i++) {
                const ray = document.createElement('div');
                ray.className = 'blessing-ray';
                ray.style.transform = `rotate(${i * 30}deg)`;
                ray.style.animationDelay = (i * 0.1) + 's';
                container.appendChild(ray);
            }
        }

        // Show Mandala Unlock
        function showMandalaUnlock() {
            hideAllOverlays();
            createParticles('mandalaParticles');
            const overlay = document.getElementById('mandalaUnlock');
            overlay.classList.add('active');
        }

        // Show Deity Encounter - uses gold monocolor
        function showDeityEncounter(deityId) {
            hideAllOverlays();
            const deity = deities[deityId];
            const overlay = document.getElementById('deityEncounter');

            // Update SVG icon - use gold color
            const symbolContainer = document.getElementById('deitySymbol');
            symbolContainer.innerHTML = `<svg style="fill: ${goldColor}"><use href="#${deity.icon}"/></svg>`;

            // Update text content - use gold color
            document.getElementById('deityName').textContent = deity.name;
            document.getElementById('deityName').style.color = goldColor;
            document.getElementById('deityEpithet').textContent = deity.epithet;
            document.getElementById('deityDomain').textContent = deity.domain;

            // Update glow color - use gold
            overlay.querySelector('.deity-glow').style.background =
                `radial-gradient(circle, ${goldColor}66 0%, transparent 70%)`;

            // Update silhouette color - use gold
            overlay.querySelector('.deity-silhouette').style.background =
                `linear-gradient(to top, transparent, ${goldColor}1a)`;

            // Particles use gold
            createParticles('deityParticles', goldColor);
            overlay.classList.add('active');
        }

        // Show Blessing Obtained
        function showBlessingObtained() {
            hideAllOverlays();
            createParticles('blessingParticles');
            createBlessingRays();
            const overlay = document.getElementById('blessingObtained');
            overlay.classList.add('active');
        }

        // Show Cosmic Map
        function showCosmicMap() {
            hideAllOverlays();
            const overlay = document.getElementById('cosmicMap');
            overlay.classList.add('active');
        }

        // Hide specific overlay
        function hideOverlay(id) {
            document.getElementById(id).classList.remove('active');
        }

        // Hide all overlays
        function hideAllOverlays() {
            document.querySelectorAll('.unlock-overlay').forEach(overlay => {
                overlay.classList.remove('active');
            });
        }

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hideAllOverlays();
            }
        });

        // Initial welcome message
        console.log('Rta\'s Whisper - Unlock Screens Test');
        console.log('Click the buttons on the left to preview each unlock screen!');

