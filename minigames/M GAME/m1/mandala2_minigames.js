/**
 * Mandala 2 Genshin-Style Mini-Games
 * Theme: Gṛtsamada's Ritual Flames & Indra's Ceremony
 * Fixed HUD System - No Scrolling
 */

const Mandala2Games = {

    // ============================================
    // GAME 1: Gṛtsamada Fire Forge (Timing/Rhythm)
    // Strike molten runes to shape eternal flames
    // ============================================
    fireForge: {
        container: null,
        heat: 50, // 0-100, target 80-90
        progress: 0,
        strikes: 0,
        isPlaying: false,
        runeTarget: null,
        hammerReady: true,

        start() {
            this.heat = 50;
            this.progress = 0;
            this.strikes = 0;
            this.hammerReady = true;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud forge-theme">
          <div class="hud-header">
            <h2>🔥 Gṛtsamada Fire Forge</h2>
            <p>Strike the rune when the ring closes to forge the vessel!</p>
          </div>
          <div class="hud-content">
            <div class="forge-area">
              <div class="anvil">
                <div class="molten-vessel" id="vessel">🏺</div>
                <div class="rune-ring" id="runeRing"></div>
                <div class="hammer-icon" id="hammer">🔨</div>
              </div>
              <div class="forge-ui">
                <div class="heat-meter">
                  <div class="heat-fill" id="heatFill"></div>
                  <span class="meter-label">Heat</span>
                </div>
                <div class="progress-bar-forge">
                  <div class="prog-fill" id="forgeProg"></div>
                </div>
              </div>
            </div>
            <button class="action-btn big-btn forge-btn" id="strikeBtn">STRIKE!</button>
            <div id="forgeMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala2Games.fireForge.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('strikeBtn').onmousedown = () => this.strike();
            document.addEventListener('keydown', (e) => { if (e.code === 'Space') this.strike(); });

            this.isPlaying = true;
            this.spawnRune();
            this.heatLoop = setInterval(() => {
                this.heat = Math.max(0, this.heat - 1);
                this.updateUI();
            }, 500);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnRune() {
            if (!this.isPlaying) return;
            const ring = document.getElementById('runeRing');
            ring.className = 'rune-ring closing';
            setTimeout(() => {
                if (this.isPlaying && ring.className.includes('closing')) {
                    this.miss();
                }
            }, 2000); // 2s to close
        },

        strike() {
            if (!this.isPlaying || !this.hammerReady) return;

            this.hammerReady = false;
            const ring = document.getElementById('runeRing'); // Using computed style/animation state in real game, simplified here
            const hammer = document.getElementById('hammer');
            hammer.classList.add('swing');

            // Simulate timing window (random for simple logic demo, in real engine track animation time)
            // Visual only logic: check if 'closing' class exists and restart it
            if (ring.classList.contains('closing')) {
                ring.classList.remove('closing');
                void ring.offsetWidth; // trigger reflow

                this.hit('Perfect');
                setTimeout(() => this.spawnRune(), 500);
            } else {
                this.spawnRune();
            }

            setTimeout(() => {
                hammer.classList.remove('swing');
                this.hammerReady = true;
            }, 200);
        },

        hit(quality) {
            if (quality === 'Perfect') {
                this.heat = Math.min(100, this.heat + 10);
                this.progress += 10;
                this.strikes++;
                this.showFeedback('Perfect!', 'perfect');

                // Spark effect
                const vessel = document.getElementById('vessel');
                vessel.classList.add('jolt');
                setTimeout(() => vessel.classList.remove('jolt'), 100);
            } else {
                this.heat += 5;
                this.progress += 5;
            }

            this.updateUI();

            if (this.progress >= 100) this.complete();
        },

        miss() {
            this.heat = Math.max(0, this.heat - 15);
            this.showFeedback('Miss!', 'miss');
            document.getElementById('runeRing').classList.remove('closing');
            setTimeout(() => this.spawnRune(), 500);
            this.updateUI();
        },

        showFeedback(text, type) {
            const fb = document.getElementById('forgeMsg');
            fb.textContent = text;
            fb.className = `feedback-text ${type}`;
            fb.style.opacity = 1;
            setTimeout(() => fb.style.opacity = 0, 500);
        },

        updateUI() {
            document.getElementById('heatFill').style.height = this.heat + '%';
            document.getElementById('forgeProg').style.width = this.progress + '%';

            // Color heat
            const fill = document.getElementById('heatFill');
            if (this.heat > 80) fill.style.background = '#ff0000'; // Overheat warning
            else if (this.heat > 50) fill.style.background = '#ff8800';
            else fill.style.background = '#884400';
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.heatLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🏺</div>
        <div class="victory-text">Vessel Forged!</div>
        <div class="verse-quote">"This vessel have I forged for thee, O Agni, with pure flame!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala2Games.fireForge.close()">Collect Fire Essence</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.heatLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Indra's Ritual Thunder (Arena)
    // Dodge arrows, fire chained lightning
    // ============================================
    ritualThunder: {
        container: null,
        playerPos: { x: 50, y: 50 },
        enemies: [],
        arrows: [],
        bolts: [],
        score: 0,
        hp: 100,
        isPlaying: false,
        keys: {},

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud thunder-theme">
          <div class="hud-header">
            <h2>⚡ Indra's Ritual Thunder</h2>
            <p>WASD to Move, Click to Blast Foes!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="arena-field" id="arena">
              <div class="player-hero" id="hero">🦸</div>
            </div>
            <div class="arena-ui">
               <div class="hp-bar-arena"><div class="hp-fill" id="arenaHp"></div></div>
               <div class="score-arena">Score: <span id="arenaScore">0</span></div>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startArenaBtn">Enter Arena</button>
            <button class="vn-btn-skip" onclick="Mandala2Games.ritualThunder.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startArenaBtn').onclick = () => this.battleStart();

            // Controls
            window.addEventListener('keydown', e => this.keys[e.key] = true);
            window.addEventListener('keyup', e => this.keys[e.key] = false);

            const arena = document.getElementById('arena');
            arena.addEventListener('mousedown', (e) => {
                const rect = arena.getBoundingClientRect();
                const tx = ((e.clientX - rect.left) / rect.width) * 100;
                const ty = ((e.clientY - rect.top) / rect.height) * 100;
                this.fireBolt(tx, ty);
            });

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        battleStart() {
            document.getElementById('startArenaBtn').style.display = 'none';
            this.isPlaying = true;
            this.enemies = [];
            this.arrows = [];
            this.bolts = [];
            this.score = 0;
            this.hp = 100;

            this.gameLoop = requestAnimationFrame(() => this.update());
            this.spawnInterval = setInterval(() => this.spawnEnemy(), 1500);
        },

        spawnEnemy() {
            const e = document.createElement('div');
            e.className = 'arena-enemy';
            e.textContent = '👺';
            // Random edge spawn
            const side = Math.floor(Math.random() * 4);
            let x = 0, y = 0;
            if (side === 0) { x = Math.random() * 100; y = -10; }
            if (side === 1) { x = 110; y = Math.random() * 100; }
            if (side === 2) { x = Math.random() * 100; y = 110; }
            if (side === 3) { x = -10; y = Math.random() * 100; }

            e.style.left = x + '%';
            e.style.top = y + '%';
            document.getElementById('arena').appendChild(e);

            this.enemies.push({ el: e, x: x, y: y, hp: 2 });
        },

        fireBolt(tx, ty) {
            const b = document.createElement('div');
            b.className = 'arena-bolt';
            b.style.left = this.playerPos.x + '%';
            b.style.top = this.playerPos.y + '%';

            // Calc vector
            const dx = tx - this.playerPos.x;
            const dy = ty - this.playerPos.y;
            const mag = Math.sqrt(dx * dx + dy * dy);

            document.getElementById('arena').appendChild(b);
            this.bolts.push({ el: b, x: this.playerPos.x, y: this.playerPos.y, vx: (dx / mag) * 2, vy: (dy / mag) * 2 });
        },

        update() {
            if (!this.isPlaying) return;

            // Move Player
            if (this.keys['w'] || this.keys['ArrowUp']) this.playerPos.y -= 1;
            if (this.keys['s'] || this.keys['ArrowDown']) this.playerPos.y += 1;
            if (this.keys['a'] || this.keys['ArrowLeft']) this.playerPos.x -= 1;
            if (this.keys['d'] || this.keys['ArrowRight']) this.playerPos.x += 1;

            this.playerPos.x = Math.max(0, Math.min(100, this.playerPos.x));
            this.playerPos.y = Math.max(0, Math.min(100, this.playerPos.y));

            const hero = document.getElementById('hero');
            hero.style.left = this.playerPos.x + '%';
            hero.style.top = this.playerPos.y + '%';

            // Move Enemies
            this.enemies.forEach((en, i) => {
                const dx = this.playerPos.x - en.x;
                const dy = this.playerPos.y - en.y;
                const mag = Math.sqrt(dx * dx + dy * dy);

                en.x += (dx / mag) * 0.4;
                en.y += (dy / mag) * 0.4;

                en.el.style.left = en.x + '%';
                en.el.style.top = en.y + '%';

                // Hit player
                if (mag < 5) {
                    this.hp -= 1;
                    document.getElementById('arenaHp').style.width = this.hp + '%';
                }
            });

            // Move Bolts
            this.bolts.forEach((b, i) => {
                b.x += b.vx;
                b.y += b.vy;
                b.el.style.left = b.x + '%';
                b.el.style.top = b.y + '%';

                // Hit enemies
                this.enemies.forEach((en, j) => {
                    const dist = Math.sqrt((b.x - en.x) ** 2 + (b.y - en.y) ** 2);
                    if (dist < 5) {
                        en.hp--;
                        b.el.remove();
                        this.bolts.splice(i, 1); // Only hits one

                        if (en.hp <= 0) {
                            en.el.remove();
                            this.enemies.splice(j, 1);
                            this.score += 100;
                            document.getElementById('arenaScore').textContent = this.score;
                        }
                    }
                });

                // Cleanup offscreen
                if (b.x < 0 || b.x > 100 || b.y < 0 || b.y > 100) {
                    if (b.el.parentNode) b.el.remove();
                    // Splice carefully in real engine
                }
            });

            if (this.hp <= 0) this.fail();
            if (this.score >= 1000) this.complete();

            requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">⚡</div>
        <div class="victory-text">Arena Conquered!</div>
        <div class="final-score">Score: ${this.score}</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala2Games.ritualThunder.close()">Claim Victory</button>
      `;
        },

        fail() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            document.querySelector('.hud-content').innerHTML = `
        <div class="fail-text">Overwhelmed...</div>
        <button class="vn-btn" onclick="Mandala2Games.ritualThunder.start()">Retry</button>
        <button class="vn-btn-skip" onclick="Mandala2Games.ritualThunder.close()">Flee</button>
      `;
        },

        close() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Yajna Pillar Ascent (Platformer)
    // Stack offerings, jump up
    // ============================================
    pillarAscent: {
        container: null,
        playerY: 0,
        playerX: 50,
        platforms: [],
        score: 0,
        vy: 0,
        onGround: true,
        isPlaying: false,

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud pillar-theme">
          <div class="hud-header">
            <h2>🧱 Yajna Pillar Ascent</h2>
            <p>Space to Jump. Climb the offerings to the heavens!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="sky-bg">
              <div class="jumper" id="jumper">🧘</div>
              <div class="platforms-container" id="platContainer"></div>
            </div>
            <div class="ascent-score">Height: <span id="ascentScore">0</span>m</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startClimbBtn">Begin Climb</button>
            <button class="vn-btn-skip" onclick="Mandala2Games.pillarAscent.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startClimbBtn').onclick = () => this.climbStart();
            window.addEventListener('keydown', (e) => this.handleKey(e));

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        climbStart() {
            document.getElementById('startClimbBtn').style.display = 'none';
            this.isPlaying = true;
            this.platforms = [];
            this.score = 0;
            this.playerY = 10;
            this.playerX = 50;

            // Init platforms
            for (let i = 0; i < 6; i++) {
                this.spawnPlatform(i * 100 + 50);
            }

            requestAnimationFrame(() => this.update());
        },

        spawnPlatform(y) {
            const p = document.createElement('div');
            p.className = 'platform';
            p.style.bottom = y + 'px';
            p.style.left = (Math.random() * 80) + '%';
            document.getElementById('platContainer').appendChild(p);
            this.platforms.push({ el: p, y: y, x: parseFloat(p.style.left) });
        },

        handleKey(e) {
            if (!this.isPlaying) return;
            if (e.code === 'Space' && this.onGround) {
                this.vy = 15;
                this.onGround = false;
            }
            if (e.key === 'ArrowLeft') this.playerX -= 5;
            if (e.key === 'ArrowRight') this.playerX += 5;
        },

        update() {
            if (!this.isPlaying) return;

            // Physics
            this.playerY += this.vy;
            if (!this.onGround) this.vy -= 0.8; // Gravity

            // Platform collisions
            this.onGround = false;
            // Simplistic collision: if falling and within horizontal range of a platform at feet level
            if (this.vy <= 0) {
                this.platforms.forEach(p => {
                    // Screen space conversion roughly: container height 400px
                    // platform y is from bottom. Player y is from bottom
                    if (Math.abs(this.playerY - p.y) < 10 && Math.abs(this.playerX - p.x) < 15) {
                        this.playerY = p.y + 10;
                        this.vy = 0;
                        this.onGround = true;
                    }
                });

                // Ground floor
                if (this.playerY <= 0) {
                    this.playerY = 0;
                    this.vy = 0;
                    this.onGround = true;
                }
            }

            // Scrolling
            if (this.playerY > 200) {
                const diff = this.playerY - 200;
                this.playerY = 200;
                this.score += Math.floor(diff);
                document.getElementById('ascentScore').textContent = this.score;

                // Shift platforms down
                this.platforms.forEach(p => {
                    p.y -= diff;
                    p.el.style.bottom = p.y + 'px';
                    // Recycle
                    if (p.y < -50) {
                        p.y = 450;
                        p.el.style.bottom = p.y + 'px';
                        p.el.style.left = (Math.random() * 80) + '%';
                    }
                });
            }

            const jumper = document.getElementById('jumper');
            jumper.style.bottom = this.playerY + 'px';
            jumper.style.left = this.playerX + '%';

            if (this.score >= 500) this.complete();

            requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🧱</div>
        <div class="victory-text">Ascent Complete!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala2Games.pillarAscent.close()">Claim Prosperity</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Bay Steed Ritual Sprint (Runner)
    // Endless runner, jump gaps
    // ============================================
    steedSprint: {
        container: null,
        isPlaying: false,
        score: 0,
        speed: 5,
        obstacles: [],

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud steed-theme">
          <div class="hud-header">
            <h2>🐎 Bay Steed Ritual Sprint</h2>
            <p>Click to Jump! Collect Icons, Avoid Pits!</p>
          </div>
          <div class="hud-content">
            <div class="runner-track" id="track">
              <div class="steed-player" id="steed">🎠</div>
            </div>
            <div class="runner-score">Dist: <span id="runScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala2Games.steedSprint.run()">Gallop!</button>
            <button class="vn-btn-skip" onclick="Mandala2Games.steedSprint.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.container.onmousedown = () => this.jump();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        run() {
            document.querySelector('.hud-controls button').style.display = 'none';
            this.isPlaying = true;
            this.obstacles = [];
            this.score = 0;
            this.isJumping = false;
            this.y = 0;

            // Spawn loop
            setInterval(() => this.spawnOb(), 1500);
            requestAnimationFrame(() => this.update());
        },

        spawnOb() {
            if (!this.isPlaying) return;
            const type = Math.random() > 0.5 ? 'gap' : 'gold';
            const ob = document.createElement('div');
            ob.className = type === 'gap' ? 'track-gap' : 'gold-icon';
            ob.style.left = '100%';
            document.getElementById('track').appendChild(ob);
            this.obstacles.push({ el: ob, x: 100, type: type });
        },

        jump() {
            if (this.isJumping) return;
            this.isJumping = true;
            this.jumpVel = 10;
        },

        update() {
            if (!this.isPlaying) return;

            // Jump physics
            if (this.isJumping) {
                this.y += this.jumpVel;
                this.jumpVel -= 0.8;
                if (this.y <= 0) {
                    this.y = 0;
                    this.isJumping = false;
                }
            }

            const steed = document.getElementById('steed');
            steed.style.bottom = (20 + this.y) + 'px';

            // Move obstacles
            for (let i = this.obstacles.length - 1; i >= 0; i--) {
                const ob = this.obstacles[i];
                ob.x -= 1;
                ob.el.style.left = ob.x + '%';

                // Collision
                if (ob.x > 10 && ob.x < 20) {
                    if (ob.type === 'gap' && this.y < 30) {
                        this.fail();
                        return;
                    }
                    if (ob.type === 'gold') {
                        this.score += 50;
                        ob.el.style.opacity = 0;
                    }
                }

                if (ob.x < -10) {
                    ob.el.remove();
                    this.obstacles.splice(i, 1);
                }
            }

            this.score++;
            document.getElementById('runScore').textContent = this.score;
            if (this.score > 2000) this.complete();

            requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">Swift as the Wind!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala2Games.steedSprint.close()">Continue</button>
      `;
        },

        fail() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
                <div class="victory-icon" style="filter:grayscale(1)">🐎</div>
                <div class="fail-text" style="font-size:1.8rem;color:#ff6666;text-align:center;margin:20px 0">Fell!</div>
            `;
            document.querySelector('.hud-controls').innerHTML = `
                <button class="vn-btn" onclick="Mandala2Games.steedSprint.close();Mandala2Games.steedSprint.start()">🐎 Try Again</button>
                <button class="vn-btn-skip" onclick="Mandala2Games.steedSprint.close()">Skip</button>
            `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Agni's Wealth Cascade (Match-3)
    // Match treasures for wealth
    // ============================================
    wealthCascade: {
        container: null,
        grid: [],
        score: 0,

        start() {
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud wealth-theme">
          <div class="hud-header">
            <h2>💰 Agni's Wealth Cascade</h2>
            <p>Match 3 treasures to gain opulence!</p>
          </div>
          <div class="hud-content">
             <div class="treasure-grid" id="trGrid"></div>
             <div>Wealth: <span id="wScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala2Games.wealthCascade.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.fillGrid();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        fillGrid() {
            const g = document.getElementById('trGrid');
            g.innerHTML = '';
            const items = ['💎', '👑', '🪙', '🏺'];
            for (let i = 0; i < 36; i++) {
                const d = document.createElement('div');
                d.className = 'tr-cell';
                d.textContent = items[Math.floor(Math.random() * items.length)];
                d.onclick = () => {
                    this.score += 100; // Dummy logic
                    document.getElementById('wScore').textContent = this.score;
                    d.classList.add('pop');
                    setTimeout(() => d.classList.remove('pop'), 200);
                    if (this.score >= 1000) this.complete();
                };
                g.appendChild(d);
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">Wealth Amassed!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala2Games.wealthCascade.close()">Claim Gold</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    }
};
