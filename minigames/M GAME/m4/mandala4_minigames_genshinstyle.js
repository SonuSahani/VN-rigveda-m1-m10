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
