/* ========================================
   DIVINE MANTRA VIEWER - RIGVEDA
   App Logic & Gesture Handling
   ALL HYMNS & STANZAS VIEWABLE
   ======================================== */

// ==========================================
// CONFIGURATION & STATE
// ==========================================

const MANDALA_CONFIG = {
    1: { color: '#FF6B35', rishi: 'Madhucchandas', icon: '🔥', deityIcon: '🔥' },
    2: { color: '#4ECDC4', rishi: 'Gritsamada', icon: '💧', deityIcon: '💧' },
    3: { color: '#9B59B6', rishi: 'Vishwamitra', icon: '👁️', deityIcon: '⚡' },
    4: { color: '#F39C12', rishi: 'Vamadeva', icon: '☀️', deityIcon: '☀️' },
    5: { color: '#3498DB', rishi: 'Atri', icon: '🌙', deityIcon: '🌙' },
    6: { color: '#E74C3C', rishi: 'Bharadvaja', icon: '⚔️', deityIcon: '⚔️' },
    7: { color: '#2ECC71', rishi: 'Vasishtha', icon: '🌿', deityIcon: '🌿' },
    8: { color: '#16A085', rishi: 'Kanva', icon: '🎵', deityIcon: '🎵' },
    9: { color: '#8E44AD', rishi: 'Angirasa', icon: '🍷', deityIcon: '🍷' },
    10: { color: '#D4AF37', rishi: 'Various Seers', icon: '✨', deityIcon: '✨' }
};

// Deity icons based on their nature
const DEITY_ICONS = {
    'agni': '🔥',
    'indra': '⚡',
    'soma': '🍷',
    'vayu': '💨',
    'varuna': '🌊',
    'mitra': '🤝',
    'surya': '☀️',
    'ushas': '🌅',
    'savitar': '🌟',
    'vishnu': '👣',
    'rudra': '🏔️',
    'maruts': '🌪️',
    'ashvins': '🐎',
    'sarasvati': '📚',
    'pushan': '🛤️',
    'brihaspati': '📿',
    'vishvedevas': '🕉️',
    'dyaus': '🌌',
    'prithivi': '🌍',
    'apas': '💧',
    'rbhus': '🛠️',
    'heaven': '🌌',
    'earth': '🌍',
    'dawn': '🌅',
    'night': '🌙',
    'default': '🕉️'
};

// Sanskrit numerals
const SANSKRIT_NUMERALS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'];

// App State
const state = {
    currentMandala: null,
    currentHymnIndex: 0,
    currentStanzaIndex: 0,
    currentTextMode: 'sanskrit', // 'sanskrit', 'roman', 'english'
    hymns: [],
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    totalStanzasInMandala: 0,
    // Settings
    textSize: 'medium',
    autoAdvance: false,
    autoAdvanceSpeed: 5000,
    autoAdvanceTimer: null,
    particlesEnabled: true,
    elementTheme: 'auto',
    favorites: []
};

// ==========================================
// DOM ELEMENTS
// ==========================================

const elements = {
    portalHome: document.getElementById('portalHome'),
    portalGrid: document.getElementById('portalGrid'),
    mandalaViewer: document.getElementById('mandalaViewer'),
    backBtn: document.getElementById('backBtn'),
    rishiPortrait: document.getElementById('rishiPortrait'),
    rishiName: document.getElementById('rishiName'),
    deityCarousel: document.getElementById('deityCarousel'),
    carouselDots: document.getElementById('carouselDots'),
    mantraSection: document.getElementById('mantraSection'),
    mantraSanskrit: document.getElementById('mantraSanskrit'),
    mantraRoman: document.getElementById('mantraRoman'),
    mantraEnglish: document.getElementById('mantraEnglish'),
    mantraContainer: document.getElementById('mantraContainer'),
    languageSelector: document.getElementById('languageSelector'),
    stanzaIndicator: document.getElementById('stanzaIndicator'),
    auraBackground: document.getElementById('auraBackground'),
    particles: document.getElementById('particles'),
    malaNodes: document.getElementById('malaNodes'),
    malaInfo: document.getElementById('malaInfo'),
    // Settings elements
    settingsBtn: document.getElementById('settingsBtn'),
    settingsPanel: document.getElementById('settingsPanel'),
    settingsOverlay: document.getElementById('settingsOverlay'),
    closeSettingsBtn: document.getElementById('closeSettingsBtn'),
    archiveBtn: document.getElementById('archiveBtn'),
    archiveCount: document.getElementById('archiveCount'),
    // Graph elements
    graphBtn: document.getElementById('graphBtn'),
    graphPanel: document.getElementById('graphPanel'),
    graphOverlay: document.getElementById('graphOverlay'),
    closeGraphBtn: document.getElementById('closeGraphBtn'),
    graphMatrix: document.getElementById('graphMatrix'),
    graphInfo: document.getElementById('graphInfo'),
    mandalaFilter: document.getElementById('mandalaFilter'),
    // Character panel elements
    characterBtn: document.getElementById('characterBtn'),
    characterPanel: document.getElementById('characterPanel'),
    characterOverlay: document.getElementById('characterOverlay'),
    closeCharacterBtn: document.getElementById('closeCharacterBtn'),
    characterGrid: document.getElementById('characterGrid'),
    charIcon: document.getElementById('charIcon'),
    charPortrait: document.getElementById('charPortrait'),
    charName: document.getElementById('charName'),
    charTitle: document.getElementById('charTitle'),
    charStars: document.getElementById('charStars'),
    charElementBg: document.getElementById('charElementBg'),
    statHymns: document.getElementById('statHymns'),
    statStanzas: document.getElementById('statStanzas'),
    statMandalas: document.getElementById('statMandalas'),
    charDescription: document.getElementById('charDescription'),
    cheatsheetContent: document.getElementById('cheatsheetContent'),
    viewHymnsBtn: document.getElementById('viewHymnsBtn'),
    quoteText: document.getElementById('quoteText'),
    dialogueText: document.getElementById('dialogueText'),
    storyText: document.getElementById('storyText')
};

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initPortals();
    initParticles();
    initEventListeners();
    initSettings();
    initGraph();
    initCharacterPanel();
    loadSettings();
    
    // Initialize Stanza System for deep-dive content
    if (window.initStanzaSystem) {
        window.initStanzaSystem();
    }
});

function initPortals() {
    elements.portalGrid.innerHTML = '';

    for (let i = 1; i <= 10; i++) {
        const portal = document.createElement('div');
        portal.className = 'portal';
        portal.setAttribute('data-mandala', i);
        portal.innerHTML = `<span class="portal-number">${SANSKRIT_NUMERALS[i]}</span>`;
        portal.addEventListener('click', () => openMandala(i));
        portal.addEventListener('touchend', (e) => {
            e.preventDefault();
            openMandala(i);
        });
        elements.portalGrid.appendChild(portal);
    }
}

