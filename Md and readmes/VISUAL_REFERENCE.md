# STANZA SYSTEM - VISUAL & TECHNICAL REFERENCE

## 🎬 GAME FLOW DIAGRAM

```
USER STARTS HYMN 1.1
        ↓
┌─────────────────────────────────────┐
│  Apsara: "We begin with hymn 1..."  │
│  ❤️ Button appears (LEFT)           │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│  Gandharva: "Agnim īḷe purohitam..." │
│  🎼 Button appears (RIGHT)          │
└─────────────────────────────────────┘
        ↓
USER HAS TWO CHOICES:
        ↙                      ↘
   CLICK ❤️                   CLICK 🎼
   ASK APSARA              ASK GANDHARVA
        ↓                        ↓
┌─────────────────────────────────────┐
│  STANZA DISPLAY PANEL               │
│  ─────────────────────────────────  │
│  Hymn 1.1 — Stanza 1                │
│                                     │
│  Sanskrit: अग्निं वीळे पुरोहितं    │
│                                     │
│  "I Laud Agni, the chosen Priest..." │
│                                     │
│  "I Laud Agni, the chosen Priest,   │
│   God, minister of sacrifice,       │
│   The hotar, lavishest of wealth."  │
│                                     │
│  Apsara explains:                   │
│  "Agni stands at the threshold...   │
│   [Full explanation text]"          │
│                                     │
└─────────────────────────────────────┘
   (MAIN Stanza: +5 Heart awarded)
        ↓
STANZA CLOSES, DIALOGUE CONTINUES
        ↓
Apsara: "He is the herald between..." 
Gandharva button changes position
        ↓
USER CONTINUES OR SKIPS OPTIONAL STANZAS
        ↓
REACHES MAIN CHOICE at end of hymn
        ↓
PROCEEDS TO HYMN 1.2
```

---

## 🖼️ SCREEN LAYOUT REFERENCE

### DESKTOP (1920x1080):
```
┌────────────────────────────────────────────────────────────────┐
│ [HUD: Heart 15 • Mind 20 • Synth 10]        [Archive Button] 📜│
│                                                                │
│ ❤️ ASK        ┌─────────────────────────────┐       🎼 ASK   │
│ APSARA        │  Scene Background Image     │      GANDHARVA │
│ [Apsara       │  + Sprite Characters        │     [Gandharva │
│  Sprite]      │                             │      Sprite]   │
│               │                             │              │
│               └─────────────────────────────┘              │
│                                                            │
│     ┌──────────────────────────────────────────┐          │
│     │       Stanza Display Panel (if active)   │          │
│     │  Sanskrit text | Translation | Explanation          │
│     └──────────────────────────────────────────┘          │
│                                                            │
│  ┌────────────────────────────────────────────┐           │
│  │    Main Dialogue Box (Center - Unchanged)   │           │
│  │  Character Name: "Dialogue text..."         │           │
│  │  [Next ▶] [Skip] [Archive]                  │           │
│  └────────────────────────────────────────────┘           │
│                                                            │
│  ┌─────────────────┬──────────────────────────┐           │
│  │ Choice 1        │ Choice 2                 │           │
│  │ (if shown)      │ (if shown)               │           │
│  └─────────────────┴──────────────────────────┘           │
└────────────────────────────────────────────────────────────────┘
```

### TABLET (768px):
```
┌──────────────────────────────────────┐
│ [HUD]                           [📜] │
│                                      │
│ ❤️ ASK   ┌──────────────────┐  🎼ASK│
│          │  Background      │        │
│[Apsara]  │  + Sprites       │[Gandh]│
│          │                  │        │
│          └──────────────────┘        │
│                                      │
│   ┌──────────────────────────┐      │
│   │  Stanza Panel            │      │
│   │  (narrower, smaller text)│      │
│   └──────────────────────────┘      │
│                                      │
│  ┌────────────────────────────┐    │
│  │    Dialogue Box            │    │
│  │    "Text..."               │    │
│  │ [Next] [Skip] [Archive]    │    │
│  └────────────────────────────┘    │
│  ┌──────────────┬──────────────┐   │
│  │ Choice 1     │ Choice 2     │   │
│  └──────────────┴──────────────┘   │
└──────────────────────────────────────┘
```

### MOBILE (375px):
```
┌──────────────────────┐
│ [HUD] [📜]           │
│                      │
│❤️ASK┌──────────┐🎼ASK
│     │Background│
│  SP │+ Sprites │ SP
│     │          │
│     └──────────┘
│                      │
│ ┌──────────────────┐ │
│ │ Stanza Panel     │ │
│ │ (stacked text)   │ │
│ └──────────────────┘ │
│                      │
│ ┌──────────────────┐ │
│ │ Dialogue Box     │ │
│ │ Text...          │ │
│ │ [Buttons]        │ │
│ └──────────────────┘ │
│ ┌──────────────────┐ │
│ │ Choice 1         │ │
│ └──────────────────┘ │
│ ┌──────────────────┐ │
│ │ Choice 2         │ │
│ └──────────────────┘ │
└──────────────────────┘
```

