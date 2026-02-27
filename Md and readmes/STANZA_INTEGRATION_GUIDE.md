# STANZA SYSTEM - INTEGRATION GUIDE (Hymns 1-10)

## 📋 WHAT WAS CREATED

### New Files:
1. **stanza_system.js** (406 lines)
   - Complete stanza data for hymns 1-10 with authentic Rigveda verses
   - Functions: `showStanzaButton()`, `displayStanza()`, `awardStanzaReward()`
   - Each hymn has 4 stanzas alternating Apsara/Gandharva sides
   - Each stanza marked as MAIN (unlocks rewards) or OPTIONAL (bonus)
   - Includes authentic Sanskrit + English + detailed explanations from both guides

2. **stanza_buttons.css** (240 lines)
   - Left button (❤️) for Apsara stanzas - appears at `left: 18%`
   - Right button (🎼) for Gandharva stanzas - appears at `right: 18%`
   - Glowing animations, hover effects, responsive design
   - Stanza display panel styling (bottom-center)
   - Mobile-responsive layout

---

## 🔧 STEP 1: INCLUDE FILES IN index.html

Add these lines in the `<head>` section AFTER existing stylesheets:

```html
<!-- Stanza System -->
<link rel="stylesheet" href="stanza_buttons.css">
```

Add these lines BEFORE closing `</body>` tag (after mandala1.js):

```html
<!-- Stanza System Script -->
<script src="stanza_system.js" defer></script>
```

**Full example in context:**
```html
	</head>
	<body>
		<!-- ... existing content ... -->
		<script src="app.js" defer></script>
		<script src="mandala1.js" defer></script>
		<script src="stanza_system.js" defer></script>  <!-- ADD THIS -->
	</body>
</html>
```

---

## 🎮 STEP 2: INITIALIZE SYSTEM & SETUP BUTTON HANDLERS

In **app.js** or **mandala1.js**, add initialization code:

```javascript
// After page loads or when game starts
function initGame() {
	// ... existing initialization code ...
	
	// Initialize stanza system
	if (window.initStanzaSystem) {
		window.initStanzaSystem();
		console.log('✓ Stanza system ready');
	}
	
	// Setup stanza button event listeners
	setupStanzaButtonHandlers();
}

function setupStanzaButtonHandlers() {
	const apsaraBtn = document.getElementById('stanzaAskApsara');
	const gandharvaBtn = document.getElementById('stanzaAskGandharva');

	if (apsaraBtn) {
		apsaraBtn.addEventListener('click', () => {
			if (window.currentStanzaHymn && window.currentStanzaIndex !== undefined) {
				displayStanza(window.currentStanzaHymn, window.currentStanzaIndex, 'Apsara');
				playSFX('stanza_apsara');
			}
		});
	}

	if (gandharvaBtn) {
		gandharvaBtn.addEventListener('click', () => {
			if (window.currentStanzaHymn && window.currentStanzaIndex !== undefined) {
				displayStanza(window.currentStanzaHymn, window.currentStanzaIndex, 'Gandharva');
				playSFX('stanza_gandharva');
			}
		});
	}
}
```

---

## 🎯 STEP 3: SHOW BUTTONS IN HYMN SCENES

Modify existing hymn scenes in **mandala1.js**. 

### Example: Hymn 1.1 (Lines 604-612)

**BEFORE:**
```javascript
mandala1_hymn1_1: [
	{ who: 'Apsara', text: '"We begin with the first hymn..."', action: () => { switchBG(bgAgni); ... } },
	{ who: 'Gandharva', text: '"`Agnim īḷe purohitam...`..."', action: () => { switchSprite('gandharva', ...); } },
	{ who: 'You', text: '"What makes Agni the chosen priest?"', action: () => { } },
	{ who: 'Apsara', text: '"He is the herald between worlds..."', action: () => { } },
	{ who: 'Gandharva', text: '"He transforms the material..."', action: () => { } },
	{ who: 'Apsara', text: '"Do you feel his warmth?"', action: () => { switchSprite('apsara', apsaraBlessingPeace); setSpriteEmotion(apsaraBlessingPeace, 'happy'); showHymnChoice('1.1'); } }
],
```

**AFTER (UPDATED):**
```javascript
mandala1_hymn1_1: [
	{ who: 'Apsara', text: '"We begin with the first hymn..."', action: () => { switchBG(bgAgni); ...  } },
	{ who: 'Gandharva', text: '"`Agnim īḷe purohitam...`..."', action: () => { switchSprite('gandharva', ...); } },
	{ who: 'You', text: '"What makes Agni the chosen priest?"', action: () => { } },
	{ who: 'Apsara', text: '"He is the herald between worlds..."', action: () => { } },
	{ who: 'Gandharva', text: '"He transforms the material..."', action: () => { } },
	{ who: 'Apsara', text: '"Do you feel his warmth?"', action: () => { 
		switchSprite('apsara', apsaraBlessingPeace); 
		setSpriteEmotion(apsaraBlessingPeace, 'happy'); 
		// NEW: Show stanza options during hymn
		window.currentStanzaHymn = '1.1';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.1', 'Apsara');  // Show Apsara button (stanza 1)
		showHymnChoice('1.1'); 
	} }
],
```

### Structure for ALL hymns 1-10:

Add this between dialogue exchanges:
```javascript
// During key dialogue moment - show stanza button
action: () => {
	window.currentStanzaHymn = '1.X';  // Set hymn ID
	window.currentStanzaIndex = N;      // Set stanza index (0-3)
	showStanzaButton('1.X', 'Character');  // Apsara or Gandharva
	// ... other actions
}
```

