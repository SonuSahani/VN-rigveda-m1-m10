/* ========================================
   STANZA SYSTEM - HYMNS 1-10 IMPLEMENTATION
   Character-Side Ask Buttons + Stanza Display
   ======================================== */

// --- Stanza Data for Hymns 1-10 ---
const stanzaData = {
	'1.1': {
		deity: 'Agni',
		hymnTitle: 'Agni - The Sacred Fire',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'अग्निं वीळे पुरोहितं',
				english: 'I Laud Agni, the chosen Priest, God, minister of sacrifice',
				translation: 'I Laud Agni, the chosen Priest, God, minister of sacrifice, The hotar, lavishest of wealth.',
				apsaraExplanation: 'Agni stands at the threshold between worlds. He is the priest who speaks for all beings, the voice that carries prayers to the divine. When we praise him, we honor the sacred fire within all transformation.',
				gandharvaExplanation: 'The hotar is the RIG Vedic priest formula. Agni is lavish—he gives abundantly. This opening stanza establishes the covenant: we feed the fire with praise, and the fire carries our offerings upward.'
			},
			{
				id: 2,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'अघायते अग्निरर्चनीयः',
				english: 'Worthy is Agni to be praised by living as by ancient seers',
				translation: 'Worthy is Agni to be praised by living as by ancient seers. He shall bring hitherward the Gods.',
				apsaraExplanation: 'The ancient seers knew what modern hearts sometimes forget—that Agni is eternally worthy. Not for what we can gain, but for what he is. He brings the gods to our hearth as guests.',
				gandharvaExplanation: 'Continuity across time: ancient seers and living beings offer the same praise. The gods themselves are drawn by Agni. He is the magnetic center of the ritual.'
			},
			{
				id: 3,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'अग्निना वयं राधसस्पतिम्',
				english: 'Through Agni man obtaineth wealth, yea, plenty waxing day by day',
				translation: 'Through Agni man obtaineth wealth, yea, plenty waxing day by day, Most rich in heroes, glorious.',
				apsaraExplanation: 'Abundance flows through the sacred fire. This is not greed, but the natural consequence of alignment with the divine. A life that honors the sacred is rich in all true wealth—courage, wisdom, love.',
				gandharvaExplanation: 'Agni as the principle of increase. Wealth that waxes daily suggests exponential growth, the power of compound offering. Heroes are produced in the heat of transformation.'
			},
			{
				id: 4,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'यत्ते सोमो अमर्त्यस्य',
				english: 'Agni, the perfect sacrifice which thou encompassest about Verily goeth to the Gods',
				translation: 'Agni, the perfect sacrifice which thou encompassest about Verily goeth to the Gods.',
				apsaraExplanation: 'Agni is the ultimate transformer. He does not allow imperfection to reach the divine—he refines, purifies, and only lets the sacred ascend. Through him, our flawed offerings become perfect.',
				gandharvaExplanation: 'The architecture of ritual: Agni encompasses the offering (agnau) and ensures its ascension. This is the mechanics of transformation at the cosmic level.'
			}
		]
	},

	'1.2': {
		deity: 'Vayu',
		hymnTitle: 'Vayu - The Wind',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'वायो श्रिया सुदूषे',
				english: 'Beautiful Vayu, come, for thee these Soma drops have been prepared',
				translation: 'Beautiful Vayu, come, for thee these Soma drops have been prepared: Drink of them, hearken to our call.',
				apsaraExplanation: 'Vayu is motion itself—the wind that carries breath and prayer. We prepare the sacred drink not to seduce him, but to honor the breath that animates all life. He is always moving, but we invite him to pause and receive.',
				gandharvaExplanation: 'Soma connects to Vayu as the rarefied essence meets the medium of air. Without wind, no scent of offering rises. The preparedness here is ritual readiness—everything arranged for reception.'
			},
			{
				id: 2,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'वायो दिव शूचयो न इह',
				english: 'Knowing the days, with Soma juice poured forth, the singers glorify Thee',
				translation: 'Knowing the days, with Soma juice poured forth, the singers glorify Thee, Vayu, with their hymns of praise.',
				apsaraExplanation: 'The singers know the rhythm of days because they have attunement with Vayu. To know time is to move with the wind—not against it. Praise is the language of alignment.',
				gandharvaExplanation: 'The singers as time-keepers: they understand the cyclical nature because Vayu carries them through each day. Generational continuity in the act of pouring and praising.'
			},
			{
				id: 3,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'तवा श्रिया सविता',
				english: 'Vayu, thy penetrating stream goes forth unto the worshipper',
				translation: 'Vayu, thy penetrating stream goes forth unto the worshipper, Far-spreading for the Soma draught.',
				apsaraExplanation: 'Vayu penetrates everything—he cannot be stopped or hidden. The wind reaches the sincere seeker, going far to find those who truly call. His stream is constant and generous.',
				gandharvaExplanation: 'The mechanics of transmission: Vayu as the vehicle for the ritual\'s essence. What goes forth from the fire is carried by the wind to reach the divine and the devotee simultaneously.'
			},
			{
				id: 4,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'इमे सोमास्वा पातयो',
				english: 'These, Indra-Vayu, have been shed for our offered dainties\' sake',
				translation: 'These, Indra-Vayu, have been shed; come for our offered dainties\' sake: The drops are yearning for you both.',
				apsaraExplanation: 'Indra and Vayu together represent power and motion, will and breath. The drops themselves yearn—they have agency in being offered, they wish to be received and transformed.',
				gandharvaExplanation: 'The pairing instructs: might and movement, force and conduct. Together they represent the complete dynamism of the cosmos. The yearning of the drops is poetic compression of ritual intention.'
			}
		]
	},

	'1.3': {
		deity: 'Asvins',
		hymnTitle: 'Asvins - The Divine Healers',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'ये अश्विना रथंवहः',
				english: 'Ye Asvins, rich in treasure, Lords of splendour, having nimble hands',
				translation: 'Ye Asvins, rich in treasure, Lords of splendour, having nimble hands, Accept the sacrificial food.',
				apsaraExplanation: 'The Asvins are the healers, always arriving precisely when needed. Their hands are swift and skillful—they work at the liminal times, dawn and dusk, when worlds touch.',
				gandharvaExplanation: 'Duality in unity: two beings, one purpose. Their nimbleness suggests agility in diagnosis and cure. They are rich not just in material means but in the treasury of healing knowledge.'
			},
			{
				id: 2,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'ये अश्विना वाजिना',
				english: 'Ye Asvins, rich in wondrous deeds, ye heroes worthy of our praise',
				translation: 'Ye Asvins, rich in wondrous deeds, ye heroes worthy of our praise, Accept our songs with mighty thought.',
				apsaraExplanation: 'Their deeds are wondrous because they accomplish what seems impossible—restoring the blind, reviving the drowned, healing the incurable. Their might lies in compassion.',
				gandharvaExplanation: 'Sound and action unite: the mighty thought embedded in song gives substance to the prayer. Wondrous deeds without witness are incomplete; our praise completes the circuit.'
			},
			{
				id: 3,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'निषत्या वर्षणीष',
				english: 'Nisatyas, wonder-workers, yours are these libations with clipt grass',
				translation: 'Nisatyas, wonder-workers, yours are these libations with clipt grass: Come ye whose paths are red with flame.',
				apsaraExplanation: 'Nisatyas means "not sitting still"—always moving, always helping. The red flame of their path suggests the fire of action, the heat of healing effort.',
				gandharvaExplanation: 'The grass clipped fresh for each sacrifice: everything prepared anew, as if for the first time. This speaks to the perpetual renewal of the healing offering.'
			},
			{
				id: 4,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'ओ इन्द्र मरुतां',
				english: 'O Indra marvellously bright, come, these libations long for thee',
				translation: 'O Indra marvellously bright, come, these libations long for thee, Thus by fine fingers purified.',
				apsaraExplanation: 'Even here, in the hymn to the Asvins, Indra appears—reminding us that all gods are interconnected. The longing itself is the prayer, made pure by devoted hands.',
				gandharvaExplanation: 'Marvellous brightness (Endra haryatam) contrasts with the Asvins\' healing shade. Together they suggest that light and healing go hand in hand, complementary aspects of divine manifestation.'
			}
		]
	},

	'1.4': {
		deity: 'Indra',
		hymnTitle: 'Indra - The Thunderer',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'सुरूपकृत्नुमूतये',
				english: 'As a good cow to him who milks, we call the doer of fair deeds',
				translation: 'As a good cow to him who milks, we call the doer of fair deeds, To our assistance day by day.',
				apsaraExplanation: 'The image is intimate and alive: a farmer calling his cow, the relationship of simple mutual benefit. Indra is not distant but as near as sustenance, called upon with familiarity and need.',
				gandharvaExplanation: 'Indra as helper (ut-aye) in daily struggles. Fair deeds (surupa) suggests both beauty and rightness. The cow gives milk willingly—suggesting that Indra too is naturally generous.'
			},
			{
				id: 2,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'आ त्वा निषीदतेन्द्र',
				english: 'Come thou to our libations, drink of Soma with the Soma-drinker thou',
				translation: 'Come thou to our libations, drink of Soma; Soma-drinker thou! The rich One\'s rapture giveth kine.',
				apsaraExplanation: 'Indra and Soma are inseparable—the god of power and the drink of inspiration must unite. In their union, generosity overflows to us.',
				gandharvaExplanation: 'Soma as the medium of enhancement: it makes Indra rapturous, which makes him generous. The drink is not for intoxication but for opening the heart of the divine.'
			},
			{
				id: 3,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'तवा श्रद्धा उत्तमा',
				english: 'So may we be acquainted with thine innermost benevolence',
				translation: 'So may we be acquainted with thine innermost benevolence: Neglect us not, come hitherward.',
				apsaraExplanation: 'We ask not for power but for knowledge of his kindness. To be known by Indra is to dwell in the shelter of strength. To be acquainted with his innermost being is to trust completely.',
				gandharvaExplanation: 'The prayer is for intimacy rather than distance, for recognition rather than command. We do not seek to control Indra but to be seen by him, not neglected.'
			},
			{
				id: 4,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'आ त्वा संयति प्रश्नः',
				english: 'Go to the wise unconquered One, the doer of mighty deeds',
				translation: 'Go to the wise unconquered One, ask thou of Indra, skilled in song, Him who is better than thy friends.',
				apsaraExplanation: 'Indra is unconquered because he is beyond all limitation. Yet paradoxically, he is wise—his power is guided by knowledge, not blind force.',
				gandharvaExplanation: 'The Indra of this verse is characterized by song-skill (kavikratvam)—suggesting that his power is creative, poetic, artistic. He is better than friends because he is aligned with true good.'
			}
		]
	},

	'1.5': {
		deity: 'Indra',
		hymnTitle: 'Indra - Soma Drinker',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'आ त्वेतां निषीदतेन्द्र',
				english: 'Come hither, sit ye down: to Indra sing ye forth your song',
				translation: 'O Come ye hither, sit ye down: to Indra sing ye forth, your song, companions, bringing hymns of praise.',
				apsaraExplanation: 'An invitation to gather: in the circle of singers, in the presence of the divine. When we sing together, we are already one with Indra.',
				gandharvaExplanation: 'The structure is democratic: companions gather, each brings hymns. No hierarchy but shared devotion. Indra is summoned not by force but by the magnetic power of unified song.'
			},
			{
				id: 2,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'तस्येन्द्रस्य महिमा',
				english: 'To him the richest of the rich, the Lord of treasures excellent',
				translation: 'To him the richest of the rich, the Lord of treasures excellent, Indra, with Soma juice outpoured.',
				apsaraExplanation: 'Indra\'s richness is not singular but superlative—the richest of the rich. He possesses not things but the source of all treasure. Soma is the key to his abundance.',
				gandharvaExplanation: 'Vasu-pada-tama (lord of treasures superlative): the emphasis on treasury suggests stored wisdom and abundance. Soma as the vessel poured suggests emptying oneself to receive divine fullness.'
			},
			{
				id: 3,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'यदि मेधेन वासयः',
				english: 'May he stand by us in our need and in abundance for our wealth',
				translation: 'May he stand by us in our need and in abundance for our wealth: May he come nigh us with his strength.',
				apsaraExplanation: 'We ask Indra to be near in times of crisis and plenty. In need, we require his strength; in abundance, we require his protection. Always, proximity to Indra is the boon.',
				gandharvaExplanation: 'The prayer covers all conditions: scarcity and plenty. This is the wisdom of comprehensive invocation—the divine is needed in every circumstance.'
			},
			{
				id: 4,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'यस्य त्वा वाजयो न',
				english: 'Whose pair of tawny horses yoked in battles foemen challenge not',
				translation: 'Whose pair of tawny horses yoked in battles foemen challenge not: To him, to Indra sing your song.',
				apsaraExplanation: 'The image of Indra\'s chariot speaks to unstoppable motion. His horses are never challenged because they carry invulnerability. To align with Indra is to ride his chariot.',
				gandharvaExplanation: 'Tawny horses (harayo) suggest vitality and warmth. They are yoked and ready—potential made manifest. The unchallenged status speaks to fear that precedes him, respect that renders opposition impossible.'
			}
		]
	},

	'1.6': {
		deity: 'Indra',
		hymnTitle: 'Indra - The Charioteer',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'ये वा इन्द्रं नयन्ति',
				english: 'They who stand round him as he moves harness the bright, the ruddy Steed',
				translation: 'They who stand round him as he moves harness the bright, the ruddy Steed The lights are shining in the sky.',
				apsaraExplanation: 'Even the divine helpers are needed to prepare Indra\'s journey. He does not move alone but in a dance of coordination. The lights in the sky are the eyes observing his passage.',
				gandharvaExplanation: 'The ruddy steed (harayo lokachaksusah) brings light in its motion. Each chariot ride is an illumination of the cosmos. The standing attendants suggest ceremony and cosmic order.'
			},
			{
				id: 2,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'उभे ते सोमवाहने',
				english: 'On both sides to the car they yoke the two bay coursers dear to him',
				translation: 'On both sides to the car they yoke the two bay coursers dear to him, Bold, tawny, bearers of the Chief.',
				apsaraExplanation: 'Balance in motion: two horses, one chariot. The bay coursers are bold—they go where others fear. To bear Indra requires strength married to confidence.',
				gandharvaExplanation: 'The symmetry of yoking speaks to equilibrium. The chief (indra-sakhya) rides between forces that could tear apart but are harmonized through ritual yolking.'
			},
			{
				id: 3,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'यस्त्वमारुक्षुतोऽव',
				english: 'Thou, making light where no light was, and form, O men where form was not',
				translation: 'Thou, making light where no light was, and form, O men: where form was not, Wast born together with the Dawns.',
				apsaraExplanation: 'Indra is the creator—not of matter but of consciousness itself. Light is understanding, form is manifestation. He emerges with the dawn because he IS the principle of emergence.',
				gandharvaExplanation: 'The grammar here is cosmic: not "he creates" but "he makes-is-making" (present continuous). His creativity is ongoing, eternal. The Dawns (Usas) are his eternal companions.'
			},
			{
				id: 4,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'तत्रा यथा न्यज्ञते',
				english: 'Thereafter they, as is their wont, threw off the state of babes unborn',
				translation: 'Thereafter they, as is their wont, threw off the state of babes unborn, Assuming sacrificial names.',
				apsaraExplanation: 'To be born is to assume a name, an identity, a role. We are not truly ourselves until we are recognized and named. Indra\'s presence births us into our true nature.',
				gandharvaExplanation: 'The sacrificial naming ritualizes existence: to have a name in ritual is to exist in a higher dimension. Indra\'s action catalyzes this transformation from potential to actual.'
			}
		]
	},

	'1.7': {
		deity: 'Indra',
		hymnTitle: 'Indra - The Thunder-Armed',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'इन्द्रं वि श्रवसो मुखा',
				english: 'Indra the singers with high praise magnify with their songs',
				translation: 'Indra the singers with high praise, Indra reciters with their lauds, Indra the choirs have glorified.',
				apsaraExplanation: 'Indra exists in the voices of those who sing him. He is not only what he does but what is said of him. The singer creates Indra as much as Indra creates the singer.',
				gandharvaExplanation: 'Three categories of praise: singers (gira), reciters (brahmanas), and choirs (gana). Each modality of voice contributes to manifesting the divine presence.'
			},
			{
				id: 2,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'इन्द्र हरीभिर्निशिता',
				english: 'Indra hath ever close to him his two bay steeds and word-yoked car',
				translation: 'Indra hath ever close to him his two bay steeds and word-yoked car, Indra the golden, thunder-armed.',
				apsaraExplanation: 'The horses are yoked by word—the syllables of power that bind cosmic forces. Indra is golden because he brings illumination; thunder-armed because he wields transformation.',
				gandharvaExplanation: 'Word-yoking (mantra-yoke) suggests that sound and cosmic principle are one. Speech creates reality in the Vedic worldview; Indra\'s chariot is pulled by words, mantras.'
			},
			{
				id: 3,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'इन्द्र सू नून्नमिच्छती',
				english: 'Indra hath raised the Sun on high in heaven, that he may see afar',
				translation: 'Indra hath raised the Sun on high in heaven, that he may see afar: He burst the mountain for the kine.',
				apsaraExplanation: 'Indra is the liberator—he breaks what confines, whether mountains or clouds. The cows represent abundance; their liberation is the liberation of prosperity itself.',
				gandharvaExplanation: 'Two acts: raising the sun and bursting the mountain. One is construction (the order of days), one is destruction (breaking barriers). Both are necessary, both are Indra\'s work.'
			},
			{
				id: 4,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'उर्णु नो हव्य मनस्ये',
				english: 'Help us, O Indra, in the frays, yea, frays, where thousand spoils are gained',
				translation: 'Help us, O Indra, in the frays, yea, frays, where thousand spoils are gained, With awful aids, O awful One.',
				apsaraExplanation: 'Every life is a battle, and victory is not guaranteed by Indra\'s power alone but by his presence beside us. The spoils are not material but spiritual understanding gained through struggle.',
				gandharvaExplanation: 'The repetition "in frays, yea frays" emphasizes the multiplicity of battles. The thousand spoils suggest abundance of wisdom gained. Awful (dreadful-terrible) is also awesome in its power.'
			}
		]
	},

	'1.8': {
		deity: 'Indra',
		hymnTitle: 'Indra - Wealth-Bringer',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'इन्द्रं वयं रधस्प',
				english: 'Indra, bring wealth that gives delight, the victor\'s ever-conquering wealth',
				translation: 'Indra, bring wealth that gives delight, the victor\'s ever-conquering wealth, Most excellent, to be our aid;',
				apsaraExplanation: 'Wealth here is not mere possession but the joy of abundance. It is the wealth of the victor, earned through effort and aligned with dharma. Such wealth does not corrupt but uplifts.',
				gandharvaExplanation: 'Ever-conquering (samit-varam) suggests wealth that perpetually overcomes obstacles. The adjective excellent (variyas) indicates quality over quantity—better to be excellent than merely rich.'
			},
			{
				id: 2,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'येन इन्द्र वयं वयम्',
				english: 'By means of which we may repel our foes in battle hand to hand',
				translation: 'By means of which we may repel our foes in battle hand to hand, By thee assisted with the car.',
				apsaraExplanation: 'The wealth Indra brings is not soft but strong—it equips us to face opposition. With Indra\'s car (chariot of mind), we can resist our enemies without fear.',
				gandharvaExplanation: 'Hand-to-hand (panis pani) combat versus the chariot suggests multiple modes of engagement. The point is comprehensive support: strategy (chariot) and direct action (hand-to-hand).'
			},
			{
				id: 3,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'त्वया इन्द्र वयमित्य',
				english: 'Aided by thee, the thunder-armed, may we lift up the bolt',
				translation: 'Aided by thee, the thunder-armed, Indra, may we lift up the bolt, And conquer all our foes in fight.',
				apsaraExplanation: 'The bolt (vajra) is consciousness itself—with Indra\'s aid, we can seize our own power. The foes are ignorance, limitation, fear. To conquer them is to become whole.',
				gandharvaExplanation: 'The bolt-lifting is participatory: not "may he lift" but "may we lift." Indra assists but we act. This is the partnership between divine grace and human effort.'
			},
			{
				id: 4,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'सख्ये वा इन्द्र साहसे',
				english: 'With thee, O Indra, for ally with missile-darting heroes, may we conquer',
				translation: 'With thee, O Indra, for ally with missile-darting heroes, may We conquer our embattled foes.',
				apsaraExplanation: 'To have Indra as ally (sakhi) is to have friendship with the deepest power of the universe. With such friendship, what cannot be accomplished? The missile-darting heroes are swift and precise.',
				gandharvaExplanation: 'The triad of support: Indra, heroes, and our own resolve. This is not solo achievement but part of a larger movement toward victory. The embattled (samit) suggests ongoing struggle.'
			}
		]
	},

	'1.9': {
		deity: 'Indra',
		hymnTitle: 'Indra - The Soma Feast',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'ईयध्यै सोमपीतये',
				english: 'Come, Indra, and delight thee with the juice at all the Soma feasts',
				translation: 'Come, Indra, and delight thee with the juice at all the Soma feasts, Protector, mighty in thy strength.',
				apsaraExplanation: 'The Soma feast is the gathering of devotees, each bringing their best. Indra\'s delight is not pride but the joy of being received, recognized, and appreciated.',
				gandharvaExplanation: 'The repetition "at all the Soma feasts" suggests continuous ritual, eternal renewal. Protector-mighty combines the nurturing (raksha) and powerful (indra) aspects of the divine.'
			},
			{
				id: 2,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'इन्द्राय सोमं पीवमान',
				english: 'To Indra pour ye forth the juice, the active gladdening juice to him',
				translation: 'To Indra pour ye forth the juice, the active gladdening juice to him Ile gladdening, omnific God.',
				apsaraExplanation: 'Gladdening (madhuman) and omnific (visvakarma) together suggest that Indra\'s joy radiates through all creation. We are instruments pouring his delight into the world.',
				gandharvaExplanation: 'The active juice (priya soma) is what wakes the faculties. It is not passive intoxication but active enlivening. Omnific suggests all-making, all-capability.'
			},
			{
				id: 3,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'सर्वानिन्द्र सुभगे',
				english: 'O Lord of all men, fair of cheek, rejoice thee in the gladdening lauds',
				translation: 'O Lord of all men, fair of cheek, rejoice thee in the gladdening lauds, Present at these drink-offerings.',
				apsaraExplanation: 'Fair of cheek suggests beauty, radiance, openness. Indra is not stern but joyful. His presence at the offering is not obligation but delight in connection.',
				gandharvaExplanation: 'Lord of all men (naro) rather than lord of gods emphasizes that Indra is our lord, human-centered. His beauty is not distant but intimate, cheek-to-cheek.'
			},
			{
				id: 4,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'गीरो नो इन्द्र नीयते',
				english: 'Songs have outpoured themselves to thee, Indra, the strong, the guardian Lord',
				translation: 'Songs have outpoured themselves to thee, Indra, the strong, the guardian Lord, And raised themselves unsatisfied.',
				apsaraExplanation: 'The songs are alive—they flow toward Indra with their own will. They raise themselves unsatisfied because true devotion is never content but always reaching higher.',
				gandharvaExplanation: 'Strong-guardian (surao raksati) suggests both power and protection. The unsatisfied songs suggest the infinite nature of praise—it is endless because divinity is endless.'
			}
		]
	},

	'1.10': {
		deity: 'Indra',
		hymnTitle: 'Indra - The Pillar and Pole',
		totalStanzas: 4,
		stanzas: [
			{
				id: 1,
				character: 'Apsara',
				type: 'MAIN',
				sanskrit: 'तुयञ्चनत्सतक्रतुः',
				english: 'The chanters hymn thee, they who say the word of praise magnify thee',
				translation: 'The chanters hymn thee, they who say the word of praise magnify thee. The priests have raised thee up on high, O Satakratu, like a pole.',
				apsaraExplanation: 'A pole is the axis—without it, the tent of existence would collapse. Priests raise Indra through their concentration, their words becoming pillars that support the cosmos.',
				gandharvaExplanation: 'Satakratu (hundred-actions) emphasizes Indra\'s multiplicity of powers. The chanting and word-saying are not separate—song IS the act of raising.'
			},
			{
				id: 2,
				character: 'Gandharva',
				type: 'OPTIONAL',
				sanskrit: 'यदा पर्वतो यदा',
				english: 'As up he clomb from ridge to ridge and looked upon the toilsome task',
				translation: 'As up he clomb from ridge to ridge and looked upon the toilsome task, Indra observes this wish of his, and the Rain hastens with his troop.',
				apsaraExplanation: 'Indra\'s view is comprehensive—he sees from the heights all the struggles below. His observation is not distant sympathy but active intervention. Rain follows his will.',
				gandharvaExplanation: 'Ridge-by-ridge climbing suggests gradual ascent to vision. The toilsome task (kratu) is worthy work. When Indra observes it, the cosmos responds with abundance (rain).'
			},
			{
				id: 3,
				character: 'Apsara',
				type: 'OPTIONAL',
				sanskrit: 'युङ्ग्ध्वमिन्द्रस्य हरी',
				english: 'Harness thy pair of strong bay steeds, long-maned, whose bodies fill the girths',
				translation: 'Harness thy pair of strong bay steeds, long-maned, whose bodies fill the girths, And, Indra, Soma-drinker, come to listen to our songs of praise.',
				apsaraExplanation: 'The horses are matched to their harness—cosmic forces properly yoked. Long-maned suggests freedom even within constraint. Indra listens like a devoted guest.',
				gandharvaExplanation: 'Strong bay (bahuyugne) steeds whose bodies fill the girths speak to perfect proportion and power held in check. Soma-drinker (soma-pa) reminds us of inner cultivation—song requires inspired listening.'
			},
			{
				id: 4,
				character: 'Gandharva',
				type: 'MAIN',
				sanskrit: 'आ गच्छा अहिमन्यम्',
				english: 'Come hither, answer thou the song, sing in approval, cry aloud',
				translation: 'Come hither, answer thou the song, sing in approval, cry aloud. Good Indra, make our prayer succeed, and prosper this our sacrifice.',
				apsaraExplanation: 'We invite Indra not as supplicants begging but as equals calling to a friend. His song in approval would be the echo we long for—the universe singing back our song.',
				gandharvaExplanation: 'We ask Indra to answer-sing (bruvat), to participate in the very act we perform. Prayer succeeding is not punishment avoidance but alignment—our sacrifice becomes divine action.'
			}
		]
	}
};

