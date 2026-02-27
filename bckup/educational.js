/**
 * educational.js - Educational Features for Ṛta's Whisper
 * Features: Deity Encyclopedia, Concept Glossary, Quiz Mode, Bookmark System
 */

// =============================================
// DEITY ENCYCLOPEDIA
// =============================================

const deityData = {
    agni: {
        name: "Agni",
        sanskrit: "अग्नि",
        title: "The Sacred Flame",
        domain: "Fire, Sacrifice, Messenger",
        element: "fire",
        hymns: 200,
        color: "#FF6B35",
        symbolism: [
            "The mouth of the gods - carries offerings to heaven",
            "Present in every hearth, ritual fire, and lightning",
            "Witness to all oaths and sacred vows",
            "Bridge between mortal and divine realms"
        ],
        iconography: [
            "Two heads (domestic and sacrificial fire)",
            "Seven tongues of flame",
            "Rides a ram (meṣa)",
            "Holds a flaming spear"
        ],
        famousHymns: ["1.1 (First hymn of Rigveda)", "1.26", "10.51-53"],
        mantra: "oṃ agnaye namaḥ",
        description: "Agni is the divine fire, the messenger who carries offerings from mortals to the gods. He is born each day from the friction of sacred wood, yet is also the eternal cosmic flame."
    },
    indra: {
        name: "Indra",
        sanskrit: "इन्द्र",
        title: "King of the Devas",
        domain: "Thunder, War, Rain, Heroism",
        element: "thunder",
        hymns: 250,
        color: "#9370DB",
        symbolism: [
            "Slayer of Vritra - releaser of cosmic waters",
            "Champion of gods against demons (asuras)",
            "Embodiment of heroic strength and valor",
            "Lord of storms and monsoon rains"
        ],
        iconography: [
            "Wields Vajra (thunderbolt)",
            "Rides Airavata (white elephant)",
            "Golden complexion",
            "Drinks Soma for strength"
        ],
        famousHymns: ["1.32 (Vritra myth)", "2.12 (Who is Indra?)"],
        mantra: "oṃ indrāya namaḥ",
        description: "Indra is the king of gods and lord of storms. His greatest deed was slaying the dragon Vritra, who had held back the cosmic waters. This act represents the triumph of order over chaos."
    },
    varuna: {
        name: "Varuna",
        sanskrit: "वरुण",
        title: "Guardian of Cosmic Order",
        domain: "Cosmic Order (Ṛta), Waters, Oaths",
        element: "water",
        hymns: 46,
        color: "#4169E1",
        symbolism: [
            "All-seeing guardian of Ṛta (cosmic order)",
            "Keeper of sacred oaths and moral law",
            "Lord of celestial waters and night sky",
            "Counter to Mitra (night to day)"
        ],
        iconography: [
            "Holds a noose (pāśa) to bind sinners",
            "Rides a makara (sea creature)",
            "Surrounded by stars",
            "Blue/green complexion"
        ],
        famousHymns: ["7.86-89 (Vasistha's confession)", "5.85"],
        mantra: "oṃ varuṇāya namaḥ",
        description: "Varuna is the guardian of Ṛta, the cosmic order that governs all existence. He sees all deeds and binds those who violate sacred oaths. Later traditions associated him with the ocean."
    },
    ushas: {
        name: "Ushas",
        sanskrit: "उषस्",
        title: "Goddess of Dawn",
        domain: "Dawn, Light, Hope, New Beginnings",
        element: "light",
        hymns: 20,
        color: "#FFB6C1",
        symbolism: [
            "Eternal youth - reborn each morning",
            "Dispeller of darkness and ignorance",
            "Awakener of life and consciousness",
            "Daughter of the sky (Dyaus)"
        ],
        iconography: [
            "Beautiful maiden in red/golden robes",
            "Drives a chariot of light",
            "Accompanied by Ashvins (dawn twins)",
            "Eastern horizon is her domain"
        ],
        famousHymns: ["1.113", "1.48", "7.77-81"],
        mantra: "oṃ uṣase namaḥ",
        description: "Ushas is one of the most beloved goddesses of the Rigveda, celebrated for her beauty and the hope she brings with each dawn. She represents eternal renewal and the triumph of light over darkness."
    },
    soma: {
        name: "Soma",
        sanskrit: "सोम",
        title: "Lord of the Sacred Drink",
        domain: "Sacred Drink, Moon, Immortality, Poetry",
        element: "water",
        hymns: 120,
        color: "#C0C0C0",
        symbolism: [
            "Divine nectar granting visions and immortality",
            "Inspirer of poetic insight and ecstasy",
            "The Moon as celestial Soma vessel",
            "Connection between mortal and divine consciousness"
        ],
        iconography: [
            "Golden-green liquid pressed from plant",
            "Crescent moon",
            "White/silver radiance",
            "Guarded by Gandharvas"
        ],
        famousHymns: ["8.48 (We have drunk Soma)", "9.1-114 (Soma Pavamana)"],
        mantra: "oṃ somāya namaḥ",
        description: "Soma is both a deity and the sacred drink central to Vedic ritual. Drinking Soma grants visions, poetic inspiration, and a taste of immortality. The entire Mandala IX is dedicated to Soma Pavamana."
    },
    saraswati: {
        name: "Saraswati",
        sanskrit: "सरस्वती",
        title: "River of Wisdom",
        domain: "Sacred River, Knowledge, Arts, Speech",
        element: "water",
        hymns: 3,
        color: "#87CEEB",
        symbolism: [
            "Sacred river where Vedas were first heard",
            "Purifying flow of wisdom and learning",
            "Patroness of music, poetry, and arts",
            "Pure speech and eloquence"
        ],
        iconography: [
            "White garments symbolizing purity",
            "Holds veena (musical instrument)",
            "Sacred texts in hand",
            "Swan or lotus seat"
        ],
        famousHymns: ["6.61", "7.95-96", "2.41"],
        mantra: "oṃ sarasvatyai namaḥ",
        description: "Originally a mighty river goddess, Saraswati became the patroness of all learning and arts. The Vedic rishis received their hymns on her sacred banks."
    },
    rudra: {
        name: "Rudra",
        sanskrit: "रुद्र",
        title: "The Howler",
        domain: "Storms, Destruction, Healing, Wild Nature",
        element: "wind",
        hymns: 4,
        color: "#8B0000",
        symbolism: [
            "Fierce aspect of divine - destruction and renewal",
            "Father of the Maruts (storm gods)",
            "Supreme physician (healing through destruction)",
            "Proto-form of later Shiva"
        ],
        iconography: [
            "Wild, matted hair",
            "Blue throat (Nilakantha)",
            "Bow and arrows",
            "Lives in mountains and forests"
        ],
        famousHymns: ["2.33", "1.114"],
        mantra: "oṃ rudrāya namaḥ",
        description: "Rudra is the fierce, wild god of storms who brings both destruction and healing. He is asked to turn his terrible weapons away from worshippers. Later traditions identify him with Shiva."
    },
    vishnu: {
        name: "Vishnu",
        sanskrit: "विष्णु",
        title: "The Pervader",
        domain: "Preservation, Space, Solar Energy",
        element: "light",
        hymns: 6,
        color: "#000080",
        symbolism: [
            "Three strides that measured the universe",
            "The all-pervading presence",
            "Companion and friend of Indra",
            "Establisher of cosmic space"
        ],
        iconography: [
            "Three giant strides",
            "Solar associations",
            "Blue complexion",
            "Later: four arms with conch, disc, mace, lotus"
        ],
        famousHymns: ["1.154 (Three Strides)", "7.100"],
        mantra: "oṃ viṣṇave namaḥ",
        description: "In the Rigveda, Vishnu is praised for his three strides that measured and established the universe. He is a solar deity and friend of Indra. Later traditions elevate him to supreme godhood."
    },
    ashvins: {
        name: "Ashvins",
        sanskrit: "अश्विनौ",
        title: "Divine Twin Horsemen",
        domain: "Dawn, Healing, Rescue, Medicine",
        element: "light",
        hymns: 50,
        color: "#FFD700",
        symbolism: [
            "Divine physicians who cure all illness",
            "Rescuers of those in distress",
            "Heralds of dawn with Ushas",
            "Representing duality in harmony"
        ],
        iconography: [
            "Twin youths of golden beauty",
            "Ride a golden chariot",
            "Honey whip for healing",
            "Associated with morning and evening stars"
        ],
        famousHymns: ["1.116-120", "10.39-40"],
        mantra: "oṃ aśvinībhyāṃ namaḥ",
        description: "The Ashvins are divine twin horsemen who travel with Ushas at dawn. They are the physicians of the gods, famous for miraculous healings and rescues recounted in many hymns."
    },
    maruts: {
        name: "Maruts",
        sanskrit: "मरुत्",
        title: "Storm Gods",
        domain: "Storms, Wind, Lightning, War Band",
        element: "wind",
        hymns: 33,
        color: "#708090",
        symbolism: [
            "Sons of Rudra - fierce storm collective",
            "Companions of Indra in battle",
            "Shakers of mountains",
            "Bringers of rain and fertility"
        ],
        iconography: [
            "Armed warriors in golden armor",
            "Ride storm clouds",
            "Lightning spears",
            "Usually numbered as 27 or 49"
        ],
        famousHymns: ["1.85", "5.52-61", "7.56-59"],
        mantra: "oṃ marudbhyo namaḥ",
        description: "The Maruts are a troop of fierce storm gods, sons of Rudra. They accompany Indra as his war band, shaking heaven and earth with their thunderous approach."
    },
    mitra: {
        name: "Mitra",
        sanskrit: "मित्र",
        title: "God of Friendship",
        domain: "Oaths, Contracts, Friendship, Daylight",
        element: "light",
        hymns: 28,
        color: "#FFA500",
        symbolism: [
            "Guardian of sacred oaths and alliances",
            "Counterpart to Varuna (day to night)",
            "Benevolent aspect of cosmic law",
            "Friendship and trust personified"
        ],
        iconography: [
            "Peaceful, benevolent appearance",
            "Often paired with Varuna",
            "Solar associations",
            "Light radiating presence"
        ],
        famousHymns: ["3.59", "7.36"],
        mantra: "oṃ mitrāya namaḥ",
        description: "Mitra is the god of contracts, oaths, and friendship. Always paired with Varuna, he represents the benevolent, trustworthy aspect of cosmic order, overseeing agreements between mortals."
    },
    pushan: {
        name: "Pushan",
        sanskrit: "पूषन्",
        title: "Lord of Paths",
        domain: "Roads, Journeys, Cattle, Marriage",
        element: "earth",
        hymns: 8,
        color: "#8B4513",
        symbolism: [
            "Guide of souls and travelers",
            "Protector of roads and journeys",
            "Finder of lost things and persons",
            "Conductor of brides to new homes"
        ],
        iconography: [
            "Carries a golden spear",
            "Rides a chariot pulled by goats",
            "Toothless (eats gruel)",
            "Pastoral, gentle appearance"
        ],
        famousHymns: ["6.53-58", "10.17"],
        mantra: "oṃ pūṣṇe namaḥ",
        description: "Pushan is the gentle god of paths and journeys. He guides travelers, protects cattle, and escorts souls to the afterlife. He is also invoked at weddings to guide the bride."
    }
};

