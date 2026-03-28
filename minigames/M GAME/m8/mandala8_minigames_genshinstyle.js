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