const stanzaCursorState = {};

function getVerseTextFromSource(stanza) {
	if (!stanza) return '';
	if (typeof stanza === 'string') return stanza.trim();
	return String(
		stanza.text ||
		stanza.translation ||
		stanza.english ||
		stanza.verse ||
		stanza.line ||
		''
	).trim();
}

/**
 * VN-style resolution: hymn + part defaults, optional sparse stanza overrides only when a beat changes.
 * Do not duplicate bg/sprite/branch on every stanza in JSON — set once on the hymn (or partPresentation).
 */
function getMandala1PartPresentationDefaults(hymnNum) {
	if (typeof window.getMandala1PartPresentationForHymn === 'function') {
		return window.getMandala1PartPresentationForHymn(hymnNum) || {};
	}
	if (hymnNum >= 40 && window.mandala1Part2Presentation) {
		return window.mandala1Part2Presentation;
	}
	if (typeof window.getMandala1PartPresentation === 'function') {
		return window.getMandala1PartPresentation() || {};
	}
	return window.mandala1Data && window.mandala1Data.partPresentation
		? window.mandala1Data.partPresentation
		: {};
}

function resolveMandala1StanzaPresentation(hymnNum, stanzaIndex) {
	const rawHymn = typeof window.getMandala1Hymn === 'function' ? window.getMandala1Hymn(hymnNum) : null;
	const rawStanza =
		rawHymn && Array.isArray(rawHymn.stanzas) ? rawHymn.stanzas[stanzaIndex] : null;
	const part = getMandala1PartPresentationDefaults(hymnNum);
	const h = rawHymn || {};
	const s = rawStanza || {};
	return {
		bgId: s.bgId || h.bgId || part.defaultBgId || '',
		atmosphere: s.atmosphere || h.atmosphere || part.defaultAtmosphere || 'ether',
		apsaraSprite: s.apsaraSprite || h.apsaraSprite || part.defaultApsaraSprite || '',
		gandharvaSprite: s.gandharvaSprite || h.gandharvaSprite || part.defaultGandharvaSprite || '',
		miniGame: s.miniGame || h.miniGame || '',
		branchChoices:
			Array.isArray(s.branchChoices) && s.branchChoices.length
				? s.branchChoices
				: Array.isArray(h.branchChoices)
					? h.branchChoices
					: [],
		cutsceneTag: s.cutsceneTag || h.cutsceneTag || ''
	};
}