// =============================================
// CONCEPT GLOSSARY
// =============================================

const glossaryData = {
    rta: {
        term: "Ṛta",
        sanskrit: "ऋत",
        pronunciation: "ri-ta",
        category: "Cosmology",
        shortDef: "Cosmic Order",
        fullDef: "The fundamental principle of natural order and truth that governs the universe. Ṛta regulates the movement of the sun, seasons, and moral law. It is the rhythm that ensures cosmic harmony.",
        related: ["Varuna", "Satya", "Dharma"],
        hymns: ["1.164", "7.86"]
    },
    soma: {
        term: "Soma",
        sanskrit: "सोम",
        pronunciation: "so-ma",
        category: "Ritual",
        shortDef: "Sacred Drink / Moon God",
        fullDef: "Both a deity and the pressed juice of a sacred plant used in Vedic rituals. Drinking Soma induces ecstasy, poetic inspiration, and visions of immortality. The entire Mandala IX is dedicated to Soma.",
        related: ["Indu", "Amrita", "Madhu"],
        hymns: ["8.48", "9.1"]
    },
    yajna: {
        term: "Yajña",
        sanskrit: "यज्ञ",
        pronunciation: "yag-nya",
        category: "Ritual",
        shortDef: "Sacrifice / Sacred Offering",
        fullDef: "The central Vedic ritual of offering oblations into sacred fire. Yajña maintains cosmic order, nourishes the gods, and establishes reciprocity between divine and mortal realms.",
        related: ["Agni", "Hotar", "Homa"],
        hymns: ["1.1", "10.90"]
    },
    brahman: {
        term: "Brahman",
        sanskrit: "ब्रह्मन्",
        pronunciation: "brah-man",
        category: "Philosophy",
        shortDef: "Sacred Word / Ultimate Reality",
        fullDef: "In the Rigveda, Brahman refers to the sacred utterance or prayer. It later evolved to mean the ultimate, unchanging reality underlying all existence - the cosmic principle from which all emerges.",
        related: ["Vāk", "Mantra", "Atman"],
        hymns: ["10.129", "1.164"]
    },
    deva: {
        term: "Deva",
        sanskrit: "देव",
        pronunciation: "de-va",
        category: "Beings",
        shortDef: "Divine Being / God",
        fullDef: "Literally 'shining one' - refers to the celestial gods of the Vedic pantheon. Devas represent cosmic forces and natural phenomena, receiving worship through sacrifice.",
        related: ["Asura", "Aditya", "Visvedeva"],
        hymns: ["10.72", "10.90"]
    },
    mantra: {
        term: "Mantra",
        sanskrit: "मन्त्र",
        pronunciation: "man-tra",
        category: "Practice",
        shortDef: "Sacred Verse / Hymn",
        fullDef: "A sacred utterance, verse, or hymn believed to possess spiritual power. Mantras are revealed to rishis and carry the essence of divine truth when properly recited.",
        related: ["Sukta", "Rik", "Chandas"],
        hymns: ["3.62 (Gayatri)"]
    },
    rishi: {
        term: "Ṛṣi",
        sanskrit: "ऋषि",
        pronunciation: "ri-shi",
        category: "Beings",
        shortDef: "Seer / Sage",
        fullDef: "An inspired poet-sage who 'sees' and receives the Vedic hymns through spiritual vision. Each hymn is attributed to a specific rishi. Major families include Vasishtha, Vishvamitra, and Atri.",
        related: ["Kavi", "Vipra", "Brahmana"],
        hymns: ["10.71"]
    },
    tapas: {
        term: "Tapas",
        sanskrit: "तपस्",
        pronunciation: "ta-pas",
        category: "Practice",
        shortDef: "Spiritual Heat / Austerity",
        fullDef: "Literally 'heat' - refers to the spiritual energy generated through meditation, austerities, and focused practice. Tapas was the creative force used in cosmic creation.",
        related: ["Yajna", "Diksha", "Vrata"],
        hymns: ["10.129", "10.190"]
    },
    vak: {
        term: "Vāk",
        sanskrit: "वाक्",
        pronunciation: "vaak",
        category: "Philosophy",
        shortDef: "Sacred Speech / Divine Word",
        fullDef: "The goddess of speech, representing the power of the sacred word. Vāk is the creative force through which reality manifests; she is mother of the Vedas and essence of all mantras.",
        related: ["Saraswati", "Mantra", "Brahman"],
        hymns: ["10.125 (Devi Sukta)"]
    },
    svarga: {
        term: "Svarga",
        sanskrit: "स्वर्ग",
        pronunciation: "svar-ga",
        category: "Cosmology",
        shortDef: "Heaven / Paradise",
        fullDef: "The celestial realm where the gods dwell and righteous souls go after death. Svarga is described as a place of light, joy, and immortality, ruled by Indra.",
        related: ["Dyuloka", "Amrita", "Pitriloka"],
        hymns: ["9.113", "10.14"]
    },
    asura: {
        term: "Asura",
        sanskrit: "असुर",
        pronunciation: "a-su-ra",
        category: "Beings",
        shortDef: "Powerful Being (divine/demonic)",
        fullDef: "In early Rigveda, Asura means 'lord' or 'powerful one' and is applied to great gods like Varuna. Later, it came to denote anti-gods or demons opposed to the Devas.",
        related: ["Deva", "Daitya", "Danava"],
        hymns: ["7.86", "10.124"]
    },
    pitri: {
        term: "Pitṛ",
        sanskrit: "पितृ",
        pronunciation: "pi-tri",
        category: "Beings",
        shortDef: "Ancestors / Forefathers",
        fullDef: "The departed ancestors who reside in a special realm and receive offerings from their descendants. Honoring the Pitris through śrāddha rituals maintains family dharma.",
        related: ["Yama", "Shraddha", "Tarpana"],
        hymns: ["10.14", "10.15"]
    }
};

