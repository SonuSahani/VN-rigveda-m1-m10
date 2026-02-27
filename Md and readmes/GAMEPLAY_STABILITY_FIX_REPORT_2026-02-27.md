# Gameplay Stability Fix Report (February 27, 2026)

## Scope
This report documents the gameplay flow, timing, input, and system-link fixes applied to improve smoothness and reduce bugs in dialogue progression, choices, transitions, and chronology.

## High-Level Outcome
- Dialogue progression now avoids stale/overlapping line renders when scene changes happen inside step actions.
- Choice menus are now protected against rapid double-click and race conditions.
- Ask/option menu flicker behavior was reduced by removing forced auto-return timing.
- Back/Next controls now use safer gating to prevent duplicate advancement.
- Codex writes are now consistent across mandala modules (no mixed store keys).
- Stanza side-button timing is now guarded to show only for active hymn/menu state.
- Background transition timing now prevents overlapping switch timers.

## Files Changed
- `game.js`
- `mandala1.js`
- `mandala2.js`
- `mandala3.js`
- `mandala4.js`
- `mandala5.js`
- `mandala6.js`
- `mandala7.js`
- `mandala8.js`
- `mandala9.js`
- `mandala10.js`
- `stanza_system.js`
- `SCENE_MODIFICATION_EXAMPLES.js` (earlier syntax stabilization)

## Added
### Engine Safety
- Added `syncCodexStore()` in `game.js` to unify `state.codex` and legacy `state.codexEntries`.
- Added `sceneExecutionToken` and stale-step guards in `runStep(...)` to abort old scene rendering after a scene transition.
- Added stronger `nextBtn` gating (`disabled` + state checks) to prevent rapid multi-fire.

### Input/Choice Guards
- Added global click-guard for `.choice` and `.genshin-option` to block accidental double trigger.
- Added `genshinChoiceLocked` to ensure one menu option executes once per click cycle.

### Timing/Flow Guards
- Added guarded stanza scheduling in `mandala1.js` (`scheduleM1StanzaButtons(...)`) so side buttons only appear for current active hymn and visible menu.
- Added background switch timer cancellation (`bgSwitchTimer`) to avoid overlapping transition timers.

## Changed
### Dialogue / Scene Logic
- `runStep(...)` now checks if `step.action` changed scene/step/array before rendering text and speaker.
- Skip flow now avoids rendering stale step text if action changed scene during skip interval.
- Load/slot-load now resumes exact saved `state.step` instead of restarting at scene start.

### Back/Keyboard Handling
- Protected history-based back handler from being overwritten by later fallback back handler.
- Prevented duplicate Space/Enter advancement from two keyboard listeners.

### Codex Linking
- Updated all mandala codex writes from:
  - `window.state.codexEntries[id] = ...`
  - to `window.state.codex[id] = ...`
- Codex panel render now syncs storage before drawing.

### Stanza System Integration
- Prevented unconditional override of global `spawnParticles` and `floatAffinity` by stanza system.
- Exported stanza-specific aliases:
  - `window.spawnStanzaParticles`
  - `window.floatStanzaAffinity`

## Removed or Disabled Behavior
- Removed the automatic 500ms Ask-menu return timer in Genshin-style menu callback path.
  - This timer was causing option panels to appear/disappear too quickly and could interfere with manual flow.
- Disabled second-handler Space/Enter path in global keyboard controls to avoid duplicate `next` trigger.

## Bug Fix Mapping to Reported Problems
### "Need to click next again / dialogue not changing smoothly"
- Fixed by stale-step guard + Next gating + duplicate keyboard handling cleanup.

### "Options come and go too fast"
- Fixed by removing forced 500ms auto-return and adding choice click locks.

### "Rough transition / rough timing"
- Improved with BG switch timer cancellation and scene token flow control.

### "System links not aligned / chronology issues"
- Improved by exact-step load/slot-load resume and consistent codex storage path across modules.

## Verification
- Syntax check completed across all JavaScript files:
  - `node --check` on all `.js` files
  - Result: `ALL_JS_SYNTAX_OK`

## Notes
- No files were deleted.
- One new report file was added (this document).
- Full runtime UX validation still requires in-browser playthrough across:
  - Mandala scene progression
  - Choice-heavy hymns
  - Stanza side-button interactions
  - Auto/Skip toggles and keyboard navigation
