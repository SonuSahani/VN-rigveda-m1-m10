## Repository: Ṛta's Whisper (VN-rigveda)

# VN Rigveda - Complete Project Bible
> **Created**: 23-10-2025
> **Last Updated**: 2025-12-10
> **Version**: 1.5 (Full Features)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [File Structure](#2-file-structure)
3. [HTML Element Reference](#3-html-element-reference)
4. [CSS Class Reference](#4-css-class-reference)
5. [JavaScript Function Reference](#5-javascript-function-reference)
6. [Visual Effects System](#6-visual-effects-system)
7. [Audio System](#7-audio-system)
8. [Scripting Guide](#8-scripting-guide)
9. [State & Save System](#9-state--save-system)
10. [Customization Guide](#10-customization-guide)

---

## 1. Project Overview

**Title**: Ṛta's Whisper — The Hymns of Creation
**Engine**: Custom Visual Novel Engine (Vanilla JS/CSS/HTML)
**Features**: Synthesized Audio, Parallax Effects, Elemental Themes, Gacha Unlocks

### Tech Stack

- **Core**: Vanilla JavaScript (ES6+)
- **Structure**: HTML5 (Canvas for effects & cinematic)
- **Styling**: CSS3 (Variables, Keyframes, Flexbox/Grid)
- **Audio**: Web Audio API (Pure synthesis, no MP3s)

---

## 2. File Structure

| File | Size | Purpose |
|:-----|:-----|:--------|
| `index.html` | 17KB | Main DOM, UI layers, sprites, backgrounds |
| `style.css` | 38KB | All visual styling, animations, themes |
| `game.js` | 89KB | Game loop, state, dialogue, puzzles, choices |
| `effects.js` | 12KB | Parallax, Particles, Camera, Wish animations |
| `audio.js` | 14KB | Web Audio synthesis engine |
| `cinematic.js` | 14KB | Intro sequence (cosmic ocean, elements) |
| `menuOverlay.js` | 24KB | VN menu (Settings, Save/Load, Gallery) |
| `mandala1.js` - `mandala10.js` | 18-118KB | Scene content for each Mandala |
| `rigveda_data.js` | 7.6MB | Complete Rigveda text database |
| `codex.json` | 8KB | Lore entries for Codex system |

---

## 3. HTML Element Reference

### Core Containers

| ID | Description |
|:---|:------------|
| `splash` | Splash screen container |
| `stage` | Main game viewport |
| `cinematicIntro` | Intro cutscene overlay |
| `charCreationScreen` | Character selection overlay |
| `wishOverlay` | Gacha unlock animation overlay |
| `vnOverlay` | VN menu system |

### Backgrounds (`.bg` class)

| ID | Asset |
|:---|:------|
| `bgSilence` | Pure Void of Creation |
| `bgWhisper` | Creation Void |
| `bgAwaken` | Vedic Ether Realm |
| `bgIgnite` | Invocation Altar |
| `bgAgni` | Realm of Agni |
| `bgAgniBirth` | Agni Birth |
| `bgApsaraBg` | Apsara Background |
| `bgBlueWhiteMeditationVoid` | Blue-White Meditation |
| `bgCave` | Cave |
| `bgCelestialGrayLotusChamber` | Lotus Chamber |
| `bgCosmicBalance` | Cosmic Balance |
| `bgDialogue` | Dialogue Background |
| `bgEarthyRitualGrayPlain` | Ritual Plain |
| `bgFestivalOfJoy` | Festival of Joy |
| `bgGandharvaBg` | Gandharva Background |
| `bgGoldenHorizonHalo` | Golden Horizon |
| `bgHeroicMindBattlefield` | Mind Battlefield |
| `bgHumanHarmonyRealm` | Human Harmony |
| `bgIndraThunder1` | Indra Thunder |
| `bgLibraryOfHymns` | Library of Hymns |
| `bgMeditationArea` | Meditation Area |
| `bgPaleGoldAuraRoom` | Pale Gold Aura Room |
| `bgPrismaticMantraField` | Prismatic Mantra Field |
| `bgRitualAndOrder` | Ritual and Order |
| `bgRiverOfDeities` | River of Deities |
| `bgShadowVoidFlashbacks` | Shadow Void |
| `bgSilverMistSpace` | Silver Mist Space |
| `bgSkyOfWinds` | Sky of Winds |
| `bgSomaDreamRealm` | Soma Dream Realm |
| `bgSpaceVoid` | Space Void |
| `bgTransition` | Transition |
| `bgUniversalBalanceRoom` | Universal Balance Room |
| `bgWhiteLightChamber` | White Light Chamber |

### Sprites (`.sprite` class)

| ID | Character |
|:---|:----------|
| `player` | Player Character |
| `apsara` | Apsara (Default) |
| `apsaraBlessingPeace` | Apsara Blessing |
| `apsaraGuidingGlow` | Apsara Guiding |
| `apsaraListeningPose` | Apsara Listening |
| `apsaraListeningSerene` | Apsara Serene |
| `apsaraProtectiveAura` | Apsara Protective |
| `apsaraRevelationLight` | Apsara Revelation |
| `apsaraReverentPose` | Apsara Reverent |
| `apsaraTeachingPose` | Apsara Teaching |
| `gandharva` | Gandharva (Default) |
| `gandharvaBlessingLight` | Gandharva Blessing |
| `gandharvaContemplativeCalm` | Gandharva Contemplative |
| `gandharvaExplainingPose` | Gandharva Explaining |
| `gandharvaGuiding` | Gandharva Guiding |
| `gandharvaListeningPose` | Gandharva Listening |
| `gandharvaListeningSerene` | Gandharva Serene |
| `gandharvaResonanceAura` | Gandharva Resonance |
| `gandharvaSilentObserve` | Gandharva Silent |
| `gandharvaTeachingGesture` | Gandharva Teaching |

### UI Elements

| ID | Description |
|:---|:------------|
| `dialogue` | Dialogue box container |
| `speaker` | Speaker name display |
| `dialogueText` | Dialogue text content |
| `nextBtn` | "Next" navigation button |
| `backBtn` | "Back" navigation button |
| `autoBtn` | Auto-advance toggle |
| `skipBtn` | Fast-forward button |
| `choices` | Choice selection overlay |
| `choiceTitle` | Choice prompt title |
| `choiceGrid` | Choice buttons container |
| `puzzle` | Mantra puzzle overlay |
| `puzzleTitle` | Puzzle prompt title |
| `mantraGrid` | Puzzle glyph grid |
| `puzzleSubmit` | Submit puzzle answer |
| `puzzleHintBtn` | Get puzzle hint |
| `puzzleSkipBtn` | Skip puzzle |
| `hud` | Player stats HUD |
| `heart` | Heart affinity display |
| `mind` | Mind affinity display |
| `balance` | Synth affinity display |
| `hymnInfo` | Current hymn info HUD |
| `currentHymnIndex` | Hymn number display |
| `currentMantra` | Current mantra text |
| `toast` | Toast notification element |

### Modals

| ID | Description |
|:---|:------------|
| `menuModal` | Mandala selection menu |
| `codexModal` | Lore codex viewer |
| `meaningModal` | Hymn meaning popup |

### FABs (Floating Action Buttons)

| ID | Description |
|:---|:------------|
| `menuBtn` | Open Mandala menu |
| `codexBtn` | Open Codex |
| `saveBtn` | Save game |
| `vnMenuBtn` | Open VN overlay menu |
| `fullscreenBtn` | Toggle fullscreen |
| `viewerBtn` | Open Rigveda Viewer |
| `mobileMenuBtn` | Mobile menu toggle |

---

## 4. CSS Class Reference

### Layout Classes

| Class | Description |
|:------|:------------|
| `.stage` | Main viewport container |
| `.bg` | Background image layer |
| `.bg.show` | Visible background |
| `.sprite` | Character sprite |
| `.sprite.show` | Visible sprite |
| `.sprite.speaking` | Active speaker highlight |
| `.sprite.non-speaking` | Dimmed non-speaker |
| `.sprite.breathing` | Idle breathing animation |
| `.dialogue` | Dialogue box container |
| `.choices` | Choice/Puzzle overlay |
| `.choice` | Individual choice button |
| `.choice::before` | Lotus icon decoration |
| `.modal` | Modal overlay base |
| `.panel` | Modal content panel |
| `.hud` | Stats HUD container |
| `.fab` | Floating action button |
| `.btn` | Standard button |
| `.btn-primary` | Primary action button |

### Animation Classes

| Class | Description |
|:------|:------------|
| `.camera-pan-right` | Ken Burns pan right |
| `.camera-pan-left` | Ken Burns pan left |
| `.camera-zoom-in` | Ken Burns zoom |
| `.type-bloom` | Glowing typing effect |
| `.fade-in` | Fade in animation |
| `.cine-line` | Cinematic text line |

### Theme Classes (Applied to `body`)

| Class | Effect |
|:------|:-------|
| `.theme-fire` | Red/Orange UI borders |
| `.theme-water` | Blue/Cyan UI borders |
| `.theme-nature` | Green UI borders |
| `.theme-void` | Purple UI borders |

### Puzzle & Glyph Classes

| Class | Description |
|:------|:------------|
| `.mantra-puzzle` | Puzzle grid container |
| `.glyph` | Individual puzzle piece |
| `.glyph.selected` | Selected glyph state |
| `.hymn-display` | Hymn text container |
| `.puzzle-controls` | Puzzle button row |

### Wish Overlay Classes

| Class | Description |
|:------|:------------|
| `.wish-content` | Unlock content box |
| `.wish-content.reveal` | Animated reveal state |
| `.wish-title` | "UNLOCKED" header |
| `.wish-desc` | Item description |
| `.wish-item-img` | Item icon |

---

## 5. JavaScript Function Reference

### game.js Functions

| Function | Description |
|:---------|:------------|
| `show(el)` | Show an element |
| `hide(el)` | Hide an element |
| `toastMsg(msg, t)` | Display toast notification |
| `sanitizeEnglish(input)` | Clean text for display |
| `updateHUD()` | Refresh affinity HUD |
| `updateHymnInfo()` | Refresh hymn info HUD |
| `setSpeaker(who)` | Set active speaker |
| `saveAuto()` | Auto-save to localStorage |
| `loadAuto()` | Load auto-save |
| `isMobile()` | Detect mobile device |
| `showSprite(el)` | Show and animate sprite |
| `hideSprite(el)` | Hide sprite |
| `switchBG(bgEl)` | Crossfade to background |
| `switchSprite(char, variant)` | Switch sprite variant |
| `setSpriteEmotion(sprite, emotion)` | Set emotion class |
| `highlightSpeaker(name)` | Dim non-speakers |
| `playCharacterSFX(char)` | Play character chime |
| `typeText(txt, callback)` | Typewriter effect |
| `highlightMantraInDialogue()` | Highlight mantra words |
| `enterScene(sceneId)` | Load scene array |
| `runStep()` | Execute current step |
| `onSceneEnd(sceneId)` | Handle scene completion |
| `addChoice(text, callback)` | Add choice button |
| `applyAffinity(type, amount)` | Modify affinity |
| `addCodexEntry(id)` | Unlock codex entry |
| `startMantraPuzzle(hymnId)` | Launch puzzle mini-game |
| `triggerWish(name, type)` | Play Gacha animation |

### effects.js (EffectsManager Class)

| Method | Description |
|:-------|:------------|
| `init()` | Setup canvas and listeners |
| `resize()` | Handle window resize |
| `handleMouseMove(e)` | Process mouse parallax |
| `handleOrientation(e)` | Process gyro parallax |
| `requestGyroPermission()` | iOS gyro permission |
| `applyParallax(x, y)` | Apply 3D depth effect |
| `setWeather(type)` | Change particle theme |
| `spawnClickParticles(e)` | Burst particles on click |
| `startCinematicPan(bg)` | Start Ken Burns effect |
| `setTheme(type)` | Change UI color theme |
| `playWishAnimation(title, desc, img, type)` | Gacha reveal |
| `spawnConfetti()` | Explosion particles |
| `loop()` | Animation frame loop |

### audio.js (AudioManager Class)

| Method | Description |
|:-------|:------------|
| `init()` | Unlock AudioContext |
| `setVolumes(settings)` | Apply volume levels |
| `playType()` | Typewriter tick SFX |
| `playHover()` | UI hover SFX |
| `playSceneChange()` | Scene transition SFX |
| `playChime(character)` | Character-specific chime |
| `playApsaraChime()` | Apsara bell tone |
| `playGandharvaChime()` | Gandharva bell tone |
| `playPlayerChime()` | Player bell tone |
| `playAgniChime()` | Agni bell tone |
| `startAmbience(type)` | Start ambient audio |
| `stopAmbience()` | Stop ambient audio |
| `playVoidDrone()` | Deep space drone |
| `playFireAmbience()` | Crackling fire sound |
| `playWaterAmbience()` | Flowing water sound |
| `playNatureAmbience()` | Wind/forest sound |
| `playCelestialAmbience()` | High chord drone |
| `updateAmbienceFromBG(bgId)` | Auto-switch ambience |

### cinematic.js (CinematicEngine Class)

| Method | Description |
|:-------|:------------|
| `start(onComplete)` | Begin intro sequence |
| `stop()` | Halt animation |
| `createStars(count)` | Generate star field |
| `createWaves()` | Generate cosmic waves |
| `createElement(type, angle)` | Create elemental orb |
| `drawBackground()` | Render gradient + stars |
| `drawWaves()` | Render ocean waves |
| `drawElement(el)` | Render elemental orb |
| `drawTrails()` | Render particle trails |
| `drawConvergencePoint()` | Render center glow |
| `drawFlash()` | Render white flash |
| `update(timestamp)` | Main animation loop |

### menuOverlay.js Functions

| Function | Description |
|:---------|:------------|
| `showVNOverlay()` | Open VN menu |
| `hideVNOverlay()` | Close VN menu |
| `showMainPanel()` | Show main menu buttons |
| `showSettings()` | Show settings panel |
| `showSaveMenu()` | Show save/load panel |
| `showGallery()` | Show CG gallery |
| `showAchievements()` | Show achievements |
| `showDebateLog()` | Show dialogue history |

---

## 6. Visual Effects System

### Parallax Effect

- **Mouse**: Moves BG opposite to cursor (max 15px)
- **Gyro**: iOS/Android tilt support
- **Debug**: Top-left overlay shows "Source: Mouse/Gyro"

### Weather Particles

| Type | Visual |
|:-----|:-------|
| `fire` / `agni` | Rising orange embers |
| `water` / `river` | Rising blue bubbles |
| `void` / `space` | Drifting white stars |
| `nature` / `forest` | Falling green leaves |

### Cinematic Camera

| Animation | Effect |
|:----------|:-------|
| `camera-pan-right` | Slow drift rightward |
| `camera-pan-left` | Slow drift leftward |
| `camera-zoom-in` | Gradual zoom 1.0→1.15 |

### Bloom Typing

- Each character glows as it appears
- Class `.type-bloom` applied to last character
- Animates `text-shadow` and `scale`

### Wish Animation

- Triggered via `triggerWish("Item Name", "type")`
- Darkens screen → Confetti burst → Reveal panel

---

## 7. Audio System

### Sound Effects

| SFX | Trigger |
|:----|:--------|
| Typewriter tick | Every 3rd character |
| Hover sweep | Mouseenter on interactives |
| Scene change | `enterScene()` call |
| Character chime | `setSpeaker()` call |

### Ambience Types

| Type | Description |
|:-----|:------------|
| `void` | Low sine drone |
| `fire` | Crackling rumble |
| `water` | Filtered pink noise |
| `nature` | Wind highpass noise |
| `celestial` | High-pitched chords |

### Auto-Mapping

BG keyword → Ambience:

- `fire`, `agni`, `flame` → Fire
- `water`, `river`, `ocean` → Water
- `void`, `space`, `cosmic` → Void
- `forest`, `nature`, `garden` → Nature
- `celestial`, `divine`, `golden` → Celestial

---

## 8. Scripting Guide

### Scene Format

```javascript
window.scenes['scene_id'] = [
    {
        bg: "bgId",           // Background to show
        sprite: "spriteId",   // Sprite to show
        who: "Speaker Name",  // Name in dialogue box
        say: "Dialogue text", // Text to typewrite
        emotion: "happy",     // Optional sprite emotion
        action: () => { }     // Optional JS to execute
    },
    // ... more steps
];
```

### Available Properties

| Property | Type | Description |
|:---------|:-----|:------------|
| `bg` | String | Background element ID |
| `sprite` | String | Sprite element ID |
| `who` | String | Speaker name |
| `say` | String | Dialogue text |
| `emotion` | String | `happy`, `serious`, `thoughtful` |
| `action` | Function | JS callback |
| `audio` | String | Force ambience type |
| `theme` | String | Force UI theme |

### Helper Functions for Actions

```javascript
// Add a choice
addChoice("Choice Text", () => { ... });

// Apply affinity
applyAffinity('heart', 10);  // or 'mind', 'unity'

// Unlock codex entry
addCodexEntry('entry_id');

// Change scene
enterScene('next_scene_id');

// Start puzzle
startMantraPuzzle('1.1');

// Trigger Wish unlock
triggerWish("Secret of Ṛta", "void");
```

---

## 9. State & Save System

### State Object (`state`)

```javascript
state = {
    currentScene: 'intro_cinematic',
    mandala: 0,
    heart: 0,
    mind: 0,
    unity: 0,
    codex: {},
    gallery: {},
    step: 0,
    settings: {
        textSpeed: 35,
        autoPlaySpeed: 1500,
        bgmVolume: 70,
        sfxVolume: 80,
        voiceVolume: 90
    },
    achievements: { ... },
    unlockedCGs: [],
    unlockedIllusions: []
}
```

### localStorage Keys

| Key | Purpose |
|:----|:--------|
| `rta_autosave_v1` | Auto-save data (JSON) |
| `rta_save` | Manual save data |
| `rta_resume_flag` | Continue from viewer |

---

## 10. Customization Guide

### Change Typing Speed

```javascript
// In game.js state object
state.settings.textSpeed = 25; // Lower = faster
```

### Parallax Intensity

```javascript
// In effects.js applyParallax()
const moveX = x * 25; // Increase for more movement
```

### Add New Background

1. Add image to `/bg/` folder
2. Add `<img id="bgNewBg" class="bg" src="bg/newfile.jpg">` to index.html
3. Reference in scripts as `bg: "bgNewBg"`

### Add New Sprite

1. Add image to `/sprite/` folder
2. Add `<img id="newSprite" class="sprite characterClass" src="sprite/file.png">` to index.html
3. Reference in scripts as `sprite: "newSprite"`

### Create New Elemental Theme

1. Add to style.css:

```css
body.theme-custom {
    --ui-border: rgba(R, G, B, 0.8);
    --ui-glow: rgba(R, G, B, 0.4);
    --ui-bg: rgba(R, G, B, 0.85);
}
```

2. Apply via `window.effects.setTheme('custom')`

---

*This document serves as the complete reference for the VN Rigveda project.*
