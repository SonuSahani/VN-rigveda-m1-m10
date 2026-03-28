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