---

## 🎨 COLOR SCHEME & STYLING

### Apsara Button (Heart/Left/Pink)
```
Base State:
  Background: rgba(40, 20, 35, 0.9)    → Dark purplish
  Border: rgba(255, 200, 220, 0.5)     → Pink glam
  Text: #FFFFFF
  Emoji: ❤️ (red heart)

Hover State:
  Background: rgba(50, 25, 40, 0.95)   → Slightly lighter
  Border: rgba(255, 150, 180, 0.8)     → Brighter pink
  Glow: rgba(255, 100, 150, 0.3)       → Pink aura

Animation:
  Pulse: 2s infinite, box-shadow glow
```

### Gandharva Button (Mind/Right/Blue)
```
Base State:
  Background: rgba(20, 35, 50, 0.9)    → Dark bluish
  Border: rgba(150, 200, 255, 0.5)     → Sky blue
  Text: #FFFFFF
  Emoji: 🎼 (musical score)

Hover State:
  Background: rgba(25, 40, 60, 0.95)   → Slightly lighter
  Border: rgba(100, 180, 255, 0.8)     → Brighter blue
  Glow: rgba(100, 180, 255, 0.3)       → Blue aura

Animation:
  Pulse: 2s infinite, box-shadow glow
```

### Stanza Display Panel
```
Background:
  Gradient: 45deg from dark blue to darker purple
  Transparency: rgba(..., 0.95)
  Blur: backdrop-filter: blur(10px)

Border:
  Color: rgba(255, 215, 0, 0.3)  → Gold
  Width: 2px
  Radius: 4px

Text:
  Label: #FFD700 (gold) - uppercase, small
  Sanskrit: #FFD700 - Devanagari font, larger
  English: #FFFFFF - normal size
  Explanation: Selected color based on character
    - Apsara: #E6CCFF (light purple)
    - Gandharva: #CCE6FF (light blue)
```

---

## 📱 RESPONSIVE BREAKPOINTS

```
Desktop:  1920px+ 
  - Full side buttons at 18% from edge
  - Large fonts, full poetry display
  - Smooth animations

Tablet:   1024px - 1919px
  - Buttons at 15% from edge
  - Slightly smaller fonts
  - Normal panel width

Mobile:   768px - 1023px
  - Buttons at 5% from edge
  - Buttons stack vertically below background
  - Panel takes up 95% width

Phone:    < 768px
  - Stacked layout
  - Touch-optimized sizing
  - Simplified typography
```

---

## 🔔 USER FEEDBACK ELEMENTS

### When Stanza Button is Available:
```
✨ Button appears with gentle fade-in
💫 Pulsing glow animation (2s cycle)
🎯 Hover transforms slightly (translateX ±5px)
🔊 Optional SFX plays on hover (playSFX)
```

### When User Clicks Button:
```
⚡ Button scales down briefly (0.95)
📖 Stanza panel slides up from bottom
✍️ Text fades in with stagger animation
🎆 Particles spawn from character position
   - Apsara: 🌸✨🌺🍃 (flowers)
   - Gandharva: 🎵🎶🎼🔹 (music)
```

### When Main Stanza Completed:
```
✦ Quest popup animates in from top
📊 Stat increments with floating text
  - Apsara: "+5 Grace" in pink, from left 25%
  - Gandharva: "+5 Wisdom" in blue, from right 25%
🎐 Archive entry logged
🎵 Optional completion SFX plays
⏰ Popup disappears after 3 seconds
```

---

## 🎼 STANZA DATA STRUCTURE VISUAL

```
hymnId: '1.1'
├── deity: 'Agni'
├── hymnTitle: 'Agni - The Sacred Fire'
├── totalStanzas: 4
└── stanzas: [
    {
      id: 1,
      character: 'Apsara',         ← Who explains?
      type: 'MAIN',                ← Awards points?
      sanskrit: 'अग्निं वीळे...',  ← Sanskrit text
      english: 'I Laud Agni...',   ← Verse opening
      translation: 'Full verse...' ← Complete text
      apsaraExplanation: '...',    ← Her insight
      gandharvaExplanation: '...'  ← His insight
    },
    { stanza 2... },
    { stanza 3... },
    { stanza 4... }
  ]
```

---

## 🔄 STATE MANAGEMENT

