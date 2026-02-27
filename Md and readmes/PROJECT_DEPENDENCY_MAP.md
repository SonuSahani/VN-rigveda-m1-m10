# 📂 FULL PROJECT DEPENDENCY MAP
>
> "What connects to what, and whose CSS belongs to whose JS"

## 1️⃣ The Main Game (`index.html`)

This is the heart of the project. It explicitly loads these files in this exact order:

**🎨 CSS it loads:**

1. `style.css` (The master CSS for the whole visual novel engine)
2. `cinematic_integration.css` (For cutscenes and special visual effects)
3. `rigveda_trailers.css` (For trailer animations inside the game)
4. `branding_integration.css` (For the loading screen and logo)

**⚙️ Core Engine JS it loads:**

1. `rigveda_data.js` (The raw text and hymn data)
2. `audio.js` (Music and sound effects)
3. `effects.js` (Visual effects like shake, particles)
4. `educational.js` (Codex and lore popup logic)
5. `game.js` (The master script: state, scenes, dialogue)
6. `cinematic.js` (Cutscene logic)
7. `branding.js` (Loading screen logic)
8. `rigveda_trailers.js` (Trailer handling)
9. `menuOverlay.js` (Pause menu, settings, main menu)
10. `minigames.js` (Core Tone.js minigames: Yajna, Veena, Rhythm, Gandharva, Apsara)

**📜 Story JS it loads:**

1. `mandala1.js` through `mandala10.js` (The dialogue and scenes for all 10 Mandalas)

---

## 2️⃣ The Minigames (⚠️ NOT loaded in index.html)

These files exist in the folder but are currently *disconnected* from the main game. If you want a specific minigame to work, you must load its JS and its paired CSS.

### 🔗 The Dependency Chain for Minigames

If you load *any* of the games below, you **must** also load:

- **`mandala_minigames.css`** (The master CSS for minigame buttons, UI, & overlays)
- **`mandala_minigames.js`** (The master JS for the minigame HUD system)

### 🎮 Who belongs to who?

| JS File | Paired CSS | What games are inside this pair? |
|:---|:---|:---|
| `mandala1_genshin_minigames.js` | `mandala1_genshin_minigames.css` | Agni Flame, Indra Vajra, Soma Press, Ashvin Rally, Sarasvati Match-3 |
| `mandala1_2_minigames.js` | `mandala1_2_minigames.css` | Fire Kindling, Soma Sequence, Dawn Welcoming, Storm Calling, Sacred Water |
| `mandala2_minigames.js` | `mandala2_minigames.css` | Fire Forge, Ritual Thunder, Pillar Ascent, Steed Sprint, Wealth Cascade |
| `mandala3_minigames_genshinstyle.js` | `mandala3_minigames_genshinstyle.css` | All Mandala 3 games |
| `mandala4_minigames.js` | `mandala4_minigames.css` | All Mandala 4 games |
| `mandala4_minigames_genshinstyle.js` | `mandala4_minigames_genshinstyle.css` | All Mandala 4 genshin games |
| `mandala5_minigames.js` | `mandala5_minigames.css` | All Mandala 5 games |
| `mandala5_minigames_genshinstyle.js` | `mandala5_minigames_genshinstyle.css` | All Mandala 5 genshin games |
| `mandala6_minigames.js` | `mandala6_minigames.css` | All Mandala 6 games |
| `mandala6_minigames_genshinstyle.js` | `mandala6_minigames_genshinstyle.css` | All Mandala 6 genshin games |
| `mandala7_minigames_genshinstyle.js` | `mandala7_minigames_genshinstyle.css` | All Mandala 7 games |
| `mandala8_minigames_genshinstyle.js` | `mandala8_minigames_genshinstyle.css` | All Mandala 8 games |
| `mandala9_minigames_genshinstyle.js` | `mandala9_minigames_genshinstyle.css` | All Mandala 9 games |
| `mandala10_minigames_genshinstyle.js` | `mandala10_minigames_genshinstyle.css` | Purusha Puzzle, Nasadiya Void, Vivaha Ritual, Celestial Veil, Cosmic Dissolution |