---

## 📊 STANZA MAPPING FOR HYMNS 1-10

```
Hymn 1.1 (Agni):
  Stanza 1 (Index 0) - Apsara - MAIN    → Show button when revealed
  Stanza 2 (Index 1) - Gandharva - OPT  → Show button when revealed
  Stanza 3 (Index 2) - Apsara - OPT     → Show button when revealed
  Stanza 4 (Index 3) - Gandharva - MAIN → Show button when revealed

Hymn 1.2 (Vayu):
  Stanza 1 (Index 0) - Apsara - MAIN
  Stanza 2 (Index 1) - Gandharva - OPT
  Stanza 3 (Index 2) - Apsara - OPT
  Stanza 4 (Index 3) - Gandharva - MAIN

Hymn 1.3 (Asvins):
  [Same pattern...]

... continuing through Hymn 1.10
```

---

## 🎨 HOW END-USER EXPERIENCES IT

### During Hymn:
```
┌─────────────────────────────────────────┐
│                                         │
│  Apsara        [Scene]        Gandharva │
│   🌸              ↑              🎼     │
│  ❤️ ASK          Dialogue        ASK 🎼 │
│ Stanza 1       Box (Center)    Stanza 2 │
│                                         │
│  Main choices at bottom (unchanged)    │
└─────────────────────────────────────────┘
```

### When user clicks ❤️ ASK:
1. Stanza display panel opens (bottom-center)
2. Shows:
   - Sanskrit text (transliterated)
   - English verse line
   - Full translation
   - Apsara's explanation (pink-tinted)
3. Spawns flower particles (🌸✨🌺)
4. If MAIN stanza: Awards +5 Grace, shows reward popup
5. Stanza added to archive/veda log

### When user clicks 🎼 ASK:
1. Same flow but:
   - Gandharva's explanation (blue-tinted)
   - Note particles (🎵🎶🎼🔹)
   - Awards +5 Wisdom if MAIN stanza

### Users can:
- Skip optional stanzas = no penalty
- Complete main stanzas = unlock insights + rewards
- Switch between characters mid-hymn
- Continue main dialogue at any time

---

## ✅ QUICK INTEGRATION CHECKLIST

- [ ] Link `stanza_buttons.css` in index.html `<head>`
- [ ] Include `stanza_system.js` before closing `</body>`
- [ ] Call `initStanzaSystem()` and `setupStanzaButtonHandlers()` in game init
- [ ] Modify hymn 1.1 scene to add first stanza button calls
- [ ] Test: Click ❤️ button → See stanza display with Apsara explanation
- [ ] Modify hymn 1.2 scene
- [ ] Modify hymn 1.3 scene
- [ ] Modify hymn 1.4 scene
- [ ] Modify hymn 1.5 scene
- [ ] Modify hymn 1.6 scene
- [ ] Modify hymn 1.7 scene
- [ ] Modify hymn 1.8 scene
- [ ] Modify hymn 1.9 scene
- [ ] Modify hymn 1.10 scene
- [ ] Test reward system (main stanzas award points)
- [ ] Test veda log/archive integration

---

## 🎁 WHAT THE DATA INCLUDES

Each stanza has:
- **Sanskrit text** (Devanagari transliteration)
- **English verse** (opening line from Griffith translation)
- **Full translation** (complete verse)
- **Apsara's explanation** (emotional, devotional, heart-focused)
- **Gandharva's explanation** (analytical, structural, mind-focused)

Example (Hymn 1.1, Stanza 1):
```
Sanskrit: अग्निं वीळे पुरोहितं
English: "I Laud Agni, the chosen Priest, God, minister of sacrifice"
Full: "I Laud Agni, the chosen Priest, God, minister of sacrifice, The hotar, lavishest of wealth."

Apsara: "Agni stands at the threshold between worlds. He is the priest who speaks for all beings, the voice that carries prayers to the divine..."

Gandharva: "The hotar is the Rig Vedic priest formula. Agni is lavish—he gives abundantly. This opening stanza establishes the covenant..."
```

---

## 🔧 TECHNICAL DETAILS

### Button Visibility:
- Buttons hidden by default (`display: none`)
- Only shown with `showStanzaButton('hymnId', 'Character')`
- Fade in with smooth animation
- Pulsing glow effect while visible

### Data Access:
```javascript
// Get all stanzas for a hymn
const hymn = window.stanzaData['1.1'];
console.log(hymn.totalStanzas);  // 4
console.log(hymn.stanzas[0].type);  // 'MAIN' or 'OPTIONAL'

// Get specific stanza
const stanza = hymn.stanzas[0];
console.log(stanza.sanskrit);
console.log(stanza.apsaraExplanation);
```

### Tracking:
- `window.currentStanzaHymn` = current hymn ID
- `window.currentStanzaIndex` = current stanza index (0-3)
- `window.unlockedStanzas` = Set of completed stanzas
- `window.state.heart` / `window.state.mind` = Stat increments

---

## 🚀 NEXT PHASES (After Hymns 1-10 Working)

Phase 2: Hymns 11-30 (similar structure)
Phase 3: Hymns 31-50 (refined explanations)
Phase 4: Remaining 141 hymns (all 191 complete)

Each phase adds more authentic verses and character explanations.

---

## 📝 FILES READY FOR USE

✅ **stanza_system.js** - Complete stanza data + functions
✅ **stanza_buttons.css** - Full styling + responsiveness
✅ **This guide** - Integration instructions

**Status: AWAITING SCENE MODIFICATIONS IN mandala1.js**
