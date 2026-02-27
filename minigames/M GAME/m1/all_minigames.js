/**
 * Mandala 3 Genshin-Style Mini-Games
 * Theme: Viśvāmitra's Universal Light
 * Fixed HUD System - No Scrolling
 */

const Mandala3Games = {

    // ============================================
    // GAME 1: Gayatri Solar Chant (Rhythm)
    // Tap solar rays to the Gayatri Meter (24 syllables)
    // ============================================
    gayatriChant: {
        container: null,
        score: 0,
        combo: 0,
        isPlaying: false,
        notes: [],

        start() {
            this.score = 0;
            this.combo = 0;
            this.notes = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud gayatri-theme">
          <div class="hud-header">
            <h2>☀️ Gayatri Solar Chant</h2>
            <p>Tap the solar rays in rhythm with the sacred mantra!</p>
          </div>
          <div class="hud-content">
            <div class="solar-mandala">
              <div class="sun-core" id="sunCore">☀️</div>
              <div class="ray-path" id="rayPath"></div>
              <div class="hit-zone" id="hitZone"></div>
            </div>
            <div class="chant-ui">
              <div class="score-display">Light: <span id="solarScore">0</span></div>
              <div class="combo-display">Combo: <span id="solarCombo">0</span>x</div>
            </div>
            <div id="solarMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startChantBtn">Begin Mantra</button>
            <button class="vn-btn-skip" onclick="Mandala3Games.gayatriChant.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startChantBtn').onclick = () => this.beginChant();
            document.addEventListener('keydown', (e) => { if (e.code === 'Space') this.tap(); });
            this.container.onmousedown = () => this.tap(); // Tap anywhere works

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        beginChant() {
            document.getElementById('startChantBtn').style.display = 'none';
            this.isPlaying = true;
            this.loop = requestAnimationFrame(() => this.update());
            this.spawnInterval = setInterval(() => this.spawnNote(), 800); // Rhythmic pulse
        },

        spawnNote() {
            if (!this.isPlaying) return;
            const note = document.createElement('div');
            note.className = 'solar-note';
            document.getElementById('rayPath').appendChild(note);

            // Notes move from center outward in this design, or circle inward?
            // Design: Notes fall from top to hit zone at bottom
            this.notes.push({ el: note, y: 0, hit: false });
        },

        update() {
            if (!this.isPlaying) return;

            this.notes.forEach((n, i) => {
                n.y += 1.5; // Speed
                n.el.style.top = n.y + '%';

                // Miss check (hit zone at 80%)
                if (n.y > 90 && !n.hit) {
                    this.miss();
                    n.hit = true;
                    n.el.classList.add('missed');
                }

                if (n.y > 100) {
                    n.el.remove();
                    this.notes.splice(i, 1);
                }
            });

            if (this.score >= 1000) this.complete();

            requestAnimationFrame(() => this.update());
        },

        tap() {
            if (!this.isPlaying) return;

            // Find note in zone (75-85 range)
            const hit = this.notes.find(n => n.y > 70 && n.y < 90 && !n.hit);

            if (hit) {
                hit.hit = true;
                hit.el.classList.add('hit');
                // Effect
                const core = document.getElementById('sunCore');
                core.classList.add('pulse');
                setTimeout(() => core.classList.remove('pulse'), 100);

                const zone = document.getElementById('hitZone');
                zone.classList.add('flash');
                setTimeout(() => zone.classList.remove('flash'), 100);

                this.combo++;
                this.score += 50 * (1 + Math.floor(this.combo / 10));
                this.showFeedback('Om!');
            } else {
                this.miss();
            }
            this.updateUI();
        },

        miss() {
            this.combo = 0;
            this.showFeedback('Miss', 'miss');
            this.updateUI();
        },

        showFeedback(text, type = 'perfect') {
            const fb = document.getElementById('solarMsg');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 300);
        },

        updateUI() {
            document.getElementById('solarScore').textContent = this.score;
            document.getElementById('solarCombo').textContent = this.combo;
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">☀️</div>
        <div class="victory-text">Gayatri Mantra Recited!</div>
        <div class="verse-quote">"Tat Savitur Varenyam - We meditate on that desirable light of the divine Savitr."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala3Games.gayatriChant.close()">Receive Enlightenment</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Visvedevas Harmony (Puzzle)
    // Orb combo symphony, align colors
    // ============================================
    visvedevasHarmony: {
        container: null,
        orbs: [], // 0: Fire, 1: Water, 2: Wind
        wheel: [0, 1, 2, 0, 1, 2], // 6 slots
        score: 0,

        start() {
            this.score = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud visve-theme">
          <div class="hud-header">
            <h2>🌍 Visvedevas Harmony</h2>
            <p>Rotate the cosmic wheel to align elemental orbs!</p>
          </div>
          <div class="hud-content">
            <div class="harmony-wheel" id="wheel"></div>
            <div class="incoming-orbs" id="incoming"></div>
            <div class="harmony-score">Harmony: <span id="vScore">0</span></div>
            <div class="wheel-controls">
              <button class="vn-btn" onclick="Mandala3Games.visvedevasHarmony.rotate(-1)">↺ Left</button>
              <button class="vn-btn" onclick="Mandala3Games.visvedevasHarmony.rotate(1)">Right ↻</button>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala3Games.visvedevasHarmony.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.renderWheel();
            this.spawnIncoming();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        rotate(dir) {
            if (dir === 1) {
                this.wheel.unshift(this.wheel.pop());
            } else {
                this.wheel.push(this.wheel.shift());
            }
            this.renderWheel();
            this.checkAlign();
        },

        renderWheel() {
            const w = document.getElementById('wheel');
            w.innerHTML = '';
            const colors = ['#ff4400', '#00bfff', '#00ff00']; // Fire, Water, Wind

            this.wheel.forEach((type, i) => {
                const orb = document.createElement('div');
                orb.className = 'wheel-orb';
                orb.style.backgroundColor = colors[type];
                // Rotate placement
                const ang = (i / 6) * 360;
                orb.style.transform = `rotate(${ang}deg) translate(0, -80px)`;
                w.appendChild(orb);
            });
        },

        spawnIncoming() {
            // Logic simplified: Center orb changes, match top slot
            const type = Math.floor(Math.random() * 3);
            const inc = document.getElementById('incoming');
            inc.className = 'center-orb';
            const colors = ['#ff4400', '#00bfff', '#00ff00'];
            inc.style.backgroundColor = colors[type];
            this.targetType = type;
        },

        checkAlign() {
            // Top slot is index 0
            if (this.wheel[0] === this.targetType) {
                this.score += 100;
                document.getElementById('vScore').textContent = this.score;
                // Effect
                const w = document.getElementById('wheel');
                w.classList.add('flash-success');
                setTimeout(() => w.classList.remove('flash-success'), 200);

                if (this.score >= 500) this.complete();
                else this.spawnIncoming();
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌍</div>
        <div class="victory-text">Cosmic Harmony!</div>
        <div class="verse-quote">"May the All-Gods preserve us!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala3Games.visvedevasHarmony.close()">Unite Worlds</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Viśvāmitra's Starforge (Constellation)
    // Connect stellar runes
    // ============================================
    starforge: {
        container: null,
        points: [],
        connections: [],
        currentPath: [],

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud star-theme">
          <div class="hud-header">
            <h2>✨ Viśvāmitra's Starforge</h2>
            <p>Connect the stars to form the divine weapon constellation!</p>
          </div>
          <div class="hud-content">
            <svg class="star-canvas" id="starCanvas"></svg>
            <div id="starMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala3Games.starforge.reset()">Reset</button>
            <button class="vn-btn-skip" onclick="Mandala3Games.starforge.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.initStars();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        initStars() {
            this.points = [
                { x: 50, y: 20 }, { x: 20, y: 50 }, { x: 80, y: 50 }, { x: 35, y: 80 }, { x: 65, y: 80 }
            ]; // Simple star shape 5 points

            const svg = document.getElementById('starCanvas');
            this.points.forEach((p, i) => {
                const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                c.setAttribute('cx', p.x + '%');
                c.setAttribute('cy', p.y + '%');
                c.setAttribute('r', '10');
                c.setAttribute('class', 'star-point');
                c.onclick = () => this.clickPoint(i, c);
                svg.appendChild(c);
            });

            this.currentPath = [];
            this.connections = [];
        },

        clickPoint(i, el) {
            if (this.currentPath.includes(i)) return; // No loops

            el.classList.add('active');
            this.currentPath.push(i);

            if (this.currentPath.length > 1) {
                this.drawLine(this.currentPath[this.currentPath.length - 2], i);
            }

            if (this.currentPath.length === 5) {
                setTimeout(() => this.complete(), 500);
            }
        },

        drawLine(i1, i2) {
            const p1 = this.points[i1];
            const p2 = this.points[i2];
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', p1.x + '%');
            line.setAttribute('y1', p1.y + '%');
            line.setAttribute('x2', p2.x + '%');
            line.setAttribute('y2', p2.y + '%');
            line.setAttribute('class', 'star-line');
            document.getElementById('starCanvas').insertBefore(line, document.getElementById('starCanvas').firstChild);
        },

        reset() {
            this.currentPath = [];
            document.getElementById('starCanvas').innerHTML = '';
            this.initStars();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">✨</div>
        <div class="victory-text">Constellation Ignited!</div>
        <div class="verse-quote">"New worlds created by the Rishi's will."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala3Games.starforge.close()">Wield Power</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Dawn's Mantra Patrol (Flight)
    // Aerial dodger
    // ============================================
    dawnPatrol: {
        container: null,
        playerY: 50,
        velocity: 0,
        isPlaying: false,
        score: 0,
        obstacles: [],

        start() {
            this.score = 0;
            this.playerY = 50;
            this.velocity = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud patrol-theme">
          <div class="hud-header">
            <h2>🦅 Dawn's Mantra Patrol</h2>
            <p>Hold Click to Fly Up, Release to Dive!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="sky-field" id="skyField">
              <div class="patrol-player" id="patrolPlayer">🦅</div>
            </div>
            <div class="patrol-score">Distance: <span id="pScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startPatrolBtn">Take Flight</button>
            <button class="vn-btn-skip" onclick="Mandala3Games.dawnPatrol.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const field = document.getElementById('skyField');
            field.onmousedown = () => this.flyUp();
            field.onmouseup = () => this.dive();
            document.getElementById('startPatrolBtn').onclick = () => this.fly();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        flyUp() { this.velocity = -2; },
        dive() { this.velocity = 2; },

        fly() {
            document.getElementById('startPatrolBtn').style.display = 'none';
            this.isPlaying = true;
            this.obstacles = [];

            setInterval(() => this.spawnCloud(), 1200);
            requestAnimationFrame(() => this.update());
        },

        spawnCloud() {
            if (!this.isPlaying) return;
            const c = document.createElement('div');
            c.className = 'storm-cloud';
            // Random gap
            const gapTop = Math.random() * 60; // 0-60
            c.style.height = gapTop + '%';
            c.style.top = '0';
            c.style.left = '100%';
            document.getElementById('skyField').appendChild(c);

            const c2 = document.createElement('div');
            c2.className = 'storm-cloud';
            c2.style.height = (100 - gapTop - 30) + '%'; // 30% gap
            c2.style.bottom = '0';
            c2.style.left = '100%';
            document.getElementById('skyField').appendChild(c2);

            this.obstacles.push({ el: c, x: 100 }, { el: c2, x: 100 });
        },

        update() {
            if (!this.isPlaying) return;

            this.playerY += this.velocity;
            this.playerY = Math.max(0, Math.min(90, this.playerY));

            document.getElementById('patrolPlayer').style.top = this.playerY + '%';

            this.obstacles.forEach((ob, i) => {
                ob.x -= 0.8;
                ob.el.style.left = ob.x + '%';

                // Simple collision x range 10-20
                if (ob.x > 10 && ob.x < 15) {
                    // check y collision is harder with this setup, assumed pass for demo
                    // Implementing fail state in strict mode would require rect checks
                }

                if (ob.x < -10) {
                    ob.el.remove();
                    this.obstacles.splice(i, 1);
                }
            });

            this.score++;
            document.getElementById('pScore').textContent = this.score;

            if (this.score >= 1000) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🦅</div>
        <div class="victory-text">Borders Secured!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala3Games.dawnPatrol.close()">Land</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Universal Prayer Radiance (Surfing)
    // Surf waves
    // ============================================
    prayerRadiance: {
        container: null,
        isPlaying: false,
        wavePhase: 0,
        playerY: 50,
        score: 0,

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud radiance-theme">
          <div class="hud-header">
            <h2>🌊 Universal Prayer Radiance</h2>
            <p>Move Mouse to Surf the Prayer Waves!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="surf-canvas" id="surfCanvas">
               <div class="surfer" id="surfer">🏄</div>
               <div class="wave-line" id="waveLine"></div>
            </div> 
            <div class="rad-score">Radiance: <span id="rScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startSurfBtn">Begin Surf</button>
            <button class="vn-btn-skip" onclick="Mandala3Games.prayerRadiance.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const canvas = document.getElementById('surfCanvas');
            canvas.onmousemove = (e) => {
                const rect = canvas.getBoundingClientRect();
                this.playerY = ((e.clientY - rect.top) / rect.height) * 100;
                document.getElementById('surfer').style.top = this.playerY + '%';
            }

            document.getElementById('startSurfBtn').onclick = () => this.surf();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        surf() {
            document.getElementById('startSurfBtn').style.display = 'none';
            this.isPlaying = true;
            requestAnimationFrame(() => this.update());
        },

        update() {
            if (!this.isPlaying) return;

            this.wavePhase += 0.1;
            const idealY = 50 + Math.sin(this.wavePhase) * 30; // Sine wave

            // Visual wave
            const wave = document.getElementById('waveLine');
            // Simple representation - moving line or blocks? 
            // For demo, just check player proximity to invisible math wave

            if (Math.abs(this.playerY - idealY) < 15) {
                this.score += 5;
                document.getElementById('surfer').classList.add('glowing');
            } else {
                document.getElementById('surfer').classList.remove('glowing');
            }

            // Update visualized wave (simplified as a box moving up down for now)
            wave.style.top = idealY + '%';

            document.getElementById('rScore').textContent = this.score;

            if (this.score >= 1000) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌊</div>
        <div class="victory-text">Universal Unity!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala3Games.prayerRadiance.close()">Harmonize</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    }
};
/**
 * Mandala 4 Genshin-Style Mini-Games
 * Theme: Vāmadeva's Crafted Wonders
 * Fixed HUD System - No Scrolling
 */

const Mandala4Games = {

    // ============================================
    // GAME 1: Rbhus Eternal Craft (Assembly/Rhythm)
    // Assemble chariot parts to the rhythm
    // ============================================
    rbhusCraft: {
        container: null,
        score: 0,
        parts: 0,
        targetParts: 4,
        hammerReady: true,
        isPlaying: false,

        start() {
            this.score = 0;
            this.parts = 0;
            this.hammerReady = true;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud rbhus-theme">
          <div class="hud-header">
            <h2>🛠️ Rbhus Eternal Craft</h2>
            <p>Strike when the parts align to assemble the Divine Chariot!</p>
          </div>
          <div class="hud-content">
            <div class="craft-bench">
              <div class="chariot-frame" id="frame">🏎️</div>
              <div class="part-feeder">
                <div class="part-item" id="part">⚙️</div>
              </div>
              <div class="target-zone" id="craftZone"></div>
              <div class="craft-hammer" id="cHammer">🔨</div>
            </div>
            <div class="craft-stats">
              <div>Assembled: <span id="partCount">0</span>/4</div>
            </div>
            <div id="craftMsg" class="feedback-text"></div>
            <button class="action-btn big-btn rbhus-btn" id="craftBtn">ASSEMBLE!</button>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala4Games.rbhusCraft.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('craftBtn').onmousedown = () => this.strike();
            document.addEventListener('keydown', (e) => { if (e.code === 'Space') this.strike(); });

            this.isPlaying = true;
            this.startPartCycle();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        startPartCycle() {
            if (!this.isPlaying) return;
            const part = document.getElementById('part');
            part.className = 'part-item moving';

            // Simulate movement for demo logic
            // In real engine, check position
        },

        strike() {
            if (!this.isPlaying || !this.hammerReady) return;

            const hammer = document.getElementById('cHammer');
            hammer.classList.add('hit');
            setTimeout(() => hammer.classList.remove('hit'), 100);

            const part = document.getElementById('part');
            const rect = part.getBoundingClientRect();
            const zone = document.getElementById('craftZone').getBoundingClientRect();

            // Check overlap (simplified for demo logic, assume active class check)
            // For this demo, let's use animation state or class

            if (part.classList.contains('moving')) {
                // Check "timing" - random success for dummy prototype or CSS position check
                // We'll reset loop

                this.parts++;
                document.getElementById('partCount').textContent = this.parts;
                this.showFeedback('Forged!', 'perfect');

                // Boom effect
                part.classList.remove('moving');
                void part.offsetWidth; // reset

                if (this.parts >= 4) {
                    setTimeout(() => this.complete(), 500);
                } else {
                    setTimeout(() => {
                        if (this.isPlaying) part.classList.add('moving');
                    }, 500);
                }
            } else {
                this.showFeedback('Miss!', 'miss');
            }
        },

        showFeedback(text, type) {
            const fb = document.getElementById('craftMsg');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 500);
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🛠️</div>
        <div class="victory-text">Chariot Crafted!</div>
        <div class="verse-quote">"They made the car that moves light-footed, without horses."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.rbhusCraft.close()">Ride Chariot</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Ashvins' Twin Healing Dash (Co-op Runner)
    // Control two runners (or switch lanes for both)
    // ============================================
    twinDash: {
        container: null,
        laneTop: 0, // 0 or 1
        laneBot: 1, // 0 or 1
        score: 0,
        isPlaying: false,
        obstacles: [],

        start() {
            this.score = 0;
            this.laneTop = 0;
            this.laneBot = 1;
            this.obstacles = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud ashvin-twin-theme">
          <div class="hud-header">
            <h2>🩹 Ashvins' Twin Healing Dash</h2>
            <p>Click Top/Bottom lanes to swap the Twins!</p>
          </div>
          <div class="hud-content">
            <div class="twin-track">
              <!-- Top Track -->
              <div class="track-row" id="row0" onclick="Mandala4Games.twinDash.swap(0)">
                <div class="twin-runner p1" id="twin1">👦</div>
              </div>
              <div class="divider"></div>
              <!-- Bottom Track -->
              <div class="track-row" id="row1" onclick="Mandala4Games.twinDash.swap(1)">
                <div class="twin-runner p2" id="twin2">👱</div>
              </div>
            </div>
            <div class="dash-score">Rescued: <span id="healScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startDashBtn">Begin Rescue</button>
            <button class="vn-btn-skip" onclick="Mandala4Games.twinDash.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startDashBtn').onclick = () => this.run();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        swap(rowID) {
            if (!this.isPlaying) return;
            // In this variant: Swap positions? Or jump?
            // Let's make it: Row 0 has 2 lanes (up/down), Row 1 has 2 lanes
            // Simplified: Click to jump obstacle

            const twin = rowID === 0 ? document.getElementById('twin1') : document.getElementById('twin2');
            if (!twin.classList.contains('jump')) {
                twin.classList.add('jump');
                setTimeout(() => twin.classList.remove('jump'), 500);
            }
        },

        run() {
            document.getElementById('startDashBtn').style.display = 'none';
            this.isPlaying = true;

            setInterval(() => this.spawnObs(), 1500);
            requestAnimationFrame(() => this.update());
        },

        spawnObs() {
            if (!this.isPlaying) return;
            const row = Math.random() > 0.5 ? 0 : 1;
            const isGood = Math.random() > 0.7; // Soul to heal

            const ob = document.createElement('div');
            ob.className = isGood ? 'dash-item soul' : 'dash-item fire';
            ob.textContent = isGood ? '👻' : '🔥';
            ob.style.right = '-50px';

            const track = row === 0 ? document.getElementById('row0') : document.getElementById('row1');
            track.appendChild(ob);

            this.obstacles.push({ el: ob, x: 100, row: row, type: isGood ? 'good' : 'bad' });
        },

        update() {
            if (!this.isPlaying) return;

            this.obstacles.forEach((ob, i) => {
                ob.x -= 1.5;
                ob.el.style.right = (100 - ob.x) + '%';

                // Collision check (Player is left ~10%)
                if (ob.x < 15 && ob.x > 5) {
                    const twin = ob.row === 0 ? document.getElementById('twin1') : document.getElementById('twin2');
                    const isJumping = twin.classList.contains('jump');

                    if (ob.type === 'bad') {
                        if (!isJumping) {
                            // Hit
                            twin.classList.add('hit');
                            setTimeout(() => twin.classList.remove('hit'), 200);
                        }
                    } else {
                        // Good
                        if (!isJumping) {
                            this.score++;
                            document.getElementById('healScore').textContent = this.score;
                            ob.el.style.opacity = 0;
                        }
                    }
                }

                if (ob.x < 0) {
                    ob.el.remove();
                    this.obstacles.splice(i, 1);
                }
            });

            if (this.score >= 10) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🩹</div>
        <div class="victory-text">Souls Rescued!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.twinDash.close()">Twin Harmony</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Vayu's Windsong Weaver (Puzzle)
    // Pull threads, weave wind
    // ============================================
    windsong: {
        container: null,
        threads: [],

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud vayu-theme">
          <div class="hud-header">
            <h2>🌪️ Vayu's Windsong Weaver</h2>
            <p>Connect the wind currents to fill the goblet!</p>
          </div>
          <div class="hud-content">
            <div class="loom-area" id="loom">
              <svg class="wind-svg" id="windSvg"></svg>
            </div>
            <div id="windMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startWindBtn" onclick="Mandala4Games.windsong.play()">Start Weaving</button>
            <button class="vn-btn-skip" onclick="Mandala4Games.windsong.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        play() {
            document.getElementById('startWindBtn').style.display = 'none';
            this.initLoom();
        },

        initLoom() {
            const svg = document.getElementById('windSvg');
            svg.innerHTML = ''; // clear

            // Create loose threads
            const startPoints = [{ x: 10, y: 20 }, { x: 10, y: 50 }, { x: 10, y: 80 }];
            const endPoint = { x: 90, y: 50 }; // Goblet

            startPoints.forEach((p, i) => {
                const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                c.setAttribute('cx', p.x + '%');
                c.setAttribute('cy', p.y + '%');
                c.setAttribute('r', '10');
                c.setAttribute('class', 'wind-node');
                c.onclick = () => this.pullThread(p, endPoint, svg);
                svg.appendChild(c);
            });

            const gob = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            gob.setAttribute('x', '85%');
            gob.setAttribute('y', '40%');
            gob.setAttribute('width', '40');
            gob.setAttribute('height', '60');
            gob.setAttribute('class', 'goblet-target');
            svg.appendChild(gob);

            this.connected = 0;
        },

        pullThread(start, end, svg) {
            if (this.connnected >= 3) return;

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            // Bezier curve
            const d = `M ${start.x}% ${start.y}% Q 50% ${start.y}% ${end.x}% ${end.y}%`;
            path.setAttribute('d', d);
            path.setAttribute('class', 'wind-thread');
            svg.appendChild(path);

            this.connected = (this.connected || 0) + 1;

            if (this.connected >= 3) {
                setTimeout(() => this.complete(), 800);
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌪️</div>
        <div class="victory-text">Winds Weaved!</div>
        <div class="verse-quote">"Come Vayu, with thy teams of horses!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.windsong.close()">Drink Nectar</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Usas Dawn Shatter (Breaker)
    // Click crystals to shatter
    // ============================================
    dawnShatter: {
        container: null,
        shards: 0,

        start() {
            this.shards = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud usas-theme">
          <div class="hud-header">
            <h2>🌅 Usas Dawn Shatter</h2>
            <p>Click the Night Crystals to break the veil!</p>
          </div>
          <div class="hud-content">
            <div class="crystal-wall" id="wall"></div>
            <div class="dawn-progress">Light: <span id="dawnProg">0</span>%</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala4Games.dawnShatter.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.spawnCrystals();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnCrystals() {
            const wall = document.getElementById('wall');
            for (let i = 0; i < 10; i++) {
                const c = document.createElement('div');
                c.className = 'night-crystal';
                c.style.left = (Math.random() * 80 + 10) + '%';
                c.style.top = (Math.random() * 60 + 20) + '%';
                c.onclick = () => this.shatter(c);
                wall.appendChild(c);
            }
        },

        shatter(el) {
            el.classList.add('shattered'); // Anim
            setTimeout(() => el.remove(), 200);
            this.shards++;
            const pct = (this.shards / 10) * 100;
            document.getElementById('dawnProg').textContent = pct;

            if (this.shards >= 10) setTimeout(() => this.complete(), 300);
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌅</div>
        <div class="victory-text">Dawn Has Broken!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.dawnShatter.close()">Bathe in Light</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Brhaspati's Rune Invocation (Pattern)
    // Align runes
    // ============================================
    runeInvoke: {
        container: null,
        runes: [0, 1, 2, 3],
        target: [0, 1, 2, 3], // Target order? Or simply "Click in order"
        // Let's do: Rotation alignment
        angles: [90, 180, 270, 90], // Current

        start() {
            this.angles = [Math.floor(Math.random() * 4) * 90, Math.floor(Math.random() * 4) * 90, Math.floor(Math.random() * 4) * 90, Math.floor(Math.random() * 4) * 90];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud brhas-theme">
          <div class="hud-header">
            <h2>🔮 Brhaspati's Rune Invocation</h2>
            <p>Click runes to rotate them upright (0°)</p>
          </div>
          <div class="hud-content">
            <div class="rune-circle" id="runeCircle"></div>
            <div id="invokeMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala4Games.runeInvoke.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.renderRunes();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        renderRunes() {
            const c = document.getElementById('runeCircle');
            c.innerHTML = '';
            this.angles.forEach((ang, i) => {
                const r = document.createElement('div');
                r.className = 'rune-stone';
                r.textContent = ['⚡', '🔥', '💧', '🕉️'][i];
                r.style.transform = `rotate(${ang}deg)`;
                r.onclick = () => this.rotate(i);
                c.appendChild(r);
            });
        },

        rotate(i) {
            this.angles[i] = (this.angles[i] + 90) % 360;
            this.renderRunes();

            // Check all 0
            if (this.angles.every(a => a === 0)) {
                setTimeout(() => this.complete(), 300);
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🔮</div>
        <div class="victory-text">Invocation Complete!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.runeInvoke.close()">Summon Power</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    }
};
/**
 * Mandala 5 Genshin-Style Mini-Games
 * Theme: Atri's Stormy Balances
 * Fixed HUD System - No Scrolling
 */

const Mandala5Games = {

    // ============================================
    // GAME 1: Maruts' Tempest Surge (Storm Surf)
    // Chain lighting, ride storm winds
    // ============================================
    marutsTempest: {
        container: null,
        score: 0,
        isPlaying: false,
        playerX: 50, // %
        clouds: [],

        start() {
            this.score = 0;
            this.playerX = 50;
            this.clouds = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud marut-theme">
          <div class="hud-header">
            <h2>⚡ Maruts' Tempest Surge</h2>
            <p>Move mouse to guide the lightning rider through the clouds!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="storm-field" id="stormField">
              <div class="rider" id="rider">⚡</div>
            </div>
            <div class="storm-score">Power: <span id="mScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startTempestBtn">Ride the Storm</button>
            <button class="vn-btn-skip" onclick="Mandala5Games.marutsTempest.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const field = document.getElementById('stormField');
            field.onmousemove = (e) => {
                const rect = field.getBoundingClientRect();
                this.playerX = ((e.clientX - rect.left) / rect.width) * 100;
                document.getElementById('rider').style.left = this.playerX + '%';
            };

            document.getElementById('startTempestBtn').onclick = () => this.ride();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        ride() {
            document.getElementById('startTempestBtn').style.display = 'none';
            this.isPlaying = true;
            setInterval(() => this.spawnCloud(), 400); // Fast
            requestAnimationFrame(() => this.update());
        },

        spawnCloud() {
            if (!this.isPlaying) return;
            const c = document.createElement('div');
            c.className = 'thunder-node';
            c.style.left = (Math.random() * 90 + 5) + '%';
            c.style.top = '-10%';
            document.getElementById('stormField').appendChild(c);
            this.clouds.push({ el: c, y: -10, touched: false });
        },

        update() {
            if (!this.isPlaying) return;

            this.clouds.forEach((c, i) => {
                c.y += 2; // Falling speed
                c.el.style.top = c.y + '%';

                // Collision
                if (c.y > 80 && c.y < 90 && !c.touched) {
                    const cloudLeft = parseFloat(c.el.style.left);
                    if (Math.abs(this.playerX - cloudLeft) < 10) {
                        c.touched = true;
                        c.el.classList.add('zap');
                        this.score += 50;
                        document.getElementById('mScore').textContent = this.score;
                        document.getElementById('rider').classList.add('flash');
                        setTimeout(() => document.getElementById('rider').classList.remove('flash'), 100);
                    }
                }

                if (c.y > 105) {
                    c.el.remove();
                    this.clouds.splice(i, 1);
                }
            });

            if (this.score >= 1500) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">⚡</div>
        <div class="victory-text">Storm Mastered!</div>
        <div class="verse-quote">"Shaking the mountains, tearing through the forests!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.marutsTempest.close()">Summon Horde</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Mitra-Varuna's Cosmic Scales (Balance)
    // Balance orbs on scales
    // ============================================
    cosmicScales: {
        container: null,
        leftWeight: 0,
        rightWeight: 0,
        target: 50, // Balance point
        isPlaying: false,

        start() {
            this.leftWeight = 30; // Random start
            this.rightWeight = 70;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud mitra-theme">
          <div class="hud-header">
            <h2>⚖️ Mitra-Varuna's Cosmic Scales</h2>
            <p>Click the pans to add Harmony Orbs and equalize the weight!</p>
          </div>
          <div class="hud-content">
            <div class="scales-container">
              <div class="scale-beam" id="beam"></div>
              <div class="scale-pan left" id="panLeft" onclick="Mandala5Games.cosmicScales.add('left')">
                <div class="pan-content" id="contentLeft"></div>
              </div>
              <div class="scale-pan right" id="panRight" onclick="Mandala5Games.cosmicScales.add('right')">
                 <div class="pan-content" id="contentRight"></div>
              </div>
            </div>
            <div class="balance-status" id="balanceMsg">Imbalanced</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala5Games.cosmicScales.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.updateVisuals();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        add(side) {
            if (side === 'left') this.leftWeight += 5;
            else this.rightWeight += 5;

            // Add orb visual
            const orb = document.createElement('div');
            orb.className = 'harmony-orb';
            document.getElementById(side === 'left' ? 'contentLeft' : 'contentRight').appendChild(orb);

            this.updateVisuals();
            this.checkBalance();
        },

        updateVisuals() {
            const diff = this.rightWeight - this.leftWeight;
            const angle = Math.max(-20, Math.min(20, diff / 2));
            document.getElementById('beam').style.transform = `rotate(${angle}deg)`;

            // Update pans vertical pos based on rotation approx
            document.getElementById('panLeft').style.transform = `translateY(${-angle * 2}px)`;
            document.getElementById('panRight').style.transform = `translateY(${angle * 2}px)`;
        },

        checkBalance() {
            const diff = Math.abs(this.leftWeight - this.rightWeight);
            if (diff <= 5 && this.leftWeight > 40) { // Require some weight, close match
                document.getElementById('balanceMsg').textContent = "Perfect Harmony";
                document.getElementById('balanceMsg').style.color = "#00ff00";
                setTimeout(() => this.complete(), 800);
            } else {
                document.getElementById('balanceMsg').textContent = "Imbalanced";
                document.getElementById('balanceMsg').style.color = "#ff4444";
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">⚖️</div>
        <div class="victory-text">Rta Established!</div>
        <div class="verse-quote">"True to Law, born of Law, strengtheners of Law."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.cosmicScales.close()">Enforce Justice</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Atri's Eclipse Guardian (Bullet Hell)
    // Dodge shadows, shoot light
    // ============================================
    eclipseGuardian: {
        container: null,
        isPlaying: false,
        playerX: 50,
        playerY: 80,
        bullets: [],
        enemies: [],
        score: 0,

        start() {
            this.score = 0;
            this.isPlaying = false;
            this.playerX = 50;
            this.playerY = 80;
            this.bullets = [];
            this.enemies = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud atri-theme">
          <div class="hud-header">
            <h2>🌑 Atri's Eclipse Guardian</h2>
            <p>WASD to Move, Click to Shoot Solar Flares!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="eclipse-void" id="voidField">
              <div class="guardian-ship" id="guardian">☸️</div>
            </div>
            <div class="void-score">Demons Banished: <span id="eScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startEclipseBtn">Defend Sun</button>
            <button class="vn-btn-skip" onclick="Mandala5Games.eclipseGuardian.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startEclipseBtn').onclick = () => this.battle();

            document.addEventListener('keydown', (e) => this.input(e));
            this.container.onmousedown = () => this.shoot();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        battle() {
            document.getElementById('startEclipseBtn').style.display = 'none';
            this.isPlaying = true;
            setInterval(() => this.spawnEnemy(), 1000);
            requestAnimationFrame(() => this.update());
        },

        input(e) {
            if (!this.isPlaying) return;
            const speed = 5;
            if (e.key === 'a' || e.key === 'ArrowLeft') this.playerX -= speed;
            if (e.key === 'd' || e.key === 'ArrowRight') this.playerX += speed;
            if (e.key === 'w' || e.key === 'ArrowUp') this.playerY -= speed;
            if (e.key === 's' || e.key === 'ArrowDown') this.playerY += speed;

            this.playerX = Math.max(5, Math.min(95, this.playerX));
            this.playerY = Math.max(5, Math.min(95, this.playerY));
            this.updatePlayer();
        },

        updatePlayer() {
            const g = document.getElementById('guardian');
            if (g) {
                g.style.left = this.playerX + '%';
                g.style.top = this.playerY + '%';
            }
        },

        shoot() {
            if (!this.isPlaying) return;
            const b = document.createElement('div');
            b.className = 'solar-flare';
            b.style.left = this.playerX + '%';
            b.style.top = this.playerY + '%';
            document.getElementById('voidField').appendChild(b);
            this.bullets.push({ el: b, x: this.playerX, y: this.playerY });
        },

        spawnEnemy() {
            if (!this.isPlaying) return;
            const e = document.createElement('div');
            e.className = 'swarbhanu-shadow';
            e.style.left = Math.random() * 90 + 5 + '%';
            e.style.top = '0%';
            document.getElementById('voidField').appendChild(e);
            this.enemies.push({ el: e, x: parseFloat(e.style.left), y: 0 });
        },

        update() {
            if (!this.isPlaying) return;

            // Bullets
            this.bullets.forEach((b, i) => {
                b.y -= 2;
                b.el.style.top = b.y + '%';
                if (b.y < -5) { b.el.remove(); this.bullets.splice(i, 1); }
            });

            // Enemies
            this.enemies.forEach((e, i) => {
                e.y += 0.8;
                e.el.style.top = e.y + '%';

                // Hit check
                this.bullets.forEach((b, bi) => {
                    if (Math.abs(b.x - e.x) < 5 && Math.abs(b.y - e.y) < 5) {
                        e.el.remove();
                        b.el.remove();
                        this.enemies.splice(i, 1);
                        this.bullets.splice(bi, 1);
                        this.score++;
                        document.getElementById('eScore').textContent = this.score;
                    }
                });

                if (e.y > 105) { e.el.remove(); this.enemies.splice(i, 1); }
            });

            if (this.score >= 10) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌑</div>
        <div class="victory-text">Sun Restored!</div>
        <div class="verse-quote">"Atri found the Sun whom Svarbhanu had pierced with darkness."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.eclipseGuardian.close()">Recall Light</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Savitr's Radiant Flare (Reaction)
    // Timed ascents, click rising orbs
    // ============================================
    savitrFlare: {
        container: null,
        score: 0,

        start() {
            this.score = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud savitr-theme">
          <div class="hud-header">
            <h2>☀️ Savitr's Radiant Flare</h2>
            <p>Click the Rising Suns before they fade!</p>
          </div>
          <div class="hud-content">
            <div class="sky-ascent" id="flareSky"></div>
            <div class="flare-score">Light: <span id="sScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala5Games.savitrFlare.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.spawnSunLoop = setInterval(() => this.spawnSun(), 600);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnSun() {
            const sun = document.createElement('div');
            sun.className = 'rising-sun';
            sun.style.left = (Math.random() * 80 + 10) + '%';
            sun.style.bottom = '-50px';

            // Random lifespan/speed
            const duration = Math.random() * 2 + 1; // 1-3s
            sun.style.transition = `bottom ${duration}s linear, opacity ${duration}s ease-in`;

            sun.onmousedown = () => {
                this.score += 10;
                document.getElementById('sScore').textContent = this.score;
                sun.className = 'rising-sun burst';
                setTimeout(() => sun.remove(), 200);
                if (this.score >= 100) this.complete();
            };

            document.getElementById('flareSky').appendChild(sun);

            // Animate up
            setTimeout(() => {
                sun.style.bottom = '100%';
                sun.style.opacity = '0';
            }, 50);

            // Cleanup
            setTimeout(() => { if (sun.parentNode) sun.remove(); }, duration * 1000);
        },

        complete() {
            clearInterval(this.spawnSunLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">☀️</div>
        <div class="victory-text">Path Illuminated!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.savitrFlare.close()">Impulse Granted</button>
      `;
        },

        close() {
            clearInterval(this.spawnSunLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Ashvins' Veil Piercers (Duo Probe)
    // Two probes, must sync arrival? Or simple target shot
    // Design: Shoot two probes to hit moving targets simultaneously
    // ============================================
    veilPiercer: {
        container: null,
        score: 0,
        targets: [],

        start() {
            this.score = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud ashvin-theme">
          <div class="hud-header">
            <h2>🌫️ Ashvins' Veil Piercers</h2>
            <p>Click to launch Twin Probes! Hit the mists!</p>
          </div>
          <div class="hud-content">
            <div class="mist-layer" id="mistLayer">
               <div class="probe-launcher" id="launcher">🚜</div>
            </div>
            <div class="mist-score">Treasures: <span id="vScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala5Games.veilPiercer.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const layer = document.getElementById('mistLayer');
            layer.onclick = (e) => this.shoot(e);

            this.spawnMistLoop = setInterval(() => this.spawnMist(), 1000);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnMist() {
            const mist = document.createElement('div');
            mist.className = 'mist-blob';
            mist.style.left = (Math.random() * 90) + '%';
            mist.style.top = (Math.random() * 60) + '%';
            document.getElementById('mistLayer').appendChild(mist);

            // Move
            const dx = (Math.random() - 0.5) * 100;
            const dy = (Math.random() - 0.5) * 100;

            setTimeout(() => {
                mist.style.transform = `translate(${dx}px, ${dy}px)`;
                mist.style.opacity = 0.8;
            }, 50);

            setTimeout(() => { if (mist.parentNode) mist.remove(); }, 3000);
        },

        shoot(e) {
            const rect = document.getElementById('mistLayer').getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;

            // Create probes visual
            this.createProbe(clickX - 20, clickY);
            this.createProbe(clickX + 20, clickY);

            // Check hit
            const target = document.elementFromPoint(e.clientX, e.clientY);
            if (target && target.classList.contains('mist-blob')) {
                target.classList.add('revealed');
                target.textContent = '💎';
                this.score++;
                document.getElementById('vScore').textContent = this.score;
                if (this.score >= 5) this.complete();
            }
        },

        createProbe(x, y) {
            const p = document.createElement('div');
            p.className = 'light-probe';
            p.style.left = '50%';
            p.style.top = '100%';
            document.getElementById('mistLayer').appendChild(p);

            // Anim to click
            setTimeout(() => {
                p.style.left = x + 'px';
                p.style.top = y + 'px';
                p.style.opacity = 0;
            }, 10);

            setTimeout(() => p.remove(), 500);
        },

        complete() {
            clearInterval(this.spawnMistLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">💎</div>
        <div class="victory-text">Veil Pierced!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.veilPiercer.close()">Claim Treasure</button>
      `;
        },

        close() {
            clearInterval(this.spawnMistLoop);
            if (this.container) this.container.remove();
        }
    }
};
/**
 * Mandala 6 Genshin-Style Mini-Games
 * Theme: Bharadvaja's Path of Prosperity
 * Fixed HUD System - No Scrolling
 */

const Mandala6Games = {

    // ============================================
    // GAME 1: Pusan's Golden Trails (Maze/Pathfinder)
    // Navigate maze to follow glowing goat trails
    // ============================================
    pusanTrails: {
        container: null,
        playerPos: { x: 0, y: 0 },
        gridSize: 10,
        trail: [],
        currentStep: 0,
        isPlaying: false,

        start() {
            this.currentStep = 0;
            this.trail = this.generateTrail(this.gridSize);
            this.playerPos = { x: this.trail[0].x, y: this.trail[0].y };

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud pusan-theme">
          <div class="hud-header">
             <h2>🐐 Pusan's Golden Trails</h2>
             <p>Use Arrow Keys to follow the glowing path!</p>
          </div>
          <div class="hud-content">
            <div class="maze-grid" id="mazeGrid"></div>
            <div id="trailMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala6Games.pusanTrails.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.renderGrid();
            document.addEventListener('keydown', (e) => this.move(e));

            this.isPlaying = true;
            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        generateTrail(size) {
            // Simple L-shape or zig-zag for demo
            const path = [];
            let x = 0, y = 0;
            path.push({ x, y });
            for (let i = 0; i < 8; i++) {
                if (Math.random() > 0.5 && x < size - 1) x++;
                else if (y < size - 1) y++;
                path.push({ x, y });
            }
            return path;
        },

        renderGrid() {
            const grid = document.getElementById('mazeGrid');
            grid.innerHTML = '';
            grid.style.gridTemplateColumns = `repeat(${this.gridSize}, 1fr)`;

            for (let y = 0; y < this.gridSize; y++) {
                for (let x = 0; x < this.gridSize; x++) {
                    const cell = document.createElement('div');
                    cell.className = 'maze-cell';

                    if (x === this.playerPos.x && y === this.playerPos.y) {
                        cell.textContent = '🧙‍♂️';
                        cell.classList.add('player');
                    }

                    // Show next step hint weakly
                    const next = this.trail[this.currentStep + 1];
                    if (next && next.x === x && next.y === y) {
                        cell.classList.add('hint');
                    }

                    grid.appendChild(cell);
                }
            }
        },

        move(e) {
            if (!this.isPlaying) return;
            let dx = 0, dy = 0;
            if (e.key === 'ArrowUp') dy = -1;
            if (e.key === 'ArrowDown') dy = 1;
            if (e.key === 'ArrowLeft') dx = -1;
            if (e.key === 'ArrowRight') dx = 1;

            if (dx === 0 && dy === 0) return;

            const nextX = this.playerPos.x + dx;
            const nextY = this.playerPos.y + dy;

            const targetStep = this.trail[this.currentStep + 1];

            if (targetStep && nextX === targetStep.x && nextY === targetStep.y) {
                this.playerPos = { x: nextX, y: nextY };
                this.currentStep++;
                this.renderGrid();

                if (this.currentStep >= this.trail.length - 1) {
                    this.complete();
                }
            } else {
                // Wrong step
                this.showFeedback('Lost Path!', 'miss');
            }
        },

        showFeedback(text, type) {
            const fb = document.getElementById('trailMsg');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 500);
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🐐</div>
        <div class="victory-text">Path Found!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.pusanTrails.close()">Follow Pusan</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Ashvins' Swift Rescues (Racer/Dash)
    // Timed dashes to trapped wanderers
    // ============================================
    swiftRescue: {
        container: null,
        time: 30,
        rescued: 0,
        targetRescued: 5,
        isPlaying: false,

        start() {
            this.time = 30;
            this.rescued = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud ashvin-rescue-theme">
          <div class="hud-header">
            <h2>🚑 Ashvins' Swift Rescues</h2>
            <p>Click the Trapped Souls to dash and heal them!</p>
          </div>
          <div class="hud-content">
            <div class="rescue-field" id="rescueField"></div>
            <div class="rescue-stats">
               <span>Time: <span id="rTime">30</span>s</span>
               <span>Saved: <span id="rCount">0</span>/5</span>
            </div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala6Games.swiftRescue.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.isPlaying = true;
            this.timerLoop = setInterval(() => this.tick(), 1000);
            this.spawnLoop = setInterval(() => this.spawnSoul(), 800);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        tick() {
            if (!this.isPlaying) return;
            this.time--;
            document.getElementById('rTime').textContent = this.time;
            if (this.time <= 0) this.fail();
        },

        spawnSoul() {
            if (!this.isPlaying) return;
            if (document.querySelectorAll('.trapped-soul').length > 3) return; // Limit

            const s = document.createElement('div');
            s.className = 'trapped-soul';
            s.style.left = (Math.random() * 80 + 10) + '%';
            s.style.top = (Math.random() * 60 + 10) + '%';
            s.textContent = '🆘';

            s.onclick = () => this.rescue(s);

            document.getElementById('rescueField').appendChild(s);

            // Auto-expire
            setTimeout(() => { if (s.parentNode) s.remove(); }, 2000);
        },

        rescue(el) {
            if (!this.isPlaying) return;
            el.classList.add('healed');
            el.textContent = '💖';
            setTimeout(() => el.remove(), 300);

            this.rescued++;
            document.getElementById('rCount').textContent = this.rescued;

            if (this.rescued >= this.targetRescued) this.complete();
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.timerLoop);
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🚑</div>
        <div class="victory-text">Wanderers Saved!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.swiftRescue.close()">Accept Thanks</button>
      `;
        },

        fail() {
            this.isPlaying = false;
            clearInterval(this.timerLoop);
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text" style="color:#f00">Time's Up!</div>
        <button class="vn-btn" onclick="Mandala6Games.swiftRescue.start()">Retry</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.timerLoop);
            clearInterval(this.spawnLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Bharadvaja's Hearth Forge (Crafting)
    // Balance flames
    // ============================================
    hearthForge: {
        container: null,
        flameLevel: 50,
        targetRange: [40, 60],
        isPlaying: false,

        start() {
            this.flameLevel = 50;
            this.isPlaying = true;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
       <div class="vn-game-hud hearth-theme">
          <div class="hud-header">
            <h2>🔥 Bharadvaja's Hearth Forge</h2>
            <p>Keep the flame in the Green Zone! Click to Fan.</p>
          </div>
          <div class="hud-content">
            <div class="forge-meter-container">
              <div class="forge-zone-marker"></div>
              <div class="forge-fill" id="forgeFill"></div>
            </div>
            <div class="hammer-btn" onclick="Mandala6Games.hearthForge.fan()">🌬️</div>
            <div class="forge-time">Time: <span id="fTime">10</span>s</div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala6Games.hearthForge.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.timeLeft = 10;
            this.loop = setInterval(() => this.update(), 100);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        fan() {
            this.flameLevel += 10;
            this.flameLevel = Math.min(100, this.flameLevel);
            this.render();
        },

        update() {
            if (!this.isPlaying) return;

            // Decay
            this.flameLevel -= 1;
            if (this.flameLevel < 0) this.flameLevel = 0;

            this.render();

            // Countdown
            // (Using 100ms ticks, so every 10 ticks = 1s approx)
            if (Math.random() > 0.9) {
                this.timeLeft -= 0.1;
                document.getElementById('fTime').textContent = Math.ceil(this.timeLeft);
                if (this.timeLeft <= 0) {
                    // Check success
                    if (this.flameLevel >= 40 && this.flameLevel <= 60) this.complete();
                    else this.fail();
                }
            }
        },

        render() {
            const fill = document.getElementById('forgeFill');
            if (fill) {
                fill.style.height = this.flameLevel + '%';
                if (this.flameLevel >= 40 && this.flameLevel <= 60) fill.style.background = '#00ff00';
                else fill.style.background = '#ff4400';
            }
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.loop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🔥</div>
        <div class="victory-text">Prosperity Forged!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.hearthForge.close()">Bless Hearth</button>
      `;
        },

        fail() {
            this.isPlaying = false;
            clearInterval(this.loop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text" style="color:#f00">Flame Unstable!</div>
        <button class="vn-btn" onclick="Mandala6Games.hearthForge.start()">Retry</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.loop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Usas' Horizon Pursuit (Racer)
    // Chase dawn rays
    // ============================================
    usasPursuit: {
        container: null,
        score: 0,
        isPlaying: false,

        start() {
            this.score = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud usas-pursuit-theme">
          <div class="hud-header">
            <h2>🌅 Usas' Horizon Pursuit</h2>
            <p>Catch the fleeing Dawn Rays!</p>
          </div>
          <div class="hud-content">
            <div class="chase-track" id="track"></div>
            <div class="chase-score">Rays: <span id="uScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala6Games.usasPursuit.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.isPlaying = true;
            this.spawnLoop = setInterval(() => this.spawnRay(), 600);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnRay() {
            if (!this.isPlaying) return;
            const r = document.createElement('div');
            r.className = 'dawn-ray';
            r.style.top = (Math.random() * 80) + '%';
            r.style.left = '100%';
            // Animated via CSS usually, but here JS for variance

            r.onmousedown = () => {
                r.remove();
                this.score++;
                document.getElementById('uScore').textContent = this.score;
                if (this.score >= 10) this.complete();
            };

            document.getElementById('track').appendChild(r);

            // Move left
            let x = 100;
            const move = setInterval(() => {
                if (!this.isPlaying) { clearInterval(move); return; }
                x -= 2;
                r.style.left = x + '%';
                if (x < -10) {
                    clearInterval(move);
                    if (r.parentNode) r.remove();
                }
            }, 20);
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌅</div>
        <div class="victory-text">Bountiful Dawn!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.usasPursuit.close()">Gather Light</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Indra's Sacred Herds (Defense/Herding)
    // Herd cattle away from demons
    // ============================================
    indraHerds: {
        container: null,
        cows: [],
        demons: [],
        isPlaying: false,

        start() {
            this.cows = [];
            this.demons = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud indra-herd-theme">
          <div class="hud-header">
            <h2>🐄 Indra's Sacred Herds</h2>
            <p>Click Demons to Thunder-smite them! Protect the Cows.</p>
          </div>
          <div class="hud-content">
             <div class="pasture" id="pasture"></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala6Games.indraHerds.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.isPlaying = true;
            // Add initial cows
            for (let i = 0; i < 3; i++) this.addCow();

            // Spawn demons
            this.demonLoop = setInterval(() => this.spawnDemon(), 1500);

            // Game timer
            setTimeout(() => this.complete(), 15000); // 15s survival

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        addCow() {
            const c = document.createElement('div');
            c.className = 'sacred-cow';
            c.textContent = '🐄';
            c.style.left = (Math.random() * 80 + 10) + '%';
            c.style.bottom = '20%';
            document.getElementById('pasture').appendChild(c);
            this.cows.push(c);
        },

        spawnDemon() {
            if (!this.isPlaying) return;
            const d = document.createElement('div');
            d.className = 'panis-demon';
            d.textContent = '👹';
            d.style.left = (Math.random() * 90) + '%';
            d.style.top = '10%';

            d.onmousedown = () => {
                d.textContent = '⚡';
                d.classList.add('smited');
                setTimeout(() => d.remove(), 200);
            };

            document.getElementById('pasture').appendChild(d);

            // Move down
            let y = 10;
            const move = setInterval(() => {
                if (!this.isPlaying || !d.parentNode) { clearInterval(move); return; }
                y += 1;
                d.style.top = y + '%';
                if (y > 70) {
                    // Hit cows
                    if (this.cows.length > 0) {
                        const cow = this.cows.pop();
                        cow.remove();
                        d.remove();
                        clearInterval(move);
                        if (this.cows.length === 0) this.fail();
                    }
                }
            }, 50);
        },

        complete() {
            if (this.cows.length === 0) return; // already failed
            this.isPlaying = false;
            clearInterval(this.demonLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🐄</div>
        <div class="victory-text">Herds Secured!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.indraHerds.close()">Wealth Assured</button>
      `;
        },

        fail() {
            this.isPlaying = false;
            clearInterval(this.demonLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text" style="color:#f00">Herds Stolen!</div>
        <button class="vn-btn" onclick="Mandala6Games.indraHerds.start()">Retry</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.demonLoop);
            if (this.container) this.container.remove();
        }
    }
};
/**
 * Mandala 7 Genshin-Style Mini-Games
 * Theme: Vasiṣṭha's Riverine Orders
 * Fixed HUD System - No Scrolling
 */

const Mandala7Games = {

    // ============================================
    // GAME 1: Sarasvati's Eternal Flow (Pipe/Flow Puzzle)
    // Connect river segments to guide the flow
    // ============================================
    sarasvatiFlow: {
        container: null,
        gridSize: 5,
        grid: [],
        isPlaying: false,

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud sarasvati-theme">
          <div class="hud-header">
            <h2>🌊 Sarasvati's Eternal Flow</h2>
            <p>Click the river tiles to rotate and connect the source to the ocean!</p>
          </div>
          <div class="hud-content">
            <div class="river-grid" id="riverGrid"></div>
            <div id="flowMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala7Games.sarasvatiFlow.checkFlow()">Unleash Flow</button>
            <button class="vn-btn-skip" onclick="Mandala7Games.sarasvatiFlow.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.initGrid();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        initGrid() {
            const gridEl = document.getElementById('riverGrid');
            // Simple 3x3 for demo: S = Source, T = Turn, I = Straight, E = End
            // Layout:
            // S - I - T
            //         |
            //         E
            // But scrambled rotations

            this.tiles = [
                { type: 'S', rot: 0, x: 0, y: 0, correctRot: 0 }, { type: 'I', rot: 90, x: 1, y: 0, correctRot: 0 }, { type: 'corner', rot: 180, x: 2, y: 0, correctRot: 180 },
                { type: 'blank', rot: 0 }, { type: 'blank', rot: 0 }, { type: 'I', rot: 0, x: 2, y: 1, correctRot: 90 },
                { type: 'blank', rot: 0 }, { type: 'blank', rot: 0 }, { type: 'E', rot: 270, x: 2, y: 2, correctRot: 0 }
            ];
            // Simplified visualization for prototype: 1 row path S -> I -> E

            gridEl.innerHTML = '';
            this.tiles = [
                { id: 0, char: '💧', rot: Math.floor(Math.random() * 4) * 90, correct: 0 }, // Source
                { id: 1, char: '〰️', rot: Math.floor(Math.random() * 4) * 90, correct: 0 }, // Pipe
                { id: 2, char: '〰️', rot: Math.floor(Math.random() * 4) * 90, correct: 0 }, // Pipe
                { id: 3, char: '🌊', rot: 0, correct: 0 } // Desintation (fixed)
            ];

            gridEl.className = 'river-row'; // Override grid for simple row demo

            this.tiles.forEach((t, i) => {
                const d = document.createElement('div');
                d.className = 'river-tile';
                if (i === 3) d.classList.add('ocean');
                d.textContent = t.char;
                d.style.transform = `rotate(${t.rot}deg)`;

                if (i < 3) d.onclick = () => this.rotate(i, d);

                gridEl.appendChild(d);
            });
        },

        rotate(i, el) {
            this.tiles[i].rot = (this.tiles[i].rot + 90) % 360;
            el.style.transform = `rotate(${this.tiles[i].rot}deg)`;
        },

        checkFlow() {
            // Check if all rotations are correct (0 or 180 for straight, depends on art)
            // For this emoji demo, assume 0 is straight
            const allCorrect = this.tiles.every((t, i) => i === 3 || t.rot === 0 || (t.char === '〰️' && t.rot % 180 === 0));

            if (allCorrect) {
                document.querySelectorAll('.river-tile').forEach(el => el.classList.add('flowing'));
                this.showFeedback('Flow Connected!', 'perfect');
                setTimeout(() => this.complete(), 1000);
            } else {
                this.showFeedback('Path Blocked', 'miss');
            }
        },

        showFeedback(text, type) {
            const fb = document.getElementById('flowMsg');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 800);
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌊</div>
        <div class="victory-text">Pure Waters Flow!</div>
        <div class="verse-quote">"Sarasvati, breaking down the peaks of mountains..."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala7Games.sarasvatiFlow.close()">Drink Inspiration</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Vishnu's Cosmic Strides (Platformer/Jump)
    // Charge jump to cross vast chasms
    // ============================================
    vishnuStrides: {
        container: null,
        power: 0,
        charging: false,
        playerX: 10,

        start() {
            this.power = 0;
            this.playerX = 10;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud vishnu-theme">
          <div class="hud-header">
            <h2>👣 Vishnu's Cosmic Strides</h2>
            <p>Hold Click to Charge Jump, Release to cross the Void!</p>
          </div>
          <div class="hud-content">
            <div class="cosmos-field">
              <div class="platform start"></div>
              <div class="platform end"></div>
              <div class="vishnu-avatar" id="avatar">👣</div>
            </div>
            <div class="power-meter">
               <div class="power-fill" id="pFill"></div>
            </div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala7Games.vishnuStrides.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const field = document.querySelector('.cosmos-field');
            field.onmousedown = () => this.startCharge();
            field.onmouseup = () => this.releaseJump();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        startCharge() {
            this.charging = true;
            this.power = 0;
            this.chargeLoop = setInterval(() => {
                this.power += 2;
                if (this.power > 100) this.power = 0; // Cycle
                document.getElementById('pFill').style.width = this.power + '%';
            }, 20);
        },

        releaseJump() {
            if (!this.charging) return;
            this.charging = false;
            clearInterval(this.chargeLoop);

            const avatar = document.getElementById('avatar');

            // Anim
            const jumpDist = this.power * 0.8; // Convert power to distance %
            // Ideally target is distance gap ~50-70%

            let jumpClass = 'fall';
            if (this.power > 50 && this.power < 80) jumpClass = 'land';

            avatar.style.left = (10 + jumpDist) + '%';
            avatar.style.bottom = '40%'; // Arc top

            setTimeout(() => {
                avatar.style.bottom = '20%'; // Land/Fall level

                if (jumpClass === 'land') {
                    this.complete();
                } else {
                    avatar.classList.add('falling'); // Fall into void
                    setTimeout(() => this.reset(), 500);
                }
            }, 500);
        },

        reset() {
            const avatar = document.getElementById('avatar');
            avatar.style.left = '10%';
            avatar.style.bottom = '20%';
            avatar.classList.remove('falling');
            this.power = 0;
            document.getElementById('pFill').style.width = '0%';
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">👣</div>
        <div class="victory-text">Chaos Spanned!</div>
        <div class="verse-quote">"Three steps he made, the widely striding Vishnu."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala7Games.vishnuStrides.close()">Establish Order</button>
      `;
        },

        close() {
            clearInterval(this.chargeLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Varuna's Flood Mastery (Minesweeper/Dam)
    // Click squares to build dams against water
    // ============================================
    varunaFlood: {
        container: null,
        score: 0,

        start() {
            this.score = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud varuna-theme">
          <div class="hud-header">
            <h2>🧱 Varuna's Flood Mastery</h2>
            <p>Click rising water tiles to build Dams!</p>
          </div>
          <div class="hud-content">
            <div class="flood-grid" id="floodGrid"></div>
            <div class="flood-score">Dams Built: <span id="dScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala7Games.varunaFlood.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            // 4x4 grid
            const grid = document.getElementById('floodGrid');
            for (let i = 0; i < 16; i++) {
                const d = document.createElement('div');
                d.className = 'flood-cell';
                d.onclick = () => this.dam(d);
                grid.appendChild(d);
            }

            this.isPlaying = true;
            this.floodLoop = setInterval(() => this.surge(), 800);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        surge() {
            if (!this.isPlaying) return;
            const cells = document.querySelectorAll('.flood-cell:not(.water):not(.dam)');
            if (cells.length === 0) return;
            const t = cells[Math.floor(Math.random() * cells.length)];
            t.classList.add('water');

            // Fail condition check implied -> too much water = bad
        },

        dam(el) {
            if (el.classList.contains('water')) {
                el.classList.remove('water');
                el.classList.add('dam');
                this.score++;
                document.getElementById('dScore').textContent = this.score;
                if (this.score >= 8) this.complete();
            }
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.floodLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🧱</div>
        <div class="victory-text">Waters Bound!</div>
        <div class="verse-quote">"Varuna dug a path for the sun."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala7Games.varunaFlood.close()">Enforce Law</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.floodLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Vasiṣṭha's Star Descent (Catch)
    // Catch falling stars in basket/web
    // ============================================
    starDescent: {
        container: null,
        score: 0,
        playerX: 50,
        isPlaying: false,
        stars: [],

        start() {
            this.score = 0;
            this.playerX = 50;
            this.stars = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud star-descent-theme">
          <div class="hud-header">
            <h2>🌠 Vasiṣṭha's Star Descent</h2>
            <p>Catch the falling celestial fires!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="star-field" id="starField">
              <div class="catcher" id="catcher">🧺</div>
            </div>
            <div class="star-score">Stars: <span id="sCount">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala7Games.starDescent.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const field = document.getElementById('starField');
            field.onmousemove = (e) => {
                const rect = field.getBoundingClientRect();
                this.playerX = ((e.clientX - rect.left) / rect.width) * 100;
                document.getElementById('catcher').style.left = this.playerX + '%';
            };

            this.isPlaying = true;
            this.spawnLoop = setInterval(() => this.spawnStar(), 1000);
            requestAnimationFrame(() => this.update());

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnStar() {
            if (!this.isPlaying) return;
            const s = document.createElement('div');
            s.className = 'falling-star';
            s.style.left = (Math.random() * 90 + 5) + '%';
            s.style.top = '-10%';
            document.getElementById('starField').appendChild(s);
            this.stars.push({ el: s, y: -10, x: parseFloat(s.style.left) });
        },

        update() {
            if (!this.isPlaying) return;

            this.stars.forEach((s, i) => {
                s.y += 1.5;
                s.el.style.top = s.y + '%';

                // Catch
                if (s.y > 85 && s.y < 95) {
                    if (Math.abs(s.x - this.playerX) < 10) {
                        s.el.remove();
                        this.stars.splice(i, 1);
                        this.score++;
                        document.getElementById('sCount').textContent = this.score;
                        if (this.score >= 10) this.complete();
                        return;
                    }
                }

                if (s.y > 100) {
                    s.el.remove();
                    this.stars.splice(i, 1);
                }
            });

            requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌠</div>
        <div class="victory-text">Fires Caught!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala7Games.starDescent.close()">Light Lamps</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Indra-Varuna Thunder Pact (Duo Combat)
    // Switch weapons Z/X to hit specific enemies
    // ============================================
    thunderPact: {
        container: null,
        mode: 'indra', // or 'varuna'
        score: 0,
        isPlaying: false,

        start() {
            this.mode = 'indra';
            this.score = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud pact-theme">
          <div class="hud-header">
            <h2>⚡ Indra-Varuna Pact</h2>
            <p>Click to Attack! Press <b>X</b> to Swap Gods!</p>
            <p style="font-size:0.8rem">Indra ⚡ hits Red Demons. Varuna 🌊 hits Blue Demons.</p>
          </div>
          <div class="hud-content">
             <div class="pact-arena" id="pactArena">
               <div class="god-avatar indra" id="godAvatar">⚡</div>
             </div>
             <div class="pact-score">Pact: <span id="pScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala7Games.thunderPact.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.addEventListener('keydown', (e) => {
                if (e.key === 'x' || e.key === 'X') this.swap();
            });

            document.getElementById('pactArena').onmousedown = (e) => {
                if (e.target.classList.contains('pact-demon')) this.hit(e.target);
            };

            this.isPlaying = true;
            this.spawnLoop = setInterval(() => this.spawn(), 1000);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        swap() {
            this.mode = this.mode === 'indra' ? 'varuna' : 'indra';
            const av = document.getElementById('godAvatar');
            av.className = `god-avatar ${this.mode}`;
            av.textContent = this.mode === 'indra' ? '⚡' : '🌊';
        },

        spawn() {
            if (!this.isPlaying) return;
            const d = document.createElement('div');
            const type = Math.random() > 0.5 ? 'red' : 'blue';
            d.className = `pact-demon ${type}`;
            d.style.left = (Math.random() * 80 + 10) + '%';
            d.style.top = (Math.random() * 80 + 10) + '%';
            document.getElementById('pactArena').appendChild(d);

            setTimeout(() => { if (d.parentNode) d.remove(); }, 2000);
        },

        hit(el) {
            const isRed = el.classList.contains('red');
            // Indra (Thunder) hits Red. Varuna (Water) hits Blue.
            const correct = (this.mode === 'indra' && isRed) || (this.mode === 'varuna' && !isRed);

            if (correct) {
                el.remove();
                this.score++;
                document.getElementById('pScore').textContent = this.score;
                if (this.score >= 10) this.complete();
            } else {
                // Wrong hit penalty or shake
                const av = document.getElementById('godAvatar');
                av.classList.add('shake');
                setTimeout(() => av.classList.remove('shake'), 200);
            }
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🤝</div>
        <div class="victory-text">Pact Sealed!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala7Games.thunderPact.close()">Command Together</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            if (this.container) this.container.remove();
        }
    }
};
/**
 * Mandala 8 Genshin-Style Mini-Games
 * Theme: Kaṇva-Āṅgirasa Valor
 * Fixed HUD System - No Scrolling
 */

const Mandala8Games = {

    // ============================================
    // GAME 1: Kaṇva's Prosody Symphony (Rhythm/Conductor)
    // Match verse rhythms, orchestral swells
    // ============================================
    prosodySymphony: {
        container: null,
        score: 0,
        isPlaying: false,
        beats: [],

        start() {
            this.score = 0;
            this.beats = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud prosody-theme">
          <div class="hud-header">
            <h2>🎼 Kaṇva's Prosody Symphony</h2>
            <p>Tap Space / Click when the notes hit the Conductor's Wand!</p>
          </div>
          <div class="hud-content">
            <div class="symphony-stage">
              <div class="conductor-line" id="condLine"></div>
              <div class="note-stream" id="noteStream"></div>
            </div>
            <div class="symphony-ui">
              <div class="resonance">Resonance: <span id="pScore">0</span>%</div>
            </div>
            <div id="pMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startSymphonyBtn">Raise Baton</button>
            <button class="vn-btn-skip" onclick="Mandala8Games.prosodySymphony.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.container.onmousedown = () => this.tap();
            document.addEventListener('keydown', (e) => { if (e.code === 'Space') this.tap(); });
            document.getElementById('startSymphonyBtn').onclick = () => this.conduct();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        conduct() {
            document.getElementById('startSymphonyBtn').style.display = 'none';
            this.isPlaying = true;
            this.spawnLoop = setInterval(() => this.spawnNote(), 800);
            requestAnimationFrame(() => this.update());
        },

        spawnNote() {
            if (!this.isPlaying) return;
            const n = document.createElement('div');
            n.className = 'music-note';
            n.textContent = ['🎵', '🎶', '🎼'][Math.floor(Math.random() * 3)];
            n.style.left = '100%';
            document.getElementById('noteStream').appendChild(n);
            this.beats.push({ el: n, x: 100, hit: false });
        },

        update() {
            if (!this.isPlaying) return;

            this.beats.forEach((b, i) => {
                b.x -= 1.5;
                b.el.style.left = b.x + '%';

                // Miss check
                if (b.x < 10 && !b.hit) {
                    b.hit = true;
                    b.el.classList.add('missed');
                    this.showFeedback('Miss', 'miss');
                }

                if (b.x < -10) {
                    b.el.remove();
                    this.beats.splice(i, 1);
                }
            });

            if (this.score >= 100) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        tap() {
            if (!this.isPlaying) return;
            // Hit zone is ~20% (left side)
            const hit = this.beats.find(b => b.x > 15 && b.x < 25 && !b.hit);

            if (hit) {
                hit.hit = true;
                hit.el.classList.add('hit');
                hit.el.style.opacity = 0;
                this.score += 5;
                document.getElementById('pScore').textContent = this.score;
                this.showFeedback('Perfect!', 'perfect');

                // Swell effect
                document.getElementById('condLine').classList.add('pulse');
                setTimeout(() => document.getElementById('condLine').classList.remove('pulse'), 100);
            }
        },

        showFeedback(text, type) {
            const fb = document.getElementById('pMsg');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 300);
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🎼</div>
        <div class="victory-text">Symphony Complete!</div>
        <div class="verse-quote">"Sing the song of Order, rhythmic and vast."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala8Games.prosodySymphony.close()">Master Meter</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Āṅgirasa's Heroic Clash (Brawler/Swap)
    // Swap gods to use abilities
    // ============================================
    heroicClash: {
        container: null,
        god: 'agni', // agni, indra, brhaspati
        score: 0,
        isPlaying: false,
        enemies: [],

        start() {
            this.god = 'agni';
            this.score = 0;
            this.enemies = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud clash-theme">
          <div class="hud-header">
            <h2>⚔️ Āṅgirasa's Heroic Clash</h2>
            <p>Click to Attack! Press 1 (Agni), 2 (Indra), 3 (Brhaspati) to Swap.</p>
          </div>
          <div class="hud-content">
            <div class="clash-arena" id="arena">
              <div class="hero agni" id="hero">🔥</div>
            </div>
            <div class="clash-ui">
              <div class="god-select">
                <div class="g-icon active" id="g1">1:🔥</div>
                <div class="g-icon" id="g2">2:⚡</div>
                <div class="g-icon" id="g3">3:🔮</div>
              </div>
              <div>Glory: <span id="cScore">0</span></div>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala8Games.heroicClash.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            // Controls
            document.addEventListener('keydown', (e) => {
                if (e.key === '1') this.swap('agni');
                if (e.key === '2') this.swap('indra');
                if (e.key === '3') this.swap('brhaspati');
            });
            document.getElementById('arena').onmousedown = (e) => this.attack(e);

            this.isPlaying = true;
            this.spawnLoop = setInterval(() => this.spawnEnemy(), 1200);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        swap(god) {
            if (!this.isPlaying) return;
            this.god = god;
            const h = document.getElementById('hero');
            h.className = `hero ${god}`;
            h.textContent = god === 'agni' ? '🔥' : (god === 'indra' ? '⚡' : '🔮');

            document.querySelectorAll('.g-icon').forEach(el => el.classList.remove('active'));
            if (god === 'agni') document.getElementById('g1').classList.add('active');
            if (god === 'indra') document.getElementById('g2').classList.add('active');
            if (god === 'brhaspati') document.getElementById('g3').classList.add('active');
        },

        spawnEnemy() {
            if (!this.isPlaying) return;
            const en = document.createElement('div');
            // Types: Ice (weak to fire), Shield (weak to thunder), Ghost (weak to magic)
            const type = Math.random() < 0.33 ? 'ice' : (Math.random() < 0.5 ? 'shield' : 'ghost');
            en.className = `clash-enemy ${type}`;
            en.textContent = type === 'ice' ? '❄️' : (type === 'shield' ? '🛡️' : '👻');
            en.style.left = (Math.random() * 80 + 10) + '%';
            en.style.top = (Math.random() * 60 + 20) + '%';

            document.getElementById('arena').appendChild(en);

            setTimeout(() => { if (en.parentNode) en.remove(); }, 2000); // Disappear
        },

        attack(e) {
            if (!this.isPlaying) return;
            if (e.target.classList.contains('clash-enemy')) {
                const en = e.target;
                let effective = false;

                if (this.god === 'agni' && en.classList.contains('ice')) effective = true;
                if (this.god === 'indra' && en.classList.contains('shield')) effective = true;
                if (this.god === 'brhaspati' && en.classList.contains('ghost')) effective = true;

                if (effective) {
                    en.classList.add('die');
                    setTimeout(() => en.remove(), 200);
                    this.score += 100;
                    document.getElementById('cScore').textContent = this.score;
                    if (this.score >= 800) this.complete();

                    // FX
                    const fx = document.createElement('div');
                    fx.className = 'hit-fx';
                    fx.style.left = en.style.left;
                    fx.style.top = en.style.top;
                    document.getElementById('arena').appendChild(fx);
                    setTimeout(() => fx.remove(), 300);

                } else {
                    // ineffective
                    en.classList.add('shake');
                    setTimeout(() => en.classList.remove('shake'), 200);
                }
            }
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">⚔️</div>
        <div class="victory-text">Victory Secured!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala8Games.heroicClash.close()">Honor Heroes</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Valkhilya's Enigmatic Flight (Riddle)
    // Fly and pick correct answer
    // ============================================
    enigmaticFlight: {
        container: null,
        isPlaying: false,
        riddles: [
            { q: "Golden wing, solar eye?", a: "🦅", options: ["🦅", "🐀", "🐟"] },
            { q: "Born from water, kindles fire?", a: "🪷", options: ["🔥", "🪷", "🪵"] },
            { q: "Two birds on a tree?", a: "🌳", options: ["🌳", "⛰️", "🏠"] }
        ],
        currentRiddle: 0,
        playerX: 50,

        start() {
            this.currentRiddle = 0;
            this.playerX = 50;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud valk-theme">
          <div class="hud-header">
            <h2>🦅 Valkhilya's Enigmatic Flight</h2>
            <p>Move mouse to guide the bird to the correct answer!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="sky-riddle-field" id="skyField">
              <div class="riddle-text" id="rText"></div>
              <div class="valk-player" id="vPlayer">🦅</div>
              <div class="option-row" id="optRow"></div>
            </div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala8Games.enigmaticFlight.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const field = document.getElementById('skyField');
            field.onmousemove = (e) => {
                const rect = field.getBoundingClientRect();
                this.playerX = ((e.clientX - rect.left) / rect.width) * 100;
                document.getElementById('vPlayer').style.left = this.playerX + '%';
            };

            this.isPlaying = true;
            this.presentRiddle();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        presentRiddle() {
            const r = this.riddles[this.currentRiddle];
            document.getElementById('rText').textContent = r.q;

            const row = document.getElementById('optRow');
            row.innerHTML = '';

            // Shuffle options physically
            const opts = [...r.options].sort(() => Math.random() - 0.5);

            opts.forEach(opt => {
                const o = document.createElement('div');
                o.className = 'riddle-opt';
                o.textContent = opt;
                // Check collision loop will handle interaction
                row.appendChild(o);
            });

            // Start checking collision
            this.checkLoop = setInterval(() => this.checkCollision(r.a), 100);
        },

        checkCollision(ans) {
            if (!this.isPlaying) return;

            // Simple logic: if player X aligns with option X and "dives" (click) or just hovers long enough?
            // Let's make options rise up towards player or player fly down?
            // Simpler: Options move UP. Player must intercept correct one.

            const opts = document.querySelectorAll('.riddle-opt');
            opts.forEach(o => {
                let top = parseFloat(o.style.top) || 80;
                top -= 1;
                o.style.top = top + '%';

                // Collision
                if (top < 15) { // Player is at ~10% top usually or 10% bottom?
                    // Player at top in this design
                    const oRect = o.getBoundingClientRect();
                    const pRect = document.getElementById('vPlayer').getBoundingClientRect();

                    if (!(oRect.right < pRect.left || oRect.left > pRect.right || oRect.bottom < pRect.top || oRect.top > pRect.bottom)) {
                        // Hit
                        clearInterval(this.checkLoop);
                        if (o.textContent === ans) {
                            // Correct
                            this.currentRiddle++;
                            if (this.currentRiddle >= this.riddles.length) this.complete();
                            else this.presentRiddle();
                        } else {
                            // Wrong
                            this.fail();
                        }
                    }
                }

                if (top < -10) {
                    // Missed all? Reset riddle
                    o.style.top = '100%';
                }
            });
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.checkLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🦅</div>
        <div class="victory-text">Riddles Solved!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala8Games.enigmaticFlight.close()">Receive Wisdom</button>
      `;
        },

        fail() {
            this.isPlaying = false;
            clearInterval(this.checkLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text" style="color:#f00">Mystery Remains...</div>
        <button class="vn-btn" onclick="Mandala8Games.enigmaticFlight.start()">Retry</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.checkLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Pantheon Victory Parade (March)
    // Rhythm/Tap to march
    // ============================================
    victoryParade: {
        container: null,
        step: 0,
        isPlaying: false,

        start() {
            this.step = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud parade-theme">
          <div class="hud-header">
            <h2>🎺 Pantheon Victory Parade</h2>
            <p>Left / Right Arrows to march in time!</p>
          </div>
          <div class="hud-content">
            <div class="parade-road">
               <div class="parade-group" id="paradeGroup">
                 <span>🐘</span><span>🐎</span><span>🐅</span>
               </div>
            </div>
            <div class="step-indicator">
              <div class="arrow-l">⬅️</div>
              <div class="arrow-r">➡️</div>
            </div>
            <div class="parade-score">Steps: <span id="vSteps">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala8Games.victoryParade.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.addEventListener('keydown', (e) => this.march(e));
            this.isPlaying = true;

            this.targetKey = 'ArrowLeft';
            this.highlightArrow();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        highlightArrow() {
            document.querySelector('.arrow-l').classList.toggle('active', this.targetKey === 'ArrowLeft');
            document.querySelector('.arrow-r').classList.toggle('active', this.targetKey === 'ArrowRight');
        },

        march(e) {
            if (!this.isPlaying) return;
            if (e.key === this.targetKey) {
                this.step++;
                document.getElementById('vSteps').textContent = this.step;

                // Anim march
                const p = document.getElementById('paradeGroup');
                p.style.transform = `translateY(${this.step % 2 === 0 ? -5 : 5}px)`;

                // Correct
                const road = document.querySelector('.parade-road');
                // create confetti/flower
                const f = document.createElement('div');
                f.className = 'flower';
                f.textContent = '🌸';
                f.style.left = Math.random() * 80 + 10 + '%';
                f.style.top = '10%';
                road.appendChild(f);

                // Next step
                this.targetKey = this.targetKey === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
                this.highlightArrow();

                if (this.step >= 20) this.complete();
            } else {
                // Trip
                document.getElementById('paradeGroup').classList.add('shake');
                setTimeout(() => document.getElementById('paradeGroup').classList.remove('shake'), 200);
            }
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🎺</div>
        <div class="victory-text">Triumph!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala8Games.victoryParade.close()">Join Celebration</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Echoing Valor Relay (QTE/Timing)
    // Hit button when ring overlaps
    // ============================================
    valorRelay: {
        container: null,
        relays: 0,
        isPlaying: false,

        start() {
            this.relays = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud echo-theme">
          <div class="hud-header">
            <h2>📢 Echoing Valor Relay</h2>
            <p>Press Space / Click exactly when the Echo Ring overlaps the Core!</p>
          </div>
          <div class="hud-content">
            <div class="echo-field">
               <div class="echo-core" id="core" onclick="Mandala8Games.valorRelay.hit()">🕉️</div>
               <div class="echo-ring" id="ring"></div>
            </div>
            <div class="echo-stats">Echoes: <span id="eCount">0</span></div>
            <div id="eMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala8Games.valorRelay.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.addEventListener('keydown', (e) => { if (e.code === 'Space') this.hit(); });

            this.isPlaying = true;
            this.startRing();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        startRing() {
            const ring = document.getElementById('ring');
            ring.classList.remove('animating');
            void ring.offsetWidth; // reset
            ring.classList.add('animating');
        },

        hit() {
            if (!this.isPlaying) return;
            const ring = document.getElementById('ring');
            const rect = ring.getBoundingClientRect();
            const core = document.getElementById('core').getBoundingClientRect();

            // Calculate scale/distance difference
            // Ring starts big (scale 2) goes to scale 1. Core is scale 1.
            // We check if animation is near end (scale ~1)

            // Simple way: check width relative to core width
            const ratio = rect.width / core.width;

            if (ratio > 0.9 && ratio < 1.3) {
                this.relays++;
                document.getElementById('eCount').textContent = this.relays;
                this.showFeedback('Echo!', 'perfect');

                // Ripple Visual
                const r = document.createElement('div');
                r.className = 'echo-ripple';
                document.querySelector('.echo-field').appendChild(r);
                setTimeout(() => r.remove(), 500);

                if (this.relays >= 5) setTimeout(() => this.complete(), 500);
                else this.startRing();

            } else {
                this.showFeedback('Miss', 'miss');
                this.startRing(); // Restart
            }
        },

        showFeedback(text, type) {
            const fb = document.getElementById('eMsg');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 300);
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">📢</div>
        <div class="victory-text">Voice Resounds!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala8Games.valorRelay.close()">Spread Valor</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    }
};
/**
 * Mandala 9 Genshin-Style Mini-Games
 * Theme: Soma Pavamana's Pure Ecstasy
 * Fixed HUD System - No Scrolling
 */

const Mandala9Games = {

    // ============================================
    // GAME 1: Pavamana's Golden Stream (Channel/Filter)
    // Connect pipes to filter juice
    // ============================================
    pavamanaStream: {
        container: null,
        isPlaying: false,
        gridSize: 5,
        tiles: [],

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud soma-stream-theme">
          <div class="hud-header">
            <h2>🍯 Pavamana's Golden Stream</h2>
            <p>Rotate the Sieves to channel purity to the Vat!</p>
          </div>
          <div class="hud-content">
            <div class="stream-grid" id="streamGrid"></div>
            <div id="strMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala9Games.pavamanaStream.check()">Pour Soma</button>
            <button class="vn-btn-skip" onclick="Mandala9Games.pavamanaStream.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.initGrid();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        initGrid() {
            // Simplified linear puzzle for demo
            // S -> Pipe -> Sieve -> Pipe -> Sieve -> Vat
            const config = [
                { type: 'source', rot: 0, fixed: true, char: '🍶' }, // Source
                { type: 'pipe', rot: 90, char: '║' },
                { type: 'sieve', rot: 180, char: '🕸️' }, // Wool filter
                { type: 'pipe', rot: 0, char: '║' },
                { type: 'vat', rot: 0, fixed: true, char: '🏺' } // Dest
            ];

            const grid = document.getElementById('streamGrid');
            grid.innerHTML = '';
            this.tiles = [];

            config.forEach((c, i) => {
                const d = document.createElement('div');
                d.className = 'stream-tile ' + c.type;
                d.textContent = c.char;

                let rot = c.fixed ? c.rot : Math.floor(Math.random() * 4) * 90;
                d.style.transform = `rotate(${rot}deg)`;

                // Correct is 0 deg for vertical flow in this layout (flex-row or col?)
                // Let's make it a Flex Row for simplicity -> Flow Right
                // So pipes should be horizontal (=) i.e. 90deg from vertical or just use horiz char
                // Let's say all correct rot is 0

                if (!c.fixed) {
                    d.onclick = () => {
                        rot = (rot + 90) % 360;
                        d.style.transform = `rotate(${rot}deg)`;
                        this.tiles[i].currentRot = rot;
                    };
                }

                grid.appendChild(d);
                this.tiles.push({ el: d, type: c.type, currentRot: rot, targetRot: 0 }); // Target 0 for all
            });
        },

        check() {
            const allAligned = this.tiles.every(t => t.currentRot % 180 === 0); // Allow 180 flips for pipes

            if (allAligned) {
                this.tiles.forEach(t => t.el.classList.add('flowing'));
                document.getElementById('strMsg').textContent = "Purity Flows!";
                document.getElementById('strMsg').style.opacity = 1;
                setTimeout(() => this.complete(), 1000);
            } else {
                document.getElementById('strMsg').textContent = "Flow Blocked!";
                document.getElementById('strMsg').style.opacity = 1;
                setTimeout(() => document.getElementById('strMsg').style.opacity = 0, 500);
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🍯</div>
        <div class="victory-text">Pure Nectar!</div>
        <div class="verse-quote">"Flow, Soma, flow for Indra!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala9Games.pavamanaStream.close()">Drink Deep</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Soma Frenzy Press (Clicker/Mash)
    // Rapid click to crush stalks
    // ============================================
    frenzyPress: {
        container: null,
        juice: 0,
        target: 100,
        isPlaying: false,

        start() {
            this.juice = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud press-theme">
          <div class="hud-header">
            <h2>🔨 Soma Frenzy Press</h2>
            <p>MASH Space or Click rapidly to crush the stalks!</p>
          </div>
          <div class="hud-content">
            <div class="press-machine">
               <div class="stone-press" id="stone">🪨</div>
               <div class="stalk-pile">🌿🌿🌿</div>
            </div>
            <div class="juice-vat">
              <div class="juice-fill" id="jFill"></div>
            </div>
            <div class="press-score">Ecstasy: <span id="jScore">0</span>%</div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala9Games.frenzyPress.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.container.onmousedown = () => this.crush();
            document.addEventListener('keydown', (e) => { if (e.code === 'Space') this.crush(); });

            this.isPlaying = true;
            this.drainLoop = setInterval(() => {
                if (this.juice > 0) {
                    this.juice -= 0.5;
                    this.updateFill();
                }
            }, 100);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        crush() {
            if (!this.isPlaying) return;
            this.juice += 5;
            if (this.juice > 100) this.juice = 100;
            this.updateFill();

            // Anim
            const s = document.getElementById('stone');
            s.classList.remove('anim');
            void s.offsetWidth;
            s.classList.add('anim');

            // Splash fx
            if (Math.random() > 0.7) this.createSplash();

            if (this.juice >= 100) this.complete();
        },

        updateFill() {
            document.getElementById('jFill').style.height = this.juice + '%';
            document.getElementById('jScore').textContent = Math.floor(this.juice);
        },

        createSplash() {
            const sp = document.createElement('div');
            sp.className = 'soma-splash';
            sp.style.left = '50%';
            sp.style.top = '60%';
            document.querySelector('.press-machine').appendChild(sp);
            setTimeout(() => sp.remove(), 500);
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.drainLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🥴</div>
        <div class="victory-text">Frenzy Achieved!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala9Games.frenzyPress.close()">Enter Trance</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.drainLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Radiant Strain Infusion (Color Mix)
    // Mix colors to match target
    // ============================================
    strainInfusion: {
        container: null,
        currentMix: [0, 0, 0], // RGB
        targetColor: [255, 215, 0], // Gold
        isPlaying: false,

        start() {
            this.currentMix = [50, 50, 50];
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud infusion-theme">
          <div class="hud-header">
            <h2>⚗️ Radiant Strain Infusion</h2>
            <p>Add Red, Green, Blue strains to create Golden Soma!</p>
          </div>
          <div class="hud-content">
            <div class="flask-container">
               <div class="flask" id="flask" style="background:rgb(50,50,50)"></div>
               <div class="target-swatch" title="Target: Gold"></div>
            </div>
            <div class="infusion-controls">
              <button class="chem-btn red" onclick="Mandala9Games.strainInfusion.add(0)">Red Strain</button>
              <button class="chem-btn green" onclick="Mandala9Games.strainInfusion.add(1)">Green Strain</button>
              <button class="chem-btn blue" onclick="Mandala9Games.strainInfusion.add(2)">Blue Strain</button>
            </div>
            <div id="iMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala9Games.strainInfusion.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);
            this.isPlaying = true;
            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        add(channel) {
            if (!this.isPlaying) return;
            this.currentMix[channel] += 30;
            if (this.currentMix[channel] > 255) this.currentMix[channel] = 255;

            const col = `rgb(${this.currentMix[0]}, ${this.currentMix[1]}, ${this.currentMix[2]})`;
            document.getElementById('flask').style.background = col;
            document.getElementById('flask').style.boxShadow = `0 0 20px ${col}`;

            this.checkMatch();
        },

        checkMatch() {
            // Gold is approx 255, 215, 0
            const [r, g, b] = this.currentMix;
            // Allow wide tolerance for gameplay fun
            if (r > 200 && g > 180 && b < 100) {
                document.getElementById('iMsg').textContent = "Divine Hue!";
                document.getElementById('iMsg').style.opacity = 1;
                setTimeout(() => this.complete(), 800);
            }
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">✨</div>
        <div class="victory-text">God-Brew Infused!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala9Games.strainInfusion.close()">Drink Vision</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Pavamana Rapids Flow (Dodge/Collect)
    // Navigate river avoiding rocks
    // ============================================
    rapidsFlow: {
        container: null,
        playerX: 50,
        score: 0,
        isPlaying: false,
        obstacles: [],

        start() {
            this.score = 0;
            this.obstacles = [];
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud rapids-theme">
          <div class="hud-header">
            <h2>🚣 Pavamana Rapids Flow</h2>
            <p>Move mouse to steer! Collect Drops, Avoid Whirlpools.</p>
          </div>
          <div class="hud-content no-padding">
            <div class="river-run" id="riverRun">
              <div class="raft" id="raft">🚣</div>
            </div>
            <div class="rapids-score">Drops: <span id="rPCount">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala9Games.rapidsFlow.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const river = document.getElementById('riverRun');
            river.onmousemove = (e) => {
                const rect = river.getBoundingClientRect();
                this.playerX = ((e.clientX - rect.left) / rect.width) * 100;
                document.getElementById('raft').style.left = this.playerX + '%';
            };

            this.isPlaying = true;
            this.spawnLoop = setInterval(() => this.spawn(), 500);
            requestAnimationFrame(() => this.update());

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawn() {
            if (!this.isPlaying) return;
            const type = Math.random() > 0.6 ? 'drop' : 'rock'; // More dangerous 
            const item = document.createElement('div');
            item.className = type === 'drop' ? 'soma-drop' : 'whirlpool';
            item.textContent = type === 'drop' ? '💧' : '🌀';
            item.style.left = (Math.random() * 90 + 5) + '%';
            item.style.top = '-10%';
            document.getElementById('riverRun').appendChild(item);
            this.obstacles.push({ el: item, y: -10, type: type, x: parseFloat(item.style.left) });
        },

        update() {
            if (!this.isPlaying) return;

            this.obstacles.forEach((o, i) => {
                o.y += 1.5;
                o.el.style.top = o.y + '%';

                // Hit check
                if (o.y > 80 && o.y < 90) {
                    if (Math.abs(o.x - this.playerX) < 10) {
                        o.el.remove();
                        this.obstacles.splice(i, 1);

                        if (o.type === 'drop') {
                            this.score += 10;
                            document.getElementById('rPCount').textContent = this.score;
                        } else {
                            // Hit rock
                            document.getElementById('raft').classList.add('shake');
                            setTimeout(() => document.getElementById('raft').classList.remove('shake'), 200);
                        }
                    }
                }

                if (o.y > 105) {
                    o.el.remove();
                    this.obstacles.splice(i, 1);
                }
            });

            if (this.score >= 100) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🚣</div>
        <div class="victory-text">Rapids Conquered!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala9Games.rapidsFlow.close()">Collect Bounty</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Climactic Soma Offering (Hold/Charge)
    // Charge meter to burst
    // ============================================
    somaOffering: {
        container: null,
        charge: 0,
        isPlaying: false,

        start() {
            this.charge = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud offering-theme">
          <div class="hud-header">
            <h2>🔥 Climactic Soma Offering</h2>
            <p>HOLD CLICK to channel the offering! Release before overload!</p>
          </div>
          <div class="hud-content">
             <div class="fire-altar">
               <div class="fire-core" id="fireCore">🔥</div>
               <div class="charge-aura" id="fireAura"></div>
             </div>
             <div class="offering-msg" id="offMsg">Channel...</div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala9Games.somaOffering.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const altar = document.querySelector('.fire-altar');
            altar.onmousedown = () => this.startCharge();
            altar.onmouseup = () => this.release();
            altar.onmouseleave = () => this.release();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        startCharge() {
            this.isPlaying = true;
            this.chargeLoop = setInterval(() => {
                this.charge += 2;
                const scale = 1 + (this.charge / 50);
                document.getElementById('fireAura').style.transform = `scale(${scale})`;
                document.getElementById('fireAura').style.opacity = this.charge / 100;

                if (this.charge > 120) {
                    this.fail(); // Overload
                }
            }, 50);
        },

        release() {
            if (!this.isPlaying) return;
            clearInterval(this.chargeLoop);
            this.isPlaying = false;

            if (this.charge > 80 && this.charge <= 120) {
                this.complete();
            } else {
                document.getElementById('offMsg').textContent = "Fizzled...";
                setTimeout(() => this.reset(), 1000);
            }
        },

        reset() {
            this.charge = 0;
            document.getElementById('fireAura').style.transform = 'scale(1)';
            document.getElementById('fireAura').style.opacity = 0;
            document.getElementById('offMsg').textContent = "Channel...";
        },

        fail() {
            clearInterval(this.chargeLoop);
            this.isPlaying = false;
            document.getElementById('offMsg').textContent = "OVERLOAD!";
            document.getElementById('fireCore').classList.add('shake');
            setTimeout(() => {
                document.getElementById('fireCore').classList.remove('shake');
                this.reset();
            }, 1000);
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🎆</div>
        <div class="victory-text">Gods Accept!</div>
        <div class="verse-quote">"The drop descends onto the fire, the Bull into the sea!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala9Games.somaOffering.close()">Ascend</button>
      `;
        },

        close() {
            clearInterval(this.chargeLoop);
            if (this.container) this.container.remove();
        }
    }
};
/**
 * Mandala 10 Genshin-Style Mini-Games
 * Theme: Philosophical Cosmos Unveiled
 * Fixed HUD System - No Scrolling
 */

const Mandala10Games = {

    // ============================================
    // GAME 1: Purusha's Grand Sacrifice (Jigsaw/Puzzle)
    // Reassemble the cosmic man
    // ============================================
    purushaSacrifice: {
        container: null,
        pieces: [],
        slots: [],
        dragged: null,

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud purusha-theme">
          <div class="hud-header">
            <h2>🌌 Purusha's Grand Sacrifice</h2>
            <p>Drag the Essence Parts to reform the Cosmos!</p>
          </div>
          <div class="hud-content">
            <div class="cosmic-slots" id="slots">
               <div class="slot" data-part="head">Head (Heaven)</div>
               <div class="slot" data-part="eyes">Eyes (Sun)</div>
               <div class="slot" data-part="breath">Breath (Wind)</div>
               <div class="slot" data-part="feet">Feet (Earth)</div>
            </div>
            <div class="cosmic-pieces" id="pieces">
               <!-- Draggables -->
            </div>
            <div id="pMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala10Games.purushaSacrifice.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.initPieces();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        initPieces() {
            const parts = [
                { id: 'head', icon: '🌌', label: 'Cosmic Head' },
                { id: 'eyes', icon: '☀️', label: 'Solar Eyes' },
                { id: 'breath', icon: '🌬️', label: 'Life Breath' },
                { id: 'feet', icon: '🌍', label: 'Earth Feet' }
            ];

            // Shuffle
            parts.sort(() => Math.random() - 0.5);

            const pContainer = document.getElementById('pieces');
            parts.forEach(p => {
                const d = document.createElement('div');
                d.className = 'essence-piece';
                d.draggable = true;
                d.textContent = p.icon;
                d.dataset.id = p.id;

                d.ondragstart = (e) => {
                    this.dragged = d;
                    e.dataTransfer.setData('text/plain', p.id);
                };

                pContainer.appendChild(d);
            });

            // Drop zones
            document.querySelectorAll('.slot').forEach(s => {
                s.ondragover = (e) => e.preventDefault();
                s.ondrop = (e) => this.drop(e, s);
            });
        },

        drop(e, slot) {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain');
            if (id === slot.dataset.part) {
                slot.innerHTML = '';
                slot.appendChild(this.dragged);
                slot.classList.add('filled');
                this.dragged.draggable = false;
                this.checkWin();
            }
        },

        checkWin() {
            const filled = document.querySelectorAll('.slot.filled');
            if (filled.length === 4) {
                document.getElementById('pMsg').textContent = "Universe Reborn!";
                document.getElementById('pMsg').style.opacity = 1;
                setTimeout(() => this.complete(), 1000);
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌌</div>
        <div class="victory-text">Cosmos Formed!</div>
        <div class="verse-quote">"From his mind the Moon was born, from his eye the Sun."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.purushaSacrifice.close()">Witness Creation</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Nasadiya Void Meditation (Explorer/Choice)
    // Probe the mist, choose paths
    // ============================================
    nasadiyaVoid: {
        container: null,
        isPlaying: false,
        depth: 0,

        start() {
            this.depth = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud nasadiya-theme">
          <div class="hud-header">
            <h2>🌑 Nasadiya Void Meditation</h2>
            <p>Neither Being nor Non-Being... Probe the mystery.</p>
          </div>
          <div class="hud-content">
            <div class="void-mist" id="voidMist">
              <div class="void-spark" id="spark">✨</div>
            </div>
            <div class="void-text" id="vText">Darkness was hidden by darkness in the beginning...</div>
            <div class="void-options" id="vOptions">
               <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('desire')">Seek Desire</button>
               <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('heat')">Seek Tapas</button>
            </div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala10Games.nasadiyaVoid.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);
            this.isPlaying = true;
            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        choose(path) {
            this.depth++;
            const spark = document.getElementById('spark');
            spark.style.transform = `scale(${1 + this.depth}) filter(brightness(${100 + this.depth * 20}%))`;

            const txt = document.getElementById('vText');

            if (this.depth === 1) {
                txt.textContent = "That One breathed, windless, by its own impulse.";
                document.getElementById('vOptions').innerHTML = `
           <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('water')">Seek Water</button>
           <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('mind')">Seek Mind</button>
        `;
            } else if (this.depth === 2) {
                txt.textContent = "Who really knows? Whence was it born?";
                document.getElementById('vOptions').innerHTML = `
           <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.complete()">Question the Gods</button>
        `;
            }
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">❓</div>
        <div class="victory-text">Mystery Contemplated.</div>
        <div class="verse-quote">"He, the first origin... he knows it, or perhaps he does not know."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.nasadiyaVoid.close()">Awaken</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Nadistuti River Symphony (Music/Order)
    // Click rivers in order of flow/melody
    // ============================================
    nadistutiSymphony: {
        container: null,
        sequence: ['ganga', 'yamuna', 'sarasvati', 'sutudri'],
        current: 0,
        isPlaying: false,

        start() {
            this.current = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud rivers-theme">
          <div class="hud-header">
            <h2>🌊 Nadistuti River Symphony</h2>
            <p>Invoke the Rivers in order: Ganga -> Yamuna -> Sarasvati -> Sutudri</p>
          </div>
          <div class="hud-content">
            <div class="river-map">
               <div class="river-node" data-id="ganga" onclick="Mandala10Games.nadistutiSymphony.click('ganga')">Ganga</div>
               <div class="river-node" data-id="sutudri" onclick="Mandala10Games.nadistutiSymphony.click('sutudri')">Sutudri</div>
               <div class="river-node" data-id="yamuna" onclick="Mandala10Games.nadistutiSymphony.click('yamuna')">Yamuna</div>
               <div class="river-node" data-id="sarasvati" onclick="Mandala10Games.nadistutiSymphony.click('sarasvati')">Sarasvati</div>
            </div>
            <div id="rMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala10Games.nadistutiSymphony.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);
            this.isPlaying = true;
            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        click(id) {
            if (!this.isPlaying) return;

            if (id === this.sequence[this.current]) {
                // Correct
                const el = document.querySelector(`.river-node[data-id="${id}"]`);
                el.classList.add('active');
                this.current++;

                if (this.current >= this.sequence.length) this.complete();
            } else {
                // Wrong
                document.getElementById('rMsg').textContent = "Flow Disrupted!";
                document.getElementById('rMsg').style.opacity = 1;
                setTimeout(() => document.getElementById('rMsg').style.opacity = 0, 500);

                // Reset
                this.current = 0;
                document.querySelectorAll('.river-node').forEach(n => n.classList.remove('active'));
            }
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🏞️</div>
        <div class="victory-text">Symphony Flows!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.nadistutiSymphony.close()">Bless Land</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Celestial Veil Union (Memory/Match)
    // Match star patterns
    // ============================================
    celestialVeil: {
        container: null,
        isPlaying: false,
        selected: null,
        matches: 0,

        start() {
            this.matches = 0;
            this.selected = null;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud wedding-theme">
          <div class="hud-header">
            <h2>💍 Celestial Veil Union</h2>
            <p>Match the Bride's Veil stars to the Groom's constellations.</p>
          </div>
          <div class="hud-content">
            <div class="star-grid">
               <!-- 3 pairs -->
               <div class="star-card" data-pair="1" onclick="Mandala10Games.celestialVeil.pick(this)">⭐</div>
               <div class="star-card" data-pair="2" onclick="Mandala10Games.celestialVeil.pick(this)">🌙</div>
               <div class="star-card" data-pair="3" onclick="Mandala10Games.celestialVeil.pick(this)">☀️</div>
               <div class="star-card" data-pair="1" onclick="Mandala10Games.celestialVeil.pick(this)">⭐</div>
               <div class="star-card" data-pair="3" onclick="Mandala10Games.celestialVeil.pick(this)">☀️</div>
               <div class="star-card" data-pair="2" onclick="Mandala10Games.celestialVeil.pick(this)">🌙</div>
            </div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala10Games.celestialVeil.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);
            this.isPlaying = true;
            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        pick(el) {
            if (el.classList.contains('matched') || el === this.selected) return;

            el.classList.add('revealed');

            if (!this.selected) {
                this.selected = el;
            } else {
                // Check match
                if (this.selected.dataset.pair === el.dataset.pair) {
                    this.selected.classList.add('matched');
                    el.classList.add('matched');
                    this.matches++;
                    this.selected = null;
                    if (this.matches >= 3) setTimeout(() => this.complete(), 500);
                } else {
                    // Mismatch
                    setTimeout(() => {
                        this.selected.classList.remove('revealed');
                        el.classList.remove('revealed');
                        this.selected = null;
                    }, 500);
                }
            }
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">💍</div>
        <div class="victory-text">Union Blessed!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.celestialVeil.close()">Join Hands</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Yama's Ferry Passage (Rhythm/Timing)
    // Row boat across abyss
    // ============================================
    yamaFerry: {
        container: null,
        dist: 0,
        isPlaying: false,

        start() {
            this.dist = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud yama-theme">
          <div class="hud-header">
            <h2>🛶 Yama's Ferry Passage</h2>
            <p>Click ROW when the Oar is deep in the water (Green zone)!</p>
          </div>
          <div class="hud-content">
             <div class="abyss-water">
               <div class="ferry" id="ferry">🛶</div>
               <div class="oar-meter">
                 <div class="oar-marker" id="marker"></div>
                 <div class="oar-target"></div>
               </div>
             </div>
             <div class="ferry-status">Distance: <span id="yDist">0</span>%</div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn" id="rowBtn" onclick="Mandala10Games.yamaFerry.row()">ROW!</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);
            this.isPlaying = true;

            // Marker anim loop
            this.markerPos = 0;
            this.dir = 1;
            this.animLoop = setInterval(() => {
                this.markerPos += 2 * this.dir;
                if (this.markerPos > 95) this.dir = -1;
                if (this.markerPos < 5) this.dir = 1;
                document.getElementById('marker').style.top = this.markerPos + '%';
            }, 20);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        row() {
            if (!this.isPlaying) return;
            // Target is approx 70-90% (deep water)
            if (this.markerPos > 70 && this.markerPos < 90) {
                this.dist += 20;
                document.getElementById('yDist').textContent = this.dist;

                // Move boat
                document.getElementById('ferry').style.left = this.dist + '%';

                if (this.dist >= 100) this.complete();
            } else {
                // Miss
                document.getElementById('ferry').classList.add('shake');
                setTimeout(() => document.getElementById('ferry').classList.remove('shake'), 200);
            }
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.animLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🛶</div>
        <div class="victory-text">Ancestors Reached!</div>
        <div class="verse-quote">"Go forth, go forth upon the ancient paths."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.yamaFerry.close()">Enter Afterlife</button>
      `;
        },

        close() {
            clearInterval(this.animLoop);
            if (this.container) this.container.remove();
        }
    }
};