function buildApsaraCuriosityText(hymnTitle, deity, verseText, verseId, totalStanzas) {
	const snippet = verseText.split(/\s+/).slice(0, 12).join(' ');
	return `Apsara holds ${hymnTitle} gently here. In verse ${verseId} of ${totalStanzas}, ${deity} is felt through "${snippet}". Sit with what this line stirs before you move on.`;
}

function buildGandharvaCuriosityText(hymnTitle, deity, verseText, verseId, totalStanzas) {
	const snippet = verseText.split(/\s+/).slice(0, 12).join(' ');
	return `Gandharva treats this as another structural turn inside ${hymnTitle}. Verse ${verseId} of ${totalStanzas} sharpens how ${deity} is invoked through "${snippet}".`;
}

function buildDynamicStanzaDeck(hymnId) {
	if (!/^1\.\d+$/.test(String(hymnId || ''))) return null;
	if (typeof window.getMandala1Hymn !== 'function') return null;

	const hymnNum = parseInt(String(hymnId).split('.')[1], 10);
	const hymn = window.getMandala1Hymn(hymnNum);
	if (!hymn || !Array.isArray(hymn.stanzas) || !hymn.stanzas.length) return null;

	const hymnTitle = `Hymn ${hymnId} - ${hymn.dev || 'Mandala 1'}`;
	const totalStanzas = hymn.stanzas.length;
	const stanzas = hymn.stanzas.map((stanza, index) => {
		const verseText = getVerseTextFromSource(stanza);
		const verseId = Number(stanza && stanza.id) || index + 1;
		const englishLine = stanza && stanza.english ? String(stanza.english).trim() : verseText;
		const transLine = stanza && stanza.translation ? String(stanza.translation).trim() : englishLine;
		return {
			id: verseId,
			type: 'REFLECTION',
			sanskrit: stanza && (stanza.rom || stanza.romanized || stanza.sanskrit || ''),
			english: englishLine,
			translation: transLine,
			apsaraExplanation: buildApsaraCuriosityText(hymnTitle, hymn.dev || 'the divine', verseText, verseId, totalStanzas),
			gandharvaExplanation: buildGandharvaCuriosityText(hymnTitle, hymn.dev || 'the divine', verseText, verseId, totalStanzas)
		};
	});

	return {
		deity: hymn.dev || 'Mandala 1',
		hymnTitle,
		totalStanzas,
		stanzas,
		runtimeSource: hymnNum >= 40 ? 'mandala1_part2' : 'mandala1_part1'
	};
}