// =============================================
// QUIZ SYSTEM
// =============================================

const quizQuestions = [
    {
        id: 1,
        type: "deity",
        question: "Which deity is praised in the very first hymn of the Rigveda?",
        options: ["Indra", "Agni", "Varuna", "Soma"],
        correct: 1,
        explanation: "Hymn 1.1 is dedicated to Agni, the sacred fire who carries offerings to the gods.",
        difficulty: "easy"
    },
    {
        id: 2,
        type: "deity",
        question: "Who slew the dragon Vritra to release the cosmic waters?",
        options: ["Agni", "Varuna", "Indra", "Rudra"],
        correct: 2,
        explanation: "Indra slew Vritra with his thunderbolt (Vajra), releasing the waters held captive.",
        difficulty: "easy"
    },
    {
        id: 3,
        type: "concept",
        question: "What is 'Ṛta' in Vedic cosmology?",
        options: ["A type of sacrifice", "Cosmic Order/Truth", "A sacred river", "A class of priests"],
        correct: 1,
        explanation: "Ṛta is the cosmic order that governs the universe, seasons, and moral law.",
        difficulty: "medium"
    },
    {
        id: 4,
        type: "mantra",
        question: "The Gayatri Mantra appears in which Mandala?",
        options: ["Mandala I", "Mandala III", "Mandala IX", "Mandala X"],
        correct: 1,
        explanation: "The Gayatri Mantra (3.62.10) is in Mandala III, attributed to Vishvamitra.",
        difficulty: "medium"
    },
    {
        id: 5,
        type: "deity",
        question: "Which goddess represents the dawn and is described as eternally young?",
        options: ["Saraswati", "Aditi", "Ushas", "Prithvi"],
        correct: 2,
        explanation: "Ushas is the goddess of dawn, reborn beautiful each morning.",
        difficulty: "easy"
    },
    {
        id: 6,
        type: "rishi",
        question: "The Gayatri Mantra was revealed to which Rishi?",
        options: ["Vasistha", "Vishvamitra", "Atri", "Bharadvaja"],
        correct: 1,
        explanation: "Vishvamitra is the rishi of Mandala III, where the Gayatri appears.",
        difficulty: "medium"
    },
    {
        id: 7,
        type: "concept",
        question: "What does 'Soma' refer to in Vedic context?",
        options: ["A weapon", "Sacred drink/Moon", "A type of cow", "A ritual vessel"],
        correct: 1,
        explanation: "Soma is both the sacred drink that grants visions and the Moon deity.",
        difficulty: "easy"
    },
    {
        id: 8,
        type: "structure",
        question: "How many Mandalas (books) are in the Rigveda?",
        options: ["4", "7", "10", "12"],
        correct: 2,
        explanation: "The Rigveda contains 10 Mandalas with 1028 hymns total.",
        difficulty: "easy"
    },
    {
        id: 9,
        type: "deity",
        question: "Which deity is known as 'The Howler' and is a proto-form of Shiva?",
        options: ["Maruts", "Vayu", "Rudra", "Parjanya"],
        correct: 2,
        explanation: "Rudra is called 'The Howler' - a fierce storm god who later became Shiva.",
        difficulty: "medium"
    },
    {
        id: 10,
        type: "hymn",
        question: "The Nasadiya Sukta (Hymn of Creation) is found in:",
        options: ["Mandala I", "Mandala V", "Mandala VII", "Mandala X"],
        correct: 3,
        explanation: "The famous Nasadiya Sukta (10.129) is in Mandala X, exploring creation's mystery.",
        difficulty: "hard"
    },
    {
        id: 11,
        type: "deity",
        question: "Which divine twins are the physicians of the gods?",
        options: ["Mitra and Varuna", "Ashvins", "Maruts", "Ribhus"],
        correct: 1,
        explanation: "The Ashvins are divine twin horsemen known for miraculous healings.",
        difficulty: "medium"
    },
    {
        id: 12,
        type: "concept",
        question: "What is 'Yajña' in Vedic practice?",
        options: ["Sacred knowledge", "Ritual sacrifice", "Divine punishment", "Priestly class"],
        correct: 1,
        explanation: "Yajña is the ritual sacrifice central to Vedic religion, offering oblations to the gods.",
        difficulty: "easy"
    },
    {
        id: 13,
        type: "deity",
        question: "Vishnu is famous in the Rigveda for his:",
        options: ["Hundred arms", "Three strides", "Blue throat", "Dancing"],
        correct: 1,
        explanation: "Vishnu's three strides (Trivikrama) measured and established the universe.",
        difficulty: "medium"
    },
    {
        id: 14,
        type: "deity",
        question: "Which deity is the guardian of oaths and moral law?",
        options: ["Indra", "Agni", "Varuna", "Mitra"],
        correct: 2,
        explanation: "Varuna is the all-seeing guardian of Ṛta and keeper of moral law.",
        difficulty: "medium"
    },
    {
        id: 15,
        type: "concept",
        question: "What does 'Tapas' mean in Vedic context?",
        options: ["Prayer", "Heat/Austerity", "Offering", "Hymn"],
        correct: 1,
        explanation: "Tapas means 'heat' - spiritual energy generated through meditation and austerity.",
        difficulty: "hard"
    }
];

