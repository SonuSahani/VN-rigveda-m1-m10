/**
 * Mandala 5 Mini-Games
 * Based on Atri family hymns - 87 hymns, 727 stanzas
 * Fixed HUD System - No Scrolling
 */

const Mandala5Games = {

    // ============================================
    // GAME 1: Agni the Many-Formed (Hymn 5.3)
    // "Thou at thy birth art Varuna... thou becomest Mitra... thou art Indra"
    // Match Agni's aspects to their descriptions
    // ============================================
    manyForms: {
        container: null,
        forms: [
            { name: 'Varuṇa', desc: 'Guardian of cosmic order', matched: false },
            { name: 'Mitra', desc: 'Friend and ally of mortals', matched: false },
            { name: 'Indra', desc: 'Giver of strength to worshippers', matched: false },
            { name: 'Aryaman', desc: 'Protector of maidens', matched: false }
        ],
        selected: null,
        matches: 0,

        start() {
            this.matches = 0;
            this.selected = null;
            this.forms.forEach(f => f.matched = false);

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🔥 Agni the Many-Formed</h2>
            <p>Match Agni's divine aspects to their meanings</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Matched: <span id="formMatches">0</span>/4</div>
            <div class="matching-game">
              <div class="form-column" id="formsCol"></div>
              <div class="desc-column" id="descsCol"></div>
            </div>
            <div id="formFeedback" class="game-message"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" onclick="Mandala5Games.manyForms.reset()">Reset</button>
            <button class="vn-btn-skip" onclick="Mandala5Games.manyForms.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.renderCards();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        renderCards() {
            const formsCol = document.getElementById('formsCol');
            const descsCol = document.getElementById('descsCol');

            // Shuffle descriptions
            const shuffledDescs = [...this.forms].sort(() => Math.random() - 0.5);

            formsCol.innerHTML = '';
            descsCol.innerHTML = '';

            this.forms.forEach((form, i) => {
                const card = document.createElement('div');
                card.className = 'match-card form-card';
                card.dataset.name = form.name;
                card.textContent = form.name;
                card.onclick = () => this.selectForm(form.name, card);
                formsCol.appendChild(card);
            });

            shuffledDescs.forEach((form, i) => {
                const card = document.createElement('div');
                card.className = 'match-card desc-card';
                card.dataset.name = form.name;
                card.textContent = form.desc;
                card.onclick = () => this.selectDesc(form.name, card);
                descsCol.appendChild(card);
            });
        },

        selectForm(name, card) {
            if (this.forms.find(f => f.name === name)?.matched) return;

            document.querySelectorAll('.form-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            this.selected = { type: 'form', name };
        },

        selectDesc(name, card) {
            if (!this.selected || this.selected.type !== 'form') return;
            if (this.forms.find(f => f.name === name)?.matched) return;

            const feedback = document.getElementById('formFeedback');

            if (this.selected.name === name) {
                // Correct match!
                this.forms.find(f => f.name === name).matched = true;
                this.matches++;
                document.getElementById('formMatches').textContent = this.matches;

                document.querySelector(`.form-card[data-name="${name}"]`).classList.add('matched');
                card.classList.add('matched');

                feedback.textContent = '✓ Correct!';
                feedback.className = 'game-message success';

                if (typeof playSound === 'function') playSound('click');

                if (this.matches >= 4) {
                    setTimeout(() => this.complete(), 500);
                }
            } else {
                feedback.textContent = '✗ Try again';
                feedback.className = 'game-message fail';
            }

            document.querySelectorAll('.form-card').forEach(c => c.classList.remove('selected'));
            this.selected = null;

            setTimeout(() => {
                feedback.textContent = '';
                feedback.className = 'game-message';
            }, 800);
        },

        reset() {
            this.matches = 0;
            this.selected = null;
            this.forms.forEach(f => f.matched = false);
            document.getElementById('formMatches').textContent = '0';
            this.renderCards();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🔥 All Forms United! 🔥</div>
        <div class="verse-quote">"In thee, O Son of Strength, all Gods are centred"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.manyForms.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala5_manyForms = true;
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
    // GAME 2: Hidden Fire (Hymn 5.2:7, 5.11:6)
    // "Thou from the stake didst loose Śunaḥśepa"
    // "Angirases discovered thee hidden, fleeing from wood to wood"
    // Find the hidden Agni in the woods
    // ============================================
    hiddenFire: {
        container: null,
        woods: [],
        agniPosition: -1,
        attempts: 0,
        maxAttempts: 5,
        found: false,

        start() {
            this.attempts = 0;
            this.found = false;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🌲 The Hidden Fire</h2>
            <p>Find Agni hiding in the sacred woods</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Attempts: <span id="searchAttempts">0</span>/5</div>
            <div class="woods-grid" id="woodsGrid"></div>
            <div id="searchHint" class="game-message">Click the trees to search...</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala5Games.hiddenFire.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.createWoods();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        createWoods() {
            const grid = document.getElementById('woodsGrid');
            grid.innerHTML = '';

            this.agniPosition = Math.floor(Math.random() * 9);

            for (let i = 0; i < 9; i++) {
                const wood = document.createElement('div');
                wood.className = 'wood-cell';
                wood.innerHTML = '🌲';
                wood.dataset.index = i;
                wood.onclick = () => this.searchWood(i, wood);
                grid.appendChild(wood);
            }
        },

        searchWood(index, el) {
            if (this.found || el.classList.contains('searched')) return;

            this.attempts++;
            document.getElementById('searchAttempts').textContent = this.attempts;
            el.classList.add('searched');

            const hint = document.getElementById('searchHint');

            if (index === this.agniPosition) {
                // Found Agni!
                el.innerHTML = '🔥';
                el.classList.add('agni-found');
                this.found = true;

                if (typeof playSound === 'function') playSound('click');

                setTimeout(() => this.complete(), 800);
            } else {
                // Give directional hint
                const agniRow = Math.floor(this.agniPosition / 3);
                const agniCol = this.agniPosition % 3;
                const searchRow = Math.floor(index / 3);
                const searchCol = index % 3;

                const dist = Math.abs(agniRow - searchRow) + Math.abs(agniCol - searchCol);

                if (dist === 1) {
                    hint.textContent = '🔥 Very warm! Agni is near...';
                } else if (dist === 2) {
                    hint.textContent = '💨 Warm... keep searching';
                } else {
                    hint.textContent = '❄️ Cold... try another area';
                }

                if (this.attempts >= this.maxAttempts) {
                    this.fail();
                }
            }
        },

        fail() {
            // Reveal Agni
            const grid = document.getElementById('woodsGrid');
            grid.children[this.agniPosition].innerHTML = '🔥';
            grid.children[this.agniPosition].classList.add('agni-revealed');

            document.getElementById('searchHint').textContent = 'Agni escaped! Try again...';

            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.hiddenFire.retry()">Retry</button>
        <button class="vn-btn-skip" onclick="Mandala5Games.hiddenFire.close()">Skip</button>
      `;
        },

        retry() {
            this.close();
            this.start();
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🔥 Agni Discovered! 🔥</div>
        <div class="verse-quote">"The Angirases discovered thee hidden, fleeing from wood to wood"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.hiddenFire.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala5_hiddenFire = true;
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
    // GAME 3: River Crossing (Hymn 5.4:9)
    // "Bear us as in a boat across a river"
    // Navigate boat across the river
    // ============================================
    riverCrossing: {
        container: null,
        boatPos: 0,
        obstacles: [],
        progress: 0,
        targetProgress: 100,
        gameLoop: null,
        isPlaying: false,

        start() {
            this.boatPos = 50;
            this.progress = 0;
            this.obstacles = [];
            this.isPlaying = false;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🚣 River Crossing</h2>
            <p>Guide the boat across the sacred river</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Progress: <span id="crossProgress">0</span>%</div>
            <div class="river-area" id="riverArea">
              <div class="boat" id="boat">🚣</div>
              <div class="shore start-shore">🌿 Start</div>
              <div class="shore end-shore">🌿 End</div>
            </div>
            <div class="boat-controls">
              <button class="control-btn" id="upBtn">↑</button>
              <button class="control-btn" id="downBtn">↓</button>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startCrossBtn">Begin Crossing</button>
            <button class="vn-btn-skip" onclick="Mandala5Games.riverCrossing.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startCrossBtn').onclick = () => this.beginCrossing();

            // Touch/mouse controls
            document.getElementById('upBtn').onmousedown = () => this.moveBoat(-5);
            document.getElementById('downBtn').onmousedown = () => this.moveBoat(5);

            // Keyboard controls
            document.addEventListener('keydown', this.handleKey.bind(this));

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        handleKey(e) {
            if (!this.isPlaying) return;
            if (e.key === 'ArrowUp' || e.key === 'w') this.moveBoat(-5);
            if (e.key === 'ArrowDown' || e.key === 's') this.moveBoat(5);
        },

        moveBoat(delta) {
            this.boatPos = Math.max(10, Math.min(90, this.boatPos + delta));
            document.getElementById('boat').style.top = this.boatPos + '%';
        },

        beginCrossing() {
            document.getElementById('startCrossBtn').style.display = 'none';
            this.isPlaying = true;

            this.gameLoop = setInterval(() => {
                this.progress += 0.5;
                document.getElementById('crossProgress').textContent = Math.floor(this.progress);
                document.getElementById('boat').style.left = (10 + this.progress * 0.8) + '%';

                // Spawn obstacles
                if (Math.random() < 0.03) {
                    this.spawnObstacle();
                }

                // Move obstacles
                this.updateObstacles();

                // Check collision
                if (this.checkCollision()) {
                    this.fail();
                    return;
                }

                if (this.progress >= this.targetProgress) {
                    this.complete();
                }
            }, 50);
        },

        spawnObstacle() {
            const river = document.getElementById('riverArea');
            const obs = document.createElement('div');
            obs.className = 'river-obstacle';
            obs.innerHTML = '🪨';
            obs.style.right = '0%';
            obs.style.top = (10 + Math.random() * 80) + '%';
            river.appendChild(obs);
            this.obstacles.push({ el: obs, x: 100, y: parseFloat(obs.style.top) });
        },

        updateObstacles() {
            this.obstacles.forEach((obs, i) => {
                obs.x -= 2;
                obs.el.style.right = (100 - obs.x) + '%';

                if (obs.x < 0) {
                    obs.el.remove();
                    this.obstacles.splice(i, 1);
                }
            });
        },

        checkCollision() {
            const boatX = 10 + this.progress * 0.8;
            const boatY = this.boatPos;

            for (let obs of this.obstacles) {
                const obsX = obs.x;
                const obsY = obs.y;

                if (Math.abs(boatX - obsX) < 8 && Math.abs(boatY - obsY) < 10) {
                    return true;
                }
            }
            return false;
        },

        fail() {
            clearInterval(this.gameLoop);
            this.isPlaying = false;

            document.getElementById('boat').classList.add('boat-sunk');

            setTimeout(() => {
                document.querySelector('.hud-content').innerHTML = `
          <div class="fail-text">The boat struck a rock!</div>
          <div class="retry-msg">Try again...</div>
        `;
                document.querySelector('.hud-controls').innerHTML = `
          <button class="vn-btn" onclick="Mandala5Games.riverCrossing.retry()">Retry</button>
          <button class="vn-btn-skip" onclick="Mandala5Games.riverCrossing.close()">Skip</button>
        `;
            }, 500);
        },

        retry() {
            document.removeEventListener('keydown', this.handleKey);
            this.close();
            this.start();
        },

        complete() {
            clearInterval(this.gameLoop);
            this.isPlaying = false;

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🚣 Safe Passage! 🚣</div>
        <div class="verse-quote">"Bear us as in a boat across a river"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.riverCrossing.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala5_riverCrossing = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            clearInterval(this.gameLoop);
            document.removeEventListener('keydown', this.handleKey);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // GAME 4: Truth vs Falsehood (Hymn 5.12)
    // "Mark the Law... send forth the streams of eternal Order"
    // "Who are protectors of the speech of liars?"
    // Sort statements into Truth (Ṛta) or Falsehood
    // ============================================
    truthFalsehood: {
        container: null,
        statements: [
            { text: 'Agni is the messenger of gods', truth: true },
            { text: 'Sorcery can defeat the sacred law', truth: false },
            { text: 'The Red Steer guards eternal order', truth: true },
            { text: 'Liars deserve protection', truth: false },
            { text: 'Homage leads to wide dwelling', truth: true },
            { text: 'Falsehood protects the righteous', truth: false }
        ],
        currentIndex: 0,
        score: 0,

        start() {
            this.currentIndex = 0;
            this.score = 0;
            // Shuffle statements
            this.statements = this.statements.sort(() => Math.random() - 0.5);

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>⚖️ Truth vs Falsehood</h2>
            <p>Judge each statement by the eternal Law</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Score: <span id="truthScore">0</span>/6</div>
            <div class="statement-box" id="statementBox"></div>
            <div class="judgment-buttons">
              <button class="judge-btn truth-btn" onclick="Mandala5Games.truthFalsehood.judge(true)">
                ☀️ Ṛta (Truth)
              </button>
              <button class="judge-btn false-btn" onclick="Mandala5Games.truthFalsehood.judge(false)">
                🌑 Anṛta (False)
              </button>
            </div>
            <div id="judgeFeedback" class="game-message"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala5Games.truthFalsehood.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.showStatement();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        showStatement() {
            if (this.currentIndex >= this.statements.length) {
                this.complete();
                return;
            }

            const stmt = this.statements[this.currentIndex];
            document.getElementById('statementBox').textContent = `"${stmt.text}"`;
        },

        judge(isTrue) {
            const stmt = this.statements[this.currentIndex];
            const feedback = document.getElementById('judgeFeedback');

            if (stmt.truth === isTrue) {
                this.score++;
                document.getElementById('truthScore').textContent = this.score;
                feedback.textContent = '✓ Correct judgment!';
                feedback.className = 'game-message success';
                if (typeof playSound === 'function') playSound('click');
            } else {
                feedback.textContent = '✗ The Law says otherwise...';
                feedback.className = 'game-message fail';
            }

            this.currentIndex++;

            setTimeout(() => {
                feedback.textContent = '';
                feedback.className = 'game-message';
                this.showStatement();
            }, 1000);
        },

        complete() {
            const passed = this.score >= 4;

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">${passed ? '⚖️ Wisdom Attained! ⚖️' : '⚖️ Keep Seeking Truth ⚖️'}</div>
        <div class="final-score">Final Score: ${this.score}/6</div>
        <div class="verse-quote">"I use no sorcery with might or falsehood—the sacred Law of the Red Steer I follow"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.truthFalsehood.close()">Continue</button>
      `;

            if (passed && typeof state !== 'undefined') state.mandala5_truthFalsehood = true;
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
    // GAME 5: Kindle the Dawn (Hymn 5.1)
    // "Agni is wakened by the people's fuel to meet the Dawn"
    // Add fuel in rhythm to make flames rise to heaven
    // ============================================
    kindleDawn: {
        container: null,
        flameHeight: 0,
        targetHeight: 100,
        beatInterval: null,
        beatActive: false,
        fuelAdded: 0,

        start() {
            this.flameHeight = 0;
            this.fuelAdded = 0;
            this.beatActive = false;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud">
          <div class="hud-header">
            <h2>🌅 Kindle the Dawn</h2>
            <p>Add fuel when the beat glows to raise the flames!</p>
          </div>
          <div class="hud-content">
            <div class="game-status">Flame Height: <span id="flameHeight">0</span>%</div>
            <div class="kindle-area">
              <div class="flame-meter">
                <div class="flame-fill" id="flameFill"></div>
                <div class="dawn-marker">🌅</div>
              </div>
              <div class="kindle-fire" id="kindleFire">🔥</div>
              <div class="beat-indicator" id="beatIndicator">●</div>
            </div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startKindleBtn">Begin</button>
            <button class="vn-btn fuel-btn" id="fuelBtn" style="display:none">Add Fuel 🪵</button>
            <button class="vn-btn-skip" onclick="Mandala5Games.kindleDawn.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startKindleBtn').onclick = () => this.beginKindling();
            document.getElementById('fuelBtn').onclick = () => this.addFuel();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        beginKindling() {
            document.getElementById('startKindleBtn').style.display = 'none';
            document.getElementById('fuelBtn').style.display = 'inline-block';

            // Start beat cycle
            this.beatInterval = setInterval(() => {
                this.beatActive = true;
                document.getElementById('beatIndicator').classList.add('beat-on');

                setTimeout(() => {
                    this.beatActive = false;
                    document.getElementById('beatIndicator').classList.remove('beat-on');

                    // Flame slowly decreases
                    this.flameHeight = Math.max(0, this.flameHeight - 3);
                    this.updateFlame();
                }, 400);
            }, 1000);
        },

        addFuel() {
            if (this.beatActive) {
                // Good timing!
                this.flameHeight = Math.min(this.targetHeight, this.flameHeight + 15);
                this.fuelAdded++;

                if (typeof playSound === 'function') playSound('click');

                if (this.flameHeight >= this.targetHeight) {
                    this.complete();
                }
            } else {
                // Bad timing
                this.flameHeight = Math.max(0, this.flameHeight - 10);
            }

            this.updateFlame();
        },

        updateFlame() {
            document.getElementById('flameHeight').textContent = Math.floor(this.flameHeight);
            document.getElementById('flameFill').style.height = this.flameHeight + '%';

            // Scale fire emoji
            const scale = 1 + (this.flameHeight / 100) * 1.5;
            document.getElementById('kindleFire').style.transform = `scale(${scale})`;
        },

        complete() {
            clearInterval(this.beatInterval);

            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-text">🌅 Dawn Breaks! 🌅</div>
        <div class="verse-quote">"His flames are rising to the vault of heaven!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.kindleDawn.close()">Continue</button>
      `;

            if (typeof state !== 'undefined') state.mandala5_kindleDawn = true;
            if (typeof playSound === 'function') playSound('success');
        },

        close() {
            clearInterval(this.beatInterval);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    }
};

// HUD Scaling System (shared)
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
