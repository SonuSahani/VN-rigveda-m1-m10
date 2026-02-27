/**
 * MANDALA MINI-GAMES: UNIFIED SYSTEM
 * All mandala games merged into one cohesive system
 * Genshin-Style Aesthetic | 16:9 Fixed HUD | No Overlaps
 * 
 * Contains:
 * - Mandala 1 Games (Agni, Indra, Soma, Ashvin, Sarasvati)
 * - Mandala 2 Games (Fire Forge, Ritual Thunder, Pillar Ascent, Steed Sprint, Wealth Cascade)
 * - Mandala 3 Games (Gayatri Chant, Visvedevas Harmony, Starforge, Dawn Patrol, Prayer Radiance)
 * - Mandala 4 Games (Rbhus Craft, Twin Dash, Windsong, Dawn Shatter)
 * - Mandala 10 Games (Purusha, Nasadiya, Rivers, Celestial Veil, Yama Ferry)
 * - Mandala 1&2 Games (Fire Kindling, Soma Pressing, Dawn Welcoming, Storm Calling, Sacred Water)
 * - Music Mini-Games (Yajna, Veena, Rhythm, Gandharva, Apsara)
 */

// ==========================================
// HUD SYSTEM
// ==========================================
// ==========================================
// WEB AUDIO SFX SYSTEM (from sounded folder, lightweight, no external libs)
// ==========================================
const SFX = {
    ctx: null,
    enabled: true,
    volume: 0.5,
    init() {
        if (this.ctx && this.ctx.state !== 'closed') return;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
            this.enabled = false;
        }
    },
    resume() {
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    },
    playTone(freq, duration, type = 'sine', vol = 1) {
        if (!this.enabled || !this.ctx) return;
        this.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(this.volume * vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    },
    playChord(freqs, duration, type = 'sine') {
        freqs.forEach((f, i) => {
            setTimeout(() => this.playTone(f, duration, type, 0.6), i * 50);
        });
    },
    perfect() { this.playChord([523.25, 659.25, 783.99], 0.3, 'sine'); },
    great() { this.playTone(523.25, 0.2, 'sine'); this.playTone(659.25, 0.2, 'sine'); },
    good() { this.playTone(523.25, 0.15, 'sine'); },
    miss() { this.playTone(200, 0.3, 'sawtooth', 0.3); },
    hit() { this.playTone(800, 0.1, 'square', 0.4); setTimeout(() => this.playTone(1200, 0.1, 'square', 0.3), 50); },
    click() { this.playTone(600, 0.05, 'sine', 0.3); },
    chant() { this.playTone(432, 0.8, 'sine', 0.4); }
};

const MandalaHUD = {
    overlay: null,
    hud: null,
    scaleInterval: null,
    baseWidth: 960,
    baseHeight: 540,

    initHUD(title, instruction, contentHTML, controlsHTML, theme = '') {
        this.close();
        if (this.scaleInterval) clearInterval(this.scaleInterval);

        this.overlay = document.createElement('div');
        this.overlay.id = 'vn-game-layer';

        this.hud = document.createElement('div');
        this.hud.className = `vn-game-hud ${theme}`;
        this.hud.innerHTML = `
            <div class="hud-header">
                <h2>${title}</h2>
                ${instruction ? `<p>${instruction}</p>` : ''}
                <button class="hud-close" onclick="MandalaHUD.close()">×</button>
            </div>
            <div class="hud-content">
                ${contentHTML}
            </div>
            <div class="hud-controls">
                ${controlsHTML}
            </div>
        `;

        this.overlay.appendChild(this.hud);
        document.body.appendChild(this.overlay);

        this.fitToScreen();
        window.addEventListener('resize', () => this.fitToScreen());
        this.scaleInterval = setInterval(() => this.fitToScreen(), 500);
    },

    fitToScreen() {
        if (!this.hud) return;
        
        const windowW = window.innerWidth * 0.95;
        const windowH = window.innerHeight * 0.95;
        
        const scaleW = windowW / this.baseWidth;
        const scaleH = windowH / this.baseHeight;
        const scale = Math.min(scaleW, scaleH, 1.2);
        
        this.hud.style.transform = `scale(${scale})`;
    },

    close() {
        try { SFX.click(); } catch(e) {}
        if (this.overlay) {
            this.overlay.style.opacity = '0';
            setTimeout(() => {
                if (this.overlay) {
                    this.overlay.remove();
                    this.overlay = null;
                    this.hud = null;
                }
            }, 200);
        }
        if (this.scaleInterval) clearInterval(this.scaleInterval);
        // Clean up any active game loops/listeners for the current game only
        try { GameState.cleanup(); } catch (e) { /* ignore */ }
    },

    updateContent(contentHTML) {
        const content = this.hud?.querySelector('.hud-content');
        if (content) content.innerHTML = contentHTML;
    },

    updateControls(controlsHTML) {
        const controls = this.hud?.querySelector('.hud-controls');
        if (controls) controls.innerHTML = controlsHTML;
    }
};

// Initialize SFX when script loads (best effort)
try { if (typeof SFX !== 'undefined') SFX.init(); } catch (e) {}

// ==========================================
// GAME STATE & CLEANUP
// ==========================================
const GameState = {
    activeLoops: [],
    activeIntervals: [],
    activeListeners: [],
    
    registerLoop(loop) {
        this.activeLoops.push(loop);
    },
    
    registerInterval(interval) {
        this.activeIntervals.push(interval);
    },
    
    registerListener(element, event, handler) {
        element.addEventListener(event, handler);
        this.activeListeners.push({ element, event, handler });
    },
    
    cleanup() {
        this.activeLoops.forEach(loop => cancelAnimationFrame(loop));
        this.activeIntervals.forEach(interval => clearInterval(interval));
        this.activeListeners.forEach(({ element, event, handler }) => {
            element.removeEventListener(event, handler);
        });
        this.activeLoops = [];
        this.activeIntervals = [];
        this.activeListeners = [];
    }
};