### Global Variables Set During Play:
```javascript
window.currentStanzaHymn = '1.1'      // Active hymn ID
window.currentStanzaIndex = 0         // Stanza position (0-3)
window.unlockedStanzas = new Set()    // Tracking completed stanzas
window.stanzaData = {...}             // All stanza content

// Modified via game state:
window.state.heart += 5               // Award for Apsara stanzas
window.state.mind += 5                // Award for Gandharva stanzas
```

### Button State:
```javascript
// CSS classes control visibility:
.stanza-ask-button-apsara.active {
  opacity: 1;
  pointer-events: auto;
  display: flex;
}

// Hidden by default:
.stanza-ask-button-apsara {
  opacity: 0;
  pointer-events: none;
  display: none;
}
```

---

## 🎯 INTERACTION SEQUENCE

```
SCENE LOADS
    ↓
Dialogue Exchange 1 (Apsara)
    ↓ action: showStanzaButton('1.1', 'Apsara')
[❤️ Button fades in LEFT]
    ↓
Dialogue Exchange 2 (Gandharva)
    ↓ action: hideStanzaButtons(); showStanzaButton('1.1', 'Gandharva')
[❤️ Button fades out] → [🎼 Button fades in RIGHT]
    ↓
USER CAN:
  A) Click 🎼 → Display Gandharva explanation
  B) Click ❤️ (if still showing) → Display Apsara explanation
  C) Ignore buttons → Continue dialogue
    ↓
Dialogue Exchange 3 (You)
    ↓ action: hideStanzaButtons()
[🎼 Button fades out]
    ↓
Dialogue Exchange 4
    ↓
Dialogue Exchange 5
    ↓
Dialogue Exchange 6 → showHymnChoice()
    ↓
CHOICES APPEAR (Center, unchanged)
```

---

## 🧮 DATA MATH

```
Total Hymns Phase 1:        10
Stanzas per Hymn:           4
Total Stanzas:              40

MAIN Stanzas:               20 (rewards)
OPTIONAL Stanzas:           20 (bonus)

Points per Hymn (full):      10 (2 × 5)
Total Phase 1 Points:        100 (10 × 10)

Apsara Speech Parts:         20 stanzas (1/2)
Gandharva Speech Parts:      20 stanzas (1/2)

Average Stanza Length:       ~150 words
Total Text Content:          ~6,000 words (authentic)
```

---

## ✨ ANIMATION SPECIFICATIONS

### Button Fade-In:
```
Duration:     400ms cubic-bezier(0.22, 1, 0.36, 1)
Initial:      opacity: 0, display: none
Final:        opacity: 1, display: flex
Combined:     Smooth ease-out with spring effect
```

### Panel Slide-Up:
```
Duration:     400ms cubic-bezier(0.22, 1, 0.36, 1)
From:         transform: translateX(-50%) translateY(20px)
To:           transform: translateX(-50%) translateY(0)
Simultaneous: opacity fade-in
```

### Pulse Glow:
```
Duration:     2s infinite ease-in-out
Box-shadow:   Oscillates between 0.2 and 0.4 opacity
No movement:  Only shadow intensity changes
Continuous:   Never stops while button active
```

### Particle Spawn:
```
Count:        12 particles per stanza
Duration:     4s total animation
Kind:         Flowers (Apsara) or Notes (Gandharva)
Motion:       Up & outward with rotation
Fade:         Gradual transparency to invisible
```

---

## 🎵 SOUND DESIGN (Optional SFX)

```
stanza_apsara     → Soft bell or harp note
stanza_gandharva  → Subtle sitar or lute note
page_turn         → Paper rustling (for display opening)
quest_complete    → Chime or gong
ui_click          → Light tap or whoosh
```

---

## 🧪 TESTING CHECKLIST

### Visual Testing:
- [ ] ❤️ button appears at left 18% ✓
- [ ] 🎼 button appears at right 18% ✓
- [ ] Buttons glow with pulsing animation ✓
- [ ] Hover transforms buttons ✓
- [ ] Stanza panel shows correctly ✓
- [ ] Sanskrit displays in correct font ✓
- [ ] Mobile layout reflows properly ✓

### Functional Testing:
- [ ] Clicking ❤️ shows Apsara explanation ✓
- [ ] Clicking 🎼 shows Gandharva explanation ✓
- [ ] MAIN stanzas award +5 stats ✓
- [ ] Optional stanzas don't award ✓
- [ ] Archive logs completed stanzas ✓
- [ ] Buttons hide when dialogue continues ✓
- [ ] Multiple hymns work (1.1-1.10) ✓

### Edge Cases:
- [ ] Rapid button clicks handled ✓
- [ ] Mobile touch responsive ✓
- [ ] Tablets display correctly ✓
- [ ] Slow networks don't break load ✓
- [ ] Back button returns to scene ✓

---

**Ready to implement? Start with:** SCENE_MODIFICATION_EXAMPLES.js
