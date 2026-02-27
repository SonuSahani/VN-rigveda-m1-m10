/* ========================================
   SCENE MODIFICATION EXAMPLES
   Hymns 1-10 - Exact Code to Add
   ======================================== */

// NOTE: These are the ACTUAL scene modifications needed in mandala1.js
// Replace the existing scene definitions with these updated versions

// ============================================
// HYMN 1.1 - AGNI
// ============================================

const SCENE_MODIFICATION_EXAMPLES = {

mandala1_hymn1_1: [
	// Original dialogue + stanza tracking
	{ who: 'Apsara', text: '"We begin with the first hymn, the spark that ignites all others. Agni, the divine priest."', action: () => { 
		switchBG(bgAgni); 
		switchSprite('apsara', apsaraTeachingPose); 
		setSpriteEmotion(apsaraTeachingPose, 'serious'); 
		state.currentHymn = '1.1'; 
		updateHymnInfo();
	} },
	
	{ who: 'Gandharva', text: '"`Agnim īḷe purohitam...` I praise Agni, the chosen priest, the minister of sacrifice."', action: () => { 
		switchSprite('gandharva', gandharvaExplainingPose); 
		setSpriteEmotion(gandharvaExplainingPose, 'thoughtful');
		// ADDED: Allow user to ask about stanza 1 (Apsara side)
		window.currentStanzaHymn = '1.1';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.1', 'Apsara');
	} },
	
	{ who: 'You', text: '"What makes Agni the chosen priest?"', action: () => { } },
	
	{ who: 'Apsara', text: '"He is the herald between worlds — the carrier of offerings. Without him, no prayer reaches the gods."', action: () => { 
		hideStanzaButtons();
		// ADDED: Reveal stanza 2 (Gandharva side)
		window.currentStanzaIndex = 1;
		showStanzaButton('1.1', 'Gandharva');
	} },
	
	{ who: 'Gandharva', text: '"He transforms the material into the spiritual. The physical offering becomes divine food."', action: () => { } },
	
	{ who: 'Apsara', text: '"Do you feel his warmth?"', action: () => { 
		switchSprite('apsara', apsaraBlessingPeace); 
		setSpriteEmotion(apsaraBlessingPeace, 'happy');
		hideStanzaButtons();
		// Stanza section complete, proceed to choice
		showHymnChoice('1.1');
	} }
],


// ============================================
// HYMN 1.2 - VAYU
// ============================================

mandala1_hymn1_2: [
	{ who: 'Apsara', text: '"Now the wind stirs — Vayu, bearer of breath and prayer."', action: () => { 
		switchBG(bgSkyOfWinds); 
		switchSprite('apsara', apsaraListeningSerene); 
		setSpriteEmotion(apsaraListeningSerene, 'thoughtful'); 
		state.currentHymn = '1.2'; 
		updateHymnInfo();
	} },
	
	{ who: 'Gandharva', text: '"`Vāyoṃ śūcīnā śucayo na ā gahi...` Come, Vayu, pure one, to our praise."', action: () => { 
		switchSprite('gandharva', gandharvaExplainingPose); 
		setSpriteEmotion(gandharvaExplainingPose, 'serious');
		// ADDED: Vayu stanza 1 (Apsara)
		window.currentStanzaHymn = '1.2';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.2', 'Apsara');
	} },
	
	{ who: 'You', text: '"Wind carries prayer?"', action: () => { } },
	
	{ who: 'Apsara', text: '"Yes. The air carries the offering upward. Breath, speech, and wind are one."', action: () => { 
		hideStanzaButtons();
		window.currentStanzaIndex = 1;
		showStanzaButton('1.2', 'Gandharva');
	} },
	
	{ who: 'Gandharva', text: '"In this verse, purity meets speed. What stirs in you — the rush of wind or the calm it brings?"', action: () => { 
		switchSprite('apsara', apsaraGuidingGlow); 
		setSpriteEmotion(apsaraGuidingGlow, 'happy');
		hideStanzaButtons();
		showHymnChoice('1.2');
	} }
],


// ============================================
// HYMN 1.3 - ASVINS
// ============================================

mandala1_hymn1_3: [
	{ who: 'Gandharva', text: '"The twins arrive — Aśvins, healers on golden chariots."', action: () => { 
		switchBG(bgRiverOfDeities); 
		switchSprite('gandharva', gandharvaContemplativeCalm); 
		setSpriteEmotion(gandharvaContemplativeCalm, 'thoughtful'); 
		state.currentHymn = '1.3'; 
		updateHymnInfo();
	} },
	
	{ who: 'You', text: '"Why twins?"', action: () => { 
		// ADDED: Asvins stanza 1 (Gandharva)
		window.currentStanzaHymn = '1.3';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.3', 'Gandharva');
	} },
	
	{ who: 'Apsara', text: '"They represent duality in healing — body and spirit, night and dawn. \'Aśvinā vājinīvasū... ye Aśvins, rich in horses, come to us.\'"', action: () => { 
		switchSprite('apsara', apsaraBlessingPeace); 
		setSpriteEmotion(apsaraBlessingPeace, 'serious');
		hideStanzaButtons();
		window.currentStanzaIndex = 1;
		showStanzaButton('1.3', 'Apsara');
	} },
	
	{ who: 'Gandharva', text: '"They mend what is broken. One wound, two hands. How do you call upon them?"', action: () => { 
		switchSprite('gandharva', gandharvaTeachingGesture); 
		setSpriteEmotion(gandharvaTeachingGesture, 'happy');
		hideStanzaButtons();
		showAsvinsChoice('1.3');
	} }
],


// ============================================
// HYMN 1.4 - INDRA (FAIR FORMS)
// ============================================

mandala1_hymn1_4: [
	{ who: 'Gandharva', text: '"Now we call upon Indra — the maker of fair forms, the helper in our daily battles."', action: () => { 
		switchBG(bgIndraThunder1); 
		switchSprite('gandharva', gandharvaExplainingPose); 
		setSpriteEmotion(gandharvaExplainingPose, 'thoughtful'); 
		state.currentHymn = '1.4'; 
		updateHymnInfo();
	} },
	
	{ who: 'Apsara', text: '"`Surūpakṛtnum ūtaye...` We call the doer of fair deeds for our assistance, as one calls a cow for milk."', action: () => { 
		switchSprite('apsara', apsaraTeachingPose); 
		setSpriteEmotion(apsaraTeachingPose, 'serious');
		// ADDED: Indra 1.4 stanza 1 (Apsara)
		window.currentStanzaHymn = '1.4';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.4', 'Apsara');
	} },
	
	{ who: 'Gandharva', text: '"He provides the nourishment of strength. What support do you seek?"', action: () => { 
		switchSprite('gandharva', gandharvaTeachingGesture); 
		setSpriteEmotion(gandharvaTeachingGesture, 'happy');
		hideStanzaButtons();
		showIndraChoice('1.4');
	} }
],


// ============================================
// HYMN 1.5 - INDRA (SOMA DRINKER)
// ============================================

mandala1_hymn1_5: [
	{ who: 'Apsara', text: '"Indra, the Soma-drinker, arrives to partake in the offering."', action: () => { 
		switchBG(bgIndraThunder1); 
		setSpriteEmotion(apsara, 'thoughtful'); 
		state.currentHymn = '1.5'; 
		updateHymnInfo();
	} },
	
	{ who: 'Gandharva', text: '"`Ā tvetā ni ṣīdatendra...` Come, O Indra, and sit with us. The chants strengthen you."', action: () => { 
		setSpriteEmotion(gandharva, 'serious');
		// ADDED: Indra 1.5 stanza 1 (Gandharva)
		window.currentStanzaHymn = '1.5';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.5', 'Gandharva');
	} },
	
	{ who: 'Apsara', text: '"We offer our best to the highest power. What do you offer?"', action: () => { 
		setSpriteEmotion(apsara, 'happy');
		hideStanzaButtons();
		showIndraChoice('1.5');
	} }
],


// ============================================
// HYMN 1.6 - INDRA (CHARIOTEER)
// ============================================

mandala1_hymn1_6: [
	{ who: 'Gandharva', text: '"Indra of the yoked steeds — ready for the journey, ready for the fight."', action: () => { 
		switchBG(bgIndraThunder1); 
		setSpriteEmotion(gandharva, 'thoughtful'); 
		state.currentHymn = '1.6'; 
		updateHymnInfo();
	} },
	
	{ who: 'Apsara', text: '"They harness his reddish horses, the sun-bright coursers. He brings light to the darkness."', action: () => { 
		setSpriteEmotion(apsara, 'serious');
		// ADDED: Indra 1.6 stanza 1 (Apsara)
		window.currentStanzaHymn = '1.6';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.6', 'Apsara');
	} },
	
	{ who: 'Gandharva', text: '"Mobility and power combined. Where will your chariot take you?"', action: () => { 
		setSpriteEmotion(gandharva, 'happy');
		hideStanzaButtons();
		showIndraChoice('1.6');
	} }
],


// ============================================
// HYMN 1.7 - INDRA (THUNDER-ARMED)
// ============================================

mandala1_hymn1_7: [
	{ who: 'Apsara', text: '"Indra the thunder-armed — whom the singers praise aloud."', action: () => { 
		switchBG(bgIndraThunder1); 
		setSpriteEmotion(apsara, 'thoughtful'); 
		state.currentHymn = '1.7'; 
		updateHymnInfo();
	} },
	
	{ who: 'Gandharva', text: '"He is the one who bursts the mountain for the kine, who raises the sun in the sky."', action: () => { 
		setSpriteEmotion(gandharva, 'serious');
		// ADDED: Indra 1.7 stanza 1 (Gandharva)
		window.currentStanzaHymn = '1.7';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.7', 'Gandharva');
	} },
	
	{ who: 'Apsara', text: '"He breaks open the enclosures. What walls need breaking in your life?"', action: () => { 
		setSpriteEmotion(apsara, 'happy');
		hideStanzaButtons();
		showIndraChoice('1.7');
	} }
],


// ============================================
// HYMN 1.8 - INDRA (WEALTH-BRINGER)
// ============================================

mandala1_hymn1_8: [
	{ who: 'Gandharva', text: '"Indra the victor — bringer of wealth that gives delight."', action: () => { 
		switchBG(bgIndraThunder1); 
		setSpriteEmotion(gandharva, 'thoughtful'); 
		state.currentHymn = '1.8'; 
		updateHymnInfo();
	} },
	
	{ who: 'Apsara', text: '"Mighty is Indra, supreme. His power fulfills our wishes like a ripe branch bearing fruit."', action: () => { 
		setSpriteEmotion(apsara, 'serious');
		// ADDED: Indra 1.8 stanza 1 (Apsara)
		window.currentStanzaHymn = '1.8';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.8', 'Apsara');
	} },
	
	{ who: 'Gandharva', text: '"Victory brings abundance. What fruits do you seek?"', action: () => { 
		setSpriteEmotion(gandharva, 'happy');
		hideStanzaButtons();
		showIndraChoice('1.8');
	} }
],


// ============================================
// HYMN 1.9 - INDRA (SOMA FEAST)
// ============================================

mandala1_hymn1_9: [
	{ who: 'Apsara', text: '"Indra, come to the Soma feast! Delight in the offering."', action: () => { 
		switchBG(bgIndraThunder1); 
		setSpriteEmotion(apsara, 'thoughtful'); 
		state.currentHymn = '1.9'; 
		updateHymnInfo();
	} },
	
	{ who: 'Gandharva', text: '"Our songs have outpoured themselves to him. He is the vast ocean that accepts all rivers."', action: () => { 
		setSpriteEmotion(gandharva, 'serious');
		// ADDED: Indra 1.9 stanza 1 (Gandharva)
		window.currentStanzaHymn = '1.9';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.9', 'Gandharva');
	} },
	
	{ who: 'Apsara', text: '"The divine listens. What message do your songs carry?"', action: () => { 
		setSpriteEmotion(apsara, 'happy');
		hideStanzaButtons();
		showIndraChoice('1.9');
	} }
],


// ============================================
// HYMN 1.10 - INDRA (PILLAR & POLE)
// ============================================

mandala1_hymn1_10: [
	{ who: 'Gandharva', text: '"Indra the Pillar — raised on high by the singers."', action: () => { 
		switchBG(bgIndraThunder1); 
		setSpriteEmotion(gandharva, 'thoughtful'); 
		state.currentHymn = '1.10'; 
		updateHymnInfo();
	} },
	
	{ who: 'Apsara', text: '"As he climbed from ridge to ridge, he observed the task. He hears our cry in the battle."', action: () => { 
		setSpriteEmotion(apsara, 'serious');
		// ADDED: Indra 1.10 stanza 1 (Apsara)
		window.currentStanzaHymn = '1.10';
		window.currentStanzaIndex = 0;
		showStanzaButton('1.10', 'Apsara');
	} },
	
	{ who: 'Gandharva', text: '"He supports the cosmos. What do you support?"', action: () => { 
		setSpriteEmotion(gandharva, 'happy');
		hideStanzaButtons();
		showIndraChoice('1.10');
	} }
],

};


