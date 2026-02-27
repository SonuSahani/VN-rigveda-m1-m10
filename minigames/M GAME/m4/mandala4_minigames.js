/**
 * Mandala 4 Mini-Games
 * Based on Vāmadeva Gautama's hymns to Agni
 * Fixed HUD System - No Scrolling
 */

const Mandala4Games = {

    // ============================================
    // GAME 1: Agni's Three Births (Hymn 4.1:7)
    // "Three are those births, the true, the most exalted"
    // Memory sequence game - remember flame positions
    // ============================================
    threeBirths: {
        container: null,
        sequence: [],
        playerSequence: [],
        round: 1,
        maxRounds: 3,
        flamePositions: ['left', 'center', 'right'],
        isShowingSequence: false,

        start() {
            this.sequence = [];
            this.playerSequence = [];
            this.round = 1;
            this.isShowingSequence = false;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🔥 Agni's Three Births</h2>
            <p>Remember the sequence of sacred flames</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Round: <span id="birthRound">1</span>/3</div>
            <div class="birth-flames">
              <div class="flame-slot" data-pos="left" id="flameLeft">
                <div class="flame-icon">🔥</div>
                <div class="flame-label">Earth</div>
              </div>
              <div class="flame-slot" data-pos="center" id="flameCenter">
                <div class="flame-icon">🔥</div>
                <div class="flame-label">Atmosphere</div>
              </div>
              <div class="flame-slot" data-pos="right" id="flameRight">
                <div class="flame-icon">🔥</div>
                <div class="flame-label">Heaven</div>
              </div>
            </div>
            <div id="birthMessage" class="game-message">Watch the flames...</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startBirthBtn">Begin</button>
            <button class="vn-btn-skip" onclick="Mandala4Games.threeBirths.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            // Bind events
            document.getElementById('startBirthBtn').onclick = () => this.startRound();
            document.querySelectorAll('.flame-slot').forEach(slot => {
                slot.onclick = () => this.selectFlame(slot.dataset.pos);
            });

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        startRound() {
            document.getElementById('startBirthBtn').style.display = 'none';
            this.sequence = [];
            this.playerSequence = [];

            // Generate sequence for this round (round number = sequence length)
            for (let i = 0; i < this.round + 2; i++) {
                this.sequence.push(this.flamePositions[Math.floor(Math.random() * 3)]);
            }

            this.showSequence();
        },

        showSequence() {
            this.isShowingSequence = true;
            document.getElementById('birthMessage').textContent = 'Watch carefully...';

            let i = 0;
            const interval = setInterval(() => {
                // Reset all flames
                document.querySelectorAll('.flame-slot').forEach(s => s.classList.remove('flame-active'));

                if (i < this.sequence.length) {
                    const pos = this.sequence[i];
                    const flameId = 'flame' + pos.charAt(0).toUpperCase() + pos.slice(1);
                    document.getElementById(flameId).classList.add('flame-active');
                    i++;
                } else {
                    clearInterval(interval);
                    setTimeout(() => {
                        document.querySelectorAll('.flame-slot').forEach(s => s.classList.remove('flame-active'));
                        this.isShowingSequence = false;
                        document.getElementById('birthMessage').textContent = 'Now repeat the sequence!';
                    }, 500);
                }
            }, 800);
        },

        selectFlame(pos) {
            if (this.isShowingSequence) return;

            // Flash the selected flame
            const flameId = 'flame' + pos.charAt(0).toUpperCase() + pos.slice(1);
            const flameEl = document.getElementById(flameId);
            flameEl.classList.add('flame-selected');
            setTimeout(() => flameEl.classList.remove('flame-selected'), 200);

            this.playerSequence.push(pos);

            // Check if correct so far
            const idx = this.playerSequence.length - 1;
            if (this.playerSequence[idx] !== this.sequence[idx]) {
                document.getElementById('birthMessage').textContent = '❌ Wrong! Try again...';
                this.playerSequence = [];
                setTimeout(() => this.showSequence(), 1000);
                return;
            }

            // Check if sequence complete
            if (this.playerSequence.length === this.sequence.length) {
                this.round++;
                document.getElementById('birthRound').textContent = Math.min(this.round, 3);

                if (this.round > this.maxRounds) {
                    this.complete();
                } else {
                    document.getElementById('birthMessage').textContent = '✓ Correct! Next birth...';
                    setTimeout(() => this.startRound(), 1000);
                }
            }
        },

        complete() {
            document.getElementById('birthMessage').innerHTML = `
        <div class="victory-text">🔥 Sacred Knowledge Received! 🔥</div>
        <div class="verse-quote">"Three are those births, the true, the most exalted"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.threeBirths.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala4_threeBirths = true;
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
    // GAME 2: Dawn's Liberation (Hymn 4.1:13-17)
    // "Forth drave they, with loud call, Dawn's teeming Milch-kine"
    // Click to extend light and free the cows
    // ============================================
    dawnLiberation: {
        container: null,
        cows: [],
        cowsFreed: 0,
        totalCows: 5,
        lightEnergy: 100,

        start() {
            this.cowsFreed = 0;
            this.lightEnergy = 100;
            this.cows = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🌅 Dawn's Liberation</h2>
            <p>Free the sacred cows from the mountain cave</p>
          </div>
          <div class="hud-content">
            <div class="game-status">
              Freed: <span id="cowCount">0</span>/5 | 
              Light: <span id="lightEnergy">100</span>%
            </div>
            <div class="cave-area" id="caveArea">
              <div class="light-source" id="lightSource">☀️</div>
              <!-- Cows will be added dynamically -->
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala4Games.dawnLiberation.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.placeCows();
            this.setupClicks();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        placeCows() {
            const caveArea = document.getElementById('caveArea');
            const positions = [
                { x: 70, y: 20 }, { x: 85, y: 50 }, { x: 60, y: 70 },
                { x: 80, y: 80 }, { x: 90, y: 30 }
            ];

            positions.forEach((pos, i) => {
                const cow = document.createElement('div');
                cow.className = 'hidden-cow';
                cow.id = `cow_${i}`;
                cow.style.left = pos.x + '%';
                cow.style.top = pos.y + '%';
                cow.innerHTML = '🐄';
                cow.dataset.freed = 'false';
                caveArea.appendChild(cow);
                this.cows.push({ el: cow, x: pos.x, y: pos.y, freed: false });
            });
        },

        setupClicks() {
            const caveArea = document.getElementById('caveArea');
            caveArea.onclick = (e) => {
                if (this.lightEnergy <= 0) return;

                const rect = caveArea.getBoundingClientRect();
                const clickX = ((e.clientX - rect.left) / rect.width) * 100;
                const clickY = ((e.clientY - rect.top) / rect.height) * 100;

                // Create light beam effect
                this.createLightBeam(clickX, clickY);

                // Check if click is near any cow
                this.cows.forEach((cow, i) => {
                    if (cow.freed) return;
                    const dist = Math.sqrt(Math.pow(clickX - cow.x, 2) + Math.pow(clickY - cow.y, 2));
                    if (dist < 15) {
                        this.freeCow(i);
                    }
                });

                // Reduce light energy
                this.lightEnergy -= 10;
                document.getElementById('lightEnergy').textContent = this.lightEnergy;

                if (this.lightEnergy <= 0 && this.cowsFreed < this.totalCows) {
                    document.getElementById('caveArea').innerHTML += `
            <div class="game-over-msg">Light exhausted! Tap to retry</div>
          `;
                    setTimeout(() => this.reset(), 2000);
                }
            };
        },

        createLightBeam(x, y) {
            const beam = document.createElement('div');
            beam.className = 'light-beam';
            beam.style.left = x + '%';
            beam.style.top = y + '%';
            document.getElementById('caveArea').appendChild(beam);
            setTimeout(() => beam.remove(), 500);
        },

        freeCow(index) {
            const cow = this.cows[index];
            if (cow.freed) return;

            cow.freed = true;
            cow.el.classList.add('cow-freed');
            this.cowsFreed++;
            document.getElementById('cowCount').textContent = this.cowsFreed;

            if (typeof playSound === 'function') playSound('click');

            if (this.cowsFreed >= this.totalCows) {
                this.complete();
            }
        },

        reset() {
            this.close();
            this.start();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🌅 The Dawn Rises! 🌅</div>
        <div class="verse-quote">"The turbid darkness fled, the heaven was splendid!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.dawnLiberation.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala4_dawnLiberation = true;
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
    // GAME 3: Rakshasa Slayer (Hymn 4.4)
    // "Transfix the fiends with darts that burn most fiercely"
    // Click demons before they reach center
    // ============================================
    rakshasaSlayer: {
        container: null,
        demons: [],
        score: 0,
        targetScore: 10,
        missed: 0,
        maxMissed: 3,
        gameLoop: null,
        spawnLoop: null,

        start() {
            this.demons = [];
            this.score = 0;
            this.missed = 0;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>⚔️ Rakshasa Slayer</h2>
            <p>Strike the demons with Agni's flames!</p>
          </div>
          <div class="hud-content">
            <div class="game-status">
              Slain: <span id="demonScore">0</span>/10 | 
              Escaped: <span id="demonMissed">0</span>/3
            </div>
            <div class="battle-arena" id="battleArena">
              <div class="agni-center">🔥</div>
              <!-- Demons spawn here -->
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startBattleBtn">Begin Battle</button>
            <button class="vn-btn-skip" onclick="Mandala4Games.rakshasaSlayer.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startBattleBtn').onclick = () => this.beginBattle();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        beginBattle() {
            document.getElementById('startBattleBtn').style.display = 'none';

            // Spawn demons periodically
            this.spawnLoop = setInterval(() => this.spawnDemon(), 1200);

            // Move demons toward center
            this.gameLoop = setInterval(() => this.updateDemons(), 50);
        },

        spawnDemon() {
            if (this.score >= this.targetScore) return;

            const arena = document.getElementById('battleArena');
            const demon = document.createElement('div');
            demon.className = 'demon';
            demon.innerHTML = '👹';

            // Random edge position
            const edge = Math.floor(Math.random() * 4);
            let x, y;
            switch (edge) {
                case 0: x = Math.random() * 100; y = 0; break;
                case 1: x = 100; y = Math.random() * 100; break;
                case 2: x = Math.random() * 100; y = 100; break;
                case 3: x = 0; y = Math.random() * 100; break;
            }

            demon.style.left = x + '%';
            demon.style.top = y + '%';

            const demonData = { el: demon, x, y, speed: 0.3 + Math.random() * 0.2 };
            this.demons.push(demonData);

            demon.onclick = (e) => {
                e.stopPropagation();
                this.slayDemon(demonData);
            };

            arena.appendChild(demon);
        },

        updateDemons() {
            const centerX = 50, centerY = 50;

            this.demons.forEach((d, i) => {
                if (!d.el.parentNode) return;

                // Move toward center
                const dx = centerX - d.x;
                const dy = centerY - d.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 5) {
                    // Demon reached center
                    d.el.remove();
                    this.demons.splice(i, 1);
                    this.missed++;
                    document.getElementById('demonMissed').textContent = this.missed;

                    if (this.missed >= this.maxMissed) {
                        this.fail();
                    }
                } else {
                    d.x += (dx / dist) * d.speed;
                    d.y += (dy / dist) * d.speed;
                    d.el.style.left = d.x + '%';
                    d.el.style.top = d.y + '%';
                }
            });
        },

        slayDemon(demonData) {
            demonData.el.classList.add('demon-slain');
            setTimeout(() => demonData.el.remove(), 200);

            const idx = this.demons.indexOf(demonData);
            if (idx > -1) this.demons.splice(idx, 1);

            this.score++;
            document.getElementById('demonScore').textContent = this.score;

            if (typeof playSound === 'function') playSound('click');

            if (this.score >= this.targetScore) {
                this.complete();
            }
        },

        fail() {
            clearInterval(this.gameLoop);
            clearInterval(this.spawnLoop);

            document.querySelector('.hud-content').innerHTML = `
        <div class="fail-text">The demons overran Agni's fire...</div>
        <div class="retry-msg">Try again!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.rakshasaSlayer.retry()">Retry</button>
        <button class="vn-btn-skip" onclick="Mandala4Games.rakshasaSlayer.close()">Skip</button>
      `;
        },

        retry() {
            this.close();
            this.start();
        },

        complete() {
            clearInterval(this.gameLoop);
            clearInterval(this.spawnLoop);

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">⚔️ Demons Vanquished! ⚔️</div>
        <div class="verse-quote">"Destroy our foemen whether kin or stranger"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.rakshasaSlayer.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala4_rakshasaSlayer = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            clearInterval(this.gameLoop);
            clearInterval(this.spawnLoop);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // GAME 4: Sacred Offering (Hymn 4.2:6-8)
    // "Whoso sings praise to thee at eve or morning"
    // Timing-based offering game
    // ============================================
    sacredOffering: {
        container: null,
        offerings: 0,
        targetOfferings: 5,
        isActive: false,
        marker: null,
        bar: null,

        start() {
            this.offerings = 0;
            this.isActive = false;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🪔 Sacred Offering</h2>
            <p>Time your offering to the sacred rhythm</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Offerings: <span id="offeringCount">0</span>/5</div>
            <div class="offering-display">
              <div class="altar-fire">🔥</div>
              <div class="timing-bar" id="timingBar">
                <div class="timing-zone"></div>
                <div class="timing-marker" id="timingMarker"></div>
              </div>
              <div id="offeringFeedback" class="offering-feedback"></div>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="offerBtn">Make Offering</button>
            <button class="vn-btn-skip" onclick="Mandala4Games.sacredOffering.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.marker = document.getElementById('timingMarker');
            this.bar = document.getElementById('timingBar');

            document.getElementById('offerBtn').onclick = () => this.makeOffering();

            this.startMarker();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        startMarker() {
            this.isActive = true;
            this.animateMarker();
        },

        animateMarker() {
            if (!this.isActive || !this.marker) return;

            let pos = 0;
            let dir = 1;

            const animate = () => {
                if (!this.isActive || !this.marker) return;

                pos += dir * 2;
                if (pos >= 100) { pos = 100; dir = -1; }
                if (pos <= 0) { pos = 0; dir = 1; }

                this.marker.style.left = pos + '%';
                this.currentPos = pos;

                requestAnimationFrame(animate);
            };

            animate();
        },

        makeOffering() {
            const pos = this.currentPos || 0;
            const feedback = document.getElementById('offeringFeedback');

            // Check if in the "sweet spot" (40-60%)
            if (pos >= 40 && pos <= 60) {
                this.offerings++;
                document.getElementById('offeringCount').textContent = this.offerings;
                feedback.textContent = '✓ Perfect Offering!';
                feedback.className = 'offering-feedback success';

                // Fire grows
                document.querySelector('.altar-fire').style.transform = `scale(${1 + this.offerings * 0.1})`;

                if (typeof playSound === 'function') playSound('click');

                if (this.offerings >= this.targetOfferings) {
                    this.complete();
                }
            } else {
                feedback.textContent = '✗ Timing off...';
                feedback.className = 'offering-feedback fail';
            }

            setTimeout(() => {
                feedback.textContent = '';
                feedback.className = 'offering-feedback';
            }, 800);
        },

        complete() {
            this.isActive = false;

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🪔 The Fire Blazes Bright! 🪔</div>
        <div class="verse-quote">"He, Agni, whom the Gods accept, has shone most brilliantly"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.sacredOffering.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala4_sacredOffering = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            this.isActive = false;
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // GAME 5: Vaiśvānara's Wisdom (Hymn 4.5)
    // Assemble the sacred epithet
    // ============================================
    vaisvanara: {
        container: null,
        correctOrder: ['वै', 'श्वा', 'न', 'र'],
        playerSequence: [],

        start() {
            this.playerSequence = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>📜 Vaiśvānara's Name</h2>
            <p>Assemble the sacred syllables in order</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Meaning: "Belonging to All Men"</div>
            <div id="assembledName" class="assembled-name"></div>
            <div id="syllablePool" class="syllable-pool">
              <!-- Syllables added dynamically -->
            </div>
            <div id="wisdomHint" class="wisdom-hint">वैश्वानर = Universal Fire</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala4Games.vaisvanara.reset()">Reset</button>
            <button class="vn-btn-skip" onclick="Mandala4Games.vaisvanara.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.shuffleSyllables();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        shuffleSyllables() {
            const pool = document.getElementById('syllablePool');
            const shuffled = [...this.correctOrder].sort(() => Math.random() - 0.5);

            pool.innerHTML = '';
            shuffled.forEach(syl => {
                const btn = document.createElement('button');
                btn.className = 'syllable-btn';
                btn.textContent = syl;
                btn.onclick = () => this.selectSyllable(syl, btn);
                pool.appendChild(btn);
            });
        },

        selectSyllable(syl, btn) {
            this.playerSequence.push(syl);
            btn.disabled = true;
            btn.classList.add('used');

            document.getElementById('assembledName').textContent = this.playerSequence.join('');

            // Check if correct so far
            for (let i = 0; i < this.playerSequence.length; i++) {
                if (this.playerSequence[i] !== this.correctOrder[i]) {
                    document.getElementById('wisdomHint').textContent = '❌ Incorrect order...';
                    setTimeout(() => this.reset(), 1000);
                    return;
                }
            }

            if (typeof playSound === 'function') playSound('click');

            // Check if complete
            if (this.playerSequence.length === this.correctOrder.length) {
                this.complete();
            }
        },

        reset() {
            this.playerSequence = [];
            document.getElementById('assembledName').textContent = '';
            document.getElementById('wisdomHint').textContent = 'वैश्वानर = Universal Fire';
            this.shuffleSyllables();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">📜 वैश्वानर 📜</div>
        <div class="assembled-name large">Vaiśvānara</div>
        <div class="verse-quote">"The Universal Fire, belonging to all men"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala4Games.vaisvanara.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala4_vaisvanara = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    }
};

// HUD Scaling System (shared)
const MandalaHUD = {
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