*(Note: There are other files like `vn_minigames.js` and `all_minigames.js` but these are legacy/wrapper files and you should likely not use them if using the files above).*

---

## 3️⃣ Secondary HTML Pages

These pages are standalone and test specific features. Here's what they connect to:

**`newhymnindex.html` & `viewer.html`**

- Uses **`hymnstyles.css`** (Not used by the main game)
- Uses **`rigveda_data.js`**

**`rigveda_trailers.html`**

- Uses **`rigveda_trailers.css`**
- Uses **`rigveda_trailers.js`**

**All `_test.html` files** (Like `game_intro_test.html`, `deity_reveal_test.html`, etc.)

- These are self-contained. They import external libraries (like Three.js or GSAP) and test specific animations or features before they are moved into the main `game.js` or `style.css`.
- E.g: `test_mandala1_genshin_minigames.html` connects specifically to `mandala_minigames.css`, `mandala1_genshin_minigames.css`, and `mandala1_genshin_minigames.js`.

---

## 4️⃣ Background/Sprite Data

The JSON files (e.g. `mandala_1.json` through `mandala_10.json`) do not link to CSS. They are purely data files (text and metadata) loaded asynchronously by `rigveda_data.js` and `game.js`.

The image files inside `bg/` and `sprite/` are not explicitly linked in HTML. They are referenced dynamically inside `game.js` or `mandalaX.js`.

---

## ??? Visual Dependency Graph

Here is a visual mind map showing exactly which HTML file loads which JS and CSS files.


