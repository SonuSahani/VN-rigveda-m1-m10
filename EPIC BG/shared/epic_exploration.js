(function () {
'use strict';

if (window.EpicBgExploration || !window.THREE) {
    return;
}

const DOWN = new THREE.Vector3(0, -1, 0);
const FORWARD = new THREE.Vector3(0, 0, -1);
const RIGHT = new THREE.Vector3(1, 0, 0);
const TMP = new THREE.Vector3();
const BOX_SIZE = new THREE.Vector3();
const WORLD_NORMAL = new THREE.Vector3();
const NORMAL_MATRIX = new THREE.Matrix3();

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function hashText(text) {
    return String(text || 'epic').split('').reduce(function (total, char, index) {
        return (total + char.charCodeAt(0) * (index + 13)) % 2147483647;
    }, 37);
}

function noise(seed, offset) {
    const value = Math.sin(seed * 0.0013 + offset * 17.17) * 43758.5453;
    return value - Math.floor(value);
}

function toVector3(value, fallback) {
    if (value instanceof THREE.Vector3) {
        return value.clone();
    }
    if (value && typeof value.x === 'number' && typeof value.y === 'number' && typeof value.z === 'number') {
        return new THREE.Vector3(value.x, value.y, value.z);
    }
    return fallback.clone();
}

function deriveAccent(id, base) {
    if (typeof base === 'number') {
        return new THREE.Color(base);
    }
    const color = new THREE.Color();
    color.setHSL((hashText(id) % 360) / 360, 0.72, 0.56);
    return color;
}

function injectStyles() {
    if (document.getElementById('epic-exploration-style')) {
        return;
    }

    const style = document.createElement('style');
    style.id = 'epic-exploration-style';
    style.textContent = [
        '#epic-exploration-hud{position:fixed;top:18px;right:18px;z-index:55;width:min(320px,calc(100vw - 32px));padding:14px;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,rgba(8,12,20,.86),rgba(4,6,12,.72));backdrop-filter:blur(16px);box-shadow:0 20px 60px rgba(0,0,0,.35);font-family:Inter,system-ui,sans-serif;color:#f4efe4;transition:transform .24s ease,box-shadow .24s ease}',
        '#epic-exploration-hud.is-pulse{transform:translateY(-2px);box-shadow:0 24px 72px rgba(0,0,0,.42)}',
        '#epic-exploration-hud .hud-actions{display:grid;grid-template-columns:1fr auto;gap:8px}',
        '#epic-exploration-hud button{border:0;border-radius:999px;padding:10px 14px;font:inherit;font-weight:700;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}',
        '#epic-exploration-hud .explore-toggle{color:#0b1220;background:linear-gradient(135deg,#f4d06f,#ffd98b)}',
        '#epic-exploration-hud .explore-toggle.is-active{background:linear-gradient(135deg,#8ff3ff,#6be0b9)}',
        '#epic-exploration-hud .recall-btn{color:rgba(255,255,255,.86);background:rgba(255,255,255,.1)}',
        '#epic-exploration-hud .explore-mode{margin-top:10px;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.68)}',
        '#epic-exploration-hud .explore-scene{margin-top:4px;font-size:16px;font-weight:700}',
        '#epic-exploration-hud .explore-status{margin-top:8px;font-size:12px;line-height:1.45;color:rgba(255,255,255,.82)}',
        '#epic-exploration-hud .explore-score{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
        '#epic-exploration-hud .explore-chip{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);font-size:11px}',
        '#epic-exploration-hud .explore-chip strong{display:block;margin-top:3px;font-size:18px}',
        '#epic-exploration-hud .explore-help{margin-top:10px;font-size:10px;line-height:1.45;color:rgba(255,255,255,.58)}',
        '#epic-exploration-popup{position:fixed;left:50%;top:70px;transform:translateX(-50%) translateY(-10px);min-width:260px;max-width:min(520px,calc(100vw - 32px));padding:12px 14px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,rgba(8,12,20,.9),rgba(4,8,14,.8));backdrop-filter:blur(14px);box-shadow:0 16px 46px rgba(0,0,0,.32);color:#f9f4eb;opacity:0;pointer-events:none;transition:opacity .25s ease,transform .25s ease;z-index:56;font-family:Inter,system-ui,sans-serif}',
        '#epic-exploration-popup.is-visible{opacity:1;transform:translateX(-50%) translateY(0)}',
        '#epic-exploration-popup .popup-title{font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.64)}',
        '#epic-exploration-popup .popup-body{margin-top:6px;font-size:13px;line-height:1.45}',
        '.panel-title,.scene-desc,#sceneDesc{display:none !important}',
        '.scene-title,#sceneTitle{position:fixed !important;left:16px !important;right:auto !important;bottom:14px !important;top:auto !important;transform:none !important;margin:0 !important;padding:6px 10px !important;width:auto !important;max-width:min(46vw,320px) !important;font-size:11px !important;line-height:1.2 !important;letter-spacing:.14em !important;text-transform:uppercase !important;font-weight:700 !important;text-align:left !important;opacity:.48 !important;z-index:12 !important;pointer-events:none !important;border-radius:999px !important;background:rgba(3,6,14,.28) !important;border:1px solid rgba(255,255,255,.1) !important;backdrop-filter:blur(6px) !important;box-shadow:0 10px 30px rgba(0,0,0,.18) !important;text-shadow:none !important}',
        '.scene-title::before,#sceneTitle::before{content:"SCENE";display:inline-block;margin-right:.55em;opacity:.55}'
    ].join('');
    document.head.appendChild(style);
}

function hideShowcaseLabels() {
    document.querySelectorAll('.panel-title,.scene-desc,#sceneDesc').forEach(function (node) {
        node.style.display = 'none';
        node.setAttribute('aria-hidden', 'true');
    });

    document.querySelectorAll('.scene-title,#sceneTitle').forEach(function (node) {
        node.style.display = 'block';
        node.setAttribute('aria-hidden', 'false');
    });
}

function createHud() {
    injectStyles();

    const root = document.createElement('aside');
    root.id = 'epic-exploration-hud';
    root.innerHTML = [
        '<div class="hud-actions">',
        '<button type="button" class="explore-toggle">Explore Mode</button>',
        '<button type="button" class="recall-btn">Recall</button>',
        '</div>',
        '<div class="explore-mode">Orbit Showcase</div>',
        '<div class="explore-scene">Epic BG</div>',
        '<div class="explore-status">Scene-aware paths, relics, and safer movement will appear here.</div>',
        '<div class="explore-score">',
        '<div class="explore-chip"><span class="token-label">Tokens</span><strong class="tokens-value">0</strong></div>',
        '<div class="explore-chip"><span class="relic-label">Relics</span><strong class="relics-value">0</strong></div>',
        '</div>',
        '<div class="explore-help">WASD move, mouse look, Shift sprint, Q/E rise or dive, R recall.</div>'
    ].join('');

    document.body.appendChild(root);

    return {
        root: root,
        toggle: root.querySelector('.explore-toggle'),
        recall: root.querySelector('.recall-btn'),
        mode: root.querySelector('.explore-mode'),
        scene: root.querySelector('.explore-scene'),
        status: root.querySelector('.explore-status'),
        tokenLabel: root.querySelector('.token-label'),
        relicLabel: root.querySelector('.relic-label'),
        tokens: root.querySelector('.tokens-value'),
        relics: root.querySelector('.relics-value'),
        help: root.querySelector('.explore-help')
    };
}

function createPopup() {
    const root = document.createElement('aside');
    root.id = 'epic-exploration-popup';
    root.innerHTML = '<div class="popup-title"></div><div class="popup-body"></div>';
    document.body.appendChild(root);
    return {
        root: root,
        title: root.querySelector('.popup-title'),
        body: root.querySelector('.popup-body')
    };
}

function classifyFamily(id, title) {
    const text = (String(id) + ' ' + String(title)).toLowerCase();

    if (/agni|lava|infernal|surya|sun|solar|flame|ember|naraka|underworld|kurukshetra/.test(text)) {
        return 'ember';
    }
    if (/varuna|ocean|milk|amrit|depth|sagara|water|ice|glacial/.test(text)) {
        return 'oceanic';
    }
    if (/void|hiranya|purusha|nada|samsara|atma|mind|glitch|nasadiya/.test(text)) {
        return 'arcane';
    }
    if (/jungle|forest|dandaka|goloka|padma|kalpa|soma|scenic/.test(text)) {
        return 'verdant';
    }
    if (/vaikuntha|kailash|brahma|ayodhya|dwaraka|celestial|indra|svarga|triloka|rigvedic|puranic|floating/.test(text)) {
        return 'divine';
    }
    return 'mystic';
}

function inferLocomotion(id, title, family) {
    const text = (String(id) + ' ' + String(title)).toLowerCase();

    if (/ocean|milk|amrit|water|depth|glacial|ice|sea|sagara|underwater/.test(text) || family === 'oceanic') {
        return 'swim';
    }
    if (/sky|space|celestial|floating|cosmic|void|atma|soul|mind|glitch|hiranya|purusha|svarga|triloka/.test(text)) {
        return 'fly';
    }
    return 'grounded';
}

function buildProfile(id, title, accent) {
    const seed = hashText(id + ':' + title);
    const family = classifyFamily(id, title);
    const locomotion = inferLocomotion(id, title, family);
    const difficulty = clamp(
        1 + Math.floor(noise(seed, 4) * 4) + (family === 'arcane' ? 1 : 0) - (family === 'verdant' ? 1 : 0),
        1,
        4
    );

    const base = {
        accent: deriveAccent(id, accent),
        seed: seed,
        family: family,
        locomotion: locomotion,
        locomotionLabel: locomotion === 'swim' ? 'swim' : locomotion === 'fly' ? 'flight' : 'surface',
        difficulty: difficulty,
        difficultyLabel: ['easy', 'medium', 'hard', 'maze'][difficulty - 1],
        moveSpeed: locomotion === 'swim' ? 10 : locomotion === 'fly' ? 13 : 14,
        sprintMultiplier: locomotion === 'swim' ? 1.35 : locomotion === 'fly' ? 1.55 : 1.65,
        verticalSpeed: locomotion === 'swim' ? 11 : locomotion === 'fly' ? 16 : 0,
        routeBaseOffset: locomotion === 'fly' ? -4 : locomotion === 'swim' ? -12 : -24,
        routeVerticalBoost: locomotion === 'fly' ? 16 : locomotion === 'swim' ? 8 : 0,
        routeDistanceScale: locomotion === 'fly' ? 2.45 : locomotion === 'swim' ? 2.05 : 1.85,
        routeLateralScale: locomotion === 'fly' ? 2.1 : locomotion === 'swim' ? 1.75 : 1.45,
        routeHeightScale: locomotion === 'fly' ? 1.65 : locomotion === 'swim' ? 1.28 : 1.16,
        platformScale: locomotion === 'fly' ? 0.98 : locomotion === 'swim' ? 0.94 : 0.9,
        supportSearchRange: locomotion === 'grounded' ? 40 : 46,
        supportSnapAbove: locomotion === 'grounded' ? 9 : 11,
        roamRadius: locomotion === 'fly' ? 176 : locomotion === 'swim' ? 136 : 108,
        buoyancy: locomotion === 'swim' ? 0.75 : 0,
        fluidBob: locomotion === 'swim' ? 0.45 : 0,
        eyeHeight: locomotion === 'fly' ? 4.2 : locomotion === 'swim' ? 3.9 : 3.8,
        epicFov: locomotion === 'fly' ? 60 : locomotion === 'swim' ? 58 : 56,
        viewDistance: locomotion === 'fly' ? 160 : locomotion === 'swim' ? 132 : 118
    };

    if (family === 'ember') {
        return Object.assign(base, {
            pathStyle: noise(seed, 8) > 0.5 ? 'rift' : 'zigzag',
            artifactStyle: 'emberShrine',
            tokenLabel: 'Embers',
            relicLabel: 'Relics',
            ambient: { root: 74, drone: 110, pulse: 0.18, wave: 'sawtooth' },
            tokenMessages: ['Scorch ember secured.', 'Heat glyph gathered.', 'Ash spark captured.'],
            relicMessages: ['Infernal relic stabilized.', 'Ritual brazier awakened.', 'Fire sigil answered your touch.']
        });
    }

    if (family === 'oceanic') {
        return Object.assign(base, {
            pathStyle: noise(seed, 9) > 0.5 ? 'weave' : 'atoll',
            artifactStyle: 'pearlNode',
            tokenLabel: 'Pearls',
            relicLabel: 'Altars',
            ambient: { root: 146, drone: 220, pulse: 0.07, wave: 'sine' },
            tokenMessages: ['Luminous pearl gathered.', 'Current blessing collected.', 'Tide mote secured.'],
            relicMessages: ['Ocean altar resonated.', 'Deep current shrine unlocked.', 'Sea memory surfaced.']
        });
    }

    if (family === 'arcane') {
        return Object.assign(base, {
            pathStyle: noise(seed, 10) > 0.4 ? 'maze' : 'spiral',
            artifactStyle: 'runeCore',
            tokenLabel: 'Sigils',
            relicLabel: 'Keys',
            ambient: { root: 98, drone: 156, pulse: 0.13, wave: 'triangle' },
            tokenMessages: ['Sigil thread captured.', 'Thought spark recorded.', 'Void rune aligned.'],
            relicMessages: ['Cipher core unlocked.', 'Fractal key deciphered.', 'Arcane anchor answered.']
        });
    }

    if (family === 'verdant') {
        return Object.assign(base, {
            pathStyle: noise(seed, 11) > 0.45 ? 'canopy' : 'branching',
            artifactStyle: 'lotusTotem',
            tokenLabel: 'Wisps',
            relicLabel: 'Blooms',
            ambient: { root: 130, drone: 196, pulse: 0.09, wave: 'triangle' },
            tokenMessages: ['Forest wisp gathered.', 'Bloom spark found.', 'Canopy mote collected.'],
            relicMessages: ['Lotus relic bloomed.', 'Living totem awakened.', 'Sacred grove answered.']
        });
    }

    if (family === 'divine') {
        return Object.assign(base, {
            pathStyle: noise(seed, 12) > 0.42 ? 'radiant' : 'arc',
            artifactStyle: 'haloObelisk',
            tokenLabel: 'Blessings',
            relicLabel: 'Shrines',
            ambient: { root: 196, drone: 294, pulse: 0.08, wave: 'sine' },
            tokenMessages: ['Blessing shard received.', 'Celestial mote gathered.', 'Halo ember answered.'],
            relicMessages: ['Shrine awakened.', 'A sacred obelisk unfolded.', 'Divine seal accepted you.']
        });
    }

    return Object.assign(base, {
        pathStyle: noise(seed, 13) > 0.5 ? 'arc' : 'spiral',
        artifactStyle: 'prismBloom',
        tokenLabel: 'Motes',
        relicLabel: 'Anchors',
        ambient: { root: 164, drone: 246, pulse: 0.11, wave: 'triangle' },
        tokenMessages: ['Aether mote gathered.', 'Prism dust secured.', 'Echo spark collected.'],
        relicMessages: ['Anchor prism unlocked.', 'Mystic node aligned.', 'Aether relic stabilized.']
    });
}

function createAudioController() {
    let context = null;
    let master = null;
    let ambientNodes = [];
    let ambientActive = false;
    let profile = null;
    let noiseBuffer = null;

    function ensure() {
        if (!context) {
            const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextCtor) {
                return null;
            }
            context = new AudioContextCtor();
            master = context.createGain();
            master.gain.value = 0.18;
            master.connect(context.destination);
        }

        if (context.state === 'suspended') {
            context.resume();
        }

        if (!noiseBuffer) {
            noiseBuffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
            const data = noiseBuffer.getChannelData(0);
            for (let index = 0; index < data.length; index += 1) {
                data[index] = (Math.random() * 2) - 1;
            }
        }

        return context;
    }

    function tone(frequency, wave, volume, duration, offset) {
        const audio = ensure();
        if (!audio) {
            return;
        }

        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        const startAt = audio.currentTime + (offset || 0);

        oscillator.type = wave || 'sine';
        oscillator.frequency.value = frequency;
        oscillator.connect(gain);
        gain.connect(master);
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
        oscillator.start(startAt);
        oscillator.stop(startAt + duration + 0.02);
    }

    function stopAmbient() {
        ambientActive = false;
        ambientNodes.forEach(function (entry) {
            try {
                if (entry.gain && context) {
                    entry.gain.gain.cancelScheduledValues(context.currentTime);
                    entry.gain.gain.linearRampToValueAtTime(0.0001, context.currentTime + 0.35);
                }
                if (entry.source && entry.source.stop) {
                    entry.source.stop(context.currentTime + 0.4);
                }
            } catch (_error) {
            }
        });
        ambientNodes = [];
    }

    function startAmbient() {
        const audio = ensure();
        if (!audio || !profile) {
            return;
        }

        stopAmbient();
        ambientActive = true;

        const mainOsc = audio.createOscillator();
        const mainGain = audio.createGain();
        mainOsc.type = profile.ambient.wave;
        mainOsc.frequency.value = profile.ambient.root;
        mainGain.gain.value = 0.0001;
        mainGain.gain.linearRampToValueAtTime(0.05, audio.currentTime + 1.1);
        mainOsc.connect(mainGain);
        mainGain.connect(master);
        mainOsc.start();
        ambientNodes.push({ source: mainOsc, gain: mainGain });

        const droneOsc = audio.createOscillator();
        const droneGain = audio.createGain();
        droneOsc.type = 'sine';
        droneOsc.frequency.value = profile.ambient.drone;
        droneGain.gain.value = 0.0001;
        droneGain.gain.linearRampToValueAtTime(0.028, audio.currentTime + 1.6);
        droneOsc.connect(droneGain);
        droneGain.connect(master);
        droneOsc.start();
        ambientNodes.push({ source: droneOsc, gain: droneGain });

        const lfo = audio.createOscillator();
        const lfoGain = audio.createGain();
        lfo.type = 'sine';
        lfo.frequency.value = profile.ambient.pulse;
        lfoGain.gain.value = 12;
        lfo.connect(lfoGain);
        lfoGain.connect(mainOsc.frequency);
        lfo.start();
        ambientNodes.push({ source: lfo, gain: lfoGain });

        const noiseSource = audio.createBufferSource();
        const filter = audio.createBiquadFilter();
        const noiseGain = audio.createGain();
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;
        filter.type = profile.family === 'ember' ? 'bandpass' : 'lowpass';
        filter.frequency.value = profile.family === 'oceanic' ? 450 : 900;
        noiseGain.gain.value = profile.family === 'arcane' ? 0.018 : 0.012;
        noiseSource.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(master);
        noiseSource.start();
        ambientNodes.push({ source: noiseSource, gain: noiseGain });
    }

    return {
        ensure: ensure,
        setProfile: function (nextProfile) {
            profile = nextProfile;
            if (ambientActive) {
                startAmbient();
            }
        },
        startAmbient: startAmbient,
        stopAmbient: stopAmbient,
        playPickup: function (kind) {
            if (!profile) {
                return;
            }
            const root = profile.ambient.root;
            if (kind === 'token') {
                tone(root * 2, 'sine', 0.08, 0.24, 0);
                tone(root * 2.6, 'triangle', 0.055, 0.3, 0.06);
            } else {
                tone(root, profile.family === 'ember' ? 'square' : 'triangle', 0.1, 0.4, 0);
                tone(root * 1.5, 'sine', 0.08, 0.48, 0.05);
                tone(root * 2, 'sine', 0.05, 0.58, 0.12);
            }
        },
        playRecall: function () {
            const root = profile ? profile.ambient.root : 150;
            tone(root * 1.1, 'triangle', 0.08, 0.2, 0);
            tone(root * 0.9, 'sine', 0.05, 0.3, 0.05);
        },
        playToggle: function (enabled) {
            const root = profile ? profile.ambient.root : 170;
            tone(enabled ? root * 1.8 : root * 1.05, 'sine', 0.06, 0.18, 0);
        }
    };
}

function attach(options) {
    hideShowcaseLabels();

    const scene = options.scene;
    const camera = options.camera;
    const renderer = options.renderer;
    const controls = options.controls;
    const hud = createHud();
    const popup = createPopup();
    const audio = createAudioController();
    const raycaster = new THREE.Raycaster();

    const state = {
        enabled: false,
        lookActive: false,
        keys: {},
        sceneId: 'epic',
        sceneTitle: 'Epic BG',
        profile: buildProfile('epic', 'Epic BG', 0xd4af37),
        accent: new THREE.Color(0xd4af37),
        focus: new THREE.Vector3(),
        spawn: new THREE.Vector3(0, 8, 38),
        anchors: [],
        routeSurfaces: [],
        environmentSurfaces: [],
        supportSurfaces: [],
        pickups: [],
        adventureObjects: [],
        tokens: 0,
        relics: 0,
        lastFrameAt: performance.now(),
        lastMouseX: 0,
        lastMouseY: 0,
        eyeHeight: 3.6,
        moveSpeed: 26,
        sprintMultiplier: 1.65,
        verticalSpeed: 0,
        viewDistance: 76,
        lastSafe: new THREE.Vector3(0, 8, 38),
        offRouteTime: 0,
        recallHeld: false,
        popupTimer: null,
        fluidLevel: 0,
        defaultFov: camera.fov
    };

    const player = {
        position: camera.position.clone(),
        yaw: 0,
        pitch: 0
    };

    function pulseHud() {
        hud.root.classList.remove('is-pulse');
        void hud.root.offsetWidth;
        hud.root.classList.add('is-pulse');
        window.setTimeout(function () {
            hud.root.classList.remove('is-pulse');
        }, 420);
    }

    function showPopup(title, body) {
        popup.title.textContent = title;
        popup.body.textContent = body;
        popup.root.classList.add('is-visible');
        if (state.popupTimer) {
            window.clearTimeout(state.popupTimer);
        }
        state.popupTimer = window.setTimeout(function () {
            popup.root.classList.remove('is-visible');
        }, 1800);
    }

    function setStatus(text) {
        hud.status.textContent = text;
    }

    function setAdventureVisibility(visible) {
        state.adventureObjects.forEach(function (object) {
            if (object) {
                object.visible = visible;
            }
        });
    }

    function updateHelpText() {
        if (state.profile.locomotion === 'fly') {
            hud.help.textContent = 'WASD move, mouse look, Shift sprint, Q/E rise or dive, R recall. Flight avoids sky drift glitches.';
            return;
        }
        if (state.profile.locomotion === 'swim') {
            hud.help.textContent = 'WASD swim, mouse look, Shift surge, Q/E ascend or dive, R recall. Water mode keeps you above the floor.';
            return;
        }
        hud.help.textContent = 'WASD move, mouse look, Shift sprint, R recall. Ground mode stays locked above detected surfaces.';
    }

    function updateHud() {
        hud.mode.textContent = state.enabled
            ? 'Exploration Active / ' + state.profile.locomotionLabel + ' / ' + state.profile.difficultyLabel
            : 'Orbit Showcase';
        hud.scene.textContent = state.sceneTitle;
        hud.tokenLabel.textContent = state.profile.tokenLabel;
        hud.relicLabel.textContent = state.profile.relicLabel;
        hud.tokens.textContent = String(state.tokens);
        hud.relics.textContent = String(state.relics);
        hud.toggle.textContent = state.enabled ? 'Return To Orbit' : 'Explore Mode';
        hud.toggle.classList.toggle('is-active', state.enabled);
        updateHelpText();
    }

    function syncCamera() {
        camera.position.copy(player.position);
        camera.rotation.order = 'YXZ';
        camera.rotation.y = player.yaw;
        camera.rotation.x = player.pitch;
        if (controls && controls.target) {
            TMP.set(0, 0, -state.viewDistance).applyQuaternion(camera.quaternion).add(camera.position);
            controls.target.copy(TMP);
        }
    }

    function lookAtFocus() {
        const direction = state.focus.clone().sub(player.position).normalize();
        player.yaw = Math.atan2(direction.x, -direction.z);
        player.pitch = clamp(-Math.asin(direction.y), -1.05, 1.05);
        syncCamera();
    }

    function nearestAnchor(position) {
        let bestAnchor = null;
        let bestDistance = Infinity;
        state.anchors.forEach(function (anchor) {
            const distance = anchor.distanceTo(position);
            if (distance < bestDistance) {
                bestDistance = distance;
                bestAnchor = anchor;
            }
        });
        return { anchor: bestAnchor, distance: bestDistance };
    }

    function recallToSafe(reason) {
        const nearest = nearestAnchor(player.position).anchor || state.lastSafe;
        player.position.copy(nearest.clone().add(new THREE.Vector3(0, state.eyeHeight, 0)));
        state.lastSafe.copy(player.position);
        state.offRouteTime = 0;
        syncCamera();
        audio.ensure();
        audio.playRecall();
        showPopup('Path Recall', reason || 'The route folded safely beneath your feet.');
        setStatus('Recall stabilized the route. No trap, no soft lock.');
    }

    function setEnabled(next) {
        state.enabled = Boolean(next);

        if (controls) {
            controls.enabled = !state.enabled;
        }

        audio.ensure();
        audio.playToggle(state.enabled);

        if (state.enabled) {
            camera.fov = state.profile.epicFov;
            camera.updateProjectionMatrix();
            player.position.copy(state.spawn);
            state.lastSafe.copy(state.spawn);
            lookAtFocus();
            renderer.domElement.style.cursor = 'grab';
            setAdventureVisibility(true);
            audio.startAmbient();
            setStatus(state.sceneTitle + ' exploration ready. Massive scene view stays wide and cinematic.');
            showPopup('Exploration Ready', 'Scene pathing, interactions, and safe locomotion are loaded.');
        } else {
            camera.fov = state.defaultFov;
            camera.updateProjectionMatrix();
            state.lookActive = false;
            renderer.domElement.style.cursor = '';
            if (controls && controls.target) {
                controls.target.copy(state.focus);
            }
            setAdventureVisibility(false);
            audio.stopAmbient();
            setStatus('Orbit mode active. Paths, relics, and pickups are hidden.');
        }

        updateHud();
    }

    function addSceneObject(object, activeElements) {
        object.userData.epicExplorationHelper = true;
        scene.add(object);
        activeElements.push(object);
        return object;
    }

    function registerRouteSurface(mesh) {
        mesh.userData.epicExplorationSurface = true;
        state.routeSurfaces.push(mesh);
        state.supportSurfaces.push(mesh);
    }

    function walkMaterial(offset) {
        return new THREE.MeshStandardMaterial({
            color: state.accent.clone().multiplyScalar(0.46 + (offset || 0)),
            emissive: state.accent.clone().multiplyScalar(0.24 + (offset || 0)),
            emissiveIntensity: 0.75,
            metalness: 0.55,
            roughness: 0.34
        });
    }

    function buildPlatform(position, radius, height, activeElements, index) {
        let geometry;
        if (state.profile.pathStyle === 'maze' || state.profile.pathStyle === 'zigzag') {
            geometry = new THREE.BoxGeometry(radius * 2.2, height, radius * 2.2);
        } else {
            geometry = new THREE.CylinderGeometry(radius * 1.06, radius * 1.24, height, state.profile.pathStyle === 'radiant' ? 12 : 8, 1);
        }

        const mesh = new THREE.Mesh(geometry, walkMaterial(0.02 * (index % 3)));
        mesh.position.set(position.x, position.y - (height * 0.5), position.z);
        addSceneObject(mesh, activeElements);
        registerRouteSurface(mesh);
        state.adventureObjects.push(mesh);

        const halo = new THREE.Mesh(
            new THREE.TorusGeometry(radius * 0.82, Math.max(0.24, radius * 0.05), 10, 42),
            new THREE.MeshBasicMaterial({
                color: state.accent.clone().lerp(new THREE.Color(0xffffff), 0.3),
                transparent: true,
                opacity: 0.82
            })
        );
        halo.position.set(position.x, position.y + 0.1, position.z);
        halo.rotation.x = Math.PI / 2;
        addSceneObject(halo, activeElements);
        state.adventureObjects.push(halo);
    }

    function buildBridge(from, to, width, activeElements) {
        const direction = to.clone().sub(from);
        const length = direction.length();
        if (length < 1) {
            return;
        }

        const bridge = new THREE.Mesh(new THREE.BoxGeometry(width, 1.1, length), walkMaterial(-0.05));
        const midpoint = from.clone().lerp(to, 0.5);
        bridge.position.set(midpoint.x, midpoint.y - 0.55, midpoint.z);
        bridge.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), direction.clone().normalize());
        addSceneObject(bridge, activeElements);
        registerRouteSurface(bridge);
        state.adventureObjects.push(bridge);
    }

    function buildToken(position, activeElements, index) {
        let geometry = new THREE.TorusGeometry(0.88, 0.22, 10, 24);
        if (state.profile.family === 'ember') {
            geometry = new THREE.TetrahedronGeometry(0.9, 0);
        } else if (state.profile.family === 'oceanic') {
            geometry = new THREE.SphereGeometry(0.82, 18, 18);
        } else if (state.profile.family === 'verdant') {
            geometry = new THREE.OctahedronGeometry(0.86, 0);
        }

        const object = new THREE.Mesh(
            geometry,
            new THREE.MeshStandardMaterial({
                color: state.accent.clone().lerp(new THREE.Color(0xffffff), 0.26),
                emissive: state.accent.clone().lerp(new THREE.Color(0xffffff), 0.14),
                emissiveIntensity: 1,
                metalness: 0.92,
                roughness: 0.2
            })
        );
        object.position.copy(position);
        addSceneObject(object, activeElements);
        state.adventureObjects.push(object);
        state.pickups.push({
            kind: 'token',
            object: object,
            baseY: position.y,
            phase: noise(state.profile.seed, index + 30) * Math.PI * 2,
            radius: 3.2,
            collected: false
        });
    }

    function buildRelic(position, activeElements, index) {
        const relic = new THREE.Group();
        const material = new THREE.MeshStandardMaterial({
            color: state.accent.clone().lerp(new THREE.Color(0xffffff), 0.2),
            emissive: state.accent.clone().multiplyScalar(0.48),
            emissiveIntensity: 1,
            metalness: 0.75,
            roughness: 0.28
        });

        if (state.profile.artifactStyle === 'lotusTotem') {
            relic.add(new THREE.Mesh(new THREE.SphereGeometry(0.9, 20, 20), material));
            for (let petalIndex = 0; petalIndex < 6; petalIndex += 1) {
                const petal = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.7, 6), material);
                petal.position.set(Math.cos((Math.PI * 2 * petalIndex) / 6) * 1.1, 0.5, Math.sin((Math.PI * 2 * petalIndex) / 6) * 1.1);
                petal.rotation.z = Math.PI / 2;
                petal.rotation.y = (Math.PI * 2 * petalIndex) / 6;
                relic.add(petal);
            }
        } else if (state.profile.artifactStyle === 'haloObelisk') {
            const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.9, 4.4, 8), material);
            pillar.position.y = 2.1;
            relic.add(pillar);

            const halo = new THREE.Mesh(
                new THREE.TorusGeometry(1.4, 0.16, 12, 42),
                new THREE.MeshBasicMaterial({
                    color: state.accent.clone().lerp(new THREE.Color(0xffffff), 0.34),
                    transparent: true,
                    opacity: 0.92
                })
            );
            halo.rotation.x = Math.PI / 2;
            halo.position.y = 4.4;
            relic.add(halo);
        } else if (state.profile.artifactStyle === 'emberShrine') {
            const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 0.8, 8), material);
            basin.position.y = 0.5;
            relic.add(basin);

            const flame = new THREE.Mesh(
                new THREE.ConeGeometry(0.8, 2.3, 8),
                new THREE.MeshBasicMaterial({
                    color: state.accent.clone().lerp(new THREE.Color(0xfff4d0), 0.4),
                    transparent: true,
                    opacity: 0.9
                })
            );
            flame.position.y = 2.1;
            relic.add(flame);
        } else if (state.profile.artifactStyle === 'pearlNode') {
            const shell = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.24, 10, 36), material);
            shell.rotation.x = Math.PI / 2;
            relic.add(shell);

            const pearl = new THREE.Mesh(
                new THREE.SphereGeometry(0.9, 24, 24),
                new THREE.MeshBasicMaterial({
                    color: state.accent.clone().lerp(new THREE.Color(0xffffff), 0.5),
                    transparent: true,
                    opacity: 0.95
                })
            );
            pearl.position.y = 0.8;
            relic.add(pearl);
        } else if (state.profile.artifactStyle === 'runeCore') {
            const ring = new THREE.Mesh(new THREE.TorusKnotGeometry(0.9, 0.22, 64, 8), material);
            ring.position.y = 1.8;
            relic.add(ring);

            const slab = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.4, 0.5), material);
            slab.position.y = 1.7;
            relic.add(slab);
        } else {
            const prism = new THREE.Mesh(new THREE.OctahedronGeometry(1.35, 0), material);
            prism.position.y = 1.8;
            relic.add(prism);

            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.8, 6), material);
            stem.position.y = 0.7;
            relic.add(stem);
        }

        relic.position.copy(position);
        addSceneObject(relic, activeElements);
        state.adventureObjects.push(relic);
        state.pickups.push({
            kind: 'relic',
            object: relic,
            baseY: position.y,
            phase: noise(state.profile.seed, index + 60) * Math.PI * 2,
            radius: 4.8,
            collected: false
        });
    }

    function collectEnvironmentSurfaces(activeElements) {
        const surfaces = [];

        activeElements.forEach(function (root) {
            if (!root || !root.traverse) {
                return;
            }

            root.traverse(function (node) {
                if (!node || !node.isMesh || !node.geometry || node.userData.epicExplorationHelper) {
                    return;
                }

                if (!node.visible) {
                    return;
                }

                if (!node.geometry.boundingBox) {
                    node.geometry.computeBoundingBox();
                }

                if (!node.geometry.boundingBox) {
                    return;
                }

                node.geometry.boundingBox.getSize(BOX_SIZE);
                const maxDim = Math.max(BOX_SIZE.x, BOX_SIZE.y, BOX_SIZE.z);
                const footprint = Math.max(BOX_SIZE.x, BOX_SIZE.z);

                if (maxDim < 2.2) {
                    return;
                }

                if (footprint < 1.2 && BOX_SIZE.y < 1.6) {
                    return;
                }

                surfaces.push(node);
            });
        });

        return surfaces;
    }

    function sampleSupport(position, mode) {
        if (!state.supportSurfaces.length) {
            return null;
        }

        const origin = position.clone();
        const searchRange = mode === 'grounded' ? state.profile.supportSearchRange : state.profile.supportSearchRange + 8;
        const maxAbove = mode === 'grounded' ? state.profile.supportSnapAbove : 16;
        const maxBelow = mode === 'grounded' ? 34 : 40;

        origin.y += 14;
        raycaster.set(origin, DOWN);
        raycaster.far = searchRange + 18;

        const hits = raycaster.intersectObjects(state.supportSurfaces, true);
        for (let index = 0; index < hits.length; index += 1) {
            const hit = hits[index];
            if (!hit || !hit.object || !hit.face) {
                continue;
            }

            NORMAL_MATRIX.getNormalMatrix(hit.object.matrixWorld);
            WORLD_NORMAL.copy(hit.face.normal).applyMatrix3(NORMAL_MATRIX).normalize();

            if (WORLD_NORMAL.y < 0.2) {
                continue;
            }

            if (hit.point.y > position.y + maxAbove) {
                continue;
            }

            if (hit.point.y < position.y - maxBelow) {
                continue;
            }

            return hit;
        }

        return null;
    }

    function buildRoute(focus, vantage) {
        const direction = vantage.clone().sub(focus);
        direction.y = 0;
        if (direction.lengthSq() < 0.001) {
            direction.set(0, 0, 1);
        }
        direction.normalize();

        const side = new THREE.Vector3(-direction.z, 0, direction.x);
        const baseY = focus.y + state.profile.routeBaseOffset;
        const anchors = [];
        const edges = [];

        function addAnchor(forwardDistance, sideDistance, height) {
            const anchor = focus.clone()
                .add(direction.clone().multiplyScalar(forwardDistance * state.profile.routeDistanceScale))
                .add(side.clone().multiplyScalar(sideDistance * state.profile.routeLateralScale))
                .setY(baseY + (height * state.profile.routeHeightScale));
            anchors.push(anchor);
        }

        switch (state.profile.pathStyle) {
        case 'spiral':
            for (let index = 0; index < 7; index += 1) {
                const angle = (index * 0.86) + (noise(state.profile.seed, index) * 0.35);
                addAnchor(52 - (index * 8), Math.sin(angle) * (16 + (index * 3)), state.profile.routeVerticalBoost + 4 + (index * 1.7));
                if (index > 0) {
                    edges.push([index - 1, index]);
                }
            }
            break;
        case 'maze':
            for (let index = 0; index < 8; index += 1) {
                addAnchor(56 - (index * 9), (index % 2 === 0 ? -1 : 1) * (14 + (noise(state.profile.seed, index) * 8)), state.profile.routeVerticalBoost + 3 + ((index % 3) * 2));
                if (index > 0) {
                    edges.push([index - 1, index]);
                }
                if (index > 2 && index % 2 === 0) {
                    edges.push([index - 2, index]);
                }
            }
            break;
        case 'weave':
            for (let index = 0; index < 7; index += 1) {
                addAnchor(54 - (index * 8), Math.sin(index * 1.25) * 20, state.profile.routeVerticalBoost + 4 + (Math.cos(index) * 4));
                if (index > 0) {
                    edges.push([index - 1, index]);
                }
            }
            edges.push([1, 4]);
            break;
        case 'atoll':
            addAnchor(52, 0, state.profile.routeVerticalBoost + 3);
            addAnchor(34, 16, state.profile.routeVerticalBoost + 5);
            addAnchor(18, 26, state.profile.routeVerticalBoost + 7);
            addAnchor(0, 0, state.profile.routeVerticalBoost + 9);
            addAnchor(18, -26, state.profile.routeVerticalBoost + 7);
            addAnchor(34, -16, state.profile.routeVerticalBoost + 5);
            edges.push([0, 1], [1, 2], [2, 3], [0, 5], [5, 4], [4, 3]);
            break;
        case 'radiant':
            addAnchor(54, 0, state.profile.routeVerticalBoost + 4);
            addAnchor(36, 18, state.profile.routeVerticalBoost + 6);
            addAnchor(16, 0, state.profile.routeVerticalBoost + 8);
            addAnchor(36, -18, state.profile.routeVerticalBoost + 6);
            addAnchor(-2, 0, state.profile.routeVerticalBoost + 10);
            addAnchor(14, 24, state.profile.routeVerticalBoost + 8);
            addAnchor(14, -24, state.profile.routeVerticalBoost + 8);
            edges.push([0, 1], [1, 2], [2, 3], [2, 4], [2, 5], [2, 6]);
            break;
        case 'rift':
            for (let index = 0; index < 7; index += 1) {
                addAnchor(58 - (index * 10), (index % 2 === 0 ? -1 : 1) * (10 + (index * 2)), state.profile.routeVerticalBoost + 2 + (noise(state.profile.seed, index) * 12));
                if (index > 0) {
                    edges.push([index - 1, index]);
                }
            }
            edges.push([1, 4]);
            break;
        default:
            addAnchor(58, 0, state.profile.routeVerticalBoost + 3);
            addAnchor(40, 12, state.profile.routeVerticalBoost + 5);
            addAnchor(22, -10, state.profile.routeVerticalBoost + 7);
            addAnchor(4, 2, state.profile.routeVerticalBoost + 9);
            addAnchor(18, 24, state.profile.routeVerticalBoost + 11);
            addAnchor(18, -24, state.profile.routeVerticalBoost + 10);
            edges.push([0, 1], [1, 2], [2, 3], [3, 4], [3, 5]);
            break;
        }

        return { anchors: anchors, edges: edges };
    }

    function populateAdventure(ctx) {
        state.routeSurfaces = [];
        state.supportSurfaces = state.environmentSurfaces.slice();
        state.pickups = [];
        state.adventureObjects = [];
        state.anchors = [];

        const activeElements = ctx.activeElements;
        const route = buildRoute(state.focus.clone(), toVector3(ctx.vantage, new THREE.Vector3(0, 14, 48)));
        state.anchors = route.anchors.slice();

        route.anchors.forEach(function (anchor, index) {
            buildPlatform(
                anchor,
                (8.8 - Math.min(2.8, index * 0.45)) * state.profile.platformScale,
                2.8 + (noise(state.profile.seed, index + 90) * 1.3),
                activeElements,
                index
            );
        });

        route.edges.forEach(function (edge, index) {
            buildBridge(
                route.anchors[edge[0]],
                route.anchors[edge[1]],
                (6.4 - Math.min(2.2, index * 0.18)) * Math.min(1.2, state.profile.platformScale),
                activeElements
            );
        });

        state.spawn.copy(route.anchors[0]).add(new THREE.Vector3(0, state.eyeHeight, 0));
        state.lastSafe.copy(state.spawn);
        state.fluidLevel = state.focus.y + (state.profile.locomotion === 'swim' ? 2 : 0);

        route.edges.forEach(function (edge, index) {
            const from = route.anchors[edge[0]];
            const to = route.anchors[edge[1]];
            const points = state.profile.difficulty >= 3 ? [0.22, 0.52, 0.78] : [0.28, 0.68];

            points.forEach(function (point, offset) {
                buildToken(from.clone().lerp(to, point).add(new THREE.Vector3(0, 3 + (offset * 0.2), 0)), activeElements, (index * 3) + offset);
            });
        });

        route.anchors.slice(-Math.max(2, state.profile.difficulty - 1)).forEach(function (anchor, index) {
            buildRelic(anchor.clone().add(new THREE.Vector3(0, 0.4, 0)), activeElements, index);
        });

        setAdventureVisibility(state.enabled);
    }

    function setSceneContext(ctx) {
        state.sceneId = ctx.sceneId || 'epic';
        state.sceneTitle = ctx.sceneTitle || 'Epic BG';
        state.focus = toVector3(ctx.focus, new THREE.Vector3(0, 0, 0));
        state.accent = deriveAccent(state.sceneId, ctx.accent);
        state.profile = buildProfile(state.sceneId, state.sceneTitle, ctx.accent);
        state.eyeHeight = state.profile.eyeHeight;
        state.moveSpeed = state.profile.moveSpeed;
        state.sprintMultiplier = state.profile.sprintMultiplier;
        state.verticalSpeed = state.profile.verticalSpeed;
        state.viewDistance = state.profile.viewDistance;
        state.tokens = 0;
        state.relics = 0;
        state.environmentSurfaces = collectEnvironmentSurfaces(ctx.activeElements || []);

        audio.setProfile(state.profile);
        populateAdventure(ctx);

        if (state.enabled) {
            camera.fov = state.profile.epicFov;
            camera.updateProjectionMatrix();
            player.position.copy(state.spawn);
            state.lastSafe.copy(state.spawn);
            lookAtFocus();
            setAdventureVisibility(true);
            audio.startAmbient();
            setStatus(state.sceneTitle + ' exploration refreshed. Giant environment framing is active.');
        } else {
            setAdventureVisibility(false);
            setStatus(state.sceneTitle + ' in orbit mode. Exploration props stay hidden.');
        }

        updateHud();
    }

    function collect(entry) {
        if (entry.collected) {
            return;
        }

        entry.collected = true;
        entry.object.visible = false;
        audio.ensure();
        audio.playPickup(entry.kind);

        if (entry.kind === 'token') {
            state.tokens += 1;
            showPopup('Scene Echo', state.profile.tokenMessages[state.tokens % state.profile.tokenMessages.length]);
            setStatus(state.profile.tokenLabel + ' gathered. Route clarity stays safe.');
        } else {
            state.relics += 1;
            showPopup('Scene Echo', state.profile.relicMessages[state.relics % state.profile.relicMessages.length]);
            setStatus(state.profile.relicLabel + ' awakened. Recovery path remains open.');
        }

        pulseHud();
        updateHud();
    }

    function updatePickups(now) {
        if (!state.enabled) {
            return;
        }

        state.pickups.forEach(function (entry) {
            if (!entry.object) {
                return;
            }

            if (!entry.collected) {
                entry.object.rotation.y += entry.kind === 'relic' ? 0.02 : 0.04;
                entry.object.position.y = entry.baseY + Math.sin((now * (entry.kind === 'relic' ? 1.6 : 2.4)) + entry.phase) * (entry.kind === 'relic' ? 0.18 : 0.45);
            }

            const worldPosition = new THREE.Vector3();
            entry.object.getWorldPosition(worldPosition);
            if (!entry.collected && player.position.distanceTo(worldPosition) <= entry.radius) {
                collect(entry);
            }
        });
    }

    function applyGroundedSupport(delta) {
        const support = sampleSupport(player.position, 'grounded');

        if (support) {
            const targetY = support.point.y + state.eyeHeight;
            if (player.position.y < targetY || Math.abs(player.position.y - targetY) < 8) {
                player.position.y += (targetY - player.position.y) * Math.min(1, delta * 11);
            }
            if (player.position.y < targetY - 0.2) {
                player.position.y = targetY;
            }
            state.lastSafe.copy(player.position);
            state.offRouteTime = 0;
            setStatus(state.sceneTitle + ' route stable. Surface lock is active.');
            return;
        }

        state.offRouteTime += delta;
        player.position.y += (state.lastSafe.y - player.position.y) * Math.min(1, delta * 4);
        setStatus('Searching for a stable surface. Auto-recall prevents dropping or clipping.');

        const nearest = nearestAnchor(player.position);
        if (nearest.anchor && (nearest.distance > 30 || state.offRouteTime > 1.2 || player.position.y < state.focus.y - 24)) {
            recallToSafe('A safe surface was restored before you could slip below the route.');
        }
    }

    function applySwimSupport(delta, now) {
        const support = sampleSupport(player.position, 'swim');
        const bandMin = state.focus.y - 30;
        const bandMax = state.focus.y + 24;
        const bob = Math.sin(now * 1.4) * state.profile.fluidBob;

        if (!state.keys.KeyQ && !state.keys.KeyE) {
            const targetFluidY = state.fluidLevel + bob;
            player.position.y += (targetFluidY - player.position.y) * Math.min(1, delta * 1.8 * state.profile.buoyancy);
        }

        if (support) {
            const floorY = support.point.y + state.eyeHeight + 0.4;
            if (player.position.y < floorY) {
                player.position.y = floorY;
            }
            state.lastSafe.copy(player.position);
            state.offRouteTime = 0;
            setStatus(state.sceneTitle + ' swim lane stable. Seabed clipping is blocked.');
        } else {
            state.offRouteTime += delta;
            setStatus('Swimming through open water. Recall remains ready if the route drifts too far.');
        }

        player.position.y = clamp(player.position.y, bandMin, bandMax);

        const nearest = nearestAnchor(player.position);
        if (nearest.anchor && (nearest.distance > state.profile.roamRadius || state.offRouteTime > 3.2)) {
            recallToSafe('The current returned you to a safe swim lane.');
        }
    }

    function applyFlySupport(delta) {
        const support = sampleSupport(player.position, 'fly');
        const lowerLimit = state.focus.y - 46;
        const upperLimit = state.focus.y + 92;
        const nearest = nearestAnchor(player.position);

        if (support) {
            const floorY = support.point.y + state.eyeHeight + 0.8;
            if (player.position.y < floorY) {
                player.position.y = floorY;
            }
            state.lastSafe.copy(player.position);
            state.offRouteTime = 0;
        } else {
            state.offRouteTime += delta;
        }

        if (player.position.y < lowerLimit) {
            player.position.y += (lowerLimit - player.position.y) * Math.min(1, delta * 5);
        }
        if (player.position.y > upperLimit) {
            player.position.y += (upperLimit - player.position.y) * Math.min(1, delta * 3);
        }

        if (nearest.anchor && (nearest.distance > state.profile.roamRadius || state.offRouteTime > 4.4)) {
            recallToSafe('Flight bounds corrected before you drifted out of the scene.');
            return;
        }

        setStatus(state.sceneTitle + ' flight stable. Bounds correction keeps sky traversal smooth.');
    }

    function updateMovement(delta, now) {
        if (!state.enabled) {
            return;
        }

        if (!state.recallHeld && state.keys.KeyR) {
            state.recallHeld = true;
            recallToSafe('Manual recall snapped you back to the nearest safe route.');
        }
        if (!state.keys.KeyR) {
            state.recallHeld = false;
        }

        const move = new THREE.Vector3();
        const locomotion = state.profile.locomotion;
        const useFullForward = locomotion !== 'grounded';
        const forward = FORWARD.clone().applyQuaternion(camera.quaternion);
        const right = RIGHT.clone().applyQuaternion(camera.quaternion);

        if (!useFullForward) {
            forward.y = 0;
            right.y = 0;
        }

        if (forward.lengthSq() < 0.001) {
            forward.set(0, 0, -1);
        }
        if (right.lengthSq() < 0.001) {
            right.set(1, 0, 0);
        }

        forward.normalize();
        right.normalize();

        if (state.keys.KeyW || state.keys.ArrowUp) {
            move.add(forward);
        }
        if (state.keys.KeyS || state.keys.ArrowDown) {
            move.sub(forward);
        }
        if (state.keys.KeyD || state.keys.ArrowRight) {
            move.add(right);
        }
        if (state.keys.KeyA || state.keys.ArrowLeft) {
            move.sub(right);
        }

        const verticalInput = (state.keys.KeyQ ? 1 : 0) - (state.keys.KeyE ? 1 : 0);
        const speed = state.moveSpeed * ((state.keys.ShiftLeft || state.keys.ShiftRight) ? state.sprintMultiplier : 1);

        if (move.lengthSq() > 0.001) {
            move.normalize().multiplyScalar(speed * delta);
            player.position.add(move);
        }

        if (locomotion === 'fly' || locomotion === 'swim') {
            if (verticalInput !== 0) {
                player.position.y += verticalInput * state.verticalSpeed * delta;
            }
        }

        if (locomotion === 'grounded') {
            applyGroundedSupport(delta);
        } else if (locomotion === 'swim') {
            applySwimSupport(delta, now);
        } else {
            applyFlySupport(delta);
        }

        syncCamera();
    }

    function onKeyChange(down, event) {
        state.keys[event.code] = down;
        if (state.enabled && (/^Arrow|^Key[WASDQER]$|^Shift/.test(event.code))) {
            event.preventDefault();
        }
    }

    hud.toggle.addEventListener('click', function () {
        audio.ensure();
        setEnabled(!state.enabled);
    });

    hud.recall.addEventListener('click', function () {
        audio.ensure();
        recallToSafe('Manual recall snapped you back to the nearest safe route.');
    });

    window.addEventListener('keydown', function (event) {
        onKeyChange(true, event);
    });

    window.addEventListener('keyup', function (event) {
        onKeyChange(false, event);
    });

    window.addEventListener('blur', function () {
        state.keys = {};
        state.lookActive = false;
        renderer.domElement.style.cursor = state.enabled ? 'grab' : '';
    });

    renderer.domElement.addEventListener('mousedown', function (event) {
        if (!state.enabled || event.button !== 0) {
            return;
        }
        audio.ensure();
        state.lookActive = true;
        state.lastMouseX = event.clientX;
        state.lastMouseY = event.clientY;
        renderer.domElement.style.cursor = 'grabbing';
        event.preventDefault();
    });

    window.addEventListener('mouseup', function () {
        if (!state.enabled) {
            return;
        }
        state.lookActive = false;
        renderer.domElement.style.cursor = 'grab';
    });

    window.addEventListener('mousemove', function (event) {
        if (!state.enabled || !state.lookActive) {
            return;
        }
        const dx = event.clientX - state.lastMouseX;
        const dy = event.clientY - state.lastMouseY;
        state.lastMouseX = event.clientX;
        state.lastMouseY = event.clientY;
        player.yaw -= dx * 0.0042;
        player.pitch = clamp(player.pitch - (dy * 0.0034), -1.22, 1.22);
        syncCamera();
    });

    updateHud();

    return {
        isEnabled: function () {
            return state.enabled;
        },
        hideShowcaseLabels: hideShowcaseLabels,
        setSceneContext: setSceneContext,
        update: function () {
            const now = performance.now();
            const delta = clamp((now - state.lastFrameAt) / 1000, 0.001, 0.05);
            state.lastFrameAt = now;
            updateMovement(delta, now / 1000);
            updatePickups(now / 1000);
        }
    };
}

window.EpicBgExploration = {
    attach: attach,
    hideShowcaseLabels: hideShowcaseLabels
};
})();
