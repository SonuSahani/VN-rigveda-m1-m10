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
