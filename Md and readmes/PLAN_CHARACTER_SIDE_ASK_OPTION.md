# PLAN: Character-Side Stanza Ask Buttons

## 📋 CLARIFIED SCOPE
**This is ONLY for stanza interactions, NOT dialogue/pacing/conversation**

### Key Points:
- ❤️ Main dialogue/conversation remains in CENTER (unchanged)
- 🌸 Stanzas appear as SEPARATE OPTIONAL elements
- 📍 NEW Side buttons for stanza questions ONLY
- ⏭️ Stanzas are SKIPPABLE (unlike main dialogue)
- 🎁 Some "main stanzas" when completed unlock special info/rewards/insights

---

## 🎯 STANZA STRUCTURE (Per Hymn)
**Example: Hymn has 8 stanzas total**
- Stanzas 1, 3, 5, 7 = Apsara's side (ask her button on LEFT)
- Stanzas 2, 4, 6, 8 = Gandharva's side (ask him button on RIGHT)
- **Some stanzas marked as "MAIN"** → Unlock rewards when completed
- **Other stanzas marked as "OPTIONAL"** → Skippable, no penalty

---

## 🔧 UI LAYOUT DESIGN (CORRECT SCOPE)

### APPROVED DESIGN: Dual Character-Side Stanza Buttons

**Approach:**
- TWO side buttons appear ONLY when stanza is available to ask about
- Left button (❤️): "Ask Apsara" appears when Apsara-side stanza is active
- Right button (🎼): "Ask Gandharva" appears when Gandharva-side stanza is active
- These buttons sit near sprites (`left: 18%`, `right: 18%`)
- Main dialogue continues in CENTER (unchanged)

**CSS Structure:**
```css
.stanza-ask-button-apsara {
  position: fixed;
  left: 18%;
  bottom: 350px;  /* Near sprite level */
  opacity: 0;
  pointer-events: none;
  transition: all 0.3s ease;
}

.stanza-ask-button-apsara.active {
  opacity: 1;
  pointer-events: auto;
}

.stanza-ask-button-gandharva {
  position: fixed;
  right: 18%;
  bottom: 350px;
  opacity: 0;
  pointer-events: none;
  transition: all 0.3s ease;
}

.stanza-ask-button-gandharva.active {
  opacity: 1;
  pointer-events: auto;
}
```

**Visual Layout:**
```
┌──────────────────────────────────────────────┐
│                                              │
│    Apsara       [Scene/Background]   Gandharva
│     Sprite                              Sprite
│     ❤️ ASK        ↑                    ASK 🎼
│   Stanza        Dialogue              Stanza
│                  Box                         
│              (Center Unchanged)             
│                                              │
└──────────────────────────────────────────────┘
```

---

## 🎮 INTERACTION FLOW

### Main Dialogue Flow (CENTER - UNCHANGED)
1. Hymn scene loads
2. Main dialogue plays in center
3. Pacing follows conversation
4. User progresses through main story

### Stanza Flow (SIDE BUTTONS - NEW)
1. During/after main dialogue, optional stanzas are flagged
2. LEFT button "❤️ Ask Apsara" appears IF current stanza is Apsara-side
3. RIGHT button "🎼 Ask Gandharva" appears IF current stanza is Gandharva-side
4. Player can:
   - **Click button** → See stanza + character's explanation → Optional reward/insight
   - **Ignore button** → Continue main dialogue flow (fully skippable)
5. Some "MAIN stanzas" unlock special info/rewards when completed
6. Optional stanzas are extra content (no unlock penalty)

---

## 📊 STANZA CLASSIFICATION (Per Hymn)

### Example Hymn Structure (8 stanzas):
```
Stanza 1 (Apsara) [MAIN]    ← Unlock: Core insight about hymn
Stanza 2 (Gandharva) [OPT]  ← Skip ok, no penalty
Stanza 3 (Apsara) [OPT]     ← Skip ok, no penalty
Stanza 4 (Gandharva) [MAIN] ← Unlock: Special reward/knowledge
Stanza 5 (Apsara) [OPT]     ← Skip ok, no penalty
Stanza 6 (Gandharva) [OPT]  ← Skip ok
Stanza 7 (Apsara) [OPT]     ← Skip ok
Stanza 8 (Gandharva) [OPT]  ← Skip ok
```

**Data Structure in code:**
```javascript
{
  hymn_id: "1.1",
  main_dialogue: [...],  // Center pacing (unchanged)
  stanzas: [
    {
      id: 1,
      character: "Apsara",
      type: "MAIN",  // Unlock core insight
      sanskrit: "...",
      english: "...",
      explanation: "..."
    },
    {
      id: 2,
      character: "Gandharva",
      type: "OPTIONAL",  // Skippable
      sanskrit: "...",
      english: "...",
      explanation: "..."
    },
    // ... more stanzas
  ]
}
```

---

## 🎁 UNLOCKABLE REWARDS (Main Stanzas Only)

When player completes a MAIN stanza by clicking side button:

1. **Core Insight** - Deep understanding of hymn theme
2. **Character Relationship** - Build grace with Apsara or wisdom with Gandharva
3. **Special Info** - Hidden knowledge/lore unlock
4. **Aesthetic Reward** - Void mode effects, visual flourish
5. **Archive Entry** - Verse added to "Veda Log"

Optional stanzas don't require completion for progression.

---

## 🔄 INTEGRATION WITH EXISTING SYSTEMS

### CENTER (Unchanged):
- Main dialogue box
- Character conversation pacing
- Choice system (for dialogue, not stanzas)
- Progression gates

### SIDES (New Stanza Layer):
- Left/Right ask buttons
- Stanza display (in void docked area)
- Character explanation
- Rewards/insights on completion
- NO impact on main story pacing

---

## 📋 IMPLEMENTATION CHECKLIST (When Approved)

### Phase 1: Button Markup & Styling
- [ ] Add `.stanza-ask-button-apsara` and `.gandharva` CSS
- [ ] Create button HTML elements (initially hidden)
- [ ] Set positioning near sprite tiers

### Phase 2: Stanza Data Structure
- [ ] Update hymn data to include stanza arrays
- [ ] Add `type: "MAIN"` or `"OPTIONAL"` flag
- [ ] Add character assignment per stanza

### Phase 3: Button Trigger Logic
- [ ] When stanza available → Show corresponding side button
- [ ] When player clicks → Display stanza + explanation
- [ ] Track main stanza completion → Award unlock
- [ ] Allow skipping optional stanzas

### Phase 4: Integration
- [ ] Add to mandala1.js hymn scenes
- [ ] Connect button clicks to void mode display
- [ ] Add reward popups
- [ ] Archive logging

---

## ✅ STATUS: PLAN COMPLETE & APPROVED

This plan now reflects:
- ✅ Stanza-ONLY changes (dialogue stays central)
- ✅ Optional/skippable stanzas (unless MAIN type)
- ✅ Character-side buttons (not center)
- ✅ Special unlocks for main stanzas
- ✅ Separate from pacing/conversation flow

**Ready to implement when you confirm these details are correct.**