// =============================================
// BOOKMARK SYSTEM
// =============================================

let bookmarks = {
    hymns: [],
    concepts: [],
    deities: []
};

// Load bookmarks from localStorage
function loadBookmarks() {
    const saved = localStorage.getItem('rta_bookmarks');
    if (saved) {
        bookmarks = JSON.parse(saved);
    }
}

// Save bookmarks to localStorage
function saveBookmarks() {
    localStorage.setItem('rta_bookmarks', JSON.stringify(bookmarks));
}

// Toggle bookmark for a hymn
function toggleHymnBookmark(hymnId, title, sanskrit) {
    const index = bookmarks.hymns.findIndex(h => h.id === hymnId);
    if (index > -1) {
        bookmarks.hymns.splice(index, 1);
        showToast('📑 Bookmark removed');
    } else {
        bookmarks.hymns.push({
            id: hymnId,
            title: title || hymnId,
            sanskrit: sanskrit || '',
            savedAt: new Date().toISOString()
        });
        showToast('🔖 Hymn bookmarked!');
    }
    saveBookmarks();
    updateBookmarkButton(hymnId);
}

// Check if hymn is bookmarked
function isHymnBookmarked(hymnId) {
    return bookmarks.hymns.some(h => h.id === hymnId);
}

// Update bookmark button appearance
function updateBookmarkButton(hymnId) {
    const btn = document.getElementById('bookmarkBtn');
    if (btn) {
        btn.textContent = isHymnBookmarked(hymnId) ? '🔖' : '📑';
        btn.title = isHymnBookmarked(hymnId) ? 'Remove Bookmark' : 'Bookmark this Hymn';
    }
}