function getStanzaDeckForHymn(hymnId) {
	return buildDynamicStanzaDeck(hymnId) || stanzaData[hymnId] || null;
}

function nextCuriosityIndex(hymnId, character, totalStanzas) {
	if (!stanzaCursorState[hymnId]) {
		stanzaCursorState[hymnId] = { Apsara: -1, Gandharva: -1 };
	}
	const nextIndex = (stanzaCursorState[hymnId][character] + 1 + totalStanzas) % totalStanzas;
	stanzaCursorState[hymnId][character] = nextIndex;
	return nextIndex;
}

// --- Display Functions ---
function showStanzaButton(hymnId, character) {
	const buttonId = character === 'Apsara' ? 'stanzaAskApsara' : 'stanzaAskGandharva';
	const button = document.getElementById(buttonId);
	if (button) {
		button.style.display = 'flex';
		// Button will have click handler attached in init
	}
}

function hideStanzaButtons() {
	const apsaraBtn = document.getElementById('stanzaAskApsara');
	const gandharvaBtn = document.getElementById('stanzaAskGandharva');
	if (apsaraBtn) apsaraBtn.style.display = 'none';
	if (gandharvaBtn) gandharvaBtn.style.display = 'none';
}

/* ===== SHOW BOTH BUTTONS FOR HYMN (Called After Main Choice Menu) ===== */
function showStanzaButtonsForHymn(hymnId) {
	const hymn = getStanzaDeckForHymn(hymnId);
	if (!hymn || !Array.isArray(hymn.stanzas) || !hymn.stanzas.length) return;

	const apsaraBtn = document.getElementById('stanzaAskApsara');
	const gandharvaBtn = document.getElementById('stanzaAskGandharva');

	// Store current hymn for button handlers
	window.currentStanzaHymn = hymnId;

	// Curiosity pacing: these buttons appear after the hymn has already landed.
	if (apsaraBtn) {
		apsaraBtn.style.display = 'flex';
		apsaraBtn.innerHTML = `
			<div style="display:flex; align-items:center; gap:8px;">
				<span style="font-size:1.5rem;">&#10084;</span>
				<span style="font-family:var(--font-heading); font-size:0.9rem; text-transform:uppercase; letter-spacing:1px;">Reflect with Apsara</span>
			</div>
		`;
		apsaraBtn.onclick = () => {
			displayStanza(hymnId, nextCuriosityIndex(hymnId, 'Apsara', hymn.stanzas.length), 'Apsara');
		};
	}

	if (gandharvaBtn) {
		gandharvaBtn.style.display = 'flex';
		gandharvaBtn.innerHTML = `
			<div style="display:flex; align-items:center; gap:8px;">
				<span style="font-family:var(--font-heading); font-size:0.9rem; text-transform:uppercase; letter-spacing:1px;">Ask Gandharva</span>
				<span style="font-size:1.5rem;">&#127932;</span>
			</div>
		`;
		gandharvaBtn.onclick = () => {
			displayStanza(hymnId, nextCuriosityIndex(hymnId, 'Gandharva', hymn.stanzas.length), 'Gandharva');
		};
	}
}

