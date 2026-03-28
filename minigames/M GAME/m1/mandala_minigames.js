/**
 * MANDALA MINI-GAMES: TRUE FIXED HUD SYSTEM
 * 
 * DESIGN PHILOSOPHY:
 * - Game HUD is 960x600 fixed resolution.
 * - JS scales the HUD to fit the user's window.
 * - Absolutely zero scrolling.
 * - Clean "Start -> Play -> Result" flow.
 */

const MandalaHUD = {
    overlay: null,
    hud: null,
    scaleInterval: null,

    // Core System: Initialize the Overlay
    initHUD(title, instruction, contentHTML, controlsHTML) {
        // Remove existing if any
        if (document.getElementById('vn-game-layer')) {
            document.getElementById('vn-game-layer').remove();
        }
        if (this.scaleInterval) clearInterval(this.scaleInterval);

        // Create Layer
        this.overlay = document.createElement('div');
        this.overlay.id = 'vn-game-layer';

        // Create HUD
        this.hud = document.createElement('div');
        this.hud.className = 'vn-game-hud';
        this.hud.innerHTML = `
            <div class="hud-header">
                <div class="hud-title">${title}</div>
                <button class="hud-close" onclick="MandalaHUD.close()">×</button>
            </div>
            <div class="hud-content">
                <div class="hud-instruction">${instruction}</div>
                <div class="hud-game-area" id="hud-game-instance">
                    ${contentHTML}
                </div>
                <div class="hud-controls" id="hud-game-controls">
                    ${controlsHTML}
                </div>
            </div>
        `;

        this.overlay.appendChild(this.hud);
        document.body.appendChild(this.overlay);

        // Start Scaling Logic
        this.fitToScreen();
        window.addEventListener('resize', () => this.fitToScreen());
        // Run it frequently to catch any layout shifts
        this.scaleInterval = setInterval(() => this.fitToScreen(), 500);
    },

    fitToScreen() {
        if (!this.hud) return;

        // Target resolution
        const targetW = 960;
        const targetH = 600;

        // Available space (with some padding)
        const windowW = window.innerWidth * 0.95;
        const windowH = window.innerHeight * 0.95;

        // Calculate scale
        const scaleW = windowW / targetW;
        const scaleH = windowH / targetH;
        const scale = Math.min(scaleW, scaleH, 1.2); // Don't scale up too much (1.2 max)

        this.hud.style.transform = `scale(${scale})`;
    },

    close() {
        if (this.overlay) {
            this.overlay.style.opacity = '0';
            setTimeout(() => {
                if (this.overlay) this.overlay.remove();
                this.overlay = null;
                this.hud = null;
            }, 200);
        }
        if (this.scaleInterval) clearInterval(this.scaleInterval);
    }
};

/* =========================================================
   GAME DEFINITIONS
   ========================================================= */

