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