function displayStanza(hymnId, stanzaIndex, character) {
	const hymn = getStanzaDeckForHymn(hymnId);
	if (!hymn || !hymn.stanzas[stanzaIndex]) return;

	const stanza = hymn.stanzas[stanzaIndex];
	const display = document.getElementById('stanzaDisplay');
	if (!display) return;

	const hymnNum = parseInt(String(hymnId).split('.')[1], 10);
	const vn = resolveMandala1StanzaPresentation(hymnNum, stanzaIndex);
	const atm =
		vn.atmosphere ||
		(hymn.deity === 'Agni' ? 'fire' : 'ether');

	/* ===== ACTIVATE COSMIC EFFECTS (hymn defaults + sparse stanza overrides only) ===== */
	setVoidMode(true);
	setAtmosphere(atm);
	if (vn.bgId && typeof window.switchBG === 'function') {
		window.switchBG(vn.bgId);
	}
	if (vn.apsaraSprite && typeof window.switchSprite === 'function') {
		window.switchSprite('apsara', vn.apsaraSprite);
	}
	if (vn.gandharvaSprite && typeof window.switchSprite === 'function') {
		window.switchSprite('gandharva', vn.gandharvaSprite);
	}
	window.currentStanzaMiniGameId = vn.miniGame || null;
	window.currentStanzaBranchChoices = vn.branchChoices && vn.branchChoices.length ? vn.branchChoices : null;
	window.currentStanzaCutsceneTag = vn.cutsceneTag || null;

	setCamera(character === 'Apsara' ? 'apsara' : 'gandharva');
	spawnParticles(character === 'Apsara' ? 'pink' : 'blue');

	// Update display content
	const label = document.getElementById('stanzaLabel');
	const content = document.getElementById('stanzaText');

	if (label) label.innerHTML = `<strong>${hymn.hymnTitle}</strong> - Verse ${stanza.id} of ${hymn.totalStanzas || hymn.stanzas.length}`;

	let explanation = '';
	if (character === 'Apsara') {
		explanation = `<div style="color:#E6CCFF; font-size:1rem; margin-top:10px;"><strong>Apsara explains:</strong><br>${stanza.apsaraExplanation}</div>`;
	} else {
		explanation = `<div style="color:#CCE6FF; font-size:1rem; margin-top:10px;"><strong>Gandharva explains:</strong><br>${stanza.gandharvaExplanation}</div>`;
	}

	if (content) {
		const sanskritHtml = stanza.sanskrit
			? `<div class="docked-sanskrit" style="margin-bottom:10px;">${stanza.sanskrit}</div>`
			: '';
		content.innerHTML = `
			${sanskritHtml}
			<div style="color:#FFF; font-size:1.1rem; margin-bottom:10px;">"${stanza.english}"</div>
			<div style="color:#DDD; font-size:0.95rem; font-style:italic; margin-bottom:15px;">- ${stanza.translation}</div>
			${explanation}
		`;
	}

	// Show display
	if (display.classList) {
		display.classList.add('active');
	}

	// Track unlocked stanza
	if (!window.unlockedStanzas) window.unlockedStanzas = new Set();
	window.unlockedStanzas.add(`${hymnId}_${stanza.id}`);

	// Award based on stanza type
	if (stanza.type === 'MAIN') {
		awardStanzaReward(hymnId, stanza.id, character);
	}
}

