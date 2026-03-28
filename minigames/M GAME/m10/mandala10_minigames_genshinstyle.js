/**
 * Mandala 10 Genshin-Style Mini-Games
 * Theme: Philosophical Cosmos Unveiled
 * Fixed HUD System - No Scrolling
 */

const Mandala10Games = {

  // ============================================
  // GAME 1: Purusha's Grand Sacrifice (Jigsaw/Puzzle)
  // Reassemble the cosmic man
  // ============================================
  purushaSacrifice: {
    container: null,
    pieces: [],
    slots: [],
    dragged: null,

    start() {
      this.container = document.createElement('div');
      this.container.id = 'vn-game-layer';
      this.container.innerHTML = `
        <div class="vn-game-hud purusha-theme">
          <div class="hud-header">
            <h2>🌌 Purusha's Grand Sacrifice</h2>
            <p>Drag the Essence Parts to reform the Cosmos!</p>
          </div>
          <div class="hud-content">
            <div class="cosmic-slots" id="slots">
               <div class="slot" data-part="head">Head (Heaven)</div>
               <div class="slot" data-part="eyes">Eyes (Sun)</div>
               <div class="slot" data-part="breath">Breath (Wind)</div>
               <div class="slot" data-part="feet">Feet (Earth)</div>
            </div>
            <div class="cosmic-pieces" id="pieces">
               <!-- Draggables -->
            </div>
            <div id="pMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
            <button class="vn-btn-skip" onclick="Mandala10Games.purushaSacrifice.close()">Skip</button>
          </div>
        </div>
      `;
      document.body.appendChild(this.container);

      this.initPieces();

      if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
    },

    initPieces() {
      const parts = [
        { id: 'head', icon: '🌌', label: 'Cosmic Head' },
        { id: 'eyes', icon: '☀️', label: 'Solar Eyes' },
        { id: 'breath', icon: '🌬️', label: 'Life Breath' },
        { id: 'feet', icon: '🌍', label: 'Earth Feet' }
      ];

      // Shuffle
      parts.sort(() => Math.random() - 0.5);

      const pContainer = document.getElementById('pieces');
      parts.forEach(p => {
        const d = document.createElement('div');
        d.className = 'essence-piece';
        d.draggable = true;
        d.textContent = p.icon;
        d.dataset.id = p.id;

        d.ondragstart = (e) => {
          this.dragged = d;
          e.dataTransfer.setData('text/plain', p.id);
        };

        pContainer.appendChild(d);
      });

      // Drop zones
      document.querySelectorAll('.slot').forEach(s => {
        s.ondragover = (e) => e.preventDefault();
        s.ondrop = (e) => this.drop(e, s);
      });
    },

    drop(e, slot) {
      e.preventDefault();
      const id = e.dataTransfer.getData('text/plain');
      if (id === slot.dataset.part) {
        slot.innerHTML = '';
        slot.appendChild(this.dragged);
        slot.classList.add('filled');
        this.dragged.draggable = false;
        this.checkWin();
      }
    },

    checkWin() {
      const filled = document.querySelectorAll('.slot.filled');
      if (filled.length === 4) {
        document.getElementById('pMsg').textContent = "Universe Reborn!";
        document.getElementById('pMsg').style.opacity = 1;
        setTimeout(() => this.complete(), 1000);
      }
    },

    complete() {
      document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🌌</div>
        <div class="victory-text">Cosmos Formed!</div>
        <div class="verse-quote">"From his mind the Moon was born, from his eye the Sun."</div>
      `;
      document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.purushaSacrifice.close()">Witness Creation</button>
      `;
    },

    close() {
      if (this.container) this.container.remove();
    }
  },

  // ============================================
  // GAME 2: Nasadiya Void Meditation (Explorer/Choice)
  // Probe the mist, choose paths
  // ============================================
  nasadiyaVoid: {
    container: null,
    isPlaying: false,
    depth: 0,

    start() {
      this.depth = 0;
      this.container = document.createElement('div');
      this.container.id = 'vn-game-layer';
      this.container.innerHTML = `
        <div class="vn-game-hud nasadiya-theme">
          <div class="hud-header">
            <h2>🌑 Nasadiya Void Meditation</h2>
            <p>Neither Being nor Non-Being... Probe the mystery.</p>
          </div>
          <div class="hud-content">
            <div class="void-mist" id="voidMist">
              <div class="void-spark" id="spark">✨</div>
            </div>
            <div class="void-text" id="vText">Darkness was hidden by darkness in the beginning...</div>
            <div class="void-options" id="vOptions">
               <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('desire')">Seek Desire</button>
               <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('heat')">Seek Tapas</button>
            </div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala10Games.nasadiyaVoid.close()">Skip</button>
          </div>
        </div>
      `;
      document.body.appendChild(this.container);
      this.isPlaying = true;
      if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
    },

    choose(path) {
      this.depth++;
      const spark = document.getElementById('spark');
      spark.style.transform = `scale(${1 + this.depth})`;
      spark.style.filter = `brightness(${100 + this.depth * 40}%)`;

      const txt = document.getElementById('vText');

      if (this.depth === 1) {
        txt.textContent = "That One breathed, windless, by its own impulse.";
        document.getElementById('vOptions').innerHTML = `
           <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('water')">Seek Water</button>
           <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.choose('mind')">Seek Mind</button>
        `;
      } else if (this.depth === 2) {
        txt.textContent = "Who really knows? Whence was it born?";
        document.getElementById('vOptions').innerHTML = `
           <button class="void-btn" onclick="Mandala10Games.nasadiyaVoid.complete()">Question the Gods</button>
        `;
      }
    },

    complete() {
      this.isPlaying = false;
      document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">❓</div>
        <div class="victory-text">Mystery Contemplated.</div>
        <div class="verse-quote">"He, the first origin... he knows it, or perhaps he does not know."</div>
      `;
      document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.nasadiyaVoid.close()">Awaken</button>
      `;
    },

    close() {
      this.isPlaying = false;
      if (this.container) this.container.remove();
    }
  },

  // ============================================
  // GAME 3: Nadistuti River Symphony (Music/Order)
  // Click rivers in order of flow/melody
  // ============================================
  nadistutiSymphony: {
    container: null,
    sequence: ['ganga', 'yamuna', 'sarasvati', 'sutudri'],
    current: 0,
    isPlaying: false,

    start() {
      this.current = 0;
      this.container = document.createElement('div');
      this.container.id = 'vn-game-layer';
      this.container.innerHTML = `
        <div class="vn-game-hud rivers-theme">
          <div class="hud-header">
            <h2>🌊 Nadistuti River Symphony</h2>
            <p>Invoke the Rivers in order: Ganga -> Yamuna -> Sarasvati -> Sutudri</p>
          </div>
          <div class="hud-content">
            <div class="river-map">
               <div class="river-node" data-id="ganga" onclick="Mandala10Games.nadistutiSymphony.click('ganga')">Ganga</div>
               <div class="river-node" data-id="sutudri" onclick="Mandala10Games.nadistutiSymphony.click('sutudri')">Sutudri</div>
               <div class="river-node" data-id="yamuna" onclick="Mandala10Games.nadistutiSymphony.click('yamuna')">Yamuna</div>
               <div class="river-node" data-id="sarasvati" onclick="Mandala10Games.nadistutiSymphony.click('sarasvati')">Sarasvati</div>
            </div>
            <div id="rMsg" class="feedback-text"></div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala10Games.nadistutiSymphony.close()">Skip</button>
          </div>
        </div>
      `;
      document.body.appendChild(this.container);
      this.isPlaying = true;
      if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
    },

    click(id) {
      if (!this.isPlaying) return;

      if (id === this.sequence[this.current]) {
        // Correct
        const el = document.querySelector(`.river-node[data-id="${id}"]`);
        el.classList.add('active');
        this.current++;

        if (this.current >= this.sequence.length) this.complete();
      } else {
        // Wrong
        document.getElementById('rMsg').textContent = "Flow Disrupted!";
        document.getElementById('rMsg').style.opacity = 1;
        setTimeout(() => document.getElementById('rMsg').style.opacity = 0, 500);

        // Reset
        this.current = 0;
        document.querySelectorAll('.river-node').forEach(n => n.classList.remove('active'));
      }
    },

    complete() {
      this.isPlaying = false;
      document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🏞️</div>
        <div class="victory-text">Symphony Flows!</div>
      `;
      document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.nadistutiSymphony.close()">Bless Land</button>
      `;
    },

    close() {
      this.isPlaying = false;
      if (this.container) this.container.remove();
    }
  },

  // ============================================
  // GAME 4: Celestial Veil Union (Memory/Match)
  // Match star patterns
  // ============================================
  celestialVeil: {
    container: null,
    isPlaying: false,
    selected: null,
    matches: 0,

    start() {
      this.matches = 0;
      this.selected = null;
      this.container = document.createElement('div');
      this.container.id = 'vn-game-layer';
      this.container.innerHTML = `
        <div class="vn-game-hud wedding-theme">
          <div class="hud-header">
            <h2>💍 Celestial Veil Union</h2>
            <p>Match the Bride's Veil stars to the Groom's constellations.</p>
          </div>
          <div class="hud-content">
            <div class="star-grid">
               <!-- 3 pairs -->
               <div class="star-card" data-pair="1" onclick="Mandala10Games.celestialVeil.pick(this)">⭐</div>
               <div class="star-card" data-pair="2" onclick="Mandala10Games.celestialVeil.pick(this)">🌙</div>
               <div class="star-card" data-pair="3" onclick="Mandala10Games.celestialVeil.pick(this)">☀️</div>
               <div class="star-card" data-pair="1" onclick="Mandala10Games.celestialVeil.pick(this)">⭐</div>
               <div class="star-card" data-pair="3" onclick="Mandala10Games.celestialVeil.pick(this)">☀️</div>
               <div class="star-card" data-pair="2" onclick="Mandala10Games.celestialVeil.pick(this)">🌙</div>
            </div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn-skip" onclick="Mandala10Games.celestialVeil.close()">Skip</button>
          </div>
        </div>
      `;
      document.body.appendChild(this.container);
      this.isPlaying = true;
      if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
    },

    pick(el) {
      if (el.classList.contains('matched') || el === this.selected || !el.classList.contains('face-down')) return;

      // Reveal card
      el.classList.remove('face-down');
      el.textContent = el.dataset.icon;
      el.classList.add('revealed');

      if (!this.selected) {
        this.selected = el;
      } else {
        // Check match
        if (this.selected.dataset.pair === el.dataset.pair) {
          this.selected.classList.add('matched');
          el.classList.add('matched');
          this.matches++;
          this.selected = null;
          if (this.matches >= 4) setTimeout(() => this.complete(), 500);
        } else {
          // Mismatch — flip back
          const prev = this.selected;
          this.selected = null;
          setTimeout(() => {
            prev.classList.remove('revealed');
            prev.classList.add('face-down');
            prev.textContent = '?';
            el.classList.remove('revealed');
            el.classList.add('face-down');
            el.textContent = '?';
          }, 600);
        }
      }
    },

    complete() {
      this.isPlaying = false;
      document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">💍</div>
        <div class="victory-text">Union Blessed!</div>
      `;
      document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.celestialVeil.close()">Join Hands</button>
      `;
    },

    close() {
      this.isPlaying = false;
      if (this.container) this.container.remove();
    }
  },

  // ============================================
  // GAME 5: Yama's Ferry Passage (Rhythm/Timing)
  // Row boat across abyss
  // ============================================
  yamaFerry: {
    container: null,
    dist: 0,
    isPlaying: false,

    start() {
      this.dist = 0;
      this.container = document.createElement('div');
      this.container.id = 'vn-game-layer';
      this.container.innerHTML = `
        <div class="vn-game-hud yama-theme">
          <div class="hud-header">
            <h2>🛶 Yama's Ferry Passage</h2>
            <p>Click ROW when the Oar is deep in the water (Green zone)!</p>
          </div>
          <div class="hud-content">
             <div class="abyss-water">
               <div class="ferry" id="ferry">🛶</div>
               <div class="oar-meter">
                 <div class="oar-marker" id="marker"></div>
                 <div class="oar-target"></div>
               </div>
             </div>
             <div class="ferry-status">Distance: <span id="yDist">0</span>%</div>
          </div>
          <div class="hud-controls">
             <button class="vn-btn" id="rowBtn" onclick="Mandala10Games.yamaFerry.row()">ROW!</button>
          </div>
        </div>
      `;
      document.body.appendChild(this.container);
      this.isPlaying = true;

      // Marker anim loop
      this.markerPos = 0;
      this.dir = 1;
      this.animLoop = setInterval(() => {
        this.markerPos += 2 * this.dir;
        if (this.markerPos > 95) this.dir = -1;
        if (this.markerPos < 5) this.dir = 1;
        document.getElementById('marker').style.top = this.markerPos + '%';
      }, 20);

      if (typeof MandalaHUD !== 'undefined') MandalaHUD.fitToScreen();
    },

    row() {
      if (!this.isPlaying) return;
      // Target is approx 70-90% (deep water)
      if (this.markerPos > 70 && this.markerPos < 90) {
        this.dist += 20;
        document.getElementById('yDist').textContent = this.dist;

        // Move boat
        document.getElementById('ferry').style.left = this.dist + '%';

        if (this.dist >= 100) this.complete();
      } else {
        // Miss
        document.getElementById('ferry').classList.add('shake');
        setTimeout(() => document.getElementById('ferry').classList.remove('shake'), 200);
      }
    },

    complete() {
      this.isPlaying = false;
      clearInterval(this.animLoop);
      document.querySelector('.hud-content').innerHTML = `
        <div class="victory-icon">🛶</div>
        <div class="victory-text">Ancestors Reached!</div>
        <div class="verse-quote">"Go forth, go forth upon the ancient paths."</div>
      `;
      document.querySelector('.hud-controls').innerHTML = `
        <button class="vn-btn" onclick="Mandala10Games.yamaFerry.close()">Enter Afterlife</button>
      `;
    },

    close() {
      clearInterval(this.animLoop);
      if (this.container) this.container.remove();
    }
  }
};
