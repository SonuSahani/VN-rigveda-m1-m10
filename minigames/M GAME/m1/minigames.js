/**
 * minigames.js - Music Mini-Games for Ṛta's Whisper
 * Requires Tone.js
 * 
 * Games:
 * 1. Veena Mantra - Playable instrument (Mandala 3+)
 * 2. Sama Veda Rhythm - Falling notes (Mandala 5+)
 * 3. Yajña Offering - Timing with fire (Mandala 1+)
 * 4. Gandharva's Challenge - Music memory (Mandala 7+)
 * 5. Apsara's Dance - QTE arrows (Mandala 9+)
 */

// =============================================
// MINI-GAMES MANAGER
// =============================================

const MiniGames = {
    container: null,
    currentGame: null,
    synth: null,

    // Indian scale: Sa Re Ga Ma Pa Dha Ni Sa (Shadja Grama)
    notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
    noteNames: ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', 'Sa\''],

    // Unlock requirements (mandala number)
    unlockLevels: {
        yajna: 1,
        veena: 3,
        rhythm: 5,
        gandharva: 7,
        apsara: 9
    },

    init() {
        // Create container if not exists
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'minigameContainer';
            this.container.className = 'minigame-overlay';
            this.container.style.display = 'none';
            document.body.appendChild(this.container);
        }

        // Initialize Tone.js synth
        if (typeof Tone !== 'undefined') {
            this.synth = new Tone.PolySynth(Tone.Synth, {
                oscillator: { type: 'triangle' },
                envelope: { attack: 0.02, decay: 0.3, sustain: 0.2, release: 0.5 }
            }).toDestination();
        }
    },

    isUnlocked(game) {
        const requiredMandala = this.unlockLevels[game] || 1;
        const currentMandala = window.state ? (window.state.mandala || 1) : 1;
        return currentMandala >= requiredMandala;
    },

    showMenu() {
        this.init();
        const currentMandala = window.state ? (window.state.mandala || 1) : 1;

        this.container.innerHTML = `
            <div class="minigame-panel">
                <div class="panel-header">
                    <h2>🎵 Sacred Music Games</h2>
                    <button class="close-btn" onclick="MiniGames.close()">✕</button>
                </div>
                <div class="minigame-menu">
                    ${this.createMenuButton('yajna', '🔥', 'Yajña Offering', 'Pour offerings in rhythm with the sacred fire')}
                    ${this.createMenuButton('veena', '🎸', 'Veena Mantra', 'Play the sacred 7-string Veena')}
                    ${this.createMenuButton('rhythm', '🎵', 'Sama Veda Rhythm', 'Catch falling notes to the beat')}
                    ${this.createMenuButton('gandharva', '🎼', 'Gandharva\'s Challenge', 'Repeat the celestial melody')}
                    ${this.createMenuButton('apsara', '💃', 'Apsara\'s Dance', 'Follow the dance with arrow keys')}
                </div>
                <div class="minigame-footer">
                    <span>Current Mandala: ${currentMandala}</span>
                </div>
                <div style="text-align:center;margin-top:15px">
                    <button class="btn" onclick="MiniGames.backToMenu()">← Back to Menu</button>
                </div>
            </div>
        `;
        this.container.style.display = 'flex';
    },

    createMenuButton(game, icon, name, desc) {
        const unlocked = this.isUnlocked(game);
        const requiredLevel = this.unlockLevels[game];
        return `
            <div class="minigame-card ${unlocked ? '' : 'locked'}" 
                 onclick="${unlocked ? `MiniGames.start('${game}')` : ''}">
                <div class="minigame-icon">${unlocked ? icon : '🔒'}</div>
                <div class="minigame-info">
                    <div class="minigame-name">${name}</div>
                    <div class="minigame-desc">${unlocked ? desc : `Unlocks at Mandala ${requiredLevel}`}</div>
                </div>
            </div>
        `;
    },

    start(game) {
        this.currentGame = game;
        switch (game) {
            case 'yajna': this.startYajna(); break;
            case 'veena': this.startVeena(); break;
            case 'rhythm': this.startRhythm(); break;
            case 'gandharva': this.startGandharva(); break;
            case 'apsara': this.startApsara(); break;
        }
    },

    close() {
        this.currentGame = null;
        this.container.style.display = 'none';
        // Stop any ongoing audio
        if (this.synth) this.synth.releaseAll();
        // Clean up all event listeners and intervals
        if (this._cleanupYajna) { this._cleanupYajna(); this._cleanupYajna = null; }
        if (this._cleanupVeena) { this._cleanupVeena(); this._cleanupVeena = null; }
        if (this._cleanupRhythm) { this._cleanupRhythm(); this._cleanupRhythm = null; }
        if (this._cleanupApsara) { this._cleanupApsara(); this._cleanupApsara = null; }
    },

    backToMenu() {
        this.close();
        // Return to game menu
        if (window.showVNOverlay) {
            window.showVNOverlay();
            setTimeout(() => {
                if (window.showExtrasCategory) window.showExtrasCategory();
            }, 100);
        }
    },

    playNote(index) {
        if (this.synth && this.notes[index]) {
            this.synth.triggerAttackRelease(this.notes[index], '8n');
        }
    },

    // =============================================
    // GAME 1: YAJÑA OFFERING (Fire Timing)
    // =============================================
    startYajna() {
        let score = 0;
        let combo = 0;
        let round = 0;
        const maxRounds = 10;
        let targetTime = 0;
        let pulseInterval = null;
        let isActive = false;

        const render = () => {
            this.container.innerHTML = `
                <div class="minigame-panel yajna-game">
                    <h2>🔥 Yajña Offering</h2>
                    <p>Press SPACE when the fire pulses brightest!</p>
                    <div class="yajna-fire" id="yajnaFire">🔥</div>
                    <div class="yajna-progress">
                        <span>Round: ${round}/${maxRounds}</span>
                        <span>Score: ${score}</span>
                        <span>Combo: ${combo}x</span>
                    </div>
                    <div id="yajnaFeedback" class="feedback"></div>
                    <button class="btn" onclick="MiniGames.showMenu()">Exit</button>
                </div>
            `;
        };

        render();

        const fire = () => document.getElementById('yajnaFire');

        const pulse = () => {
            if (round >= maxRounds) {
                clearInterval(pulseInterval);
                this.showResult('Yajña Offering', score, maxRounds * 100);
                return;
            }

            round++;
            isActive = true;
            targetTime = Date.now();
            const el = fire();
            if (el) {
                el.classList.add('pulse');
                this.playNote(0); // Fire note
                setTimeout(() => {
                    el.classList.remove('pulse');
                    isActive = false;
                    // Update display AFTER pulse completes
                    const scoreEl = document.querySelector('.yajna-progress');
                    if (scoreEl) scoreEl.innerHTML = `
                        <span>Round: ${round}/${maxRounds}</span>
                        <span>Score: ${score}</span>
                        <span>Combo: ${combo}x</span>
                    `;
                }, 300);
            }
        };

        pulseInterval = setInterval(pulse, 1500 + Math.random() * 1000);
        setTimeout(pulse, 500);

        const handleKey = (e) => {
            if (e.code !== 'Space' || this.currentGame !== 'yajna') return;
            e.preventDefault();

            const feedback = document.getElementById('yajnaFeedback');
            if (isActive) {
                const diff = Math.abs(Date.now() - targetTime);
                let points = 0;
                let text = '';

                if (diff < 100) {
                    points = 100;
                    combo++;
                    text = '🌟 PERFECT!';
                } else if (diff < 200) {
                    points = 50;
                    combo++;
                    text = '✨ Good!';
                } else {
                    points = 20;
                    text = '👍 OK';
                }

                score += points * Math.max(1, Math.floor(combo / 3));
                if (feedback) {
                    feedback.textContent = text;
                    feedback.className = 'feedback show';
                }
                this.playNote(4); // Success sound
            } else {
                combo = 0;
                if (feedback) {
                    feedback.textContent = '❌ Too early!';
                    feedback.className = 'feedback show miss';
                }
            }
            render();
        };

        document.addEventListener('keydown', handleKey);
        this._cleanupYajna = () => document.removeEventListener('keydown', handleKey);
    },

    // =============================================
    // GAME 2: VEENA MANTRA (Playable Instrument)
    // =============================================
    startVeena() {
        const targetMelody = this.generateMelody(8);
        let playerNotes = [];
        let isPlaying = false;

        const render = () => {
            this.container.innerHTML = `
                <div class="minigame-panel veena-game">
                    <h2>🎸 Veena Mantra</h2>
                    <p>Listen to the melody, then play it back!</p>
                    <div class="target-melody" id="targetDisplay">
                        ${targetMelody.map((n, i) =>
                `<span class="note-display ${playerNotes[i] !== undefined ? (playerNotes[i] === n ? 'correct' : 'wrong') : ''}">${this.noteNames[n]}</span>`
            ).join(' ')}
                    </div>
                    <div class="veena-strings">
                        ${this.noteNames.map((name, i) =>
                `<button class="veena-string" data-note="${i}" onclick="MiniGames.playVeenaNote(${i})">${name}</button>`
            ).join('')}
                    </div>
                    <div class="veena-controls">
                        <button class="btn" onclick="MiniGames.playTargetMelody()">🔊 Hear Melody</button>
                        <button class="btn" onclick="MiniGames.resetVeena()">🔄 Reset</button>
                        <button class="btn" onclick="MiniGames.showMenu()">Exit</button>
                    </div>
                    <p class="hint">Keys: 1-8 to play notes</p>
                </div>
            `;
        };

        this._veenaState = { targetMelody, playerNotes, render };
        render();

        const handleKey = (e) => {
            if (this.currentGame !== 'veena') return;
            const num = parseInt(e.key);
            if (num >= 1 && num <= 8) {
                this.playVeenaNote(num - 1);
            }
        };

        document.addEventListener('keydown', handleKey);
        this._cleanupVeena = () => document.removeEventListener('keydown', handleKey);
    },

    playVeenaNote(index) {
        this.playNote(index);

        if (this._veenaState) {
            const { targetMelody, playerNotes, render } = this._veenaState;
            playerNotes.push(index);
            render();

            if (playerNotes.length === targetMelody.length) {
                const correct = playerNotes.filter((n, i) => n === targetMelody[i]).length;
                const score = Math.round((correct / targetMelody.length) * 100);
                setTimeout(() => this.showResult('Veena Mantra', score, 100), 500);
            }
        }
    },

    playTargetMelody() {
        if (!this._veenaState) return;
        const { targetMelody } = this._veenaState;

        targetMelody.forEach((note, i) => {
            setTimeout(() => {
                this.playNote(note);
                // Visual feedback
                const displays = document.querySelectorAll('.note-display');
                displays.forEach((d, j) => d.classList.toggle('playing', j === i));
            }, i * 500);
        });
    },

    resetVeena() {
        if (this._veenaState) {
            this._veenaState.playerNotes = [];
            this._veenaState.render();
        }
    },

    generateMelody(length) {
        const melody = [];
        for (let i = 0; i < length; i++) {
            melody.push(Math.floor(Math.random() * 7));
        }
        return melody;
    },

    // =============================================
    // GAME 3: SAMA VEDA RHYTHM (Falling Notes)
    // =============================================
    startRhythm() {
        const lanes = 4;
        const keys = ['D', 'F', 'J', 'K'];
        let notes = [];
        let score = 0;
        let combo = 0;
        let gameLoop = null;
        let spawnLoop = null;
        const targetY = 85;

        const render = () => {
            this.container.innerHTML = `
                <div class="minigame-panel rhythm-game">
                    <h2>🎵 Sama Veda Rhythm</h2>
                    <div class="rhythm-stats">
                        <span>Score: ${score}</span>
                        <span>Combo: ${combo}x</span>
                    </div>
                    <div class="rhythm-highway" id="rhythmHighway">
                        <div class="rhythm-target-line"></div>
                        ${keys.map((k, i) => `<div class="rhythm-lane" data-lane="${i}"><span class="lane-key">${k}</span></div>`).join('')}
                        <div id="rhythmNotes"></div>
                    </div>
                    <div id="rhythmFeedback" class="feedback"></div>
                    <button class="btn" onclick="MiniGames.stopRhythm()">Stop</button>
                </div>
            `;
        };

        render();

        const spawnNote = () => {
            const lane = Math.floor(Math.random() * lanes);
            notes.push({ lane, y: 0, hit: false });
        };

        const update = () => {
            const container = document.getElementById('rhythmNotes');
            if (!container) return;

            container.innerHTML = notes.map(n =>
                `<div class="rhythm-note ${n.hit ? 'hit' : ''}" style="left:${n.lane * 25 + 12.5}%;top:${n.y}%"></div>`
            ).join('');

            notes.forEach(n => n.y += 2);

            // Remove missed notes
            notes = notes.filter(n => {
                if (n.y > 100 && !n.hit) {
                    combo = 0;
                    return false;
                }
                return n.y < 110;
            });

            // Update stats display
            document.querySelector('.rhythm-stats').innerHTML = `
                <span>Score: ${score}</span>
                <span>Combo: ${combo}x</span>
            `;
        };

        const handleKey = (e) => {
            if (this.currentGame !== 'rhythm') return;
            const lane = keys.indexOf(e.key.toUpperCase());
            if (lane === -1) return;

            // Find closest note in lane
            const targetNotes = notes.filter(n => !n.hit && n.lane === lane && n.y > 70 && n.y < 95);
            if (targetNotes.length > 0) {
                const note = targetNotes[0];
                note.hit = true;

                const diff = Math.abs(note.y - targetY);
                let points = 0;
                let text = '';

                if (diff < 5) {
                    points = 100;
                    combo++;
                    text = '🌟 PERFECT!';
                    this.playNote(4 + lane);
                } else if (diff < 10) {
                    points = 50;
                    combo++;
                    text = '✨ Great!';
                    this.playNote(lane);
                } else {
                    points = 20;
                    text = '👍 OK';
                }

                score += points + (combo * 5);

                const feedback = document.getElementById('rhythmFeedback');
                if (feedback) {
                    feedback.textContent = text;
                    feedback.className = 'feedback show';
                }
            }
        };

        spawnLoop = setInterval(spawnNote, 800);
        gameLoop = setInterval(update, 50);
        document.addEventListener('keydown', handleKey);

        this._rhythmState = { gameLoop, spawnLoop, handleKey };
        this._cleanupRhythm = () => {
            clearInterval(gameLoop);
            clearInterval(spawnLoop);
            document.removeEventListener('keydown', handleKey);
        };

        // End game after 30 seconds
        setTimeout(() => {
            if (this.currentGame === 'rhythm') {
                this.stopRhythm();
                this.showResult('Sama Veda Rhythm', score, 3000);
            }
        }, 30000);
    },

    stopRhythm() {
        if (this._cleanupRhythm) this._cleanupRhythm();
        this.showMenu();
    },

    // =============================================
    // GAME 4: GANDHARVA'S CHALLENGE (Music Memory)
    // =============================================
    startGandharva() {
        let sequence = [];
        let playerSequence = [];
        let level = 1;
        let isPlayingSequence = false;
        let score = 0;

        const render = () => {
            this.container.innerHTML = `
                <div class="minigame-panel gandharva-game">
                    <h2>🎼 Gandharva's Challenge</h2>
                    <p>Watch and repeat the melody!</p>
                    <div class="gandharva-display">
                        <span>Level: ${level}</span>
                        <span>Score: ${score}</span>
                    </div>
                    <div class="gandharva-pads" id="gandharvaPads">
                        ${[0, 1, 2, 3].map(i =>
                `<button class="gandharva-pad" data-note="${i}" onclick="MiniGames.hitGandharvaPad(${i})" ${isPlayingSequence ? 'disabled' : ''}></button>`
            ).join('')}
                    </div>
                    <button class="btn" id="startGandharvaBtn" onclick="MiniGames.playGandharvaSequence()">
                        ${sequence.length === 0 ? 'Start' : 'Replay'}
                    </button>
                    <button class="btn" onclick="MiniGames.showMenu()">Exit</button>
                </div>
            `;
        };

        this._gandharvaState = { sequence, playerSequence, level, isPlayingSequence, score, render };
        render();
    },

    playGandharvaSequence() {
        if (!this._gandharvaState) return;
        const state = this._gandharvaState;

        // Add new note
        state.sequence.push(Math.floor(Math.random() * 4));
        state.playerSequence = [];
        state.isPlayingSequence = true;
        state.render();

        // Play sequence
        state.sequence.forEach((note, i) => {
            setTimeout(() => {
                this.playNote(note + 2);
                const pads = document.querySelectorAll('.gandharva-pad');
                pads[note].classList.add('active');
                setTimeout(() => pads[note].classList.remove('active'), 300);

                if (i === state.sequence.length - 1) {
                    setTimeout(() => {
                        state.isPlayingSequence = false;
                        state.render();
                    }, 400);
                }
            }, i * 600);
        });
    },

    hitGandharvaPad(noteIndex) {
        if (!this._gandharvaState || this._gandharvaState.isPlayingSequence) return;
        const state = this._gandharvaState;

        this.playNote(noteIndex + 2);
        state.playerSequence.push(noteIndex);

        // Check if correct so far
        const idx = state.playerSequence.length - 1;
        if (state.playerSequence[idx] !== state.sequence[idx]) {
            // Wrong! Game over — show score earned from successful rounds only
            this.showResult('Gandharva\'s Challenge', state.score, 500);
            return;
        }

        // Check if sequence complete
        if (state.playerSequence.length === state.sequence.length) {
            state.level++;
            state.score += state.level * 20;
            setTimeout(() => this.playGandharvaSequence(), 1000);
        }

        state.render();
    },

    // =============================================
    // GAME 5: APSARA'S DANCE (QTE Arrows)
    // =============================================
    startApsara() {
        const arrows = ['←', '↑', '→', '↓'];
        const keys = ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'];
        let pattern = [];
        let currentIndex = 0;
        let score = 0;
        let combo = 0;
        let timeoutId = null;
        const patternLength = 20;

        // Generate pattern
        for (let i = 0; i < patternLength; i++) {
            pattern.push(Math.floor(Math.random() * 4));
        }

        const render = () => {
            this.container.innerHTML = `
                <div class="minigame-panel apsara-game">
                    <h2>💃 Apsara's Dance</h2>
                    <div class="apsara-stats">
                        <span>Score: ${score}</span>
                        <span>Combo: ${combo}x</span>
                    </div>
                    <div class="apsara-pattern">
                        ${pattern.slice(currentIndex, currentIndex + 5).map((p, i) =>
                `<span class="apsara-arrow ${i === 0 ? 'current' : ''}">${arrows[p]}</span>`
            ).join('')}
                    </div>
                    <div class="apsara-progress">
                        <div class="progress-bar" style="width:${(currentIndex / patternLength) * 100}%"></div>
                    </div>
                    <div id="apsaraFeedback" class="feedback"></div>
                    <button class="btn" onclick="MiniGames.showMenu()">Exit</button>
                </div>
            `;
        };

        render();

        const handleKey = (e) => {
            if (this.currentGame !== 'apsara') return;
            const keyIndex = keys.indexOf(e.key);
            if (keyIndex === -1) return;
            e.preventDefault();

            clearTimeout(timeoutId);

            const feedback = document.getElementById('apsaraFeedback');

            if (keyIndex === pattern[currentIndex]) {
                combo++;
                score += 10 + (combo * 2);
                this.playNote(keyIndex + 2);

                if (feedback) {
                    feedback.textContent = combo >= 5 ? '🔥 COMBO!' : '✓';
                    feedback.className = 'feedback show';
                }

                currentIndex++;
                if (currentIndex >= patternLength) {
                    document.removeEventListener('keydown', handleKey);
                    this.showResult('Apsara\'s Dance', score, 300);
                    return;
                }
            } else {
                combo = 0;
                if (feedback) {
                    feedback.textContent = '✗';
                    feedback.className = 'feedback show miss';
                }
            }

            render();

            // Timeout for missed input
            timeoutId = setTimeout(() => {
                combo = 0;
                render();
            }, 2000);
        };

        document.addEventListener('keydown', handleKey);
        this._cleanupApsara = () => {
            document.removeEventListener('keydown', handleKey);
            clearTimeout(timeoutId);
        };
    },

    // =============================================
    // RESULT SCREEN
    // =============================================
    showResult(gameName, score, maxScore) {
        const percentage = Math.round((score / maxScore) * 100);
        let grade = '🌟';
        let message = '';

        if (percentage >= 90) { grade = '🏆'; message = 'Divine Performance!'; }
        else if (percentage >= 70) { grade = '🌟'; message = 'Excellent!'; }
        else if (percentage >= 50) { grade = '⭐'; message = 'Well Done!'; }
        else if (percentage >= 30) { grade = '✨'; message = 'Good Effort!'; }
        else { grade = '💫'; message = 'Keep Practicing!'; }

        this.container.innerHTML = `
            <div class="minigame-panel result-panel">
                <h2>${gameName}</h2>
                <div class="result-grade">${grade}</div>
                <div class="result-score">${score} points</div>
                <div class="result-message">${message}</div>
                <div class="result-actions">
                    <button class="btn btn-primary" onclick="MiniGames.start('${this.currentGame}')">Play Again</button>
                    <button class="btn" onclick="MiniGames.showMenu()">Back to Menu</button>
                </div>
            </div>
        `;
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    MiniGames.init();
});

// Export globally
window.MiniGames = MiniGames;
window.showMiniGames = () => MiniGames.showMenu();

console.log('Mini-games loaded: Veena, Rhythm, Yajña, Gandharva, Apsara');