function hideStanzaDisplay() {
	const display = document.getElementById('stanzaDisplay');
	if (display && display.classList) {
		display.classList.remove('active');
	}

	window.currentStanzaMiniGameId = null;
	window.currentStanzaBranchChoices = null;
	window.currentStanzaCutsceneTag = null;

	/* ===== DEACTIVATE COSMIC EFFECTS ===== */
	setVoidMode(false);
	setAtmosphere(null);
	setCamera(null);
}

function awardStanzaReward(hymnId, stanzaId, character) {
	// Initialize tracking if needed
	if (!window.unlockedContent) {
		window.unlockedContent = {
			stanzas: new Set(),
			cgs: new Set(),
			scenes: new Set(),
			lore: new Set(),
			totalStanzasUnlocked: 0
		};
	}

	const stanzaKey = `${hymnId}_${stanzaId}_${character}`;
	const alreadyUnlocked = window.unlockedContent.stanzas.has(stanzaKey);

	if (!alreadyUnlocked) {
		window.unlockedContent.stanzas.add(stanzaKey);
		window.unlockedContent.totalStanzasUnlocked += 1;

		// Unlock special content based on hymn and stanza
		const cgKey = `hymn_${hymnId}_stanza_${stanzaId}_${character}`;
		const sceneKey = `scene_${hymnId}_${character}_deep`;
		const loreKey = `lore_${hymnId}_${character}_truth`;

		window.unlockedContent.cgs.add(cgKey);
		window.unlockedContent.scenes.add(sceneKey);
		window.unlockedContent.lore.add(loreKey);

		console.log(`🔓 Unlocked: ${hymnId} Stanza ${stanzaId} via ${character} (CG, Scene, Lore)`);
	}

	// Spawn visual reward
	if (window.spawnParticles) {
		window.spawnParticles(character === 'Apsara' ? 'pink' : 'blue');
	}

	// Award stat
	if (window.state) {
		if (character === 'Apsara') {
			window.state.heart = (window.state.heart || 0) + 5;
		} else {
			window.state.mind = (window.state.mind || 0) + 5;
		}
		if (window.updateHUD) window.updateHUD();
	}

	// Show reward popup with progression indicator
	const questPopup = document.getElementById('questPopup');
	if (questPopup) {
		const questTitle = questPopup.querySelector('.quest-title');
		const questSubtitle = questPopup.querySelector('.quest-subtitle');
		if (questTitle) questTitle.innerText = 'STANZA UNLOCKED';

		const progressText = `${character === 'Apsara' ? 'Grace' : 'Wisdom'} +5 | Total Unlocked: ${window.unlockedContent.totalStanzasUnlocked}/40`;
		if (questSubtitle) questSubtitle.innerText = progressText;

		questPopup.classList.add('active');
		setTimeout(() => questPopup.classList.remove('active'), 3000);
	}

	// Floater animation
	if (window.floatAffinity) {
		window.floatAffinity(character, false);
	}
}

