/**
 * EXAMPLE: How to integrate VN mini-games into dialogue
 * 
 * Instead of standalone games, mini-games happen WITHIN scenes
 * with character dialogue before/during/after
 */

// EXAMPLE FOR mandala1.js - Fire Kindling at Hymn 1.1
const mandala1_hymn1_1_WITH_MINIGAME = [
    // SETUP DIALOGUE
    {
        who: 'Narrator',
        text: 'You stand before the sacred altar. The fire sticks rest in your hands, waiting.',
        action: () => {
            switchBG(bgIgnite);
            setSpriteEmotion('apsara', 'reverent');
            setSpriteEmotion('gandharva', 'serious');
        }
    },
    {
        who: 'Apsara',
        text: 'The first hymn of the Rigveda calls to Agni. But fire does not come by words alone—it must be kindled.',
        action: () => setSpriteEmotion('apsara', 'teaching')
    },
    {
        who: 'Gandharva',
        text: 'Strike the sticks in rhythm. Ṛta—cosmic order—demands precision. Too fast, and the spark dies. Too slow, and the moment passes.',
        action: () => setSpriteEmotion('gandharva', 'explaining')
    },
    {
        who: 'You',
        text: '(I take a breath and prepare...)',
        action: () => {
            // CHARACTER DIALOGUE FADES
            // MINI-GAME STARTS
            VNMiniGames.fireKindling.start();

            // Set callback for when game ends
            window.continueAfterMinigame = () => {
                // Check result
                if (window.fireKindlingResult === 'perfect') {
                    enterScene('mandala1_hymn1_1_perfect');
                } else {
                    enterScene('mandala1_hymn1_1_attempted');
                }
            };
        }
    }
];

// SUCCESS PATH
const mandala1_hymn1_1_perfect = [
    {
        who: 'Narrator',
        text: 'The rhythm is flawless. Spark catches. Flame rises. Agni awakens.',
        action: () => {
            switchBG(bgAgni);
            playSound('success');
        }
    },
    {
        who: 'Apsara',
        text: 'Beautiful! The fire recognizes your offering. Look how it dances...',
        action: () => setSpriteEmotion('apsara', 'happy')
    },
    {
        who: 'Gandharva',
        text: 'You maintained Ṛta perfectly. This is how the first seers must have called the flame.',
        action: () => setSpriteEmotion('gandharva', 'approving')
    },
    {
        who: 'Narrator',
        text: 'Agním īḷe puróhitam yajñásya dévam ṛtvíjam...\n\n"I praise Agni, placed in front, the god of sacrifice, the priest..."',
        action: () => updateHymnInfo('1.1', 'Agním īḷe puróhitam')
    },
    // Continue to next hymn...
];

// ATTEMPTED PATH
const mandala1_hymn1_1_attempted = [
    {
        who: 'Narrator',
        text: 'The rhythm wavers. The spark is weak, but it catches. Agni flickers into being.',
        action: () => {
            switchBG(bgAgni);
        }
    },
    {
        who: 'Apsara',
        text: 'The fire came... though it seemed reluctant. Perhaps with practice?',
        action: () => setSpriteEmotion('apsara', 'thoughtful')
    },
    {
        who: 'Gandharva',
        text: 'Ṛta was maintained, barely. Fire is forgiving—today. Learn from this.',
        action: () => setSpriteEmotion('gandharva', 'serious')
    },
    {
        who: 'Narrator',
        text: 'Agním īḷe puróhitam...\n\nThe hymn begins, even if the kindling was not perfect.',
        action: () => updateHymnInfo('1.1', 'Agním īḷe puróhitam')
    }
    // Continue...
];

// ==========================================
// SIMPLER EXAMPLE: Choice-based mini-game
// ==========================================

const mandala3_hymn3_62_GAYATRI_CHOICE = [
    {
        who: 'Gandharva',
        text: 'This is the Gāyatrī—the most sacred mantra. Can you recite the opening words?',
        action: () => {
            // Show VN choice screen
            showChoiceScreen('Recite the Gāyatrī Mantra', [
                {
                    text: 'OṂ BHŪR BHUVAḤ SVAḤ TAT SAVITUR VAREṆYAM...',
                    action: () => {
                        state.unity += 15;
                        enterScene('mandala3_hymn3_62_correct');
                    }
                },
                {
                    text: 'TAT SAVITUR VAREṆYAM BHŪR BHUVAḤ SVAḤ...',
                    action: () => {
                        state.unity += 5;
                        enterScene('mandala3_hymn3_62_wrong_order');
                    }
                },
                {
                    text: '...I don\'t remember.',
                    action: () => {
                        enterScene('mandala3_hymn3_62_forgotten');
                    }
                }
            ]);
        }
    }
];

const mandala3_hymn3_62_correct = [
    {
        who: 'Apsara',
        text: 'Perfect! The words flow like light itself!',
        action: () => setSpriteEmotion('apsara', 'happy')
    },
    {
        who: 'Gandharva',
        text: 'You know the Gāyatrī. Millions have recited these words for thousands of years.',
        action: () => {
            switchBG(bgGoldenHorizonHalo);
            playSound('success');
        }
    }
    // Continue...
];

// This is what makes it feel like a VN, not a web game!
console.log('✅ VN Mini-Game Integration Examples');
