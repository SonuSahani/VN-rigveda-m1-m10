/**
 * mandala1_2_minigames.js - Mini-Games for Mandala 1 & 2
 * Ṛta's Whisper — The Hymns of Creation
 * Matching game aesthetic with authentic Vedic themes
 * 
 * MANDALA 1 GAMES:
 * 1. Fire Kindling Rhythm (Agni - Hymn 1.1)
 * 2. Soma Pressing Sequence (Soma - Hymn 1.91)  
 * 3. Dawn Welcoming Puzzle (Uṣas - Hymn 1.123)
 * 
 * MANDALA 2 GAMES:
 * 4. Storm Calling (Maruts - Hymn 2.34)
 * 5. Sacred Water Flow (Āpas - Hymn 2.35)
 */

const Mandala1_2Games = {
    // ============================================
    // MANDALA 1 - GAME 1: FIRE KINDLING RHYTHM
    // ============================================
    fireKindling: {
        container: null,
        tapSequence: [],
        requiredTaps: 7,
        currentTap: 0,
        tempo: 600, // ms between taps
        lastTapTime: 0,
        tolerance: 150, // ms tolerance
        isPerfect: true,

        start() {
            this.tapSequence = [];
            this.currentTap = 0;
            this.lastTapTime = Date.now();
            this.isPerfect = true;

            this.container = document.createElement('div');
            this.container.className = 'minigame-overlay';
            this.container.innerHTML = `
                <div class="minigame-panel">
                    <h2>🔥 Fire Kindling Rhythm</h2>
                    <p style="text-align:center;opacity:0.9;margin-bottom:20px">
                        Strike the fire sticks in perfect rhythm to kindle Agni.<br>
                        Maintain steady tempo - not too fast, not too slow.
                    </p>

                    <div class="fire-kindling-area">
                        <div class="fire-pit" id="firePit">
                            <div class="spark-container" id="sparkContainer"></div>
                            <div class="flame-indicator" id="flameIndicator"></div>
                        </div>

                        <div class="rhythm-bar">
                            <div class="beat-guide" id="beatGuide"></div>
                        </div>

                        <div id="kindlingProgress" style="text-align:center;margin:15px 0;color:#D3BC8E;font-size:1.1rem">
                            Strikes: <span id="tapCount">0</span>/${this.requiredTaps}
                        </div>

                        <div id="kindlingFeedback" class="river-feedback"></div>
                    </div>

                    <div style="text-align:center;margin-top:20px">
                        <button class="btn btn-primary" id="kindleBtn" style="font-size:1.5rem;padding:20px 50px">
                            🪵 STRIKE!
                        </button>
                        <div style="margin-top:15px;color:rgba(236,229,216,0.7);font-size:0.9rem">
                            Tap at steady intervals to build the fire
                        </div>
                        <button class="btn skip-btn" id="kindleSkipBtn" style="margin-top:15px">Skip</button>
                    </div>
                </div>
            `;

            document.body.appendChild(this.container);

            document.getElementById('kindleBtn').onclick = () => this.strike();
            document.getElementById('kindleSkipBtn').onclick = () => this.skip();

            // Keyboard support
            document.addEventListener('keydown', this.keyHandler = (e) => {
                if (e.code === 'Space') {
                    e.preventDefault();
                    this.strike();
                }
            });
        },

        strike() {
            const now = Date.now();
            const timeSinceLastTap = now - this.lastTapTime;

            // First tap always succeeds
            if (this.currentTap === 0) {
                this.addSpark();
                this.currentTap++;
                this.lastTapTime = now;
                document.getElementById('tapCount').textContent = this.currentTap;
                this.showFeedback('Begin!', '#D3BC8E');
                return;
            }

            // Check tempo
            const deviation = Math.abs(timeSinceLastTap - this.tempo);

            if (deviation <= this.tolerance) {
                // Good timing!
                this.addSpark();
                this.currentTap++;
                this.lastTapTime = now;
                document.getElementById('tapCount').textContent = this.currentTap;

                if (deviation < 50) {
                    this.showFeedback('Perfect!', '#f4d79d');
                } else {
                    this.showFeedback('Good!', '#D3BC8E');
                    this.isPerfect = false;
                }

                if (window.playSound) playSound('click');

                if (this.currentTap >= this.requiredTaps) {
                    setTimeout(() => this.complete(), 500);
                }
            } else {
                // Too fast or too slow
                if (timeSinceLastTap < this.tempo - this.tolerance) {
                    this.showFeedback('Too Fast!', '#ff6b6b');
                } else {
                    this.showFeedback('Too Slow!', '#ff6b6b');
                }
                this.isPerfect = false;
                if (window.playSound) playSound('error');
            }
        },

        addSpark() {
            const pit = document.getElementById('sparkContainer');
            const spark = document.createElement('div');
            spark.className = 'fire-spark';
            spark.style.left = (20 + Math.random() * 60) + '%';
            spark.style.animationDelay = (Math.random() * 0.3) + 's';
            pit.appendChild(spark);

            setTimeout(() => spark.remove(), 1000);

            // Grow flame
            const flame = document.getElementById('flameIndicator');
            const progress = (this.currentTap / this.requiredTaps) * 100;
            flame.style.height = progress + '%';
            flame.style.opacity = 0.3 + (progress / 100) * 0.7;
        },

        showFeedback(text, color) {
            const feedback = document.getElementById('kindlingFeedback');
            feedback.textContent = text;
            feedback.style.color = color;
            feedback.style.opacity = '1';
            setTimeout(() => feedback.style.opacity = '0', 500);
        },

        complete() {
            const grade = this.isPerfect ? 'PERFECT' : 'GOOD';
            const msg = this.isPerfect
                ? 'Flawless rhythm! Agni blazes with full strength.'
                : 'Agni awakens, though the rhythm wavered.';
            const reward = this.isPerfect ? '+10 Unity, +5 Heart' : '+5 Unity';

            this.container.querySelector('.minigame-panel').innerHTML = `
                <div class="game-result-screen">
                    <div class="result-icon">🔥</div>
                    <div class="result-title">Fire Kindled!</div>
                    <div class="result-grade">${grade}</div>
                    <div class="result-desc">${msg}</div>
                    <div class="result-verse">"Agním īḷe puróhitam"</div>
                    <div class="result-reward">${reward}</div>
                    <div class="result-actions">
                        <button class="vn-btn" onclick="Mandala1_2Games.fireKindling.close()">Continue</button>
                    </div>
                </div>
            `;

            try {
                if (this.isPerfect) {
                    if (typeof state !== 'undefined') { state.unity += 10; state.heart += 5; }
                    if (typeof unlockAchievement === 'function') unlockAchievement('perfectKindling');
                } else {
                    if (typeof state !== 'undefined') state.unity += 5;
                }
                if (typeof state !== 'undefined') state.codex['fireKindling'] = {
                    title: 'Agní Kindling Ritual',
                    content: 'The sacred fire must be kindled with steady rhythm, representing the cosmic order (Ṛta). From RV 1.1 - "Agním īḷe puróhitam"'
                };
            } catch (e) { console.warn('State not available:', e); }
        },

        skip() {
            this.close();
        },

        close() {
            document.removeEventListener('keydown', this.keyHandler);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // MANDALA 1 - GAME 2: SOMA PRESSING SEQUENCE
    // ============================================
    somaPressing: {
        container: null,
        sequence: [],
        playerSequence: [],
        round: 1,
        maxRounds: 5,
        pressStones: ['stone1', 'stone2', 'stone3'],
        isPlaying: false,

        start() {
            this.sequence = [];
            this.playerSequence = [];
            this.round = 1;
            this.isPlaying = false;

            this.container = document.createElement('div');
            this.container.className = 'minigame-overlay';
            this.container.innerHTML = `
                <div class="minigame-panel">
                    <h2>🍃 Soma Pressing Sequence</h2>
                    <p style="text-align:center;opacity:0.9;margin-bottom:20px">
                        Press the sacred stones in the correct order to extract Soma.<br>
                        Watch the sequence, then repeat it perfectly.
                    </p>

                    <div id="somaRound" style="text-align:center;margin:15px 0;color:#D3BC8E;font-size:1.2rem">
                        Round: <span id="roundCount">1</span>/${this.maxRounds}
                    </div>

                    <div class="soma-press-area">
                        <div class="soma-vessel" id="somaVessel">
                            <div class="soma-liquid" id="somaLiquid"></div>
                        </div>

                        <div class="press-stones">
                            <button class="press-stone" id="stone1" data-stone="stone1">
                                <div class="stone-label">Left</div>
                            </button>
                            <button class="press-stone" id="stone2" data-stone="stone2">
                                <div class="stone-label">Center</div>
                            </button>
                            <button class="press-stone" id="stone3" data-stone="stone3">
                                <div class="stone-label">Right</div>
                            </button>
                        </div>
                    </div>

                    <div id="somaStatus" style="text-align:center;margin:20px 0;color:#ffd700;font-size:1.1rem;min-height:30px">
                        Prepare to watch...
                    </div>

                    <div style="text-align:center;margin-top:20px">
                        <button class="btn btn-primary" id="somaStartBtn">🍃 Begin Pressing</button>
                        <button class="btn skip-btn" id="somaSkipBtn">Skip</button>
                    </div>
                </div>
            `;

            document.body.appendChild(this.container);

            // Setup stone clicks
            this.pressStones.forEach(stone => {
                document.getElementById(stone).onclick = () => this.pressStone(stone);
            });

            document.getElementById('somaStartBtn').onclick = () => this.nextRound();
            document.getElementById('somaSkipBtn').onclick = () => this.skip();
        },

        async nextRound() {
            this.playerSequence = [];
            this.isPlaying = true;

            document.getElementById('somaStartBtn').style.display = 'none';
            document.getElementById('roundCount').textContent = this.round;

            // Add one more stone to sequence
            const randomStone = this.pressStones[Math.floor(Math.random() * 3)];
            this.sequence.push(randomStone);

            document.getElementById('somaStatus').textContent = 'Watch the sequence...';
            this.disableStones();

            // Play sequence
            for (let i = 0; i < this.sequence.length; i++) {
                await this.wait(600);
                this.lightStone(this.sequence[i]);
                await this.wait(400);
            }

            document.getElementById('somaStatus').textContent = 'Now repeat it!';
            this.enableStones();
            this.isPlaying = false;
        },

        pressStone(stone) {
            if (this.isPlaying) return;

            this.lightStone(stone);
            this.playerSequence.push(stone);

            // Check correctness
            const index = this.playerSequence.length - 1;
            if (this.playerSequence[index] !== this.sequence[index]) {
                // Wrong!
                document.getElementById('somaStatus').textContent = '❌ Wrong sequence!';
                document.getElementById('somaStatus').style.color = '#ff6b6b';
                if (window.playSound) playSound('error');
                setTimeout(() => {
                    document.getElementById('somaStatus').style.color = '#ffd700';
                    this.reset();
                }, 1500);
                return;
            }

            // Correct so far
            if (this.playerSequence.length === this.sequence.length) {
                // Round complete!
                this.addSomaLiquid();

                if (this.round >= this.maxRounds) {
                    setTimeout(() => this.complete(), 1000);
                } else {
                    this.round++;
                    document.getElementById('somaStatus').textContent = '✓ Correct! Next round...';
                    setTimeout(() => this.nextRound(), 1200);
                }
            }
        },

        lightStone(stone) {
            const btn = document.getElementById(stone);
            btn.classList.add('stone-pressed');
            if (window.playSound) playSound('click');
            setTimeout(() => btn.classList.remove('stone-pressed'), 300);
        },

        addSomaLiquid() {
            const liquid = document.getElementById('somaLiquid');
            const level = (this.round / this.maxRounds) * 100;
            liquid.style.height = level + '%';
        },

        disableStones() {
            this.pressStones.forEach(stone => {
                document.getElementById(stone).disabled = true;
            });
        },

        enableStones() {
            this.pressStones.forEach(stone => {
                document.getElementById(stone).disabled = false;
            });
        },

        reset() {
            this.sequence = [];
            this.playerSequence = [];
            this.round = 1;
            document.getElementById('somaLiquid').style.height = '0%';
            document.getElementById('somaStartBtn').style.display = 'inline-block';
        },

        complete() {
            this.container.querySelector('.minigame-panel').innerHTML = `
                <div class="game-result-screen">
                    <div class="result-icon">🍃</div>
                    <div class="result-title">Soma Extracted!</div>
                    <div class="result-desc">The golden nectar flows pure and complete.</div>
                    <div class="result-verse">"We have drunk Soma and become immortal."</div>
                    <div class="result-reward">+15 Mind, +10 Unity</div>
                    <div class="result-actions">
                        <button class="vn-btn" onclick="Mandala1_2Games.somaPressing.close()">Continue</button>
                    </div>
                </div>
            `;

            try {
                if (typeof state !== 'undefined') {
                    state.mind += 15;
                    state.unity += 10;
                    state.achievements['somaMaster'] = { unlocked: true, title: 'Soma Master', desc: 'Successfully extracted the sacred Soma' };
                    state.codex['soma'] = { title: 'Soma Pavamāna', content: 'The sacred plant pressed to create the divine nectar. RV 1.91 - "Soma, made beautiful by adorers."' };
                }
            } catch (e) { console.warn('State not available:', e); }
        },

        skip() {
            this.close();
        },

        close() {
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        },

        wait(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
    },

    // ============================================
    // MANDALA 1 - GAME 3: DAWN WELCOMING PUZZLE
    // ============================================
    dawnWelcoming: {
        container: null,
        dawnColors: ['#1a1a2e', '#2d2a4a', '#4a4575', '#8b7fa8', '#d4b5d4', '#f4d79d', '#ffd700'],
        currentColor: 0,
        clicksRequired: 15,
        currentClicks: 0,

        start() {
            this.currentColor = 0;
            this.currentClicks = 0;

            this.container = document.createElement('div');
            this.container.className = 'minigame-overlay';
            this.container.innerHTML = `
                <div class="minigame-panel">
                    <h2>🌅 Dawn Welcoming</h2>
                    <p style="text-align:center;opacity:0.9;margin-bottom:20px">
                        Welcome Uṣas, the radiant dawn goddess.<br>
                        Click to summon her light and dispel the darkness.
                    </p>

                    <div class="dawn-sky" id="dawnSky">
                        <div class="dawn-goddess" id="dawnGoddess">🌅</div>
                    </div>

                    <div id="dawnProgress" style="text-align:center;margin:15px 0;color:#D3BC8E;font-size:1.1rem">
                        Light Summoned: <span id="lightCount">0</span>/${this.clicksRequired}
                    </div>

                    <div style="text-align:center;margin-top:20px">
                        <button class="btn btn-primary" id="summonBtn" style="font-size:1.3rem;padding:18px 40px">
                            ✨ Summon Dawn
                        </button>
                        <button class="btn skip-btn" id="dawnSkipBtn" style="margin-top:15px">Skip</button>
                    </div>
                </div>
            `;

            document.body.appendChild(this.container);

            document.getElementById('summonBtn').onclick = () => this.summonLight();
            document.getElementById('dawnSkipBtn').onclick = () => this.skip();
        },

        summonLight() {
            this.currentClicks++;
            document.getElementById('lightCount').textContent = this.currentClicks;

            // Progress color
            const colorIndex = Math.floor((this.currentClicks / this.clicksRequired) * (this.dawnColors.length - 1));
            this.currentColor = Math.min(colorIndex, this.dawnColors.length - 1);

            const sky = document.getElementById('dawnSky');
            sky.style.background = `linear-gradient(180deg, ${this.dawnColors[this.currentColor]}, ${this.dawnColors[Math.max(0, this.currentColor - 1)]})`;

            // Goddess grows
            const goddess = document.getElementById('dawnGoddess');
            const scale = 1 + (this.currentColor * 0.3);
            goddess.style.transform = `scale(${scale})`;
            goddess.style.opacity = 0.3 + (this.currentColor / this.dawnColors.length) * 0.7;

            if (window.playSound) playSound('success');

            if (this.currentClicks >= this.clicksRequired) {
                setTimeout(() => this.complete(), 500);
            }
        },

        complete() {
            this.container.querySelector('.minigame-panel').innerHTML = `
                <div class="game-result-screen">
                    <div class="result-icon">🌅</div>
                    <div class="result-title">Dawn Has Arrived!</div>
                    <div class="result-desc">Uṣas, radiant daughter of heaven, illuminates the world.</div>
                    <div class="result-verse">"She shines, the first of endless morns to come."</div>
                    <div class="result-reward">+10 Heart, +10 Unity</div>
                    <div class="result-actions">
                        <button class="vn-btn" onclick="Mandala1_2Games.dawnWelcoming.close()">Continue</button>
                    </div>
                </div>
            `;

            try {
                if (typeof state !== 'undefined') {
                    state.heart += 10;
                    state.unity += 10;
                    state.achievements['dawnWitness'] = { unlocked: true, title: 'Dawn Witness', desc: 'Welcomed Uṣas, the radiant dawn' };
                    state.codex['usas'] = { title: 'Uṣas - Goddess of Dawn', content: 'Daughter of heaven who brings light each morning. RV 1.123 - "She shines, the first of endless morns."' };
                }
            } catch (e) { console.warn('State not available:', e); }
        },

        skip() {
            this.close();
        },

        close() {
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // MANDALA 2 - GAME 4: STORM CALLING (Maruts)
    // ============================================
    stormCalling: {
        container: null,
        windStrength: 0,
        targetStrength: 100,
        holdTime: 0,
        holdInterval: null,
        requiredHoldTime: 3000, // 3 seconds
        isPerfect: false,

        start() {
            this.windStrength = 0;
            this.holdTime = 0;
            this.isPerfect = false;

            this.container = document.createElement('div');
            this.container.className = 'minigame-overlay';
            this.container.innerHTML = `
                <div class="minigame-panel">
                    <h2>⚡ Storm Calling</h2>
                    <p style="text-align:center;opacity:0.9;margin-bottom:20px">
                        Call the Maruts, storm gods who ride the winds.<br>
                        Hold the button to build wind power, release at peak strength!
                    </p>

                    <div class="storm-area">
                        <div class="wind-meter">
                            <div class="wind-fill" id="windFill"></div>
                            <div class="wind-target" style="left:100%">🎯</div>
                        </div>
                        <div class="storm-clouds" id="stormClouds">
                            <div class="cloud">☁️</div>
                            <div class="cloud">☁️</div>
                            <div class="cloud">☁️</div>
                        </div>
                    </div>

                    <div id="stormStatus" style="text-align:center;margin:20px 0;color:#ffd700;font-size:1.1rem;min-height:30px">
                        Press and hold to summon the winds...
                    </div>

                    <div style="text-align:center;margin-top:20px">
                        <button class="btn btn-primary" id="callStormBtn" style="font-size:1.3rem;padding:18px 40px">
                            🌪️ HOLD TO CALL STORM
                        </button>
                        <button class="btn skip-btn" id="stormSkipBtn" style="margin-top:15px">Skip</button>
                    </div>
                </div>
            `;

            document.body.appendChild(this.container);

            const btn = document.getElementById('callStormBtn');
            btn.addEventListener('mousedown', () => this.startHold());
            btn.addEventListener('mouseup', () => this.endHold());
            btn.addEventListener('touchstart', (e) => { e.preventDefault(); this.startHold(); });
            btn.addEventListener('touchend', (e) => { e.preventDefault(); this.endHold(); });

            document.getElementById('stormSkipBtn').onclick = () => this.skip();
        },

        startHold() {
            this.holdInterval = setInterval(() => {
                this.holdTime += 50;
                this.windStrength = Math.min(100, (this.holdTime / this.requiredHoldTime) * 100);

                const fill = document.getElementById('windFill');
                fill.style.width = this.windStrength + '%';

                // Animate clouds
                const clouds = document.getElementById('stormClouds');
                clouds.style.opacity = 0.3 + (this.windStrength / 100) * 0.7;

                if (this.windStrength >= 95) {
                    document.getElementById('stormStatus').textContent = '⚡ RELEASE NOW!';
                    document.getElementById('stormStatus').style.color = '#f4d79d';
                    this.isPerfect = true;
                }
            }, 50);
        },

        endHold() {
            clearInterval(this.holdInterval);

            if (this.windStrength >= 90) {
                this.complete();
            } else {
                document.getElementById('stormStatus').textContent = 'Not enough power! Try again...';
                document.getElementById('stormStatus').style.color = '#ff6b6b';
                if (window.playSound) playSound('error');
                setTimeout(() => {
                    document.getElementById('stormStatus').style.color = '#ffd700';
                    document.getElementById('stormStatus').textContent = 'Press and hold to summon the winds...';
                    this.reset();
                }, 1500);
            }
        },

        reset() {
            this.windStrength = 0;
            this.holdTime = 0;
            this.isPerfect = false;
            document.getElementById('windFill').style.width = '0%';
        },

        complete() {
            const grade = this.isPerfect ? 'PERFECT' : 'GOOD';
            const msg = this.isPerfect
                ? 'The Maruts descend in full fury!'
                : 'The Maruts arrive, though the call was weak.';
            const reward = this.isPerfect ? '+15 Mind, +10 Unity' : '+8 Mind, +5 Unity';

            this.container.querySelector('.minigame-panel').innerHTML = `
                <div class="game-result-screen">
                    <div class="result-icon">⚡</div>
                    <div class="result-title">Storm Summoned!</div>
                    <div class="result-grade">${grade}</div>
                    <div class="result-desc">${msg}</div>
                    <div class="result-verse">"They who by law are Princes of the rain."</div>
                    <div class="result-reward">${reward}</div>
                    <div class="result-actions">
                        <button class="vn-btn" onclick="Mandala1_2Games.stormCalling.close()">Continue</button>
                    </div>
                </div>
            `;

            try {
                if (typeof state !== 'undefined') {
                    if (this.isPerfect) {
                        state.mind += 15; state.unity += 10;
                        if (typeof unlockAchievement === 'function') unlockAchievement('stormMaster');
                    } else {
                        state.mind += 8; state.unity += 5;
                    }
                    state.codex['maruts'] = { title: 'The Maruts', content: 'Storm gods who ride the winds. From RV 2.34 - "Swift as the wind, bright as the Sun."' };
                }
            } catch (e) { console.warn('State not available:', e); }
        },

        skip() {
            this.close();
        },

        close() {
            if (this.holdInterval) clearInterval(this.holdInterval);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    },

    // ============================================
    // MANDALA 2 - GAME 5: SACRED WATER FLOW (Āpas)
    // ============================================
    sacredWater: {
        container: null,
        channels: 5,
        activeChannel: -1,
        flowSpeed: 2000,
        flowInterval: null,
        score: 0,
        targetScore: 10,

        start() {
            this.score = 0;
            this.activeChannel = -1;

            this.container = document.createElement('div');
            this.container.className = 'minigame-overlay';
            this.container.innerHTML = `
                <div class="minigame-panel">
                    <h2>💧 Sacred Water Flow</h2>
                    <p style="text-align:center;opacity:0.9;margin-bottom:20px">
                        Guide the sacred waters (Āpas) through the channels.<br>
                        Click the glowing channel as water flows through!
                    </p>

                    <div class="water-channels" id="waterChannels">
                        ${Array(this.channels).fill(0).map((_, i) => `
                            <div class="water-channel" data-channel="${i}">
                                <div class="channel-pipe"></div>
                                <button class="channel-gate" id="gate${i}" data-gate="${i}">
                                    <span class="gate-label">Gate ${i + 1}</span>
                                </button>
                            </div>
                        `).join('')}
                    </div>

                    <div id="waterScore" style="text-align:center;margin:15px 0;color:#D3BC8E;font-size:1.2rem">
                        Waters Guided: <span id="scoreCount">0</span>/${this.targetScore}
                    </div>

                    <div style="text-align:center;margin-top:20px">
                        <button class="btn btn-primary" id="waterStartBtn">💧 Begin Flow</button>
                        <button class="btn skip-btn" id="waterSkipBtn">Skip</button>
                    </div>
                </div>
            `;

            document.body.appendChild(this.container);

            // Setup gate clicks
            for (let i = 0; i < this.channels; i++) {
                document.getElementById(`gate${i}`).onclick = () => this.clickGate(i);
            }

            document.getElementById('waterStartBtn').onclick = () => this.startFlow();
            document.getElementById('waterSkipBtn').onclick = () => this.skip();
        },

        startFlow() {
            document.getElementById('waterStartBtn').disabled = true;
            this.flowInterval = setInterval(() => this.nextFlow(), this.flowSpeed);
            this.nextFlow();
        },

        nextFlow() {
            // Remove previous highlight
            if (this.activeChannel >= 0) {
                document.querySelector(`[data-channel="${this.activeChannel}"]`).classList.remove('channel-active');
            }

            // Pick random channel
            this.activeChannel = Math.floor(Math.random() * this.channels);
            document.querySelector(`[data-channel="${this.activeChannel}"]`).classList.add('channel-active');
        },

        clickGate(channel) {
            if (channel === this.activeChannel) {
                // Correct!
                this.score++;
                document.getElementById('scoreCount').textContent = this.score;
                if (window.playSound) playSound('success');

                if (this.score >= this.targetScore) {
                    clearInterval(this.flowInterval);
                    setTimeout(() => this.complete(), 500);
                }
            } else {
                // Wrong channel
                if (window.playSound) playSound('error');
            }
        },

        complete() {
            this.container.querySelector('.minigame-panel').innerHTML = `
                <div class="game-result-screen">
                    <div class="result-icon">💧</div>
                    <div class="result-title">Waters Purified!</div>
                    <div class="result-desc">The sacred Āpas flow pure and blessed.</div>
                    <div class="result-verse">"You waters that bestow blessings, give us nourishment."</div>
                    <div class="result-reward">+10 Heart, +5 Mind, +5 Unity</div>
                    <div class="result-actions">
                        <button class="vn-btn" onclick="Mandala1_2Games.sacredWater.close()">Continue</button>
                    </div>
                </div>
            `;

            try {
                if (typeof state !== 'undefined') {
                    state.heart += 10; state.mind += 5; state.unity += 5;
                    state.achievements['waterGuardian'] = { unlocked: true, title: 'Water Guardian', desc: 'Guided the sacred waters to purity' };
                    state.codex['apas'] = { title: 'Āpas - Sacred Waters', content: 'The divine waters that cleanse and nourish. From RV 2.35 - "Waters that bestow blessings."' };
                }
            } catch (e) { console.warn('State not available:', e); }
        },

        skip() {
            this.close();
        },

        close() {
            if (this.flowInterval) clearInterval(this.flowInterval);
            if (this.container) {
                this.container.remove();
                this.container = null;
            }
        }
    }
};

// ============================================
// GLOBAL FUNCTIONS FOR EASY ACCESS
// ============================================
window.startFireKindling = () => Mandala1_2Games.fireKindling.start();
window.startSomaPressing = () => Mandala1_2Games.somaPressing.start();
window.startDawnWelcoming = () => Mandala1_2Games.dawnWelcoming.start();
window.startStormCalling = () => Mandala1_2Games.stormCalling.start();
window.startSacredWater = () => Mandala1_2Games.sacredWater.start();

console.log('✅ Mandala 1 & 2 Mini-Games loaded successfully!');