// =============================================
// UI FUNCTIONS
// =============================================

// Show Deity Encyclopedia Modal
function showDeityEncyclopedia(deityId = null) {
    let html = `
        <div class="modal show" id="encyclopediaModal" onclick="if(event.target===this)hideEncyclopedia()">
            <div class="panel encyclopedia-panel">
                <div class="panel-header">
                    <h2>🕉️ Deity Encyclopedia</h2>
                    <button class="close-btn" onclick="hideEncyclopedia()">✕</button>
                </div>
                <div class="panel-actions" style="text-align:center;margin-bottom:15px">
                    <button class="btn" onclick="hideEncyclopedia(true)">← Back to Menu</button>
                </div>
                <div class="encyclopedia-content">
    `;

    if (deityId && deityData[deityId]) {
        // Show specific deity
        const deity = deityData[deityId];
        html += createDeityDetailView(deity);
    } else {
        // Show deity grid
        html += `<div class="deity-grid">`;
        for (const [id, deity] of Object.entries(deityData)) {
            html += `
                <div class="deity-card" onclick="showDeityEncyclopedia('${id}')" style="border-color:${deity.color}">
                    <div class="deity-icon" style="background:${deity.color}">${deity.sanskrit.charAt(0)}</div>
                    <div class="deity-name">${deity.name}</div>
                    <div class="deity-title">${deity.title}</div>
                </div>
            `;
        }
        html += `</div>`;
    }

    html += `
                </div>
            </div>
        </div>
    `;

    document.getElementById('educationalModals').innerHTML = html;
}