/* ===== VOID MODE & COSMIC EFFECTS ===== */

function setVoidMode(isActive) {
	const voidLayer = document.getElementById('voidLayer');
	if (!voidLayer) return;

	if (isActive) {
		voidLayer.classList.add('active');
		// Fade out background images
		document.querySelectorAll('.bg').forEach(el => el.style.opacity = '0.3');
	} else {
		voidLayer.classList.remove('active');
		document.querySelectorAll('.bg').forEach(el => el.style.opacity = '1');
	}
}

function setCamera(mode) {
	const sceneLayer = document.getElementById('sceneLayer');
	if (!sceneLayer) return;

	sceneLayer.classList.remove('zoom-apsara', 'zoom-gandharva', 'zoom-center');
	if (mode === 'apsara') sceneLayer.classList.add('zoom-apsara');
	if (mode === 'gandharva') sceneLayer.classList.add('zoom-gandharva');
	if (mode === 'center') sceneLayer.classList.add('zoom-center');
}

function spawnParticles(type) {
	const sceneLayer = document.getElementById('sceneLayer');
	if (!sceneLayer) return;

	const count = 12;
	let originX = (type === 'pink') ? '25%' : '75%';
	let originY = '40%';

	for (let i = 0; i < count; i++) {
		const p = document.createElement('div');
		p.classList.add('particle');

		if (type === 'pink') {
			const flowers = ['🌸', '✨', '🌺', '🍃'];
			p.innerText = flowers[Math.floor(Math.random() * flowers.length)];
		} else {
			const notes = ['🎵', '🎶', '🎼', '🔹'];
			p.innerText = notes[Math.floor(Math.random() * notes.length)];
		}

		const size = Math.random() * 0.5 + 1;
		p.style.fontSize = size + 'rem';
		p.style.left = originX;
		p.style.bottom = originY;

		const spreadX = (Math.random() - 0.5) * 200;
		p.style.marginLeft = spreadX + 'px';
		p.style.animationDelay = (Math.random() * 1) + 's';

		sceneLayer.appendChild(p);
		setTimeout(() => p.remove(), 4000);
	}
}