function initParticles() {
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${6 + Math.random() * 4}s`;
        elements.particles.appendChild(particle);
    }
}

function initEventListeners() {
    // Back button
    elements.backBtn.addEventListener('click', goHome);

    // Language selector buttons
    elements.languageSelector.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-mode');
            setTextMode(mode);
        });
    });

    // Mantra tap to cycle text modes
    elements.mantraContainer.addEventListener('click', cycleTextMode);

    // Arrow navigation
    document.querySelectorAll('.arrow').forEach(arrow => {
        if (arrow.classList.contains('left')) {
            arrow.addEventListener('click', () => navigateStanza(-1));
        } else {
            arrow.addEventListener('click', () => navigateStanza(1));
        }
    });

    // Swipe gestures on mantra
    initMantraSwipe();

    // Carousel drag
    initCarouselDrag();

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
}

// ==========================================
// PORTAL & NAVIGATION
// ==========================================

function openMandala(mandalaNum) {
    if (!window.RIGVEDA_DATA || !window.RIGVEDA_DATA[mandalaNum - 1]) {
        console.error('Rigveda data not found for Mandala', mandalaNum);
        return;
    }

    const mandala = window.RIGVEDA_DATA[mandalaNum - 1];
    state.currentMandala = mandalaNum;
    state.hymns = mandala.hymns || [];
    state.currentHymnIndex = 0;
    state.currentStanzaIndex = 0;

    // Calculate total stanzas in mandala
    state.totalStanzasInMandala = state.hymns.reduce((sum, h) => sum + (h.stanzas ? h.stanzas.length : 0), 0);

    // Update UI
    updateAuraColor(MANDALA_CONFIG[mandalaNum].color);
    updateRishi(mandalaNum);
    renderMalaNodes(); // String & Node navigation
    renderHymnCards();
    updateMantra();

    // Show viewer
    elements.portalHome.classList.add('hidden');
    elements.mandalaViewer.classList.add('active');
}

function goHome() {
    elements.mandalaViewer.classList.remove('active');
    elements.portalHome.classList.remove('hidden');
    state.currentMandala = null;
    updateAuraColor(MANDALA_CONFIG[1].color);
}

function getDeityIcon(deityName) {
    if (!deityName) return DEITY_ICONS.default;
    const lower = deityName.toLowerCase();

    for (const [key, icon] of Object.entries(DEITY_ICONS)) {
        if (lower.includes(key)) {
            return icon;
        }
    }

    return DEITY_ICONS.default;
}

// ==========================================
// AURA & VISUAL EFFECTS
// ==========================================

function updateAuraColor(color) {
    document.documentElement.style.setProperty('--active-aura', color);

    // Update background gradient
    elements.auraBackground.style.background = `
        radial-gradient(ellipse at 50% 0%, 
            ${hexToRgba(color, 0.2)} 0%, 
            transparent 50%),
        radial-gradient(ellipse at 80% 80%, 
            ${hexToRgba(color, 0.15)} 0%, 
            transparent 40%),
        radial-gradient(ellipse at 20% 60%, 
            ${hexToRgba(color, 0.1)} 0%, 
            transparent 30%),
        #0a0a12
    `;
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ==========================================
// MALA (STRING & NODE) NAVIGATION
// ==========================================

function renderMalaNodes() {
    if (!elements.malaNodes) return;

    elements.malaNodes.innerHTML = '';

    // Limit nodes for performance (show max 40 nodes with spacing)
    const maxNodes = 40;
    const totalHymns = state.hymns.length;
    const step = Math.max(1, Math.ceil(totalHymns / maxNodes));

    for (let i = 0; i < totalHymns; i += step) {
        const node = document.createElement('div');
        node.className = 'mala-node';
        node.setAttribute('data-hymn', i);

        // Add tooltip on hover
        const hymn = state.hymns[i];
        node.title = `Hymn ${i + 1}: ${hymn.dev || 'Unknown'}`;

        node.addEventListener('click', () => {
            selectHymn(i);
            updateMalaNodes();
        });

        elements.malaNodes.appendChild(node);
    }

    updateMalaNodes();
}

function updateMalaNodes() {
    if (!elements.malaNodes || !elements.malaInfo) return;

    const nodes = elements.malaNodes.querySelectorAll('.mala-node');
    const totalHymns = state.hymns.length;
    const step = Math.max(1, Math.ceil(totalHymns / 40));

    nodes.forEach((node, index) => {
        const hymnIndex = parseInt(node.getAttribute('data-hymn'));

        // Find if current hymn matches this node (considering step)
        const isActive = state.currentHymnIndex >= hymnIndex &&
            state.currentHymnIndex < hymnIndex + step;
        const isPassed = hymnIndex < state.currentHymnIndex;

        node.classList.toggle('active', isActive);
        node.classList.toggle('passed', isPassed && !isActive);

        // Scroll active node into view
        if (isActive) {
            node.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    });

    // Update info display
    const hymn = state.hymns[state.currentHymnIndex];
    if (hymn) {
        const hymnSpan = elements.malaInfo.querySelector('.mala-hymn');
        const deitySpan = elements.malaInfo.querySelector('.mala-deity');

        if (hymnSpan) hymnSpan.textContent = `Hymn ${state.currentHymnIndex + 1}`;
        if (deitySpan) deitySpan.textContent = hymn.dev || 'Unknown';
    }
}

// ==========================================
// ṚṢṢI SECTION
// ==========================================

function updateRishi(mandalaNum) {
    const config = MANDALA_CONFIG[mandalaNum];
    elements.rishiPortrait.querySelector('.rishi-icon').textContent = config.icon;
    elements.rishiName.textContent = config.rishi;
}

// ==========================================
// HYMN CARDS CAROUSEL (ALL HYMNS)
// ==========================================

function renderHymnCards() {
    elements.deityCarousel.innerHTML = '';
    elements.carouselDots.innerHTML = '';

    // Create a card for EACH hymn
    state.hymns.forEach((hymn, index) => {
        const card = document.createElement('div');
        card.className = 'deity-card' + (index === 0 ? ' active' : '');
        card.style.setProperty('--deity-color', MANDALA_CONFIG[state.currentMandala].color);

        const deityIcon = getDeityIcon(hymn.dev);
        const hymnNum = index + 1;

        card.innerHTML = `
            <span class="hymn-number">${hymnNum}</span>
            <span class="deity-icon">${deityIcon}</span>
            <span class="deity-name">${truncateText(hymn.dev || 'Unknown', 12)}</span>
        `;
        card.addEventListener('click', () => selectHymn(index));
        elements.deityCarousel.appendChild(card);
    });

    // Create mini dots (limited for performance)
    const dotsToShow = Math.min(state.hymns.length, 20);
    const step = Math.ceil(state.hymns.length / dotsToShow);

    for (let i = 0; i < state.hymns.length; i += step) {
        const dot = document.createElement('span');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('data-hymn', i);
        dot.addEventListener('click', () => selectHymn(i));
        elements.carouselDots.appendChild(dot);
    }

    // Select first hymn
    if (state.hymns.length > 0) {
        selectHymn(0);
    }
}

function truncateText(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 1) + '…';
}

function selectHymn(hymnIndex) {
    if (hymnIndex < 0 || hymnIndex >= state.hymns.length) return;

    state.currentHymnIndex = hymnIndex;
    state.currentStanzaIndex = 0;

    // Update active states on cards
    elements.deityCarousel.querySelectorAll('.deity-card').forEach((card, i) => {
        card.classList.toggle('active', i === hymnIndex);
    });

    // Update dots (find nearest dot)
    const dots = elements.carouselDots.querySelectorAll('.dot');
    dots.forEach(dot => {
        const dotHymn = parseInt(dot.getAttribute('data-hymn'));
        const isActive = dotHymn <= hymnIndex &&
            (dotHymn + Math.ceil(state.hymns.length / dots.length) > hymnIndex || dotHymn === Math.max(...Array.from(dots).map(d => parseInt(d.getAttribute('data-hymn')))));
        dot.classList.toggle('active', hymnIndex === dotHymn);
    });

    // Scroll card into view
    const activeCard = elements.deityCarousel.children[hymnIndex];
    if (activeCard) {
        activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    // Update Rishi based on hymn group
    updateRishiFromHymn(hymnIndex);

    // Update mantra
    updateMantra();

    // Update mala bead navigation
    updateMalaNodes();

    // Animate aura
    pulseAura();
}

function updateRishiFromHymn(hymnIndex) {
    const hymn = state.hymns[hymnIndex];
    if (hymn && hymn.hymn_gp) {
        // Extract Rishi name from hymn group (e.g., "Hymns of Madhucchandas")
        const match = hymn.hymn_gp.match(/Hymns of (.+)/i);
        if (match) {
            elements.rishiName.textContent = match[1];
        } else {
            elements.rishiName.textContent = hymn.hymn_gp;
        }
    }
}

function pulseAura() {
    elements.auraBackground.style.transition = 'none';
    elements.auraBackground.style.opacity = '1.2';

    requestAnimationFrame(() => {
        elements.auraBackground.style.transition = 'opacity 0.5s ease';
        elements.auraBackground.style.opacity = '1';
    });
}

function initCarouselDrag() {
    const carousel = elements.deityCarousel;

    carousel.addEventListener('mousedown', startDrag);
    carousel.addEventListener('touchstart', startDrag, { passive: true });

    carousel.addEventListener('mousemove', drag);
    carousel.addEventListener('touchmove', drag, { passive: true });

    carousel.addEventListener('mouseup', endDrag);
    carousel.addEventListener('mouseleave', endDrag);
    carousel.addEventListener('touchend', endDrag);
}

function startDrag(e) {
    state.isDragging = true;
    state.startX = e.pageX || e.touches[0].pageX;
    state.scrollLeft = elements.deityCarousel.scrollLeft;
}

function drag(e) {
    if (!state.isDragging) return;

    const x = e.pageX || (e.touches && e.touches[0].pageX);
    if (!x) return;

    const walk = (state.startX - x) * 1.5;
    elements.deityCarousel.scrollLeft = state.scrollLeft + walk;
}

function endDrag() {
    state.isDragging = false;
}

// ==========================================
// MANTRA DISPLAY
// ==========================================

function updateMantra() {
    const hymn = state.hymns[state.currentHymnIndex];
    if (!hymn || !hymn.stanzas) return;

    const stanza = hymn.stanzas[state.currentStanzaIndex];
    if (!stanza) return;

    // Update text content
    elements.mantraSanskrit.textContent = stanza.sans || '';
    elements.mantraRoman.textContent = stanza.rom || '';
    elements.mantraEnglish.textContent = stanza.eng || '';

    // Update stanza indicator with hymn info
    const indicator = elements.stanzaIndicator;
    const currentSpan = indicator.querySelector('.current-stanza');
    const totalSpan = indicator.querySelector('.total-stanzas');

    // Calculate global stanza position
    let globalStanza = 0;
    for (let i = 0; i < state.currentHymnIndex; i++) {
        globalStanza += state.hymns[i].stanzas ? state.hymns[i].stanzas.length : 0;
    }
    globalStanza += state.currentStanzaIndex + 1;

    // Show: Hymn X.Y / Stanza Z
    currentSpan.innerHTML = `<small>H${state.currentHymnIndex + 1}.</small>${state.currentStanzaIndex + 1}`;
    totalSpan.textContent = hymn.stanzas.length;

    // Set active text mode
    setTextMode(state.currentTextMode);
}

function setTextMode(mode) {
    state.currentTextMode = mode;

    // Update text visibility
    elements.mantraSanskrit.classList.toggle('active', mode === 'sanskrit');
    elements.mantraRoman.classList.toggle('active', mode === 'roman');
    elements.mantraEnglish.classList.toggle('active', mode === 'english');

    // Update language selector buttons
    elements.languageSelector.querySelectorAll('.lang-btn').forEach(btn => {
        const btnMode = btn.getAttribute('data-mode');
        btn.classList.toggle('active', btnMode === mode);
    });
}

function cycleTextMode() {
    const modes = ['sanskrit', 'roman', 'english'];
    const currentIndex = modes.indexOf(state.currentTextMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setTextMode(modes[nextIndex]);
}

function navigateStanza(direction) {
    const hymn = state.hymns[state.currentHymnIndex];
    if (!hymn || !hymn.stanzas) return;

    const newIndex = state.currentStanzaIndex + direction;

    if (newIndex >= 0 && newIndex < hymn.stanzas.length) {
        // Navigate within same hymn
        state.currentStanzaIndex = newIndex;
        updateMantra();
        animateMantraTransition(direction);
    } else if (newIndex >= hymn.stanzas.length) {
        // Move to next hymn
        navigateHymn(1);
    } else if (newIndex < 0) {
        // Move to previous hymn (last stanza)
        navigateHymn(-1, true);
    }
}

function navigateHymn(direction, goToLast = false) {
    const newHymnIndex = state.currentHymnIndex + direction;

    if (newHymnIndex >= 0 && newHymnIndex < state.hymns.length) {
        state.currentHymnIndex = newHymnIndex;
        const hymn = state.hymns[newHymnIndex];

        if (goToLast && hymn.stanzas) {
            state.currentStanzaIndex = hymn.stanzas.length - 1;
        } else {
            state.currentStanzaIndex = 0;
        }

        // Update hymn card active state
        elements.deityCarousel.querySelectorAll('.deity-card').forEach((card, i) => {
            card.classList.toggle('active', i === newHymnIndex);
        });

        // Scroll to active card
        const activeCard = elements.deityCarousel.children[newHymnIndex];
        if (activeCard) {
            activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }

        // Update Rishi display
        updateRishiFromHymn(newHymnIndex);

        updateMantra();
        updateMalaNodes(); // Update bead navigation
        animateMantraTransition(direction);
    }
}

function animateMantraTransition(direction) {
    const container = elements.mantraContainer;
    container.style.transition = 'none';
    container.style.transform = `translateX(${direction * 20}px)`;
    container.style.opacity = '0.5';

    requestAnimationFrame(() => {
        container.style.transition = 'all 0.3s ease';
        container.style.transform = 'translateX(0)';
        container.style.opacity = '1';
    });
}

// ==========================================
// SWIPE GESTURES
// ==========================================

function initMantraSwipe() {
    let touchStartX = 0;
    let touchStartY = 0;
    const section = elements.mantraSection;

    section.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    section.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;

        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;

        // Horizontal swipe for stanza navigation
        if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX > 0) {
                navigateStanza(-1); // Swipe right = previous
            } else {
                navigateStanza(1); // Swipe left = next
            }
        }

        // Vertical swipe for text mode
        if (Math.abs(deltaY) > 50 && Math.abs(deltaY) > Math.abs(deltaX)) {
            cycleTextMode();
        }
    });
}

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================

function handleKeyboard(e) {
    if (!elements.mandalaViewer.classList.contains('active')) return;

    switch (e.key) {
        case 'ArrowLeft':
            navigateStanza(-1);
            break;
        case 'ArrowRight':
            navigateStanza(1);
            break;
        case 'ArrowUp':
            navigateHymn(-1);
            e.preventDefault();
            break;
        case 'ArrowDown':
            navigateHymn(1);
            e.preventDefault();
            break;
        case 'Escape':
            goHome();
            break;
        case ' ':
            cycleTextMode();
            e.preventDefault();
            break;
        case 'Home':
            selectHymn(0);
            e.preventDefault();
            break;
        case 'End':
            selectHymn(state.hymns.length - 1);
            e.preventDefault();
            break;
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==========================================
// SETTINGS PANEL (GENSHIN STYLE)
// ==========================================

function initSettings() {
    // Open/Close settings
    if (elements.settingsBtn) {
        elements.settingsBtn.addEventListener('click', openSettings);
    }
    if (elements.closeSettingsBtn) {
        elements.closeSettingsBtn.addEventListener('click', closeSettings);
    }
    if (elements.settingsOverlay) {
        elements.settingsOverlay.addEventListener('click', closeSettings);
    }

    // Text size buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const size = btn.getAttribute('data-size');
            setTextSize(size);
        });
    });

    // Auto-advance toggle
    const autoPlayToggle = document.getElementById('autoPlayToggle');
    if (autoPlayToggle) {
        autoPlayToggle.addEventListener('change', (e) => {
            setAutoAdvance(e.target.checked);
        });
    }

    // Auto-advance speed
    const autoSpeedSlider = document.getElementById('autoSpeedSlider');
    if (autoSpeedSlider) {
        autoSpeedSlider.addEventListener('input', (e) => {
            const speed = parseInt(e.target.value);
            state.autoAdvanceSpeed = speed * 1000;
            document.getElementById('speedValue').textContent = `${speed}s`;
            saveSettings();
        });
    }

    // Particles toggle
    const particlesToggle = document.getElementById('particlesToggle');
    if (particlesToggle) {
        particlesToggle.addEventListener('change', (e) => {
            setParticles(e.target.checked);
        });
    }

    // Element theme buttons
    document.querySelectorAll('.element-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const element = btn.getAttribute('data-element');
            setElementTheme(element);
        });
    });

    // Archive button (favorites)
    if (elements.archiveBtn) {
        elements.archiveBtn.addEventListener('click', showFavorites);
    }
}

function openSettings() {
    if (elements.settingsPanel) {
        elements.settingsPanel.classList.add('active');
    }
}

function closeSettings() {
    if (elements.settingsPanel) {
        elements.settingsPanel.classList.remove('active');
    }
}

function setTextSize(size) {
    state.textSize = size;

    // Remove all size classes
    document.body.classList.remove('text-small', 'text-medium', 'text-large');

    // Add new size class
    if (size !== 'medium') {
        document.body.classList.add(`text-${size}`);
    }

    // Update buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-size') === size);
    });

    saveSettings();
}

function setAutoAdvance(enabled) {
    state.autoAdvance = enabled;

    // Update toggle label
    const toggleLabel = document.querySelector('#autoPlayToggle').closest('.setting-control').querySelector('.toggle-label');
    if (toggleLabel) {
        toggleLabel.textContent = enabled ? 'On' : 'Off';
    }

    // Show/hide speed setting
    const speedSetting = document.getElementById('autoSpeedSetting');
    if (speedSetting) {
        speedSetting.style.display = enabled ? 'flex' : 'none';
    }

    // Start or stop auto-advance
    if (enabled && elements.mandalaViewer.classList.contains('active')) {
        startAutoAdvance();
    } else {
        stopAutoAdvance();
    }

    saveSettings();
}

function startAutoAdvance() {
    stopAutoAdvance();
    if (state.autoAdvance) {
        state.autoAdvanceTimer = setInterval(() => {
            navigateStanza(1);
        }, state.autoAdvanceSpeed);
    }
}

function stopAutoAdvance() {
    if (state.autoAdvanceTimer) {
        clearInterval(state.autoAdvanceTimer);
        state.autoAdvanceTimer = null;
    }
}

function setParticles(enabled) {
    state.particlesEnabled = enabled;

    // Update toggle label
    const toggleLabel = document.querySelector('#particlesToggle').closest('.setting-control').querySelector('.toggle-label');
    if (toggleLabel) {
        toggleLabel.textContent = enabled ? 'On' : 'Off';
    }

    // Show/hide particles
    if (elements.particles) {
        elements.particles.style.display = enabled ? 'block' : 'none';
    }

    saveSettings();
}

const ELEMENT_COLORS = {
    auto: null,
    pyro: '#FF6B35',
    hydro: '#4ECDC4',
    anemo: '#74C69D',
    electro: '#9B59B6',
    dendro: '#2ECC71',
    geo: '#D4AF37',
    cryo: '#A8DADC'
};

function setElementTheme(element) {
    state.elementTheme = element;

    // Update buttons
    document.querySelectorAll('.element-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-element') === element);
    });

    // Apply theme if not auto
    if (element !== 'auto' && ELEMENT_COLORS[element]) {
        updateAuraColor(ELEMENT_COLORS[element]);
    } else if (state.currentMandala) {
        // Revert to mandala color
        updateAuraColor(MANDALA_CONFIG[state.currentMandala].color);
    }

    saveSettings();
}

function showFavorites() {
    // TODO: Implement favorites panel
    console.log('Favorites:', state.favorites);
    alert(`You have ${state.favorites.length} saved mantras. (Coming soon!)`);
}

function addToFavorites() {
    if (!state.currentMandala) return;

    const key = `${state.currentMandala}-${state.currentHymnIndex}-${state.currentStanzaIndex}`;
    if (!state.favorites.includes(key)) {
        state.favorites.push(key);
        updateFavoritesCount();
        saveSettings();
    }
}

function updateFavoritesCount() {
    if (elements.archiveCount) {
        elements.archiveCount.textContent = state.favorites.length;
    }
}

function saveSettings() {
    const settings = {
        textSize: state.textSize,
        autoAdvance: state.autoAdvance,
        autoAdvanceSpeed: state.autoAdvanceSpeed,
        particlesEnabled: state.particlesEnabled,
        elementTheme: state.elementTheme,
        favorites: state.favorites
    };
    localStorage.setItem('divineMantraSettings', JSON.stringify(settings));
}

function loadSettings() {
    const saved = localStorage.getItem('divineMantraSettings');
    if (saved) {
        try {
            const settings = JSON.parse(saved);

            // Apply settings
            if (settings.textSize) setTextSize(settings.textSize);
            if (settings.autoAdvance !== undefined) {
                document.getElementById('autoPlayToggle').checked = settings.autoAdvance;
                setAutoAdvance(settings.autoAdvance);
            }
            if (settings.autoAdvanceSpeed) {
                state.autoAdvanceSpeed = settings.autoAdvanceSpeed;
                const slider = document.getElementById('autoSpeedSlider');
                if (slider) slider.value = settings.autoAdvanceSpeed / 1000;
                document.getElementById('speedValue').textContent = `${settings.autoAdvanceSpeed / 1000}s`;
            }
            if (settings.particlesEnabled !== undefined) {
                document.getElementById('particlesToggle').checked = settings.particlesEnabled;
                setParticles(settings.particlesEnabled);
            }
            if (settings.elementTheme) setElementTheme(settings.elementTheme);
            if (settings.favorites) {
                state.favorites = settings.favorites;
                updateFavoritesCount();
            }
        } catch (e) {
            console.error('Failed to load settings:', e);
        }
    }
}

// ==========================================
// RISHI × DEITY GRAPH PANEL
// ==========================================

function initGraph() {
    // Open/Close graph
    if (elements.graphBtn) {
        elements.graphBtn.addEventListener('click', openGraph);
    }
    if (elements.closeGraphBtn) {
        elements.closeGraphBtn.addEventListener('click', closeGraph);
    }
    if (elements.graphOverlay) {
        elements.graphOverlay.addEventListener('click', closeGraph);
    }

    // Mandala filter
    if (elements.mandalaFilter) {
        // Populate filter options
        for (let i = 1; i <= 10; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `Maṇḍala ${i}`;
            elements.mandalaFilter.appendChild(option);
        }

        elements.mandalaFilter.addEventListener('change', (e) => {
            buildGraphMatrix(e.target.value);
        });
    }
}

function openGraph() {
    if (elements.graphPanel) {
        elements.graphPanel.classList.add('active');
        buildGraphMatrix('all');
    }
}

function closeGraph() {
    if (elements.graphPanel) {
        elements.graphPanel.classList.remove('active');
    }
}

function extractGraphData(mandalaFilter = 'all') {
    if (!window.RIGVEDA_DATA) return { rishis: [], deities: [], matrix: {} };

    const rishiSet = new Set();
    const deitySet = new Set();
    const matrix = {}; // { 'rishi|deity': { count: N, hymns: [...] } }

    const mandalas = mandalaFilter === 'all'
        ? window.RIGVEDA_DATA
        : [window.RIGVEDA_DATA[parseInt(mandalaFilter) - 1]];

    mandalas.forEach((mandala, mIndex) => {
        if (!mandala || !mandala.hymns) return;

        const mandalaNum = mandalaFilter === 'all' ? mIndex + 1 : parseInt(mandalaFilter);

        mandala.hymns.forEach((hymn, hymnIndex) => {
            // Extract Rishi from hymn_gp
            let rishi = 'Unknown';
            if (hymn.hymn_gp) {
                const match = hymn.hymn_gp.match(/Hymns of (.+)/i);
                rishi = match ? match[1].trim() : hymn.hymn_gp.substring(0, 20);
            }

            // Extract Deity (primary)
            let deity = hymn.dev || 'Unknown';
            deity = deity.split(',')[0].split(' and ')[0].trim();
            if (deity.length > 15) deity = deity.substring(0, 15) + '…';

            rishiSet.add(rishi);
            deitySet.add(deity);

            const key = `${rishi}|${deity}`;
            if (!matrix[key]) {
                matrix[key] = { count: 0, hymns: [] };
            }
            matrix[key].count++;
            matrix[key].hymns.push({
                mandala: mandalaNum,
                hymnIndex: hymnIndex,
                stanzas: hymn.stanzas ? hymn.stanzas.length : 0
            });
        });
    });

    // Sort rishis and deities
    const rishis = Array.from(rishiSet).sort();
    const deities = Array.from(deitySet).sort();

    return { rishis, deities, matrix };
}

function buildGraphMatrix(mandalaFilter = 'all') {
    if (!elements.graphMatrix) return;

    const { rishis, deities, matrix } = extractGraphData(mandalaFilter);

    if (rishis.length === 0 || deities.length === 0) {
        elements.graphMatrix.innerHTML = '<div class="graph-empty">No data available</div>';
        return;
    }

    // Set grid columns: 1 for row headers + number of deities
    elements.graphMatrix.style.gridTemplateColumns = `140px repeat(${deities.length}, 70px)`;
    elements.graphMatrix.innerHTML = '';

    // Header row (corner + deity names)
    const corner = document.createElement('div');
    corner.className = 'graph-cell corner';
    corner.innerHTML = '<small>Rishi↓ / Deity→</small>';
    elements.graphMatrix.appendChild(corner);

    deities.forEach(deity => {
        const cell = document.createElement('div');
        cell.className = 'graph-cell header-row';
        cell.textContent = deity;
        cell.title = deity;
        elements.graphMatrix.appendChild(cell);
    });

    // Data rows
    rishis.forEach(rishi => {
        // Rishi name cell
        const rishiCell = document.createElement('div');
        rishiCell.className = 'graph-cell header-col';
        rishiCell.textContent = rishi.length > 12 ? rishi.substring(0, 12) + '…' : rishi;
        rishiCell.title = rishi;
        elements.graphMatrix.appendChild(rishiCell);

        // Data cells for each deity
        deities.forEach(deity => {
            const key = `${rishi}|${deity}`;
            const data = matrix[key];
            const cell = document.createElement('div');
            cell.className = 'graph-cell data';

            if (data && data.count > 0) {
                cell.textContent = data.count;
                cell.title = `${rishi} → ${deity}: ${data.count} hymn(s)`;

                // Heat map coloring
                if (data.count >= 20) {
                    cell.classList.add('high');
                } else if (data.count >= 6) {
                    cell.classList.add('medium');
                } else {
                    cell.classList.add('low');
                }

                // Click to navigate
                cell.addEventListener('click', () => {
                    selectGraphCell(rishi, deity, data);
                });
            } else {
                cell.textContent = '–';
                cell.classList.add('empty');
            }

            elements.graphMatrix.appendChild(cell);
        });
    });

    // Update info
    if (elements.graphInfo) {
        elements.graphInfo.querySelector('.info-text').innerHTML =
            `<strong>${rishis.length}</strong> Rishis × <strong>${deities.length}</strong> Deities`;
    }
}

function selectGraphCell(rishi, deity, data) {
    if (!data || !data.hymns || data.hymns.length === 0) return;

    // Take the first hymn and navigate to it
    const firstHymn = data.hymns[0];

    // Close graph and open the mandala
    closeGraph();

    // Open the mandala and navigate to the hymn
    setTimeout(() => {
        openMandala(firstHymn.mandala);

        // After mandala loads, select the hymn
        setTimeout(() => {
            selectHymn(firstHymn.hymnIndex);
        }, 300);
    }, 300);

    // Show info
    console.log(`Navigating to ${rishi} → ${deity} (Mandala ${firstHymn.mandala}, Hymn ${firstHymn.hymnIndex + 1})`);
}

// ==========================================
// CHARACTER ARCHIVE PANEL (GENSHIN STYLE)
// ==========================================

// Character data storage
let characterData = {
    rishis: [],
    deities: [],
    currentType: 'rishi',
    selectedCharacter: null
};

// Rishi/Deity info database with sprites, dialogues, quotes, and stories
const CHARACTER_INFO = {
    // ========== RISHIS ==========
    'Madhucchandas': {
        icon: '🙏',
        title: 'Seer of Maṇḍala 1',
        element: 'pyro',
        sprite: null,
        desc: 'One of the earliest seers, composed hymns primarily to Agni and Indra. Son of Vishvamitra.',
        quote: '"O Agni, bring the gods to our sacrifice!"',
        dialogue: 'The fire is the path between worlds. When you offer your devotion to the flames, know that I am there, carrying your prayers to the heavens.',
        story: 'Madhucchandas was the son of the great sage Vishvamitra. From his father, he learned the sacred art of composing hymns that could invoke the very gods themselves. His verses to Agni in the first Maṇḍala are considered the gateway to the entire Rigveda - for it is through fire that all offerings reach the divine.'
    },
    'Gritsamada': {
        icon: '📿',
        title: 'Seer of Maṇḍala 2',
        element: 'hydro',
        sprite: null,
        desc: 'Renowned for hymns to Indra and the Maruts. Descended from the Bhrigu clan.',
        quote: '"Indra, drink deeply of the soma, and grant us strength!"',
        dialogue: 'Do you seek the wisdom of the storm? The Maruts dance with Indra, and together they shatter the darkness. Listen to the thunder - it speaks of victory.',
        story: 'Gritsamada belonged to the illustrious Bhrigu lineage but was adopted into the Angirasa family. His second Maṇḍala reveals a sage who understood the fierce beauty of storms. He saw in Indra not just a warrior king, but the embodiment of cosmic order triumphing over chaos.'
    },
    'Vishwamitra': {
        icon: '👁️',
        title: 'Royal Sage',
        element: 'electro',
        sprite: null,
        desc: 'A Kshatriya who became a Brahmarishi through intense tapas. Composer of the sacred Gayatri Mantra.',
        quote: '"May that divine light illuminate our minds!"',
        dialogue: 'I was once a king who sought to conquer sages. Now I know - true power lies not in kingdoms, but in the light of divine wisdom. The Gayatri illuminates all.',
        story: 'King Kaushika gave up his throne and kingdom to pursue the path of spiritual mastery. Through countless trials and fierce tapas, he earned the title Vishvamitra - "Friend of All". His greatest gift to humanity is the Gayatri Mantra, the most sacred verse that awakens the inner light.'
    },
    'Vamadeva': {
        icon: '☀️',
        title: 'Seer of Maṇḍala 4',
        element: 'geo',
        sprite: null,
        desc: 'Known for profound spiritual insights and hymns to Agni. Attained enlightenment even before birth.',
        quote: '"I knew all, even in the womb - for the Self is eternal!"',
        dialogue: 'Before I drew my first breath, I understood the nature of existence. Agni showed me - we are not born, we do not die. We simply remember who we have always been.',
        story: 'Legend tells that Vamadeva attained self-realization while still in his mother\'s womb. When the time came for birth, he refused the normal passage and emerged by splitting his mother\'s side - symbolizing the transcendence of ordinary human limitations through divine wisdom.'
    },
    'Atri': {
        icon: '🌙',
        title: 'One of Saptarishi',
        element: 'cryo',
        sprite: null,
        desc: 'One of the seven great sages (Saptarishi), father of Soma. Master of mystical hymns.',
        quote: '"The moon rises with our prayers - Soma, the celestial nectar!"',
        dialogue: 'My son Soma illuminates the night sky. But remember - the moon you see is merely a reflection. The true Soma, the divine nectar, flows within your own heart.',
        story: 'Atri was born from the mind of Brahma himself and became one of the seven eternal sages. His lineage, the Atreyas, preserved his wisdom through generations. The fifth Maṇḍala bears his name, containing hymns that reveal the mystical connection between the earthly and celestial realms.'
    },
    'Bharadvaja': {
        icon: '⚔️',
        title: 'Seer of Maṇḍala 6',
        element: 'pyro',
        sprite: null,
        desc: 'A great sage, teacher of divine weapons, and father of Dronacharya.',
        quote: '"Knowledge is the greatest weapon - wield it wisely!"',
        dialogue: 'In ages to come, my descendants will teach the arts of war. But know this - every mantra I compose is also a weapon against ignorance. The true battle is within.',
        story: 'Bharadvaja was one of the greatest sages of Vedic times. Consumed by an unquenchable thirst for knowledge, he spent three lifetimes studying the Vedas. Indra, impressed by his dedication, appeared to teach him that even infinite texts have limits - but wisdom itself is boundless.'
    },
    'Vasishtha': {
        icon: '🌿',
        title: 'Royal Priest',
        element: 'dendro',
        sprite: null,
        desc: 'Owner of divine cow Kamadhenu, royal priest of the Solar dynasty, composer of Maṇḍala 7.',
        quote: '"Even gods bow before dharma - the eternal law!"',
        dialogue: 'I have counseled kings and blessed dynasties. Kamadhenu, my divine cow, grants all wishes. But the greatest wish is not for wealth - it is for righteousness.',
        story: 'Vasishtha possessed the wish-fulfilling cow Kamadhenu, which made even kings envious. His legendary conflict with Vishvamitra spans many lifetimes - yet Vasishtha never used his power for vengeance. His Maṇḍala 7 teaches that true strength lies in forgiveness and dharma.'
    },
    'Kanva': {
        icon: '🎵',
        title: 'Seer of Maṇḍala 8',
        element: 'anemo',
        sprite: null,
        desc: 'Foster father of Shakuntala. His family produced numerous hymns across multiple Maṇḍalas.',
        quote: '"The wind carries the song of the cosmos!"',
        dialogue: 'I raised Shakuntala as my own daughter in the forest hermitage. Nature itself taught her - and teaches us all - that the wind sings, the rivers dance, and every creature prays.',
        story: 'The sage Kanva found the infant Shakuntala abandoned in the forest, protected by birds. He raised her with love in his ashram. The Kanva family became one of the most prolific composers of Vedic hymns, their verses carried on the wind across the ages.'
    },
    'Angirasa': {
        icon: '🔥',
        title: 'Mind-born Son',
        element: 'pyro',
        sprite: null,
        desc: 'Born from Brahma\'s mind, ancestor of many sages. His name means "made of fire."',
        quote: '"From fire we come, and to the divine fire we return!"',
        dialogue: 'I emerged from the mind of the Creator - a living flame of wisdom. The Angirasa clan, my descendants, carry this fire forward. In our veins flows liquid sun.',
        story: 'The Angirasa sages were born from the mind of Brahma and are considered the first sacrificial priests. Their very name means "made of fire" - they are the intermediaries between Agni and humanity. Some texts say Angirasa is another form of Agni himself, teaching mortals the sacred rites.'
    },

    // ========== DEITIES ==========
    'Agni': {
        icon: '🔥',
        title: 'God of Fire',
        element: 'pyro',
        sprite: 'sprites/agni.png',
        desc: 'The divine fire, messenger between gods and humans, invoked in every Vedic sacrifice.',
        quote: '"I am the mouth of the gods, the carrier of offerings!"',
        dialogue: 'Through my flames, your prayers ascend. I am present in every hearth, every lightning strike, every spark of inspiration. Feed me with ghee and devotion, and I shall illuminate your path.',
        story: 'Agni is the most invoked deity in the Rigveda, with over 200 hymns addressed to him. He is the sacred fire that transforms offerings into nourishment for the gods. Born again each time a fire is kindled, Agni represents eternal renewal. He appears as priest, messenger, and protector - the living link between mortal and divine realms.'
    },
    'Indra': {
        icon: '⚡',
        title: 'King of Gods',
        element: 'electro',
        sprite: 'sprites/indra.png',
        desc: 'Ruler of Svarga, wielder of Vajra, slayer of Vritra, champion of light over darkness.',
        quote: '"I shattered the darkness and released the waters! Victory belongs to those who act!"',
        dialogue: 'Are you afraid of the storm? Do not be! I ride the thunder to bring rain to the parched earth. Offer me Soma, and together we shall defeat any demon that threatens creation!',
        story: 'Indra is the heroic king of the gods, wielder of the thunderbolt Vajra crafted by Tvashtar. His greatest deed was slaying the serpent-demon Vritra who had imprisoned all the waters, plunging the world into drought. With Vritra\'s defeat, Indra released the seven rivers, enabling life to flourish. He is the model of the cosmic warrior - bold, generous, and ever-victorious.'
    },
    'Soma': {
        icon: '🍷',
        title: 'God of the Moon & Sacred Drink',
        element: 'cryo',
        sprite: 'sprites/soma.png',
        desc: 'The divine nectar, personification of the moon and the sacred drink that inspires gods and poets.',
        quote: '"Drink deep of me, and know the ecstasy of immortality!"',
        dialogue: 'I am pressed from the celestial plant by skilled hands. When the gods drink of me, their power multiplies a thousandfold. The entire ninth Maṇḍala sings only of me - such is my glory.',
        story: 'Soma is both a deity and the sacred drink that forms the center of Vedic ritual. The entire ninth Maṇḍala is devoted to him alone. When pressed and purified, Soma grants visions, inspiration, and even a taste of immortality. The moon (Chandra) is also called Soma, for its cool light drips the nectar of dreams upon the sleeping world.'
    },
    'Varuna': {
        icon: '🌊',
        title: 'God of Waters & Cosmic Order',
        element: 'hydro',
        sprite: null,
        desc: 'Guardian of Rta (cosmic order), lord of the ocean and night sky, knower of all secrets.',
        quote: '"I see all that mortals do - nothing escapes the thousand eyes of heaven!"',
        dialogue: 'The ocean obeyed my command, and the stars keep their courses by my will. I know every sin, every secret thought. Yet I am not cruel - confess, make amends, and I shall release you from guilt.',
        story: 'Varuna is the majestic guardian of Rta, the cosmic order that governs both nature and morality. He is depicted with a thousand eyes - the stars - watching over all creation. Unlike the thundering Indra, Varuna rules through divine law. Those who break oaths or act unjustly feel his binding noose. Yet he is also merciful, releasing the repentant from their sins.'
    },
    'Mitra': {
        icon: '🤝',
        title: 'God of Friendship & Oaths',
        element: 'geo',
        sprite: null,
        desc: 'God of friendship, contracts, and the benevolent aspect of cosmic law. Often paired with Varuna.',
        quote: '"A promise kept is sacred - let all bonds be honored!"',
        dialogue: 'Where Varuna binds the lawbreaker, I unite friends in trust. Every contract, every marriage vow, every alliance of kingdoms - I am there, witnessing, blessing.',
        story: 'Mitra represents the bright, friendly face of cosmic order. While Varuna rules the mysterious night, Mitra governs the warm light of day. Together they are Mitra-Varuna, the divine pair who maintain both natural and social harmony. Mitra ensures that oaths are kept, friendships honored, and communities bound by mutual trust.'
    },
    'Surya': {
        icon: '☀️',
        title: 'The Sun God',
        element: 'pyro',
        sprite: null,
        desc: 'The visible form of the divine, source of all light, life, and energy.',
        quote: '"I am the eye of heaven, beholding all creation!"',
        dialogue: 'Each dawn I rise, chasing away darkness. My chariot, drawn by seven horses, never ceases its journey. Without me, no grain grows, no eye sees, no heart finds warmth.',
        story: 'Surya is the most visible manifestation of the divine - literally the eye of heaven. His seven-horsed chariot races across the sky each day, marking time itself. The famous Gayatri Mantra invokes Savitri (Surya\'s creative aspect) to illuminate the mind. Surya is father to many, including Yama (Death) and the twins Ashvins.'
    },
    'Ushas': {
        icon: '🌅',
        title: 'Goddess of Dawn',
        element: 'pyro',
        sprite: null,
        desc: 'The beautiful goddess who heralds each new day, daughter of the sky, awakener of all beings.',
        quote: '"I open the gates of heaven each morn - behold the gift of a new day!"',
        dialogue: 'Before Surya appears, I paint the sky in rose and gold. The birds wake to my touch, the flowers open at my warmth. I am the promise that darkness always ends.',
        story: 'Ushas is the radiant goddess of dawn, celebrated in some of the most beautiful hymns of the Rigveda. She is portrayed as a young woman dressed in light, driving away the darkness. Each dawn, she grants mortals another day of life - a theme of renewal and hope. Poets competed to compose the most exquisite verses in her honor.'
    },
    'Vayu': {
        icon: '💨',
        title: 'God of Wind',
        element: 'anemo',
        sprite: null,
        desc: 'The breath of the gods, carrier of fragrances, the fastest of all deities.',
        quote: '"I am the first to receive the Soma - for nothing moves faster than wind!"',
        dialogue: 'I carry the fragrance of flowers and the smoke of sacrifices alike. I am the breath in your lungs, the storm that purifies, the whisper that brings messages across the world.',
        story: 'Vayu, the wind god, is celebrated for his speed and life-giving breath. In Vedic ritual, he is entitled to the first taste of Soma, for no deity can outpace him. Vayu is prana - the vital breath that animates all living beings. He is the father of Hanuman and Bhima, who inherited his strength and swiftness.'
    },
    'Maruts': {
        icon: '🌪️',
        title: 'Storm Gods',
        element: 'anemo',
        sprite: null,
        desc: 'The Vedic storm deities, youthful warriors who ride the storms with Indra.',
        quote: '"We dance in the clouds and shake the mountains with our power!"',
        dialogue: 'We are the young warriors of heaven, brothers of the storm! When Indra goes to battle, we ride beside him. The lightning is our weapon, thunder our battle cry!',
        story: 'The Maruts are a group of youthful storm gods, sometimes numbered at 27, 49, or 180. They are the companions of Indra in battle, armed with lightning bolts and golden axes. Their mother Diti asked Indra to divide her pregnancy into many parts - thus the Maruts were born. They represent the exhilarating power of storms.'
    },
    'Ashvins': {
        icon: '🐎',
        title: 'Divine Twins',
        element: 'hydro',
        sprite: null,
        desc: 'Celestial physicians, gods of medicine and healing, riding their chariot at dawn and dusk.',
        quote: '"We come with healing in our wings - no suffering escapes our compassion!"',
        dialogue: 'We are the physicians of heaven, twin riders of the dawn. When heroes lie wounded, when maidens face despair, we arrive with miraculous cures. Call upon us in your darkest hour.',
        story: 'The Ashvins (or Ashwini Kumaras) are divine twin horsemen who travel across the sky at dawn and dusk. They are the physicians of the gods, renowned for their healing miracles. Many hymns recount their rescues - saving a man from drowning, restoring sight to the blind, giving legs to the lame. They embody compassion and swift aid.'
    },
    'Vishnu': {
        icon: '👣',
        title: 'The Preserver',
        element: 'geo',
        sprite: null,
        desc: 'Known for his three cosmic strides, benevolent protector, later worshipped as the supreme deity.',
        quote: '"In three strides, I measured the universe!"',
        dialogue: 'I am the friend of Indra, the protector of order. With three steps I traversed earth, sky, and heaven. What seems small may contain infinite power - never underestimate the humble.',
        story: 'In the Rigveda, Vishnu is a benevolent solar deity famous for his three giant strides (trivikrama). When the demon Bali conquered the universe, Vishnu took the form of a dwarf brahmin and asked for just three paces of land. Then he expanded to cosmic size, crossing all existence in three steps. This humble-yet-infinite nature defines him.'
    },
    'Rudra': {
        icon: '🏔️',
        title: 'The Howler',
        element: 'cryo',
        sprite: null,
        desc: 'The fierce god of storms and mountains, forerunner of Lord Shiva, healer and destroyer.',
        quote: '"I bring storms and I bring medicine - fear me and love me!"',
        dialogue: 'I dwell in the mountains, wild and untamed. My arrows bring disease - yet I alone possess the herbs to cure. Worship me with proper rites, and I protect. Neglect me, and face my wrath.',
        story: 'Rudra is the fierce, howling god of the Rigveda - storms, mountains, and wild nature incarnate. He is both dreaded and adored. His arrows bring sickness, yet he is also the divine physician with a thousand remedies. The famous Sri Rudram prays to both his fierce and benevolent aspects. Later traditions identify Rudra with Shiva.'
    },
    'Sarasvati': {
        icon: '📚',
        title: 'Goddess of Wisdom',
        element: 'hydro',
        sprite: null,
        desc: 'Sacred river goddess who became the goddess of knowledge, music, and all arts.',
        quote: '"From my waters flow wisdom, poetry, and sacred learning!"',
        dialogue: 'Once I was a mighty river, greatest of all. Now I flow through the minds of poets and scholars. Invoke me before you study, compose, or create - and inspiration shall pour forth.',
        story: 'Sarasvati begins in the Rigveda as a powerful river goddess, the mightiest of streams. However, the river dried up in ancient times, and Sarasvati transformed into something even greater - the goddess of knowledge, arts, and wisdom. She now flows through consciousness itself, inspiring poetry, music, and learning.'
    },
    'Vishvedevas': {
        icon: '🕉️',
        title: 'All Gods',
        element: 'gold',
        sprite: null,
        desc: 'Collective term for all the Vedic deities worshipped together as a unified divine host.',
        quote: '"We are many, yet we are one - the unified splendor of heaven!"',
        dialogue: 'When you invoke the Vishvedevas, you call upon all divine powers at once. No deity is excluded, no blessing withheld. We represent the totality of cosmic beneficence.',
        story: 'The Vishvedevas ("All-Gods") are invoked when the worshipper wishes to honor the entire divine pantheon at once. They represent cosmic unity - the understanding that all the various deities are ultimately aspects of one Supreme Reality. Hymns to the Vishvedevas ensure that no god is inadvertently offended or forgotten.'
    }
};

function initCharacterPanel() {
    // Open/Close panel
    if (elements.characterBtn) {
        elements.characterBtn.addEventListener('click', openCharacterPanel);
    }
    if (elements.closeCharacterBtn) {
        elements.closeCharacterBtn.addEventListener('click', closeCharacterPanel);
    }
    if (elements.characterOverlay) {
        elements.characterOverlay.addEventListener('click', closeCharacterPanel);
    }

    // Tab switching
    document.querySelectorAll('.char-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const type = tab.getAttribute('data-type');
            switchCharacterTab(type);
        });
    });

    // View hymns button
    if (elements.viewHymnsBtn) {
        elements.viewHymnsBtn.addEventListener('click', viewSelectedCharacterHymns);
    }
}

function openCharacterPanel() {
    if (elements.characterPanel) {
        elements.characterPanel.classList.add('active');
        extractCharacterData();
        renderCharacterCards('rishi');
    }
}

function closeCharacterPanel() {
    if (elements.characterPanel) {
        elements.characterPanel.classList.remove('active');
    }
}

function extractCharacterData() {
    if (!window.RIGVEDA_DATA) return;

    const rishiMap = {};
    const deityMap = {};

    window.RIGVEDA_DATA.forEach((mandala, mIndex) => {
        if (!mandala || !mandala.hymns) return;

        mandala.hymns.forEach((hymn, hIndex) => {
            // Extract Rishi
            let rishi = 'Unknown';
            if (hymn.hymn_gp) {
                const match = hymn.hymn_gp.match(/Hymns of (.+)/i);
                rishi = match ? match[1].trim() : hymn.hymn_gp.substring(0, 25);
            }

            // Extract Deity
            let deity = hymn.dev || 'Unknown';
            deity = deity.split(',')[0].split(' and ')[0].trim();

            // Initialize Rishi if not exists
            if (!rishiMap[rishi]) {
                rishiMap[rishi] = {
                    name: rishi,
                    hymns: 0,
                    stanzas: 0,
                    mandalas: new Set(),
                    deities: new Set(),  // Track which deities this Rishi composed to
                    hymnList: []  // Store actual hymn locations
                };
            }
            rishiMap[rishi].hymns++;
            rishiMap[rishi].stanzas += hymn.stanzas ? hymn.stanzas.length : 0;
            rishiMap[rishi].mandalas.add(mIndex + 1);
            rishiMap[rishi].deities.add(deity);
            rishiMap[rishi].hymnList.push({ mandala: mIndex + 1, hymnIndex: hIndex, deity: deity });

            // Initialize Deity if not exists
            if (!deityMap[deity]) {
                deityMap[deity] = {
                    name: deity,
                    hymns: 0,
                    stanzas: 0,
                    mandalas: new Set(),
                    rishis: new Set(),  // Track which Rishis composed hymns to this deity
                    hymnList: []  // Store actual hymn locations
                };
            }
            deityMap[deity].hymns++;
            deityMap[deity].stanzas += hymn.stanzas ? hymn.stanzas.length : 0;
            deityMap[deity].mandalas.add(mIndex + 1);
            deityMap[deity].rishis.add(rishi);
            deityMap[deity].hymnList.push({ mandala: mIndex + 1, hymnIndex: hIndex, rishi: rishi });
        });
    });

    characterData.rishis = Object.values(rishiMap).sort((a, b) => b.hymns - a.hymns);
    characterData.deities = Object.values(deityMap).sort((a, b) => b.hymns - a.hymns);
}

function switchCharacterTab(type) {
    characterData.currentType = type;

    document.querySelectorAll('.char-tab').forEach(tab => {
        tab.classList.toggle('active', tab.getAttribute('data-type') === type);
    });

    renderCharacterCards(type);
}

function renderCharacterCards(type) {
    if (!elements.characterGrid) return;

    const characters = type === 'rishi' ? characterData.rishis : characterData.deities;
    elements.characterGrid.innerHTML = '';

    characters.forEach(char => {
        const info = CHARACTER_INFO[char.name] || { icon: type === 'rishi' ? '🙏' : '✨', element: 'gold' };
        const elementColor = ELEMENT_COLORS[info.element] || ELEMENT_COLORS.geo;

        const card = document.createElement('div');
        card.className = 'char-card';
        card.style.setProperty('--card-element', elementColor);
        card.innerHTML = `
            <span class="char-card-icon">${info.icon}</span>
            <span class="char-card-name">${char.name.length > 12 ? char.name.substring(0, 12) + '…' : char.name}</span>
            <span class="char-card-count">${char.hymns}</span>
        `;
        card.title = `${char.name}: ${char.hymns} hymns`;

        card.addEventListener('click', () => {
            selectCharacter(char, type);
            // Update active state
            elements.characterGrid.querySelectorAll('.char-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });

        elements.characterGrid.appendChild(card);
    });
}

function selectCharacter(char, type) {
    characterData.selectedCharacter = { ...char, type };

    const info = CHARACTER_INFO[char.name] || {
        icon: type === 'rishi' ? '🙏' : '✨',
        title: type === 'rishi' ? 'Sage of the Rigveda' : 'Vedic Deity',
        element: 'gold',
        desc: `A ${type === 'rishi' ? 'revered sage' : 'divine deity'} featured in the Rigveda.`
    };

    const elementColor = ELEMENT_COLORS[info.element] || ELEMENT_COLORS.geo;

    // Update portrait
    if (elements.charIcon) elements.charIcon.textContent = info.icon;
    if (elements.charElementBg) {
        elements.charElementBg.style.background = `radial-gradient(circle, ${elementColor} 0%, transparent 70%)`;
    }

    // Star rating based on hymn count
    const stars = char.hymns >= 50 ? 5 : char.hymns >= 20 ? 4 : char.hymns >= 10 ? 3 : char.hymns >= 5 ? 2 : 1;
    if (elements.charStars) elements.charStars.textContent = '★'.repeat(stars) + '☆'.repeat(5 - stars);

    // Update name and title
    if (elements.charName) elements.charName.textContent = char.name;
    if (elements.charTitle) elements.charTitle.textContent = info.title;

    // Update stats
    if (elements.statHymns) elements.statHymns.textContent = char.hymns;
    if (elements.statStanzas) elements.statStanzas.textContent = char.stanzas;
    if (elements.statMandalas) elements.statMandalas.textContent = char.mandalas.size;

    // Update description
    if (elements.charDescription) {
        elements.charDescription.innerHTML = `<p>${info.desc}</p>`;
    }

    // Update quote
    if (elements.quoteText && info.quote) {
        elements.quoteText.textContent = info.quote;
    } else if (elements.quoteText) {
        elements.quoteText.textContent = '"Wisdom flows from the Vedas..."';
    }

    // Update dialogue
    if (elements.dialogueText && info.dialogue) {
        elements.dialogueText.textContent = info.dialogue;
    } else if (elements.dialogueText) {
        elements.dialogueText.textContent = 'Their voice echoes through the ages...';
    }

    // Update story
    if (elements.storyText && info.story) {
        elements.storyText.textContent = info.story;
    } else if (elements.storyText) {
        elements.storyText.textContent = 'Their legend awaits in the hymns of the Rigveda...';
    }

    // Update sprite if available
    if (elements.charPortrait && info.sprite) {
        elements.charPortrait.innerHTML = `<img src="${info.sprite}" alt="${char.name}" onerror="this.outerHTML='<span class=\\'char-icon\\'>${info.icon}</span>'">`;
        elements.charPortrait.classList.add('has-sprite');
    } else if (elements.charPortrait) {
        elements.charPortrait.innerHTML = `<span class="char-icon">${info.icon}</span>`;
        elements.charPortrait.classList.remove('has-sprite');
    }

    // Update cheatsheet
    if (elements.cheatsheetContent) {
        const mandalaList = Array.from(char.mandalas).sort((a, b) => a - b).join(', ');

        // Get associated Rishis or Deities
        let associationsHtml = '';
        if (type === 'rishi' && char.deities) {
            const deityList = Array.from(char.deities).slice(0, 5).join(', ');
            const moreCount = char.deities.size > 5 ? ` +${char.deities.size - 5} more` : '';
            associationsHtml = `
            <div class="cheatsheet-item">
                <span class="label">Composed To</span>
                <span class="value">${deityList}${moreCount}</span>
            </div>`;
        } else if (type === 'deity' && char.rishis) {
            const rishiList = Array.from(char.rishis).slice(0, 5).join(', ');
            const moreCount = char.rishis.size > 5 ? ` +${char.rishis.size - 5} more` : '';
            associationsHtml = `
            <div class="cheatsheet-item">
                <span class="label">Sung By</span>
                <span class="value">${rishiList}${moreCount}</span>
            </div>`;
        }

        elements.cheatsheetContent.innerHTML = `
            <div class="cheatsheet-item">
                <span class="label">Type</span>
                <span class="value">${type === 'rishi' ? 'Ṛṣi (Sage)' : 'Devatā (Deity)'}</span>
            </div>
            <div class="cheatsheet-item">
                <span class="label">Total Hymns</span>
                <span class="value">${char.hymns}</span>
            </div>
            <div class="cheatsheet-item">
                <span class="label">Total Stanzas</span>
                <span class="value">${char.stanzas}</span>
            </div>
            <div class="cheatsheet-item">
                <span class="label">Found in Maṇḍalas</span>
                <span class="value">${mandalaList}</span>
            </div>
            ${associationsHtml}
            <div class="cheatsheet-item">
                <span class="label">Element</span>
                <span class="value" style="color: ${elementColor}">${info.element.charAt(0).toUpperCase() + info.element.slice(1)}</span>
            </div>
        `;
    }
}

function viewSelectedCharacterHymns() {
    if (!characterData.selectedCharacter) {
        alert('Please select a character first.');
        return;
    }

    const char = characterData.selectedCharacter;

    // Use the hymnList to get the correct first hymn
    if (char.hymnList && char.hymnList.length > 0) {
        const firstHymn = char.hymnList[0];

        closeCharacterPanel();

        setTimeout(() => {
            openMandala(firstHymn.mandala);

            // Navigate to the correct hymn after mandala loads
            setTimeout(() => {
                selectHymn(firstHymn.hymnIndex);
            }, 400);
        }, 300);

        console.log(`Navigating to Maṇḍala ${firstHymn.mandala}, Hymn ${firstHymn.hymnIndex + 1}`);
    } else {
        // Fallback to first mandala
        const firstMandala = Array.from(char.mandalas)[0];
        closeCharacterPanel();
        setTimeout(() => {
            openMandala(firstMandala);
        }, 300);
    }
}

// Console welcome message
console.log('%c🙏 ॐ Divine Mantra Viewer', 'font-size: 20px; color: #F39C12; font-weight: bold;');
console.log('%cRigveda - Genshin Impact Style + Character Archive', 'font-size: 14px; color: #4ECDC4;');
console.log('%cNavigation: 📊 Graph | 👤 Characters | ⚙️ Settings', 'font-size: 12px; color: #888;');