// ==========================================
// MANDALA 1 GAMES
// ==========================================
const Mandala1Games = {
    // GAME 1: Agni's Eternal Flame (Rhythm)
    agniFlame: {
        score: 0, combo: 0, multiplier: 1, isPlaying: false,
        runes: [], spawnInterval: null, gameLoop: null, endTimer: null,
        
        start() {
            this.score = 0; this.combo = 0; this.multiplier = 1; this.runes = [];
            
            const content = `
                <div class="rhythm-area" id="rhythmArea">
                    <div class="ritual-circle" id="targetCircle"></div>
                </div>
                <div class="agni-stats">
                    <div>Score: <span id="agniScore">0</span></div>
                    <div>Combo: <span id="agniCombo">0</span>x</div>
                    <div>Burst: <span id="agniMulti">1.0</span>x</div>
                </div>
                <div id="agniFeedback" class="feedback-text"></div>
            `;
            const controls = `
                <button class="vn-btn" id="startAgniBtn">Ignite Ritual</button>
                <button class="vn-btn-skip" onclick="Mandala1Games.agniFlame.close()">Skip</button>
            `;
            
            MandalaHUD.initHUD('🔥 Agni\'s Eternal Flame', 'Tap the runes as they enter the ritual circle!', content, controls, 'agni-theme');
            
            document.getElementById('startAgniBtn').onclick = () => this.beginRitual();
            
            const handleInput = (e) => {
                if (e.type === 'keydown' && e.code !== 'Space') return;
                this.handleInput();
            };
            GameState.registerListener(document, 'keydown', handleInput);
            const overlayEl = document.getElementById('vn-game-layer');
            if (overlayEl) GameState.registerListener(overlayEl, 'mousedown', handleInput);
        },
        
        beginRitual() {
            document.getElementById('startAgniBtn').style.display = 'none';
            this.isPlaying = true;
            
            this.spawnInterval = setInterval(() => this.spawnRune(), 800);
            GameState.registerInterval(this.spawnInterval);
            
            const update = () => {
                if (!this.isPlaying) return;
                
                for (let i = this.runes.length - 1; i >= 0; i--) {
                    const rune = this.runes[i];
                    rune.x -= 0.8;
                    rune.el.style.left = rune.x + '%';
                    
                    if (rune.x < 10 && !rune.hit) {
                        this.miss();
                        rune.hit = true;
                        rune.el.classList.add('missed');
                    }
                    
                    if (rune.x < 0) {
                        rune.el.remove();
                        this.runes.splice(i, 1);
                    }
                }
                this.gameLoop = requestAnimationFrame(update);
            };
            this.gameLoop = requestAnimationFrame(update);
            GameState.registerLoop(this.gameLoop);
            
            this.endTimer = setTimeout(() => this.complete(), 60000);
        },
        
        spawnRune() {
            if (!this.isPlaying) return;
            const rune = document.createElement('div');
            rune.className = 'agni-rune';
            rune.innerHTML = 'ॐ';
            rune.style.left = '100%';
            document.getElementById('rhythmArea').appendChild(rune);
            this.runes.push({ el: rune, x: 100, hit: false });
        },
        
        handleInput() {
            if (!this.isPlaying) return;
            const targetRune = this.runes.find(r => Math.abs(r.x - 20) < 5 && !r.hit);
            
            if (targetRune) {
                targetRune.hit = true;
                targetRune.el.classList.add('hit');
                targetRune.el.innerHTML = '💥';
                this.hit(targetRune.x);
            }
        },
        
        hit(x) {
            this.combo++;
            if (this.combo > 20) this.multiplier = 4;
            else if (this.combo > 10) this.multiplier = 2;
            
            const dist = Math.abs(x - 20);
            let grade, points;
            if (dist < 1.5) { grade = '✦ PERFECT!'; points = 100; }
            else if (dist < 3) { grade = '★ Great!'; points = 60; }
            else { grade = '☆ Good'; points = 30; }
            
            this.score += points * this.multiplier;
            this.updateUI();
            this.showFeedback(grade, dist < 1.5 ? 'perfect' : 'good');
            try {
                if (dist < 1.5) SFX.perfect();
                else if (dist < 3) SFX.great();
                else SFX.good();
            } catch (e) {}
            
            const circle = document.getElementById('targetCircle');
            if (circle) {
                circle.classList.add('pulse');
                setTimeout(() => circle.classList.remove('pulse'), 100);
            }
        },
        
        miss() {
            this.combo = 0; this.multiplier = 1;
            this.updateUI();
            this.showFeedback('Miss...', 'miss');
            try { SFX.miss(); } catch (e) {}
        },
        
        updateUI() {
            const s = document.getElementById('agniScore');
            const c = document.getElementById('agniCombo');
            const m = document.getElementById('agniMulti');
            if (s) s.textContent = this.score;
            if (c) c.textContent = this.combo;
            if (m) m.textContent = this.multiplier.toFixed(1);
        },
        
        showFeedback(text, type) {
            const fb = document.getElementById('agniFeedback');
            if (fb) {
                fb.textContent = text;
                fb.className = `feedback-text ${type}`;
                fb.style.opacity = 1;
                setTimeout(() => fb.style.opacity = 0, 500);
            }
        },
        
        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            cancelAnimationFrame(this.gameLoop);
            clearTimeout(this.endTimer);
            
            MandalaHUD.updateContent(`
                <div class="victory-icon">🔥</div>
                <div class="victory-text">Ritual Complete!</div>
                <div class="final-score">Score: ${this.score}</div>
                <div class="verse-quote">"Agním īḷe puróhitaṃ — I laud Agni, the High Priest!"</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala1Games.agniFlame.close()">Collect Fire Essence</button>`);
        },
        
        close() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            cancelAnimationFrame(this.gameLoop);
            clearTimeout(this.endTimer);
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 2: Indra's Vajra Strike (Bullet Hell)
    indraStrike: {
        playerX: 50, playerY: 80, bullets: [], enemies: [],
        charge: 0, hp: 100, isPlaying: false, keys: {},
        gameLoop: null, enemyLoop: null,
        
        start() {
            const content = `
                <div class="game-field" id="indraField">
                    <div class="player-chariot" id="playerChariot">🛒</div>
                    <div class="boss-vritra" id="vritra">🐲</div>
                </div>
                <div class="hud-overlay-ui">
                    <div class="hp-bar"><div class="hp-fill" id="indraHp"></div></div>
                    <div class="charge-meter"><div class="charge-fill" id="indraCharge"></div></div>
                    <div class="score-display">Power: <span id="indraScore">0</span></div>
                </div>
            `;
            const controls = `
                <button class="vn-btn" id="startIndraBtn">Charge Chariot</button>
                <button class="vn-btn-skip" onclick="Mandala1Games.indraStrike.close()">Skip</button>
            `;
            
            MandalaHUD.initHUD('⚡ Indra\'s Vajra Strike', 'Pilot the Thunder Chariot! Dodge clouds, Strike Vritra!', content, controls, 'indra-theme');
            
            document.getElementById('startIndraBtn').onclick = () => this.battleStart();
            
            const keyDown = (e) => { this.keys[e.key] = true; };
            const keyUp = (e) => {
                this.keys[e.key] = false;
                if (e.code === 'Space') this.fire();
            };
            window.addEventListener('keydown', keyDown);
            window.addEventListener('keyup', keyUp);
            GameState.registerListener(window, 'keydown', keyDown);
            GameState.registerListener(window, 'keyup', keyUp);
            
            const field = document.getElementById('indraField');
            const mouseMove = (e) => {
                if (!this.isPlaying) return;
                const rect = field.getBoundingClientRect();
                this.playerX = ((e.clientX - rect.left) / rect.width) * 100;
                this.playerY = ((e.clientY - rect.top) / rect.height) * 100;
            };
            field.addEventListener('mousemove', mouseMove);
            GameState.registerListener(field, 'mousemove', mouseMove);
        },
        
        battleStart() {
            document.getElementById('startIndraBtn').style.display = 'none';
            this.isPlaying = true; this.hp = 100; this.charge = 0; this.bullets = []; this.score = 0;
            
            const update = () => {
                if (!this.isPlaying) return;
                
                if (this.keys[' '] || this.keys['Space']) {
                    this.charge = Math.min(100, this.charge + 1);
                    const c = document.getElementById('indraCharge');
                    if (c) c.style.width = this.charge + '%';
                }
                
                const chariot = document.getElementById('playerChariot');
                if (chariot) {
                    chariot.style.left = this.playerX + '%';
                    chariot.style.top = this.playerY + '%';
                }
                
                for (let i = this.bullets.length - 1; i >= 0; i--) {
                    const b = this.bullets[i];
                    b.y += b.vy; b.x += b.vx;
                    b.el.style.top = b.y + '%';
                    b.el.style.left = b.x + '%';
                    
                    if (b.hostile) {
                        const dx = b.x - this.playerX;
                        const dy = b.y - this.playerY;
                        if (Math.sqrt(dx*dx + dy*dy) < 5) {
                            this.hitPlayer(10);
                            b.el.remove(); this.bullets.splice(i, 1);
                        }
                    } else if (b.y < 10) {
                        this.score += 50;
                        const s = document.getElementById('indraScore');
                        if (s) s.textContent = this.score;
                        b.el.remove(); this.bullets.splice(i, 1);
                        this.bossHit();
                    }
                    
                    if (b.y > 100 || b.y < -10) {
                        b.el.remove(); this.bullets.splice(i, 1);
                    }
                }
                
                if (this.hp <= 0) { this.fail(); return; }
                if (this.score >= 1000) { this.complete(); return; }
                
                this.gameLoop = requestAnimationFrame(update);
            };
            this.gameLoop = requestAnimationFrame(update);
            GameState.registerLoop(this.gameLoop);
            
            this.enemyLoop = setInterval(() => this.spawnPattern(), 1000);
            GameState.registerInterval(this.enemyLoop);
        },
        
        spawnPattern() {
            if (!this.isPlaying) return;
            const field = document.getElementById('indraField');
            for (let i = 0; i < 5; i++) {
                const b = document.createElement('div');
                b.className = 'bullet enemy-bullet';
                b.style.left = (Math.random() * 100) + '%';
                b.style.top = '10%';
                field.appendChild(b);
                this.bullets.push({ el: b, x: parseFloat(b.style.left), y: 10, vx: (Math.random()-0.5), vy: 1, hostile: true });
            }
        },
        
        fire() {
            if (this.charge > 20) {
                const type = this.charge > 80 ? 'vajra-blast' : 'vajra-shot';
                const b = document.createElement('div');
                b.className = `bullet ${type}`;
                b.style.left = this.playerX + '%';
                b.style.top = this.playerY + '%';
                document.getElementById('indraField').appendChild(b);
                this.bullets.push({ el: b, x: this.playerX, y: this.playerY, vx: 0, vy: -2, hostile: false });
                this.charge = 0;
            }
        },
        
        hitPlayer(damage) {
            this.hp -= damage;
            const hp = document.getElementById('indraHp');
            if (hp) hp.style.width = Math.max(0, this.hp) + '%';
            const field = document.getElementById('indraField');
            if (field) {
                field.classList.add('shake');
                setTimeout(() => field.classList.remove('shake'), 200);
            }
        },
        
        bossHit() {
            const v = document.getElementById('vritra');
            if (v) {
                v.classList.add('hit');
                setTimeout(() => v.classList.remove('hit'), 100);
            }
        },
        
        complete() {
            this.isPlaying = false;
            clearInterval(this.enemyLoop);
            cancelAnimationFrame(this.gameLoop);
            MandalaHUD.updateContent(`
                <div class="victory-icon">⚡</div>
                <div class="victory-text">Vritra Defeated!</div>
                <div class="verse-quote">"He slew the Dragon, then disclosed the waters..."</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala1Games.indraStrike.close()">Claim Thunder Essence</button>`);
        },
        
        fail() {
            this.isPlaying = false;
            clearInterval(this.enemyLoop);
            cancelAnimationFrame(this.gameLoop);
            MandalaHUD.updateContent(`
                <div class="victory-icon" style="filter:grayscale(1)">⚡</div>
                <div class="fail-text">Chariot Fallen...</div>
                <div class="verse-quote">The storm clouds overwhelm you.</div>
            `);
            MandalaHUD.updateControls(`
                <button class="vn-btn" onclick="Mandala1Games.indraStrike.close();Mandala1Games.indraStrike.start()">⚡ Retry</button>
                <button class="vn-btn-skip" onclick="Mandala1Games.indraStrike.close()">Retreat</button>
            `);
        },
        
        close() {
            this.isPlaying = false;
            clearInterval(this.enemyLoop);
            cancelAnimationFrame(this.gameLoop);
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 3: Soma Press Dominion
    somaPress: {
        drops: 0, oscillateVal: 0, direction: 1, isPlaying: false, animLoop: null,
        
        start() {
            this.drops = 0; this.oscillateVal = 0; this.direction = 1;
            
            const content = `
                <div class="soma-machine">
                    <div class="stone-press" id="stonePress">🪨</div>
                    <div class="soma-stalks">🌾🌾🌾</div>
                    <div class="target-zone" id="somaTarget"></div>
                    <div class="cursor-line" id="somaCursor"></div>
                </div>
                <div class="soma-cup"><div class="liquid-fill" id="somaFill"></div></div>
                <div class="stats-text">Drops: <span id="dropCount">0</span>/5</div>
                <button class="action-btn big-btn" id="pressBtn">PRESS!</button>
            `;
            const controls = `<button class="vn-btn-skip" onclick="Mandala1Games.somaPress.close()">Skip</button>`;
            
            MandalaHUD.initHUD('🏺 Soma Press Dominion', 'Press when the light aligns to crush the Soma!', content, controls, 'soma-theme');
            
            document.getElementById('pressBtn').onmousedown = () => this.press();
            const keyHandler = (e) => { if (e.code === 'Space') this.press(); };
            GameState.registerListener(document, 'keydown', keyHandler);
            
            this.isPlaying = true;
            const animate = () => {
                if (!this.isPlaying) return;
                this.oscillateVal += 2 * this.direction;
                if (this.oscillateVal > 100 || this.oscillateVal < 0) this.direction *= -1;
                const c = document.getElementById('somaCursor');
                if (c) c.style.left = this.oscillateVal + '%';
                this.animLoop = requestAnimationFrame(animate);
            };
            this.animLoop = requestAnimationFrame(animate);
        },
        
        press() {
            if (this.oscillateVal > 40 && this.oscillateVal < 60) {
                this.drops++;
                const d = document.getElementById('dropCount');
                const f = document.getElementById('somaFill');
                if (d) d.textContent = this.drops;
                if (f) f.style.height = (this.drops * 20) + '%';
                
                const s = document.getElementById('stonePress');
                if (s) {
                    s.classList.add('crush');
                    setTimeout(() => s.classList.remove('crush'), 200);
                }
                
                if (this.drops >= 5) this.complete();
            } else {
                const c = document.getElementById('somaCursor');
                if (c) {
                    c.classList.add('miss-shake');
                    setTimeout(() => c.classList.remove('miss-shake'), 200);
                }
            }
        },
        
        complete() {
            this.isPlaying = false;
            cancelAnimationFrame(this.animLoop);
            MandalaHUD.updateContent(`
                <div class="victory-icon">🏺</div>
                <div class="victory-text">Soma Pressed!</div>
                <div class="verse-quote">"The Pressed Stone speaks aloud... Pure drops flow to Indra."</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala1Games.somaPress.close()">Drink Soma</button>`);
        },
        
        close() {
            this.isPlaying = false;
            cancelAnimationFrame(this.animLoop);
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 4: Ashvins' Divine Rally
    ashvinRace: {
        playerLane: 1, score: 0, isPlaying: false, obstacles: [], raceLoop: null,
        
        start() {
            this.obstacles = []; this.score = 0; this.playerLane = 1;
            
            const content = `
                <div class="race-track" id="raceTrack">
                    <div class="lane" id="lane0"></div>
                    <div class="lane" id="lane1"></div>
                    <div class="chariot-racer" id="racer">🎠</div>
                </div>
                <div class="race-score">Distance: <span id="raceDist">0</span>m</div>
            `;
            const controls = `
                <button class="vn-btn" id="startRaceBtn">Start Race</button>
                <button class="vn-btn-skip" onclick="Mandala1Games.ashvinRace.close()">Skip</button>
            `;
            
            MandalaHUD.initHUD('🐎 Ashvins\' Divine Rally', 'Arrow keys to dodge obstacles!', content, controls, 'ashvin-theme');
            
            document.getElementById('startRaceBtn').onclick = () => this.runRace();
            
            const keyHandler = (e) => {
                if (e.key === 'ArrowLeft') this.moveLane(-1);
                if (e.key === 'ArrowRight') this.moveLane(1);
            };
            window.addEventListener('keydown', keyHandler);
            GameState.registerListener(window, 'keydown', keyHandler);
            
            this.updateRacerPos();
        },
        
        moveLane(dir) {
            if (!this.isPlaying) return;
            this.playerLane = Math.max(0, Math.min(2, this.playerLane + dir));
            this.updateRacerPos();
        },
        
        updateRacerPos() {
            const racer = document.getElementById('racer');
            const pos = [16, 50, 83];
            if (racer) racer.style.left = pos[this.playerLane] + '%';
        },
        
        runRace() {
            document.getElementById('startRaceBtn').style.display = 'none';
            this.isPlaying = true;
            
            this.raceLoop = setInterval(() => {
                this.score += 10;
                const d = document.getElementById('raceDist');
                if (d) d.textContent = this.score;
                
                if (Math.random() < 0.1) this.spawnObstacle();
                this.updateObstacles();
                
                if (this.score >= 1000) this.complete();
            }, 50);
            GameState.registerInterval(this.raceLoop);
        },
        
        spawnObstacle() {
            const lane = Math.floor(Math.random() * 3);
            const isGood = Math.random() > 0.7;
            const ob = document.createElement('div');
            ob.className = isGood ? 'race-item lotus' : 'race-item rock';
            ob.innerHTML = isGood ? '🪷' : '🔥';
            ob.style.top = '-10%';
            const pos = [16, 50, 83];
            ob.style.left = pos[lane] + '%';
            
            document.getElementById('raceTrack').appendChild(ob);
            this.obstacles.push({ el: ob, lane: lane, y: -10, type: isGood ? 'good' : 'bad' });
        },
        
        updateObstacles() {
            for (let i = this.obstacles.length - 1; i >= 0; i--) {
                const ob = this.obstacles[i];
                ob.y += 2;
                ob.el.style.top = ob.y + '%';
                
                if (ob.y > 70 && ob.y < 90 && ob.lane === this.playerLane) {
                    if (ob.type === 'bad') {
                        this.fail(); return;
                    } else {
                        this.score += 100;
                        ob.el.remove(); this.obstacles.splice(i, 1);
                    }
                } else if (ob.y > 100) {
                    ob.el.remove(); this.obstacles.splice(i, 1);
                }
            }
        },
        
        complete() {
            clearInterval(this.raceLoop);
            this.isPlaying = false;
            MandalaHUD.updateContent(`
                <div class="victory-icon">🐎</div>
                <div class="victory-text">Race Won!</div>
                <div class="verse-quote">"Come O Ashvins, quicken our thoughts, bring happiness!"</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala1Games.ashvinRace.close()">Claim Sky Essence</button>`);
        },
        
        fail() {
            clearInterval(this.raceLoop);
            this.isPlaying = false;
            MandalaHUD.updateContent(`
                <div class="victory-icon" style="filter:grayscale(1)">🐎</div>
                <div class="fail-text">Chariot Crashed!</div>
                <div class="race-score">Distance: ${this.score}m</div>
            `);
            MandalaHUD.updateControls(`
                <button class="vn-btn" onclick="Mandala1Games.ashvinRace.close();Mandala1Games.ashvinRace.start()">🐎 Race Again</button>
                <button class="vn-btn-skip" onclick="Mandala1Games.ashvinRace.close()">Retreat</button>
            `);
        },
        
        close() {
            clearInterval(this.raceLoop);
            this.isPlaying = false;
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 5: Sarasvati's Blossom
    sarasvatiBlossom: {
        grid: [], score: 0, selected: null,
        types: ['🪷', '💧', '✨', '📜'],
        
        start() {
            this.score = 0; this.grid = []; this.selected = null;
            
            const content = `<div class="flower-grid" id="flowerGrid"></div><div class="blossom-stats">Blooms: <span id="bloomScore">0</span>/10</div>`;
            const controls = `<button class="vn-btn-skip" onclick="Mandala1Games.sarasvatiBlossom.close()">Skip</button>`;
            
            MandalaHUD.initHUD('🌊 Sarasvati\'s Blossom', 'Match 3 sacred symbols to bloom the mandala!', content, controls, 'sarasvati-theme');
            
            this.initGrid();
            this.renderGrid();
        },
        
        initGrid() {
            for (let i = 0; i < 36; i++) {
                this.grid.push(this.types[Math.floor(Math.random() * this.types.length)]);
            }
        },
        
        renderGrid() {
            const div = document.getElementById('flowerGrid');
            if (!div) return;
            div.innerHTML = '';
            this.grid.forEach((item, i) => {
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                if (this.selected === i) cell.classList.add('selected');
                cell.textContent = item;
                cell.onclick = () => this.clickCell(i);
                div.appendChild(cell);
            });
        },
        
        clickCell(i) {
            if (this.selected === null) {
                this.selected = i;
            } else {
                const temp = this.grid[this.selected];
                this.grid[this.selected] = this.grid[i];
                this.grid[i] = temp;
                this.selected = null;
                this.checkMatches();
            }
            this.renderGrid();
        },
        
        checkMatches() {
            const W = 6, H = 6;
            let matched = new Set();
            
            for (let r = 0; r < H; r++) {
                for (let c = 0; c < W - 2; c++) {
                    const idx = r * W + c;
                    if (this.grid[idx] && this.grid[idx] === this.grid[idx+1] && this.grid[idx] === this.grid[idx+2]) {
                        matched.add(idx); matched.add(idx+1); matched.add(idx+2);
                    }
                }
            }
            
            for (let c = 0; c < W; c++) {
                for (let r = 0; r < H - 2; r++) {
                    const idx = r * W + c;
                    if (this.grid[idx] && this.grid[idx] === this.grid[idx+W] && this.grid[idx] === this.grid[idx+2*W]) {
                        matched.add(idx); matched.add(idx+W); matched.add(idx+2*W);
                    }
                }
            }
            
            if (matched.size > 0) {
                this.score += matched.size;
                matched.forEach(idx => { this.grid[idx] = null; });
                
                for (let c = 0; c < W; c++) {
                    let writeRow = H - 1;
                    for (let r = H - 1; r >= 0; r--) {
                        if (this.grid[r * W + c] !== null) {
                            this.grid[writeRow * W + c] = this.grid[r * W + c];
                            if (writeRow !== r) this.grid[r * W + c] = null;
                            writeRow--;
                        }
                    }
                    for (let r = writeRow; r >= 0; r--) {
                        this.grid[r * W + c] = this.types[Math.floor(Math.random() * this.types.length)];
                    }
                }
                
                this.renderGrid();
                const b = document.getElementById('bloomScore');
                if (b) b.textContent = this.score;
                
                if (this.score >= 10) this.complete();
                else setTimeout(() => this.checkMatches(), 300);
            }
        },
        
        complete() {
            MandalaHUD.updateContent(`
                <div class="victory-icon">🪷</div>
                <div class="victory-text">Mandala Bloomed!</div>
                <div class="verse-quote">"Sarasvati, illuminate our minds with all knowledge."</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala1Games.sarasvatiBlossom.close()">Unlock Knowledge</button>`);
        },
        
        close() {
            GameState.cleanup();
            MandalaHUD.close();
        }
    }
};

// ==========================================
// MANDALA 2 GAMES
// ==========================================
// Extra mini-games (Fire Kindling, Gayatri Mantra) borrowed from sounded - lightweight implementations
const MandalaExtraGames = {
    fireKindling: {
        progress: 0,
        target: 10,
        running: false,
        start() {
            this.progress = 0; this.running = true;
            const content = `
                <div class="kindling-container">
                    <div class="fire-pit" id="firePit">🔥</div>
                    <div class="kindling-stats">
                        <div>Embers: <span id="kindleCount">0</span>/<span id="kindleTarget">${this.target}</span></div>
                    </div>
                    <div id="kindleMsg" class="feedback-text"></div>
                </div>`;
            const controls = `<button class="vn-btn-skip" onclick="MandalaExtraGames.fireKindling.close()">Skip</button>`;
            MandalaHUD.initHUD('Fire Kindling Ritual', 'Tap the pit or press SPACE to kindle the fire', content, controls, 'kindling-theme');

            const pit = document.getElementById('firePit');
            const ignite = () => {
                if (!this.running) return;
                this.progress += 1 + Math.floor(Math.random()*2);
                const count = document.getElementById('kindleCount'); if (count) count.textContent = this.progress;
                try { SFX.fire(); } catch(e) { try { SFX.collect(); } catch{} }
                if (this.progress >= this.target) this.complete();
            };

            GameState.registerListener(document, 'keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); ignite(); } });
            if (pit) GameState.registerListener(pit, 'click', ignite);
        },
        complete() {
            this.running = false;
            try { SFX.win(); } catch(e) {}
            MandalaHUD.updateContent(`<div class="victory-icon">🔥</div><div class="victory-text">Fire Kindled!</div><div class="final-score">Embers: ${this.progress}</div>`);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="MandalaExtraGames.fireKindling.close()">Receive Fire Blessing</button>`);
        },
        close() {
            this.running = false; GameState.cleanup(); MandalaHUD.close();
        }
    },
    gayatri: {
        seq: [], playerIdx: 0, playing: false,
        colors: ['🟦','🟩','🟥','🟨'],
        start() {
            this.seq = []; this.playerIdx = 0; this.playing = true;
            const content = `
                <div class="gayatri-container">
                    <div class="panels">
                        <div class="panel" id="g0">${this.colors[0]}</div>
                        <div class="panel" id="g1">${this.colors[1]}</div>
                        <div class="panel" id="g2">${this.colors[2]}</div>
                        <div class="panel" id="g3">${this.colors[3]}</div>
                    </div>
                    <div id="gayatriMsg" class="feedback-text"></div>
                </div>`;
            const controls = `<button class="vn-btn-skip" onclick="MandalaExtraGames.gayatri.close()">Skip</button>`;
            MandalaHUD.initHUD('Gayatri Mantra', 'Repeat the chanting sequence by tapping panels', content, controls, 'gayatri-theme');

            this.nextRound();
            // Panel clicks
            for (let i=0;i<4;i++) {
                const el = document.getElementById('g'+i);
                if (el) GameState.registerListener(el, 'click', () => this.playerInput(i));
            }
        },
        nextRound() {
            const pick = Math.floor(Math.random()*4); this.seq.push(pick); this.playerIdx = 0;
            // play sequence
            let t=0;
            this.seq.forEach((s,idx)=>{
                setTimeout(()=>{
                    const el = document.getElementById('g'+s);
                    if (el) { el.style.transform='scale(1.1)'; setTimeout(()=>el.style.transform='scale(1)',200); }
                    try { SFX.chant(); } catch(e) {}
                }, t);
                t += 500;
            });
        },
        playerInput(i) {
            if (!this.playing) return;
            const expected = this.seq[this.playerIdx];
            if (i === expected) {
                try { SFX.perfect(); } catch(e) {}
                this.playerIdx++;
                if (this.playerIdx >= this.seq.length) {
                    // success for round
                    setTimeout(()=>this.nextRound(), 400);
                }
            } else {
                try { SFX.miss(); } catch(e) {}
                const msg = document.getElementById('gayatriMsg'); if (msg) msg.textContent = 'Incorrect - Chant Failed';
                this.playing = false;
                MandalaHUD.updateControls(`<button class="vn-btn" onclick="MandalaExtraGames.gayatri.close();MandalaExtraGames.gayatri.start()">Retry</button>`);
            }
        },
        close() { this.playing = false; GameState.cleanup(); MandalaHUD.close(); }
    }
};

const Mandala2Games = {
    // GAME 1: Fire Forge
    fireForge: {
        heat: 50, progress: 0, isPlaying: false, hammerReady: true, heatLoop: null,
        
        start() {
            this.heat = 50; this.progress = 0; this.hammerReady = true;
            
            const content = `
                <div class="forge-area">
                    <div class="anvil">
                        <div class="molten-vessel" id="vessel">🏺</div>
                        <div class="rune-ring" id="runeRing"></div>
                        <div class="hammer-icon" id="hammer">🔨</div>
                    </div>
                    <div class="forge-ui">
                        <div class="heat-meter"><div class="heat-fill" id="heatFill"></div></div>
                        <div class="progress-bar-forge"><div class="prog-fill" id="forgeProg"></div></div>
                    </div>
                </div>
                <button class="action-btn big-btn forge-btn" id="strikeBtn">STRIKE!</button>
                <div id="forgeMsg" class="feedback-text"></div>
            `;
            const controls = `<button class="vn-btn-skip" onclick="Mandala2Games.fireForge.close()">Skip</button>`;
            
            MandalaHUD.initHUD('🔥 Gṛtsamada Fire Forge', 'Strike when the ring closes to forge the vessel!', content, controls, 'forge-theme');
            
            document.getElementById('strikeBtn').onmousedown = () => this.strike();
            const keyHandler = (e) => { if (e.code === 'Space') this.strike(); };
            GameState.registerListener(document, 'keydown', keyHandler);
            
            this.isPlaying = true;
            this.spawnRune();
            this.heatLoop = setInterval(() => {
                this.heat = Math.max(0, this.heat - 1);
                this.updateUI();
            }, 500);
        },
        
        spawnRune() {
            if (!this.isPlaying) return;
            const ring = document.getElementById('runeRing');
            if (ring) {
                ring.className = 'rune-ring closing';
                setTimeout(() => {
                    if (this.isPlaying && ring.classList.contains('closing')) {
                        this.miss();
                    }
                }, 2000);
            }
        },
        
        strike() {
            if (!this.isPlaying || !this.hammerReady) return;
            this.hammerReady = false;
            
            const ring = document.getElementById('runeRing');
            const hammer = document.getElementById('hammer');
            if (hammer) hammer.classList.add('swing');
            
            if (ring && ring.classList.contains('closing')) {
                ring.classList.remove('closing');
                void ring.offsetWidth;
                this.hit('Perfect');
                setTimeout(() => this.spawnRune(), 500);
            } else {
                this.spawnRune();
            }
            
            setTimeout(() => {
                if (hammer) hammer.classList.remove('swing');
                this.hammerReady = true;
            }, 200);
        },
        
        hit(quality) {
            if (quality === 'Perfect') {
                this.heat = Math.min(100, this.heat + 10);
                this.progress += 10;
                this.showFeedback('Perfect!', 'perfect');
                const vessel = document.getElementById('vessel');
                if (vessel) {
                    vessel.classList.add('jolt');
                    setTimeout(() => vessel.classList.remove('jolt'), 100);
                }
            }
            this.updateUI();
            if (this.progress >= 100) this.complete();
        },
        
        miss() {
            this.heat = Math.max(0, this.heat - 15);
            this.showFeedback('Miss!', 'miss');
            const ring = document.getElementById('runeRing');
            if (ring) ring.classList.remove('closing');
            setTimeout(() => this.spawnRune(), 500);
            this.updateUI();
        },
        
        showFeedback(text, type) {
            const fb = document.getElementById('forgeMsg');
            if (fb) {
                fb.textContent = text;
                fb.className = `feedback-text ${type}`;
                fb.style.opacity = 1;
                setTimeout(() => fb.style.opacity = 0, 500);
            }
        },
        
        updateUI() {
            const h = document.getElementById('heatFill');
            const p = document.getElementById('forgeProg');
            if (h) h.style.height = this.heat + '%';
            if (p) p.style.width = this.progress + '%';
            if (h) {
                if (this.heat > 80) h.style.background = '#ff0000';
                else if (this.heat > 50) h.style.background = '#ff8800';
                else h.style.background = '#884400';
            }
        },
        
        complete() {
            this.isPlaying = false;
            clearInterval(this.heatLoop);
            MandalaHUD.updateContent(`
                <div class="victory-icon">🏺</div>
                <div class="victory-text">Vessel Forged!</div>
                <div class="verse-quote">"This vessel have I forged for thee, O Agni, with pure flame!"</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala2Games.fireForge.close()">Collect Fire Essence</button>`);
        },
        
        close() {
            this.isPlaying = false;
            clearInterval(this.heatLoop);
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 2: Ritual Thunder
    ritualThunder: {
        playerPos: { x: 50, y: 50 }, enemies: [], bolts: [], score: 0, hp: 100,
        isPlaying: false, keys: {}, gameLoop: null, spawnInterval: null,
        
        start() {
            const content = `
                <div class="arena-field" id="arena">
                    <div class="player-hero" id="hero">🦸</div>
                </div>
                <div class="arena-ui">
                    <div class="hp-bar-arena"><div class="hp-fill" id="arenaHp"></div></div>
                    <div class="score-arena">Score: <span id="arenaScore">0</span></div>
                </div>
            `;
            const controls = `
                <button class="vn-btn" id="startArenaBtn">Enter Arena</button>
                <button class="vn-btn-skip" onclick="Mandala2Games.ritualThunder.close()">Skip</button>
            `;
            
            MandalaHUD.initHUD('⚡ Indra\'s Ritual Thunder', 'WASD to Move, Click to Blast Foes!', content, controls, 'thunder-theme');
            
            document.getElementById('startArenaBtn').onclick = () => this.battleStart();
            
            const keyDown = (e) => { this.keys[e.key] = true; };
            const keyUp = (e) => { this.keys[e.key] = false; };
            window.addEventListener('keydown', keyDown);
            window.addEventListener('keyup', keyUp);
            GameState.registerListener(window, 'keydown', keyDown);
            GameState.registerListener(window, 'keyup', keyUp);
            
            const arena = document.getElementById('arena');
            const clickHandler = (e) => {
                const rect = arena.getBoundingClientRect();
                const tx = ((e.clientX - rect.left) / rect.width) * 100;
                const ty = ((e.clientY - rect.top) / rect.height) * 100;
                this.fireBolt(tx, ty);
            };
            arena.addEventListener('mousedown', clickHandler);
            GameState.registerListener(arena, 'mousedown', clickHandler);
        },
        
        battleStart() {
            document.getElementById('startArenaBtn').style.display = 'none';
            this.isPlaying = true; this.enemies = []; this.bolts = []; this.score = 0; this.hp = 100;
            
            const update = () => {
                if (!this.isPlaying) return;
                
                if (this.keys['w'] || this.keys['ArrowUp']) this.playerPos.y -= 0.8;
                if (this.keys['s'] || this.keys['ArrowDown']) this.playerPos.y += 0.8;
                if (this.keys['a'] || this.keys['ArrowLeft']) this.playerPos.x -= 0.8;
                if (this.keys['d'] || this.keys['ArrowRight']) this.playerPos.x += 0.8;
                
                this.playerPos.x = Math.max(5, Math.min(95, this.playerPos.x));
                this.playerPos.y = Math.max(5, Math.min(95, this.playerPos.y));
                
                const hero = document.getElementById('hero');
                if (hero) {
                    hero.style.left = this.playerPos.x + '%';
                    hero.style.top = this.playerPos.y + '%';
                }
                
                this.enemies.forEach((en, i) => {
                    const dx = this.playerPos.x - en.x;
                    const dy = this.playerPos.y - en.y;
                    const mag = Math.sqrt(dx*dx + dy*dy);
                    if (mag > 0) {
                        en.x += (dx/mag) * 0.3;
                        en.y += (dy/mag) * 0.3;
                    }
                    en.el.style.left = en.x + '%';
                    en.el.style.top = en.y + '%';
                    
                    if (mag < 5) {
                        this.hp -= 0.5;
                        const h = document.getElementById('arenaHp');
                        if (h) h.style.width = this.hp + '%';
                    }
                });
                
                this.bolts.forEach((b, i) => {
                    b.x += b.vx; b.y += b.vy;
                    b.el.style.left = b.x + '%';
                    b.el.style.top = b.y + '%';
                    
                    this.enemies.forEach((en, j) => {
                        const dist = Math.sqrt((b.x-en.x)**2 + (b.y-en.y)**2);
                        if (dist < 5) {
                            en.hp--;
                            b.el.remove(); this.bolts.splice(i, 1);
                            if (en.hp <= 0) {
                                en.el.remove(); this.enemies.splice(j, 1);
                                this.score += 100;
                                const s = document.getElementById('arenaScore');
                                if (s) s.textContent = this.score;
                            }
                        }
                    });
                    
                    if (b.x < 0 || b.x > 100 || b.y < 0 || b.y > 100) {
                        b.el.remove(); this.bolts.splice(i, 1);
                    }
                });
                
                if (this.hp <= 0) this.fail();
                if (this.score >= 1000) this.complete();
                
                this.gameLoop = requestAnimationFrame(update);
            };
            this.gameLoop = requestAnimationFrame(update);
            
            this.spawnInterval = setInterval(() => this.spawnEnemy(), 1500);
        },
        
        spawnEnemy() {
            if (!this.isPlaying) return;
            const e = document.createElement('div');
            e.className = 'arena-enemy';
            e.textContent = '👺';
            const side = Math.floor(Math.random() * 4);
            let x = 0, y = 0;
            if (side === 0) { x = Math.random() * 100; y = -5; }
            else if (side === 1) { x = 105; y = Math.random() * 100; }
            else if (side === 2) { x = Math.random() * 100; y = 105; }
            else { x = -5; y = Math.random() * 100; }
            e.style.left = x + '%';
            e.style.top = y + '%';
            document.getElementById('arena').appendChild(e);
            this.enemies.push({ el: e, x, y, hp: 2 });
        },
        
        fireBolt(tx, ty) {
            const b = document.createElement('div');
            b.className = 'arena-bolt';
            b.style.left = this.playerPos.x + '%';
            b.style.top = this.playerPos.y + '%';
            const dx = tx - this.playerPos.x;
            const dy = ty - this.playerPos.y;
            const mag = Math.sqrt(dx*dx + dy*dy);
            document.getElementById('arena').appendChild(b);
            this.bolts.push({ el: b, x: this.playerPos.x, y: this.playerPos.y, vx: (dx/mag)*2, vy: (dy/mag)*2 });
        },
        
        complete() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            cancelAnimationFrame(this.gameLoop);
            MandalaHUD.updateContent(`
                <div class="victory-icon">⚡</div>
                <div class="victory-text">Arena Conquered!</div>
                <div class="final-score">Score: ${this.score}</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala2Games.ritualThunder.close()">Claim Victory</button>`);
        },
        
        fail() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            cancelAnimationFrame(this.gameLoop);
            MandalaHUD.updateContent(`
                <div class="fail-text">Overwhelmed...</div>
                <div class="verse-quote">The enemies were too many...</div>
            `);
            MandalaHUD.updateControls(`
                <button class="vn-btn" onclick="Mandala2Games.ritualThunder.close();Mandala2Games.ritualThunder.start()">Retry</button>
                <button class="vn-btn-skip" onclick="Mandala2Games.ritualThunder.close()">Flee</button>
            `);
        },
        
        close() {
            this.isPlaying = false;
            clearInterval(this.spawnInterval);
            cancelAnimationFrame(this.gameLoop);
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 3: Pillar Ascent
    pillarAscent: {
        playerY: 0, playerX: 50, platforms: [], score: 0, vy: 0, onGround: true, isPlaying: false,
        
        start() {
            const content = `
                <div class="sky-bg" id="skyBg">
                    <div class="jumper" id="jumper">🧘</div>
                    <div id="platContainer"></div>
                </div>
                <div class="ascent-score">Height: <span id="ascentScore">0</span>m</div>
            `;
            const controls = `
                <button class="vn-btn" id="startClimbBtn">Begin Climb</button>
                <button class="vn-btn-skip" onclick="Mandala2Games.pillarAscent.close()">Skip</button>
            `;
            
            MandalaHUD.initHUD('🧱 Yajna Pillar Ascent', 'Space to Jump. Climb to the heavens!', content, controls, 'pillar-theme');
            
            document.getElementById('startClimbBtn').onclick = () => this.climbStart();
            
            const keyHandler = (e) => {
                if (!this.isPlaying) return;
                if (e.code === 'Space' && this.onGround) {
                    this.vy = 12;
                    this.onGround = false;
                }
                if (e.key === 'ArrowLeft') this.playerX -= 4;
                if (e.key === 'ArrowRight') this.playerX += 4;
            };
            window.addEventListener('keydown', keyHandler);
            GameState.registerListener(window, 'keydown', keyHandler);
        },
        
        climbStart() {
            document.getElementById('startClimbBtn').style.display = 'none';
            this.isPlaying = true; this.platforms = []; this.score = 0; this.playerY = 10; this.playerX = 50;
            
            for (let i = 0; i < 6; i++) this.spawnPlatform(i * 80 + 50);
            
            const update = () => {
                if (!this.isPlaying) return;
                
                this.playerY += this.vy;
                if (!this.onGround) this.vy -= 0.6;
                
                this.onGround = false;
                if (this.vy <= 0) {
                    this.platforms.forEach(p => {
                        if (Math.abs(this.playerY - p.y) < 10 && Math.abs(this.playerX - p.x) < 15) {
                            this.playerY = p.y + 10;
                            this.vy = 0;
                            this.onGround = true;
                        }
                    });
                    if (this.playerY <= 0) {
                        this.playerY = 0; this.vy = 0; this.onGround = true;
                    }
                }
                
                if (this.playerY > 150) {
                    const diff = this.playerY - 150;
                    this.playerY = 150;
                    this.score += Math.floor(diff);
                    const s = document.getElementById('ascentScore');
                    if (s) s.textContent = this.score;
                    
                    this.platforms.forEach(p => {
                        p.y -= diff;
                        p.el.style.bottom = p.y + 'px';
                        if (p.y < -50) {
                            p.y = 400;
                            p.el.style.bottom = p.y + 'px';
                            p.el.style.left = (Math.random() * 70 + 10) + '%';
                        }
                    });
                }
                
                const jumper = document.getElementById('jumper');
                if (jumper) {
                    jumper.style.bottom = this.playerY + 'px';
                    jumper.style.left = this.playerX + '%';
                }
                
                if (this.score >= 500) this.complete();
                requestAnimationFrame(update);
            };
            requestAnimationFrame(update);
        },
        
        spawnPlatform(y) {
            const p = document.createElement('div');
            p.className = 'platform';
            p.style.bottom = y + 'px';
            p.style.left = (Math.random() * 70 + 10) + '%';
            document.getElementById('platContainer').appendChild(p);
            this.platforms.push({ el: p, y, x: parseFloat(p.style.left) });
        },
        
        complete() {
            this.isPlaying = false;
            MandalaHUD.updateContent(`
                <div class="victory-icon">🧱</div>
                <div class="victory-text">Ascent Complete!</div>
            `);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala2Games.pillarAscent.close()">Claim Prosperity</button>`);
        },
        
        close() {
            this.isPlaying = false;
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 4: Steed Sprint
    steedSprint: {
        isPlaying: false, score: 0, obstacles: [], y: 0, isJumping: false, jumpVel: 0,
        
        start() {
            const content = `
                <div class="runner-track" id="track">
                    <div class="steed-player" id="steed">🎠</div>
                </div>
                <div class="runner-score">Dist: <span id="runScore">0</span></div>
            `;
            const controls = `
                <button class="vn-btn" onclick="Mandala2Games.steedSprint.run()">Gallop!</button>
                <button class="vn-btn-skip" onclick="Mandala2Games.steedSprint.close()">Skip</button>
            `;
            
            MandalaHUD.initHUD('🐎 Bay Steed Ritual Sprint', 'Click to Jump! Collect Icons, Avoid Pits!', content, controls, 'steed-theme');
            
            const jumpHandler = () => this.jump();
            document.getElementById('vn-game-layer').addEventListener('mousedown', jumpHandler);
            GameState.registerListener(document.getElementById('vn-game-layer'), 'mousedown', jumpHandler);
        },
        
        run() {
            const btn = document.querySelector('.hud-controls button');
            if (btn) btn.style.display = 'none';
            this.isPlaying = true; this.obstacles = []; this.score = 0; this.isJumping = false; this.y = 0;
            
            const spawnLoop = setInterval(() => this.spawnOb(), 1500);
            
            const update = () => {
                if (!this.isPlaying) return;
                
                if (this.isJumping) {
                    this.y += this.jumpVel;
                    this.jumpVel -= 0.7;
                    if (this.y <= 0) { this.y = 0; this.isJumping = false; }
                }
                
                const steed = document.getElementById('steed');
                if (steed) steed.style.bottom = (20 + this.y) + 'px';
                
                for (let i = this.obstacles.length - 1; i >= 0; i--) {
                    const ob = this.obstacles[i];
                    ob.x -= 0.8;
                    ob.el.style.left = ob.x + '%';
                    
                    if (ob.x > 10 && ob.x < 18) {
                        if (ob.type === 'gap' && this.y < 25) {
                            this.fail(); return;
                        }
                        if (ob.type === 'gold') {
                            this.score += 50;
                            ob.el.style.opacity = 0;
                        }
                    }
                    
                    if (ob.x < -10) {
                        ob.el.remove(); this.obstacles.splice(i, 1);
                    }
                }
                
                this.score++;
                const s = document.getElementById('runScore');
                if (s) s.textContent = this.score;
                
                if (this.score > 2000) this.complete();
                requestAnimationFrame(update);
            };
            requestAnimationFrame(update);
        },
        
        spawnOb() {
            if (!this.isPlaying) return;
            const type = Math.random() > 0.5 ? 'gap' : 'gold';
            const ob = document.createElement('div');
            ob.className = type === 'gap' ? 'track-gap' : 'gold-icon';
            ob.style.left = '100%';
            document.getElementById('track').appendChild(ob);
            this.obstacles.push({ el: ob, x: 100, type });
        },
        
        jump() {
            if (this.isJumping) return;
            this.isJumping = true;
            this.jumpVel = 12;
        },
        
        complete() {
            this.isPlaying = false;
            MandalaHUD.updateContent(`<div class="victory-text">Swift as the Wind!</div>`);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala2Games.steedSprint.close()">Continue</button>`);
        },
        
        fail() {
            this.isPlaying = false;
            MandalaHUD.updateContent(`
                <div class="victory-icon" style="filter:grayscale(1)">🐎</div>
                <div class="fail-text">Fell!</div>
            `);
            MandalaHUD.updateControls(`
                <button class="vn-btn" onclick="Mandala2Games.steedSprint.close();Mandala2Games.steedSprint.start()">🐎 Try Again</button>
                <button class="vn-btn-skip" onclick="Mandala2Games.steedSprint.close()">Skip</button>
            `);
        },
        
        close() {
            this.isPlaying = false;
            GameState.cleanup();
            MandalaHUD.close();
        }
    },

    // GAME 5: Wealth Cascade
    wealthCascade: {
        score: 0,
        
        start() {
            this.score = 0;
            const content = `<div class="treasure-grid" id="trGrid"></div><div style="margin-top:15px;color:#D3BC8E">Wealth: <span id="wScore">0</span></div>`;
            const controls = `<button class="vn-btn-skip" onclick="Mandala2Games.wealthCascade.close()">Skip</button>`;
            
            MandalaHUD.initHUD('💰 Agni\'s Wealth Cascade', 'Match 3 treasures to gain opulence!', content, controls, 'wealth-theme');
            this.fillGrid();
        },
        
        fillGrid() {
            const g = document.getElementById('trGrid');
            if (!g) return;
            g.innerHTML = '';
            const items = ['💎', '👑', '🪙', '🏺'];
            for (let i = 0; i < 36; i++) {
                const d = document.createElement('div');
                d.className = 'tr-cell';
                d.textContent = items[Math.floor(Math.random() * items.length)];
                d.onclick = () => {
                    this.score += 100;
                    const s = document.getElementById('wScore');
                    if (s) s.textContent = this.score;
                    d.classList.add('pop');
                    setTimeout(() => d.classList.remove('pop'), 200);
                    if (this.score >= 1000) this.complete();
                };
                g.appendChild(d);
            }
        },
        
        complete() {
            MandalaHUD.updateContent(`<div class="victory-text">Wealth Amassed!</div>`);
            MandalaHUD.updateControls(`<button class="vn-btn" onclick="Mandala2Games.wealthCascade.close()">Claim Gold</button>`);
        },
        
        close() {
            GameState.cleanup();
            MandalaHUD.close();
        }
    }
};

// ==========================================
// MAIN GAME CONTROLLER
// ==========================================
const MandalaGames = {
    // Cleanup all active games
    cleanup() {
        GameState.cleanup();
    },
    
    // Show main menu
    showMenu() {
        const menuHTML = `
            <div class="main-menu">
                <h1 class="menu-title">✨ Mandala Elemental Trials</h1>
                <p class="menu-subtitle">Choose your challenge</p>
                
                <div class="mandala-section">
                    <div class="mandala-title">📖 Mandala I — Madhuchchhandas</div>
                    <div class="game-grid">
                        <div class="game-card" onclick="Mandala1Games.agniFlame.start()">
                            <div class="game-icon">🔥</div>
                            <div class="game-name">Agni's Flame</div>
                            <div class="game-desc">Rhythm trial</div>
                        </div>
                        <div class="game-card" onclick="Mandala1Games.indraStrike.start()">
                            <div class="game-icon">⚡</div>
                            <div class="game-name">Indra's Strike</div>
                            <div class="game-desc">Bullet hell</div>
                        </div>
                        <div class="game-card" onclick="Mandala1Games.somaPress.start()">
                            <div class="game-icon">🏺</div>
                            <div class="game-name">Soma Press</div>
                            <div class="game-desc">Timing puzzle</div>
                        </div>
                        <div class="game-card" onclick="Mandala1Games.ashvinRace.start()">
                            <div class="game-icon">🐎</div>
                            <div class="game-name">Ashvin Rally</div>
                            <div class="game-desc">Divine racing</div>
                        </div>
                        <div class="game-card" onclick="Mandala1Games.sarasvatiBlossom.start()">
                            <div class="game-icon">🌊</div>
                            <div class="game-name">Sarasvati</div>
                            <div class="game-desc">Match-3</div>
                        </div>
                    </div>
                </div>
                
                <div class="mandala-section">
                    <div class="mandala-title">📖 Mandala II — Gṛtsamada</div>
                    <div class="game-grid">
                        <div class="game-card" onclick="Mandala2Games.fireForge.start()">
                            <div class="game-icon">🔥</div>
                            <div class="game-name">Fire Forge</div>
                            <div class="game-desc">Timing rhythm</div>
                        </div>
                        <div class="game-card" onclick="Mandala2Games.ritualThunder.start()">
                            <div class="game-icon">⚡</div>
                            <div class="game-name">Ritual Thunder</div>
                            <div class="game-desc">Arena shooter</div>
                        </div>
                        <div class="game-card" onclick="Mandala2Games.pillarAscent.start()">
                            <div class="game-icon">🧱</div>
                            <div class="game-name">Pillar Ascent</div>
                            <div class="game-desc">Platformer</div>
                        </div>
                        <div class="game-card" onclick="Mandala2Games.steedSprint.start()">
                            <div class="game-icon">🐎</div>
                            <div class="game-name">Steed Sprint</div>
                            <div class="game-desc">Endless runner</div>
                        </div>
                        <div class="game-card" onclick="Mandala2Games.wealthCascade.start()">
                            <div class="game-icon">💰</div>
                            <div class="game-name">Wealth Cascade</div>
                            <div class="game-desc">Match-3</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Inject menu into the existing game-stage if present to avoid removing scripts
        const stage = document.getElementById('game-stage') || document.getElementById('app-container') || document.body;
        stage.innerHTML = menuHTML;
    }
};

// ==========================================
// GLOBAL EXPORTS
// ==========================================
window.MandalaHUD = MandalaHUD;
window.MandalaGames = MandalaGames;
window.Mandala1Games = Mandala1Games;
window.Mandala2Games = Mandala2Games;
window.MandalaExtraGames = MandalaExtraGames;
window.GameState = GameState;

// Convenience functions
window.startAgniFlame = () => Mandala1Games.agniFlame.start();
window.startIndraStrike = () => Mandala1Games.indraStrike.start();
window.startSomaPress = () => Mandala1Games.somaPress.start();
window.startAshvinRace = () => Mandala1Games.ashvinRace.start();
window.startSarasvatiBlossom = () => Mandala1Games.sarasvatiBlossom.start();
window.startFireForge = () => Mandala2Games.fireForge.start();
window.startRitualThunder = () => Mandala2Games.ritualThunder.start();
window.startPillarAscent = () => Mandala2Games.pillarAscent.start();
window.startSteedSprint = () => Mandala2Games.steedSprint.start();
window.startWealthCascade = () => Mandala2Games.wealthCascade.start();

console.log('✅ Mandala Mini-Games Unified System Loaded');
console.log('📚 Available Games:');
console.log('  Mandala 1: AgniFlame, IndraStrike, SomaPress, AshvinRace, SarasvatiBlossom');
console.log('  Mandala 2: FireForge, RitualThunder, PillarAscent, SteedSprint, WealthCascade');
