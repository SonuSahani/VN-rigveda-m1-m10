/**
 * audio.js - Web Audio API Synthesis Engine
 * Provides synthesized SFX and ambience without external files.
 */

class AudioManager {
    constructor() {
        // Initialize AudioContext
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();

        // Master Gain Node for global volume
        this.masterGain = this.ctx.createGain();
        this.masterGain.connect(this.ctx.destination);
        this.masterGain.gain.value = 0.5; // Default 50%

        // Channel Gains
        this.bgmGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();
        this.voiceGain = this.ctx.createGain(); // Used for character chimes

        this.bgmGain.connect(this.masterGain);
        this.sfxGain.connect(this.masterGain);
        this.voiceGain.connect(this.masterGain);

        // State
        this.isMuted = false;
        this.initialized = false;
        this.currentAmbienceType = null;
        this.ambienceNodes = [];

        // BGM Audio Element for external files
        this.bgmAudio = null;
        this.currentBGM = null;
        this.bgmVolume = 0.4; // Default BGM volume

        // BGM tracks - Use LOCAL FILES for reliable playback
        // Download free music from: 
        //   - Pixabay: https://pixabay.com/music/
        //   - Free Music Archive: https://freemusicarchive.org/
        //   - Chosic: https://www.chosic.com/free-music/
        // Place MP3 files in an 'audio/' folder next to index.html

        this.bgmTracks = {
            // Spiritual/Meditation
            'meditation': 'audio/meditation.mp3',
            'spiritual': 'audio/spiritual.mp3',
            'ethereal': 'audio/ethereal.mp3',
            'peaceful': 'audio/peaceful.mp3',

            // Atmospheric/Ambient
            'ambient': 'audio/ambient.mp3',
            'cosmic': 'audio/cosmic.mp3',
            'mystery': 'audio/mystery.mp3',

            // Emotional/Story
            'emotional': 'audio/emotional.mp3',
            'hope': 'audio/hope.mp3',
            'revelation': 'audio/revelation.mp3',

            // Nature/Elements
            'nature': 'audio/nature.mp3',
            'fire': 'audio/fire.mp3',
            'water': 'audio/water.mp3',
            'wind': 'audio/wind.mp3',

            // Indian Classical
            'sitar': 'audio/sitar.mp3',
            'indian': 'audio/indian.mp3',
            'tabla': 'audio/tabla.mp3',

            // Default themes
            'main': 'audio/main.mp3',
            'intro': 'audio/intro.mp3',
            'ending': 'audio/ending.mp3'
        };
    }

