/* ---------- STATE ---------- */
const state = {
    currentScene: 'intro_cinematic', // controls higher-level flow
    mandala: 0,
    currentMandala: 0, // Used by mandala 2-10 scripts
    heart: 0,
    mind: 0,
    unity: 0, // Added for Unity affinity
    codex: {},
    gallery: {},
    autosaveKey: 'rta_autosave_v1',
    saveKey: 'rta_save_v1',
    currentHymn: "1.1",
    currentMantra: "Agniṁ īḷe purohitaṁ",
    importantScenes: ['intro_cinematic', 'mandala1_conclude', 'mandala1_deep_question'],
    // Player character
    player: {
        name: "Seeker",
        gender: "m" // 'm' or 'f'
    },
    // Settings
    settings: {
        textSpeed: 35,
        autoPlaySpeed: 1500,
        bgmVolume: 70,
        sfxVolume: 80,
        voiceVolume: 90,
        autoAdvance: false,
        skipUnread: false
    },
    // Achievements
    achievements: {
        firstSteps: { unlocked: false, title: "First Steps", desc: "Begin your journey in the Ether of Ṛta" },
        flameSeeker: { unlocked: false, title: "Flame Seeker", desc: "Complete the first Mandala" },
        heartPath: { unlocked: false, title: "Path of Heart", desc: "Follow the path of emotion and feeling" },
        mindPath: { unlocked: false, title: "Path of Mind", desc: "Follow the path of logic and thought" },
        unityPath: { unlocked: false, title: "Path of Unity", desc: "Find balance between heart and mind" },
        puzzleMaster: { unlocked: false, title: "Puzzle Master", desc: "Complete the mantra puzzle without hints" },
        scholar: { unlocked: false, title: "Scholar", desc: "Unlock all codex entries in Mandala I" },
        debateMaster: { unlocked: false, title: "Debate Master", desc: "Choose Synthesize 50 times across hymns" },
        rtaWeaver: { unlocked: false, title: "ṛta Weaver", desc: "Reach the balanced ending at 1.191" }
    },
    // Gallery
    unlockedCGs: [],
    // Illusions
    unlockedIllusions: [],
    // Story Theater - visited scenes
    visitedScenes: [],
    // Character Trials - completed
    completedTrials: [],
    // Deity Blessings
    blessings: {
        agni: { unlocked: false, active: false, name: "Agni's Flame", effect: "Reveals hidden dialogue options", icon: "🔥" },
        indra: { unlocked: false, active: false, name: "Indra's Thunder", effect: "Skip any puzzle once per session", icon: "⚡" },
        varuna: { unlocked: false, active: false, name: "Varuna's Flow", effect: "Auto-complete mantra sequences", icon: "🌊" },
        saraswati: { unlocked: false, active: false, name: "Saraswati's Wisdom", effect: "Unlock all Codex entries in current Mandala", icon: "📚" }
    },
    // Accessibility
    accessibility: {
        dyslexiaFont: false,
        colorBlindMode: 'none', // 'none', 'deuteranopia', 'protanopia', 'tritanopia'
        ttsEnabled: false,
        hapticsEnabled: true
    },
    // Reading Statistics
    stats: {
        totalTimePlayed: 0,      // In seconds
        wordsRead: 0,
        dialoguesViewed: 0,
        scenesUnlocked: 0,
        endingsReached: 0,
        mantrasEncountered: 0,
        lastPlayedDate: null
    },
    // Story Events for Recap
    storyEvents: [],
    // Track which choices have already awarded affinity (dedup)
    awardedChoices: [],
    step: 0,
    // Visual state for accurate save/load
    currentBgId: null,
    visibleSpriteIds: []
};

function syncCodexStore() {
    if (!state.codex || typeof state.codex !== 'object') state.codex = {};
    if (!state.codexEntries || typeof state.codexEntries !== 'object') {
        state.codexEntries = state.codex;
        return;
    }
    if (state.codexEntries !== state.codex) {
        Object.assign(state.codex, state.codexEntries);
        state.codexEntries = state.codex;
    }
}
syncCodexStore();

/* ---------- DOM ---------- */
const bgSilence = document.getElementById('bgSilence');
const bgWhisper = document.getElementById('bgWhisper');
const bgAwaken = document.getElementById('bgAwaken');
const bgIgnite = document.getElementById('bgIgnite');
const bgAgni = document.getElementById('bgAgni');
// Additional background elements
const bgAgniBirth = document.getElementById('bgAgniBirth');
const bgApsaraBg = document.getElementById('bgApsaraBg');
const bgBlueWhiteMeditationVoid = document.getElementById('bgBlueWhiteMeditationVoid');
const bgCave = document.getElementById('bgCave');
const bgCelestialGrayLotusChamber = document.getElementById('bgCelestialGrayLotusChamber');
const bgCosmicBalance = document.getElementById('bgCosmicBalance');
const bgDialogue = document.getElementById('bgDialogue');
const bgEarthyRitualGrayPlain = document.getElementById('bgEarthyRitualGrayPlain');
const bgFestivalOfJoy = document.getElementById('bgFestivalOfJoy');
const bgGandharvaBg = document.getElementById('bgGandharvaBg');
const bgGoldenHorizonHalo = document.getElementById('bgGoldenHorizonHalo');
const bgHeroicMindBattlefield = document.getElementById('bgHeroicMindBattlefield');
const bgHumanHarmonyRealm = document.getElementById('bgHumanHarmonyRealm');
const bgIndraThunder1 = document.getElementById('bgIndraThunder1');
const bgLibraryOfHymns = document.getElementById('bgLibraryOfHymns');
const bgMeditationArea = document.getElementById('bgMeditationArea');
const bgPaleGoldAuraRoom = document.getElementById('bgPaleGoldAuraRoom');
const bgPrismaticMantraField = document.getElementById('bgPrismaticMantraField');
const bgRitualAndOrder = document.getElementById('bgRitualAndOrder');
const bgRiverOfDeities = document.getElementById('bgRiverOfDeities');
const bgShadowVoidFlashbacks = document.getElementById('bgShadowVoidFlashbacks');
const bgSilverMistSpace = document.getElementById('bgSilverMistSpace');
const bgSkyOfWinds = document.getElementById('bgSkyOfWinds');
const bgSomaDreamRealm = document.getElementById('bgSomaDreamRealm');
const bgSpaceVoid = document.getElementById('bgSpaceVoid');
const bgTransition = document.getElementById('bgTransition');
const bgUniversalBalanceRoom = document.getElementById('bgUniversalBalanceRoom');
const bgWhiteLightChamber = document.getElementById('bgWhiteLightChamber');

const player = document.getElementById('player');
const apsara = document.getElementById('apsara');
const gandharva = document.getElementById('gandharva');
// Apsara sprite variants
const apsaraBlessingPeace = document.getElementById('apsaraBlessingPeace');
const apsaraGuidingGlow = document.getElementById('apsaraGuidingGlow');
const apsaraListeningPose = document.getElementById('apsaraListeningPose');
const apsaraListeningSerene = document.getElementById('apsaraListeningSerene');
const apsaraProtectiveAura = document.getElementById('apsaraProtectiveAura');
const apsaraRevelationLight = document.getElementById('apsaraRevelationLight');
const apsaraReverentPose = document.getElementById('apsaraReverentPose');
const apsaraTeachingPose = document.getElementById('apsaraTeachingPose');
// Gandharva sprite variants
const gandharvaBlessingLight = document.getElementById('gandharvaBlessingLight');
const gandharvaContemplativeCalm = document.getElementById('gandharvaContemplativeCalm');
const gandharvaExplainingPose = document.getElementById('gandharvaExplainingPose');
const gandharvaGuiding = document.getElementById('gandharvaGuiding');
const gandharvaListeningPose = document.getElementById('gandharvaListeningPose');
const gandharvaListeningSerene = document.getElementById('gandharvaListeningSerene');
const gandharvaResonanceAura = document.getElementById('gandharvaResonanceAura');
const gandharvaSilentObserve = document.getElementById('gandharvaSilentObserve');
const gandharvaTeachingGesture = document.getElementById('gandharvaTeachingGesture');




const speaker = document.getElementById('speaker');
const textBox = document.getElementById('dialogueText');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const choicesEl = document.getElementById('choices');
const choiceTitle = document.getElementById('choiceTitle');
const choiceGrid = document.getElementById('choiceGrid');
const puzzleEl = document.getElementById('puzzle');
const mantraGrid = document.getElementById('mantraGrid');
const puzzleSubmit = document.getElementById('puzzleSubmit');
const puzzleHintBtn = document.getElementById('puzzleHintBtn');
const puzzleSkipBtn = document.getElementById('puzzleSkipBtn');
const puzzleHint = document.getElementById('puzzleHint');
const showMeaningBtn = document.getElementById('showMeaningBtn');
const closeMeaningBtn = document.getElementById('closeMeaningBtn');

const hudHeart = document.getElementById('heart');
const hudMind = document.getElementById('mind');
const hudBalance = document.getElementById('balance');
const mandalaName = document.getElementById('mandalaName');

// Hymn Info HUD
const currentHymnIndex = document.getElementById('currentHymnIndex');
const currentMantra = document.getElementById('currentMantra');