const MandalaGames = {

    // --- FIRE KINDLING (RHYTHM) ---
    fireKindling: {
        taps: 0,
        start() {
            const content = `
                <div class="fire-circle-base">
                    <div class="fire-flame-core" id="fire-core"></div>
                </div>
                <div style="position:absolute; bottom: 20px; font-size: 2rem; font-weight: bold; color: #ffd700;">
                    <span id="fire-counter">0</span> / 7
                </div>
            `;
            const controls = `
                <button class="vn-btn" onmousedown="MandalaGames.fireKindling.strike()">STRIKE (Space)</button>
            `;

            MandalaHUD.initHUD("🔥 Kindle Agni", "Strike in rhythm to awaken the fire.", content, controls);

            this.taps = 0;
            // Add keyboard bind
            document.onkeydown = (e) => {
                if (e.code === 'Space') this.strike();
            };
        },
        strike() {
            this.taps++;
            const core = document.getElementById('fire-core');
            const Counter = document.getElementById('fire-counter');

            if (core && Counter) {
                // Visual feedback
                core.style.opacity = Math.min(this.taps * 0.15, 1);
                core.style.transform = `scale(${1 + this.taps * 0.1})`;
                Counter.innerText = this.taps;

                if (window.playSound) playSound('click');

                if (this.taps >= 7) {
                    setTimeout(() => {
                        const gameArea = document.getElementById('hud-game-instance');
                        if (gameArea) gameArea.innerHTML = '<div style="text-align:center;padding:30px"><div style="font-size:3rem">🔥</div><h2 style="color:#ffd700;margin:10px 0">Agni Awakened!</h2><button class="vn-btn" onclick="MandalaHUD.close();document.onkeydown=null;">Continue</button></div>';
                    }, 200);
                }
            }
        }
    },

    // --- SOMA PRESSING (MEMORY) ---
    soma: {
        sequence: [],
        playerSeq: [],
        start() {
            const content = `
                <div class="stones-container">
                    <div class="soma-stone" id="stone-0" onclick="MandalaGames.soma.press(0)">🌿</div>
                    <div class="soma-stone" id="stone-1" onclick="MandalaGames.soma.press(1)">💧</div>
                    <div class="soma-stone" id="stone-2" onclick="MandalaGames.soma.press(2)">🌙</div>
                </div>
                <div id="soma-msg" style="position: absolute; top: 20px; font-size: 1.2rem; color: #aaa;">Watch the sequence...</div>
            `;
            const controls = `
                <button class="vn-btn" onclick="MandalaGames.soma.playRound()">Start Round</button>
            `;

            MandalaHUD.initHUD("🌿 Soma Pressing", "Repeat the sacred pressing sequence.", content, controls);
            this.sequence = [];
            this.playerSeq = [];
        },

        playRound() {
            this.sequence = [0, 1, 2].sort(() => Math.random() - 0.5); // Simple randomized length 3 for demo
            this.playerSeq = [];
            document.getElementById('soma-msg').innerText = "Watch...";

            let i = 0;
            const interval = setInterval(() => {
                if (i >= this.sequence.length) {
                    clearInterval(interval);
                    document.getElementById('soma-msg').innerText = "Repeat!";
                    return;
                }
                const btn = document.getElementById(`stone-${this.sequence[i]}`);
                btn.classList.add('active');
                setTimeout(() => btn.classList.remove('active'), 300);
                i++;
            }, 600);
        },

        press(idx) {
            const btn = document.getElementById(`stone-${idx}`);
            btn.classList.add('active');
            setTimeout(() => btn.classList.remove('active'), 150);

            this.playerSeq.push(idx);

            // Check logic (simplified for demo)
            if (this.playerSeq[this.playerSeq.length - 1] !== this.sequence[this.playerSeq.length - 1]) {
                document.getElementById('soma-msg').innerText = "Wrong! Try again.";
                this.playerSeq = [];
            } else if (this.playerSeq.length === this.sequence.length) {
                setTimeout(() => {
                    const gameArea = document.getElementById('hud-game-instance');
                    if (gameArea) gameArea.innerHTML = '<div style="text-align:center;padding:30px"><div style="font-size:3rem">🌿</div><h2 style="color:#ffd700;margin:10px 0">Soma Flowing!</h2><button class="vn-btn" onclick="MandalaHUD.close()">Continue</button></div>';
                }, 200);
            }
        }
    },

    // --- GAYATRI MANTRA (ORDERING) ---
    gayatri: {
        words: ["OM", "BHUR", "BHUVAH", "SVAH", "TAT", "SAVITUR", "VARENYAM"],
        placed: [],
        start() {
            this.placed = [];
            const content = `
                <div style="display:flex; flex-direction:column; align-items:center; width: 100%;">
                    <div class="word-slots" id="word-slots">
                        ${this.words.map(() => `<div class="word-slot"></div>`).join('')}
                    </div>
                    <div class="word-bank">
                        ${[...this.words].sort(() => Math.random() - 0.5).map(w =>
                `<div class="word-chip" onclick="MandalaGames.gayatri.place('${w}', this)">${w}</div>`
            ).join('')}
                    </div>
                </div>
            `;
            const controls = `<button class="vn-btn-secondary" onclick="MandalaGames.gayatri.start()">Reset</button>`; // Restart is just re-init

            MandalaHUD.initHUD("🌞 Gāyatrī Mantra", "Arrange the words in the correct order.", content, controls);
        },

        place(word, el) {
            const targetIndex = this.placed.length;
            if (word === this.words[targetIndex]) {
                // Correct
                this.placed.push(word);
                document.querySelectorAll('.word-slot')[targetIndex].innerText = word;
                el.style.opacity = '0';
                el.style.pointerEvents = 'none';

                if (this.placed.length === this.words.length) {
                    setTimeout(() => {
                        const gameArea = document.getElementById('hud-game-instance');
                        if (gameArea) gameArea.innerHTML = '<div style="text-align:center;padding:30px"><div style="font-size:3rem">🌞</div><h2 style="color:#ffd700;margin:10px 0">Enlightenment Achieved!</h2><button class="vn-btn" onclick="MandalaHUD.close()">Continue</button></div>';
                    }, 200);
                }
            } else {
                // Wrong
                el.style.background = '#552222';
                setTimeout(() => el.style.background = '', 300);
            }
        }
    }
};

// Expose globals
window.MandalaHUD = MandalaHUD;
window.MandalaGames = MandalaGames;

// Convenience
window.startFireKindling = () => MandalaGames.fireKindling.start();
window.startSomaPressing = () => MandalaGames.soma.start();
window.startGayatriPuzzle = () => MandalaGames.gayatri.start();

console.log('✅ Fixed HUD Mini-Games Loaded');