function createDeityDetailView(deity) {
    return `
        <button class="back-btn" onclick="showDeityEncyclopedia()">← Back to All Deities</button>
        <div class="deity-detail" style="border-color:${deity.color}">
            <div class="deity-header" style="background:linear-gradient(135deg, ${deity.color}22, transparent)">
                <div class="deity-avatar" style="background:${deity.color}">${deity.sanskrit}</div>
                <div class="deity-info">
                    <h3>${deity.name} <span class="sanskrit">${deity.sanskrit}</span></h3>
                    <p class="deity-title-full">${deity.title}</p>
                    <p class="deity-domain">🔥 ${deity.domain}</p>
                    <p class="deity-hymns">📜 ~${deity.hymns} hymns in Rigveda</p>
                </div>
            </div>
            
            <div class="deity-section">
                <h4>📖 Description</h4>
                <p>${deity.description}</p>
            </div>
            
            <div class="deity-section">
                <h4>🔮 Symbolism</h4>
                <ul>${deity.symbolism.map(s => `<li>${s}</li>`).join('')}</ul>
            </div>
            
            <div class="deity-section">
                <h4>🎨 Iconography</h4>
                <ul>${deity.iconography.map(i => `<li>${i}</li>`).join('')}</ul>
            </div>
            
            <div class="deity-section">
                <h4>📜 Famous Hymns</h4>
                <div class="hymn-chips">
                    ${deity.famousHymns.map(h => `<span class="hymn-chip">${h}</span>`).join('')}
                </div>
            </div>
            
            <div class="deity-mantra" style="background:${deity.color}22; border-left: 4px solid ${deity.color}">
                <span class="mantra-label">Sacred Mantra:</span>
                <span class="mantra-text">${deity.mantra}</span>
            </div>
        </div>
    `;
}

function hideEncyclopedia(returnToMenu = false) {
    document.getElementById('educationalModals').innerHTML = '';
    if (returnToMenu && window.showVNOverlay) {
        window.showVNOverlay();
        // Navigate to Extras category
        setTimeout(() => {
            if (window.showExtrasCategory) window.showExtrasCategory();
        }, 100);
    }
}