const menuBtn = document.getElementById('menuBtn');
const codexBtn = document.getElementById('codexBtn');
const saveBtn = document.getElementById('saveBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuDropdown = document.getElementById('mobileMenuDropdown');
const mobileMenuBtn_item = document.getElementById('mobileMenuBtn_item');
const mobileCodexBtn = document.getElementById('mobileCodexBtn');
const mobileSaveBtn = document.getElementById('mobileSaveBtn');
const mobileVNMenuBtn = document.getElementById('mobileVNMenuBtn');
const mobileFullscreenBtn = document.getElementById('mobileFullscreenBtn');
const menuModal = document.getElementById('menuModal');
const codexModal = document.getElementById('codexModal');
const meaningModal = document.getElementById('meaningModal');
const menuGrid = document.getElementById('menuGrid');
const codexEntries = document.getElementById('codexEntries');
const toast = document.getElementById('toast');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const closeCodexBtn = document.getElementById('closeCodexBtn');

// VN Menu Elements
const vnMenuBtn = document.getElementById('vnMenuBtn');
const vnOverlay = document.getElementById('vnOverlay');

// Splash Elements
const splash = document.getElementById('splash');
const startBtn = document.getElementById('startBtn');
const splashIntro1 = document.getElementById('splashIntro1');
const splashIntro2 = document.getElementById('splashIntro2');


const cineEls = [
    document.getElementById('cine1'),
    document.getElementById('cine2'),
    document.getElementById('cine3'),
    document.getElementById('cine4')
];

/* ---------- HELPERS ---------- */
function show(el) { el.classList.add('show'); el.style.display = ''; }
function hide(el) { el.classList.remove('show'); el.style.display = 'none'; }
function toastMsg(msg, t = 1600) { toast.style.display = 'block'; toast.textContent = msg; setTimeout(() => toast.style.display = 'none', t); }
function sanitizeEnglish(input) {
    try {
        if (!input) return '';
        let s = String(input);
        s = s.normalize('NFD');
        s = s.replace(/[—–−―]/g, '-');
        s = s.replace(/[…⋯]/g, '...');
        s = s.replace(/["""]/g, '"');
        s = s.replace(/[''']/g, "'");
        s = s.replace(/Ṛta/gi, 'Rta');
        s = s.replace(/ṛta/gi, 'rta');
        s = s.replace(/ṁ|ṃ/g, 'm');
        s = s.replace(/ī|ī/g, 'i');
        s = s.replace(/ā|ā/g, 'a');
        s = s.replace(/ū|ū/g, 'u');
        s = s.replace(/ś|ś/g, 's');
        s = s.replace(/ṇ/g, 'n');
        s = s.replace(/ṛ/g, 'r');
        s = s.replace(/ṅ/g, 'n');
        s = s.replace(/ḷ/g, 'l');
        s = s.replace(/ḷe/g, 'le');
        s = s.replace(/īḷe/g, 'ile');
        s = s.replace(/ṃ/g, 'm');
        s = s.replace(/ḥ/g, 'h');
        s = s.replace(/ṭ/g, 't');
        s = s.replace(/ḍ/g, 'd');
        s = s.replace(/Ṣ/g, 'S');
        s = s.replace(/ṣ/g, 's');
        s = s.replace(/[\u0300-\u036f]/g, '');
        s = s.replace(/[^\x20-\x7E]/g, '');
        s = s.replace(/\s+/g, ' ');
        s = s.trim();
        return s;
    } catch (e) {
        return String(input || '').replace(/[^\x20-\x7E]/g, '').trim();
    }
}
function updateHUD() {
    // Sync state.mandala with state.currentMandala (mandala files 2-10 set currentMandala)
    if (state.currentMandala && state.currentMandala !== state.mandala) {
        state.mandala = state.currentMandala;
    }
    // Fallback: extract mandala number from current scene key
    if (!state.mandala && state.currentScene) {
        const m = state.currentScene.match(/^mandala(\d+)/);
        if (m) state.mandala = parseInt(m[1]);
    }

    if (hudHeart) hudHeart.textContent = state.heart;
    if (hudMind) hudMind.textContent = state.mind;
    if (hudBalance) hudBalance.textContent = state.unity;
    if (mandalaName) mandalaName.textContent = state.mandala ? `Mandala ${state.mandala}` : '—';

    // Update Hymn in main HUD
    const hymnInHud = document.getElementById('hymnInHud');
    if (hymnInHud) {
        hymnInHud.textContent = state.currentHymn || '—';
    }

    // HUD visibility: hide during splash/character creation, show during gameplay
    const hudEl = document.getElementById('hud');
    if (hudEl) {
        const isInGame = state.currentScene && state.currentScene !== 'intro_cinematic' && state.mandala > 0;
        hudEl.style.display = isInGame ? '' : 'none';
    }
}
function updateHymnInfo(hymnId, mantraText) {
    // Auto-extract hymn ID from current scene if not provided
    let hid = hymnId || state.currentHymn || '';

    // Parse hymn from scene key if not explicitly set
    // Scene keys like: mandala1_hymn1_5, mandala2_hymn2_12, etc.
    if (!hymnId && state.currentScene) {
        const sceneMatch = state.currentScene.match(/mandala(\d+)_hymn\d+_(\d+)/);
        if (sceneMatch) {
            const mandalaNum = sceneMatch[1];
            const hymnNum = sceneMatch[2];
            hid = `${mandalaNum}.${hymnNum}`;
        }
    }

    if (hymnId) state.currentHymn = hymnId;
    else if (hid) state.currentHymn = hid;

    if (mantraText) state.currentMantra = mantraText;

    // Update display
    const hymnEl = document.getElementById('currentHymnIndex');
    const mantraEl = document.getElementById('currentMantra');

    if (hymnEl) hymnEl.textContent = hid || '—';

    let mantraTxt = mantraText || state.currentMantra || '';
    let deity = '';

    try {
        // Get mantra from data based on mandala
        const parts = hid.split('.');
        const mandalaNum = parts[0];
        const hymnNum = parseInt(parts[1], 10);

        // Check Mandala 2+
        if (mandalaNum >= 2 && window[`mandala${mandalaNum}Data`]) {
            const mandalaData = window[`mandala${mandalaNum}Data`];
            if (mandalaData.hymns) {
                const hymn = mandalaData.hymns.find(h => h.id === hymnNum);
                if (hymn) {
                    deity = hymn.dev || hymn.deity || '';
                    if (!mantraTxt && hymn.stanzas && hymn.stanzas[0]) {
                        mantraTxt = (hymn.stanzas[0].rom || hymn.stanzas[0].romanized || '').split(/\s+/).slice(0, 5).join(' ');
                    }
                }
            }
        }
        // Check the active Mandala 1 chapter data first
        else if (mandalaNum === '1' && typeof window.getMandala1Hymn === 'function') {
            const hymn = window.getMandala1Hymn(hymnNum);
            if (hymn) {
                deity = hymn.dev || hymn.deity || '';
                if (!mantraTxt && hymn.stanzas && hymn.stanzas[0]) {
                    const firstVerse = hymn.stanzas[0];
                    mantraTxt = (
                        firstVerse.rom ||
                        firstVerse.romanized ||
                        firstVerse.text ||
                        firstVerse.translation ||
                        firstVerse.english ||
                        ''
                    ).split(/\s+/).slice(0, 5).join(' ');
                }
            }
        }
        // Check rigvedaData for Mandala 1
        else if (mandalaNum === '1' && window.rigvedaData && window.rigvedaData.mandalas) {
            const mandala1 = window.rigvedaData.mandalas.find(m => m.id === 1);
            if (mandala1 && mandala1.hymns) {
                const hymn = mandala1.hymns.find(h => h.id === hymnNum);
                if (hymn) {
                    deity = hymn.deity || '';
                    if (!mantraTxt && hymn.stanzas && hymn.stanzas[0]) {
                        mantraTxt = (hymn.stanzas[0].romanized || '').split(/\s+/).slice(0, 5).join(' ');
                    }
                }
            }
        }
        // Fallback to codex data
        else if (hid && window.codexData && window.codexData.mandalas && window.codexData.mandalas[mandalaNum]) {
            const mandalaCodex = window.codexData.mandalas[mandalaNum];
            if (mandalaCodex.hymns && mandalaCodex.hymns[hid]) {
                const h = mandalaCodex.hymns[hid];
                if (!mantraTxt) {
                    mantraTxt = (h.sanskrit || h.romanized || '').split(/\s+/).slice(0, 5).join(' ');
                }
            }
        }
    } catch (e) {
        console.warn('Error in updateHymnInfo:', e);
    }

    if (mantraEl) mantraEl.textContent = sanitizeEnglish(mantraTxt || 'Reciting...');

    // Track mantras encountered (Fix #3)
    if (mantraTxt && mantraTxt !== 'Reciting...') {
        state.stats.mantrasEncountered = (state.stats.mantrasEncountered || 0) + 1;
    }
}

// Set the current speaker and update sprite brightness
function setSpeaker(who) {
    // Update speaker name display
    const speakerEl = document.getElementById('speaker');
    if (speakerEl) {
        speakerEl.textContent = who || '';
    }

    // Get all character sprites
    const playerSprite = document.getElementById('player');
    const apsaraSprite = document.getElementById('apsara');
    const gandharvaSprite = document.getElementById('gandharva');

    // Remove all speaking/non-speaking classes first
    [playerSprite, apsaraSprite, gandharvaSprite].forEach(sprite => {
        if (sprite) {
            sprite.classList.remove('speaking', 'non-speaking');
        }
    });

    // Determine who is speaking and apply classes
    const whoLower = (who || '').toLowerCase();

    // Set speaking class on the active speaker, non-speaking on others
    if (whoLower.includes('apsara')) {
        if (apsaraSprite) apsaraSprite.classList.add('speaking');
        if (gandharvaSprite && gandharvaSprite.classList.contains('show')) gandharvaSprite.classList.add('non-speaking');
        if (playerSprite && playerSprite.classList.contains('show')) playerSprite.classList.add('non-speaking');
    } else if (whoLower.includes('gandharva')) {
        if (gandharvaSprite) gandharvaSprite.classList.add('speaking');
        if (apsaraSprite && apsaraSprite.classList.contains('show')) apsaraSprite.classList.add('non-speaking');
        if (playerSprite && playerSprite.classList.contains('show')) playerSprite.classList.add('non-speaking');
    } else if (whoLower.includes('seeker') || whoLower.includes('you') || whoLower === state.player.name.toLowerCase()) {
        if (playerSprite) playerSprite.classList.add('speaking');
        if (apsaraSprite && apsaraSprite.classList.contains('show')) apsaraSprite.classList.add('non-speaking');
        if (gandharvaSprite && gandharvaSprite.classList.contains('show')) gandharvaSprite.classList.add('non-speaking');
    } else {
        // Narration or unknown - no specific speaker, all normal
        // Don't darken anyone for narration
    }
}

function saveAuto() {
    try {
        // Capture current visual state before saving
        state.currentBgId = getCurrentBGId ? getCurrentBGId() : null;
        state.visibleSpriteIds = getVisibleSpriteIds ? getVisibleSpriteIds() : [];
        // Capture stanza progress
        if (window.unlockedStanzas) {
            state.unlockedStanzas = Array.from(window.unlockedStanzas);
        }
        if (window.unlockedContent) {
            state.unlockedContent = {
                stanzas: Array.from(window.unlockedContent.stanzas || []),
                cgs: Array.from(window.unlockedContent.cgs || []),
                scenes: Array.from(window.unlockedContent.scenes || []),
                lore: Array.from(window.unlockedContent.lore || []),
                totalStanzasUnlocked: window.unlockedContent.totalStanzasUnlocked || 0
            };
        }
        localStorage.setItem(state.autosaveKey, JSON.stringify(state));
    } catch (e) {
        console.warn('Autosave failed:', e);
    }
}

// Load autosave from localStorage and restore VN state
function loadAuto() {
    try {
        const raw = localStorage.getItem(state.autosaveKey);
        if (raw) {
            const saved = JSON.parse(raw);
            // Restore core state properties
            if (saved.currentScene) state.currentScene = saved.currentScene;
            if (saved.mandala !== undefined) state.mandala = saved.mandala;
            if (saved.currentMandala !== undefined) state.currentMandala = saved.currentMandala;
            if (saved.heart !== undefined) state.heart = saved.heart;
            if (saved.mind !== undefined) state.mind = saved.mind;
            if (saved.unity !== undefined) state.unity = saved.unity;
            if (saved.codex) state.codex = saved.codex;
            if (saved.gallery) state.gallery = saved.gallery;
            if (saved.currentHymn) state.currentHymn = saved.currentHymn;
            if (saved.currentMantra) state.currentMantra = saved.currentMantra;
            if (saved.step !== undefined) state.step = saved.step;
            if (saved.settings) state.settings = { ...state.settings, ...saved.settings };
            if (saved.achievements) state.achievements = { ...state.achievements, ...saved.achievements };
            if (saved.unlockedCGs) state.unlockedCGs = saved.unlockedCGs;
            if (saved.unlockedIllusions) state.unlockedIllusions = saved.unlockedIllusions;
            // Restore previously missing fields
            if (saved.visitedScenes) state.visitedScenes = saved.visitedScenes;
            if (saved.player) state.player = { ...state.player, ...saved.player };
            if (saved.blessings) state.blessings = { ...state.blessings, ...saved.blessings };
            if (saved.stats) state.stats = { ...state.stats, ...saved.stats };
            if (saved.storyEvents) state.storyEvents = saved.storyEvents;
            if (saved.completedTrials) state.completedTrials = saved.completedTrials;
            if (saved.accessibility) state.accessibility = { ...state.accessibility, ...saved.accessibility };
            if (saved.awardedChoices) state.awardedChoices = saved.awardedChoices;
            if (saved.codexEntries && !saved.codex) state.codex = saved.codexEntries;
            syncCodexStore();
            // Restore stanza progress
            if (saved.unlockedStanzas) {
                window.unlockedStanzas = new Set(saved.unlockedStanzas);
            }
            if (saved.unlockedContent) {
                window.unlockedContent = {
                    stanzas: new Set(saved.unlockedContent.stanzas || []),
                    cgs: new Set(saved.unlockedContent.cgs || []),
                    scenes: new Set(saved.unlockedContent.scenes || []),
                    lore: new Set(saved.unlockedContent.lore || []),
                    totalStanzasUnlocked: saved.unlockedContent.totalStanzasUnlocked || 0
                };
            }
            console.log('Autosave loaded:', state.currentScene, 'step:', state.step);
            return true;
        }
    } catch (e) {
        console.warn('Failed to load autosave:', e);
    }
    return false;
}

// Check URL param for resume request (from hymn viewer)
function shouldResumeFromSave() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('resume') === 'true' || localStorage.getItem('rta_resume_flag') === 'true';
}

// Clear resume flag after using it
function clearResumeFlag() {
    localStorage.removeItem('rta_resume_flag');
    // Clean URL without reload
    if (window.history && window.history.replaceState) {
        const url = new URL(window.location);
        url.searchParams.delete('resume');
        window.history.replaceState({}, '', url);
    }
}

/* ---------- SPRITE / BG helpers ---------- */
function isMobile() {
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;

    // In landscape mode on mobile, treat as desktop for sprite display (show multiple sprites)
    // Landscape = width > height, and small height indicates mobile landscape
    const isLandscape = window.innerWidth > window.innerHeight;
    const isMobileLandscape = isMobileDevice && isLandscape && window.innerHeight <= 500;

    // Return false for mobile landscape so sprites display like desktop (one by one like VN style)
    if (isMobileLandscape) {
        return false;
    }

    return isMobileDevice;
}

function showSprite(el) {
    if (isMobile()) {
        document.querySelectorAll('.sprite').forEach(s => {
            if (s !== el) {
                hideSprite(s);
            }
        });
    }
    el.classList.add('show');
    el.style.opacity = 1;
    el.style.visibility = 'visible';
    if (!el.classList.contains('breathing')) {
        el.classList.add('breathing');
    }
}
function hideSprite(el) {
    el.classList.remove('show', 'breathing', 'speaking', 'non-speaking', 'happy', 'serious', 'thoughtful');
    el.style.opacity = 0;
    el.style.visibility = 'hidden';
}
function switchBG(bgEl) {
    let bgElement = bgEl;
    if (typeof bgEl === 'string') {
        bgElement = document.getElementById(bgEl);
    }

    if (!bgElement) {
        console.warn('switchBG: Background element not found:', bgEl);
        return;
    }

    if (bgElement.classList.contains('show')) return;

    document.querySelectorAll('.bg').forEach(b => {
        b.classList.remove('show');
    });

    if (window.bgSwitchTimer) {
        clearTimeout(window.bgSwitchTimer);
        window.bgSwitchTimer = null;
    }

    window.bgSwitchTimer = setTimeout(() => {
        if (bgElement) {
            bgElement.classList.add('show');
            bgElement.style.display = '';
            bgElement.style.opacity = '1';
            bgElement.style.visibility = 'visible';

            // Update audio ambience based on BG
            if (window.audio && window.audio.updateAmbienceFromBG) {
                window.audio.updateAmbienceFromBG(bgElement.id || '');
            }
            // Update visual weather based on BG
            if (window.effects && window.effects.setWeather) {
                let weatherType = 'none';
                const bgId = (bgElement.id || '').toLowerCase();
                if (bgId.includes('fire') || bgId.includes('agni')) weatherType = 'fire';
                else if (bgId.includes('void') || bgId.includes('space')) weatherType = 'void';
                else if (bgId.includes('water') || bgId.includes('river')) weatherType = 'water';
                else if (bgId.includes('forest') || bgId.includes('nature') || bgId.includes('garden')) weatherType = 'nature';

                window.effects.setWeather(weatherType);
                if (window.effects.setTheme) window.effects.setTheme(weatherType);
                if (window.effects.startCinematicPan) window.effects.startCinematicPan(bgElement);
            }
        }
        window.bgSwitchTimer = null;
    }, 80);
}

/* ---------- Global Wish Trigger ---------- */
window.triggerWish = function (itemName, type) {
    if (window.effects && window.effects.playWishAnimation) {
        window.effects.playWishAnimation('UNLOCKED', itemName, null, type || 'gold');
        if (window.audio && window.audio.playCinematicFlash) window.audio.playCinematicFlash();
    }
};

/* ---------- Sprite Switching Function ---------- */
function switchSprite(character, spriteVariant) {
    let spriteElement = spriteVariant;
    if (typeof spriteVariant === 'string') {
        spriteElement = document.getElementById(spriteVariant);
    }

    if (!spriteElement) {
        console.warn('switchSprite: Sprite element not found:', spriteVariant);
        return;
    }

    if (isMobile()) {
        document.querySelectorAll('.sprite').forEach(sprite => {
            if (sprite && sprite !== spriteElement) {
                hideSprite(sprite);
            }
        });
    } else {
        const characterClass = character === 'apsara' ? '.sprite.apsara' : '.sprite.gandharva';
        document.querySelectorAll(characterClass).forEach(sprite => {
            if (sprite && sprite !== spriteElement) {
                sprite.classList.remove('show', 'breathing', 'speaking', 'non-speaking', 'happy', 'serious', 'thoughtful');
                sprite.style.opacity = '0';
                sprite.style.visibility = 'hidden';
                sprite.style.display = 'none';
            }
        });
    }

    if (spriteElement) {
        spriteElement.style.display = '';
        spriteElement.style.opacity = '1';
        spriteElement.style.visibility = 'visible';
        spriteElement.classList.add('show');
        if (!spriteElement.classList.contains('breathing')) {
            spriteElement.classList.add('breathing');
        }
    }
}

/* ---------- Sprite Effects ---------- */
function setSpriteEmotion(sprite, emotion) {
    sprite.classList.remove('happy', 'serious', 'thoughtful');
    if (emotion) {
        sprite.classList.add(emotion);
    }
}

function highlightSpeaker(speakerName) {
    const allApsaraSprites = [apsara, apsaraBlessingPeace, apsaraGuidingGlow, apsaraListeningPose, apsaraListeningSerene, apsaraProtectiveAura, apsaraRevelationLight, apsaraReverentPose, apsaraTeachingPose];
    const allGandharvaSprites = [gandharva, gandharvaBlessingLight, gandharvaContemplativeCalm, gandharvaExplainingPose, gandharvaGuiding, gandharvaListeningPose, gandharvaListeningSerene, gandharvaResonanceAura, gandharvaSilentObserve, gandharvaTeachingGesture];

    player.classList.remove('speaking', 'non-speaking');
    allApsaraSprites.forEach(s => { if (s) s.classList.remove('speaking', 'non-speaking'); });
    allGandharvaSprites.forEach(s => { if (s) s.classList.remove('speaking', 'non-speaking'); });

    if (speakerName === 'Player' || speakerName === '???') {
        player.classList.add('speaking');
        allApsaraSprites.forEach(s => { if (s) s.classList.add('non-speaking'); });
        allGandharvaSprites.forEach(s => { if (s) s.classList.add('non-speaking'); });
    } else if (speakerName === 'Apsara') {
        const visibleApsara = allApsaraSprites.find(s => s && s.classList.contains('show'));
        if (visibleApsara) visibleApsara.classList.add('speaking');
        player.classList.add('non-speaking');
        allGandharvaSprites.forEach(s => { if (s) s.classList.add('non-speaking'); });
    } else if (speakerName === 'Gandharva') {
        const visibleGandharva = allGandharvaSprites.find(s => s && s.classList.contains('show'));
        if (visibleGandharva) visibleGandharva.classList.add('speaking');
        player.classList.add('non-speaking');
        allApsaraSprites.forEach(s => { if (s) s.classList.add('non-speaking'); });
    }

    playCharacterSFX(speakerName);
}

function playCharacterSFX(character) {
    if (window.audio && window.audio.playChime) {
        window.audio.playChime(character);
    }
}

/* ---------- Typewriter Effect ---------- */
function setSpeaker(name) {
    speaker.textContent = name ? `- ${sanitizeEnglish(name)}` : '-';
    if (name === 'Player' || name === '???') { showSprite(player); }
    else if (name === 'Apsara') {
        const visibleApsara = document.querySelector('.sprite.apsara.show');
        if (visibleApsara) {
            showSprite(visibleApsara);
        } else {
            switchSprite('apsara', apsara);
        }
    }
    else if (name === 'Gandharva') {
        const visibleGandharva = document.querySelector('.sprite.gandharva.show');
        if (visibleGandharva) {
            showSprite(visibleGandharva);
        } else {
            switchSprite('gandharva', gandharva);
        }
    }
    highlightSpeaker(name);
}

function typeText(txt, callback) {
    if (!textBox) {
        if (callback) callback();
        return;
    }

    textBox.textContent = "";

    let clean = sanitizeEnglish(txt || '');
    clean = clean.replace(/[^\x20-\x7E]/g, '');

    if (!clean || clean.trim().length === 0) {
        clean = '[Text unavailable]';
    }

    const chars = Array.from(clean);
    let i = 0;

    if (window.typeTextInterval) {
        clearInterval(window.typeTextInterval);
    }

    window.typeTextInterval = setInterval(() => {
        if (i < chars.length) {
            const char = chars[i];
            if (char && char.charCodeAt(0) >= 32 && char.charCodeAt(0) <= 126) {
                // Bloom effect: wrap current char in span, remove span from previous
                const currentText = textBox.textContent; // clean text
                const newChar = `<span class="type-bloom">${char}</span>`;
                // We need to keep HTML structure if we used it, but here we append clean text + bloom char
                // Easier: append clean char to cleanup logic, but momentary bloom is tricky with textContent
                // Logic: 
                // 1. Remove .type-bloom from entire innerHTML (make it permanent text)
                // 2. Append new char as .type-bloom

                // Fast way:
                const prevHtml = textBox.innerHTML.replace(/<span class="type-bloom">(.+?)<\/span>/g, '$1');
                textBox.innerHTML = prevHtml + newChar;
            }
            if (window.audio && window.audio.playType && (i % 3 === 0)) {
                window.audio.playType();
            }
            i++;
        } else {
            clearInterval(window.typeTextInterval);
            window.typeTextInterval = null;
            try { if (typeof highlightMantraInDialogue === 'function') highlightMantraInDialogue(); } catch (e) { }
            if (callback) callback();
        }
    }, state.settings.textSpeed || 35);
}

/* Highlight mantra words in the current dialogue line */
function highlightMantraInDialogue() {
    try {
        if (!textBox || !currentMantra) return;
        const line = textBox.textContent || '';
        const mantraLine = (currentMantra.textContent || '').trim();
        if (!line || !mantraLine) return;
        const words = mantraLine.split(/\s+/).filter(w => w && w.length >= 3);
        if (!words.length) return;
        const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const uniq = Array.from(new Set(words.map(w => w.toLowerCase())));
        const pattern = new RegExp('\\b(' + uniq.map(esc).join('|') + ')\\b', 'gi');
        const highlighted = (line).replace(pattern, (m) => `<span class="mantra-hl">${m}</span>`);
        textBox.innerHTML = highlighted;
    } catch (e) { }
}

/* ---------- Cinematic helpers ---------- */
function showCinematicLine(i) {
    cineEls.forEach(e => e.classList.remove('show'));
    setTimeout(() => cineEls[i].classList.add('show'), 80);
}

/* ---------- Main scene engine (Enhanced with Typewriter and BG) ---------- */
let currentStepIndex = 0;
let currentSceneArray = (window.scenes && window.scenes.intro_cinematic) || [];
let sceneExecutionToken = 0;

/* ---------- HISTORY STACK FOR BACK BUTTON ---------- */
let stepHistory = [];
let lastBgId = null;
let lastVisibleSprites = [];

// Check if any blocking UI is open (choices, puzzle, menu, minigame)
function isInputBlocked() {
    const choicesOpen = choicesEl && choicesEl.classList.contains('show');
    const puzzleOpen = puzzleEl && puzzleEl.classList.contains('show');
    const genshinOpen = document.getElementById('genshinMenu')?.classList.contains('active');
    const minigameOpen = document.getElementById('vn-game-layer') !== null;
    return choicesOpen || puzzleOpen || genshinOpen || minigameOpen;
}

// Extended check: also includes modals and overlays (used ONLY in keyboard/auto-advance handlers)
function isAnyUIOpen() {
    if (isInputBlocked()) return true;
    const menuOpen = document.getElementById('menuModal')?.classList.contains('show');
    const codexOpen = document.getElementById('codexModal')?.classList.contains('show');
    const meaningOpen = document.getElementById('meaningModal')?.classList.contains('show');
    const vnOpen = document.getElementById('vnOverlay')?.style.display === 'flex';
    return menuOpen || codexOpen || meaningOpen || vnOpen;
}

// Check if minigame layer is active
function isMinigameActive() {
    return document.getElementById('vn-game-layer') !== null;
}

// Reset all input-blocking state flags
function resetInputState() {
    if (typeof state !== 'undefined') {
        state.isWaitingForInput = false;
        state.isChoosing = false;
        state.askDialogueActive = false;
    }
    // Re-enable buttons
    const autoBtn = document.getElementById('autoBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (autoBtn) autoBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;
    if (backBtn) backBtn.disabled = false;
}

// Close mobile menu dropdown
function closeMobileMenu() {
    if (mobileMenuDropdown) mobileMenuDropdown.classList.remove('show');
}

// Expose to window
window.isInputBlocked = isInputBlocked;
window.isMinigameActive = isMinigameActive;
window.resetInputState = resetInputState;
window.closeMobileMenu = closeMobileMenu;

// Get current visible background ID
function getCurrentBGId() {
    const allBgs = document.querySelectorAll('.bg');
    for (let bg of allBgs) {
        if (bg.classList.contains('show') && bg.style.display !== 'none') {
            return bg.id;
        }
    }
    return null;
}

// Get current visible sprite IDs
function getVisibleSpriteIds() {
    const allSprites = document.querySelectorAll('.sprite');
    const visible = [];
    for (let sp of allSprites) {
        if (sp.classList.contains('show') && sp.style.display !== 'none') {
            visible.push(sp.id);
        }
    }
    return visible;
}

// Save current state to history before advancing
function saveStepToHistory() {
    // Limit history size to prevent memory issues
    if (stepHistory.length > 50) stepHistory.shift();

    stepHistory.push({
        sceneKey: state.currentScene,
        stepIndex: currentStepIndex,
        bgId: getCurrentBGId(),
        spriteIds: getVisibleSpriteIds()
    });
}

// Restore state from history entry
function restoreFromHistory(entry) {
    if (!entry) return;

    // Restore background
    if (entry.bgId) {
        const bgEl = document.getElementById(entry.bgId);
        if (bgEl) switchBG(bgEl);
    }

    // Restore sprites
    const allSprites = document.querySelectorAll('.sprite');
    allSprites.forEach(sp => {
        if (entry.spriteIds.includes(sp.id)) {
            showSprite(sp);
        } else {
            hideSprite(sp);
        }
    });
}

function enterScene(sceneKey, startStep = 0) {
    if (!window.scenes) {
        console.warn('window.scenes not yet available, verifying in 100ms');
        setTimeout(() => { if (window.scenes) enterScene(sceneKey, startStep); }, 100);
        return;
    }
    if (!window.scenes[sceneKey]) return console.warn('Missing scene:', sceneKey);

    // SAFETY: Clear any pending Ask/overlay state on scene change
    if (state.askDialogueActive) {
        state.askDialogueActive = false;
        if (typeof genshinUsedOptions !== 'undefined') genshinUsedOptions = new Set();
    }
    resetInputState(); // Reset all blocking flags
    closeMobileMenu(); // Close any mobile menu

    // Stop any active typewriter
    if (window.typewriterTimeout) {
        clearTimeout(window.typewriterTimeout);
        window.typewriterTimeout = null;
    }

    // Close any open overlays
    if (choicesEl) choicesEl.classList.remove('show');
    const genshinMenu = document.getElementById('genshinMenu');
    if (genshinMenu) genshinMenu.classList.remove('active');

    currentSceneArray = window.scenes[sceneKey];
    currentStepIndex = startStep || 0;
    sceneExecutionToken++;
    state.currentScene = sceneKey;
    state.step = currentStepIndex; // Sync state

    updateHymnInfo();
    updateHUD(); // Also update main HUD

    // Play scene change SFX
    if (window.audio && window.audio.playSceneChange) {
        window.audio.playSceneChange();
    }

    if (state.importantScenes.includes(sceneKey)) {
        showSprite(player);
    } else {
        hideSprite(player);
    }

    if (sceneKey.startsWith('mandala')) {
        backBtn.style.display = '';
    } else {
        backBtn.style.display = 'none';
    }

    // Track scenes unlocked and autosave on scene transitions (Fix #8)
    state.stats.scenesUnlocked = (state.stats.scenesUnlocked || 0) + 1;
    saveAuto();

    runStep(sceneExecutionToken);
}

function runStep(expectedToken = sceneExecutionToken) {
    if (expectedToken !== sceneExecutionToken) return;

    const step = currentSceneArray[currentStepIndex];
    if (!step) {
        onSceneEnd(state.currentScene);
        return;
    }

    const sceneBeforeAction = state.currentScene;
    const sceneArrayBeforeAction = currentSceneArray;
    const stepBeforeAction = currentStepIndex;

    if (step.action) {
        try {
            step.action();
        } catch (err) {
            console.error('Step action failed:', err);
        }
    }

    // Action may synchronously change scene (many scene lines call enterScene in action).
    // Abort stale render for the previous scene in that case.
    if (
        expectedToken !== sceneExecutionToken ||
        state.currentScene !== sceneBeforeAction ||
        currentSceneArray !== sceneArrayBeforeAction ||
        currentStepIndex !== stepBeforeAction
    ) {
        return;
    }

    updateHymnInfo();
    setSpeaker(step.who);

    // Update state step for persistence
    state.step = currentStepIndex;

    // --- Stats tracking (Fix #3) ---
    state.stats.dialoguesViewed = (state.stats.dialoguesViewed || 0) + 1;
    if (step.text) {
        state.stats.wordsRead = (state.stats.wordsRead || 0) + step.text.split(/\s+/).length;
    }
    state.stats.lastPlayedDate = new Date().toISOString();

    if (nextBtn) nextBtn.disabled = true;

    typeText(step.text, () => {
        if (expectedToken !== sceneExecutionToken) return;
        if (typeof step.afterText === 'function') {
            try {
                step.afterText();
            } catch (err) {
                console.error('Step afterText failed:', err);
            }
            if (expectedToken !== sceneExecutionToken) return;
        }
        nextBtn.disabled = false;
    });
}

/* Next / Back Buttons */
nextBtn.onclick = () => {
    // Block if any UI overlay is open
    if (isInputBlocked()) return;
    if (state.isWaitingForInput || state.isChoosing) return;
    if (nextBtn.disabled) return;

    nextBtn.disabled = true;

    // Save current state to history before advancing
    saveStepToHistory();

    currentStepIndex++;
    if (currentStepIndex < currentSceneArray.length) runStep(sceneExecutionToken);
    else onSceneEnd(state.currentScene);
};

backBtn.onclick = () => {
    // Block if any UI overlay is open
    if (isInputBlocked()) return;

    // Can't go back if no history
    if (stepHistory.length === 0) {
        toastMsg('Cannot go back further', 1000);
        return;
    }

    // Pop and restore previous state
    const prevState = stepHistory.pop();

    // Check if we're going back to a different scene
    if (prevState.sceneKey !== state.currentScene) {
        // Go to previous scene at the saved step
        currentSceneArray = window.scenes[prevState.sceneKey] || [];
        state.currentScene = prevState.sceneKey;
    }

    currentStepIndex = prevState.stepIndex;
    state.step = currentStepIndex;

    // Restore visual state (BG and sprites)
    restoreFromHistory(prevState);

    // Re-run the step to show the dialogue
    const step = currentSceneArray[currentStepIndex];
    if (step) {
        const backToken = sceneExecutionToken;
        if (nextBtn) nextBtn.disabled = true;
        setSpeaker(step.who);
        typeText(step.text, () => {
            if (backToken !== sceneExecutionToken) return;
            nextBtn.disabled = false;
        });
    }
};
if (backBtn) backBtn.dataset.navHandler = 'history';
/* End Next/Back handlers */

/* ---------- Scene end routing (Fix #9: Generic routing for all mandalas) ---------- */
function onSceneEnd(sceneKey) {
    if (sceneKey === 'intro_cinematic') {
        state.mandala = 1;
        updateHUD();
        addStoryEvent('You awakened in the Ether of Ṛta.', 0);
        switchSprite('apsara', apsara); switchSprite('gandharva', gandharva);
        setTimeout(() => enterScene('mandala1_opening'), 700);
        return;
    }
    // Generic hymn routing for all mandalas (Fix #9)
    const hymnMatch = sceneKey.match(/^mandala(\d+)_hymn\d+_/);
    if (hymnMatch) {
        if (typeof goToNextHymn === 'function') {
            goToNextHymn();
        } else {
            showMenu();
        }
        return;
    }
    // Generic conclusion routing for all mandalas
    const conclusionMatch = sceneKey.match(/^mandala(\d+)_conclud/);
    if (conclusionMatch) {
        const mandalaNum = parseInt(conclusionMatch[1]);
        addStoryEvent(`Completed Mandala ${mandalaNum}.`, mandalaNum);
        // Unlock blessings at mandala completions (Fix #5)
        if (mandalaNum === 1 && typeof unlockBlessing === 'function') unlockBlessing('agni');
        if (mandalaNum === 4 && typeof unlockBlessing === 'function') unlockBlessing('indra');
        if (mandalaNum === 7 && typeof unlockBlessing === 'function') unlockBlessing('varuna');
        if (mandalaNum === 9 && typeof unlockBlessing === 'function') unlockBlessing('saraswati');
        // Fix #6: rtaWeaver achievement at balanced ending of Mandala 10
        if (mandalaNum === 10) {
            const total = (state.heart || 0) + (state.mind || 0) + (state.unity || 0);
            if (total > 0) {
                const unityRatio = (state.unity || 0) / total;
                if (unityRatio >= 0.3) unlockAchievement('rtaWeaver');
            }
        }
        showPostMandalaChoices();
        return;
    }
    showMenu();
}

function showIntroChoice() {
    if (isInputBlocked()) return; // Prevent overlap
    closeMobileMenu();
    state.isChoosing = true;
    choicesEl.classList.add('show');
    choiceTitle.textContent = "Before we guide you through the Mandalas, tell us…";
    choiceGrid.innerHTML = '';
    addChoice('I seek to feel — to understand through wonder. (Heart)', () => { applyAffinity('heart', 5, 'intro_heart'); unlockAchievement('heartPath'); addStoryEvent('You chose the Path of Heart — feeling and wonder.', 1); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_opening'); });
    addChoice('I seek to know — to understand through thought. (Mind)', () => { applyAffinity('mind', 5, 'intro_mind'); unlockAchievement('mindPath'); addStoryEvent('You chose the Path of Mind — thought and analysis.', 1); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_opening'); });
    addChoice('I seek balance — both song and silence. (Unity)', () => { applyAffinity('unity', 5, 'intro_unity'); unlockAchievement('unityPath'); addStoryEvent('You chose the Path of Unity — balance between heart and mind.', 1); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_opening'); });
}

function showMandala1Approach() {
    if (isInputBlocked()) return;
    closeMobileMenu();
    state.isChoosing = true;
    choicesEl.classList.add('show');
    choiceTitle.textContent = "How will you approach this hymn?";
    choiceGrid.innerHTML = '';
    addChoice('The warmth within me rises — I feel creation. (Heart)', () => { applyAffinity('heart', 10); addCodexEntry('mandala1_approach_heart'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_scene_ritual'); });
    addChoice('The words align — I see structure and order. (Mind)', () => { applyAffinity('mind', 10); addCodexEntry('mandala1_approach_mind'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_scene_ritual'); });
    addChoice('Both — harmony in heat and form. (Unity)', () => { applyAffinity('unity', 10); addCodexEntry('mandala1_approach_both'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_scene_ritual'); });
}

function showRitualChoice() {
    if (isInputBlocked()) return;
    closeMobileMenu();
    state.isChoosing = true;
    choicesEl.classList.add('show');
    choiceTitle.textContent = "You stand at the hearth. What do you offer?";
    choiceGrid.innerHTML = '';
    addChoice('A prayer from the chest (Heart)', () => { applyAffinity('heart', 8); addCodexEntry('ritual_prayer'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_scene_soma'); });
    addChoice('A precise spoken verse (Mind)', () => { applyAffinity('mind', 8); addCodexEntry('ritual_verse'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_scene_soma'); });
    addChoice('A silent offering (Unity)', () => { applyAffinity('unity', 8); addCodexEntry('ritual_silence'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_scene_soma'); });
}

function showPostMandalaChoices() {
    if (isInputBlocked()) return;
    closeMobileMenu();
    state.isChoosing = true;
    choicesEl.classList.add('show');
    choiceTitle.textContent = "Mandala I complete: what will you do?";
    choiceGrid.innerHTML = '';
    addChoice('Return to Mandala Menu', () => { choicesEl.classList.remove('show'); state.isChoosing = false; showMenu(); });
    addChoice('Replay this Mandala (deeper)', () => { choicesEl.classList.remove('show'); state.isChoosing = false; enterScene('mandala1_opening'); });
    addChoice('Study Codex entries', () => { choicesEl.classList.remove('show'); state.isChoosing = false; openCodex(); });
}

function showDeepAnswerChoices(nextScene = 'mandala1_conclude') {
    if (isInputBlocked()) return;
    closeMobileMenu();
    state.isChoosing = true;
    choicesEl.classList.add('show');
    choiceTitle.textContent = "Answer from where you feel strongest:";
    choiceGrid.innerHTML = '';
    addChoice('I feel longing (Heart)', () => { applyAffinity('heart', 12); addCodexEntry('deep_longing'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene(nextScene); });
    addChoice('I reason through fear (Mind)', () => { applyAffinity('mind', 12); addCodexEntry('deep_fear'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene(nextScene); });
    addChoice('Both — I want to understand why I long (Unity)', () => { applyAffinity('unity', 12); addCodexEntry('deep_both'); choicesEl.classList.remove('show'); state.isChoosing = false; enterScene(nextScene); });
}


function addChoice(label, cb) {
    const d = document.createElement('div');
    d.className = 'choice';
    d.textContent = sanitizeEnglish(label);
    d.onclick = () => {
        if (d.dataset.locked === '1') return;
        d.dataset.locked = '1';
        cb();
    };
    choiceGrid.appendChild(d);
}

/* ---------- Affinity & Codex (Enhanced with Unity + Dedup) ---------- */
function applyAffinity(type, amount, choiceId) {
    // Fix #4: Deduplicate — only award once per unique choice
    if (choiceId) {
        if (!state.awardedChoices) state.awardedChoices = [];
        if (state.awardedChoices.includes(choiceId)) {
            console.log('Affinity already awarded for:', choiceId);
            return; // Already awarded, skip
        }
        state.awardedChoices.push(choiceId);
    }
    if (type === 'heart') state.heart += amount;
    if (type === 'mind') state.mind += amount;
    if (type === 'unity') {
        state.unity += amount;
        // Fix #6: Track synthesize/unity choices for debateMaster achievement
        if (!state._unityChoiceCount) state._unityChoiceCount = 0;
        state._unityChoiceCount++;
        if (state._unityChoiceCount >= 50) unlockAchievement('debateMaster');
    }
    updateHUD();
    saveAuto();

    // Trigger Visual Floater
    if (typeof floatAffinity === 'function') {
        let label = "Insight";
        if (type === 'heart') label = "Grace";
        if (type === 'mind') label = "Wisdom";
        if (type === 'unity') label = "Harmony";
        floatAffinity(type, amount, label);
    }
}

/* FIX: codex entries pool with Fallback for missing JSON/entries */
function addCodexEntry(id) {
    // 1. Existing hardcoded entries
    const entries = {
        'mandala1_basic': { title: 'Mandala I — Agni (Intro)', text: 'Agni as the connecting flame: messenger between earth and sky. Approach with offering.' },
        'mandala1_conclusion': { title: 'Mandala I — Reflection', text: 'The flame you carry burns within: heat as remembrance, warmth as devotion.' },
        'mandala1_approach_heart': { title: 'Mandala I — Heart Note', text: 'Feeling the hymn reveals its relational power: fire warms, remembers, binds.' },
        'mandala1_approach_mind': { title: 'Mandala I — Mind Note', text: 'The hymn as structure: meter, sound, and function in ritual.' },
        'mandala1_approach_both': { title: 'Mandala I — Balanced Note', text: 'Union of form and feeling — Ṛta appears where both meet.' },
        'ritual_prayer': { title: 'Ritual — Prayer', text: 'An offering that names the desire; a flame that sends words upward.' },
        'ritual_verse': { title: 'Ritual — Verse', text: 'Structured sound shapes the passage between worlds.' },
        'ritual_silence': { title: 'Ritual — Silence', text: 'Stillness can be an offering; attention itself becomes the hymn.' },
        'deep_longing': { title: 'Deep — Longing', text: 'The Seeker who feels recognizes the flame as hearth of belonging.' },
        'deep_fear': { title: 'Deep — Fear', text: 'The Seeker who reasons names the unknown to keep it near.' },
        'deep_both': { title: 'Deep — Both', text: 'Integration: the final step to see Ṛta.' },
        'mandala1_heart_ending': { title: 'Mandala I — Heart Ending', text: 'You leave with the warmth of connection, feeling the pulse of Agni in all things.' },
        'mandala1_mind_ending': { title: 'Mandala I — Mind Ending', text: 'You leave with clarity, understanding Agni as the cosmic principle of transformation.' },
        'mandala1_unity_ending': { title: 'Mandala I — Unity Ending', text: 'You leave in balance, carrying the flame that is both heat and light. Ṛta is woven.' }
    };

    let entry = entries[id];

    // 2. Fallback Generation for Hymn entries
    if (!entry) {
        const parts = id.split('_');
        if (parts[0] === 'hymn' && parts.length === 3) {
            const hid = parts[1];
            const type = parts[2];
            const typeCap = type.charAt(0).toUpperCase() + type.slice(1);
            let hymnTitle = `Hymn ${hid}`;
            if (window.codexData && window.codexData.mandalas && window.codexData.mandalas["1"] && window.codexData.mandalas["1"].hymns && window.codexData.mandalas["1"].hymns[hid]) {
                const h = window.codexData.mandalas["1"].hymns[hid];
                if (h.deities && h.deities[0]) hymnTitle += `: ${h.deities[0]}`;
            }
            entry = {
                title: `${hymnTitle} — ${typeCap} Path`,
                text: `You experienced ${hymnTitle} through the path of ${typeCap}.`
            };
        } else if ((['asvins', 'indra', 'visnu', 'varuna', 'maruts', 'usas', 'surya'].includes(parts[0])) && parts.length === 3) {
            const deity = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
            const hid = parts[1];
            const type = parts[2];
            entry = {
                title: `Hymn ${hid} — ${deity} (${type.charAt(0).toUpperCase() + type.slice(1)})`,
                text: `You connected with ${deity} in Hymn ${hid} through your ${type}.`
            };
        }
    }

    if (entry) {
        state.codex[id] = entry;
        updateCodexPanel();
        saveAuto();
        if (Object.keys(state.codex).length >= 10) {
            unlockAchievement('scholar');
        }
    }
}

function updateCodexPanel() {
    syncCodexStore();
    if (state.codexEntries && state.codexEntries !== state.codex) {
        Object.assign(state.codex, state.codexEntries);
        state.codexEntries = state.codex;
    }

    codexEntries.innerHTML = '';
    const keys = Object.keys(state.codex);
    if (!keys.length) {
        codexEntries.innerHTML = '<div>No entries yet. Explore Mandala I to unlock hymns and notes.</div>';
        return;
    }
    keys.forEach(k => {
        const e = state.codex[k];
        const div = document.createElement('div');
        div.className = 'codex-entry';
        div.innerHTML = `<strong style="color:var(--accent)">${e.title}</strong><div style="margin-top:6px;font-size:0.98rem">${e.text}</div>`;
        codexEntries.appendChild(div);
    });
}

/* ---------- Codex Data (loaded from codex.json) ---------- */
let codexData = null;
function loadCodex() {
    try {
        fetch('codex.json').then(r => r.json()).then(d => { codexData = d; window.codexData = d; }).catch(() => { });
    } catch (e) { }
}

/* ---------- Rigveda Data (loaded from rigveda_data.js or rigveda_data.json) ---------- */
let rigvedaData = null;
window.rigvedaData = null;

function loadRigvedaData() {
    // Check if data was already loaded via script tag (works with file:// protocol)
    if (window.RIGVEDA_DATA && Array.isArray(window.RIGVEDA_DATA)) {
        rigvedaData = window.RIGVEDA_DATA;
        window.rigvedaData = rigvedaData;
        console.log('Rigveda data loaded via script:', rigvedaData.length, 'mandalas');
        return;
    }

    // Fallback to fetch for http:// served files
    try {
        fetch('rigveda_data.json')
            .then(r => r.json())
            .then(d => {
                rigvedaData = d;
                window.rigvedaData = d;
                console.log('Rigveda data loaded via fetch:', d.length, 'mandalas');
            })
            .catch(err => console.warn('Could not load rigveda_data.json:', err));
    } catch (e) {
        console.warn('Error loading Rigveda data:', e);
    }
}

// Get hymn by mandala and hymn number (1-indexed)
function getRigvedaHymn(mandalaNum, hymnNum) {
    if (!rigvedaData) return null;
    const mandala = rigvedaData.find(m => m.id === mandalaNum);
    if (!mandala) return null;
    return mandala.hymns.find(h => h.id === hymnNum) || null;
}

// Get stanza by mandala, hymn, and stanza number (1-indexed)
function getRigvedaStanza(mandalaNum, hymnNum, stanzaNum) {
    const hymn = getRigvedaHymn(mandalaNum, hymnNum);
    if (!hymn) return null;
    return hymn.stanzas.find(s => s.id === stanzaNum) || null;
}

// Get formatted hymn info for display
function getRigvedaHymnInfo(hymnId) {
    if (!hymnId || !rigvedaData) return null;
    const parts = hymnId.split('.');
    if (parts.length !== 2) return null;
    const mandalaNum = parseInt(parts[0], 10);
    const hymnNum = parseInt(parts[1], 10);
    const hymn = getRigvedaHymn(mandalaNum, hymnNum);
    if (!hymn) return null;
    return {
        mandala: mandalaNum,
        hymn: hymnNum,
        deity: hymn.dev,
        hymnGroup: hymn.hymn_gp,
        stanzaCount: hymn.no_of_stanzas,
        stanzas: hymn.stanzas
    };
}

// Expose to window
window.getRigvedaHymn = getRigvedaHymn;
window.getRigvedaStanza = getRigvedaStanza;
window.getRigvedaHymnInfo = getRigvedaHymnInfo;

/* ---------- Mandala 2 Data (loaded from json/mandala_2.json) ---------- */
let mandala2Data = null;
window.mandala2Data = null;

function loadMandala2Data() {
    try {
        fetch('json/mandala_2.json')
            .then(r => r.json())
            .then(d => {
                mandala2Data = d;
                window.mandala2Data = d;
                console.log('Mandala 2 data loaded:', d.hymns ? d.hymns.length : 0, 'hymns');
            })
            .catch(err => console.warn('Could not load mandala_2.json:', err));
    } catch (e) {
        console.warn('Error loading Mandala 2 data:', e);
    }
}

// Get Mandala 2 hymn by hymn number (1-indexed)
function getMandala2Hymn(hymnNum) {
    if (!mandala2Data || !mandala2Data.hymns) return null;
    return mandala2Data.hymns.find(h => h.id === hymnNum) || null;
}

// Get Mandala 2 stanza by hymn and stanza number (1-indexed)
function getMandala2Stanza(hymnNum, stanzaNum) {
    const hymn = getMandala2Hymn(hymnNum);
    if (!hymn || !hymn.stanzas) return null;
    return hymn.stanzas.find(s => s.id === stanzaNum) || null;
}

// Get formatted Mandala 2 hymn info for display
function getMandala2HymnInfo(hymnNum) {
    const hymn = getMandala2Hymn(hymnNum);
    if (!hymn) return null;
    return {
        mandala: 2,
        hymn: hymnNum,
        deity: hymn.dev,
        hymnGroup: hymn.hymn_gp,
        stanzaCount: hymn.no_of_stanzas,
        stanzas: hymn.stanzas
    };
}

// Expose Mandala 2 functions to window
window.getMandala2Hymn = getMandala2Hymn;
window.getMandala2Stanza = getMandala2Stanza;
window.getMandala2HymnInfo = getMandala2HymnInfo;

/* ---------- Utilities ---------- */
function shuffleArray(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]]
    }
    return a;
}

/* ---------- Hymn Progression ---------- */
/* ---------- Hymn Progression (Smart Traversal) ---------- */
function goToNextHymn() {
    try {
        const sceneKey = state.currentScene || '';
        let currentNum = 1;

        if (sceneKey === 'mandala1_scene_soma' || sceneKey === 'mandala1_scene_ritual' || sceneKey === 'mandala1_opening') {
            const enterFirstPartHymn = () => enterScene('mandala1_hymn1_1');
            if (window.mandala1DataReady && typeof window.mandala1DataReady.then === 'function') {
                window.mandala1DataReady.finally(enterFirstPartHymn);
            } else {
                enterFirstPartHymn();
            }
            return;
        }

        if (sceneKey && sceneKey.startsWith('mandala1_hymn1_')) {
            const idx = sceneKey.split('_').pop();
            currentNum = parseInt(idx, 10);
        } else if (state.currentHymn) {
            currentNum = parseInt(state.currentHymn.split('.')[1] || '1', 10);
        } else {
            // If we are at start or unknown, default to 0 so we look for 1
            currentNum = 0;
        }

        // Find next available hymn
        let nextNum = currentNum + 1;
        let found = false;

        // Limit search to avoid infinite loops, though 191 is max
        while (nextNum <= 191) {
            const key = `mandala1_hymn1_${nextNum}`;
            if (window.scenes && window.scenes[key]) {
                found = true;
                enterScene(key);
                break;
            }
            nextNum++;
        }

        if (!found) {
            enterScene('mandala1_conclusion');
        }
    } catch (e) {
        console.error('Progression error:', e);
        showMenu();
    }
}

/* ---------- Enhanced Mantra Puzzle ---------- */
const glyphPool = ['AN', 'GI', 'VA', 'SA', 'NA', 'RI'];
let selectedGlyphs = [];
let hintCount = 0;

function startMantraPuzzle() {
    puzzleEl.classList.add('show');

    const hid = state.currentHymn || '1.1';
    const hymn = (window.codexData && window.codexData.mandalas && window.codexData.mandalas["1"] && window.codexData.mandalas["1"].hymns && window.codexData.mandalas["1"].hymns[hid]) || null;
    if (hymn) {
        document.getElementById('currentHymnTitle').textContent = `Hymn ${hid}: ${(hymn.deities && hymn.deities[0]) || ''}`;
        document.getElementById('currentHymnSanskrit').textContent = hymn.sanskrit;
        document.getElementById('currentHymnTranslation').textContent = (hymn.translation || '').substring(0, 80) + '...';
    } else {
        document.getElementById('currentHymnTitle').textContent = `Hymn ${hid}`;
    }

    showMeaningBtn.onclick = showMeaningModal;
    puzzleHintBtn.onclick = provideHint;
    puzzleSkipBtn.onclick = skipPuzzle;

    const target = ['AN', 'GI', 'VA', 'SA'];
    const display = shuffleArray(glyphPool.slice()).slice(0, 6);
    target.forEach(g => { if (!display.includes(g)) display.push(g); });
    mantraGrid.innerHTML = '';
    selectedGlyphs = [];
    hintCount = 0;
    puzzleHint.textContent = 'Select the glyphs in the correct order to form the mantra';

    display.forEach((g, idx) => {
        const el = document.createElement('div');
        el.className = 'glyph';
        el.textContent = g;
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.onclick = () => {
            if (window.audio && window.audio.playClick) window.audio.playClick();
            el.classList.toggle('selected');
            if (el.classList.contains('selected')) {
                selectedGlyphs.push(g);
                el.style.borderColor = 'rgba(255, 215, 0, 0.8)';
            } else {
                selectedGlyphs = selectedGlyphs.filter(x => x !== g);
                el.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }
        };
        mantraGrid.appendChild(el);

        // Staggered fade in
        setTimeout(() => {
            el.style.transition = 'all 0.4s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 + (idx * 60));
    });

    puzzleSubmit.onclick = () => {
        if (window.audio && window.audio.playClick) window.audio.playClick();
        checkPuzzleSolution();
    }
}

function provideHint() {
    const target = ['AN', 'GI', 'VA', 'SA'];

    if (hintCount < target.length) {
        const nextGlyph = target[hintCount];
        puzzleHint.textContent = `Hint: The next glyph is "${nextGlyph}"`;

        const glyphs = document.querySelectorAll('.glyph');
        glyphs.forEach(glyph => {
            if (glyph.textContent === nextGlyph) {
                glyph.style.border = '2px solid rgba(255, 215, 0, 0.7)';
                glyph.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.5)';
            }
        });

        hintCount++;
    } else {
        puzzleHint.textContent = 'No more hints available. The sequence is: AN → GI → VA → SA';
    }
}

function skipPuzzle() {
    puzzleEl.classList.remove('show');
    toastMsg('Puzzle skipped. Continuing to next hymn...');
    setTimeout(() => goToNextHymn(), 900);
}

function checkPuzzleSolution() {
    const chosen = selectedGlyphs.slice(0, 4);
    const correct = JSON.stringify(chosen) === JSON.stringify(['AN', 'GI', 'VA', 'SA']);

    if (correct) {
        applyAffinity('heart', 6);
        applyAffinity('mind', 6);
        addCodexEntry('mandala1_basic');
        puzzleEl.classList.remove('show');

        if (hintCount === 0) {
            unlockAchievement('puzzleMaster');
        }

        toastMsg('You felt the meter — advancing to the next hymn.');
        setTimeout(() => goToNextHymn(), 900);
    } else {
        puzzleHint.textContent = 'Incorrect sequence. Try again or use hints for assistance.';
        puzzleHint.style.color = 'rgba(255, 100, 100, 0.9)';
        setTimeout(() => {
            puzzleHint.style.color = 'rgba(255, 255, 255, 0.8)';
        }, 3000);
    }
}

function showMeaningModal() {
    const hid = state.currentHymn || '1.1';
    const hymn = (window.codexData && window.codexData.mandalas && window.codexData.mandalas["1"] && window.codexData.mandalas["1"].hymns && window.codexData.mandalas["1"].hymns[hid]) || null;

    if (hymn) {
        document.getElementById('meaningTitle').textContent = `Hymn ${hid}: ${(hymn.deities && hymn.deities[0]) || ''}`;
        document.getElementById('meaningSanskrit').textContent = hymn.sanskrit || '';
        document.getElementById('meaningTranslation').textContent = hymn.translation || '';
        document.getElementById('meaningExplanation').textContent = hymn.explanation || '';
    } else {
        document.getElementById('meaningTitle').textContent = `Hymn ${hid}`;
        document.getElementById('meaningSanskrit').textContent = '';
        document.getElementById('meaningTranslation').textContent = '';
        document.getElementById('meaningExplanation').textContent = '';
    }

    const deitiesContainer = document.getElementById('meaningDeities');
    deitiesContainer.innerHTML = '';
    if (hymn && hymn.deities) {
        hymn.deities.forEach(deity => {
            const tag = document.createElement('div');
            tag.className = 'deity-tag';
            tag.textContent = deity;
            deitiesContainer.appendChild(tag);
        });
    }

    const themesContainer = document.getElementById('meaningThemes');
    themesContainer.innerHTML = '';
    if (hymn && hymn.themes) {
        hymn.themes.forEach(theme => {
            const tag = document.createElement('div');
            tag.className = 'theme-tag';
            tag.textContent = theme;
            themesContainer.appendChild(tag);
        });
    }

    meaningModal.classList.add('show');
}

function closeMeaningModal() {
    meaningModal.classList.remove('show');
}

/* ---------- Menu & Save/Load (preserved) ---------- */
function showMenu() {
    if (menuModal) {
        menuModal.classList.add('show');
        buildMenuGrid();
    } else {
        console.error('menuModal not found');
    }
}

function closeMenu() {
    if (menuModal) {
        menuModal.classList.remove('show');
    } else {
        console.error('menuModal not found');
    }
}

function openCodex() {
    if (codexModal) {
        codexModal.classList.add('show');
    } else {
        console.error('codexModal not found');
    }
}

function closeCodex() {
    if (codexModal) {
        codexModal.classList.remove('show');
    } else {
        console.error('codexModal not found');
    }
}

function buildMenuGrid() {
    if (!menuGrid) {
        console.error('menuGrid not found');
        return;
    }

    menuGrid.innerHTML = '';
    const mandalas = [
        { id: 'mandala1', label: 'Mandala I — Agni/Indra', action: () => enterScene('mandala1_opening') },
        { id: 'mandala2', label: 'Mandala II — Gṛtsamada', action: () => enterScene('mandala2_opening') },
        { id: 'mandala3', label: 'Mandala III — Viśvāmitra', action: () => enterScene('mandala3_opening') },
        { id: 'mandala4', label: 'Mandala IV — Vāmadeva', action: () => enterScene('mandala4_opening') },
        { id: 'mandala5', label: 'Mandala V — Atri', action: () => enterScene('mandala5_opening') },
        { id: 'mandala6', label: 'Mandala VI — Bharadvāja', action: () => enterScene('mandala6_opening') },
        { id: 'mandala7', label: 'Mandala VII — Vasiṣṭha', action: () => enterScene('mandala7_opening') },
        { id: 'mandala8', label: 'Mandala VIII — Kaṇva', action: () => enterScene('mandala8_opening') },
        { id: 'mandala9', label: 'Mandala IX — Soma', action: () => enterScene('mandala9_opening') },
        { id: 'mandala10', label: 'Mandala X — Synthesis', action: () => enterScene('mandala10_opening') }
    ];

    mandalas.forEach(e => {
        const d = document.createElement('div');
        d.className = 'btn';
        d.style.padding = '12px';
        d.textContent = e.label;
        d.onclick = () => { closeMenu(); e.action(); };
        menuGrid.appendChild(d);
    });
}

/* Save & Load */
function doSave() {
    try {
        localStorage.setItem(state.saveKey, JSON.stringify(state));
        toastMsg('Game saved');
    } catch (e) { toastMsg('Save failed'); }
}
function doLoad() {
    try {
        // Try regular save first, then autosave
        let raw = localStorage.getItem(state.saveKey);
        let source = 'save';
        if (!raw) {
            raw = localStorage.getItem(state.autosaveKey);
            source = 'autosave';
        }
        if (!raw) { toastMsg('No saved game found'); return false; }
        const parsed = JSON.parse(raw);
        Object.assign(state, parsed);
        syncCodexStore();
        updateHUD();
        updateHymnInfo();
        updateCodexPanel();

        // Restore visual state (BG and sprites)
        if (state.currentBgId) {
            const bgEl = document.getElementById(state.currentBgId);
            if (bgEl) switchBG(bgEl);
        }
        if (state.visibleSpriteIds && state.visibleSpriteIds.length > 0) {
            const allSprites = document.querySelectorAll('.sprite');
            allSprites.forEach(sp => {
                if (state.visibleSpriteIds.includes(sp.id)) {
                    showSprite(sp);
                } else {
                    hideSprite(sp);
                }
            });
        }

        if (state.currentScene) enterScene(state.currentScene, state.step || 0);
        toastMsg(`Game loaded from ${source}`);
        return true;
    } catch (e) {
        console.warn('Load failed:', e);
        toastMsg('Load failed');
        return false;
    }
}

/* ---------- Advanced Save/Load (Slots) ---------- */
window.doSaveToSlot = function (slot) {
    try {
        const slotKey = `rta_save_slot_${slot}`;
        // Capture visual state before saving
        state.currentBgId = getCurrentBGId ? getCurrentBGId() : null;
        state.visibleSpriteIds = getVisibleSpriteIds ? getVisibleSpriteIds() : [];
        const data = { ...state, timestamp: Date.now() };
        localStorage.setItem(slotKey, JSON.stringify(data));
        toastMsg(`Saved to Slot ${slot}`);
        if (window.populateSaveSlots) window.populateSaveSlots(true); // update UI if viable
    } catch (e) {
        console.error(e);
        toastMsg('Save failed');
    }
};

window.doLoadFromSlot = function (slot) {
    try {
        const slotKey = `rta_save_slot_${slot}`;
        const raw = localStorage.getItem(slotKey);
        if (!raw) { toastMsg('Empty Slot'); return; }
        const parsed = JSON.parse(raw);
        Object.assign(state, parsed);
        syncCodexStore();
        updateHUD();
        updateHymnInfo();
        updateCodexPanel();
        if (state.currentScene) enterScene(state.currentScene, state.step || 0);
        toastMsg(`Loaded Slot ${slot}`);
    } catch (e) {
        console.error(e);
        toastMsg('Load failed');
    }
};

/* ---------- Achievements ---------- */
function unlockAchievement(id) {
    if (state.achievements[id] && !state.achievements[id].unlocked) {
        state.achievements[id].unlocked = true;
        saveAuto();
        toastMsg(`Achievement Unlocked: ${state.achievements[id].title}`);
    }
}

/* ---------- Story Events & Recap (Fix #7) ---------- */
function addStoryEvent(text, mandala) {
    if (!state.storyEvents) state.storyEvents = [];
    // Prevent duplicate events
    if (state.storyEvents.some(e => e.text === text)) return;
    state.storyEvents.push({
        text: text,
        mandala: mandala || state.mandala || 0,
        timestamp: Date.now()
    });
    saveAuto();
}
window.addStoryEvent = addStoryEvent;

function generateRecapText() {
    if (!state.storyEvents || state.storyEvents.length === 0) {
        return 'Your journey through the sacred hymns has just begun...';
    }
    return state.storyEvents.map(e => `• ${e.text}`).join('\n');
}
window.generateRecapText = generateRecapText;

/* ---------- Play-Time Timer (Fix #3) ---------- */
let _playTimeInterval = null;
function startPlayTimer() {
    if (_playTimeInterval) return;
    _playTimeInterval = setInterval(() => {
        state.stats.totalTimePlayed = (state.stats.totalTimePlayed || 0) + 1;
    }, 1000);
}
function formatPlayTime(seconds) {
    if (!seconds || seconds < 1) return '0s';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
}
window.formatPlayTime = formatPlayTime;
startPlayTimer();

/* ---------- Unlock Blessings (Fix #5) ---------- */
function unlockBlessing(id) {
    if (state.blessings[id] && !state.blessings[id].unlocked) {
        state.blessings[id].unlocked = true;
        state.blessings[id].active = true;
        saveAuto();
        toastMsg(`Blessing Received: ${state.blessings[id].name} ${state.blessings[id].icon}`);
    }
}
window.unlockBlessing = unlockBlessing;

/* ---------- Choice functions moved to mandala1.js and mandala2.js ---------- */
// The following functions are now self-contained in each mandala file:
// showHymnChoice, showIndraChoice, showVarunaChoice, showMarutsChoice,
// showAsvinsChoice, showUsasChoice, showSuryaChoice, showVisnuChoice
// Each mandala file loads its own JSON data and handles its own choices.

/* ---------- Fullscreen & Mobile Orientation ---------- */
function toggleFullscreen() {
    try {
        if (!document.fullscreenElement && !document.webkitFullscreenElement && !document.mozFullScreenElement && !document.msFullscreenElement) {
            const el = document.documentElement;
            if (el.requestFullscreen) el.requestFullscreen();
            else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
            else if (el.mozRequestFullScreen) el.mozRequestFullScreen();
            else if (el.msRequestFullscreen) el.msRequestFullscreen();
        } else {
            if (document.exitFullscreen) document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            else if (document.mozCancelFullScreen) document.mozCancelFullScreen();
            else if (document.msExitFullscreen) document.msExitFullscreen();
        }
    } catch (e) { }
}
function updateFullscreenIcon() {
    if (!fullscreenBtn) return;
    const isFull = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
    fullscreenBtn.textContent = isFull ? '⬛' : '⛶';
    fullscreenBtn.title = isFull ? 'Exit Fullscreen' : 'Fullscreen';
}
document.addEventListener('fullscreenchange', updateFullscreenIcon);
document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);
document.addEventListener('mozfullscreenchange', updateFullscreenIcon);
document.addEventListener('MSFullscreenChange', updateFullscreenIcon);

// Mobile landscape orientation
let mobileOrientationLocked = false;
function handleMobileOrientation() {
    try {
        if (mobileOrientationLocked) return;
        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
            const lockOrientation = screen.orientation?.lock || screen.mozOrientation?.lock || screen.msOrientation?.lock;
            if (lockOrientation) {
                lockOrientation('landscape').then(() => {
                    mobileOrientationLocked = true;
                }).catch(() => { });
            }
        }
    } catch (e) { }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleMobileOrientation);
} else {
    handleMobileOrientation();
}
document.addEventListener('click', () => {
    if (!mobileOrientationLocked) handleMobileOrientation();
}, { once: true });

/* ---------- Mobile Menu Toggle ---------- */
if (mobileMenuBtn && mobileMenuDropdown) {
    mobileMenuBtn.onclick = (e) => {
        e.stopPropagation();
        mobileMenuDropdown.classList.toggle('show');
    };
    document.addEventListener('click', (e) => {
        if (mobileMenuDropdown && mobileMenuDropdown.classList.contains('show')) {
            if (!mobileMenuDropdown.contains(e.target) && e.target !== mobileMenuBtn) {
                mobileMenuDropdown.classList.remove('show');
            }
        }
    });
    if (mobileMenuBtn_item) mobileMenuBtn_item.onclick = () => { mobileMenuDropdown.classList.remove('show'); showMenu(); };
    if (mobileCodexBtn) mobileCodexBtn.onclick = () => { mobileMenuDropdown.classList.remove('show'); openCodex(); };
    if (mobileSaveBtn) mobileSaveBtn.onclick = () => { mobileMenuDropdown.classList.remove('show'); doSave(); };
    if (mobileVNMenuBtn) mobileVNMenuBtn.onclick = () => {
        mobileMenuDropdown.classList.remove('show');
        if (window.showVNOverlay) {
            window.showVNOverlay();
        } else {
            console.error('showVNOverlay not available - menuOverlay.js may not be loaded');
        }
    };
    if (mobileFullscreenBtn) mobileFullscreenBtn.onclick = () => { mobileMenuDropdown.classList.remove('show'); toggleFullscreen(); };
}

/* ---------- Event Listeners ---------- */
menuBtn.onclick = showMenu;
codexBtn.onclick = openCodex;
saveBtn.onclick = doSave;
if (fullscreenBtn) fullscreenBtn.onclick = toggleFullscreen;
vnMenuBtn.onclick = () => {
    if (window.showVNOverlay) {
        window.showVNOverlay();
    } else {
        console.error('showVNOverlay not available - menuOverlay.js may not be loaded');
    }
};
closeMenuBtn.onclick = closeMenu;
closeCodexBtn.onclick = closeCodex;
closeMeaningBtn.onclick = closeMeaningModal;

// Global click guard: prevent accidental double-trigger on fast taps.
document.addEventListener('click', (e) => {
    const opt = e.target && e.target.closest ? e.target.closest('.choice, .genshin-option') : null;
    if (!opt) return;

    if (opt.dataset.clickGuard === '1') {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
    }

    opt.dataset.clickGuard = '1';
    setTimeout(() => {
        if (opt) opt.dataset.clickGuard = '0';
    }, 350);
}, true);

// Auto-advance functionality
let autoAdvanceInterval = null;
let isAutoAdvancing = false;
const autoBtn = document.getElementById('autoBtn');
const skipBtn = document.getElementById('skipBtn');

if (autoBtn) {
    autoBtn.onclick = () => {
        isAutoAdvancing = !isAutoAdvancing;
        if (isAutoAdvancing) {
            autoBtn.textContent = '⏸ Auto';
            autoBtn.style.background = 'var(--accent)';
            autoAdvanceInterval = setInterval(() => {
                // COMPREHENSIVE CHECK: Don't auto advance during any blocking UI
                // Now uses isInputBlocked which checks: choices, puzzle, genshin menu, AND minigames
                if (isAnyUIOpen()) return;

                // Also check state flags
                if (state.isWaitingForInput || state.isChoosing) return;

                if (nextBtn && !nextBtn.disabled) {
                    nextBtn.click();
                }
            }, state.settings.autoPlaySpeed || 2000);
            toastMsg('Auto-advance ON', 1000);
        } else {
            autoBtn.textContent = '▶ Auto';
            autoBtn.style.background = '';
            if (autoAdvanceInterval) {
                clearInterval(autoAdvanceInterval);
                autoAdvanceInterval = null;
            }
            toastMsg('Auto-advance OFF', 1000);
        }
    };
}

// Skip functionality - rapidly advances through scenes
let isSkipping = false;
let skipInterval = null;

if (skipBtn) {
    skipBtn.onclick = () => {
        isSkipping = !isSkipping;
        if (isSkipping) {
            skipBtn.textContent = '⏹ Stop';
            skipBtn.style.background = 'var(--accent)';
            // Clear any ongoing typewriter effect
            if (window.typeTextInterval) {
                clearInterval(window.typeTextInterval);
                window.typeTextInterval = null;
            }
            skipInterval = setInterval(() => {
                // Stop skipping during choices or puzzles
                if (choicesEl.classList.contains('show') || puzzleEl.classList.contains('show')) {
                    // Stop skip mode when reaching a choice
                    isSkipping = false;
                    skipBtn.textContent = 'Skip';
                    skipBtn.style.background = '';
                    clearInterval(skipInterval);
                    skipInterval = null;
                    return;
                }
                // Clear typewriter and advance
                if (window.typeTextInterval) {
                    clearInterval(window.typeTextInterval);
                    window.typeTextInterval = null;
                }
                currentStepIndex++;
                if (currentStepIndex < currentSceneArray.length) {
                    const step = currentSceneArray[currentStepIndex];
                    if (step) {
                        const sceneBeforeAction = state.currentScene;
                        if (step.action) step.action();
                        if (state.currentScene !== sceneBeforeAction) {
                            // This step transitioned scenes; avoid rendering stale text from prior scene.
                            return;
                        }
                        setSpeaker(step.who);
                        textBox.textContent = step.text ? sanitizeEnglish(step.text) : '';
                        state.step = currentStepIndex;
                    }
                } else {
                    // Scene ended
                    isSkipping = false;
                    skipBtn.textContent = 'Skip';
                    skipBtn.style.background = '';
                    clearInterval(skipInterval);
                    skipInterval = null;
                    onSceneEnd(state.currentScene);
                }
            }, 100); // Skip every 100ms for fast forward effect
            toastMsg('Skipping...', 1000);
        } else {
            skipBtn.textContent = 'Skip';
            skipBtn.style.background = '';
            if (skipInterval) {
                clearInterval(skipInterval);
                skipInterval = null;
            }
            toastMsg('Skip stopped', 1000);
        }
    };
}

// Dialogue back button - goes to previous step in current scene
if (backBtn && !backBtn.dataset.navHandler) {
    backBtn.onclick = () => {
        if (currentStepIndex > 0) {
            // Go back one step in current scene
            currentStepIndex--;
            state.step = currentStepIndex;
            runStep();
            toastMsg('Back', 800);
        } else {
            // At beginning of scene - optionally go to previous scene or show menu
            toastMsg('At beginning of scene', 1000);
        }
    };
}
document.addEventListener('keydown', (ev) => {
    const key = ev.key;
    if (key !== ' ' && key !== 'Enter') return;
    const ae = document.activeElement;
    if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable)) return;
    if (typeof splash !== 'undefined' && splash && splash.style.display !== 'none') return;
    // Check for all blocking UI/states
    if (isAnyUIOpen()) return; // Includes minigame, choices, puzzle, genshin menu, modals, overlays
    if (state.isWaitingForInput || state.isChoosing) return;
    ev.preventDefault();
    if (nextBtn && !nextBtn.disabled) {
        nextBtn.click();
    }
});

/* ---------- Audio System ---------- */
/* ---------- Audio System ---------- */
// Initialize Web Audio API Manager
if (window.AudioManager) {
    window.audio = new window.AudioManager();
} else {
    console.warn('AudioManager not found, audio disabled');
    window.audio = null;
}

// Initialize audio context on first user interaction
const initAudio = () => {
    if (window.audio && window.audio.init) {
        window.audio.init();
        window.audio.setVolumes(state.settings);
    }
    document.removeEventListener('click', initAudio);
    document.removeEventListener('keydown', initAudio);
};
document.addEventListener('click', initAudio, true);
document.addEventListener('keydown', initAudio, true);

// Global click sound handler
document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t) return;
    // Check for interactive elements
    if (t.closest('.btn') || t.closest('.fab') || t.closest('.choice') || t.tagName === 'BUTTON' || t.tagName === 'A') {
        if (window.audio && window.audio.playClick) {
            // Use playType for UI clicks as it's a short blip, or implement specific click in AudioManager
            // Ideally playType is for text, let's use a very short blip or just playType for now if we strictly want synthesis
            // But wait, AudioManager has playClick defined in my thought process? 
            // Ah, in audio.js I only implemented playType, playChime, startAmbience. 
            // I should probably map playClick to playType for now or add it later.
            // Let's use playType as a generic UI sound for now since it's a short blip.
            window.audio.playType();
        }
    }
}, true);

// Global hover sound handler
document.addEventListener('mouseenter', (e) => {
    const t = e.target;
    if (!t) return;
    if (t.closest && (t.closest('.btn') || t.closest('.fab') || t.closest('.choice'))) {
        if (window.audio && window.audio.playHover) window.audio.playHover();
    }
}, true);



// Initialize (Splash controls the start)
// Load external data
loadCodex();
loadRigvedaData();

// ========================================
// SPLASH SCREEN MUSIC
// ========================================
const splashMusic = new Audio('https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3');
splashMusic.loop = true;
splashMusic.volume = 0.4;

// Start splash music on first user interaction (required by browsers)
function startSplashMusic() {
    splashMusic.play().catch(e => console.log('Splash music autoplay blocked:', e));
    document.removeEventListener('click', startSplashMusic);
    document.removeEventListener('touchstart', startSplashMusic);
    document.removeEventListener('keydown', startSplashMusic);
}
document.addEventListener('click', startSplashMusic);
document.addEventListener('touchstart', startSplashMusic);
document.addEventListener('keydown', startSplashMusic);

// Try to autoplay (works if user already interacted)
setTimeout(() => {
    splashMusic.play().catch(() => { });
}, 500);

// Function to fade out and stop splash music
function stopSplashMusic() {
    if (splashMusic.paused) return;
    const fadeOut = setInterval(() => {
        if (splashMusic.volume > 0.05) {
            splashMusic.volume = Math.max(0, splashMusic.volume - 0.05);
        } else {
            splashMusic.pause();
            splashMusic.currentTime = 0;
            clearInterval(fadeOut);
        }
    }, 50);
}
window.stopSplashMusic = stopSplashMusic;

// Check if there's a saved game for the Continue button
const continueBtn = document.getElementById('continueBtn');
const hasSavedGame = localStorage.getItem(state.autosaveKey) !== null;

// Splash intro timing
setTimeout(() => { if (splashIntro1) splashIntro1.classList.add('show'); }, 350);
setTimeout(() => { if (splashIntro2) splashIntro2.classList.add('show'); }, 1000);
setTimeout(() => {
    if (startBtn) startBtn.style.display = '';
    // Show Continue button only if there's a saved game
    if (continueBtn && hasSavedGame) {
        continueBtn.style.display = '';
    }
}, 1400);

// Continue button - loads last saved progress
if (continueBtn) {
    continueBtn.onclick = () => {
        if (splash) splash.style.display = 'none';
        if (window.stopSplashMusic) window.stopSplashMusic();
        if (window.audio && window.audio.startBGM) { window.audio.startBGM(); }

        const resumeGame = () => {
            if (loadAuto()) {
                console.log('Continuing from autosave:', state.currentScene, 'step:', state.step);
                updateHUD();
                updateCodexPanel();
                enterScene(state.currentScene, state.step || 0);
                toastMsg('Welcome back! Continued from last save.', 2500);
            } else {
                // No save found, start fresh
                enterScene('intro_cinematic');
            }
        };

        if (window.scenes) {
            resumeGame();
        } else {
            const tryResume = setInterval(() => {
                if (window.scenes) {
                    clearInterval(tryResume);
                    resumeGame();
                }
            }, 100);
        }
    };
}

// Start/New Game button - plays Rigveda Cinematic Trailer FIRST, then character creation
if (startBtn) {
    startBtn.onclick = () => {
        if (splash) splash.style.display = 'none';
        if (window.stopSplashMusic) window.stopSplashMusic();

        // NEW FLOW: Play Rigveda Cinematic Trailer first
        if (window.RigvedaTrailers) {
            RigvedaTrailers.playCinematic('trailerContainer', () => {
                // After trailer ends, show character creation
                if (window.audio && window.audio.startBGM) { window.audio.startBGM(); }
                showCharCreation();
            });
        } else {
            // Fallback if trailers not loaded
            if (window.audio && window.audio.startBGM) { window.audio.startBGM(); }
            playCinematicIntro();
        }
    };
}

/* ---------- CINEMATIC INTRO ---------- */
function playCinematicIntro() {
    const cinematicOverlay = document.getElementById('cinematicIntro');
    if (!cinematicOverlay) {
        // Fallback: skip to character creation if overlay doesn't exist
        showCharCreation();
        return;
    }

    cinematicOverlay.classList.add('active');

    const text1 = document.getElementById('introText1');
    const text2 = document.getElementById('introText2');
    const text3 = document.getElementById('introText3');

    // Create and start the Canvas-based cinematic engine
    if (window.CinematicEngine) {
        const engine = new window.CinematicEngine('cinematicCanvas');

        // Timeline for text overlays synced with canvas animation:
        // 0-2.5s: Spawn phase
        // 2.5-8s: Converge phase  
        // 8-9.5s: Merge phase
        // 9.5-11s: Flash phase

        setTimeout(() => {
            if (text1) text1.classList.add('show');
        }, 500);

        setTimeout(() => {
            if (text1) text1.classList.remove('show');
        }, 3500);

        setTimeout(() => {
            if (text2) text2.classList.add('show');
        }, 4000);

        setTimeout(() => {
            if (text2) text2.classList.remove('show');
        }, 7500);

        setTimeout(() => {
            if (text3) text3.classList.add('show');
        }, 8000);

        setTimeout(() => {
            if (text3) text3.classList.remove('show');
        }, 10500);

        // Start the cinematic engine - will call showCharCreation when complete
        engine.start(() => {
            cinematicOverlay.classList.remove('active');
            showCharCreation();
        });
    } else {
        // Fallback if CinematicEngine not loaded
        console.warn('CinematicEngine not loaded, skipping to character creation');
        setTimeout(() => {
            cinematicOverlay.classList.remove('active');
            showCharCreation();
        }, 1000);
    }
}

/* ---------- CHARACTER CREATION ---------- */
function showCharCreation() {
    const charScreen = document.getElementById('charCreationScreen');
    if (charScreen) {
        charScreen.classList.add('active');
    }

    // Initialize selection handlers
    initCharCreation();
}

function initCharCreation() {
    const maleCard = document.getElementById('selectMale');
    const femaleCard = document.getElementById('selectFemale');
    const beginBtn = document.getElementById('beginJourneyBtn');
    const nameInput = document.getElementById('playerNameInput');

    let selectedGender = 'm'; // Default

    // Set default selection
    if (maleCard) maleCard.classList.add('selected');

    if (maleCard) {
        maleCard.onclick = () => {
            maleCard.classList.add('selected');
            if (femaleCard) femaleCard.classList.remove('selected');
            selectedGender = 'm';
        };
    }

    if (femaleCard) {
        femaleCard.onclick = () => {
            femaleCard.classList.add('selected');
            if (maleCard) maleCard.classList.remove('selected');
            selectedGender = 'f';
        };
    }

    if (beginBtn) {
        beginBtn.onclick = () => {
            const playerName = nameInput ? nameInput.value.trim() : '';
            beginJourney(selectedGender, playerName || 'Seeker');
        };
    }
}

function beginJourney(gender, name) {
    // Save to state
    state.player.gender = gender;
    state.player.name = name;

    // Reset game state for new game
    state.currentScene = 'intro_cinematic';
    state.step = 0;
    state.mandala = 0;
    state.heart = 0;
    state.mind = 0;
    state.unity = 0;
    state.codex = {};
    state.codexEntries = state.codex;
    state.currentHymn = "1.1";

    // Update player sprite based on gender
    const playerSprite = document.getElementById('player');
    if (playerSprite) {
        if (gender === 'f') {
            playerSprite.src = 'sprite/player/player_F_neutral_serene_s1.png';
        } else {
            playerSprite.src = 'sprite/player/player_m_neutral_serene_s1.png';
        }
    }

    // Hide character creation screen
    const charScreen = document.getElementById('charCreationScreen');
    if (charScreen) charScreen.classList.remove('active');

    // Initialize game
    updateHUD();
    updateCodexPanel();

    // Wait for scenes to be ready, then start with TUTORIAL
    const startGame = () => {
        // NEW FLOW: Tutorial → Mandala Unlock → Actual Game
        enterScene('game_tutorial');
        toastMsg(`Welcome, ${name}. Your journey begins...`, 3000);
        saveAuto(); // Save initial state
    };

    if (window.scenes) {
        startGame();
    } else {
        const tryStart = setInterval(() => {
            if (window.scenes) {
                clearInterval(tryStart);
                startGame();
            }
        }, 100);
    }
}


// Social/Engagement Button Handlers
const supportBtn = document.getElementById('supportBtn');
const followBtn = document.getElementById('followBtn');
const shareBtn = document.getElementById('shareBtn');

if (supportBtn) {
    supportBtn.onclick = () => {
        // Open support/donation page - replace with your actual link
        window.open('https://ko-fi.com/rtaswhisper', '_blank');
        toastMsg('Thank you for your support! ❤️', 2000);
    };
}

if (followBtn) {
    followBtn.onclick = () => {
        // Open social media follow page - replace with your actual links
        window.open('https://twitter.com/rtaswhisper', '_blank');
        toastMsg('Follow us for updates! 🔔', 2000);
    };
}

if (shareBtn) {
    shareBtn.onclick = async () => {
        const shareData = {
            title: "Ṛta's Whisper - The Hymns of Creation",
            text: "Experience the ancient Rigveda as a visual novel! Explore Mandala I with Apsara and Gandharva. 🕉️✨",
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                toastMsg('Thanks for sharing! 📢', 2000);
            } else {
                // Fallback: copy to clipboard
                await navigator.clipboard.writeText(shareData.url);
                toastMsg('Link copied to clipboard! 📋', 2000);
            }
        } catch (err) {
            console.log('Share cancelled or failed:', err);
            // Fallback: try copying URL
            try {
                await navigator.clipboard.writeText(window.location.href);
                toastMsg('Link copied! 📋', 2000);
            } catch (e) {
                toastMsg('Share this game with friends!', 2000);
            }
        }
    };
}

// Expose state and functions to window for menuOverlay.js
window.state = state;
window.saveAuto = saveAuto;
window.loadAuto = loadAuto;
window.doLoad = doLoad;
window.toastMsg = toastMsg;
window.updateHUD = updateHUD;
window.updateHymnInfo = updateHymnInfo;
window.updateCodexPanel = updateCodexPanel;
window.enterScene = enterScene;

// Helper to generate missing hymns for full Samhita coverage
window.generateMandalaHymns = function (m, count, scenes, skipRanges = []) {
    for (let i = 1; i <= count; i++) {
        // Check skips (e.g., Valakhilya in M8)
        let skip = false;
        for (let r of skipRanges) { if (i >= r[0] && i <= r[1]) skip = true; }
        if (skip) continue;

        const key = `mandala${m}_hymn${m}_${i}`;
        if (!scenes[key]) {
            // Determine next scene
            let nextI = i + 1;
            // Scan for next valid index
            while (true) {
                let nextSkip = false;
                for (let r of skipRanges) { if (nextI >= r[0] && nextI <= r[1]) nextSkip = true; }
                if (nextSkip) nextI++; else break;
                if (nextI > count) break;
            }

            const nextKey = (nextI > count) ? `mandala${m}_conclusion` : `mandala${m}_hymn${m}_${nextI}`;

            scenes[key] = [
                {
                    who: 'Narrator', text: `Hymn ${m}.${i} begins.`, action: () => {
                        updateHymnInfo(`${m}.${i}`, 'Reciting...');
                        // Random BG switch could go here
                    }
                },
                { who: 'Gandharva', text: `"One of the many songs of this Circle. Listen to the meter."`, action: () => setSpriteEmotion(document.querySelector('.sprite.gandharva'), 'serious') },
                { who: 'Apsara', text: `"We continue our ascent."`, action: () => { enterScene(nextKey); } }
            ];
        } else {
            // If scene exists, ensure its last step links to next
            // This is tricky if the existing scene manually links. 
            // We assume manually written scenes (like 2.1) handle their own transitions.
            // BUT 2.1 links to 2.12. We want 2.1 -> 2.2 now?
            // The user said "add ALL".
            // If I have 2.1, 2.12.
            // 2.1 currently links to 2.12.
            // I should probably NOT overwrite the manual links of specific scenes unless I want to force linear.
            // The user wants "all hymns". So 2.1 SHOULD go to 2.2.
            // I will leave manual scenes alone for now, assuming they might jump for narrative pacing, 
            // but strictly "all hymns" implies 2.1 -> 2.2.
            // I will fix the manual scenes in the individual files to point to "next" instead of jumping.
        }
    }
};

if (!window.scenes) {
    console.error('Scenes not loaded yet - waiting for Start button to retry');
}

// Disable context menu (right-click / long press)
window.addEventListener('contextmenu', function (e) {
    e.preventDefault();
}, { passive: false });

// Initialize generic effects
if (window.EffectsManager) {
    window.effects = new window.EffectsManager();
}

/* ========================================
   KEYBOARD CONTROLS
   ======================================== */
document.addEventListener('keydown', function (e) {
    // Don't trigger if typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    // Space/Enter are handled by the focused lightweight handler above.
    if (e.key === ' ' || e.key === 'Enter') return;

    // DON'T PROCESS GLOBAL SHORTCUTS DURING MINIGAME
    // Minigames have their own keyboard handlers
    if (isMinigameActive()) return;

    // Check if any modal/overlay is open
    const vnOverlay = document.getElementById('vnOverlay');
    const isMenuOpen = vnOverlay && vnOverlay.style.display === 'flex';
    const choicesOpen = choicesEl && choicesEl.style.display !== 'none' && choicesEl.classList.contains('show');
    const puzzleOpen = puzzleEl && puzzleEl.style.display !== 'none';

    switch (e.key) {
        // ===== NAVIGATION =====
        case ' ':        // Space = Next
        case 'Enter':    // Enter = Next
            if (!isMenuOpen && !choicesOpen && !puzzleOpen) {
                e.preventDefault();
                if (nextBtn) nextBtn.click();
                triggerHaptic('light');
            }
            break;

        case 'ArrowRight': // Right Arrow = Next
            if (!isMenuOpen && !choicesOpen) {
                e.preventDefault();
                if (nextBtn) nextBtn.click();
            }
            break;

        case 'ArrowLeft':  // Left Arrow = Back
        case 'Backspace':  // Backspace = Back
            if (!isMenuOpen) {
                e.preventDefault();
                if (backBtn) backBtn.click();
            }
            break;

        // ===== CHOICES (1-9) =====
        case '1': case '2': case '3': case '4': case '5':
        case '6': case '7': case '8': case '9':
            if (choicesOpen) {
                const choiceIndex = parseInt(e.key) - 1;
                const choices = choiceGrid.querySelectorAll('.choice');
                if (choices[choiceIndex]) {
                    e.preventDefault();
                    choices[choiceIndex].click();
                    triggerHaptic('medium');
                }
            }
            break;

        // ===== AUTO/SKIP =====
        case 'a':  // A = Toggle Auto
        case 'A':
            if (!isMenuOpen) {
                e.preventDefault();
                if (autoBtn) autoBtn.click();
            }
            break;

        case 's':  // S = Skip (hold for continuous)
        case 'S':
            if (!isMenuOpen && !choicesOpen) {
                e.preventDefault();
                if (skipBtn) skipBtn.click();
            }
            break;

        // ===== MENUS =====
        case 'Escape':  // ESC = Toggle Menu (already handled in menuOverlay.js)
            // Let menuOverlay.js handle this
            break;

        case 'm':  // M = Mandala Menu
        case 'M':
            e.preventDefault();
            if (window.showMenu) window.showMenu();
            break;

        case 'c':  // C = Codex
        case 'C':
            e.preventDefault();
            if (window.openCodex) window.openCodex();
            break;

        case 'l':  // L = Load/Save Menu
        case 'L':
            e.preventDefault();
            if (window.showVNOverlay) window.showVNOverlay();
            break;

        case 'h':  // H = Hide/Show UI
        case 'H':
            e.preventDefault();
            toggleUIVisibility();
            break;

        case 'f':  // F = Fullscreen
        case 'F':
            e.preventDefault();
            if (fullscreenBtn) fullscreenBtn.click();
            break;

        // ===== QUICK SAVE/LOAD =====
        case 'F5':  // F5 = Quick Save
            e.preventDefault();
            if (window.doSaveToSlot) {
                window.doSaveToSlot(1);
                toastMsg('Quick Saved to Slot 1', 1500);
                triggerHaptic('success');
            }
            break;

        case 'F9':  // F9 = Quick Load
            e.preventDefault();
            if (window.doLoadFromSlot) {
                window.doLoadFromSlot(1);
                toastMsg('Quick Loaded from Slot 1', 1500);
            }
            break;
    }
});

// Toggle UI visibility (for screenshots)
let uiHidden = false;
function toggleUIVisibility() {
    const elements = [
        document.getElementById('dialogue'),
        document.getElementById('hud'),
        document.getElementById('hymnInfo'),
        document.getElementById('menuBtn'),
        document.getElementById('codexBtn'),
        document.getElementById('saveBtn'),
        document.getElementById('vnMenuBtn'),
        document.getElementById('fullscreenBtn')
    ];

    uiHidden = !uiHidden;
    elements.forEach(el => {
        if (el) el.style.opacity = uiHidden ? '0' : '1';
    });

    if (uiHidden) {
        toastMsg('UI Hidden (Press H to show)', 1500);
    }
}

/* ========================================
   DEITY BLESSINGS SYSTEM
   ======================================== */
window.unlockBlessing = function (deity) {
    if (!state.blessings[deity]) return;
    if (state.blessings[deity].unlocked) return; // Already unlocked

    state.blessings[deity].unlocked = true;

    // Visual feedback
    if (window.effects && window.effects.playWishAnimation) {
        const b = state.blessings[deity];
        window.effects.playWishAnimation(b.name, b.effect, null, deity);
    }

    // Haptic feedback
    triggerHaptic('success');

    // Toast
    toastMsg(`${state.blessings[deity].icon} ${state.blessings[deity].name} Unlocked!`, 3000);

    console.log(`Blessing unlocked: ${deity}`);
};

window.activateBlessing = function (deity) {
    if (!state.blessings[deity] || !state.blessings[deity].unlocked) return false;

    // Deactivate all others first
    Object.keys(state.blessings).forEach(d => {
        state.blessings[d].active = false;
    });

    state.blessings[deity].active = true;

    // Visual glow on body
    document.body.classList.remove('blessing-agni', 'blessing-indra', 'blessing-varuna', 'blessing-saraswati');
    document.body.classList.add(`blessing-${deity}`);

    // Play elemental burst effect
    if (window.effects && window.effects.playBlessingBurst) {
        window.effects.playBlessingBurst(deity);
    }

    triggerHaptic('medium');
    toastMsg(`${state.blessings[deity].icon} ${state.blessings[deity].name} Active`, 2000);

    return true;
};

window.deactivateBlessing = function () {
    Object.keys(state.blessings).forEach(d => {
        state.blessings[d].active = false;
    });
    document.body.classList.remove('blessing-agni', 'blessing-indra', 'blessing-varuna', 'blessing-saraswati');
};

window.getActiveBlessing = function () {
    return Object.keys(state.blessings).find(d => state.blessings[d].active) || null;
};

/* ========================================
   HAPTIC FEEDBACK SYSTEM
   ======================================== */
window.triggerHaptic = function (type) {
    if (!state.accessibility.hapticsEnabled) return;

    // Try native vibration API first (Android)
    if (navigator.vibrate) {
        function autoAdvance() {
            if (!state.settings.autoMode) return;
            // Don't auto-advance if waiting for choice or other input
            if (state.isWaitingForInput || state.isChoosing) {
                clearTimeout(autoTimer); // Ensure timer is killed
                return;
            }

            const readTime = Math.max(1000, document.getElementById('dialogueText').innerText.length * 50);

            clearTimeout(autoTimer); // Clear any existing
            autoTimer = setTimeout(() => {
                if (state.settings.autoMode && !state.isWaitingForInput && !state.isChoosing) {
                    advanceDialog();
                }
            }, readTime);
        }
        try {
            switch (type) {
                case 'light':
                    navigator.vibrate(15);
                    break;
                case 'medium':
                    navigator.vibrate(30);
                    break;
                case 'heavy':
                    navigator.vibrate(60);
                    break;
                case 'success':
                    navigator.vibrate([30, 50, 30]);
                    break;
                case 'error':
                    navigator.vibrate([50, 30, 50, 30, 50]);
                    break;
                default:
                    navigator.vibrate(20);
            }
            console.log('Haptic triggered:', type);
            return;
        } catch (e) {
            console.warn('Vibration failed:', e);
        }
    }

    // Fallback for iOS: Use AudioContext to create a "thump" sound
    // This provides audio feedback since iOS doesn't support vibration API
    if (window.AudioContext || window.webkitAudioContext) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            osc.frequency.value = 50; // Very low frequency "thump"
            gain.gain.value = 0.1;

            const duration = type === 'heavy' ? 0.08 : type === 'medium' ? 0.05 : 0.03;

            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.stop(ctx.currentTime + duration + 0.01);

            console.log('Haptic (audio fallback) triggered:', type);
        } catch (e) {
            console.warn('Audio haptic fallback failed:', e);
        }
    }
};

/* ========================================
   TEXT-TO-SPEECH SYSTEM
   ======================================== */
window.speakText = function (text, lang = 'en-IN') {
    if (!state.accessibility.ttsEnabled) return;
    if (!window.speechSynthesis) return;

    // Cancel any ongoing speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    speechSynthesis.speak(utterance);
};

window.speakMantra = function (mantraText) {
    // Use Sanskrit-appropriate voice if available
    speakText(mantraText, 'hi-IN');
};

/* ========================================
   ACCESSIBILITY TOGGLES
   ======================================== */
window.toggleDyslexiaFont = function (enabled) {
    state.accessibility.dyslexiaFont = enabled;
    if (enabled) {
        document.body.classList.add('font-dyslexia');
    } else {
        document.body.classList.remove('font-dyslexia');
    }
};

window.setColorBlindMode = function (mode) {
    state.accessibility.colorBlindMode = mode;
    document.body.classList.remove('cb-deuteranopia', 'cb-protanopia', 'cb-tritanopia');
    if (mode !== 'none') {
        document.body.classList.add(`cb-${mode}`);
    }
};

window.toggleTTS = function (enabled) {
    state.accessibility.ttsEnabled = enabled;
    if (enabled) {
        toastMsg('Text-to-Speech Enabled', 1500);
    }
};

window.toggleHaptics = function (enabled) {
    state.accessibility.hapticsEnabled = enabled;
    if (enabled) {
        triggerHaptic('medium');
    }
};

/* ========================================
   CG GALLERY SYSTEM
   ======================================== */
window.unlockCG = function (cgId, title, thumbSrc) {
    if (state.unlockedCGs.find(cg => cg.id === cgId)) return; // Already unlocked

    state.unlockedCGs.push({
        id: cgId,
        title: title || cgId,
        thumb: thumbSrc || 'bg/Transition.jpg',
        unlockedAt: Date.now()
    });

    triggerHaptic('success');
    toastMsg(`🖼️ New CG Unlocked: ${title || cgId}`, 2500);
};

/* ========================================
   SCENE TRACKING (For Theater & Progress)
   ======================================== */
window.trackSceneVisit = function (sceneId) {
    if (!sceneId) return;
    if (!state.visitedScenes.includes(sceneId)) {
        state.visitedScenes.push(sceneId);
        console.log(`Scene tracked: ${sceneId}`);
    }
};

window.completeTrial = function (trialId) {
    if (!trialId) return;
    if (!state.completedTrials.includes(trialId)) {
        state.completedTrials.push(trialId);
        triggerHaptic('success');
        toastMsg(`⚔️ Trial Complete!`, 2000);

        // Auto-unlock corresponding blessing
        const deity = trialId.split('_')[0]; // e.g., 'agni' from 'agni_trial_1'
        if (state.blessings[deity]) {
            window.unlockBlessing(deity);
        }
    }
};

/* ========================================
   READING STATISTICS SYSTEM
   ======================================== */
// Start play timer
let playTimeInterval = null;
window.startPlayTimer = function () {
    if (playTimeInterval) return; // Already running
    state.stats.lastPlayedDate = new Date().toISOString();
    playTimeInterval = setInterval(() => {
        state.stats.totalTimePlayed++;
    }, 1000);
};

window.stopPlayTimer = function () {
    if (playTimeInterval) {
        clearInterval(playTimeInterval);
        playTimeInterval = null;
    }
};

// Auto-start timer when game loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => window.startPlayTimer(), 1000);
});

// Track dialogue/words
window.trackDialogue = function (text) {
    if (!text) return;
    state.stats.dialoguesViewed++;
    state.stats.wordsRead += text.split(/\s+/).filter(w => w.length > 0).length;
};

// Track mantra encounters
window.trackMantra = function () {
    state.stats.mantrasEncountered++;
};

// Format time for display
window.formatPlayTime = function (seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
        return `${hrs}h ${mins}m ${secs}s`;
    } else if (mins > 0) {
        return `${mins}m ${secs}s`;
    }
    return `${secs}s`;
};

/* ========================================
   SCREENSHOT MODE
   ======================================== */
let screenshotMode = false;
let screenshotFilter = 'none';

window.toggleScreenshotMode = function (filter = 'none') {
    screenshotMode = !screenshotMode;
    screenshotFilter = filter;

    const uiElements = [
        '#dialogueBox', '#hud', '#choices', '.fab', '#vnMenuBtn',
        '#fullscreenBtn', '#viewerBtn', '.vn-overlay', '.toast'
    ];

    if (screenshotMode) {
        // Hide UI
        uiElements.forEach(sel => {
            const el = document.querySelector(sel);
            if (el) el.style.visibility = 'hidden';
        });

        // Add screenshot controls overlay
        let controls = document.getElementById('screenshotControls');
        if (!controls) {
            controls = document.createElement('div');
            controls.id = 'screenshotControls';
            controls.innerHTML = `
                <div style="position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9999;
                            background:rgba(0,0,0,0.8);padding:15px 25px;border-radius:12px;
                            display:flex;gap:10px;align-items:center">
                    <select id="ssFilter" class="btn" style="padding:8px">
                        <option value="none">No Filter</option>
                        <option value="sepia">Sepia</option>
                        <option value="grayscale">Grayscale</option>
                        <option value="vintage">Vintage</option>
                        <option value="dramatic">Dramatic</option>
                    </select>
                    <button class="btn" onclick="captureScreenshot()">📷 Capture</button>
                    <button class="btn" onclick="toggleScreenshotMode()">✖ Exit</button>
                </div>
            `;
            document.body.appendChild(controls);
            document.getElementById('ssFilter').value = screenshotFilter;
            document.getElementById('ssFilter').onchange = (e) => applyScreenshotFilter(e.target.value);
        }
        controls.style.display = 'block';

        applyScreenshotFilter(screenshotFilter);
        toastMsg('📸 Screenshot Mode - UI Hidden', 1500);
    } else {
        // Show UI
        uiElements.forEach(sel => {
            const el = document.querySelector(sel);
            if (el) el.style.visibility = 'visible';
        });

        const controls = document.getElementById('screenshotControls');
        if (controls) controls.style.display = 'none';

        // Remove filter
        document.getElementById('stage').style.filter = '';
    }
};

window.applyScreenshotFilter = function (filter) {
    const stage = document.getElementById('stage');
    if (!stage) return;

    switch (filter) {
        case 'sepia':
            stage.style.filter = 'sepia(0.7)';
            break;
        case 'grayscale':
            stage.style.filter = 'grayscale(1)';
            break;
        case 'vintage':
            stage.style.filter = 'sepia(0.3) contrast(1.1) brightness(0.9)';
            break;
        case 'dramatic':
            stage.style.filter = 'contrast(1.3) saturate(1.2) brightness(0.85)';
            break;
        default:
            stage.style.filter = '';
    }
    screenshotFilter = filter;
};

window.captureScreenshot = function () {
    const stage = document.getElementById('stage');
    if (!stage) {
        toastMsg('❌ Could not capture screenshot', 2000);
        return;
    }

    // Elements to HIDE during screenshot (everything except bg, sprites, dialogue)
    const elementsToHide = [
        '#toast',
        '#hud',
        '#hymnInfo',
        '#menuBtn',
        '#codexBtn',
        '#saveBtn',
        '#vnMenuBtn',
        '#fullscreenBtn',
        '#viewerBtn',
        '#mobileMenuBtn',
        '.mobile-menu-dropdown',
        '#screenshotControls',
        '#choices',
        '#puzzle',
        '.modal',
        '#vnOverlay',
        '#landscapePrompt',
        '#wishOverlay',
        '.controls' // Hide dialogue controls (Next/Back buttons)
    ];

    // Store original visibility states
    const originalStates = [];

    // Hide all UI elements
    elementsToHide.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            if (el) {
                originalStates.push({ el, display: el.style.display, visibility: el.style.visibility, opacity: el.style.opacity });
                el.style.visibility = 'hidden';
                el.style.opacity = '0';
            }
        });
    });

    // Use html2canvas if available
    if (window.html2canvas) {
        // Small delay to ensure UI is hidden
        setTimeout(() => {
            html2canvas(stage, {
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#0c0a1e',
                scale: Math.min(window.devicePixelRatio || 1, 2), // Cap at 2x for performance
                logging: false,
                // Ignore certain elements completely
                ignoreElements: (element) => {
                    // Ignore FABs, modals, toasts, HUD
                    if (element.classList) {
                        if (element.classList.contains('fab') ||
                            element.classList.contains('modal') ||
                            element.classList.contains('mobile-menu-dropdown') ||
                            element.id === 'toast' ||
                            element.id === 'hud' ||
                            element.id === 'hymnInfo' ||
                            element.id === 'screenshotControls' ||
                            element.id === 'landscapePrompt' ||
                            element.id === 'vnOverlay') {
                            return true;
                        }
                    }
                    return false;
                }
            }).then(canvas => {
                // Restore UI visibility
                restoreUI(originalStates);
                downloadCanvas(canvas);
            }).catch(err => {
                console.error('Screenshot failed:', err);
                restoreUI(originalStates);
                toastMsg('❌ Screenshot failed. Try again.', 2000);
            });
        }, 100);
    } else {
        restoreUI(originalStates);
        toastMsg('📷 html2canvas not loaded. Right-click > Save Image', 3000);
    }
};

function restoreUI(originalStates) {
    originalStates.forEach(state => {
        if (state.el) {
            state.el.style.visibility = state.visibility || '';
            state.el.style.opacity = state.opacity || '';
        }
    });
}

function downloadCanvas(canvas) {
    try {
        const filename = `rigveda_screenshot_${Date.now()}.png`;

        // Try modern blob approach (better for mobile)
        canvas.toBlob(function (blob) {
            if (blob) {
                // Create object URL
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.download = filename;
                link.href = url;

                // Trigger download
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Cleanup
                setTimeout(() => URL.revokeObjectURL(url), 1000);

                toastMsg('📷 Screenshot Saved!', 2000);
                triggerHaptic('success');
            } else {
                // Fallback to dataURL
                fallbackDownload(canvas, filename);
            }
        }, 'image/png');
    } catch (err) {
        console.error('Download failed:', err);
        fallbackDownload(canvas, `rigveda_screenshot_${Date.now()}.png`);
    }
}

function fallbackDownload(canvas, filename) {
    try {
        const link = document.createElement('a');
        link.download = filename;
        link.href = canvas.toDataURL('image/png');
        link.click();
        toastMsg('📷 Screenshot Saved!', 2000);
        triggerHaptic('success');
    } catch (err) {
        console.error('Fallback download failed:', err);
        toastMsg('❌ Could not save. Try taking a device screenshot.', 3000);
    }
}

/* ========================================
   CHAPTER RECAP SYSTEM
   ======================================== */
window.addStoryEvent = function (eventText, mandala, type = 'story') {
    if (!eventText) return;
    state.storyEvents.push({
        text: eventText,
        mandala: mandala || state.currentMandala || 1,
        type: type, // 'story', 'choice', 'revelation', 'encounter'
        timestamp: Date.now()
    });

    // Keep only last 50 events
    if (state.storyEvents.length > 50) {
        state.storyEvents = state.storyEvents.slice(-50);
    }
};

window.getRecap = function (mandala) {
    const events = state.storyEvents.filter(e => !mandala || e.mandala === mandala);
    return events;
};

window.generateRecapText = function () {
    const events = state.storyEvents.slice(-10); // Last 10 events
    if (events.length === 0) {
        return "Your journey through the Rig Veda begins...";
    }

    const summaries = events.map(e => {
        const icon = e.type === 'choice' ? '⚡' : e.type === 'revelation' ? '✨' : e.type === 'encounter' ? '👤' : '📜';
        return `${icon} ${e.text}`;
    });

    return summaries.join('\n');
};

/* ========================================
   LANDSCAPE MODE TOGGLE
   ======================================== */
window.enableLandscapeMode = function () {
    document.body.classList.add('require-landscape');
    localStorage.setItem('requireLandscape', 'true');

    // Try to lock screen orientation to landscape using Screen Orientation API
    if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').then(() => {
            toastMsg('📱 Screen locked to landscape', 1500);
        }).catch((err) => {
            console.log('Orientation lock not supported:', err);
            toastMsg('📱 Landscape mode enabled (rotate device)', 1500);
        });
    } else {
        toastMsg('📱 Landscape mode enabled', 1500);
    }
};

window.disableLandscapeMode = function () {
    document.body.classList.remove('require-landscape');
    localStorage.setItem('requireLandscape', 'false');

    // Unlock screen orientation
    if (screen.orientation && screen.orientation.unlock) {
        try {
            screen.orientation.unlock();
        } catch (err) {
            console.log('Orientation unlock error:', err);
        }
    }
};

window.dismissLandscapePrompt = function () {
    document.body.classList.remove('require-landscape');
    // Don't save to localStorage - just dismiss for this session
    toastMsg('Playing in portrait mode', 1500);
};

window.toggleLandscapeMode = function (enabled) {
    if (enabled) {
        enableLandscapeMode();
    } else {
        disableLandscapeMode();
    }
};

// Force fullscreen + landscape on mobile (required for orientation lock to work)
window.enterFullscreenLandscape = function () {
    const docEl = document.documentElement;

    // First request fullscreen
    if (docEl.requestFullscreen) {
        docEl.requestFullscreen().then(() => {
            // Then lock to landscape
            if (screen.orientation && screen.orientation.lock) {
                screen.orientation.lock('landscape').catch(err => console.log(err));
            }
        }).catch(err => console.log('Fullscreen error:', err));
    } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(err => console.log(err));
        }
    }
};

// Auto-enable landscape mode from saved preference
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('requireLandscape') === 'true') {
        document.body.classList.add('require-landscape');
    }
    // Load Mandala 2 JSON data
    if (typeof loadMandala2Data === 'function') {
        loadMandala2Data();
    }
});

/* ---------- CINEMATIC & GENSHIN UI FEATURES ---------- */

window.setCamera = function (mode) {
    const layer = document.getElementById('sceneLayer');
    if (!layer) return;
    layer.classList.remove('zoom-apsara', 'zoom-gandharva', 'zoom-center');
    if (mode === 'apsara') layer.classList.add('zoom-apsara');
    if (mode === 'gandharva') layer.classList.add('zoom-gandharva');
    if (mode === 'center') layer.classList.add('zoom-center');
};

window.setAtmosphere = function (type) {
    const atmo = document.getElementById('atmosphere');
    if (!atmo) return;
    atmo.className = 'atmosphere-overlay'; // clear
    if (type) atmo.classList.add(type);
};

window.spawnParticles = function (type) {
    const count = 12;
    const layer = document.getElementById('sceneLayer');
    // If sceneLayer zooms, particles zoom too. If we want UI particles, use uiLayer.
    // The prototype used sceneLayer for world particles.
    if (!layer) return;

    let originX = (type === 'pink' || type === 'heart') ? '25%' : '75%';
    if (type === 'unity') originX = '50%';
    let originY = '40%';

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        if (type === 'pink' || type === 'heart') {
            const flowers = ['🌸', '✨', '🌺', '🍃'];
            p.innerText = flowers[Math.floor(Math.random() * flowers.length)];
            p.style.color = '#FFB7C5';
        } else if (type === 'unity') {
            p.innerText = '✦';
            p.style.color = '#FFD700';
        } else {
            const notes = ['🎵', '🎶', '🎼', '🔹'];
            p.innerText = notes[Math.floor(Math.random() * notes.length)];
            p.style.color = '#88CCFF';
        }
        const size = Math.random() * 0.5 + 1;
        p.style.fontSize = size + 'rem';
        p.style.left = originX;
        p.style.bottom = originY;
        const spreadX = (Math.random() - 0.5) * 200;
        p.style.marginLeft = spreadX + 'px';
        p.style.animationDelay = (Math.random() * 1) + 's';
        layer.appendChild(p);
        setTimeout(() => p.remove(), 4000);
    }
};

window.floatAffinity = function (type, amount, label) {
    const layer = document.getElementById('uiLayer');
    if (!layer) return;

    const el = document.createElement('div');
    el.className = 'affinity-floater';
    if (type === 'mind') el.className += ' blue';
    if (type === 'unity') el.style.color = '#FFD700';

    const sign = amount >= 0 ? '+' : '';
    el.innerText = `${label} ${sign}${amount}`;

    if (type === 'heart') {
        el.style.left = "25%"; el.style.bottom = "400px";
    } else if (type === 'mind') {
        el.style.right = "25%"; el.style.bottom = "400px";
    } else {
        el.style.left = "50%"; el.style.bottom = "450px";
        el.style.transform = "translateX(-50%)";
    }

    layer.appendChild(el);
    setTimeout(() => el.remove(), 2000);
};

window.showStanzaDocked = function (htmlContent, label = "Active Verse") {
    const display = document.getElementById('stanzaDisplay');
    const content = document.getElementById('stanzaText');
    const lbl = document.getElementById('stanzaLabel');
    if (!display) return;

    if (!htmlContent) {
        display.classList.remove('active');
        return;
    }

    content.innerHTML = htmlContent;
    lbl.innerText = label;
    display.classList.add('active');
};

window.hideStanzaDocked = function () {
    const display = document.getElementById('stanzaDisplay');
    if (display) display.classList.remove('active');
};

window.triggerQTE = function (el) {
    if (el.classList.contains('qte-clicked')) return;
    // Play SFX
    if (window.audio && window.audio.playChime) window.audio.playChime('bonus');

    el.classList.add('qte-clicked');
    const originalText = el.innerText;
    el.innerText = originalText + " (+BONUS!)";

    // Grant bonus
    applyAffinity('unity', 2);

    // Restore text after delay
    setTimeout(() => {
        el.innerText = originalText;
    }, 2000);
};

/* --- GENSHIN MENU --- */
let genshinUsedOptions = new Set(); // Track which options have been used
let genshinCurrentOptions = null; // Store current menu options
let genshinCurrentTitle = ''; // Store current menu title
let genshinCurrentMenuId = 'default';
let genshinChoiceLocked = false;

window.showGenshinChoice = function (title, options, menuId = 'default') {
    const menu = document.getElementById('genshinMenu');
    const cont = document.getElementById('menuOptions');
    const titleEl = document.getElementById('menuTitle');
    const prompt = document.getElementById('interactionPrompt');

    if (!menu || !cont) return;

    // Reset used options if this is a new menu
    if (genshinCurrentMenuId !== menuId) {
        genshinUsedOptions = new Set();
        genshinCurrentMenuId = menuId;
    }

    // Store for later re-show
    genshinCurrentOptions = options;
    genshinCurrentTitle = title;
    genshinChoiceLocked = false;

    // BLOCK Auto/Next while menu is visible
    if (typeof state !== 'undefined') {
        state.isWaitingForInput = true;
        state.isChoosing = true;
    }

    // Disable Auto and Next buttons
    const autoBtn = document.getElementById('autoBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (autoBtn) autoBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;

    if (prompt) {
        prompt.style.opacity = "0";
        prompt.style.pointerEvents = "none";
    }

    // Hide standard choices if open
    const stdChoices = document.getElementById('choices');
    if (stdChoices) stdChoices.classList.remove('show');

    titleEl.innerText = title;
    let html = '';

    options.forEach((opt, idx) => {
        const isUsed = genshinUsedOptions.has(idx);
        const callbackId = `genshin_cb_${Date.now()}_${idx}`;

        window[callbackId] = () => {
            if (genshinChoiceLocked) return;
            if (isUsed) return; // Already used
            genshinChoiceLocked = true;

            if (window.audio && window.audio.playClick) window.audio.playClick();

            // Spawn particles based on option type
            if (opt.type === 'heart' || opt.type === 'apsara') {
                window.spawnParticles('pink');
            } else if (opt.type === 'mind' || opt.type === 'gandharva') {
                window.spawnParticles('blue');
            }

            // Mark as used
            genshinUsedOptions.add(idx);

            // HIDE MENU TEMPORARILY (not close) - so Next can work for dialogue
            menu.classList.remove('active');

            // RE-ENABLE Next for the option's dialogue
            if (typeof state !== 'undefined') {
                state.isWaitingForInput = false;
                state.isChoosing = false;
                // Mark that we're in an Ask dialogue - will auto-return when scene ends
                state.askDialogueActive = true;
                state.askDialogueStepCount = 0;
            }
            if (autoBtn) autoBtn.disabled = false;
            if (nextBtn) nextBtn.disabled = false;

            // Execute action
            try {
                opt.action();
            } finally {
                genshinChoiceLocked = false;
            }
            delete window[callbackId];
        };

        let icon = '✦';
        if (opt.type === 'heart') icon = '🌸';
        if (opt.type === 'mind') icon = '🎼';
        if (opt.type === 'unity') icon = '⚖️';
        if (opt.icon) icon = opt.icon;

        // Style used options differently
        const usedClass = isUsed ? 'used' : '';
        const usedMark = isUsed ? ' ✓' : '';

        html += `
            <div class="genshin-option ${usedClass}" onclick="window['${callbackId}']()" ${isUsed ? 'style="opacity: 0.4; pointer-events: none;"' : ''}>
                <span class="icon-bubble" style="font-size:1.2rem">${icon}</span>
                <span class="genshin-text">${opt.label}${usedMark}</span>
            </div>
        `;
    });

    // Add close button to finish early
    html += `
        <div class="genshin-option" onclick="window.closeGenshinMenu()" style="margin-top:10px; opacity: 0.7;">
            <span class="icon-bubble" style="font-size:1.2rem">✖</span>
            <span class="genshin-text">Done / Close</span>
        </div>
    `;

    cont.innerHTML = html;
    menu.classList.add('active');
};

// Call this at the END of an option's dialogue to return to the Ask menu
window.returnToAskMenu = function () {
    // Check if all options used
    let allUsed = true;
    if (genshinCurrentOptions) {
        genshinCurrentOptions.forEach((o, i) => {
            if (!genshinUsedOptions.has(i)) allUsed = false;
        });
    }

    if (allUsed) {
        // All done, close menu completely
        window.closeGenshinMenu();
    } else {
        // Show menu again with remaining options
        window.showGenshinChoice(genshinCurrentTitle, genshinCurrentOptions, genshinCurrentMenuId);
    }
};

window.closeGenshinMenu = function () {
    const menu = document.getElementById('genshinMenu');
    if (menu) menu.classList.remove('active');

    // Clear stored options
    genshinCurrentOptions = null;
    genshinUsedOptions = new Set();
    genshinChoiceLocked = false;

    // RE-ENABLE Auto/Next
    if (typeof state !== 'undefined') {
        state.isWaitingForInput = false;
        state.isChoosing = false;
        state.askDialogueActive = false;
    }

    const autoBtn = document.getElementById('autoBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (autoBtn) autoBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    const prompt = document.getElementById('interactionPrompt');
    if (prompt) {
        prompt.style.opacity = "1";
        prompt.style.pointerEvents = "auto";
    }
};

/* --- CHARACTER PARTICLES --- */
window.spawnParticles = function (type) {
    const count = 12;
    const layer = document.getElementById('sceneLayer') || document.querySelector('.stage');
    if (!layer) return;

    let originX = '50%';
    let originY = '40%';

    // Position based on character
    if (type === 'heart' || type === 'pink' || type === 'apsara') {
        originX = '25%';
    } else if (type === 'mind' || type === 'blue' || type === 'gandharva') {
        originX = '75%';
    }

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');

        // Character-specific particles
        if (type === 'heart' || type === 'pink' || type === 'apsara') {
            const flowers = ['🌸', '✨', '🌺', '🍃', '💮'];
            p.innerText = flowers[Math.floor(Math.random() * flowers.length)];
        } else if (type === 'mind' || type === 'blue' || type === 'gandharva') {
            const notes = ['🎵', '🎶', '🎼', '🔹', '✨'];
            p.innerText = notes[Math.floor(Math.random() * notes.length)];
        } else if (type === 'unity') {
            const symbols = ['⚖️', '☯️', '✨', '💫'];
            p.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        } else {
            // Default golden particles
            const stars = ['✨', '⭐', '💫'];
            p.innerText = stars[Math.floor(Math.random() * stars.length)];
        }

        const size = Math.random() * 0.5 + 1;
        p.style.fontSize = size + 'rem';
        p.style.left = originX;
        p.style.bottom = originY;
        const spreadX = (Math.random() - 0.5) * 200;
        p.style.marginLeft = spreadX + 'px';
        p.style.animationDelay = (Math.random() * 1) + 's';

        layer.appendChild(p);
        setTimeout(() => p.remove(), 4000);
    }
};

/* --- INSIGHT POPUP --- */
window.showInsightPopup = function (title = 'Insight Gained', subtitle = 'Verse Unlocked') {
    const popup = document.getElementById('questPopup');
    if (!popup) return;

    const titleEl = popup.querySelector('.quest-title');
    const subEl = popup.querySelector('.quest-subtitle');
    if (titleEl) titleEl.innerText = title;
    if (subEl) subEl.innerText = subtitle;

    popup.classList.add('active');
    setTimeout(() => popup.classList.remove('active'), 4000);
};

/* --- VEDA LOG / ARCHIVE --- */
window.toggleVedaLog = function () {
    const menu = document.getElementById('archiveMenu');
    if (!menu) return;

    if (menu.classList.contains('show')) {
        menu.classList.remove('show');
        return;
    }

    // Populate with unlocked stanzas (placeholder logic)
    const list = document.getElementById('archiveList');
    if (list) {
        list.innerHTML = '<div class="archive-item">Hymn 1.1: Agni ✅</div>';
    }
    menu.classList.add('show');
};
