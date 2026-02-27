/**
 * Mandala 1 Genshin-Style Mini-Games
 * Based on Hymns of Invocation and Ritual Dawn
 * Fixed HUD System - No Scrolling
 */

const Mandala1Games = {

    // ============================================
    // GAME 1: Agni's Eternal Flame (Rhythm)
    // Tap glowing runes in sync with the beat
    // ============================================
    agniFlame: {
        container: null,
        score: 0,
        combo: 0,
        multiplier: 1,
        isPlaying: false,
        spawnInterval: null,
        gameLoop: null,
        runes: [],
        lastFrame: 0,
        _boundHandleInput: null,

        start() {
            this.score = 0;
            this.combo = 0;
            this.multiplier = 1;
            this.runes = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud agni-theme">
          <div class="hud-header">
            <h2>🔥 Agni's Eternal Flame</h2>
            <p>Tap the runes as they enter the ritual circle!</p>
          </div>
          <div class="hud-content">
            <div class="rhythm-area" id="rhythmArea">
              <div class="ritual-circle" id="targetCircle"></div>
              <div class="fire-trail" id="fireTrail"></div>
            </div>
            <div class="agni-stats">
              <div class="score-box">Score: <span id="agniScore">0</span></div>
              <div class="combo-box">Combo: <span id="agniCombo">0</span>x</div>
              <div class="multi-box">Burst: <span id="agniMulti">1.0</span>x</div>
            </div>
            <div id="agniFeedback" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startAgniBtn">Ignite Ritual</button>
            <button class="vn-btn-skip" onclick="Mandala1Games.agniFlame.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startAgniBtn').onclick = () => this.beginRitual();

            // Hit bindings (store reference for cleanup)
            this._boundHandleInput = this.handleInput.bind(this);
            document.addEventListener('keydown', this._boundHandleInput);
            this.container.addEventListener('mousedown', this._boundHandleInput);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        beginRitual() {
            document.getElementById('startAgniBtn').style.display = 'none';
            this.isPlaying = true;

            // Game Loop
            this.spawnInterval = setInterval(() => this.spawnRune(), 800);

            this.lastFrame = performance.now();
            this.gameLoop = requestAnimationFrame((t) => this.update(t));

            // End after 60 seconds
            this._endTimer = setTimeout(() => this.complete(), 60000);
        },

        spawnRune() {
            if (!this.isPlaying) return;
            const rune = document.createElement('div');
            rune.className = 'agni-rune';
            rune.innerHTML = 'ॐ';
            rune.style.left = '100%';
            document.getElementById('rhythmArea').appendChild(rune);

            this.runes.push({
                el: rune,
                x: 100,
                hit: false
            });
        },

        update(now) {
            if (!this.isPlaying) return;
            const dt = (now - this.lastFrame) / 1000;
            this.lastFrame = now;

            for (let i = this.runes.length - 1; i >= 0; i--) {
                const rune = this.runes[i];
                rune.x -= 48 * dt; // ~0.8 per frame at 60fps
                rune.el.style.left = rune.x + '%';

                // Miss check
                if (rune.x < 10 && !rune.hit) {
                    this.miss();
                    rune.hit = true;
                    rune.el.classList.add('missed');
                }

                // Cleanup
                if (rune.x < 0) {
                    rune.el.remove();
                    this.runes.splice(i, 1);
                }
            }

            this.gameLoop = requestAnimationFrame((t) => this.update(t));
        },

        handleInput(e) {
            if (!this.isPlaying) return;
            if (e.type === 'keydown' && e.key !== ' ') return;

            // Find closest rune to target (target is at 20%)
            const targetX = 20;
            const hitWindow = 5;

            const targetRune = this.runes.find(r => Math.abs(r.x - targetX) < hitWindow && !r.hit);

            if (targetRune) {
                targetRune.hit = true;
                targetRune.el.classList.add('hit');
                targetRune.el.innerHTML = '💥';
                this.hit();
            } else {
                // Penalty for spamming?
            }
        },

        hit() {
            this.combo++;
            if (this.combo > 20) this.multiplier = 4;
            else if (this.combo > 10) this.multiplier = 2;
            else this.multiplier = 1;

            // Grade based on distance from target
            const closest = this.runes.find(r => r.hit && Math.abs(r.x - 20) < 5);
            const dist = closest ? Math.abs(closest.x - 20) : 5;
            let grade, points;
            if (dist < 1.5) { grade = '✦ PERFECT!'; points = 100; }
            else if (dist < 3) { grade = '★ Great!'; points = 60; }
            else { grade = '☆ Good'; points = 30; }

            this.score += points * this.multiplier;
            this.updateUI();
            this.showFeedback(grade, dist < 1.5 ? 'perfect' : dist < 3 ? 'great' : 'good');

            // Visual feedback
            const circle = document.getElementById('targetCircle');
            if (circle) {
                circle.classList.add('pulse');
                setTimeout(() => circle.classList.remove('pulse'), 100);
            }
        },

        miss() {
            this.combo = 0;
            this.multiplier = 1;
            this.updateUI();
            this.showFeedback('Miss...', 'miss');
        },

        updateUI() {
            document.getElementById('agniScore').textContent = this.score;
            document.getElementById('agniCombo').textContent = this.combo;
            document.getElementById('agniMulti').textContent = this.multiplier.toFixed(1);
        },

        showFeedback(text, type) {
            const fb = document.getElementById('agniFeedback');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 500);
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            cancelAnimationFrame(this.gameLoop);

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🔥</div>
        <div class="victory-text">Ritual Complete!</div>
        <div class="final-score">Score: ${this.score}</div>
        <div class="verse-quote">"Agním īḷe puróhitaṃ — I laud Agni, the High Priest!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala1Games.agniFlame.close()">Collect Fire Essence</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            cancelAnimationFrame(this.gameLoop);
            clearTimeout(this._endTimer);
            if (this._boundHandleInput) {
                document.removeEventListener('keydown', this._boundHandleInput);
            }
            if (this.container) this.container.remove();
            this.container = null;
        }
    },

    // ============================================
    // GAME 2: Indra's Vajra Strike (Bullet Hell)
    // Pilot chariot, dodge bullets, charge shot
    // ============================================
    indraStrike: {
        container: null,
        playerX: 50,
        playerY: 80,
        bullets: [],
        enemies: [],
        charge: 0,
        hp: 100,
        isPlaying: false,
        keys: {},
        lastFrame: 0,
        _boundKeyDown: null,
        _boundKeyUp: null,

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud indra-theme">
          <div class="hud-header">
            <h2>⚡ Indra's Vajra Strike</h2>
            <p>Pilot the Thunder Chariot! Dodge clouds, Strike Vritra!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="game-field" id="indraField">
              <div class="player-chariot" id="playerChariot">🛒</div>
              <div class="boss-vritra" id="vritra">🐲</div>
            </div>
            <div class="hud-overlay-ui">
              <div class="hp-bar"><div class="hp-fill" id="indraHp"></div></div>
              <div class="charge-meter"><div class="charge-fill" id="indraCharge"></div></div>
              <div class="score-display">Vajra Power: <span id="indraScore">0</span></div>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startIndraBtn">Charge Chariot</button>
            <button class="vn-btn-skip" onclick="Mandala1Games.indraStrike.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startIndraBtn').onclick = () => this.battleStart();

            // Controls (store refs for cleanup)
            this._boundKeyDown = (e) => { this.keys[e.key] = true; };
            this._boundKeyUp = (e) => {
                this.keys[e.key] = false;
                if (e.code === 'Space') this.fire();
            };
            window.addEventListener('keydown', this._boundKeyDown);
            window.addEventListener('keyup', this._boundKeyUp);

            // Mouse move
            const field = document.getElementById('indraField');
            field.addEventListener('mousemove', e => {
                if (!this.isPlaying) return;
                const rect = field.getBoundingClientRect();
                this.playerX = ((e.clientX - rect.left) / rect.width) * 100;
                this.playerY = ((e.clientY - rect.top) / rect.height) * 100;
            });
            field.addEventListener('mousedown', () => this.isCharging = true);
            field.addEventListener('mouseup', () => {
                this.isCharging = false;
                this.fire();
            });

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        battleStart() {
            document.getElementById('startIndraBtn').style.display = 'none';
            this.isPlaying = true;
            this.hp = 100;
            this.charge = 0;
            this.bullets = [];
            this.score = 0;

            this.lastFrame = performance.now();
            this.gameLoop = requestAnimationFrame((t) => this.update(t));
            this.enemyLoop = setInterval(() => this.spawnPattern(), 1000);
        },

        update(now) {
            if (!this.isPlaying) return;
            const dt = (now - this.lastFrame) / 1000;
            this.lastFrame = now;

            // Update charge
            if (this.keys['Space'] || this.isCharging) {
                this.charge = Math.min(100, this.charge + 60 * dt);
            }
            const chargeEl = document.getElementById('indraCharge');
            if (chargeEl) chargeEl.style.width = this.charge + '%';

            // Move bullets (reverse iterate to safely remove)
            for (let i = this.bullets.length - 1; i >= 0; i--) {
                const b = this.bullets[i];
                b.y += b.vy * 60 * dt;
                b.x += b.vx * 60 * dt;
                b.el.style.top = b.y + '%';
                b.el.style.left = b.x + '%';

                let removed = false;

                // Collision with player
                if (b.hostile) {
                    const dx = b.x - this.playerX;
                    const dy = b.y - this.playerY;
                    if (Math.sqrt(dx * dx + dy * dy) < 5) {
                        this.hitPlayer(10);
                        b.el.remove();
                        this.bullets.splice(i, 1);
                        removed = true;
                    }
                } else {
                    // Hit boss
                    if (b.y < 10) {
                        this.score += 50;
                        const scoreEl = document.getElementById('indraScore');
                        if (scoreEl) scoreEl.textContent = this.score;
                        b.el.remove();
                        this.bullets.splice(i, 1);
                        this.bossHit();
                        removed = true;
                    }
                }

                if (!removed && (b.y > 100 || b.y < -10)) {
                    b.el.remove();
                    this.bullets.splice(i, 1);
                }
            }

            const chariot = document.getElementById('playerChariot');
            if (chariot) {
                chariot.style.left = this.playerX + '%';
                chariot.style.top = this.playerY + '%';
            }

            if (this.hp <= 0) { this.fail(); return; }
            if (this.score >= 1000) { this.complete(); return; }

            this.gameLoop = requestAnimationFrame((t) => this.update(t));
        },

        bossHit() {
            const vritra = document.getElementById('vritra');
            vritra.classList.add('hit');
            setTimeout(() => vritra.classList.remove('hit'), 100);
        },

        spawnPattern() {
            if (!this.isPlaying) return;
            // Spawn cloud bolts
            for (let i = 0; i < 5; i++) {
                const b = document.createElement('div');
                b.className = 'bullet enemy-bullet';
                b.style.left = (Math.random() * 100) + '%';
                b.style.top = '10%';
                document.getElementById('indraField').appendChild(b);
                this.bullets.push({ el: b, x: parseFloat(b.style.left), y: 10, vx: (Math.random() - 0.5), vy: 1, hostile: true });
            }
        },

        fire() {
            if (this.charge > 20) {
                const type = this.charge > 80 ? 'vajra-blast' : 'vajra-shot';
                const b = document.createElement('div');
                b.className = `bullet ${type}`;
                b.style.left = this.playerX + '%';
                b.style.top = this.playerY + '%';
                document.getElementById('indraField').appendChild(b);
                this.bullets.push({ el: b, x: this.playerX, y: this.playerY, vx: 0, vy: -2, hostile: false });
                this.charge = 0;
            }
        },

        hitPlayer(damage) {
            this.hp -= damage;
            const hpEl = document.getElementById('indraHp');
            if (hpEl) hpEl.style.width = Math.max(0, this.hp) + '%';
            const field = document.getElementById('indraField');
            if (field) {
                field.classList.add('shake');
                setTimeout(() => field.classList.remove('shake'), 200);
            }
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.enemyLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">⚡</div>
        <div class="victory-text">Vritra Defeated!</div>
        <div class="verse-quote">"He slew the Dragon, then disclosed the waters, and cleft the channels of the mountain torrents."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala1Games.indraStrike.close()">Claim Thunder Essence</button>
      `;
        },

        fail() {
            this.isPlaying = false;
            clearInterval(this.enemyLoop);
            cancelAnimationFrame(this.gameLoop);
            const content = document.querySelector('.hud-content');
            if (content) {
                content.innerHTML = `
                    <div class="victory-icon" style="filter:grayscale(1)">⚡</div>
                    <div class="fail-text" style="font-size:2rem;color:#ff6666;text-align:center;margin:20px 0">Chariot Fallen...</div>
                    <div class="verse-quote" style="text-align:center;opacity:0.7">The storm clouds overwhelm you. But thunder always returns.</div>
                `;
            }
            const controls = document.querySelector('.hud-controls');
            if (controls) {
                controls.innerHTML = `
                    <button class="vn-btn" onclick="Mandala1Games.indraStrike.close();Mandala1Games.indraStrike.start()">⚡ Retry</button>
                    <button class="vn-btn-skip" onclick="Mandala1Games.indraStrike.close()">Retreat</button>
                `;
            }
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.enemyLoop);
            cancelAnimationFrame(this.gameLoop);
            if (this._boundKeyDown) window.removeEventListener('keydown', this._boundKeyDown);
            if (this._boundKeyUp) window.removeEventListener('keyup', this._boundKeyUp);
            if (this.container) this.container.remove();
            this.container = null;
        }
    },

    // ============================================
    // GAME 3: Soma Press Dominion (Timing)
    // Stack stones rhythmically
    // ============================================
    somaPress: {
        container: null,
        drops: 0,
        targetDrops: 5,
        oscillateVal: 0,
        direction: 1,
        isPlaying: false,

        start() {
            this.drops = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud soma-theme">
          <div class="hud-header">
            <h2>🏺 Soma Press Dominion</h2>
            <p>Press the stones when the light aligns to crush the Soma!</p>
          </div>
          <div class="hud-content">
            <div class="soma-machine">
              <div class="stone-press" id="stonePress">🪨</div>
              <div class="soma-stalks">🌾🌾🌾</div>
              <div class="target-zone" id="somaTarget"></div>
              <div class="cursor-line" id="somaCursor"></div>
            </div>
            <div class="soma-cup">
              <div class="liquid-fill" id="somaFill"></div>
            </div>
            <div class="stats-text">Drops Collected: <span id="dropCount">0</span>/5</div>
            <button class="action-btn big-btn" id="pressBtn">PRESS!</button>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala1Games.somaPress.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('pressBtn').onmousedown = () => this.press();
            document.addEventListener('keydown', e => { if (e.code === 'Space') this.press() });

            this.isPlaying = true;
            this.gameStart();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        gameStart() {
            this.animLoop = requestAnimationFrame(() => this.animate());
        },

        animate() {
            if (!this.isPlaying) return;

            this.oscillateVal += 2 * this.direction;
            if (this.oscillateVal > 100 || this.oscillateVal < 0) this.direction *= -1;

            document.getElementById('somaCursor').style.left = this.oscillateVal + '%';

            requestAnimationFrame(() => this.animate());
        },

        press() {
            // Target is 45-55
            if (this.oscillateVal > 40 && this.oscillateVal < 60) {
                this.drops++;
                document.getElementById('dropCount').textContent = this.drops;
                document.getElementById('somaFill').style.height = (this.drops * 20) + '%';

                // Effect
                const stone = document.getElementById('stonePress');
                stone.classList.add('crush');
                setTimeout(() => stone.classList.remove('crush'), 200);

                if (this.drops >= 5) this.complete();
            } else {
                // Miss
                document.getElementById('somaCursor').classList.add('miss-shake');
                setTimeout(() => document.getElementById('somaCursor').classList.remove('miss-shake'), 200);
            }
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🏺</div>
        <div class="victory-text">Soma Pressed!</div>
        <div class="verse-quote">"The Pressed Stone speaks aloud... Pure drops flow to Indra."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala1Games.somaPress.close()">Drink Soma</button>
      `;
        },

        close() {
            this.isPlaying = false;
            cancelAnimationFrame(this.animLoop);
            if (this.container) this.container.remove();
            this.container = null;
        }
    },

    // ============================================
    // GAME 4: Ashvins' Divine Rally (Racing)
    // Dodge obstacles, collect lotuses
    // ============================================
    ashvinRace: {
        container: null,
        playerLane: 1, // 0, 1, 2
        score: 0,
        isPlaying: false,
        obstacles: [],

        start() {
            this.obstacles = [];
            this.score = 0;
            this.playerLane = 1;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud ashvin-theme">
          <div class="hud-header">
            <h2>🐎 Ashvins' Divine Rally</h2>
            <p>Race the Golden Chariot! Arrow keys to dodge.</p>
          </div>
          <div class="hud-content">
            <div class="race-track">
              <div class="lane" id="lane0"></div>
              <div class="lane" id="lane1"></div>
              <div class="lane" id="lane2"></div>
              <div class="chariot-racer" id="racer">🎠</div>
            </div>
            <div class="race-score">Distance: <span id="raceDist">0</span>m</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startRaceBtn">Start Race</button>
            <button class="vn-btn-skip" onclick="Mandala1Games.ashvinRace.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startRaceBtn').onclick = () => this.runRace();

            window.addEventListener('keydown', e => {
                if (e.key === 'ArrowLeft') this.moveLane(-1);
                if (e.key === 'ArrowRight') this.moveLane(1);
            });

            this.updateRacerPos();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        moveLane(dir) {
            if (!this.isPlaying) return;
            this.playerLane = Math.max(0, Math.min(2, this.playerLane + dir));
            this.updateRacerPos();
        },

        updateRacerPos() {
            const racer = document.getElementById('racer');
            // Left positions: 16%, 50%, 83% roughly
            const pos = [16, 50, 83];
            racer.style.left = pos[this.playerLane] + '%';
        },

        runRace() {
            document.getElementById('startRaceBtn').style.display = 'none';
            this.isPlaying = true;

            this.raceLoop = setInterval(() => {
                this.score += 10;
                document.getElementById('raceDist').textContent = this.score;

                if (Math.random() < 0.1) this.spawnObstacle();

                this.updateObstacles();

                if (this.score >= 1000) this.complete();
            }, 50);
        },

        spawnObstacle() {
            const lane = Math.floor(Math.random() * 3);
            const isGood = Math.random() > 0.7; // 30% chance of lotus
            const ob = document.createElement('div');
            ob.className = isGood ? 'race-item lotus' : 'race-item rock';
            ob.innerHTML = isGood ? '🪷' : '🔥';
            ob.style.top = '-10%';
            // Center in lane
            const pos = [16, 50, 83];
            ob.style.left = pos[lane] + '%';

            document.querySelector('.race-track').appendChild(ob);
            this.obstacles.push({ el: ob, lane: lane, y: -10, type: isGood ? 'good' : 'bad' });
        },

        updateObstacles() {
            for (let i = this.obstacles.length - 1; i >= 0; i--) {
                const ob = this.obstacles[i];
                ob.y += 2;
                ob.el.style.top = ob.y + '%';

                // Collision
                if (ob.y > 70 && ob.y < 90 && ob.lane === this.playerLane) {
                    if (ob.type === 'bad') {
                        this.fail();
                        return;
                    } else {
                        this.score += 100;
                        ob.el.remove();
                        this.obstacles.splice(i, 1);
                    }
                } else if (ob.y > 100) {
                    ob.el.remove();
                    this.obstacles.splice(i, 1);
                }
            }
        },

        complete() {
            clearInterval(this.raceLoop);
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🐎</div>
        <div class="victory-text">Race Won!</div>
        <div class="verse-quote">"Come O Ashvins, quicken our thoughts, bring happiness!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala1Games.ashvinRace.close()">Claim Sky Essence</button>
      `;
        },

        fail() {
            clearInterval(this.raceLoop);
            this.isPlaying = false;
            const content = document.querySelector('.hud-content');
            if (content) {
                content.innerHTML = `
                    <div class="victory-icon" style="filter:grayscale(1)">🐎</div>
                    <div class="fail-text" style="font-size:2rem;color:#ff6666;text-align:center;margin:20px 0">Chariot Crashed!</div>
                    <div class="race-score" style="text-align:center;opacity:0.7">Distance: ${this.score}m</div>
                `;
            }
            const controls = document.querySelector('.hud-controls');
            if (controls) {
                controls.innerHTML = `
                    <button class="vn-btn" onclick="Mandala1Games.ashvinRace.close();Mandala1Games.ashvinRace.start()">🐎 Race Again</button>
                    <button class="vn-btn-skip" onclick="Mandala1Games.ashvinRace.close()">Retreat</button>
                `;
            }
        },

        close() {
            clearInterval(this.raceLoop);
            this.isPlaying = false;
            if (this.container) this.container.remove();
            this.container = null;
        }
    },

    // ============================================
    // GAME 5: Sarasvati's Birth Blossom (Match-3)
    // Grid puzzle logic
    // ============================================
    sarasvatiBlossom: {
        container: null,
        grid: [], // 6x6
        score: 0,
        selected: null,

        start() {
            this.score = 0;
            this.grid = [];
            this.selected = null;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud sarasvati-theme">
          <div class="hud-header">
            <h2>🌊 Sarasvati's Birth Blossom</h2>
            <p>Match 3 sacred symbols to bloom the mandala.</p>
          </div>
          <div class="hud-content">
            <div class="flower-grid" id="flowerGrid"></div>
            <div class="blossom-stats">
              <div>Blooms: <span id="bloomScore">0</span>/10</div>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala1Games.sarasvatiBlossom.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.initGrid();
            this.renderGrid();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        initGrid() {
            const types = ['🪷', '💧', '✨', '📜'];
            for (let i = 0; i < 36; i++) {
                this.grid.push(types[Math.floor(Math.random() * types.length)]);
            }
        },

        renderGrid() {
            const div = document.getElementById('flowerGrid');
            div.innerHTML = '';
            this.grid.forEach((item, i) => {
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                if (this.selected === i) cell.classList.add('selected');
                cell.textContent = item;
                cell.onclick = () => this.clickCell(i);
                div.appendChild(cell);
            });
        },

        clickCell(i) {
            if (this.selected === null) {
                this.selected = i;
            } else {
                // Swap
                const temp = this.grid[this.selected];
                this.grid[this.selected] = this.grid[i];
                this.grid[i] = temp;
                this.selected = null;
                this.checkMatches(); // Simplified match check
            }
            this.renderGrid();
        },

        checkMatches() {
            // Real match-3: scan rows and columns for 3+ in a row
            const W = 6, H = 6;
            let matched = new Set();

            // Check rows
            for (let r = 0; r < H; r++) {
                for (let c = 0; c < W - 2; c++) {
                    const idx = r * W + c;
                    if (this.grid[idx] && this.grid[idx] === this.grid[idx+1] && this.grid[idx] === this.grid[idx+2]) {
                        matched.add(idx); matched.add(idx+1); matched.add(idx+2);
                    }
                }
            }
            // Check columns
            for (let c = 0; c < W; c++) {
                for (let r = 0; r < H - 2; r++) {
                    const idx = r * W + c;
                    if (this.grid[idx] && this.grid[idx] === this.grid[idx+W] && this.grid[idx] === this.grid[idx+2*W]) {
                        matched.add(idx); matched.add(idx+W); matched.add(idx+2*W);
                    }
                }
            }

            if (matched.size > 0) {
                this.score += matched.size;
                // Remove matched, drop down, refill
                const types = ['🪷', '💧', '✨', '📜'];
                matched.forEach(idx => { this.grid[idx] = null; });
                // Gravity: shift nulls up
                for (let c = 0; c < W; c++) {
                    let writeRow = H - 1;
                    for (let r = H - 1; r >= 0; r--) {
                        if (this.grid[r * W + c] !== null) {
                            this.grid[writeRow * W + c] = this.grid[r * W + c];
                            if (writeRow !== r) this.grid[r * W + c] = null;
                            writeRow--;
                        }
                    }
                    // Fill empty top
                    for (let r = writeRow; r >= 0; r--) {
                        this.grid[r * W + c] = types[Math.floor(Math.random() * types.length)];
                    }
                }
                this.renderGrid();
                document.getElementById('bloomScore').textContent = this.score;
                // Chain check after brief delay
                setTimeout(() => this.checkMatches(), 300);
            }

            if (this.score >= 10) this.complete();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🪷</div>
        <div class="victory-text">Mandala Bloomed!</div>
        <div class="verse-quote">"Sarasvati, illuminate our minds with all knowledge."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala1Games.sarasvatiBlossom.close()">Unlock Knowledge</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    }
};