// Show Concept Glossary
function showGlossary(conceptId = null) {
    let html = `
        <div class="modal show" id="glossaryModal" onclick="if(event.target===this)hideGlossary()">
            <div class="panel glossary-panel">
                <div class="panel-header">
                    <h2>📚 Vedic Glossary</h2>
                    <button class="close-btn" onclick="hideGlossary()">✕</button>
                </div>
                <div class="panel-actions" style="text-align:center;margin-bottom:15px">
                    <button class="btn" onclick="hideGlossary(true)">← Back to Menu</button>
                </div>
                <div class="glossary-content">
    `;

    if (conceptId && glossaryData[conceptId]) {
        const concept = glossaryData[conceptId];
        html += `
            <button class="back-btn" onclick="showGlossary()">← Back to Glossary</button>
            <div class="concept-detail">
                <div class="concept-header">
                    <h3>${concept.term} <span class="sanskrit">${concept.sanskrit}</span></h3>
                    <span class="category-badge">${concept.category}</span>
                </div>
                <p class="pronunciation">🔊 ${concept.pronunciation}</p>
                <p class="short-def"><strong>${concept.shortDef}</strong></p>
                <p class="full-def">${concept.fullDef}</p>
                <div class="related-terms">
                    <strong>Related:</strong> ${concept.related.join(', ')}
                </div>
                <div class="related-hymns">
                    <strong>See Hymns:</strong> ${concept.hymns.join(', ')}
                </div>
            </div>
        `;
    } else {
        // Group by category
        const categories = {};
        for (const [id, concept] of Object.entries(glossaryData)) {
            if (!categories[concept.category]) categories[concept.category] = [];
            categories[concept.category].push({ id, ...concept });
        }

        for (const [cat, concepts] of Object.entries(categories)) {
            html += `<div class="glossary-category"><h4>${cat}</h4><div class="concept-list">`;
            for (const c of concepts) {
                html += `
                    <div class="concept-item" onclick="showGlossary('${c.id}')">
                        <span class="term">${c.term}</span>
                        <span class="sanskrit-small">${c.sanskrit}</span>
                        <span class="short">${c.shortDef}</span>
                    </div>
                `;
            }
            html += `</div></div>`;
        }
    }

    html += `</div></div></div>`;
    document.getElementById('educationalModals').innerHTML = html;
}

function hideGlossary(returnToMenu = false) {
    document.getElementById('educationalModals').innerHTML = '';
    if (returnToMenu && window.showVNOverlay) {
        window.showVNOverlay();
        setTimeout(() => {
            if (window.showExtrasCategory) window.showExtrasCategory();
        }, 100);
    }
}

// Quiz System
let currentQuiz = {
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: []
};

function startQuiz(difficulty = 'all') {
    let questions = [...quizQuestions];
    if (difficulty !== 'all') {
        questions = questions.filter(q => q.difficulty === difficulty);
    }

    // Shuffle and take 10 questions
    questions = questions.sort(() => Math.random() - 0.5).slice(0, 10);

    currentQuiz = {
        questions,
        currentIndex: 0,
        score: 0,
        answers: []
    };

    showQuizQuestion();
}

function showQuizQuestion() {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    if (!q) {
        showQuizResults();
        return;
    }

    const html = `
        <div class="modal show" id="quizModal" onclick="if(event.target===this)hideQuiz()">
            <div class="panel quiz-panel">
                <div class="quiz-header">
                    <span class="quiz-progress">Question ${currentQuiz.currentIndex + 1}/${currentQuiz.questions.length}</span>
                    <span class="quiz-score">Score: ${currentQuiz.score}</span>
                </div>
                <div class="quiz-question">
                    <p>${q.question}</p>
                </div>
                <div class="quiz-options">
                    ${q.options.map((opt, i) => `
                        <button class="quiz-option" onclick="submitAnswer(${i})">${opt}</button>
                    `).join('')}
                </div>
                <div class="quiz-difficulty">
                    <span class="difficulty-${q.difficulty}">${q.difficulty.toUpperCase()}</span>
                </div>
                <div class="quiz-actions" style="text-align:center;margin-top:15px">
                    <button class="btn" onclick="hideQuiz(true)">← Quit Quiz</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('educationalModals').innerHTML = html;
}

function submitAnswer(answerIndex) {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    const isCorrect = answerIndex === q.correct;

    currentQuiz.answers.push({
        question: q.question,
        selected: answerIndex,
        correct: q.correct,
        isCorrect
    });

    if (isCorrect) {
        currentQuiz.score++;
        showToast('✅ Correct!');
    } else {
        showToast('❌ ' + q.explanation);
    }

    // Show answer feedback
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((opt, i) => {
        opt.disabled = true;
        if (i === q.correct) opt.classList.add('correct');
        if (i === answerIndex && !isCorrect) opt.classList.add('wrong');
    });

    // Next question after delay
    setTimeout(() => {
        currentQuiz.currentIndex++;
        showQuizQuestion();
    }, 1500);
}

function showQuizResults() {
    const percentage = Math.round((currentQuiz.score / currentQuiz.questions.length) * 100);
    let grade = '🥉';
    if (percentage >= 90) grade = '🏆';
    else if (percentage >= 70) grade = '🥈';
    else if (percentage >= 50) grade = '🥉';
    else grade = '📚';

    const html = `
        <div class="modal show" id="quizModal">
            <div class="panel quiz-results-panel">
                <h2>Quiz Complete! ${grade}</h2>
                <div class="score-display">
                    <span class="big-score">${currentQuiz.score}/${currentQuiz.questions.length}</span>
                    <span class="percentage">${percentage}%</span>
                </div>
                <p class="result-message">${getResultMessage(percentage)}</p>
                <div class="quiz-actions">
                    <button class="btn btn-primary" onclick="startQuiz()">Try Again</button>
                    <button class="btn" onclick="hideQuiz()">Close</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('educationalModals').innerHTML = html;
}