function floatAffinity(character, isBonus = false) {
	const uiLayer = document.getElementById('uiLayer');
	if (!uiLayer) return;

	const el = document.createElement('div');
	el.className = 'affinity-floater';
	el.style.pointerEvents = 'none';

	if (character === 'Apsara') {
		el.innerText = isBonus ? 'Grace ++' : 'Grace +5';
		el.style.left = '25%';
		el.style.bottom = '500px';
	} else {
		el.className += ' blue';
		el.innerText = isBonus ? 'Wisdom ++' : 'Wisdom +5';
		el.style.right = '25%';
		el.style.bottom = '500px';
	}

	uiLayer.appendChild(el);
	setTimeout(() => el.remove(), 2000);
}

function setAtmosphere(type) {
	const atmosphere = document.getElementById('atmosphere');
	if (!atmosphere) return;

	atmosphere.classList.remove('fire', 'ether');
	if (type) {
		atmosphere.classList.add(type);
	}
}

/* ===== INITIALIZATION ===== */
function initStanzaSystem() {
	// Create void layer if it doesn't exist
	const stageContainer = document.querySelector('.stage-container');
	if (stageContainer && !document.getElementById('voidLayer')) {
		const voidHtml = `
			<div id="voidLayer" class="void-layer">
				<div class="stars-layer-1"></div>
				<div class="stars-layer-2"></div>
				<div class="stars-layer-3"></div>
				<div class="cosmic-dust"></div>
				<div class="cosmic-mandala"></div>
				<div class="void-glyph">ॐ</div>
				<div class="void-glyph">ऋ</div>
				<div class="void-glyph">अ</div>
			</div>
		`;
		stageContainer.insertAdjacentHTML('afterbegin', voidHtml);
	}

	// Create scene layer zoom container if needed
	if (!document.getElementById('sceneLayer')) {
		const sceneLayer = document.createElement('div');
		sceneLayer.id = 'sceneLayer';
		sceneLayer.className = 'scene-layer';
		const existingBGs = document.querySelectorAll('.bg');
		if (existingBGs.length > 0) {
			existingBGs[0].parentElement.insertBefore(sceneLayer, existingBGs[0]);
			existingBGs.forEach(bg => sceneLayer.appendChild(bg));
		}
	}

	// Create atmosphere overlay if needed
	if (!document.getElementById('atmosphere')) {
		const atmosphere = document.createElement('div');
		atmosphere.id = 'atmosphere';
		atmosphere.className = 'atmosphere-overlay';
		const stageContainer = document.querySelector('.stage-container');
		if (stageContainer) stageContainer.appendChild(atmosphere);
	}

	// Create side buttons if they don't exist
	const uiLayer = document.getElementById('uiLayer');
	if (!uiLayer) return;

	// Check if buttons already exist
	if (document.getElementById('stanzaAskApsara')) return;

	// Apsara button (LEFT)
	const apsaraBtn = document.createElement('div');
	apsaraBtn.id = 'stanzaAskApsara';
	apsaraBtn.className = 'stanza-ask-button stanza-ask-button-apsara';
	apsaraBtn.innerHTML = `
		<div style="display:flex; align-items:center; gap:8px;">
			<span style="font-size:1.5rem;">❤️</span>
			<span style="font-family:var(--font-heading); font-size:0.9rem; text-transform:uppercase; letter-spacing:1px;">Ask Apsara</span>
		</div>
	`;
	apsaraBtn.style.display = 'none';
	uiLayer.appendChild(apsaraBtn);

	// Gandharva button (RIGHT)
	const gandharvaBtn = document.createElement('div');
	gandharvaBtn.id = 'stanzaAskGandharva';
	gandharvaBtn.className = 'stanza-ask-button stanza-ask-button-gandharva';
	gandharvaBtn.innerHTML = `
		<div style="display:flex; align-items:center; gap:8px;">
			<span style="font-family:var(--font-heading); font-size:0.9rem; text-transform:uppercase; letter-spacing:1px;">Ask Gandharva</span>
			<span style="font-size:1.5rem;">🎼</span>
		</div>
	`;
	gandharvaBtn.style.display = 'none';
	uiLayer.appendChild(gandharvaBtn);

	console.log('✓ Stanza system initialized with void mode');
}

// Export for use
window.stanzaData = stanzaData;
window.initStanzaSystem = initStanzaSystem;
window.showStanzaButton = showStanzaButton;
window.hideStanzaButtons = hideStanzaButtons;
window.showStanzaButtonsForHymn = showStanzaButtonsForHymn;
window.displayStanza = displayStanza;
window.hideStanzaDisplay = hideStanzaDisplay;
window.awardStanzaReward = awardStanzaReward;
window.setVoidMode = setVoidMode;
window.setCamera = setCamera;
window.spawnStanzaParticles = spawnParticles;
window.floatStanzaAffinity = floatAffinity;
if (!window.spawnParticles) window.spawnParticles = spawnParticles;
if (!window.floatAffinity) window.floatAffinity = floatAffinity;
window.setAtmosphere = setAtmosphere;