/* =====================================
   HELPER FUNCTIONS TO ADD TO mandala1.js
   =================================== */

// Show both sides (Apsara + Gandharva) at once
function showBothStanzas(hymnId, index1, index2) {
	// Show Apsara button (left)
	window.currentStanzaHymn = hymnId;
	window.currentStanzaIndex = index1;
	showStanzaButton(hymnId, 'Apsara');
	
	// Also show Gandharva button (right) if different
	// Note: Currently buttons shown one at a time
	// To show both simultaneously, modify CSS to allow both .active at once
}

// Hide all stanza buttons
function hideStanzaButtons() {
	window.hideStanzaButtons && window.hideStanzaButtons();
}

// Show specific character's stanza button
function showStanzaButton(hymnId, character) {
	window.showStanzaButton && window.showStanzaButton(hymnId, character);
}

// Display stanza content when button clicked
function displayStanza(hymnId, index, character) {
	window.displayStanza && window.displayStanza(hymnId, index, character);
}


/* =====================================
   INSTRUCTIONS FOR FULL INTEGRATION
   =================================== */

/*
1. Find this section in mandala1.js (~line 604):
   mandala1_hymn1_1: [
   ... existing dialogue ...
   ],

2. REPLACE the entire hymn scene with the updated version above
   (Yes, the entire array from { who: 'Apsara'... to last }]

3. Do this for each hymn 1.1 through 1.10

4. Make sure these global functions are called BEFORE the scenes:
   - showStanzaButton(hymnId, character)
   - hideStanzaButtons()
   - displayStanza(hymnId, index, character)

5. Test: Run game, open Hymn 1.1, see if side buttons appear

6. When buttons appear and you click them:
   - Stanza display panel should show
   - Sanskrit + translation should display
   - Character explanation should show
   - Stats should increment if MAIN stanza

Key patterns:
- window.currentStanzaHymn = '1.X'  // Set active hymn
- window.currentStanzaIndex = N      // Set stanza number (0-3)
- showStanzaButton('1.X', character) // Show button
- hideStanzaButtons()                 // Hide all buttons
*/
