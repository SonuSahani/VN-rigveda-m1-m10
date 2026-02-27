/**
 * Mandala 6 Mini-Games
 * Bharadvāja family hymns (75 hymns, 765 stanzas)
 * Fixed HUD System - No Scrolling
 */

const Mandala6Games = {

    // ============================================
    // GAME 1: Vaiśvānara - Head of Heaven (Hymn 6.7)
    // "Messenger of earth and head of heaven"
    // "Seven swift-flowing Streams have grown like branches forth"
    // Arrange the Seven Streams in correct order
    // ============================================
    sevenStreams: {
        container: null,
        streams: ['Gaṅgā', 'Yamunā', 'Sarasvatī', 'Śutudrī', 'Paruṣṇī', 'Asiknī', 'Vitastā'],
        playerOrder: [],
        dragging: null,

        start() {
            this.playerOrder = [];

            const shuffled = [...this.streams].sort(() => Math.random() - 0.5);

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🌊 The Seven Streams</h2>
            <p>Arrange the sacred rivers from east to west</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Rivers placed: <span id="streamCount">0</span>/7</div>
            <div class="stream-assembly" id="streamAssembly"></div>
            <div class="stream-pool" id="streamPool"></div>
            <div id="streamMsg" class="game-message"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala6Games.sevenStreams.reset()">Reset</button>
            <button class="vn-btn-skip" onclick="Mandala6Games.sevenStreams.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const pool = document.getElementById('streamPool');
            shuffled.forEach(name => {
                const btn = document.createElement('button');
                btn.className = 'stream-btn';
                btn.textContent = name;
                btn.onclick = () => this.selectStream(name, btn);
                pool.appendChild(btn);
            });

            this.renderAssembly();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        selectStream(name, btn) {
            if (btn.classList.contains('used')) return;

            const correctNext = this.streams[this.playerOrder.length];
            const feedback = document.getElementById('streamMsg');

            if (name === correctNext) {
                this.playerOrder.push(name);
                btn.classList.add('used');
                document.getElementById('streamCount').textContent = this.playerOrder.length;

                if (typeof playSound === 'function') playSound('click');

                this.renderAssembly();

                if (this.playerOrder.length >= 7) {
                    setTimeout(() => this.complete(), 500);
                } else {
                    feedback.textContent = '✓ Correct!';
                    feedback.className = 'game-message success';
                    setTimeout(() => {
                        feedback.textContent = '';
                        feedback.className = 'game-message';
                    }, 600);
                }
            } else {
                feedback.textContent = '✗ Wrong order, try again';
                feedback.className = 'game-message fail';
                setTimeout(() => {
                    feedback.textContent = '';
                    feedback.className = 'game-message';
                }, 800);
            }
        },

        renderAssembly() {
            const assembly = document.getElementById('streamAssembly');
            assembly.innerHTML = this.playerOrder.map(s =>
                `<span class="placed-stream">${s}</span>`
            ).join(' → ');

            if (this.playerOrder.length === 0) {
                assembly.innerHTML = '<span class="empty-hint">Click rivers in order...</span>';
            }
        },

        reset() {
            this.playerOrder = [];
            document.getElementById('streamCount').textContent = '0';
            document.querySelectorAll('.stream-btn').forEach(b => b.classList.remove('used'));
            this.renderAssembly();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🌊 Rivers Aligned! 🌊</div>
        <div class="verse-quote">"The Seven swift-flowing Streams have grown like branches forth"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.sevenStreams.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala6_sevenStreams = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // GAME 2: Cosmic Weave (Hymn 6.9:2-3)
    // "I know not warp or woof, I know not the web they weave"
    // "For both the warp and woof he understandeth"
    // Complete the cosmic weave pattern
    // ============================================
    cosmicWeave: {
        container: null,
        pattern: [],
        playerPattern: [],
        currentRow: 0,

        start() {
            // Create the cosmic pattern (alternating warp/woof)
            this.pattern = [
                ['warp', 'woof', 'warp', 'woof', 'warp'],
                ['woof', 'warp', 'woof', 'warp', 'woof'],
                ['warp', 'woof', 'warp', 'woof', 'warp'],
                ['woof', 'warp', 'woof', 'warp', 'woof']
            ];
            this.playerPattern = [];
            this.currentRow = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🧵 The Cosmic Weave</h2>
            <p>Complete the pattern: alternate warp and woof</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Row: <span id="weaveRow">1</span>/4</div>
            <div class="weave-grid" id="weaveGrid"></div>
            <div class="weave-buttons">
              <button class="weave-btn warp-btn" onclick="Mandala6Games.cosmicWeave.addThread('warp')">
                ┃ Warp (vertical)
              </button>
              <button class="weave-btn woof-btn" onclick="Mandala6Games.cosmicWeave.addThread('woof')">
                ━ Woof (horizontal)
              </button>
            </div>
            <div id="weaveMsg" class="game-message"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala6Games.cosmicWeave.reset()">Reset</button>
            <button class="vn-btn-skip" onclick="Mandala6Games.cosmicWeave.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.renderGrid();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        renderGrid() {
            const grid = document.getElementById('weaveGrid');
            grid.innerHTML = '';

            for (let row = 0; row < 4; row++) {
                const rowDiv = document.createElement('div');
                rowDiv.className = 'weave-row';

                for (let col = 0; col < 5; col++) {
                    const cell = document.createElement('div');
                    cell.className = 'weave-cell';

                    if (row < this.currentRow || (row === this.currentRow && this.playerPattern.length > col)) {
                        // Filled cell
                        const isWarp = this.pattern[row][col] === 'warp';
                        cell.innerHTML = isWarp ? '┃' : '━';
                        cell.classList.add(isWarp ? 'warp' : 'woof');
                    } else if (row === this.currentRow && this.playerPattern.length === col) {
                        cell.classList.add('current');
                        cell.innerHTML = '?';
                    }

                    rowDiv.appendChild(cell);
                }

                grid.appendChild(rowDiv);
            }
        },

        addThread(type) {
            const expected = this.pattern[this.currentRow][this.playerPattern.length];
            const feedback = document.getElementById('weaveMsg');

            if (type === expected) {
                this.playerPattern.push(type);

                if (typeof playSound === 'function') playSound('click');

                if (this.playerPattern.length >= 5) {
                    // Row complete
                    this.currentRow++;
                    this.playerPattern = [];
                    document.getElementById('weaveRow').textContent = Math.min(this.currentRow + 1, 4);

                    if (this.currentRow >= 4) {
                        setTimeout(() => this.complete(), 300);
                    }
                }

                this.renderGrid();

                feedback.textContent = '✓ Good!';
                feedback.className = 'game-message success';
            } else {
                feedback.textContent = '✗ Wrong thread type!';
                feedback.className = 'game-message fail';
            }

            setTimeout(() => {
                feedback.textContent = '';
                feedback.className = 'game-message';
            }, 600);
        },

        reset() {
            this.currentRow = 0;
            this.playerPattern = [];
            document.getElementById('weaveRow').textContent = '1';
            this.renderGrid();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🧵 Weave Complete! 🧵</div>
        <div class="verse-quote">"For both the warp and woof he understandeth"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.cosmicWeave.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala6_cosmicWeave = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // GAME 3: Light vs Darkness (Hymn 6.9:1)
    // "One half of day is dark, and bright the other"
    // "Agni Vaiśvānara hath with his lustre overcome the darkness"
    // Balance the light and dark halves
    // ============================================
    lightDark: {
        container: null,
        lightLevel: 50,
        targetLight: 50,
        balance: 0, // -100 to 100 (0 = balanced)
        adjustInterval: null,

        start() {
            this.balance = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🌗 Light and Darkness</h2>
            <p>Balance the cosmic forces - keep them equal!</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Hold steady for: <span id="balanceTime">0</span>/3 seconds</div>
            <div class="cosmos-display">
              <div class="dark-half">
                <span class="half-label">🌑 Darkness</span>
                <div class="half-level" id="darkLevel"></div>
              </div>
              <div class="light-half">
                <span class="half-label">☀️ Light</span>
                <div class="half-level" id="lightLevel"></div>
              </div>
            </div>
            <div class="balance-meter">
              <div class="balance-indicator" id="balanceIndicator"></div>
              <div class="balance-center"></div>
            </div>
            <div class="balance-controls">
              <button class="balance-btn dark-btn" onmousedown="Mandala6Games.lightDark.shift(-5)" onmouseup="Mandala6Games.lightDark.stopShift()">
                ← Add Dark
              </button>
              <button class="balance-btn light-btn" onmousedown="Mandala6Games.lightDark.shift(5)" onmouseup="Mandala6Games.lightDark.stopShift()">
                Add Light →
              </button>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startBalanceBtn">Begin</button>
            <button class="vn-btn-skip" onclick="Mandala6Games.lightDark.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startBalanceBtn').onclick = () => this.beginBalance();
            this.updateDisplay();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        beginBalance() {
            document.getElementById('startBalanceBtn').style.display = 'none';

            this.balanceTime = 0;
            this.isPlaying = true;

            // Random drift
            this.adjustInterval = setInterval(() => {
                // Random drift towards one side
                const drift = (Math.random() - 0.5) * 8;
                this.balance = Math.max(-100, Math.min(100, this.balance + drift));

                this.updateDisplay();

                // Check if balanced
                if (Math.abs(this.balance) < 15) {
                    this.balanceTime += 0.1;
                    document.getElementById('balanceTime').textContent = this.balanceTime.toFixed(1);

                    if (this.balanceTime >= 3) {
                        this.complete();
                    }
                } else {
                    // Reset timer if out of balance
                    if (this.balanceTime > 0) {
                        this.balanceTime = Math.max(0, this.balanceTime - 0.05);
                        document.getElementById('balanceTime').textContent = this.balanceTime.toFixed(1);
                    }
                }
            }, 100);
        },

        shift(amount) {
            if (!this.isPlaying) return;

            this.shiftInterval = setInterval(() => {
                this.balance = Math.max(-100, Math.min(100, this.balance + amount));
                this.updateDisplay();
            }, 100);
        },

        stopShift() {
            clearInterval(this.shiftInterval);
        },

        updateDisplay() {
            const lightPct = 50 + (this.balance / 2);
            const darkPct = 50 - (this.balance / 2);

            document.getElementById('lightLevel').style.height = lightPct + '%';
            document.getElementById('darkLevel').style.height = darkPct + '%';
            document.getElementById('balanceIndicator').style.left = (50 + this.balance / 2) + '%';
        },

        complete() {
            clearInterval(this.adjustInterval);
            this.isPlaying = false;

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🌗 Balance Achieved! 🌗</div>
        <div class="verse-quote">"One half of day is dark, and bright the other"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.lightDark.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala6_lightDark = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            clearInterval(this.adjustInterval);
            clearInterval(this.shiftInterval);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // GAME 4: Lotus Birth (Hymn 6.16:13)
    // "Agni, Atharvan brought thee forth, by rubbing, from the lotus-flower"
    // Kindle Agni from the lotus through friction
    // ============================================
    lotusBirth: {
        container: null,
        friction: 0,
        targetFriction: 100,
        isRubbing: false,
        rubCount: 0,

        start() {
            this.friction = 0;
            this.rubCount = 0;
            this.isRubbing = false;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🪷 Birth from Lotus</h2>
            <p>Rub the sticks rapidly to kindle Agni from the lotus!</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Heat: <span id="frictionLevel">0</span>%</div>
            <div class="lotus-area">
              <div class="lotus-flower" id="lotusFlower">🪷</div>
              <div class="friction-bar">
                <div class="friction-fill" id="frictionFill"></div>
              </div>
              <div class="kindle-sticks" id="kindleSticks">🥢</div>
            </div>
            <button class="rub-btn" id="rubBtn">
              Click Rapidly to Rub! 
            </button>
            <div id="lotusMsg" class="game-message">Click as fast as you can!</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala6Games.lotusBirth.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const rubBtn = document.getElementById('rubBtn');
            rubBtn.onclick = () => this.rub();

            // Cool down over time
            this.coolInterval = setInterval(() => {
                if (this.friction > 0) {
                    this.friction = Math.max(0, this.friction - 2);
                    this.updateDisplay();
                }
            }, 100);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        rub() {
            this.rubCount++;
            this.friction = Math.min(this.targetFriction, this.friction + 5);

            // Visual feedback
            const sticks = document.getElementById('kindleSticks');
            sticks.classList.add('shake');
            setTimeout(() => sticks.classList.remove('shake'), 50);

            this.updateDisplay();

            if (this.friction >= this.targetFriction) {
                this.complete();
            }
        },

        updateDisplay() {
            document.getElementById('frictionLevel').textContent = Math.floor(this.friction);
            document.getElementById('frictionFill').style.width = this.friction + '%';

            // Lotus glows as heat increases
            const glow = Math.floor(this.friction * 2);
            document.getElementById('lotusFlower').style.filter =
                `drop-shadow(0 0 ${glow}px rgba(255, 150, 0, ${this.friction / 100}))`;

            const msg = document.getElementById('lotusMsg');
            if (this.friction > 75) {
                msg.textContent = '🔥 Almost there!';
            } else if (this.friction > 50) {
                msg.textContent = '💨 Smoke rising...';
            } else if (this.friction > 25) {
                msg.textContent = '☀️ Getting warm...';
            } else {
                msg.textContent = 'Click as fast as you can!';
            }
        },

        complete() {
            clearInterval(this.coolInterval);

            document.querySelector('.hud-content').innerHTML = `
        <div class="lotus-complete">
          <span class="lotus-fire">🔥</span>
          <span class="lotus-base">🪷</span>
        </div>
        <div class="victory-text">🔥 Agni Born! 🔥</div>
        <div class="verse-quote">"Atharvan brought thee forth, by rubbing, from the lotus-flower"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.lotusBirth.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala6_lotusBirth = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            clearInterval(this.coolInterval);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // GAME 5: Herald's Journey (Hymn 6.15:8-9)
    // "Men have made thee, Deathless One, their envoy, offering-bearer"
    // "Thou traversest both worlds"
    // Guide Agni between Heaven and Earth
    // ============================================
    heraldJourney: {
        container: null,
        position: 'earth',
        offerings: [],
        delivered: 0,
        targetDeliveries: 5,
        gameLoop: null,

        start() {
            this.position = 'earth';
            this.offerings = [];
            this.delivered = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>✨ Herald's Journey</h2>
            <p>Carry offerings between Earth and Heaven</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Delivered: <span id="deliveryCount">0</span>/5</div>
            <div class="cosmic-path">
              <div class="realm heaven-realm">
                <span class="realm-label">☀️ Heaven (Gods)</span>
                <div class="offering-zone" id="heavenZone"></div>
              </div>
              <div class="path-center">
                <div class="herald-agni" id="herald">🔥</div>
              </div>
              <div class="realm earth-realm">
                <span class="realm-label">🌍 Earth (Mortals)</span>
                <div class="offering-zone" id="earthZone"></div>
              </div>
            </div>
            <div class="journey-controls">
              <button class="journey-btn" onclick="Mandala6Games.heraldJourney.travel()">
                Travel ↕️
              </button>
              <button class="journey-btn pickup-btn" onclick="Mandala6Games.heraldJourney.pickupDeliver()">
                Pick Up / Deliver 🎁
              </button>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startHeraldBtn">Begin</button>
            <button class="vn-btn-skip" onclick="Mandala6Games.heraldJourney.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startHeraldBtn').onclick = () => this.beginJourney();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        beginJourney() {
            document.getElementById('startHeraldBtn').style.display = 'none';
            this.carrying = null;

            // Spawn offerings periodically
            this.gameLoop = setInterval(() => {
                if (Math.random() < 0.3 && this.offerings.length < 3) {
                    this.spawnOffering();
                }
            }, 1500);

            this.spawnOffering();
        },

        spawnOffering() {
            const onEarth = Math.random() < 0.5;
            const zone = document.getElementById(onEarth ? 'earthZone' : 'heavenZone');

            const offering = document.createElement('span');
            offering.className = 'offering-item';
            offering.textContent = onEarth ? '🥛' : '⚡'; // Mortals give milk, Gods give blessings
            offering.dataset.destination = onEarth ? 'heaven' : 'earth';
            zone.appendChild(offering);

            this.offerings.push({
                el: offering,
                from: onEarth ? 'earth' : 'heaven',
                to: onEarth ? 'heaven' : 'earth'
            });
        },

        travel() {
            this.position = this.position === 'earth' ? 'heaven' : 'earth';
            const herald = document.getElementById('herald');
            herald.style.top = this.position === 'heaven' ? '10%' : '70%';

            if (typeof playSound === 'function') playSound('click');
        },

        pickupDeliver() {
            if (this.carrying) {
                // Try to deliver
                if (this.carrying.to === this.position) {
                    this.delivered++;
                    document.getElementById('deliveryCount').textContent = this.delivered;
                    document.getElementById('herald').textContent = '🔥';
                    this.carrying = null;

                    if (typeof playSound === 'function') playSound('click');

                    if (this.delivered >= this.targetDeliveries) {
                        this.complete();
                    }
                }
            } else {
                // Try to pick up
                const offering = this.offerings.find(o => o.from === this.position);
                if (offering) {
                    this.carrying = offering;
                    offering.el.remove();
                    this.offerings = this.offerings.filter(o => o !== offering);
                    document.getElementById('herald').textContent = offering.from === 'earth' ? '🔥🥛' : '🔥⚡';
                }
            }
        },

        complete() {
            clearInterval(this.gameLoop);

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">✨ Divine Messenger! ✨</div>
        <div class="verse-quote">"As envoy of the Gods thou traversest both worlds"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala6Games.heraldJourney.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala6_heraldJourney = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            clearInterval(this.gameLoop);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    }
};

// HUD Scaling System
if (typeof MandalaHUD === 'undefined') {
    var MandalaHUD = {
        fitToScreen() {
            const hud = document.querySelector('.vn-game-hud');
            if (!hud) return;

            const baseWidth = 960;
            const baseHeight = 600;
            const scaleX = (window.innerWidth * 0.95) / baseWidth;
            const scaleY = (window.innerHeight * 0.9) / baseHeight;
            const scale = Math.min(scaleX, scaleY, 1);

            hud.style.transform = `scale(${scale})`;
        }
    };

    window.addEventListener('resize', () => MandalaHUD.fitToScreen());
}
