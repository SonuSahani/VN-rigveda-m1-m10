/**
 * Mandala 5 Genshin-Style Mini-Games
 * Theme: Atri's Stormy Balances
 * Fixed HUD System - No Scrolling
 */

const Mandala5Games = {

    // ============================================
    // GAME 1: Maruts' Tempest Surge (Storm Surf)
    // Chain lighting, ride storm winds
    // ============================================
    marutsTempest: {
        container: null,
        score: 0,
        isPlaying: false,
        playerX: 50, // %
        clouds: [],

        start() {
            this.score = 0;
            this.playerX = 50;
            this.clouds = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud marut-theme">
          <div class="hud-header">
            <h2>⚡ Maruts' Tempest Surge</h2>
            <p>Move mouse to guide the lightning rider through the clouds!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="storm-field" id="stormField">
              <div class="rider" id="rider">⚡</div>
            </div>
            <div class="storm-score">Power: <span id="mScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startTempestBtn">Ride the Storm</button>
            <button class="vn-btn-skip" onclick="Mandala5Games.marutsTempest.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const field = document.getElementById('stormField');
            field.onmousemove = (e) => {
                const rect = field.getBoundingClientRect();
                this.playerX = ((e.clientX - rect.left) / rect.width) * 100;
                document.getElementById('rider').style.left = this.playerX + '%';
            };

            document.getElementById('startTempestBtn').onclick = () => this.ride();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        ride() {
            document.getElementById('startTempestBtn').style.display = 'none';
            this.isPlaying = true;
            setInterval(() => this.spawnCloud(), 400); // Fast
            requestAnimationFrame(() => this.update());
        },

        spawnCloud() {
            if (!this.isPlaying) return;
            const c = document.createElement('div');
            c.className = 'thunder-node';
            c.style.left = (Math.random() * 90 + 5) + '%';
            c.style.top = '-10%';
            document.getElementById('stormField').appendChild(c);
            this.clouds.push({ el: c, y: -10, touched: false });
        },

        update() {
            if (!this.isPlaying) return;

            this.clouds.forEach((c, i) => {
                c.y += 2; // Falling speed
                c.el.style.top = c.y + '%';

                // Collision
                if (c.y > 80 && c.y < 90 && !c.touched) {
                    const cloudLeft = parseFloat(c.el.style.left);
                    if (Math.abs(this.playerX - cloudLeft) < 10) {
                        c.touched = true;
                        c.el.classList.add('zap');
                        this.score += 50;
                        document.getElementById('mScore').textContent = this.score;
                        document.getElementById('rider').classList.add('flash');
                        setTimeout(() => document.getElementById('rider').classList.remove('flash'), 100);
                    }
                }

                if (c.y > 105) {
                    c.el.remove();
                    this.clouds.splice(i, 1);
                }
            });

            if (this.score >= 1500) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">⚡</div>
        <div class="victory-text">Storm Mastered!</div>
        <div class="verse-quote">"Shaking the mountains, tearing through the forests!"</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.marutsTempest.close()">Summon Horde</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 2: Mitra-Varuna's Cosmic Scales (Balance)
    // Balance orbs on scales
    // ============================================
    cosmicScales: {
        container: null,
        leftWeight: 0,
        rightWeight: 0,
        target: 50, // Balance point
        isPlaying: false,

        start() {
            this.leftWeight = 30; // Random start
            this.rightWeight = 70;

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud mitra-theme">
          <div class="hud-header">
            <h2>⚖️ Mitra-Varuna's Cosmic Scales</h2>
            <p>Click the pans to add Harmony Orbs and equalize the weight!</p>
          </div>
          <div class="hud-content">
            <div class="scales-container">
              <div class="scale-beam" id="beam"></div>
              <div class="scale-pan left" id="panLeft" onclick="Mandala5Games.cosmicScales.add('left')">
                <div class="pan-content" id="contentLeft"></div>
              </div>
              <div class="scale-pan right" id="panRight" onclick="Mandala5Games.cosmicScales.add('right')">
                 <div class="pan-content" id="contentRight"></div>
              </div>
            </div>
            <div class="balance-status" id="balanceMsg">Imbalanced</div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala5Games.cosmicScales.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.updateVisuals();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        add(side) {
            if (side === 'left') this.leftWeight += 5;
            else this.rightWeight += 5;

            // Add orb visual
            const orb = document.createElement('div');
            orb.className = 'harmony-orb';
            document.getElementById(side === 'left' ? 'contentLeft' : 'contentRight').appendChild(orb);

            this.updateVisuals();
            this.checkBalance();
        },

        updateVisuals() {
            const diff = this.rightWeight - this.leftWeight;
            const angle = Math.max(-20, Math.min(20, diff / 2));
            document.getElementById('beam').style.transform = `rotate(${angle}deg)`;

            // Update pans vertical pos based on rotation approx
            document.getElementById('panLeft').style.transform = `translateY(${-angle * 2}px)`;
            document.getElementById('panRight').style.transform = `translateY(${angle * 2}px)`;
        },

        checkBalance() {
            const diff = Math.abs(this.leftWeight - this.rightWeight);
            if (diff <= 5 && this.leftWeight > 40) { // Require some weight, close match
                document.getElementById('balanceMsg').textContent = "Perfect Harmony";
                document.getElementById('balanceMsg').style.color = "#00ff00";
                setTimeout(() => this.complete(), 800);
            } else {
                document.getElementById('balanceMsg').textContent = "Imbalanced";
                document.getElementById('balanceMsg').style.color = "#ff4444";
            }
        },

        complete() {
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">⚖️</div>
        <div class="victory-text">Rta Established!</div>
        <div class="verse-quote">"True to Law, born of Law, strengtheners of Law."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.cosmicScales.close()">Enforce Justice</button>
      `;
        },

        close() {
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 3: Atri's Eclipse Guardian (Bullet Hell)
    // Dodge shadows, shoot light
    // ============================================
    eclipseGuardian: {
        container: null,
        isPlaying: false,
        playerX: 50,
        playerY: 80,
        bullets: [],
        enemies: [],
        score: 0,

        start() {
            this.score = 0;
            this.isPlaying = false;
            this.playerX = 50;
            this.playerY = 80;
            this.bullets = [];
            this.enemies = [];

            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud atri-theme">
          <div class="hud-header">
            <h2>🌑 Atri's Eclipse Guardian</h2>
            <p>WASD to Move, Click to Shoot Solar Flares!</p>
          </div>
          <div class="hud-content no-padding">
            <div class="eclipse-void" id="voidField">
              <div class="guardian-ship" id="guardian">☸️</div>
            </div>
            <div class="void-score">Demons Banished: <span id="eScore">0</span></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn" id="startEclipseBtn">Defend Sun</button>
            <button class="vn-btn-skip" onclick="Mandala5Games.eclipseGuardian.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            document.getElementById('startEclipseBtn').onclick = () => this.battle();

            document.addEventListener('keydown', (e) => this.input(e));
            this.container.onmousedown = () => this.shoot();

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        battle() {
            document.getElementById('startEclipseBtn').style.display = 'none';
            this.isPlaying = true;
            setInterval(() => this.spawnEnemy(), 1000);
            requestAnimationFrame(() => this.update());
        },

        input(e) {
            if (!this.isPlaying) return;
            const speed = 5;
            if (e.key === 'a' || e.key === 'ArrowLeft') this.playerX -= speed;
            if (e.key === 'd' || e.key === 'ArrowRight') this.playerX += speed;
            if (e.key === 'w' || e.key === 'ArrowUp') this.playerY -= speed;
            if (e.key === 's' || e.key === 'ArrowDown') this.playerY += speed;

            this.playerX = Math.max(5, Math.min(95, this.playerX));
            this.playerY = Math.max(5, Math.min(95, this.playerY));
            this.updatePlayer();
        },

        updatePlayer() {
            const g = document.getElementById('guardian');
            if (g) {
                g.style.left = this.playerX + '%';
                g.style.top = this.playerY + '%';
            }
        },

        shoot() {
            if (!this.isPlaying) return;
            const b = document.createElement('div');
            b.className = 'solar-flare';
            b.style.left = this.playerX + '%';
            b.style.top = this.playerY + '%';
            document.getElementById('voidField').appendChild(b);
            this.bullets.push({ el: b, x: this.playerX, y: this.playerY });
        },

        spawnEnemy() {
            if (!this.isPlaying) return;
            const e = document.createElement('div');
            e.className = 'swarbhanu-shadow';
            e.style.left = Math.random() * 90 + 5 + '%';
            e.style.top = '0%';
            document.getElementById('voidField').appendChild(e);
            this.enemies.push({ el: e, x: parseFloat(e.style.left), y: 0 });
        },

        update() {
            if (!this.isPlaying) return;

            // Bullets
            this.bullets.forEach((b, i) => {
                b.y -= 2;
                b.el.style.top = b.y + '%';
                if (b.y < -5) { b.el.remove(); this.bullets.splice(i, 1); }
            });

            // Enemies
            this.enemies.forEach((e, i) => {
                e.y += 0.8;
                e.el.style.top = e.y + '%';

                // Hit check
                this.bullets.forEach((b, bi) => {
                    if (Math.abs(b.x - e.x) < 5 && Math.abs(b.y - e.y) < 5) {
                        e.el.remove();
                        b.el.remove();
                        this.enemies.splice(i, 1);
                        this.bullets.splice(bi, 1);
                        this.score++;
                        document.getElementById('eScore').textContent = this.score;
                    }
                });

                if (e.y > 105) { e.el.remove(); this.enemies.splice(i, 1); }
            });

            if (this.score >= 10) this.complete();
            else requestAnimationFrame(() => this.update());
        },

        complete() {
            this.isPlaying = false;
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌑</div>
        <div class="victory-text">Sun Restored!</div>
        <div class="verse-quote">"Atri found the Sun whom Svarbhanu had pierced with darkness."</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.eclipseGuardian.close()">Recall Light</button>
      `;
        },

        close() {
            this.isPlaying = false;
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 4: Savitr's Radiant Flare (Reaction)
    // Timed ascents, click rising orbs
    // ============================================
    savitrFlare: {
        container: null,
        score: 0,

        start() {
            this.score = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud savitr-theme">
          <div class="hud-header">
            <h2>☀️ Savitr's Radiant Flare</h2>
            <p>Click the Rising Suns before they fade!</p>
          </div>
          <div class="hud-content">
            <div class="sky-ascent" id="flareSky"></div>
            <div class="flare-score">Light: <span id="sScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala5Games.savitrFlare.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            this.spawnSunLoop = setInterval(() => this.spawnSun(), 600);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnSun() {
            const sun = document.createElement('div');
            sun.className = 'rising-sun';
            sun.style.left = (Math.random() * 80 + 10) + '%';
            sun.style.bottom = '-50px';

            // Random lifespan/speed
            const duration = Math.random() * 2 + 1; // 1-3s
            sun.style.transition = `bottom ${duration}s linear, opacity ${duration}s ease-in`;

            sun.onmousedown = () => {
                this.score += 10;
                document.getElementById('sScore').textContent = this.score;
                sun.className = 'rising-sun burst';
                setTimeout(() => sun.remove(), 200);
                if (this.score >= 100) this.complete();
            };

            document.getElementById('flareSky').appendChild(sun);

            // Animate up
            setTimeout(() => {
                sun.style.bottom = '100%';
                sun.style.opacity = '0';
            }, 50);

            // Cleanup
            setTimeout(() => { if (sun.parentNode) sun.remove(); }, duration * 1000);
        },

        complete() {
            clearInterval(this.spawnSunLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">☀️</div>
        <div class="victory-text">Path Illuminated!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.savitrFlare.close()">Impulse Granted</button>
      `;
        },

        close() {
            clearInterval(this.spawnSunLoop);
            if (this.container) this.container.remove();
        }
    },

    // ============================================
    // GAME 5: Ashvins' Veil Piercers (Duo Probe)
    // Two probes, must sync arrival? Or simple target shot
    // Design: Shoot two probes to hit moving targets simultaneously
    // ============================================
    veilPiercer: {
        container: null,
        score: 0,
        targets: [],

        start() {
            this.score = 0;
            this.container = document.createElement('div');
            this.container.id = 'vn-game-layer';
            this.container.innerHTML = `
        <div class="vn-game-hud ashvin-theme">
          <div class="hud-header">
            <h2>🌫️ Ashvins' Veil Piercers</h2>
            <p>Click to launch Twin Probes! Hit the mists!</p>
          </div>
          <div class="hud-content">
            <div class="mist-layer" id="mistLayer">
               <div class="probe-launcher" id="launcher">🚜</div>
            </div>
            <div class="mist-score">Treasures: <span id="vScore">0</span></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala5Games.veilPiercer.close()">Skip</button>
          </div>
        </div>
      `;
            document.body.appendChild(this.container);

            const layer = document.getElementById('mistLayer');
            layer.onclick = (e) => this.shoot(e);

            this.spawnMistLoop = setInterval(() => this.spawnMist(), 1000);

            if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
        },

        spawnMist() {
            const mist = document.createElement('div');
            mist.className = 'mist-blob';
            mist.style.left = (Math.random() * 90) + '%';
            mist.style.top = (Math.random() * 60) + '%';
            document.getElementById('mistLayer').appendChild(mist);

            // Move
            const dx = (Math.random() - 0.5) * 100;
            const dy = (Math.random() - 0.5) * 100;

            setTimeout(() => {
                mist.style.transform = `translate(${dx}px, ${dy}px)`;
                mist.style.opacity = 0.8;
            }, 50);

            setTimeout(() => { if (mist.parentNode) mist.remove(); }, 3000);
        },

        shoot(e) {
            const rect = document.getElementById('mistLayer').getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;

            // Create probes visual
            this.createProbe(clickX - 20, clickY);
            this.createProbe(clickX + 20, clickY);

            // Check hit
            const target = document.elementFromPoint(e.clientX, e.clientY);
            if (target && target.classList.contains('mist-blob')) {
                target.classList.add('revealed');
                target.textContent = '💎';
                this.score++;
                document.getElementById('vScore').textContent = this.score;
                if (this.score >= 5) this.complete();
            }
        },

        createProbe(x, y) {
            const p = document.createElement('div');
            p.className = 'light-probe';
            p.style.left = '50%';
            p.style.top = '100%';
            document.getElementById('mistLayer').appendChild(p);

            // Anim to click
            setTimeout(() => {
                p.style.left = x + 'px';
                p.style.top = y + 'px';
                p.style.opacity = 0;
            }, 10);

            setTimeout(() => p.remove(), 500);
        },

        complete() {
            clearInterval(this.spawnMistLoop);
            document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">💎</div>
        <div class="victory-text">Veil Pierced!</div>
      `;
            document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala5Games.veilPiercer.close()">Claim Treasure</button>
      `;
        },

        close() {
            clearInterval(this.spawnMistLoop);
            if (this.container) this.container.remove();
        }
    }
};