```mermaid
flowchart LR
  achievements_test_html["achievements_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  achievements_test_html --> gsap_min_js
  animated_backgrounds_test_html["animated_backgrounds_test.html"]:::htmlNode
  animated_wallpapers_test_html["animated_wallpapers_test.html"]:::htmlNode
  character_gallery_test_html["character_gallery_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  character_gallery_test_html --> gsap_min_js
  cinematic_trailer_test_html["cinematic_trailer_test.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  cinematic_trailer_test_html --> three_min_js
  gsap_min_js["gsap.min.js"]:::jsNode
  cinematic_trailer_test_html --> gsap_min_js
  deity_reveal_test_html["deity_reveal_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  deity_reveal_test_html --> gsap_min_js
  dialogue_log_test_html["dialogue_log_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  dialogue_log_test_html --> gsap_min_js
  dimensional_wallpapers_test_html["dimensional_wallpapers_test.html"]:::htmlNode
  divine_bg_test_html["divine_bg_test.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  divine_bg_test_html --> three_min_js
  OrbitControls_js["OrbitControls.js"]:::jsNode
  divine_bg_test_html --> OrbitControls_js
  divine_realm_test_html["divine_realm_test.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  divine_realm_test_html --> three_min_js
  EffectComposer_js["EffectComposer.js"]:::jsNode
  divine_realm_test_html --> EffectComposer_js
  RenderPass_js["RenderPass.js"]:::jsNode
  divine_realm_test_html --> RenderPass_js
  ShaderPass_js["ShaderPass.js"]:::jsNode
  divine_realm_test_html --> ShaderPass_js
  UnrealBloomPass_js["UnrealBloomPass.js"]:::jsNode
  divine_realm_test_html --> UnrealBloomPass_js
  LuminosityHighPassShader_js["LuminosityHighPassShader.js"]:::jsNode
  divine_realm_test_html --> LuminosityHighPassShader_js
  CopyShader_js["CopyShader.js"]:::jsNode
  divine_realm_test_html --> CopyShader_js
  effects_aaa_test_html["effects_aaa_test.html"]:::htmlNode
  effects_overlay_test_html["effects_overlay_test.html"]:::htmlNode
  fairy_wallpapers_test_html["fairy_wallpapers_test.html"]:::htmlNode
  game_intro_test_html["game_intro_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  game_intro_test_html --> gsap_min_js
  genshin_cinematic_wallpapers_test_html["genshin_cinematic_wallpapers_test.html"]:::htmlNode
  genshin_wallpapers_test_html["genshin_wallpapers_test.html"]:::htmlNode
  index_html["index.html"]:::htmlNode
  html2canvas_min_js["html2canvas.min.js"]:::jsNode
  index_html --> html2canvas_min_js
  Tone_js["Tone.js"]:::jsNode
  index_html --> Tone_js
  gsap_min_js["gsap.min.js"]:::jsNode
  index_html --> gsap_min_js
  rigveda_data_js["rigveda_data.js"]:::jsNode
  index_html --> rigveda_data_js
  audio_js["audio.js"]:::jsNode
  index_html --> audio_js
  effects_js["effects.js"]:::jsNode
  index_html --> effects_js
  educational_js["educational.js"]:::jsNode
  index_html --> educational_js
  game_js["game.js"]:::jsNode
  index_html --> game_js
  cinematic_js["cinematic.js"]:::jsNode
  index_html --> cinematic_js
  branding_js["branding.js"]:::jsNode
  index_html --> branding_js
  rigveda_trailers_js["rigveda_trailers.js"]:::jsNode
  index_html --> rigveda_trailers_js
  menuOverlay_js["menuOverlay.js"]:::jsNode
  index_html --> menuOverlay_js
  mandala1_js["mandala1.js"]:::jsNode
  index_html --> mandala1_js
  mandala2_js["mandala2.js"]:::jsNode
  index_html --> mandala2_js
  mandala3_js["mandala3.js"]:::jsNode
  index_html --> mandala3_js
  mandala4_js["mandala4.js"]:::jsNode
  index_html --> mandala4_js
  mandala5_js["mandala5.js"]:::jsNode
  index_html --> mandala5_js
  mandala6_js["mandala6.js"]:::jsNode
  index_html --> mandala6_js
  mandala7_js["mandala7.js"]:::jsNode
  index_html --> mandala7_js
  mandala8_js["mandala8.js"]:::jsNode
  index_html --> mandala8_js
  mandala9_js["mandala9.js"]:::jsNode
  index_html --> mandala9_js
  mandala10_js["mandala10.js"]:::jsNode
  index_html --> mandala10_js
  minigames_js["minigames.js"]:::jsNode
  index_html --> minigames_js
  style_css["style.css"]:::cssNode
  index_html --> style_css
  cinematic_integration_css["cinematic_integration.css"]:::cssNode
  index_html --> cinematic_integration_css
  rigveda_trailers_css["rigveda_trailers.css"]:::cssNode
  index_html --> rigveda_trailers_css
  branding_integration_css["branding_integration.css"]:::cssNode
  index_html --> branding_integration_css
  loading_screen_test_html["loading_screen_test.html"]:::htmlNode
  main_menu_test_html["main_menu_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  main_menu_test_html --> gsap_min_js
  narration_test_html["narration_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  narration_test_html --> gsap_min_js
  newhymnindex_html["newhymnindex.html"]:::htmlNode
  rigveda_data_js["rigveda_data.js"]:::jsNode
  newhymnindex_html --> rigveda_data_js
  app_js["app.js"]:::jsNode
  newhymnindex_html --> app_js
  hymnstyles_css["hymnstyles.css"]:::cssNode
  newhymnindex_html --> hymnstyles_css
  panorama_bg_test_html["panorama_bg_test.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  panorama_bg_test_html --> three_min_js
  pause_menu_test_html["pause_menu_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  pause_menu_test_html --> gsap_min_js
  realistic_fairy_wallpapers_test_html["realistic_fairy_wallpapers_test.html"]:::htmlNode
  rigveda_trailers_html["rigveda_trailers.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  rigveda_trailers_html --> gsap_min_js
  rigveda_trailers_js["rigveda_trailers.js"]:::jsNode
  rigveda_trailers_html --> rigveda_trailers_js
  rigveda_trailers_css["rigveda_trailers.css"]:::cssNode
  rigveda_trailers_html --> rigveda_trailers_css
  sample_stanza_overlay_html["sample_stanza_overlay.html"]:::htmlNode
  rigveda_data_js["rigveda_data.js"]:::jsNode
  sample_stanza_overlay_html --> rigveda_data_js
  style_css["style.css"]:::cssNode
  sample_stanza_overlay_html --> style_css
  sample_stanza_void_mode_html["sample_stanza_void_mode.html"]:::htmlNode
  rigveda_data_js["rigveda_data.js"]:::jsNode
  sample_stanza_void_mode_html --> rigveda_data_js
  style_css["style.css"]:::cssNode
  sample_stanza_void_mode_html --> style_css
  save_load_test_html["save_load_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  save_load_test_html --> gsap_min_js
  scenery_test_html["scenery_test.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  scenery_test_html --> three_min_js
  gsap_min_js["gsap.min.js"]:::jsNode
  scenery_test_html --> gsap_min_js
  scene_transitions_test_html["scene_transitions_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  scene_transitions_test_html --> gsap_min_js
  space_bg_test_html["space_bg_test.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  space_bg_test_html --> three_min_js
  OrbitControls_js["OrbitControls.js"]:::jsNode
  space_bg_test_html --> OrbitControls_js
  test_mandala10_minigames_genshinstyle_html["test_mandala10_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala10_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala10_minigames_genshinstyle_html --> all_minigames_css
  test_mandala1_2_minigames_html["test_mandala1_2_minigames.html"]:::htmlNode
  mandala1_2_minigames_js["mandala1_2_minigames.js"]:::jsNode
  test_mandala1_2_minigames_html --> mandala1_2_minigames_js
  mandala3_minigames_css["mandala3_minigames.css"]:::cssNode
  test_mandala1_2_minigames_html --> mandala3_minigames_css
  mandala1_2_minigames_css["mandala1_2_minigames.css"]:::cssNode
  test_mandala1_2_minigames_html --> mandala1_2_minigames_css
  test_mandala1_genshin_minigames_html["test_mandala1_genshin_minigames.html"]:::htmlNode
  mandala1_genshin_minigames_js["mandala1_genshin_minigames.js"]:::jsNode
  test_mandala1_genshin_minigames_html --> mandala1_genshin_minigames_js
  mandala_minigames_css["mandala_minigames.css"]:::cssNode
  test_mandala1_genshin_minigames_html --> mandala_minigames_css
  mandala1_genshin_minigames_css["mandala1_genshin_minigames.css"]:::cssNode
  test_mandala1_genshin_minigames_html --> mandala1_genshin_minigames_css
  test_mandala2_minigames_html["test_mandala2_minigames.html"]:::htmlNode
  mandala2_minigames_js["mandala2_minigames.js"]:::jsNode
  test_mandala2_minigames_html --> mandala2_minigames_js
  mandala2_minigames_css["mandala2_minigames.css"]:::cssNode
  test_mandala2_minigames_html --> mandala2_minigames_css
  mandala_minigames_css["mandala_minigames.css"]:::cssNode
  test_mandala2_minigames_html --> mandala_minigames_css
  test_mandala3_minigames_genshinstyle_html["test_mandala3_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala3_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala3_minigames_genshinstyle_html --> all_minigames_css
  test_mandala4_minigames_html["test_mandala4_minigames.html"]:::htmlNode
  mandala4_minigames_js["mandala4_minigames.js"]:::jsNode
  test_mandala4_minigames_html --> mandala4_minigames_js
  mandala4_minigames_css["mandala4_minigames.css"]:::cssNode
  test_mandala4_minigames_html --> mandala4_minigames_css
  test_mandala4_minigames_genshinstyle_html["test_mandala4_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala4_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala4_minigames_genshinstyle_html --> all_minigames_css
  test_mandala5_minigames_html["test_mandala5_minigames.html"]:::htmlNode
  mandala5_minigames_js["mandala5_minigames.js"]:::jsNode
  test_mandala5_minigames_html --> mandala5_minigames_js
  mandala5_minigames_css["mandala5_minigames.css"]:::cssNode
  test_mandala5_minigames_html --> mandala5_minigames_css
  test_mandala5_minigames_genshinstyle_html["test_mandala5_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala5_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala5_minigames_genshinstyle_html --> all_minigames_css
  test_mandala6_minigames_html["test_mandala6_minigames.html"]:::htmlNode
  mandala6_minigames_js["mandala6_minigames.js"]:::jsNode
  test_mandala6_minigames_html --> mandala6_minigames_js
  mandala6_minigames_css["mandala6_minigames.css"]:::cssNode
  test_mandala6_minigames_html --> mandala6_minigames_css
  test_mandala6_minigames_genshinstyle_html["test_mandala6_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala6_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala6_minigames_genshinstyle_html --> all_minigames_css
  test_mandala7_minigames_genshinstyle_html["test_mandala7_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala7_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala7_minigames_genshinstyle_html --> all_minigames_css
  test_mandala8_minigames_genshinstyle_html["test_mandala8_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala8_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala8_minigames_genshinstyle_html --> all_minigames_css
  test_mandala9_minigames_genshinstyle_html["test_mandala9_minigames_genshinstyle.html"]:::htmlNode
  all_minigames_js["all_minigames.js"]:::jsNode
  test_mandala9_minigames_genshinstyle_html --> all_minigames_js
  all_minigames_css["all_minigames.css"]:::cssNode
  test_mandala9_minigames_genshinstyle_html --> all_minigames_css
  test_minigames_html["test_minigames.html"]:::htmlNode
  mandala_minigames_js["mandala_minigames.js"]:::jsNode
  test_minigames_html --> mandala_minigames_js
  mandala_minigames_css["mandala_minigames.css"]:::cssNode
  test_minigames_html --> mandala_minigames_css
  text_effects_test_html["text_effects_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  text_effects_test_html --> gsap_min_js
  TextPlugin_min_js["TextPlugin.min.js"]:::jsNode
  text_effects_test_html --> TextPlugin_min_js
  trailer_3d_test_v1_html["trailer_3d_test v1.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  trailer_3d_test_v1_html --> three_min_js
  gsap_min_js["gsap.min.js"]:::jsNode
  trailer_3d_test_v1_html --> gsap_min_js
  trailer_3d_test_html["trailer_3d_test.html"]:::htmlNode
  three_min_js["three.min.js"]:::jsNode
  trailer_3d_test_html --> three_min_js
  gsap_min_js["gsap.min.js"]:::jsNode
  trailer_3d_test_html --> gsap_min_js
  trailer_animejs_test_html["trailer_animejs_test.html"]:::htmlNode
  anime_min_js["anime.min.js"]:::jsNode
  trailer_animejs_test_html --> anime_min_js
  unlock_screens_test_html["unlock_screens_test.html"]:::htmlNode
  vedic_wallpapers_test_html["vedic_wallpapers_test.html"]:::htmlNode
  viewer_html["viewer.html"]:::htmlNode
  rigveda_data_js["rigveda_data.js"]:::jsNode
  viewer_html --> rigveda_data_js
  world_map_test_html["world_map_test.html"]:::htmlNode
  gsap_min_js["gsap.min.js"]:::jsNode
  world_map_test_html --> gsap_min_js
  mandala_minigames_js["mandala_minigames.js"]:::jsNode
  mandala_minigames_css["mandala_minigames.css"]:::cssNode
  mandala_minigames_js -.->|requires| mandala_minigames_css
  mandala1_genshin_minigames_js["mandala1_genshin_minigames.js"]:::jsNode
  mandala1_genshin_minigames_css["mandala1_genshin_minigames.css"]:::cssNode
  mandala1_genshin_minigames_js -.->|requires| mandala1_genshin_minigames_css
  mandala1_2_minigames_js["mandala1_2_minigames.js"]:::jsNode
  mandala1_2_minigames_css["mandala1_2_minigames.css"]:::cssNode
  mandala1_2_minigames_js -.->|requires| mandala1_2_minigames_css
  mandala2_minigames_js["mandala2_minigames.js"]:::jsNode
  mandala2_minigames_css["mandala2_minigames.css"]:::cssNode
  mandala2_minigames_js -.->|requires| mandala2_minigames_css
  mandala3_minigames_genshinstyle_js["mandala3_minigames_genshinstyle.js"]:::jsNode
  mandala3_minigames_genshinstyle_css["mandala3_minigames_genshinstyle.css"]:::cssNode
  mandala3_minigames_genshinstyle_js -.->|requires| mandala3_minigames_genshinstyle_css
  mandala4_minigames_js["mandala4_minigames.js"]:::jsNode
  mandala4_minigames_css["mandala4_minigames.css"]:::cssNode
  mandala4_minigames_js -.->|requires| mandala4_minigames_css
  mandala4_minigames_genshinstyle_js["mandala4_minigames_genshinstyle.js"]:::jsNode
  mandala4_minigames_genshinstyle_css["mandala4_minigames_genshinstyle.css"]:::cssNode
  mandala4_minigames_genshinstyle_js -.->|requires| mandala4_minigames_genshinstyle_css
  mandala5_minigames_js["mandala5_minigames.js"]:::jsNode
  mandala5_minigames_css["mandala5_minigames.css"]:::cssNode
  mandala5_minigames_js -.->|requires| mandala5_minigames_css
  mandala5_minigames_genshinstyle_js["mandala5_minigames_genshinstyle.js"]:::jsNode
  mandala5_minigames_genshinstyle_css["mandala5_minigames_genshinstyle.css"]:::cssNode
  mandala5_minigames_genshinstyle_js -.->|requires| mandala5_minigames_genshinstyle_css
  mandala6_minigames_js["mandala6_minigames.js"]:::jsNode
  mandala6_minigames_css["mandala6_minigames.css"]:::cssNode
  mandala6_minigames_js -.->|requires| mandala6_minigames_css
  mandala6_minigames_genshinstyle_js["mandala6_minigames_genshinstyle.js"]:::jsNode
  mandala6_minigames_genshinstyle_css["mandala6_minigames_genshinstyle.css"]:::cssNode
  mandala6_minigames_genshinstyle_js -.->|requires| mandala6_minigames_genshinstyle_css
  mandala7_minigames_genshinstyle_js["mandala7_minigames_genshinstyle.js"]:::jsNode
  mandala7_minigames_genshinstyle_css["mandala7_minigames_genshinstyle.css"]:::cssNode
  mandala7_minigames_genshinstyle_js -.->|requires| mandala7_minigames_genshinstyle_css
  mandala8_minigames_genshinstyle_js["mandala8_minigames_genshinstyle.js"]:::jsNode
  mandala8_minigames_genshinstyle_css["mandala8_minigames_genshinstyle.css"]:::cssNode
  mandala8_minigames_genshinstyle_js -.->|requires| mandala8_minigames_genshinstyle_css
  mandala9_minigames_genshinstyle_js["mandala9_minigames_genshinstyle.js"]:::jsNode
  mandala9_minigames_genshinstyle_css["mandala9_minigames_genshinstyle.css"]:::cssNode
  mandala9_minigames_genshinstyle_js -.->|requires| mandala9_minigames_genshinstyle_css
  mandala10_minigames_genshinstyle_js["mandala10_minigames_genshinstyle.js"]:::jsNode
  mandala10_minigames_genshinstyle_css["mandala10_minigames_genshinstyle.css"]:::cssNode
  mandala10_minigames_genshinstyle_js -.->|requires| mandala10_minigames_genshinstyle_css
  classDef htmlNode fill:#1e1e2e,stroke:#a6e3a1,stroke-width:2px,color:#a6e3a1;
  classDef jsNode fill:#1e1e2e,stroke:#f9e2af,stroke-width:2px,color:#f9e2af;
  classDef cssNode fill:#1e1e2e,stroke:#89b4fa,stroke-width:2px,color:#89b4fa;
```