    // Must be called on user interaction to unlock AudioContext
    init() {
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().then(() => {
                console.log('AudioContext resumed');
                this.initialized = true;
            });
        } else {
            this.initialized = true;
        }
    }

    setVolumes(settings) {
        if (!settings) return;
        const now = this.ctx.currentTime;
        this.bgmGain.gain.setTargetAtTime((settings.bgmVolume || 0) / 100, now, 0.1);
        this.sfxGain.gain.setTargetAtTime((settings.sfxVolume || 0) / 100, now, 0.1);
        this.voiceGain.gain.setTargetAtTime((settings.voiceVolume || 0) / 100, now, 0.1);
    }

    // --- SFX: Typewriter ---
    playType() {
        if (!this.initialized && this.ctx.state === 'running') this.initialized = true;
        if (this.ctx.state !== 'running') return;

        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        // High pitched short blip
        osc.frequency.setValueAtTime(800, t);
        osc.frequency.exponentialRampToValueAtTime(400, t + 0.03);

        // Envelope
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.15, t + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(t);
        osc.stop(t + 0.05);

        setTimeout(() => { osc.disconnect(); gain.disconnect(); }, 100);
    }

    // --- SFX: Hover ---
    playHover() {
        if (this.ctx.state !== 'running') return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        // Very subtle high tick
        osc.frequency.setValueAtTime(1200, t);
        osc.type = 'triangle';

        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.05, t + 0.01); // Very quiet
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.06);

        setTimeout(() => { osc.disconnect(); gain.disconnect(); }, 100);
    }

    // --- SFX: Scene Change ---
    playSceneChange() {
        if (this.ctx.state !== 'running') return;
        const t = this.ctx.currentTime;

        // "Shimmer" - Two sine waves fading in and out
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc1.frequency.setValueAtTime(440, t);
        osc1.frequency.linearRampToValueAtTime(880, t + 1.5); // Upward sweep

        osc2.frequency.setValueAtTime(554.37, t); // Major 3rd
        osc2.frequency.linearRampToValueAtTime(1108.73, t + 1.5);

        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.1, t + 0.5);
        gain.gain.linearRampToValueAtTime(0, t + 1.5);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.sfxGain);

        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + 1.6);
        osc2.stop(t + 1.6);

        setTimeout(() => { osc1.disconnect(); osc2.disconnect(); gain.disconnect(); }, 1700);
    }

    // --- SFX: Character Chimes ---
    playChime(character) {
        if (this.ctx.state !== 'running') return;

        const charLower = (character || '').toLowerCase();

        if (charLower.includes('apsara')) {
            this.playApsaraChime();
        } else if (charLower.includes('gandharva')) {
            this.playGandharvaChime();
        } else if (charLower.includes('player') || charLower.includes('seeker')) {
            this.playPlayerChime();
        } else if (charLower.includes('agni')) {
            this.playAgniChime();
        }
    }

    playApsaraChime() {
        const t = this.ctx.currentTime;
        const freqs = [523.25, 659.25, 783.99, 1046.50];
        freqs.forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = f;
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.05, t + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 1.5 + (i * 0.2));
            osc.connect(gain);
            gain.connect(this.voiceGain);
            osc.start(t);
            osc.stop(t + 2.0);
        });
    }

    playGandharvaChime() {
        const t = this.ctx.currentTime;
        const freqs = [196.00, 246.94, 293.66, 392.00];
        freqs.forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = f;
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.04, t + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 800;
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.voiceGain);
            osc.start(t);
            osc.stop(t + 1.5);
        });
    }

    playPlayerChime() {
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, t);
        osc.frequency.exponentialRampToValueAtTime(880, t + 0.1);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        osc.connect(gain);
        gain.connect(this.voiceGain);
        osc.start(t);
        osc.stop(t + 0.3);
    }

    playAgniChime() {
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(50, t);
        osc.frequency.linearRampToValueAtTime(30, t + 1.0);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.1, t + 0.1);
        gain.gain.linearRampToValueAtTime(0, t + 1.0);
        osc.connect(gain);
        gain.connect(this.voiceGain);
        osc.start(t);
        osc.stop(t + 1.0);
    }

    // --- Ambience ---
    startAmbience(type) {
        if (this.currentAmbienceType === type) return;
        this.stopAmbience();
        this.currentAmbienceType = type;
        console.log('Ambience started:', type);

        if (type === 'void' || type === 'space') {
            this.playVoidDrone();
        } else if (type === 'fire' || type === 'agni') {
            this.playFireAmbience();
        } else if (type === 'water' || type === 'river') {
            this.playWaterAmbience();
        } else if (type === 'nature' || type === 'wind' || type === 'sky') {
            this.playNatureAmbience();
        } else if (type === 'celestial' || type === 'ethereal') {
            this.playCelestialAmbience();
        }
    }

    stopAmbience() {
        if (this.ambienceNodes) {
            this.ambienceNodes.forEach(n => {
                try { n.stop(); n.disconnect(); } catch (e) { }
            });
            this.ambienceNodes = [];
        }
    }

    // 1. Void: Deep sine drones
    playVoidDrone() {
        if (this.ctx.state !== 'running') return;
        const t = this.ctx.currentTime;
        const osc1 = this.ctx.createOscillator();
        const gain1 = this.ctx.createGain();
        osc1.frequency.value = 55; // A1
        gain1.gain.value = 0.05;
        osc1.connect(gain1);
        gain1.connect(this.bgmGain);
        osc1.start(t);
        this.ambienceNodes.push(osc1);

        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.value = 54; // Beating
        gain2.gain.value = 0.04;
        osc2.connect(gain2);
        gain2.connect(this.bgmGain);
        osc2.start(t);
        this.ambienceNodes.push(osc2);
    }

    // 2. Fire: Low rumble + randomized higher pops could be simulated, 
    // but pure web audio noise is tricky. Using low saw/square + jitter.
    playFireAmbience() {
        if (this.ctx.state !== 'running') return;
        const t = this.ctx.currentTime;

        // Low rumble
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = 40;

        // Modulate rumble
        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = 2; // Hz
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 10;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(t);
        this.ambienceNodes.push(lfo);

        gain.gain.value = 0.03;
        osc.connect(gain);
        gain.connect(this.bgmGain);
        osc.start(t);
        this.ambienceNodes.push(osc);
    }

    // 3. Water: Pink Noise (approximated) + Lowpass Filter
    playWaterAmbience() {
        const t = this.ctx.currentTime;
        // Create noise buffer
        const bufferSize = 2 * this.ctx.sampleRate;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 400;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.04;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.bgmGain);
        noise.start(t);
        this.ambienceNodes.push(noise);
    }

    // 4. Nature/Wind: Highpass Noise
    playNatureAmbience() {
        const t = this.ctx.currentTime;
        // Create noise buffer
        const bufferSize = 2 * this.ctx.sampleRate;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 800;
        filter.Q.value = 0.5;

        // Vary pitch/cutoff for wind effect?
        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = 0.1;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 300;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start(t);
        this.ambienceNodes.push(lfo);

        const gain = this.ctx.createGain();
        gain.gain.value = 0.03;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.bgmGain);
        noise.start(t);
        this.ambienceNodes.push(noise);
    }

    // 5. Celestial: High sine chords
    playCelestialAmbience() {
        const t = this.ctx.currentTime;
        // Major chord spread out
        [261.63, 329.63, 392.00, 523.25].forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = f;
            const gain = this.ctx.createGain();
            gain.gain.value = 0.02;

            // slight detune for "shimmer"
            osc.detune.value = Math.random() * 10 - 5;

            osc.connect(gain);
            gain.connect(this.bgmGain);
            osc.start(t);
            this.ambienceNodes.push(osc);
        });
    }

    // Helper to map BG IDs to Ambience Types
    updateAmbienceFromBG(bgId) {
        const id = (bgId || '').toLowerCase();
        let type = 'void'; // Default

        if (id.includes('agni') || id.includes('ignite') || id.includes('fire')) {
            type = 'fire';
        } else if (id.includes('river') || id.includes('water')) {
            type = 'water';
        } else if (id.includes('sky') || id.includes('wind') || id.includes('nature') || id.includes('forest')) {
            type = 'nature';
        } else if (id.includes('celestial') || id.includes('light') || id.includes('lotus') || id.includes('aura')) {
            type = 'celestial';
        } else if (id.includes('space') || id.includes('void') || id.includes('silence')) {
            type = 'void';
        } else if (id.includes('ritual') || id.includes('earth')) {
            type = 'void'; // Earthy ritual - maybe low drone is fine
        }

        this.startAmbience(type);
    }

    // --- BGM Playback System ---

    // Play BGM by track name or URL
    playBGM(trackNameOrUrl, fadeIn = true) {
        const url = this.bgmTracks[trackNameOrUrl] || trackNameOrUrl;

        if (!url) {
            console.warn('BGM track not found:', trackNameOrUrl);
            return;
        }

        // If same track is already playing, don't restart
        if (this.currentBGM === url && this.bgmAudio && !this.bgmAudio.paused) {
            return;
        }

        // Fade out current BGM if playing
        if (this.bgmAudio && !this.bgmAudio.paused) {
            this.fadeBGM(0, 1000, () => {
                this.loadAndPlayBGM(url, fadeIn);
            });
        } else {
            this.loadAndPlayBGM(url, fadeIn);
        }
    }

    loadAndPlayBGM(url, fadeIn) {
        // Create new audio element
        if (this.bgmAudio) {
            this.bgmAudio.pause();
            this.bgmAudio.src = '';
        }

        this.bgmAudio = new Audio(url);
        this.bgmAudio.loop = true;
        this.bgmAudio.crossOrigin = 'anonymous';
        this.currentBGM = url;

        if (fadeIn) {
            this.bgmAudio.volume = 0;
            this.bgmAudio.play().then(() => {
                this.fadeBGM(this.bgmVolume, 2000);
            }).catch(err => {
                console.log('BGM autoplay blocked:', err);
            });
        } else {
            this.bgmAudio.volume = this.bgmVolume;
            this.bgmAudio.play().catch(err => {
                console.log('BGM autoplay blocked:', err);
            });
        }
    }

    // Fade BGM volume
    fadeBGM(targetVolume, duration = 1000, callback) {
        if (!this.bgmAudio) return;

        const startVolume = this.bgmAudio.volume;
        const volumeDiff = targetVolume - startVolume;
        const startTime = performance.now();

        const fade = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            this.bgmAudio.volume = startVolume + (volumeDiff * progress);

            if (progress < 1) {
                requestAnimationFrame(fade);
            } else {
                if (targetVolume === 0) {
                    this.bgmAudio.pause();
                }
                if (callback) callback();
            }
        };

        requestAnimationFrame(fade);
    }

    // Stop BGM
    stopBGM(fadeOut = true) {
        if (!this.bgmAudio) return;

        if (fadeOut) {
            this.fadeBGM(0, 1000, () => {
                this.bgmAudio.pause();
                this.bgmAudio.currentTime = 0;
            });
        } else {
            this.bgmAudio.pause();
            this.bgmAudio.currentTime = 0;
        }
    }

    // Pause BGM
    pauseBGM() {
        if (this.bgmAudio && !this.bgmAudio.paused) {
            this.bgmAudio.pause();
        }
    }

    // Resume BGM
    resumeBGM() {
        if (this.bgmAudio && this.bgmAudio.paused && this.bgmAudio.src) {
            this.bgmAudio.play().catch(err => console.log('Resume blocked:', err));
        }
    }

    // Set BGM volume (0-1)
    setBGMVolume(volume) {
        this.bgmVolume = Math.max(0, Math.min(1, volume));
        if (this.bgmAudio) {
            this.bgmAudio.volume = this.bgmVolume;
        }
    }

    // Auto-select BGM based on scene/mandala
    selectBGMForScene(sceneId, mandala) {
        const scene = (sceneId || '').toLowerCase();

        // Scene-specific BGM
        if (scene.includes('intro') || scene.includes('opening')) {
            return 'intro';
        } else if (scene.includes('conclusion') || scene.includes('ending')) {
            return 'ending';
        } else if (scene.includes('ritual') || scene.includes('prayer')) {
            return 'spiritual';
        } else if (scene.includes('puzzle') || scene.includes('mystery')) {
            return 'mystery';
        } else if (scene.includes('revelation') || scene.includes('unlock')) {
            return 'revelation';
        }

        // Mandala-specific BGM
        switch (mandala) {
            case 1: return 'meditation'; // Agni - fire/meditation
            case 2: return 'peaceful'; // Various deities
            case 3: return 'indian'; // Visvamitra hymns
            case 4: return 'sitar'; // Vamadeva hymns
            case 5: return 'spiritual'; // Atri hymns
            case 6: return 'tabla'; // Bharadvaja hymns
            case 7: return 'ethereal'; // Vasishtha hymns
            case 8: return 'ambient'; // Kanva hymns
            case 9: return 'cosmic'; // Soma hymns
            case 10: return 'mystery'; // Philosophical hymns
            default: return 'meditation';
        }
    }

    // Play BGM based on current scene
    playSceneBGM(sceneId, mandala) {
        const track = this.selectBGMForScene(sceneId, mandala);
        this.playBGM(track);
    }

    // --- Compatibility / Aliases ---
    startBGM(track = 'main') {
        this.playBGM(track);
        this.startAmbience('void');
    }

    playClick() {
        this.playType();
    }

    // Get list of available BGM tracks
    getBGMList() {
        return Object.keys(this.bgmTracks);
    }
}

// Export
window.AudioManager = AudioManager;

// Auto-initialize on first user interaction
document.addEventListener('click', function initAudio() {
    if (window.audio) {
        window.audio.init();
        document.removeEventListener('click', initAudio);
    }
}, { once: true });
