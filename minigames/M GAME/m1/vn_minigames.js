/**
 * vn_minigames.js - VN-Integrated Mini-Games
 * These blend into the dialogue/scene flow with character interactions
 * 
 * Instead of popup overlays, these happen IN-SCENE with:
 * - Character dialogue before/during/after
 * - Background matching the hymn
 * - Results feed back into story
 */

const VNMiniGames = {
    // ============================================
    // FIRE KINDLING (Hymn 1.1) - In-Scene Version
    // ============================================
    fireKindling: {
        taps: 0,
        requiredTaps: 7,
        lastTapTime: 0,
        tempo: 600,
        isPerfect: true,

        // THIS GETS CALLED FROM mandala1.js dialogue
        start() {
            // Hide dialogue temporarily
            document.getElementById('dialogue').style.opacity = '0.3';

            // Show in-scene UI
            const ui = document.createElement('div');
            ui.id = 'fireKindlingUI';
            ui.className = 'vn-minigame-ui';
            ui.innerHTML = `
                <div class="vn-game-instruction">
                    <div class="vn-instruction-text">Strike the fire sticks in rhythm (Space/Click)</div>
                    <div class="vn-progress">Strikes: <span id="fireProgress">0</span>/${this.requiredTaps}</div>
                </div>
                <div class="fire-visual" id="fireVisual">
                    <div class="flame-grow" id="flameGrow"></div>
                </div>
                <button class="vn-game-btn" id="strikeBtn">🔥 STRIKE</button>
            `;
            document.getElementById('stage').appendChild(ui);

            this.taps = 0;
            this.lastTapTime = Date.now();
            this.isPerfect = true;

            document.getElementById('strikeBtn').onclick = () => this.strike();
            document.addEventListener('keydown', this.keyHandler = (e) => {
                if (e.code === 'Space') { e.preventDefault(); this.strike(); }
            });
        },

        strike() {
            const now = Date.now();
            const timeSinceLastTap = now - this.lastTapTime;

            if (this.taps === 0) {
                // First tap
                this.taps++;
                this.lastTapTime = now;
                this.updateVisual();
                return;
            }

            const deviation = Math.abs(timeSinceLastTap - this.tempo);

            if (deviation <= 150) {
                this.taps++;
                this.lastTapTime = now;
                this.updateVisual();

                if (this.taps >= this.requiredTaps) {
                    setTimeout(() => this.complete(), 300);
                }
            } else {
                this.isPerfect = false;
                if (window.playSound) playSound('error');
            }
        },

        updateVisual() {
            document.getElementById('fireProgress').textContent = this.taps;
            const flame = document.getElementById('flameGrow');
            const progress = (this.taps / this.requiredTaps) * 100;
            flame.style.height = progress + '%';
        },

        complete() {
            document.removeEventListener('keydown', this.keyHandler);
            document.getElementById('fireKindlingUI').remove();
            document.getElementById('dialogue').style.opacity = '1';

            // Feed result back to VN
            if (this.isPerfect) {
                state.unity += 10;
                state.heart += 5;
                // Trigger success dialogue
                window.fireKindlingResult = 'perfect';
            } else {
                state.unity += 5;
                window.fireKindlingResult = 'good';
            }

            // Continue VN scene
            if (window.continueAfterMinigame) window.continueAfterMinigame();
        }
    },

    // ============================================
    // SIMPLIFIED VN-STYLE GAMES  
    // These feel more like "choose timing" than full games
    // ============================================

    // GĀYATRĪ ASSEMBLY - Choice-based instead of drag-drop
    gayatriChoice: {
        start() {
            // Show choices like a normal VN choice screen
            const choices = [
                'OṂ BHŪR BHUVAḤ SVAḤ...',
                'TAT SAVITUR VAREṆYAM...',
                'BHARGO DEVASYA DHĪMAHI...'
            ];

            // Use existing choice system
            showChoiceScreen('Recite the Gāyatrī Mantra', choices.map((text, i) => ({
                text,
                correct: i === 0, // First is correct order
                action: () => {
                    if (i === 0) {
                        state.unity += 15;
                        window.gayatriResult = 'perfect';
                    } else {
                        state.unity += 5;
                        window.gayatriResult = 'attempted';
                    }
                    if (window.continueAfterMinigame) window.continueAfterMinigame();
                }
            })));
        }
    },

    // RIVER PARTING - Timing choice
    riverTiming: {
        start() {
            document.getElementById('dialogue').style.opacity = '0.3';

            const ui = document.createElement('div');
            ui.id = 'riverUI';
            ui.className = 'vn-minigame-ui';
            ui.innerHTML = `
                <div class="vn-game-instruction">
                    <div class="vn-instruction-text">Wait for the waters to part... then command!</div>
                </div>
                <div class="river-visual" id="riverVisual">
                    <div class="water-left" id="waterLeft"></div>
                    <div class="water-right" id="waterRight"></div>
                </div>
                <button class="vn-game-btn" id="commandBtn">🌊 PART WATERS</button>
            `;
            document.getElementById('stage').appendChild(ui);

            // Animate waters parting over 3 seconds
            setTimeout(() => {
                document.getElementById('waterLeft').style.transform = 'translateX(-100%)';
                document.getElementById('waterRight').style.transform = 'translateX(100%)';
            }, 500);

            let clickTime = null;
            document.getElementById('commandBtn').onclick = () => {
                clickTime = Date.now();
                this.check(clickTime);
            };

            // Perfect window is 2.5-3.5 seconds
            this.startTime = Date.now() + 500;
        },

        check(clickTime) {
            const elapsed = clickTime - this.startTime;
            const isPerfect = elapsed >= 2500 && elapsed <= 3500;

            document.getElementById('riverUI').remove();
            document.getElementById('dialogue').style.opacity = '1';

            if (isPerfect) {
                state.unity += 10;
                state.mind += 5;
                window.riverResult = 'perfect';
            } else {
                state.unity += 3;
                window.riverResult = 'attempted';
            }

            if (window.continueAfterMinigame) window.continueAfterMinigame();
        }
    }
};

// ============================================
// HELPER: Show VN choice screen (if not already in game.js)
// ============================================
function showChoiceScreen(title, choices) {
    const choicesEl = document.getElementById('choices');
    const choiceGrid = document.getElementById('choiceGrid');
    const choiceTitle = document.getElementById('choiceTitle');

    choiceTitle.textContent = title;
    choiceGrid.innerHTML = '';

    choices.forEach(choice => {
        const btn = document.createElement('div');
        btn.className = 'choice';
        btn.textContent = choice.text;
        btn.onclick = choice.action;
        choiceGrid.appendChild(btn);
    });

    choicesEl.classList.add('show');
}

// Global accessors
window.VNMiniGames = VNMiniGames;

console.log('✅ VN-Integrated Mini-Games loaded!');
