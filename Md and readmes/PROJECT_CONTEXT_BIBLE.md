# 📜 VN Rigveda — Complete Project Context & Lore Bible

> **Project Name:** Ṛta's Whisper — The Hymns of Creation
> **Format:** Browser-based Custom Visual Novel
> **Core Theme:** Vedic mythology, cosmic order (Ṛta), elemental powers, and philosophical enlightenment.

This document serves as the **ultimate reference point** for the entire project, covering the lore, the technical game engine, the file structure, and the core gameplay mechanics.

---

## 🌌 1. The World and Lore

The game is set within the cosmological framework of the **Vedas**, primarily the *Rigveda*. The player embarks on a journey through **10 Mandalas** (chapters/books), encountering ancient deities, traversing celestial realms, and unlocking the philosophical truths of the universe.

### 🎭 Key Entities & Characters

- **Agni (The Sacred Flame):** The messenger between mortals and gods. Governs Fire, transformations, and rituals. (Affinity: Heart)
- **Indra (King of the Devas):** Lord of Storms and Thunder. The slayer of the dragon Vritra. Wielder of the Vajra. (Affinity: Mind)
- **Varuna (Guardian of Cosmic Order):** The all-seeing guardian of *Ṛta* (truth/order). Lord of the sacred waters and oaths. (Affinity: Spirit)
- **Saraswati (River of Wisdom):** Goddess of knowledge, music, and the sacred river upon which the Vedas were first heard. (Affinity: Mind)
- **Menaka (Apsara):** Celestial dancer from Indra's court. Represents beauty, desire, and divine grace. (Affinity: Heart)
- **Vishvavasu (Gandharva):** Celestial musician and guardian of the Soma. Master of cosmic harmonies. (Affinity: Spirit)
- **Ushas (Goddess of Dawn):** The eternally young herald of the sunrise, bringing hope and awakening. (Affinity: Heart)
- **Soma (Lord of the Sacred Drink):** God of the moon and the divine nectar that grants visions and temporary immortality. (Affinity: Spirit)

### 📚 The Vedic Foundation

The game integrates real data and references from the four Vedas:

1. **Rig Veda:** The primary text, containing 10 Mandalas and 1028 hymns of praise.
2. **Yajur Veda:** Ritual formulas and sacrifices.
3. **Sama Veda:** Melodies and chants.
4. **Atharva Veda:** Magical formulas and practical wisdom.

There are also deep references to the **27 Nakshatras** (lunar mansions) like *Ashwini* (Swift/Healing), *Krittika* (Purification through Fire), and *Rohini* (Growth).

---

## ⚙️ 2. The Custom Engine & Features

The game is built from scratch using **Vanilla Javascript, HTML, and CSS**, deliberately avoiding heavy frameworks to maintain complete control over DOM animations, audio synthesis, and cinematic effects.

### 🌟 Core Systems

1. **Parallax & Camera (effects.js):**
   - Implements Ken Burns camera effects (pan left/right, zoom).
   - Gyroscope (mobile) and Mouse movement trigger dynamic background shifts.
   - Elemental particle systems (Fire/Agni, Water/River, Void/Space, Nature/Forest).
2. **Audio Synthesis (audio.js):**
   - Relies on the **Web Audio API** and `Tone.js` for generative sound rather than large MP3 files.
   - Generates character-specific "chimes" (bell tones) when they speak.
   - Generates droning ambient backgrounds (Void sine waves, filtered pink noise for Water, crackling for Fire).
3. **Visual Novel State (game.js):**
   - Manages the script array (`window.scenes`).
   - Handles auto-saving to `localStorage`.
   - Tracks Player Affinities: **Heart** (Passion/Agni), **Mind** (Wisdom/Saraswati), **Spirit/Unity** (Cosmic order/Varuna).
4. **Gacha & Lore Unlocks:**
   - Popups the `wishOverlay` for a visually striking "Genshin-style" item/lore reveal sequence.
   - Fills an educational **Codex** (`codex.json`) as players progress.

---

## 📂 3. The Project File Architecture

The project files have been meticulously organized to prevent "root bloat" and ensure stable dependencies.

### 🏠 Root Directory (The Core Game)

- `index.html`: The main game entry point. Houses the VN DOM elements (stage, dialogue, hud, choices, menus).
- `style.css`: The master stylesheet for the VN interface, animations, layout, and elemental themes.
- `game.js`: The central state machine, scene runner, and dialogue typewriter.
- `effects.js`: The VFX and particle engine.
- `audio.js`: Inside the Web Audio logic.
- `rigveda_data.js` & `codex.json`: The massive text and lore databases.
- `mandala1.js` through `mandala10.js`: The actual story script files loaded one by one.

### 🎮 `/minigames/` Folder

Contains **all interactive puzzles and tone.js minigames**.

- Separated logically by chapter (e.g., `mandala1_2_minigames.js`, `mandala3_minigames_genshinstyle.js`).
- Uses `mandala_minigames.css` and `mandala_minigames.js` as the core required framework layer for HUDs and shared UI.

### 🎬 `/intros_and_trailers/` Folder

Contains **standalone cinematic setups**.

- Files like `cinematic_trailer_test.html`, `game_intro_test.html`, and `rigveda_trailers.html`.
- Powered by `cinematic_integration.css`, `Three.js`, and `GSAP` to generate spectacular 3D flying scenes, cosmic waves, and text effects before the main game runs.

### 🧪 `/tests/` Folder

A laboratory for trying out crazy visual and audio effects in isolation before committing them to the main `game.js`. Includes testing environments for HTML5 Canvas shaders, Tone.js melodies, and complex CSS keyframing.

---

## 📝 4. Development & Scripting Patterns

If you are expanding the game, follow these fundamental rules:

1. **Writing Scenes:** Append to `window.scenes['scene_name'] = [...]` inside the respective `mandalaX.js` file. Every step needs `bg`, `sprite`, `who`, and `say`.
2. **No Inline HTML/CSS:** Never inject massive `innerHTML` blobs with `style="color:red"`. Always define a class in `.css` and append it dynamically.
3. **Paths:** Remember that everything inside `/tests/` and `/intros_and_trailers/` needs up-level relative paths (`../style.css`) to access the main engine.
4. **Safety Wrappers:** When writing minigames, always wrap calls to `state.heart += 5` or `unlockAchievement()` in a `try/catch` and `typeof` check to prevent crashing standalone tests that lack the full VN engine.

---
*End of Context File.*
