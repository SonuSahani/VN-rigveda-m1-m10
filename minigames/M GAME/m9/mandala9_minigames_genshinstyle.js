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