function getResultMessage(percentage) {
    if (percentage >= 90) return "Excellent! You have deep knowledge of the Vedas!";
    if (percentage >= 70) return "Well done! You understand the Vedic traditions well.";
    if (percentage >= 50) return "Good effort! Keep exploring the sacred hymns.";
    return "Keep studying! The wisdom of the Rishis awaits you.";
}

function hideQuiz(returnToMenu = false) {
    document.getElementById('educationalModals').innerHTML = '';
    if (returnToMenu && window.showVNOverlay) {
        window.showVNOverlay();
        setTimeout(() => {
            if (window.showExtrasCategory) window.showExtrasCategory();
        }, 100);
    }
}

// Show Bookmarks
function showBookmarks() {
    loadBookmarks();

    let html = `
        <div class="modal show" id="bookmarksModal" onclick="if(event.target===this)hideBookmarks()">
            <div class="panel bookmarks-panel">
                <div class="panel-header">
                    <h2>🔖 My Bookmarks</h2>
                    <button class="close-btn" onclick="hideBookmarks()">✕</button>
                </div>
                <div class="panel-actions" style="text-align:center;margin-bottom:15px">
                    <button class="btn" onclick="hideBookmarks(true)">← Back to Menu</button>
                </div>
                <div class="bookmarks-content">
    `;

    if (bookmarks.hymns.length === 0) {
        html += `<p class="no-bookmarks">No bookmarks yet. Tap the 📑 icon while viewing a hymn to save it!</p>`;
    } else {
        html += `<div class="bookmarks-list">`;
        for (const hymn of bookmarks.hymns) {
            html += `
                <div class="bookmark-item">
                    <div class="bookmark-info">
                        <span class="bookmark-id">${hymn.id}</span>
                        <span class="bookmark-title">${hymn.title}</span>
                    </div>
                    <button class="remove-bookmark" onclick="removeBookmark('${hymn.id}')">✕</button>
                </div>
            `;
        }
        html += `</div>`;
    }

    html += `</div></div></div>`;
    document.getElementById('educationalModals').innerHTML = html;
}

function removeBookmark(hymnId) {
    const index = bookmarks.hymns.findIndex(h => h.id === hymnId);
    if (index > -1) {
        bookmarks.hymns.splice(index, 1);
        saveBookmarks();
        showBookmarks(); // Refresh view
        showToast('Bookmark removed');
    }
}

function hideBookmarks(returnToMenu = false) {
    document.getElementById('educationalModals').innerHTML = '';
    if (returnToMenu && window.showVNOverlay) {
        window.showVNOverlay();
        setTimeout(() => {
            if (window.showExtrasCategory) window.showExtrasCategory();
        }, 100);
    }
}

// Toast helper (if not already defined)
function showToast(message) {
    if (window.toastMsg) {
        window.toastMsg(message, 2000);
    } else {
        console.log(message);
    }
}

// =============================================
// INITIALIZATION
// =============================================

// Initialize bookmarks on load
document.addEventListener('DOMContentLoaded', () => {
    loadBookmarks();
});

// Export functions globally
window.showDeityEncyclopedia = showDeityEncyclopedia;
window.hideEncyclopedia = hideEncyclopedia;
window.showGlossary = showGlossary;
window.hideGlossary = hideGlossary;
window.startQuiz = startQuiz;
window.submitAnswer = submitAnswer;
window.hideQuiz = hideQuiz;
window.showBookmarks = showBookmarks;
window.hideBookmarks = hideBookmarks;
window.toggleHymnBookmark = toggleHymnBookmark;
window.isHymnBookmarked = isHymnBookmarked;
window.removeBookmark = removeBookmark;

console.log('Educational features loaded: Encyclopedia, Glossary, Quiz, Bookmarks');
