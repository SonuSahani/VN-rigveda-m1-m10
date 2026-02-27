/* ========================================
   MANDALA 1 — SELF-CONTAINED MODULE
   Data Loading, Choice System, Codex Entries
   ======================================== */

// --- Mandala 1: multi-part JSON (see json/mandala_1_parts_registry.json) ---
const MANDALA1_REGISTRY_SOURCE = 'json/mandala_1_parts_registry.json';
const MANDALA1_PART1_SOURCE = 'json/mandala_1_part1.json';
const MANDALA1_PART1_VN_SOURCE = 'json/mandala_1_part1_vn.json';
const MANDALA1_PART2_SOURCE = 'json/mandala_1_part2.json';
const MANDALA1_PART2_VN_SOURCE = 'json/mandala_1_part2_vn.json';
const MANDALA1_PART1_FALLBACK_LIMIT = 39;
let mandala1Data = null;
let mandala1Part1VN = null;

function getMandala1DefaultRegistry() {
	return {
		version: 1,
		parts: [
			{ key: 'part1', dataPath: MANDALA1_PART1_SOURCE, vnPath: MANDALA1_PART1_VN_SOURCE, hymnStart: 1, hymnEnd: 39 },
			{ key: 'part2', dataPath: MANDALA1_PART2_SOURCE, vnPath: MANDALA1_PART2_VN_SOURCE, hymnStart: 40, hymnEnd: 77 },
			{ key: 'part3', dataPath: 'json/mandala_1_part3.json', vnPath: null, hymnStart: 78, hymnEnd: 115 },
			{ key: 'part4', dataPath: 'json/mandala_1_part4.json', vnPath: null, hymnStart: 116, hymnEnd: 153 },
			{ key: 'part5', dataPath: 'json/mandala_1_part5.json', vnPath: null, hymnStart: 154, hymnEnd: 191 }
		]
	};
}

function parseLooseRigvedaValue(rawValue) {
	const clean = String(rawValue || '').trim().replace(/,$/, '');
	if (!clean) return '';
	try {
		return JSON.parse(clean);
	} catch (err) {
		return clean.replace(/^"/, '').replace(/"$/, '');
	}
}

function getMandala1VerseText(stanza) {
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

function normalizeMandala1Stanza(stanza, index) {
	const text = getMandala1VerseText(stanza);
	if (stanza && typeof stanza === 'object' && !Array.isArray(stanza)) {
		return {
			...stanza,
			id: Number(stanza.id) || index + 1,
			text,
			english: stanza.english || text,
			translation: stanza.translation || text
		};
	}

	return {
		id: index + 1,
		text,
		english: text,
		translation: text
	};
}

function normalizeMandala1Data(data) {
	const rawHymns = Array.isArray(data && data.hymns) ? data.hymns : [];
	const hymns = rawHymns.map((hymn, hymnIndex) => {
		const rawStanzas = Array.isArray(hymn && hymn.stanzas) ? hymn.stanzas : [];
		const stanzas = rawStanzas.map((stanza, stanzaIndex) => normalizeMandala1Stanza(stanza, stanzaIndex));

		return {
			...hymn,
			id: Number(hymn && hymn.id) || hymnIndex + 1,
			dev: hymn && (hymn.dev || hymn.deity || 'Unknown'),
			hymn_gp: hymn && (hymn.hymn_gp || hymn.group || 'Mandala 1'),
			no_of_stanzas: Number(hymn && hymn.no_of_stanzas) || stanzas.length,
			stanzas
		};
	});

	const lastHymn = hymns.length ? hymns[hymns.length - 1] : null;
	const partPresentation = data && data.partPresentation ? data.partPresentation : null;

	return {
		...data,
		id: Number(data && data.id) || 1,
		name: (data && data.name) || 'Mandala 1',
		number_of_hymns: Number(data && data.number_of_hymns) || hymns.length,
		no_of_stanzas: Number(data && data.no_of_stanzas) || hymns.reduce((sum, hymn) => sum + hymn.stanzas.length, 0),
		part_label: (data && data.part_label) || (partPresentation && partPresentation.label) || 'Mandala 1 - Chapter 1 Part 1',
		partPresentation,
		start_hymn: hymns.length ? hymns[0].id : 1,
		end_hymn: lastHymn ? lastHymn.id : MANDALA1_PART1_FALLBACK_LIMIT,
		hymns
	};
}

function parseMandala1PartText(raw) {
	try {
		return normalizeMandala1Data(JSON.parse(raw));
	} catch (jsonErr) {
		const data = { id: 1, name: 'Mandala 1', number_of_hymns: 0, no_of_stanzas: 0, hymns: [] };
		let currentHymn = null;
		let inHymnBlock = false;

		raw.split(/\r?\n/).forEach(line => {
			const trimmed = line.trim();
			if (!trimmed) return;

			if (!inHymnBlock) {
				if (/^"hymns":/.test(trimmed)) {
					inHymnBlock = true;
					return;
				}
				const topMatch = trimmed.match(/^"(id|name|number_of_hymns|no_of_stanzas)":\s*(.+)$/);
				if (!topMatch) return;
				const [, key, rawValue] = topMatch;
				data[key] = parseLooseRigvedaValue(rawValue);
				return;
			}

			const stanzaMatch = trimmed.match(/^"id":\s*(\d+),\s*(.+)$/);
			if (stanzaMatch && /^"/.test(stanzaMatch[2].trim())) {
				if (!currentHymn) return;
				currentHymn.stanzas.push({
					id: Number(stanzaMatch[1]),
					text: parseLooseRigvedaValue(stanzaMatch[2])
				});
				return;
			}

			const hymnIdMatch = trimmed.match(/^"id":\s*(\d+),?$/);
			if (hymnIdMatch) {
				if (currentHymn) data.hymns.push(currentHymn);
				currentHymn = {
					id: Number(hymnIdMatch[1]),
					dev: '',
					hymn_gp: '',
					no_of_stanzas: 0,
					stanzas: []
				};
				return;
			}

			if (!currentHymn) return;

			const devMatch = trimmed.match(/^"dev":\s*(.+)$/);
			if (devMatch) {
				currentHymn.dev = parseLooseRigvedaValue(devMatch[1]);
				return;
			}

			const groupMatch = trimmed.match(/^"hymn_gp":\s*(.+)$/);
			if (groupMatch) {
				currentHymn.hymn_gp = parseLooseRigvedaValue(groupMatch[1]);
				return;
			}

			const stanzaCountMatch = trimmed.match(/^"no_of_stanzas":\s*(.+)$/);
			if (stanzaCountMatch) {
				currentHymn.no_of_stanzas = Number(parseLooseRigvedaValue(stanzaCountMatch[1])) || 0;
			}
		});

		if (currentHymn) data.hymns.push(currentHymn);
		return normalizeMandala1Data(data);
	}
}

function normalizeMandala1VNLine(line, fallbackWho = 'Narrator') {
	const rawWho = String((line && line.who) || fallbackWho).trim();
	return {
		who: rawWho === 'You' ? 'Player' : (rawWho || fallbackWho),
		text: String((line && line.text) || '').trim()
	};
}

function normalizeMandala1Part1VNData(data) {
	const normalizedHymns = {};
	const rawHymns = (data && data.hymns) || {};

	Object.keys(rawHymns).forEach(hymnId => {
		const hymnMeta = rawHymns[hymnId] || {};
		const stanzaReactions = Array.isArray(hymnMeta.stanzaReactions)
			? hymnMeta.stanzaReactions.map(block =>
				Array.isArray(block)
					? block
						.map(line => normalizeMandala1VNLine(line, 'Narrator'))
						.filter(line => line.text)
					: []
			)
			: null;
		const stanzaMantras = Array.isArray(hymnMeta.stanzaMantras)
			? hymnMeta.stanzaMantras
				.map(sm => ({
					id: Number(sm && sm.id) || 0,
					text: String((sm && sm.text) || '').trim()
				}))
				.filter(sm => sm.text)
			: null;
		normalizedHymns[hymnId] = {
			hymnId: hymnMeta.hymnId || hymnId,
			bgId: hymnMeta.bgId || '',
			atmosphere: hymnMeta.atmosphere || '',
			apsaraSprite: hymnMeta.apsaraSprite || '',
			gandharvaSprite: hymnMeta.gandharvaSprite || '',
			prelude: Array.isArray(hymnMeta.prelude)
				? hymnMeta.prelude
					.map(line => normalizeMandala1VNLine(line, 'Narrator'))
					.filter(line => line.text)
				: [],
			closing: hymnMeta.closing ? normalizeMandala1VNLine(hymnMeta.closing, 'Narrator') : null,
			choiceMode: hymnMeta.choiceMode || 'hymn',
			...(stanzaReactions ? { stanzaReactions } : {}),
			...(stanzaMantras && stanzaMantras.length ? { stanzaMantras } : {})
		};
	});

	const completionLines = data && data.part && data.part.completion && Array.isArray(data.part.completion.lines)
		? data.part.completion.lines
			.map(line => normalizeMandala1VNLine(line, 'Narrator'))
			.filter(line => line.text)
		: [];

	return {
		part: {
			...((data && data.part) || {}),
			completion: {
				...((data && data.part && data.part.completion) || {}),
				lines: completionLines
			}
		},
		hymns: normalizedHymns
	};
}

function mergeMandala1SceneEngines(e1, e2) {
	if (!e1 && !e2) return null;
	const deityRules = [...((e1 && e1.deityRules) || []), ...((e2 && e2.deityRules) || [])];
	const closingPromptRules = [...((e1 && e1.closingPromptRules) || []), ...((e2 && e2.closingPromptRules) || [])];
	return {
		version: (e2 && e2.version) || (e1 && e1.version) || 1,
		deityRules,
		closingPromptRules,
		defaultClosingPrompt:
			(e2 && e2.defaultClosingPrompt) ||
			(e1 && e1.defaultClosingPrompt) ||
			'What did these verses clear or awaken in you?'
	};
}

/**
 * Merges one part slice into base data. Hymns may be empty (stub parts still contribute sceneEngine + codex).
 */
function mergeMandala1PartData(base, partData) {
	if (!partData || typeof partData !== 'object') return base;
	const map = new Map();
	for (const h of base.hymns || []) map.set(h.id, h);
	if (Array.isArray(partData.hymns) && partData.hymns.length) {
		for (const h of partData.hymns) map.set(h.id, h);
	}
	const hymns = Array.from(map.values()).sort((a, b) => a.id - b.id);
	const p1pres = base.partPresentation || {};
	const p2pres = partData.partPresentation || {};
	const mergedEngine = mergeMandala1SceneEngines(p1pres.sceneEngine, p2pres.sceneEngine);
	const mergedCodex = {
		...(p1pres.codexEntries || {}),
		...(p2pres.codexEntries || {})
	};
	const combined = {
		...base,
		hymns,
		partPresentation: {
			...p1pres,
			sceneEngine: mergedEngine,
			codexEntries: mergedCodex
		}
	};
	delete combined.number_of_hymns;
	delete combined.no_of_stanzas;
	return normalizeMandala1Data(combined);
}

function mergeMandala1VNDataMany(vnParts) {
	let merged = null;
	let nonNullCount = 0;
	for (let i = 0; i < (vnParts || []).length; i++) {
		const v = vnParts[i];
		if (!v) continue;
		nonNullCount++;
		if (nonNullCount === 1) merged = v;
		else if (nonNullCount === 2) merged = mergeMandala1VNData(merged, v);
		else {
			merged = {
				...merged,
				hymns: { ...(merged && merged.hymns ? merged.hymns : {}), ...(v.hymns || {}) }
			};
		}
	}
	return merged;
}

function mergeMandala1VNData(part1VnNorm, part2VnNorm) {
	if (!part1VnNorm && !part2VnNorm) return null;
	if (!part1VnNorm) return part2VnNorm;
	if (!part2VnNorm || !part2VnNorm.hymns) return part1VnNorm;
	return {
		part: part1VnNorm.part,
		part2: part2VnNorm.part || null,
		hymns: {
			...(part1VnNorm.hymns || {}),
			...(part2VnNorm.hymns || {})
		}
	};
}

function buildMandala1PartBands(registry, presentationsByKey) {
	if (!registry || !Array.isArray(registry.parts)) return [];
	return registry.parts.map(spec => ({
		key: spec.key,
		hymnStart: spec.hymnStart,
		hymnEnd: spec.hymnEnd,
		presentation: presentationsByKey[spec.key] || null
	}));
}

function loadMandala1Data() {
	const registryRequest = fetch(MANDALA1_REGISTRY_SOURCE)
		.then(r => r.json())
		.catch(() => {
			console.warn('Could not load mandala_1_parts_registry.json; using embedded defaults.');
			return getMandala1DefaultRegistry();
		});

	return registryRequest.then(registryRaw => {
		let registry = registryRaw;
		if (!registry || !Array.isArray(registry.parts) || !registry.parts.length || registry.parts[0].key !== 'part1') {
			console.warn('Invalid registry; using embedded defaults.');
			registry = getMandala1DefaultRegistry();
		}
		const parts = registry.parts;
		const part1Spec = parts[0];
		const partDataRequest = fetch(part1Spec.dataPath).then(r => r.text());
		const otherSpecs = parts.slice(1);
		const partJsonPromises = otherSpecs.map(spec =>
			fetch(spec.dataPath)
				.then(r => r.json())
				.then(raw => normalizeMandala1Data(raw))
				.catch(err => {
					console.warn('Mandala 1 could not load', spec.dataPath, err);
					return null;
				})
		);
		const vnPromises = parts.map(spec =>
			spec.vnPath
				? fetch(spec.vnPath)
					.then(r => r.json())
					.then(raw => normalizeMandala1Part1VNData(raw))
					.catch(err => {
						console.warn('Could not load', spec.vnPath, err);
						return null;
					})
				: Promise.resolve(null)
		);

		return Promise.all([partDataRequest, Promise.all(partJsonPromises), Promise.all(vnPromises)])
			.then(([raw, partSlices, vnParts]) => {
				let data = parseMandala1PartText(raw);
				const presentationsByKey = {
					part1: data.partPresentation || null
				};
				otherSpecs.forEach((spec, idx) => {
					const slice = partSlices[idx];
					if (slice && slice.partPresentation) {
						presentationsByKey[spec.key] = slice.partPresentation;
					}
					if (slice) {
						data = mergeMandala1PartData(data, slice);
					}
				});
				if (typeof window !== 'undefined') {
					window.mandala1Part2Presentation = presentationsByKey.part2 || null;
					window.mandala1PartBands = buildMandala1PartBands(registry, presentationsByKey);
					window.mandala1PartPresentationByKey = presentationsByKey;
					window.mandala1PartsRegistry = registry;
				}
				mandala1Data = data;
				data.partPresentationPart2 = presentationsByKey.part2 || null;
				mandala1Part1VN = mergeMandala1VNDataMany(vnParts) || null;
				window.mandala1Data = data;
				window.mandala1Part1VN = mandala1Part1VN;
				if (mandala1Part1VN && mandala1Part1VN.part2) {
					window.mandala1Part2VNPart = mandala1Part1VN.part2;
				}
				window.mandala1PartConfig = {
					label: data.part_label,
					startHymn: data.start_hymn,
					endHymn: data.end_hymn,
					registryPath: MANDALA1_REGISTRY_SOURCE,
					parts: parts.map(p => ({
						key: p.key,
						dataPath: p.dataPath,
						vnPath: p.vnPath || null,
						hymnStart: p.hymnStart,
						hymnEnd: p.hymnEnd
					}))
				};
				if (typeof window.applyMandala1Part1Scenes === 'function') {
					window.applyMandala1Part1Scenes();
				}
				const sliceCount = partSlices.filter(Boolean).length;
				console.log(
					'Mandala 1 loaded:',
					data.hymns ? data.hymns.length : 0,
					'hymns;',
					sliceCount,
					'extra part file(s) merged'
				);
				return data;
			});
	})
		.catch(err => {
			console.warn('Could not load mandala 1 data:', err);
			return null;
		});
}

function getMandala1ChapterLimit() {
	return mandala1Data && mandala1Data.end_hymn ? mandala1Data.end_hymn : MANDALA1_PART1_FALLBACK_LIMIT;
}

function getMandala1Hymn(hymnNum) {
	if (!mandala1Data || !mandala1Data.hymns) return null;
	return mandala1Data.hymns.find(h => h.id === hymnNum);
}

function getMandala1Stanza(hymnNum, stanzaNum) {
	const hymn = getMandala1Hymn(hymnNum);
	if (!hymn || !hymn.stanzas) return null;
	return hymn.stanzas.find(s => s.id === stanzaNum);
}

function getMandala1HymnInfo(hymnNum) {
	const hymn = getMandala1Hymn(hymnNum);
	if (!hymn) return null;
	return {
		mandala: 1,
		hymn: hymnNum,
		deity: hymn.dev,
		hymnGroup: hymn.hymn_gp,
		stanzaCount: hymn.no_of_stanzas,
		stanzas: hymn.stanzas,
		partLabel: mandala1Data && mandala1Data.part_label,
		partStart: mandala1Data && mandala1Data.start_hymn,
		partEnd: mandala1Data && mandala1Data.end_hymn
	};
}

function getMandala1PartPresentation() {
	return mandala1Data && mandala1Data.partPresentation ? mandala1Data.partPresentation : null;
}

function getMandala1PartPresentationForHymn(hymnNum) {
	const n = Number(hymnNum);
	if (!Number.isFinite(n)) return getMandala1PartPresentation();
	const bands = typeof window !== 'undefined' ? window.mandala1PartBands : null;
	if (bands && bands.length) {
		for (let i = 0; i < bands.length; i++) {
			const band = bands[i];
			if (band.presentation && n >= band.hymnStart && n <= band.hymnEnd) {
				return band.presentation;
			}
		}
	}
	if (typeof window !== 'undefined' && n >= 40 && window.mandala1Part2Presentation) {
		return window.mandala1Part2Presentation;
	}
	return getMandala1PartPresentation();
}

function buildEmbeddedMandala1VNMeta(hymn) {
	if (!hymn) return null;

	const rawPrelude = hymn.hymnPrelude || hymn.prelude || hymn.openingDialogue || [];
	const rawClosing = hymn.hymnClosing || hymn.closing || hymn.closingDialogue || null;
	const hasEmbeddedMeta =
		Boolean(hymn.bgId) ||
		Boolean(hymn.atmosphere) ||
		Boolean(hymn.apsaraSprite) ||
		Boolean(hymn.gandharvaSprite) ||
		Boolean(hymn.choiceMode) ||
		(Array.isArray(rawPrelude) && rawPrelude.length > 0) ||
		Boolean(rawClosing);

	if (!hasEmbeddedMeta) return null;

	const hymnId = `1.${hymn.id}`;
	const normalized = normalizeMandala1Part1VNData({
		hymns: {
			[hymnId]: {
				hymnId,
				bgId: hymn.bgId || '',
				atmosphere: hymn.atmosphere || '',
				apsaraSprite: hymn.apsaraSprite || '',
				gandharvaSprite: hymn.gandharvaSprite || '',
				prelude: rawPrelude,
				closing: rawClosing,
				choiceMode: hymn.choiceMode || hymn.choice_mode || 'hymn'
			}
		}
	});

	return normalized.hymns[hymnId] || null;
}

function getMandala1Part1VNMeta(hymnId) {
	const hymnNum = parseInt(String(hymnId).split('.')[1], 10);
	if (Number.isFinite(hymnNum)) {
		const embeddedMeta = buildEmbeddedMandala1VNMeta(getMandala1Hymn(hymnNum));
		if (embeddedMeta) return embeddedMeta;
	}
	if (!mandala1Part1VN || !mandala1Part1VN.hymns) return null;
	return mandala1Part1VN.hymns[hymnId] || null;
}

function getMandala1Part1CompletionMeta() {
	const partPresentation = getMandala1PartPresentation();
	if (partPresentation && partPresentation.completion) {
		const normalized = normalizeMandala1Part1VNData({
			part: {
				completion: partPresentation.completion
			},
			hymns: {}
		});
		return normalized.part && normalized.part.completion ? normalized.part.completion : null;
	}
	return mandala1Part1VN && mandala1Part1VN.part ? mandala1Part1VN.part.completion : null;
}

// Expose to window for external access
window.getMandala1Hymn = getMandala1Hymn;
window.getMandala1Stanza = getMandala1Stanza;
window.getMandala1HymnInfo = getMandala1HymnInfo;
window.getMandala1ChapterLimit = getMandala1ChapterLimit;
window.getMandala1Part1VNMeta = getMandala1Part1VNMeta;
window.getMandala1PartPresentation = getMandala1PartPresentation;
window.getMandala1PartPresentationForHymn = getMandala1PartPresentationForHymn;

// --- Mandala 1 Codex Entries (fallback if part JSON has no codexEntries) ---
const m1CodexEntries = {
	'm1_agni': { title: 'Agni — The Sacred Fire', text: 'The first hymn opens with Agni, the divine fire. He is the priest of the sacrifice, the messenger between worlds, the tongue of the gods.' },
	'm1_indra': { title: 'Indra — The Thunder King', text: 'Wielder of the Vajra, slayer of Vṛtra, liberator of waters. In Mandala 1, his heroic might dominates many hymns.' },
	'm1_varuna': { title: 'Varuṇa — Guardian of Ṛta', text: 'The cosmic lawkeeper, observer of all deeds. His 1000 eyes are the stars, his noose binds the wicked.' },
	'm1_maruts': { title: 'The Maruts — Storm Warriors', text: 'Sons of Rudra, companions of Indra. They ride the winds with golden armor, bringing rain and renewal.' },
	'm1_asvins': { title: 'The Aśvins — Divine Healers', text: 'Twin horsemen who arrive at dawn. They rescue the drowning, restore the blind, heal the afflicted.' },
	'm1_usas': { title: 'Uṣas — The Dawn', text: 'Golden-haired daughter of heaven. She awakens all beings, dispels darkness, leads the sun.' },
	'm1_surya': { title: 'Sūrya — The All-Seeing Sun', text: 'The eye that sees all. His chariot rides across the sky, bringing light and vision.' },
	'm1_soma': { title: 'Soma — The Divine Nectar', text: 'Sacred plant, pressed juice, divine inspiration. Through Soma, Indra gains strength and poets find voice.' },
	'm1_visnu': { title: 'Viṣṇu — The Wide-Strider', text: 'He measured the worlds in three steps, establishing cosmic order. Guardian of Ṛta, pervader of all.' },
	'm1_rudra': { title: 'Rudra — The Howler', text: 'Father of the Maruts, fierce yet healing. His medicines cure, his wrath destroys.' }
};

function getMandala1CodexEntries() {
	const pp = getMandala1PartPresentation();
	if (pp && pp.codexEntries && Object.keys(pp.codexEntries).length) return pp.codexEntries;
	return m1CodexEntries;
}

function addM1CodexEntry(id) {
	const entries = getMandala1CodexEntries();
	if (entries[id] && window.state) {
		window.state.codex[id] = entries[id];
		if (window.updateCodexPanel) window.updateCodexPanel();
	}
}
window.addM1CodexEntry = addM1CodexEntry;

let m1StanzaButtonTimer = null;
function scheduleM1StanzaButtons(hymnId) {
	if (!window.showStanzaButtonsForHymn) return;
	if (m1StanzaButtonTimer) {
		clearTimeout(m1StanzaButtonTimer);
		m1StanzaButtonTimer = null;
	}

	m1StanzaButtonTimer = setTimeout(() => {
		m1StanzaButtonTimer = null;

		const choicesOpen = document.getElementById('choices')?.classList.contains('show');
		const genshinOpen = document.getElementById('genshinMenu')?.classList.contains('active');
		if (!choicesOpen && !genshinOpen) return;

		const hymnNum = parseInt(String(hymnId).split('.')[1], 10);
		const currentScene = (window.state && window.state.currentScene) || '';
		const currentHymn = (window.state && window.state.currentHymn) || '';
		const sameHymn = currentHymn === hymnId || (Number.isFinite(hymnNum) && currentScene.includes(`_hymn1_${hymnNum}`));
		if (!sameHymn) return;

		window.showStanzaButtonsForHymn(hymnId);
	}, 250);
}

// --- Mandala 1 Choice Functions ---
/* --- UPGRADED GENSHIN-STYLE CHOICE SYSTEM --- */
function getM1ChoiceNextScene(hymnId) {
	const currentHymn = parseInt(String(hymnId).split('.')[1], 10);
	const nextHymn = currentHymn + 1;
	const chapterLimit = getMandala1ChapterLimit();
	if (currentHymn <= chapterLimit) {
		return nextHymn <= chapterLimit ? `mandala1_hymn1_${nextHymn}` : 'mandala1_part1_completion';
	}
	return nextHymn <= 191 ? `mandala1_hymn1_${nextHymn}` : 'mandala1_conclusion';
}

function showM1HymnChoice(hymnId) {
	const nextScene = getM1ChoiceNextScene(hymnId);

	const options = [
		{
			label: 'Through feeling and devotion (Heart)',
			type: 'heart',
			action: () => {
				if (window.state) { window.state.heart += 8; window.updateHUD(); }
				addM1CodexEntry(`m1_hymn_${hymnId}_heart`);
				closeGenshinMenu();
				if (window.hideStanzaButtons) window.hideStanzaButtons();
				if (window.spawnParticles) window.spawnParticles('heart');
				if (window.enterScene) window.enterScene(nextScene);
			}
		},
		{
			label: 'Through thought and analysis (Mind)',
			type: 'mind',
			action: () => {
				if (window.state) { window.state.mind += 8; window.updateHUD(); }
				addM1CodexEntry(`m1_hymn_${hymnId}_mind`);
				closeGenshinMenu();
				if (window.hideStanzaButtons) window.hideStanzaButtons();
				if (window.spawnParticles) window.spawnParticles('mind');
				if (window.enterScene) window.enterScene(nextScene);
			}
		},
		{
			label: 'Through balance and integration (Unity)',
			type: 'unity',
			action: () => {
				if (window.state) { window.state.unity += 8; window.updateHUD(); }
				addM1CodexEntry(`m1_hymn_${hymnId}_unity`);
				closeGenshinMenu();
				if (window.hideStanzaButtons) window.hideStanzaButtons();
				if (window.spawnParticles) window.spawnParticles('unity');
				if (window.enterScene) window.enterScene(nextScene);
			}
		}
	];

	if (window.showGenshinChoice) {
		window.showGenshinChoice(`How do you experience Hymn ${hymnId}?`, options);
	} else {
		// Fallback
		console.warn('Genshin menu not found, using default');
		const choicesEl = document.getElementById('choices');
		choicesEl.classList.add('show');
		// ... (fallback logic omitted for brevity, assuming upgrade worked)
	}

	// Show stanza side-buttons only when this hymn's menu is still active.
	scheduleM1StanzaButtons(hymnId);
}
window.showM1HymnChoice = showM1HymnChoice;

// M1 Deity-specific choice functions
function showM1IndraChoice(hymnId) {
	const choicesEl = document.getElementById('choices');
	const choiceGrid = document.getElementById('choiceGrid');
	const choiceTitle = document.getElementById('choiceTitle');
	if (!choicesEl || !choiceGrid) return;

	choicesEl.classList.add('show');
	choiceTitle.textContent = `How do you approach Indra in Hymn ${hymnId}?`;
	choiceGrid.innerHTML = '';

	const mkChoice = (lbl, cb) => {
		const d = document.createElement('div');
		d.className = 'choice';
		d.textContent = lbl;
		d.onclick = cb;
		choiceGrid.appendChild(d);
	};

	const nextScene = getM1ChoiceNextScene(hymnId);

	mkChoice('With admiration for his power (Heart)', () => {
		if (window.state) { window.state.heart += 8; window.updateHUD(); }
		addM1CodexEntry('m1_indra');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With analysis of his deeds (Mind)', () => {
		if (window.state) { window.state.mind += 8; window.updateHUD(); }
		addM1CodexEntry('m1_indra');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With balanced respect for his might (Unity)', () => {
		if (window.state) { window.state.unity += 8; window.updateHUD(); }
		addM1CodexEntry('m1_indra');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});

	scheduleM1StanzaButtons(hymnId);
}
window.showM1IndraChoice = showM1IndraChoice;

function showM1VarunaChoice(hymnId) {
	const choicesEl = document.getElementById('choices');
	const choiceGrid = document.getElementById('choiceGrid');
	const choiceTitle = document.getElementById('choiceTitle');
	if (!choicesEl || !choiceGrid) return;

	choicesEl.classList.add('show');
	choiceTitle.textContent = `How do you relate to Varuṇa in Hymn ${hymnId}?`;
	choiceGrid.innerHTML = '';

	const mkChoice = (lbl, cb) => {
		const d = document.createElement('div');
		d.className = 'choice';
		d.textContent = lbl;
		d.onclick = cb;
		choiceGrid.appendChild(d);
	};

	const nextScene = getM1ChoiceNextScene(hymnId);

	mkChoice('Through his cosmic order (Heart)', () => {
		if (window.state) { window.state.heart += 8; window.updateHUD(); }
		addM1CodexEntry('m1_varuna');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('Through analysis of Ṛta (Mind)', () => {
		if (window.state) { window.state.mind += 8; window.updateHUD(); }
		addM1CodexEntry('m1_varuna');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('Through balanced justice (Unity)', () => {
		if (window.state) { window.state.unity += 8; window.updateHUD(); }
		addM1CodexEntry('m1_varuna');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});

	scheduleM1StanzaButtons(hymnId);
}
window.showM1VarunaChoice = showM1VarunaChoice;

function showM1MarutsChoice(hymnId) {
	const choicesEl = document.getElementById('choices');
	const choiceGrid = document.getElementById('choiceGrid');
	const choiceTitle = document.getElementById('choiceTitle');
	if (!choicesEl || !choiceGrid) return;

	choicesEl.classList.add('show');
	choiceTitle.textContent = `How do you experience the Maruts in Hymn ${hymnId}?`;
	choiceGrid.innerHTML = '';

	const mkChoice = (lbl, cb) => {
		const d = document.createElement('div');
		d.className = 'choice';
		d.textContent = lbl;
		d.onclick = cb;
		choiceGrid.appendChild(d);
	};

	const nextScene = getM1ChoiceNextScene(hymnId);

	mkChoice('Through their stormy energy (Heart)', () => {
		if (window.state) { window.state.heart += 8; window.updateHUD(); }
		addM1CodexEntry('m1_maruts');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('Through their natural order (Mind)', () => {
		if (window.state) { window.state.mind += 8; window.updateHUD(); }
		addM1CodexEntry('m1_maruts');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('Through their balanced power (Unity)', () => {
		if (window.state) { window.state.unity += 8; window.updateHUD(); }
		addM1CodexEntry('m1_maruts');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});

	scheduleM1StanzaButtons(hymnId);
}
window.showM1MarutsChoice = showM1MarutsChoice;

function showM1AsvinsChoice(hymnId) {
	const choicesEl = document.getElementById('choices');
	const choiceGrid = document.getElementById('choiceGrid');
	const choiceTitle = document.getElementById('choiceTitle');
	if (!choicesEl || !choiceGrid) return;

	choicesEl.classList.add('show');
	choiceTitle.textContent = `How do you call upon the Aśvins in Hymn ${hymnId}?`;
	choiceGrid.innerHTML = '';

	const mkChoice = (lbl, cb) => {
		const d = document.createElement('div');
		d.className = 'choice';
		d.textContent = lbl;
		d.onclick = cb;
		choiceGrid.appendChild(d);
	};

	const nextScene = getM1ChoiceNextScene(hymnId);

	mkChoice('With heartfelt prayer for healing (Heart)', () => {
		if (window.state) { window.state.heart += 8; window.updateHUD(); }
		addM1CodexEntry('m1_asvins');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With precise ritual words (Mind)', () => {
		if (window.state) { window.state.mind += 8; window.updateHUD(); }
		addM1CodexEntry('m1_asvins');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With balanced approach to healing (Unity)', () => {
		if (window.state) { window.state.unity += 8; window.updateHUD(); }
		addM1CodexEntry('m1_asvins');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});

	scheduleM1StanzaButtons(hymnId);
}
window.showM1AsvinsChoice = showM1AsvinsChoice;

function showM1UsasChoice(hymnId) {
	const choicesEl = document.getElementById('choices');
	const choiceGrid = document.getElementById('choiceGrid');
	const choiceTitle = document.getElementById('choiceTitle');
	if (!choicesEl || !choiceGrid) return;

	choicesEl.classList.add('show');
	choiceTitle.textContent = `How do you greet Uṣas in Hymn ${hymnId}?`;
	choiceGrid.innerHTML = '';

	const mkChoice = (lbl, cb) => {
		const d = document.createElement('div');
		d.className = 'choice';
		d.textContent = lbl;
		d.onclick = cb;
		choiceGrid.appendChild(d);
	};

	const nextScene = getM1ChoiceNextScene(hymnId);

	mkChoice('With joyful welcome (Heart)', () => {
		if (window.state) { window.state.heart += 8; window.updateHUD(); }
		addM1CodexEntry('m1_usas');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With dawn rituals (Mind)', () => {
		if (window.state) { window.state.mind += 8; window.updateHUD(); }
		addM1CodexEntry('m1_usas');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With balanced awakening (Unity)', () => {
		if (window.state) { window.state.unity += 8; window.updateHUD(); }
		addM1CodexEntry('m1_usas');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});

	scheduleM1StanzaButtons(hymnId);
}
window.showM1UsasChoice = showM1UsasChoice;

function showM1SuryaChoice(hymnId) {
	const choicesEl = document.getElementById('choices');
	const choiceGrid = document.getElementById('choiceGrid');
	const choiceTitle = document.getElementById('choiceTitle');
	if (!choicesEl || !choiceGrid) return;

	choicesEl.classList.add('show');
	choiceTitle.textContent = `How do you honor Sūrya in Hymn ${hymnId}?`;
	choiceGrid.innerHTML = '';

	const mkChoice = (lbl, cb) => {
		const d = document.createElement('div');
		d.className = 'choice';
		d.textContent = lbl;
		d.onclick = cb;
		choiceGrid.appendChild(d);
	};

	const nextScene = getM1ChoiceNextScene(hymnId);

	mkChoice('With reverence for his light (Heart)', () => {
		if (window.state) { window.state.heart += 8; window.updateHUD(); }
		addM1CodexEntry('m1_surya');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With understanding of his cycles (Mind)', () => {
		if (window.state) { window.state.mind += 8; window.updateHUD(); }
		addM1CodexEntry('m1_surya');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});
	mkChoice('With balanced solar wisdom (Unity)', () => {
		if (window.state) { window.state.unity += 8; window.updateHUD(); }
		addM1CodexEntry('m1_surya');
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene(nextScene);
	});

	scheduleM1StanzaButtons(hymnId);
}
window.showM1SuryaChoice = showM1SuryaChoice;

function showMandala1Part1Choices() {
	const choicesEl = document.getElementById('choices');
	const choiceGrid = document.getElementById('choiceGrid');
	const choiceTitle = document.getElementById('choiceTitle');
	if (!choicesEl || !choiceGrid) return;
	const partLabel = (window.mandala1PartConfig && window.mandala1PartConfig.label) || 'Mandala 1 Part 1';

	choicesEl.classList.add('show');
	choiceTitle.textContent = `${partLabel} complete. What do you do now?`;
	choiceGrid.innerHTML = '';

	const mkChoice = (label, action) => {
		const choice = document.createElement('div');
		choice.className = 'choice';
		choice.textContent = label;
		choice.onclick = action;
		choiceGrid.appendChild(choice);
	};

	mkChoice('Rest with the codex', () => {
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.openCodex) window.openCodex();
	});
	mkChoice('Replay Part 1 from Hymn 1', () => {
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.enterScene) window.enterScene('mandala1_hymn1_1');
	});
	mkChoice('Return to menu', () => {
		choicesEl.classList.remove('show');
		if (window.hideStanzaButtons) window.hideStanzaButtons();
		if (window.showMenu) window.showMenu();
	});
}
window.showMandala1Part1Choices = showMandala1Part1Choices;

// Override original choice functions if they exist from game.js - redirect M1 calls
const origShowHymnChoice = window.showHymnChoice;
const origShowIndraChoice = window.showIndraChoice;
const origShowVarunaChoice = window.showVarunaChoice;
const origShowMarutsChoice = window.showMarutsChoice;
const origShowAsvinsChoice = window.showAsvinsChoice;
const origShowUsasChoice = window.showUsasChoice;
const origShowSuryaChoice = window.showSuryaChoice;

window.showHymnChoice = function (hymnId) {
	if (hymnId && hymnId.startsWith('1.')) showM1HymnChoice(hymnId);
	else if (origShowHymnChoice) origShowHymnChoice(hymnId);
};
window.showIndraChoice = function (hymnId) {
	if (hymnId && hymnId.startsWith('1.')) showM1IndraChoice(hymnId);
	else if (origShowIndraChoice) origShowIndraChoice(hymnId);
};
window.showVarunaChoice = function (hymnId) {
	if (hymnId && hymnId.startsWith('1.')) showM1VarunaChoice(hymnId);
	else if (origShowVarunaChoice) origShowVarunaChoice(hymnId);
};
window.showMarutsChoice = function (hymnId) {
	if (hymnId && hymnId.startsWith('1.')) showM1MarutsChoice(hymnId);
	else if (origShowMarutsChoice) origShowMarutsChoice(hymnId);
};
window.showAsvinsChoice = function (hymnId) {
	if (hymnId && hymnId.startsWith('1.')) showM1AsvinsChoice(hymnId);
	else if (origShowAsvinsChoice) origShowAsvinsChoice(hymnId);
};
window.showUsasChoice = function (hymnId) {
	if (hymnId && hymnId.startsWith('1.')) showM1UsasChoice(hymnId);
	else if (origShowUsasChoice) origShowUsasChoice(hymnId);
};
window.showSuryaChoice = function (hymnId) {
	if (hymnId && hymnId.startsWith('1.')) showM1SuryaChoice(hymnId);
	else if (origShowSuryaChoice) origShowSuryaChoice(hymnId);
};

// Load Mandala 1 data when this module loads
window.mandala1DataReady = loadMandala1Data();

// Debate recording function
window.debateHymn = (hymnId, choice, line) => {
	try {
		let entries = JSON.parse(localStorage.getItem('rta_debate_log') || '[]');
		entries.push({ hymnId, choice, line, time: Date.now() });
		localStorage.setItem('rta_debate_log', JSON.stringify(entries));
	} catch (e) {
		console.error('Debate log failed:', e);
	}
};

function startHymn(hymnId) {
	if (window.state) {
		window.state.currentHymn = hymnId;
		if (hymnId === '1.1') window.state.currentMantra = 'Agniṁ īḷe purohitaṁ';
		if (window.updateHymnInfo) window.updateHymnInfo();
	}
	if (window.debateHymn) window.debateHymn(hymnId, '', '');
}

window.startMandala1Hymn = startHymn;
window.startHymn11 = function () { startHymn('1.1'); };

function summarizeMandala1VerseForHud(text) {
	return String(text || '').split(/\s+/).slice(0, 6).join(' ');
}

const mandala1BackgroundLookup = {
	bgAgni,
	bgAgniBirth,
	bgCosmicBalance,
	bgGoldenHorizonHalo,
	bgIgnite,
	bgIndraThunder1,
	bgLibraryOfHymns,
	bgRiverOfDeities,
	bgSkyOfWinds,
	bgTransition,
	bgUniversalBalanceRoom
};

const mandala1SpriteLookup = {
	apsaraBlessingPeace,
	apsaraListeningSerene,
	apsaraTeachingPose,
	gandharvaContemplativeCalm,
	gandharvaExplainingPose
};

function resolveMandala1Visual(lookup, visualId, fallbackVisual) {
	if (visualId && lookup && lookup[visualId]) return lookup[visualId];
	return fallbackVisual;
}

function getMandala1ChoiceFunctionName(choiceMode) {
	if (choiceMode === 'indra') return 'showM1IndraChoice';
	if (choiceMode === 'varuna') return 'showM1VarunaChoice';
	if (choiceMode === 'maruts') return 'showM1MarutsChoice';
	if (choiceMode === 'asvins') return 'showM1AsvinsChoice';
	if (choiceMode === 'usas') return 'showM1UsasChoice';
	if (choiceMode === 'surya') return 'showM1SuryaChoice';
	return 'showM1HymnChoice';
}

function matchesSceneDeityRule(deityLower, match) {
	if (!match || typeof match !== 'object') return false;
	if (match.equals !== undefined) {
		return deityLower === String(match.equals).toLowerCase().trim();
	}
	if (match.includes !== undefined) {
		return deityLower.includes(String(match.includes).toLowerCase());
	}
	if (match.notIncludes !== undefined) {
		return !deityLower.includes(String(match.notIncludes).toLowerCase());
	}
	if (Array.isArray(match.all)) {
		return match.all.every(m => matchesSceneDeityRule(deityLower, m));
	}
	if (Array.isArray(match.any)) {
		return match.any.some(m => matchesSceneDeityRule(deityLower, m));
	}
	return false;
}

function applySceneEngineSet(profile, set) {
	if (!set || typeof set !== 'object') return;
	if (set.bgId) {
		profile.bg = resolveMandala1Visual(mandala1BackgroundLookup, set.bgId, profile.bg);
	}
	if (set.atmosphere) profile.atmosphere = set.atmosphere;
	if (set.choiceFn) profile.choiceFn = set.choiceFn;
	if (Object.prototype.hasOwnProperty.call(set, 'codexId')) profile.codexId = set.codexId;
	if (set.primarySpeaker) profile.primarySpeaker = set.primarySpeaker;
	if (set.secondarySpeaker) profile.secondarySpeaker = set.secondarySpeaker;
}

function getMandala1SceneProfile(hymn) {
	const hymnId = `1.${hymn.id}`;
	const deity = String((hymn && hymn.dev) || '').toLowerCase();
	const vnMeta = getMandala1Part1VNMeta(hymnId);
	const partPresentation = getMandala1PartPresentationForHymn(hymn && hymn.id);
	const profile = {
		bg: resolveMandala1Visual(
			mandala1BackgroundLookup,
			partPresentation && partPresentation.defaultBgId,
			bgAgni
		),
		atmosphere: (partPresentation && partPresentation.defaultAtmosphere) || 'fire',
		choiceFn: 'showM1HymnChoice',
		codexId: deity.includes('agni') ? 'm1_agni' : '',
		primarySpeaker: 'Apsara',
		secondarySpeaker: 'Gandharva',
		apsaraSprite: resolveMandala1Visual(
			mandala1SpriteLookup,
			partPresentation && partPresentation.defaultApsaraSprite,
			apsaraTeachingPose
		),
		gandharvaSprite: resolveMandala1Visual(
			mandala1SpriteLookup,
			partPresentation && partPresentation.defaultGandharvaSprite,
			gandharvaExplainingPose
		),
		prelude: [],
		closing: null,
		stanzaReactions: null,
		stanzaMantras: null
	};

	const engine = mandala1Data && mandala1Data.partPresentation && mandala1Data.partPresentation.sceneEngine;
	const useJsonRules = engine && Array.isArray(engine.deityRules) && engine.deityRules.length;
	if (useJsonRules) {
		for (const rule of engine.deityRules) {
			if (rule && matchesSceneDeityRule(deity, rule.match)) {
				applySceneEngineSet(profile, rule.set);
				break;
			}
		}
	} else {
		if (deity === 'indra') {
			profile.bg = bgIndraThunder1;
			profile.atmosphere = 'ether';
			profile.choiceFn = 'showM1IndraChoice';
			profile.codexId = 'm1_indra';
			profile.primarySpeaker = 'Gandharva';
			profile.secondarySpeaker = 'Apsara';
		} else if (deity.includes('maruts')) {
			profile.bg = bgSkyOfWinds;
			profile.atmosphere = 'ether';
			profile.choiceFn = 'showM1MarutsChoice';
			profile.codexId = 'm1_maruts';
		} else if (deity.includes('asvin')) {
			profile.bg = bgRiverOfDeities;
			profile.atmosphere = 'ether';
			profile.choiceFn = 'showM1AsvinsChoice';
			profile.codexId = 'm1_asvins';
			profile.primarySpeaker = 'Gandharva';
			profile.secondarySpeaker = 'Apsara';
		} else if (deity.includes('surya')) {
			profile.bg = bgGoldenHorizonHalo;
			profile.atmosphere = 'ether';
			profile.choiceFn = 'showM1SuryaChoice';
			profile.codexId = 'm1_surya';
		} else if (deity.includes('usas')) {
			profile.bg = bgGoldenHorizonHalo;
			profile.atmosphere = 'ether';
			profile.choiceFn = 'showM1UsasChoice';
			profile.codexId = 'm1_usas';
		} else if (deity.includes('varuna') && !deity.includes('indra')) {
			profile.bg = bgUniversalBalanceRoom;
			profile.atmosphere = 'ether';
			profile.choiceFn = 'showM1VarunaChoice';
			profile.codexId = 'm1_varuna';
			profile.primarySpeaker = 'Gandharva';
			profile.secondarySpeaker = 'Apsara';
		} else if (deity.includes('vayu')) {
			profile.bg = bgSkyOfWinds;
			profile.atmosphere = 'ether';
		} else if (deity.includes('sarasvati') || deity.includes('brahma')) {
			profile.bg = bgLibraryOfHymns;
			profile.atmosphere = 'ether';
		} else if (deity.includes('visvedevas') || deity.includes('all the gods')) {
			profile.bg = bgRiverOfDeities;
			profile.atmosphere = 'ether';
		}
	}

	if (vnMeta) {
		profile.bg = resolveMandala1Visual(mandala1BackgroundLookup, vnMeta.bgId, profile.bg);
		profile.atmosphere = vnMeta.atmosphere || profile.atmosphere;
		profile.apsaraSprite = resolveMandala1Visual(mandala1SpriteLookup, vnMeta.apsaraSprite, profile.apsaraSprite);
		profile.gandharvaSprite = resolveMandala1Visual(mandala1SpriteLookup, vnMeta.gandharvaSprite, profile.gandharvaSprite);
		profile.choiceFn = getMandala1ChoiceFunctionName(vnMeta.choiceMode || 'hymn');
		profile.prelude = Array.isArray(vnMeta.prelude) ? vnMeta.prelude : [];
		profile.closing = vnMeta.closing || null;
		if (Array.isArray(vnMeta.stanzaReactions) && vnMeta.stanzaReactions.length) {
			profile.stanzaReactions = vnMeta.stanzaReactions;
		}
		if (Array.isArray(vnMeta.stanzaMantras) && vnMeta.stanzaMantras.length) {
			profile.stanzaMantras = vnMeta.stanzaMantras;
		}

		const guideSpeakers = profile.prelude
			.map(line => line.who)
			.filter(who => who === 'Apsara' || who === 'Gandharva');
		if (guideSpeakers.length) {
			profile.primarySpeaker = guideSpeakers[0];
			const alternateSpeaker = guideSpeakers.find(who => who !== profile.primarySpeaker);
			if (alternateSpeaker) {
				profile.secondarySpeaker = alternateSpeaker;
			}
		}
	}

	return profile;
}

function applyMandala1SpeakerVisuals(speakerName, profile) {
	if (profile && profile.bg) switchBG(profile.bg);
	if (window.setAtmosphere) {
		window.setAtmosphere((profile && profile.atmosphere) || 'ether');
	}

	if (speakerName === 'Apsara') {
		const apsaraVisual = (profile && profile.apsaraSprite) || apsaraTeachingPose;
		switchSprite('apsara', apsaraVisual);
		setSpriteEmotion(apsaraVisual, 'thoughtful');
		hideSprite(player);
	} else if (speakerName === 'Gandharva') {
		const gandharvaVisual = (profile && profile.gandharvaSprite) || gandharvaExplainingPose;
		switchSprite('gandharva', gandharvaVisual);
		setSpriteEmotion(gandharvaVisual, 'thoughtful');
		hideSprite(player);
	} else if (speakerName === 'Player') {
		showSprite(player);
	}
}

function getMandala1ClosingPrompt(hymn) {
	const deity = String((hymn && hymn.dev) || '').toLowerCase();
	const engine = mandala1Data && mandala1Data.partPresentation && mandala1Data.partPresentation.sceneEngine;
	if (engine && Array.isArray(engine.closingPromptRules) && engine.closingPromptRules.length) {
		for (const rule of engine.closingPromptRules) {
			if (rule && matchesSceneDeityRule(deity, rule.match)) return rule.prompt;
		}
		if (engine.defaultClosingPrompt) return engine.defaultClosingPrompt;
	}
	if (deity.includes('agni')) return 'What has this fire clarified in you?';
	if (deity === 'indra') return 'What strength or resistance stirred in you here?';
	if (deity.includes('maruts')) return 'What movement or release do you carry onward?';
	if (deity.includes('asvin')) return 'What in you asks for healing now?';
	if (deity.includes('varuna')) return 'What truth or order has settled in you?';
	if (deity.includes('surya') || deity.includes('usas')) return 'What light has become visible to you?';
	return 'What did these verses clear or awaken in you?';
}

function buildMandala1DialogueScene(line, hymnId, profile, hudText, options = {}) {
	const speakerName = (line && line.who) || 'Narrator';
	const sceneText = (line && line.text) || '';
	const resetVerseUi = Boolean(options.resetVerseUi);
	const addCodex = Boolean(options.addCodex);
	const onAction = typeof options.onAction === 'function' ? options.onAction : null;
	const afterText = typeof options.afterText === 'function' ? options.afterText : null;

	const scene = {
		who: speakerName,
		text: sceneText,
		action: () => {
			if (resetVerseUi) {
				if (window.hideStanzaButtons) window.hideStanzaButtons();
				if (window.hideStanzaDisplay) window.hideStanzaDisplay();
			}

			if (window.state) {
				window.state.currentHymn = hymnId;
				window.state.currentMantra = hudText;
			}
			if (window.updateHymnInfo) window.updateHymnInfo(hymnId, hudText);
			if (addCodex && profile.codexId) addM1CodexEntry(profile.codexId);

			if (speakerName === 'Narrator') {
				if (profile && profile.bg) switchBG(profile.bg);
				if (window.setAtmosphere) window.setAtmosphere((profile && profile.atmosphere) || 'ether');
				hideSprite(player);
			} else {
				applyMandala1SpeakerVisuals(speakerName, profile);
			}

			if (onAction) onAction();
		}
	};

	if (afterText) scene.afterText = afterText;
	return scene;
}

function buildMandala1Part1HymnScene(hymn) {
	const hymnId = `1.${hymn.id}`;
	const verseCount = Array.isArray(hymn.stanzas) ? hymn.stanzas.length : 0;
	const deityLabel = hymn.dev || 'the divine';
	const hymnGroup = hymn.hymn_gp || 'Mandala 1';
	const profile = getMandala1SceneProfile(hymn);
	const entryVerse = verseCount ? getMandala1VerseText(hymn.stanzas[0]) : '';
	const entryHudText = summarizeMandala1VerseForHud(entryVerse) || deityLabel;
	const preludeLines = profile.prelude.length ? profile.prelude : [
		{
			who: 'Narrator',
			text: `Mandala I, Chapter 1 Part 1. Hymn ${hymn.id} turns toward ${deityLabel} through ${verseCount} verses from ${hymnGroup}.`
		},
		{
			who: profile.primarySpeaker,
			text: `We will stay with the verses themselves first. Let Hymn ${hymn.id} speak before we answer it.`
		}
	];
	const preludeScenes = preludeLines.map((line, index) => buildMandala1DialogueScene(
		line,
		hymnId,
		profile,
		entryHudText,
		{
			resetVerseUi: index === 0,
			addCodex: index === 0
		}
	));
	const scenesForVerses = (hymn.stanzas || []).reduce((scenes, stanza, index) => {
		const speakerName = stanza.speaker || (index % 2 === 0 ? profile.primarySpeaker : profile.secondarySpeaker);
		let verseText = String(stanza.displayText || getMandala1VerseText(stanza)).trim();
		let stanzaIdNum = Number(stanza.id) || index + 1;
		const vnMetaMantra = profile.stanzaMantras && profile.stanzaMantras[index];
		if (vnMetaMantra) {
			const nid = Number(vnMetaMantra.id);
			if (nid > 0) stanzaIdNum = nid;
			const t = String(vnMetaMantra.text || '').trim();
			if (t) verseText = t;
		}
		const hudText = summarizeMandala1VerseForHud(verseText);
		const hasStanzaTeaching =
			Array.isArray(profile.stanzaReactions) && profile.stanzaReactions.length > index;
		if (Array.isArray(stanza.beats) && stanza.beats.length) {
			stanza.beats
				.filter(beat => beat && String(beat.text || '').trim())
				.forEach(beat => {
					scenes.push(buildMandala1DialogueScene(
						{
							who: beat.who || speakerName,
							text: String(beat.text || '').trim()
						},
						hymnId,
						profile,
						hudText || deityLabel
					));
				});
			const rxBeats = profile.stanzaReactions && profile.stanzaReactions[index];
			if (Array.isArray(rxBeats) && rxBeats.length) {
				rxBeats.forEach(line => {
					scenes.push(buildMandala1DialogueScene(line, hymnId, profile, hudText || deityLabel));
				});
			}
			return scenes;
		}

		let mantraWho = speakerName;
		let mantraBody = verseText;
		if (hasStanzaTeaching) {
			mantraWho = stanza.speaker || (index % 2 === 0 ? 'Apsara' : 'Gandharva');
			mantraBody = `Hymn ${hymn.id} · Verse ${stanzaIdNum} — ${verseText}`;
		}

		scenes.push(buildMandala1DialogueScene(
			{
				who: mantraWho,
				text: mantraBody
			},
			hymnId,
			profile,
			hudText || deityLabel
		));

		if (stanza.responseText) {
			scenes.push(buildMandala1DialogueScene(
				{
					who: stanza.responseWho || profile.secondarySpeaker,
					text: stanza.responseText
				},
				hymnId,
				profile,
				hudText || deityLabel
			));
		}

		const rx = profile.stanzaReactions && profile.stanzaReactions[index];
		if (Array.isArray(rx) && rx.length) {
			rx.forEach(line => {
				scenes.push(buildMandala1DialogueScene(line, hymnId, profile, hudText || deityLabel));
			});
		}

		return scenes;
	}, []);
	const closingLine = profile.closing || {
		who: profile.secondarySpeaker,
		text: `You have walked the verses of Hymn ${hymn.id}. ${getMandala1ClosingPrompt(hymn)}`
	};
	const closingScene = buildMandala1DialogueScene(
		closingLine,
		hymnId,
		profile,
		entryHudText,
		{
			afterText: () => {
				if (typeof window[profile.choiceFn] === 'function') {
					window[profile.choiceFn](hymnId);
				} else if (window.showM1HymnChoice) {
					window.showM1HymnChoice(hymnId);
				}
			}
		}
	);

	return [
		...preludeScenes,
		...scenesForVerses,
		closingScene
	];
}

function buildMandala1Part1CompletionScene() {
	const completionMeta = getMandala1Part1CompletionMeta();
	const completionLines = completionMeta && Array.isArray(completionMeta.lines) && completionMeta.lines.length
		? completionMeta.lines
		: [
			{ who: 'Narrator', text: 'Mandala I, Chapter 1 Part 1 settles into stillness. The verses remain, but the first gathering has closed.' },
			{ who: 'Apsara', text: '"You did not pass quickly through these hymns. You stayed with their verses, and that patience is part of the rite."' },
			{ who: 'Gandharva', text: '"Now let what you heard settle into clarity. Curiosity may continue, but the first part has reached its natural pause."' },
			{ who: 'Apsara', text: '"Take rest, open the codex, or return to the beginning of Part 1 when you are ready."' }
		];
	const completionProfile = {
		bg: resolveMandala1Visual(
			mandala1BackgroundLookup,
			completionMeta && completionMeta.bgId,
			bgTransition
		),
		atmosphere: (completionMeta && completionMeta.atmosphere) || 'ether',
		apsaraSprite: apsaraBlessingPeace,
		gandharvaSprite: gandharvaContemplativeCalm
	};
	const completionHymnId = `1.${getMandala1ChapterLimit()}`;
	const completionHudText = (window.mandala1PartConfig && window.mandala1PartConfig.label) || 'Mandala 1 Part 1';

	return completionLines.map((line, index) => buildMandala1DialogueScene(
		line,
		completionHymnId,
		completionProfile,
		completionHudText,
		{
			resetVerseUi: index === 0,
			afterText: index === completionLines.length - 1
				? () => {
					if (window.showMandala1Part1Choices) window.showMandala1Part1Choices();
				}
				: null
		}
	));
}

function applyMandala1Part1Scenes() {
	if (!mandala1Data || !Array.isArray(mandala1Data.hymns)) return;
	if (!window.scenes) return;

	mandala1Data.hymns.forEach(hymn => {
		window.scenes[`mandala1_hymn1_${hymn.id}`] = buildMandala1Part1HymnScene(hymn);
	});
	window.scenes.mandala1_part1_completion = buildMandala1Part1CompletionScene();
	window.m1Part1ScenesReady = true;
}
window.applyMandala1Part1Scenes = applyMandala1Part1Scenes;

/* ---------- COMPLETE MANDALA I SCENES - All 191 Hymns ---------- */
const scenes = {
	// ========== NEW GAME FLOW: Tutorial → Mandala Unlock → Game ==========

	game_tutorial: [
		// Scene 1: Welcome
		{ who: 'Narrator', text: 'The cosmic light settles around you. Two figures emerge from the radiance...', action: () => { switchBG(bgAwaken); if (window.setAtmosphere) setAtmosphere('ether'); } },
		{ who: 'Apsara', text: '"Welcome, Seeker. You have stepped into the realm of the Rigveda."', action: () => { switchSprite('apsara', apsaraGuidingGlow); setSpriteEmotion(apsaraGuidingGlow, 'happy'); } },
		{ who: 'Gandharva', text: '"Before your journey through the Mandalas begins, allow us to guide you."', action: () => { switchSprite('gandharva', gandharvaExplainingPose); setSpriteEmotion(gandharvaExplainingPose, 'thoughtful'); } },

		// Scene 2: What is Rigveda
		{ who: 'Apsara', text: '"The Rigveda is the Book of Divine Hymns — 1,028 sacred verses spanning 10 Mandalas."', action: () => { switchSprite('apsara', apsaraTeachingPose); setSpriteEmotion(apsaraTeachingPose, 'serious'); } },
		{ who: 'Gandharva', text: '"Each hymn is a doorway to understanding creation, the gods, and your own soul."', action: () => { switchSprite('gandharva', gandharvaContemplativeCalm); setSpriteEmotion(gandharvaContemplativeCalm, 'thoughtful'); } },

		// Scene 3: Your Path (Bhakti, Jnana, Yoga)
		{ who: 'Apsara', text: '"Your choices will shape how you experience these hymns. There are three paths:"', action: () => { switchSprite('apsara', apsaraRevelationLight); setSpriteEmotion(apsaraRevelationLight, 'happy'); } },
		{
			who: 'Apsara', text: '"❤️ Bhakti (Grace) — the way of feeling, devotion, and emotional resonance."', action: () => {
				if (window.spawnParticles) spawnParticles('heart');
				if (window.BrandingManager) BrandingManager.highlightUI('gameHUD', true); // Highlight HUD
			}
		},
		{
			who: 'Gandharva', text: '"🧠 Jnana (Wisdom) — the way of thought, analysis, and intellectual understanding."', action: () => {
				switchSprite('gandharva', gandharvaTeachingGesture); setSpriteEmotion(gandharvaTeachingGesture, 'serious');
				if (window.spawnParticles) spawnParticles('mind');
			}
		},
		{
			who: 'Apsara', text: '"⚖️ Yoga (Balance) — the way of integrating both heart and mind."', action: () => {
				switchSprite('apsara', apsaraBlessingPeace); setSpriteEmotion(apsaraBlessingPeace, 'happy');
				if (window.spawnParticles) spawnParticles('unity');
				if (window.BrandingManager) BrandingManager.highlightUI('gameHUD', false); // Stop HUD Highlight
			}
		},

		// Scene 4: Choices Matter
		{ who: 'Gandharva', text: '"When you face a choice, your decision affects your stats. These shape your journey and its conclusion."', action: () => { switchSprite('gandharva', gandharvaExplainingPose); } },
		{ who: 'Apsara', text: '"There is no wrong path — only your path. The hymns respond to how you approach them."', action: () => { switchSprite('apsara', apsaraGuidingGlow); setSpriteEmotion(apsaraGuidingGlow, 'thoughtful'); } },

		// Scene 5: Codex & HUD
		{
			who: 'Gandharva', text: '"As you progress, you will unlock entries in the Codex — knowledge collected on your journey."', action: () => {
				switchSprite('gandharva', gandharvaGuiding); setSpriteEmotion(gandharvaGuiding, 'happy');
				if (window.BrandingManager) BrandingManager.highlightUI('codexBtn', true); // Highlight Codex
			}
		},
		{
			who: 'Apsara', text: '"Your current stats are shown in the corner. Watch them grow as you make choices."', action: () => {
				updateHUD();
				if (window.BrandingManager) BrandingManager.highlightUI('codexBtn', false); // Stop Codex
			}
		},

		// Scene 6: Tips
		{
			who: 'Gandharva', text: '"💡 Tip: Use the menu to save your progress, or change your settings."', action: () => {
				switchSprite('gandharva', gandharvaListeningSerene); setSpriteEmotion(gandharvaListeningSerene, 'thoughtful');
				if (window.BrandingManager) BrandingManager.highlightUI('vnMenuBtn', true); // Highlight Menu
			}
		},
		{
			who: 'Apsara', text: '"💡 And click NEXT to advance dialogue. Let us begin."', action: () => {
				switchSprite('apsara', apsaraTeachingPose);
				if (window.BrandingManager) {
					BrandingManager.highlightUI('vnMenuBtn', false); // Stop Menu
					BrandingManager.highlightUI('nextBtn', true); // Highlight Next
				}
			}
		},

		// Scene 7: Ready
		{
			who: 'Gandharva', text: '"You are now ready, Seeker. The first Mandala awaits."', action: () => {
				switchSprite('gandharva', gandharvaBlessingLight); setSpriteEmotion(gandharvaBlessingLight, 'happy');
				if (window.BrandingManager) BrandingManager.highlightUI('nextBtn', false); // Stop Next
			}
		},
		{
			who: 'Apsara', text: '"Let us unlock the gates to Mandala I — The Realm of Agni."', action: () => {
				switchSprite('apsara', apsaraRevelationLight); setSpriteEmotion(apsaraRevelationLight, 'happy');
				enterScene('mandala1_unlock');
			}
		}
	],

	mandala1_unlock: [
		{
			who: '', text: '...', action: () => {
				// Hide everything for cleaner unlock
				switchBG(bgAgni);
				hideSprite(apsara); hideSprite(gandharva); hideSprite(player);
				document.querySelectorAll('.sprite.apsara, .sprite.gandharva').forEach(s => s.classList.remove('show'));
				if (window.setAtmosphere) setAtmosphere('fire');

				// Trigger Branding Unlock Screen
				if (window.BrandingManager) {
					BrandingManager.showUnlock({}, () => {
						// Callback when "ENTER MANDALA" is clicked
						state.mandala = 1;
						updateHUD();
						enterScene('intro_cinematic');
					});
				} else {
					// Fallback if BrandingManager missing
					enterScene('intro_cinematic');
				}
			}
		}
	],

	// Original scenes
	intro_cinematic: [
		{ who: '', text: '…', bg: 'bgSilence', action: () => { switchBG(bgSilence); showSprite(player); unlockAchievement('firstSteps'); if (window.setAtmosphere) setAtmosphere('void'); } },
		{ who: 'Narrator', text: 'In the beginning, there was no earth, no sky.\nOnly silence — breathing light within itself.', action: () => { switchBG(bgWhisper); showCinematicLine(0); } },
		{ who: 'Narrator', text: 'From that silence came a whisper.\nFrom whisper — flame.\nAnd from flame — the hymn.', action: () => { showCinematicLine(1); if (window.setAtmosphere) setAtmosphere('fire'); } },
		{ who: 'Narrator', text: 'You awaken where verses are born — the Ether of Ṛta.\nYour memory is smoke. Your name, unknown.', action: () => { switchBG(bgAwaken); showCinematicLine(2); if (window.setAtmosphere) setAtmosphere('ether'); } },
		{ who: '???', text: 'A voice sings through the light — delicate, ancient.', action: () => { switchBG(bgAwaken); showCinematicLine(3); switchSprite('apsara', apsaraListeningSerene); setSpriteEmotion(apsaraListeningSerene, 'thoughtful'); } },
		{ who: 'Apsara', text: '"Seeker of Flame... your heart still remembers."', action: () => { switchSprite('apsara', apsaraBlessingPeace); setSpriteEmotion(apsaraBlessingPeace, 'happy'); } },
		{ who: 'Gandharva', text: '"And your mind still listens. You are between knowing and being."', action: () => { switchSprite('gandharva', gandharvaListeningSerene); setSpriteEmotion(gandharvaListeningSerene, 'serious'); } },
		{ who: 'Apsara', text: '"Before we guide you through the Mandalas, tell us…"', action: () => { switchSprite('apsara', apsaraGuidingGlow); setSpriteEmotion(apsaraGuidingGlow, 'thoughtful'); showIntroChoice(); } }
	],
	mandala1_opening: [
		{ who: 'Narrator', text: 'The light around you becomes flame — dancing, alive.\nYou step into the first Mandala — the Realm of Agni.', action: () => { switchBG(bgAgni); hideSprite(player); switchSprite('apsara', apsaraReverentPose); switchSprite('gandharva', gandharvaReverentPose); if (window.setAtmosphere) setAtmosphere('fire'); } },
		{ who: 'Apsara', text: '"Agni — the divine fire, priest of the sacrifice, messenger between realms."', action: () => { switchSprite('apsara', apsaraTeachingPose); setSpriteEmotion(apsaraTeachingPose, 'serious'); } },
		{ who: 'You', text: '"Why does the Rigveda begin with fire?"', action: () => { } },
		{ who: 'Gandharva', text: '"Because fire is the tongue of sacrifice. Nothing reaches the gods without passing through Agni."', action: () => { switchSprite('gandharva', gandharvaContemplativeCalm); setSpriteEmotion(gandharvaContemplativeCalm, 'thoughtful'); } },
		{
			who: 'Apsara', text: '"The first verse calls: `Agniṁ īḷe purohitaṁ yajñasya devaṁ ṛtvijam.`"',
			action: () => {
				switchSprite('apsara', apsaraRevelationLight);
				setSpriteEmotion(apsaraRevelationLight, 'happy');
				state.currentMantra = "Agniṁ īḷe purohitaṁ";
				updateHymnInfo();
				if (window.showStanzaDocked) showStanzaDocked('<span class="qte-word" onclick="triggerQTE(this)">Agniṁ</span> īḷe <span class="tooltip-word" data-tip="Priest/Leader">purohitaṁ</span> <span class="tooltip-word" data-tip="Of Sacrifice">yajñasya</span> devaṁ ṛtvijam', 'Hymn 1.1');
			}
		},
		{
			who: 'Gandharva', text: '"Praise the Fire — the Priest — the Divine who kindles creation."\n"Feel it. Do you perceive the heat or the harmony?"',
			action: () => {
				if (window.hideStanzaDocked) hideStanzaDocked();
				switchSprite('gandharva', gandharvaExplainingPose);
				setSpriteEmotion(gandharvaExplainingPose, 'thoughtful');
				showMandala1Approach(); // This could also be upgraded to Genshin style if desired
			}
		}
	],
	mandala1_scene_ritual: [
		{ who: 'Narrator', text: 'You stand before the sacred fire. The flames dance, awaiting your offering.', action: () => { switchBG(bgIgnite); switchSprite('apsara', apsaraReverentPose); setSpriteEmotion(apsaraReverentPose, 'thoughtful'); } },
		{ who: 'Apsara', text: '"The ritual is not just action, but intention made manifest."', action: () => { switchSprite('apsara', apsaraTeachingPose); setSpriteEmotion(apsaraTeachingPose, 'serious'); } },
		{ who: 'Gandharva', text: '"What you offer here shapes the connection between worlds."', action: () => { switchSprite('gandharva', gandharvaExplainingPose); setSpriteEmotion(gandharvaExplainingPose, 'thoughtful'); } },
		{ who: 'Apsara', text: '"Choose your offering wisely."', action: () => { switchSprite('apsara', apsaraGuidingGlow); setSpriteEmotion(apsaraGuidingGlow, 'happy'); showRitualChoice(); } }
	],
	mandala1_scene_soma: [
		{ who: 'Narrator', text: 'The Soma flows — golden nectar of the gods, essence of inspiration.', action: () => { switchBG(bgSomaDreamRealm); switchSprite('gandharva', gandharvaContemplativeCalm); setSpriteEmotion(gandharvaContemplativeCalm, 'thoughtful'); } },
		{ who: 'Gandharva', text: '"Soma is both plant and deity, both substance and spirit."', action: () => { switchSprite('gandharva', gandharvaExplainingPose); setSpriteEmotion(gandharvaExplainingPose, 'serious'); } },
		{ who: 'Apsara', text: '"It opens the doors of perception, allowing communion with the divine."', action: () => { switchSprite('apsara', apsaraRevelationLight); setSpriteEmotion(apsaraRevelationLight, 'thoughtful'); } },
		{ who: 'Gandharva', text: '"Through Soma, Indra gains his strength. Through Soma, poets find their voice."', action: () => { switchSprite('gandharva', gandharvaResonanceAura); setSpriteEmotion(gandharvaResonanceAura, 'happy'); } },
		{ who: 'Apsara', text: '"Let us continue deeper into the hymns."', action: () => { switchSprite('apsara', apsaraGuidingGlow); setSpriteEmotion(apsaraGuidingGlow, 'serious'); startMantraPuzzle(); } }
	],

	// Family of Madhuchchhandas (Hymns 1.1–1.19: Agni-Focused Invocations)
	mandala1_hymn1_1: [
		{ who: 'Apsara', text: '"We begin with the first hymn, the spark that ignites all others. Agni, the divine priest."', action: () => { switchBG(bgAgni); switchSprite('apsara', apsaraTeachingPose); setSpriteEmotion(apsaraTeachingPose, 'serious'); state.currentHymn = '1.1'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Agnim īḷe purohitam...` I praise Agni, the chosen priest, the minister of sacrifice."', action: () => { switchSprite('gandharva', gandharvaExplainingPose); setSpriteEmotion(gandharvaExplainingPose, 'thoughtful'); } },
		{ who: 'You', text: '"What makes Agni the ‘chosen priest’?"', action: () => { } },
		{ who: 'Apsara', text: '"He is the herald between worlds — the carrier of offerings. Without him, no prayer reaches the gods."', action: () => { } },
		{ who: 'Gandharva', text: '"He transforms the material into the spiritual. The physical offering becomes divine food."', action: () => { } },
		{ who: 'Apsara', text: '"Do you feel his warmth?"', action: () => { switchSprite('apsara', apsaraBlessingPeace); setSpriteEmotion(apsaraBlessingPeace, 'happy'); showHymnChoice('1.1'); } }
	],
	mandala1_hymn1_2: [
		{ who: 'Apsara', text: '"Now the wind stirs — Vayu, bearer of breath and prayer."', action: () => { switchBG(bgSkyOfWinds); switchSprite('apsara', apsaraListeningSerene); setSpriteEmotion(apsaraListeningSerene, 'thoughtful'); state.currentHymn = '1.2'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Vāyoṃ śūcīnā śucayo na ā gahi...` Come, Vayu, pure one, to our praise."', action: () => { switchSprite('gandharva', gandharvaExplainingPose); setSpriteEmotion(gandharvaExplainingPose, 'serious'); } },
		{ who: 'You', text: '"Wind carries prayer?"', action: () => { } },
		{ who: 'Apsara', text: '"Yes. The air carries the offering upward. Breath, speech, and wind are one."', action: () => { } },
		{ who: 'Gandharva', text: '"In this verse, purity meets speed. What stirs in you — the rush of wind or the calm it brings?"', action: () => { switchSprite('apsara', apsaraGuidingGlow); setSpriteEmotion(apsaraGuidingGlow, 'happy'); showHymnChoice('1.2'); } }
	],
	mandala1_hymn1_3: [
		{ who: 'Gandharva', text: '"The twins arrive — Aśvins, healers on golden chariots."', action: () => { switchBG(bgRiverOfDeities); switchSprite('gandharva', gandharvaContemplativeCalm); setSpriteEmotion(gandharvaContemplativeCalm, 'thoughtful'); state.currentHymn = '1.3'; updateHymnInfo(); } },
		{ who: 'You', text: '"Why twins?"', action: () => { } },
		{ who: 'Apsara', text: '"They represent duality in healing — body and spirit, night and dawn. \'Aśvinā vājinīvasū... ye Aśvins, rich in horses, come to us.\'"', action: () => { switchSprite('apsara', apsaraBlessingPeace); setSpriteEmotion(apsaraBlessingPeace, 'serious'); } },
		{ who: 'Gandharva', text: '"They mend what is broken. One wound, two hands. How do you call upon them?"', action: () => { switchSprite('gandharva', gandharvaTeachingGesture); setSpriteEmotion(gandharvaTeachingGesture, 'happy'); showAsvinsChoice('1.3'); } }
	],
	mandala1_hymn1_4: [
		{ who: 'Gandharva', text: '"Now we call upon Indra — the maker of fair forms, the helper in our daily battles."', action: () => { switchBG(bgIndraThunder1); switchSprite('gandharva', gandharvaExplainingPose); setSpriteEmotion(gandharvaExplainingPose, 'thoughtful'); state.currentHymn = '1.4'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"`Surūpakṛtnum ūtaye...` We call the doer of fair deeds for our assistance, as one calls a cow for milk."', action: () => { switchSprite('apsara', apsaraTeachingPose); setSpriteEmotion(apsaraTeachingPose, 'serious'); } },
		{ who: 'Gandharva', text: '"He provides the nourishment of strength. What support do you seek?"', action: () => { switchSprite('gandharva', gandharvaTeachingGesture); setSpriteEmotion(gandharvaTeachingGesture, 'happy'); showIndraChoice('1.4'); } }
	],
	mandala1_hymn1_5: [
		{ who: 'Apsara', text: '"Indra, the Soma-drinker, arrives to partake in the offering."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.5'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Ā tvetā ni ṣīdatendra...` Come, O Indra, and sit with us. The chants strengthen you."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"We offer our best to the highest power. What do you offer?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.5'); } }
	],
	mandala1_hymn1_6: [
		{ who: 'Gandharva', text: '"Indra of the yoked steeds — ready for the journey, ready for the fight."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.6'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"They harness his reddish horses, the sun-bright coursers. He brings light to the darkness."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Mobility and power combined. Where will your chariot take you?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showIndraChoice('1.6'); } }
	],
	mandala1_hymn1_7: [
		{ who: 'Apsara', text: '"Indra the thunder-armed — whom the singers praise aloud."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.7'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He is the one who bursts the mountain for the kine, who raises the sun in the sky."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"He breaks open the enclosures. What walls need breaking in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.7'); } }
	],
	mandala1_hymn1_8: [
		{ who: 'Gandharva', text: '"Indra the victor — bringer of wealth that gives delight."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.8'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"Mighty is Indra, supreme. His power fulfills our wishes like a ripe branch bearing fruit."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Victory brings abundance. What fruits do you seek?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showIndraChoice('1.8'); } }
	],
	mandala1_hymn1_9: [
		{ who: 'Apsara', text: '"Indra, come to the Soma feast! Delight in the offering."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.9'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"Our songs have outpoured themselves to him. He is the vast ocean that accepts all rivers."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"The divine listens. What message do your songs carry?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.9'); } }
	],
	mandala1_hymn1_10: [
		{ who: 'Gandharva', text: '"Indra the Pillar — raised on high by the singers."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.10'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"As he climbed from ridge to ridge, he observed the task. He hears our cry in the battle."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"He supports the cosmos. What do you support?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showIndraChoice('1.10'); } }
	],
	mandala1_hymn1_11: [
		{ who: 'Apsara', text: '"Indra, expansive as the sea — protector of the virtuous."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.11'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He burst the cave of Vala, freeing the light and the cows. The breaker of forts."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"He liberates what is trapped. What do you need to set free?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.11'); } }
	],
	mandala1_hymn1_12: [
		{ who: 'Gandharva', text: '"Agni as lord of the house — the domestic fire that nourishes family and community."', action: () => { switchBG(bgAgni); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.12'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He dwells in every home, the center of daily life, the witness to both ordinary and sacred moments."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"The sacred is found in the ordinary. What rituals mark your days?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.12'); } }
	],
	mandala1_hymn1_13: [
		{ who: 'Apsara', text: '"Agni in sacrifices — the essence of ritual, the fire that transforms offerings into divine essence."', action: () => { switchBG(bgIgnite); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.13'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"Without Agni, sacrifice is incomplete. He is the mouth that consumes, the messenger that delivers."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"True sacrifice transforms the giver. What are you willing to offer?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.13'); } }
	],
	mandala1_hymn1_14: [
		{ who: 'Gandharva', text: '"Now we turn to the Viśvedevas — all the gods together, the collective divine presence."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.14'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"They come as a company, each with unique gifts, united in purpose. The harmony of many voices."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Unity in multiplicity. How do you honor the many aspects of the divine?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.14'); } }
	],
	mandala1_hymn1_15: [
		{ who: 'Apsara', text: '"To Ṛta itself — cosmic order, the fundamental principle that upholds the universe."', action: () => { switchBG(bgCosmicBalance); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.15'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"Not a god, but the law that gods follow. The rhythm of sun and moon, the pattern of seasons."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Order is not rigidity but dynamic balance. Where do you find Ṛta in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.15'); } }
	],
	mandala1_hymn1_16: [
		{ who: 'Gandharva', text: '"Indra appears — drinker of Soma, wielder of thunderbolt, slayer of Vṛtra."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.16'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He releases the waters, frees the cows, conquers the forces that withhold life\'s abundance."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Power requires responsibility. What would you liberate with your strength?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showIndraChoice('1.16'); } }
	],
	mandala1_hymn1_17: [
		{ who: 'Apsara', text: '"Indra and Varuṇa together — the Sovereign Kings."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.17'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"Indra conquers, Varuṇa rules. Power and Order combined in perfect kingship."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Authority requires both strength and law. How do you govern yourself?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVarunaChoice('1.17'); } }
	],
	mandala1_hymn1_18: [
		{ who: 'Gandharva', text: '"Brahmaṇaspati — Lord of the Sacred Word, the Poet of Poets."', action: () => { switchBG(bgLibraryOfHymns); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.18'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He heals with prayer, he creates with speech. Through him, the sun was brought to light."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"The word is a weapon and a tool. How do you use your voice?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.18'); } }
	],
	mandala1_hymn1_19: [
		{ who: 'Apsara', text: '"Agni and the Maruts — fire and storm, the elemental forces that shape existence."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.19'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"The Maruts are Indra\'s companions, the storm gods who ride the winds, fierce yet life-giving."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Destruction and creation are two faces of the same process. What storms have shaped you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.19'); } }
	],

	// Family of Medhātithi Kāṇva (Hymns 1.20–1.30: Joint Praises)
	mandala1_hymn1_20: [
		{ who: 'Gandharva', text: '"The Ṛbhus appear — the mortal artisans who attained godhood through their skill."', action: () => { switchBG(bgLibraryOfHymns); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.20'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"They fashioned four cups from one, renewed their parents\' youth. Work made sacred becomes immortality."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Perfection in craft is a path to the divine. What is your masterpiece?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.20'); } }
	],
	mandala1_hymn1_21: [
		{ who: 'Apsara', text: '"Indra and Agni again — the eternal pair, action and transformation in harmony."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.21'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"Together they perform great deeds — Indra provides the power, Agni the means of expression."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Partnership amplifies potential. Who are your divine companions?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.21'); } }
	],
	mandala1_hymn1_22: [
		{ who: 'Gandharva', text: '"Viṣṇu appears — the wide-strider who measured the worlds in three steps."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.22'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He establishes order, pervades all existence, the guardian of cosmic law."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"True power establishes and maintains. What foundations do you build?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.22'); } }
	],
	mandala1_hymn1_23: [
		{ who: 'Apsara', text: '"To the Waters — Apas, the life-givers, purifiers, bearers of healing essence."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.23'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They flow from heaven to earth, carrying blessings, removing impurities, sustaining all life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Water adapts to any container yet wears away stone. What is your nature?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.23'); } }
	],
	mandala1_hymn1_24: [
		{ who: 'Gandharva', text: '"Varuṇa the remover of sin — the cosmic judge who upholds moral order."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.24'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He binds the guilty with his noose, releases the penitent. Justice tempered with mercy."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"True accountability is liberating. What binds you that needs release?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showVarunaChoice('1.24'); } }
	],
	mandala1_hymn1_25: [
		{ who: 'Apsara', text: '"Varuṇa again, but now as upholder of Ṛta — the cosmic order that sustains existence."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.25'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He observes all actions through the stars, maintains the paths of the winds, the flow of rivers."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Order is not constraint but the condition for freedom. How do you align with Ṛta?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVarunaChoice('1.25'); } }
	],
	mandala1_hymn1_26: [
		{ who: 'Gandharva', text: '"Agni as Hotar — the priest who invokes the gods, the first voice of the sacrifice."', action: () => { switchBG(bgIgnite); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.26'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He calls the deities by name, invites them to the offering, makes the sacrifice effective."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Invocation is recognition. What do you call forth in your life?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.26'); } }
	],
	mandala1_hymn1_27: [
		{ who: 'Apsara', text: '"Agni adorned as a horse — symbol of power, speed, and sacrificial essence."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.27'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He carries the gods to the sacrifice, bears the offerings to them, swift as a steed."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"True service carries both ways. What do you transport between worlds?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.27'); } }
	],
	mandala1_hymn1_28: [
		{ who: 'Gandharva', text: '"Indra the crusher of foes — who defeats enemies that obstruct cosmic flow."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.28'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He shatters those who withhold the waters, who hoard abundance, who disrupt sacrifice."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Obstruction takes many forms. What internal foes do you battle?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.28'); } }
	],
	mandala1_hymn1_29: [
		{ who: 'Apsara', text: '"Indra the giver of wealth — not material riches, but spiritual abundance and vital force."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.29'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He bestows horses, gold, sons, and victory — symbols of life\'s fullness and creative power."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"True wealth is circulation, not accumulation. What do you generously share?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.29'); } }
	],
	mandala1_hymn1_30: [
		{ who: 'Gandharva', text: '"Indra and the Aśvins together — power and healing, conquest and restoration."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.30'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"They complement each other: Indra creates conditions for abundance, Aśvins mend what is broken."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"After victory comes healing. What in your life needs restoration?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showIndraChoice('1.30'); } }
	],

	// Family of Gotama Rāhūgaṇa (Hymns 1.31–1.35, 1.50–1.93: Indra and Diverse Deities)
	mandala1_hymn1_31: [
		{ who: 'Apsara', text: '"Agni the firstborn — primordial fire, emerging from the waters, the original light."', action: () => { switchBG(bgAgniBirth); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.31'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He was born before time, established the cosmos, the foundation of all subsequent creation."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Origin contains the pattern of all that follows. What is your source?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.31'); } }
	],
	mandala1_hymn1_32: [
		{ who: 'Gandharva', text: '"Indra the slayer of Vṛtra — his greatest deed, releasing the waters that were imprisoned."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.32'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"Vṛtra represents obstruction, stagnation, the withholding of life\'s flow. Indra shatters this prison."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Liberation requires courage. What inner dragon do you face?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showIndraChoice('1.32'); } }
	],
	mandala1_hymn1_33: [
		{ who: 'Apsara', text: '"Indra victorious — the triumphant hero who overcomes all obstacles and adversaries."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.33'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He never accepts defeat, finds new strength in challenge, turns setbacks into victories."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"True victory is not domination but liberation. What battles have you won?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.33'); } }
	],
	mandala1_hymn1_34: [
		{ who: 'Gandharva', text: '"The Aśvins as swift rescuers — who arrive in moments of crisis, bringing salvation."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.34'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"They save the drowning, restore the trapped, heal the afflicted — divine emergency responders."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Help comes when least expected. What rescues have you experienced?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showAsvinsChoice('1.34'); } }
	],
	mandala1_hymn1_35: [
		{ who: 'Apsara', text: '"Savitṛ the impeller — who stimulates all beings to action, the awakener of potential."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.35'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He urges the sun to rise, inspires the poet to sing, motivates the sacrificer to offer."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Inspiration is divine impulsion. What moves you to create?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.35'); } }
	],


	mandala1_hymn1_36: [
		{ who: 'Gandharva', text: '"Agni as friend of humanity — the divine companion who walks with mortals."', action: () => { switchBG(bgAgni); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.36'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He dwells in every home, shares in human joys and sorrows, the most approachable of gods."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Friendship bridges worlds. Who are your divine companions?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.36'); } }
	],
	mandala1_hymn1_37: [
		{ who: 'Apsara', text: '"The Maruts appear — storm gods, sons of Rudra, fierce yet benevolent forces of nature."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.37'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They ride the winds, wield lightning, bring rain — destructive yet life-giving, chaotic yet ordered."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Nature\'s power is both beautiful and terrible. How do you relate to wild forces?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.37'); } }
	],
	mandala1_hymn1_38: [
		{ who: 'Gandharva', text: '"The Maruts as rain-bringers — who end drought, nourish the earth, ensure abundance."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.38'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"Their storms renew the land, their lightning fertilizes, their thunder announces transformation."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Renewal requires disruption. What storms bring growth to your life?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showMarutsChoice('1.38'); } }
	],
	mandala1_hymn1_39: [
		{ who: 'Apsara', text: '"The Maruts as sons of Rudra — fierce deities connected to Shiva, destroyers and creators."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.39'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They inherit their father\'s dual nature — both terrifying and compassionate, wild yet disciplined."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Duality is the nature of existence. How do you hold opposites?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.39'); } }
	],
	mandala1_hymn1_40: [
		{ who: 'Gandharva', text: '"Brahmanaspati — lord of prayer, master of sacred speech, who opens the doors of the divine."', action: () => { switchBG(bgLibraryOfHymns); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.40'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"He removes obstacles, clears the path, makes the sacrifice effective through the power of word."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Words create worlds. What mantras do you live by?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.40'); } }
	],


	mandala1_hymn1_41: [
		{ who: 'Apsara', text: '"Varuṇa, Mitra, and Aryaman — the guardians of cosmic order and social harmony."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.41'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Varuṇaṃ mitrāryamā...` Varuṇa, Mitra, Aryaman — we call upon you."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you maintain balance between cosmic order and personal freedom?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.41'); } }
	],
	mandala1_hymn1_42: [
		{ who: 'Apsara', text: '"Pūṣan, the Lord of Paths — who guides us through the wilderness."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.42'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Samo pūṣan...` He removes the wolf and the robber from our way. He nourishes the traveler."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"The journey is dangerous, but we are not alone. What protects you on your path?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.42'); } }
	],
	mandala1_hymn1_43: [
		{ who: 'Apsara', text: '"Rudra the benevolent healer — fierce power transformed into compassion."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.43'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Rudrāya stavate...` To Rudra we offer praise, the benevolent one."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you transform your fierce power into compassionate action?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.43'); } }
	],
	mandala1_hymn1_44: [
		{ who: 'Apsara', text: '"Agni as dawn-kindler — who lights the morning fire, herald of the new day."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.44'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Agniṁ uṣasam...` Agni who kindles with the dawn, we invoke."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What new beginnings do you welcome in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.44'); } }
	],
	mandala1_hymn1_45: [
		{ who: 'Apsara', text: '"Agni as sacrificial fire — the essence of ritual transformation."', action: () => { switchBG(bgIgnite); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.45'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Agniṁ havīṣmat...` Agni rich in oblations, accept our offering."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What transformations are you willing to undergo?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.45'); } }
	],
	mandala1_hymn1_46: [
		{ who: 'Apsara', text: '"The Aśvins as dawn-charioteers — who race across the sky in their golden vehicle."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.46'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Aśvinau rathe...` O Aśvins in your chariot, come to us."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What assistance do you seek on your journey?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.46'); } }
	],
	mandala1_hymn1_47: [
		{ who: 'Apsara', text: '"The Aśvins as helpers — who assist those in need, respond to calls for aid."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.47'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Aśvinau sahasra...` O Aśvins with thousand aids, help us."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you help others in their time of need?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.47'); } }
	],
	mandala1_hymn1_48: [
		{ who: 'Apsara', text: '"Uṣas the dawn — golden-tressed goddess, daughter of heaven, herald of the sun."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.48'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Uṣāṃ jyotir...` Uṣā, daughter of light, awaken us."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What new dawns are you experiencing in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showUsasChoice('1.48'); } }
	],
	mandala1_hymn1_49: [
		{ who: 'Apsara', text: '"Uṣas the awakener — who stirs all creatures from sleep, rouses the world to activity."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.49'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Uṣāṃ budhyā...` Uṣā who awakens the world, come."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What parts of you are awakening to new possibilities?"', action: () => { setSpriteEmotion(apsara, 'happy'); showUsasChoice('1.49'); } }
	],
	mandala1_hymn1_50: [
		{ who: 'Apsara', text: '"Sūrya the sun — all-seeing eye of the gods, source of light, life, and consciousness."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.50'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"`Sūryam āpa...` Sūrya, the sun, behold our offering."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you receive the light of wisdom in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showSuryaChoice('1.50'); } }
	],

	// Continue with hymns 1.51 to 1.100
	mandala1_hymn1_51: [
		{ who: 'Apsara', text: '"Indra the fort-destroyer — who shatters obstacles that confine life."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.51'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He demolishes prisons of fear and ignorance with his thunderbolt."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What inner fortifications do you need to break down?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.51'); } }
	],
	mandala1_hymn1_52: [
		{ who: 'Apsara', text: '"Indra the battle-winner — who triumphs over all adversaries."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.52'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He never accepts defeat, finding strength in every challenge."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you transform setbacks into victories?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.52'); } }
	],
	mandala1_hymn1_53: [
		{ who: 'Apsara', text: '"Indra with mighty arm — whose strength upholds cosmic order."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.53'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His power is both destructive and creative, maintaining balance."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you use your strength for creation?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.53'); } }
	],
	mandala1_hymn1_54: [
		{ who: 'Apsara', text: '"Indra the unconquered — who cannot be defeated by any foe."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.54'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His defenses are perfect, his strength invincible."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What inner strength do you call upon in adversity?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.54'); } }
	],
	mandala1_hymn1_55: [
		{ who: 'Apsara', text: '"Indra vast and strong — whose power permeates all realms."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.55'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He is omnipresent in his might, yet responsive to prayer."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you express your power in the world?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.55'); } }
	],
	mandala1_hymn1_56: [
		{ who: 'Apsara', text: '"Indra the heaven-holder — who supports the celestial realms."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.56'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He upholds the cosmic structure, maintaining order above."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What structures do you uphold in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.56'); } }
	],
	mandala1_hymn1_57: [
		{ who: 'Apsara', text: '"Indra the Soma-drinker — who is invigorated by the sacred offering."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.57'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He finds inspiration and strength through ritual communion."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What practices renew your spirit?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.57'); } }
	],
	mandala1_hymn1_58: [
		{ who: 'Apsara', text: '"Agni the Hotar of gods — who invokes the divine assembly."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.58'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He calls the deities by name, making the sacrifice effective."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you call forth the sacred in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.58'); } }
	],
	mandala1_hymn1_59: [
		{ who: 'Apsara', text: '"Agni the ancient flame — who has existed since the dawn of time."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.59'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He carries the wisdom of ages, eternal yet ever-renewed."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What ancient wisdom guides your path?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.59'); } }
	],
	mandala1_hymn1_60: [
		{ who: 'Apsara', text: '"Agni born in wood — who emerges from the friction of existence."', action: () => { switchBG(bgAgniBirth); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.60'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He is created through interaction, born from the meeting of opposites."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What creative tensions give birth to new insights?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.60'); } }
	],
	mandala1_hymn1_61: [
		{ who: 'Apsara', text: '"Indra the inventor of hymns — who inspires sacred poetry."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.61'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He stirs the poets to sing, giving voice to divine truths."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What words do you long to express?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.61'); } }
	],
	mandala1_hymn1_62: [
		{ who: 'Apsara', text: '"Indra the recoverer of cows — who liberates what was stolen."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.62'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He restores abundance that was hidden or taken away."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What have you lost that you wish to reclaim?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.62'); } }
	],
	mandala1_hymn1_63: [
		{ who: 'Apsara', text: '"Indra the long-armed — whose reach extends across all realms."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.63'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He grasps what is distant, bringing it near to those who call."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you reach for in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.63'); } }
	],
	mandala1_hymn1_64: [
		{ who: 'Apsara', text: '"The Maruts golden-armored — who shine like the sun in their splendor."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.64'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They wear brilliant armor as they ride the storm winds."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you protect your inner radiance?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.64'); } }
	],
	mandala1_hymn1_65: [
		{ who: 'Apsara', text: '"Agni the life-giver — who nourishes all beings with his warmth."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.65'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He sustains existence, providing energy for growth and transformation."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What nourishes your spirit?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.65'); } }
	],
	mandala1_hymn1_66: [
		{ who: 'Apsara', text: '"Agni bright-shining — whose light dispels all darkness."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.66'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He illuminates the path, revealing what was hidden."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What truths are you ready to see?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.66'); } }
	],
	mandala1_hymn1_67: [
		{ who: 'Apsara', text: '"Agni the tongue of gods — who speaks the divine language."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.67'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He conveys the will of the deities to humanity."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you listen to divine messages?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.67'); } }
	],
	mandala1_hymn1_68: [
		{ who: 'Apsara', text: '"Agni the purest flame — who consumes all impurities."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.68'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He burns away what is false, leaving only the essence."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What illusions do you wish to release?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.68'); } }
	],
	mandala1_hymn1_69: [
		{ who: 'Apsara', text: '"Agni the first light — who illuminated the primordial darkness."', action: () => { switchBG(bgAgniBirth); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.69'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He brought consciousness into being, awakening the cosmos."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What awakening are you experiencing?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.69'); } }
	],
	mandala1_hymn1_70: [
		{ who: 'Apsara', text: '"Agni the household lord — who presides over the domestic hearth."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.70'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He dwells in every home, witness to daily life and sacred ritual."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you honor the sacred in everyday life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.70'); } }
	],
	mandala1_hymn1_71: [
		{ who: 'Apsara', text: '"Agni the knower of beings — who perceives all that exists."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.71'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He understands the nature of all creatures and things."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you seek to understand deeply?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.71'); } }
	],
	mandala1_hymn1_72: [
		{ who: 'Apsara', text: '"Agni the poet\'s friend — who inspires sacred verse."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.72'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He stirs the imagination, giving voice to divine mysteries."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What poetry flows through you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.72'); } }
	],
	mandala1_hymn1_73: [
		{ who: 'Apsara', text: '"Agni the wise one — who possesses deep understanding."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.73'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He knows the secrets of creation and the patterns of existence."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What wisdom do you seek?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.73'); } }
	],
	mandala1_hymn1_74: [
		{ who: 'Apsara', text: '"Agni the guest of men — who visits human dwellings."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.74'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He comes when invited, bringing blessings to those who welcome him."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Who do you welcome into your sacred space?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.74'); } }
	],
	mandala1_hymn1_75: [
		{ who: 'Apsara', text: '"Agni the carrier of offerings — who transports gifts to the gods."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.75'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He conveys human devotion to the divine realm."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you offer to the sacred?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.75'); } }
	],
	mandala1_hymn1_76: [
		{ who: 'Apsara', text: '"Agni kindled daily — who is renewed each morning."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.76'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He is born anew each day, symbolizing eternal renewal."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you renew each day?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.76'); } }
	],
	mandala1_hymn1_77: [
		{ who: 'Apsara', text: '"Agni the grace-bestower — who grants divine favor."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.77'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He showers blessings upon those who honor him properly."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What grace do you experience in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.77'); } }
	],
	mandala1_hymn1_78: [
		{ who: 'Apsara', text: '"Agni the son of strength — born from cosmic power."', action: () => { switchBG(bgAgniBirth); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.78'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He inherits the might of his divine parents."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What strengths have you inherited?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.78'); } }
	],
	mandala1_hymn1_79: [
		{ who: 'Apsara', text: '"Agni the wealth-bringer — who bestows prosperity."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.79'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He provides abundance to those who perform proper sacrifice."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What true wealth do you possess?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.79'); } }
	],
	mandala1_hymn1_80: [
		{ who: 'Apsara', text: '"Indra Maghavan — the bountiful giver of gifts."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.80'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His bounty flows like rivers to those who honor him."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you receive abundance?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.80'); } }
	],
	mandala1_hymn1_81: [
		{ who: 'Apsara', text: '"Indra the wise leader — who guides with intelligence."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.81'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He rules not just with force but with discernment."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you lead with wisdom?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.81'); } }
	],
	mandala1_hymn1_82: [
		{ who: 'Apsara', text: '"Indra the generous — who gives without measure."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.82'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His generosity is legendary, flowing like mighty rivers."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you express generosity?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.82'); } }
	],
	mandala1_hymn1_83: [
		{ who: 'Apsara', text: '"Indra the prayer-hearer — who listens to human petitions."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.83'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He attends to the prayers of those who call upon him."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you listen to others\' needs?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.83'); } }
	],
	mandala1_hymn1_84: [
		{ who: 'Apsara', text: '"Indra the Soma-presser — who extracts the essence."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.84'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He obtains the vital essence that gives strength and inspiration."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What essence do you extract from experience?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.84'); } }
	],
	mandala1_hymn1_85: [
		{ who: 'Apsara', text: '"The Maruts the shakers — who stir the world to life."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.85'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"Their energy moves mountains and awakens dormant forces."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What needs shaking in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.85'); } }
	],
	mandala1_hymn1_86: [
		{ who: 'Apsara', text: '"The Maruts the playful — who dance with wild joy."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.86'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They find delight in their stormy revels, fierce yet joyous."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you express wild joy?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.86'); } }
	],
	mandala1_hymn1_87: [
		{ who: 'Apsara', text: '"The Maruts the spear-wielders — who carry weapons of light."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.87'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They arm themselves with lightning as they ride the winds."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What tools do you wield for transformation?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.87'); } }
	],
	mandala1_hymn1_88: [
		{ who: 'Apsara', text: '"The Maruts the companions — who travel together as one."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.88'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They move as a unified company, each supporting the others."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Who are your companions on the journey?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.88'); } }
	],
	mandala1_hymn1_89: [
		{ who: 'Apsara', text: '"The Viśvedevas the peace-givers — who bring harmony."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.89'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They calm conflicts and establish balance among all beings."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you create peace in your world?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.89'); } }
	],
	mandala1_hymn1_90: [
		{ who: 'Apsara', text: '"The Viśvedevas honey-sweet — whose presence is delightful."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.90'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They bring sweetness like nectar to those who honor them."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What sweetness do you savor in life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.90'); } }
	],
	mandala1_hymn1_91: [
		{ who: 'Apsara', text: '"Soma the cleanser — who purifies all impurities."', action: () => { switchBG(bgSomaDreamRealm); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.91'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He washes away stains, leaving purity in his wake."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What cleansing do you seek?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.91'); } }
	],
	mandala1_hymn1_92: [
		{ who: 'Apsara', text: '"Uṣas heaven\'s daughter — born of celestial light."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.92'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"She emerges each morning from her divine parentage."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What divine heritage do you claim?"', action: () => { setSpriteEmotion(apsara, 'happy'); showUsasChoice('1.92'); } }
	],
	mandala1_hymn1_93: [
		{ who: 'Apsara', text: '"Agni and Soma together — fire and nectar in union."', action: () => { switchBG(bgSomaDreamRealm); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.93'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They complement each other, transformation and inspiration."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What complementary forces work in you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.93'); } }
	],

	// Family of Kutsa Āṅgirasa & Others (Hymns 1.94–1.191: Philosophical & Closing Praises)
	mandala1_hymn1_94: [
		{ who: 'Apsara', text: '"Agni the helper in need — who assists those in distress."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.94'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He comes when called, removing obstacles in times of crisis."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Help appears when needed. What rescues have you experienced?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.94'); } }
	],
	mandala1_hymn1_95: [
		{ who: 'Apsara', text: '"Agni the queller of foes — who defeats adversaries."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.95'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He overcomes enemies through his radiant power."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What inner adversaries do you face?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.95'); } }
	],
	mandala1_hymn1_96: [
		{ who: 'Apsara', text: '"Agni the child of waters — born from the cosmic ocean."', action: () => { switchBG(bgAgniBirth); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.96'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He emerges from the primordial waters as pure flame."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What depths have you emerged from?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.96'); } }
	],
	mandala1_hymn1_97: [
		{ who: 'Apsara', text: '"Agni the purifier of sins — who removes moral stains."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.97'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He cleanses transgressions through his transforming fire."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What burdens do you wish to release?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.97'); } }
	],
	mandala1_hymn1_98: [
		{ who: 'Apsara', text: '"Agni the ancient sage — who possesses primordial wisdom."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.98'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He remembers the origins of all things, the patterns of existence."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What ancient knowledge do you seek?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.98'); } }
	],
	mandala1_hymn1_99: [
		{ who: 'Apsara', text: '"Agni the victorious — who triumphs over all obstacles."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.99'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He overcomes darkness, ignorance, and resistance."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What victories have you achieved?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.99'); } }
	],
	mandala1_hymn1_100: [
		{ who: 'Apsara', text: '"Indra the helper of Ṛbhus — who supports divine artisans."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.100'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He aids those who craft and create with skill and vision."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you support creative work?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.100'); } }
	],
	mandala1_hymn1_101: [
		{ who: 'Apsara', text: '"Indra the creator — who brings forth new existence."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.101'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He generates life and abundance through his power."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you create in the world?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.101'); } }
	],
	mandala1_hymn1_102: [
		{ who: 'Apsara', text: '"Indra the singer\'s friend — who inspires sacred song."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.102'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He delights in hymns of praise, responding to devotion."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What songs flow from your heart?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.102'); } }
	],
	mandala1_hymn1_103: [
		{ who: 'Apsara', text: '"Indra the bull-strong — whose power is like a mighty bull."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.103'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He possesses virility and strength that cannot be contained."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What strength resides in you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.103'); } }
	],
	mandala1_hymn1_104: [
		{ who: 'Apsara', text: '"Indra the giver of gifts — who bestows blessings freely."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.104'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He showers prosperity upon those who honor him."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What gifts do you share with others?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.104'); } }
	],
	mandala1_hymn1_105: [
		{ who: 'Apsara', text: '"The cry of Trita Aptya from the well — a plea to the Viśvedevas."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.105'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"Trapped in darkness, he calls upon the gods. `Kutsa knows this, and Vernerable Indra.`"', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Even in the depths, the divine can hear. What cries out from your depths?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.105'); } }
	],
	mandala1_hymn1_106: [
		{ who: 'Apsara', text: '"Indra and Aśvins together — power and healing united."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.106'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They combine strength with compassion, conquest with restoration."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you balance power with healing?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.106'); } }
	],
	mandala1_hymn1_107: [
		{ who: 'Apsara', text: '"Indra, Agni, and Viṣṇu — the great triad of gods."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.107'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They represent power, transformation, and preservation in harmony."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What divine qualities do you embody?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.107'); } }
	],
	mandala1_hymn1_108: [
		{ who: 'Apsara', text: '"Indra and Agni again — the eternal partnership."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.108'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They work together to maintain cosmic order and human prosperity."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Who are your essential partners?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.108'); } }
	],
	mandala1_hymn1_109: [
		{ who: 'Apsara', text: '"Indra and Agni the sacrificers — who perform sacred rites."', action: () => { switchBG(bgIgnite); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.109'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They conduct the offering that maintains the connection between worlds."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What rituals do you practice?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.109'); } }
	],
	mandala1_hymn1_110: [
		{ who: 'Apsara', text: '"The Ṛbhus the artisans — divine craftsmen of skill."', action: () => { switchBG(bgLibraryOfHymns); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.110'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They create with wisdom, fashioning wonders with their hands."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you create with your hands?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.110'); } }
	],
	mandala1_hymn1_111: [
		{ who: 'Apsara', text: '"The Ṛbhus the skillful — masters of their craft."', action: () => { switchBG(bgLibraryOfHymns); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.111'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They perfect their art through dedication and practice."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What skills do you cultivate?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.111'); } }
	],
	mandala1_hymn1_112: [
		{ who: 'Apsara', text: '"The Aśvins the rescuers — who save those in peril."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.112'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They arrive swiftly in moments of crisis, bringing salvation."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"When have you been rescued?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.112'); } }
	],
	mandala1_hymn1_113: [
		{ who: 'Apsara', text: '"Uṣas heaven\'s daughter — born of celestial light."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.113'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"She brings the promise of a new day with her golden radiance."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What new beginnings do you anticipate?"', action: () => { setSpriteEmotion(apsara, 'happy'); showUsasChoice('1.113'); } }
	],
	mandala1_hymn1_114: [
		{ who: 'Apsara', text: '"Rudra the father of Maruts — source of storm powers."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.114'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He generates the fierce yet beneficial forces of nature."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What powerful forces do you generate?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.114'); } }
	],
	mandala1_hymn1_115: [
		{ who: 'Apsara', text: '"Sūrya the remover of darkness — who dispels ignorance."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.115'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He illuminates what was hidden, revealing truth."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What darkness do you dispel?"', action: () => { setSpriteEmotion(apsara, 'happy'); showSuryaChoice('1.115'); } }
	],
	mandala1_hymn1_116: [
		{ who: 'Apsara', text: '"The Aśvins the nasal rescuers — who restore breathing."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.116'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They heal those who cannot breathe, restoring the life force."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What restores your life force?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.116'); } }
	],
	mandala1_hymn1_117: [
		{ who: 'Apsara', text: '"The Aśvins the leg restorers — who mend broken limbs."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.117'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They repair what was damaged, restoring mobility."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What has been restored in you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.117'); } }
	],
	mandala1_hymn1_118: [
		{ who: 'Apsara', text: '"The Aśvins the youth restorers — who renew aging bodies."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.118'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They bring vitality to those who have grown old."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What renews your spirit?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.118'); } }
	],
	mandala1_hymn1_119: [
		{ who: 'Apsara', text: '"The Aśvins the liberators — who free from bondage."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.119'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They release those who are trapped or confined."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What liberates your soul?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.119'); } }
	],
	mandala1_hymn1_120: [
		{ who: 'Apsara', text: '"The Aśvins the healers — who cure all diseases."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.120'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They possess remedies for every affliction of body and mind."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What healing do you need?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.120'); } }
	],
	mandala1_hymn1_121: [
		{ who: 'Apsara', text: '"Indra the creator — who brings forth new existence."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.121'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He generates life and abundance through his power."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you create in the world?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.121'); } }
	],
	mandala1_hymn1_122: [
		{ who: 'Apsara', text: '"The Viśvedevas the givers — who bestow all blessings."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.122'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They provide whatever is needed for human flourishing."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What blessings do you receive?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.122'); } }
	],
	mandala1_hymn1_123: [
		{ who: 'Apsara', text: '"Uṣas the wealth-bearer — who brings prosperity."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.123'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"She carries abundance in her golden garments."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What wealth does each new day bring?"', action: () => { setSpriteEmotion(apsara, 'happy'); showUsasChoice('1.123'); } }
	],
	mandala1_hymn1_124: [
		{ who: 'Apsara', text: '"Uṣas the dispeller of darkness — who conquers night."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.124'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"She overcomes the shadows with her radiant light."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What darkness do you overcome?"', action: () => { setSpriteEmotion(apsara, 'happy'); showUsasChoice('1.124'); } }
	],
	mandala1_hymn1_125: [
		{ who: 'Apsara', text: '"Svarbhānu the eclipse demon — who obscures the light."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.125'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He represents the forces that temporarily hide the truth."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What obscures your vision?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.125'); } }
	],
	mandala1_hymn1_126: [
		{ who: 'Apsara', text: '"Indra the cow-giver — who liberates abundance."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.126'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He releases the cattle that symbolize wealth and nourishment."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What abundance do you liberate?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.126'); } }
	],
	mandala1_hymn1_127: [
		{ who: 'Apsara', text: '"Agni the all-possessing — who contains all things."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.127'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He holds within himself the essence of all existence."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you contain within?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.127'); } }
	],
	mandala1_hymn1_128: [
		{ who: 'Apsara', text: '"Agni the flame-haired — whose radiance is his crown."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.128'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He wears his own light as a glorious adornment."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What radiance do you wear?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.128'); } }
	],
	mandala1_hymn1_129: [
		{ who: 'Apsara', text: '"Indra the unassailable — who cannot be overcome."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.129'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His defenses are perfect, his strength invincible."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What makes you invincible?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.129'); } }
	],
	mandala1_hymn1_130: [
		{ who: 'Apsara', text: '"Indra the Vṛtra-slayer — conqueror of the cosmic dragon."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.130'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He defeated the serpent who held back the waters of life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What dragons have you slain?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.130'); } }
	],
	mandala1_hymn1_131: [
		{ who: 'Apsara', text: '"Indra the helper — who assists those in need."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.131'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He comes to the aid of those who call upon him sincerely."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you help others?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.131'); } }
	],
	mandala1_hymn1_132: [
		{ who: 'Apsara', text: '"Indra the fort-breaker — destroyer of obstacles."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.132'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He shatters the barriers that confine and limit life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What barriers do you break?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.132'); } }
	],
	mandala1_hymn1_133: [
		{ who: 'Apsara', text: '"Indra the demon-slayer — conqueror of evil forces."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.133'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He defeats those who threaten cosmic order and human well-being."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What inner demons do you face?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.133'); } }
	],
	mandala1_hymn1_134: [
		{ who: 'Apsara', text: '"Vāyu the wind god — bearer of breath and life."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.134'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He moves through all spaces, carrying vital energy."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What moves through you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.134'); } }
	],
	mandala1_hymn1_135: [
		{ who: 'Apsara', text: '"Vāyu the charioteer — who rides the winds."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.135'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He travels swiftly, carrying prayers and offerings."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Where do your journeys take you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.135'); } }
	],
	mandala1_hymn1_136: [
		{ who: 'Apsara', text: '"Mitra-Varuṇa — the guardians of cosmic law."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.136'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They uphold the principles that maintain universal order."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What laws do you uphold?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVarunaChoice('1.136'); } }
	],
	mandala1_hymn1_137: [
		{ who: 'Apsara', text: '"Mitra-Varuṇa and others — the assembly of guardians."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.137'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They work together to maintain balance in all realms."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you collaborate for balance?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVarunaChoice('1.137'); } }
	],
	mandala1_hymn1_138: [
		{ who: 'Apsara', text: '"Pūṣan the nourisher — who feeds all beings."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.138'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He provides sustenance and guidance on life\'s path."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What nourishes your soul?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.138'); } }
	],
	mandala1_hymn1_139: [
		{ who: 'Apsara', text: '"The Viśvedevas — all gods together in unity."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.139'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They demonstrate the harmony of diversity in divine purpose."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you honor diversity?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.139'); } }
	],
	mandala1_hymn1_140: [
		{ who: 'Apsara', text: '"Agni the multi-form — who takes many shapes."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.140'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He adapts to different contexts while remaining essentially himself."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you express your many aspects?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.140'); } }
	],
	mandala1_hymn1_141: [
		{ who: 'Apsara', text: '"Agni born thrice — who emerges in three ways."', action: () => { switchBG(bgAgniBirth); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.141'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He manifests in different forms yet remains one essence."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What multiple expressions do you have?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.141'); } }
	],
	mandala1_hymn1_142: [
		{ who: 'Apsara', text: '"Agni in morning rite — who kindles the dawn sacrifice."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.142'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He is invoked at sunrise to begin the day\'s sacred work."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you begin your sacred work?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.142'); } }
	],
	mandala1_hymn1_143: [
		{ who: 'Apsara', text: '"Agni kindled — who is awakened by human hands."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.143'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He responds to the human touch that brings him to life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What awakens your inner fire?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.143'); } }
	],
	mandala1_hymn1_144: [
		{ who: 'Apsara', text: '"Agni flame-tongued — who speaks with fire."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.144'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His words are like flames, consuming falsehood and revealing truth."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What truth do your words reveal?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.144'); } }
	],
	mandala1_hymn1_145: [
		{ who: 'Apsara', text: '"Agni the wise — who possesses deep understanding."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.145'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He knows the secrets of creation and the patterns of existence."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What wisdom do you seek?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.145'); } }
	],
	mandala1_hymn1_146: [
		{ who: 'Apsara', text: '"Agni threefold — who manifests in three ways."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.146'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He appears on earth, in atmosphere, and in heaven."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you manifest in different realms?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.146'); } }
	],
	mandala1_hymn1_147: [
		{ who: 'Apsara', text: '"Agni the truth-knower — who perceives reality."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.147'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He distinguishes what is real from what is illusory."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What truths do you know?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.147'); } }
	],
	mandala1_hymn1_148: [
		{ who: 'Apsara', text: '"Agni the poet — who creates with sacred words."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.148'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He composes hymns that please the gods and inspire humans."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What poetry do you create?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.148'); } }
	],
	mandala1_hymn1_149: [
		{ who: 'Apsara', text: '"Agni the lord of house — who presides over the home."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.149'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He dwells in the domestic hearth, center of family life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What makes a house a home?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.149'); } }
	],
	mandala1_hymn1_150: [
		{ who: 'Apsara', text: '"Agni the protector — who guards against harm."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.150'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He defends those who honor him from dangers seen and unseen."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you protect?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.150'); } }
	],
	mandala1_hymn1_151: [
		{ who: 'Apsara', text: '"Mitra-Varuṇa again — the eternal guardians."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.151'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They maintain the cosmic order through their unwavering vigilance."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you maintain order?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVarunaChoice('1.151'); } }
	],
	mandala1_hymn1_152: [
		{ who: 'Apsara', text: '"Mitra-Varuṇa — upholders of sacred law."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.152'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They ensure that cosmic principles are respected in all realms."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What principles do you uphold?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVarunaChoice('1.152'); } }
	],
	mandala1_hymn1_153: [
		{ who: 'Apsara', text: '"Mitra-Varuṇa — the balanced pair of cosmic forces."', action: () => { switchBG(bgUniversalBalanceRoom); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.153'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They represent the harmony of complementary divine energies."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you balance complementary forces?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVarunaChoice('1.153'); } }
	],
	mandala1_hymn1_154: [
		{ who: 'Apsara', text: '"Viṣṇu the all-pervader — who fills all space."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.154'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His presence extends throughout the cosmos, sustaining all."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you pervade your world?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVisnuChoice('1.154'); } }
	],
	mandala1_hymn1_155: [
		{ who: 'Apsara', text: '"Viṣṇu and Indra — preservation and power united."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.155'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They work together to maintain cosmic order and overcome obstacles."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you preserve and empower?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVisnuChoice('1.155'); } }
	],
	mandala1_hymn1_156: [
		{ who: 'Apsara', text: '"Viṣṇu the dweller — who abides in all things."', action: () => { switchBG(bgGoldenHorizonHalo); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.156'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He resides within creation, sustaining it from within."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Where do you find your dwelling place?"', action: () => { setSpriteEmotion(apsara, 'happy'); showVisnuChoice('1.156'); } }
	],
	mandala1_hymn1_157: [
		{ who: 'Apsara', text: '"The Aśvins — the twin healers return once more."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.157'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They continue their mission of restoration and renewal."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What needs healing in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.157'); } }
	],
	mandala1_hymn1_158: [
		{ who: 'Apsara', text: '"The Aśvins and Dīrghatamas — healers and seer."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.158'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They combine practical healing with profound vision."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you combine action with insight?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.158'); } }
	],
	mandala1_hymn1_159: [
		{ who: 'Apsara', text: '"Heaven and Earth — the divine parents of all."', action: () => { switchBG(bgCosmicBalance); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.159'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They sustain all existence between them, providing space for life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What supports your existence?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.159'); } }
	],
	mandala1_hymn1_160: [
		{ who: 'Apsara', text: '"Heaven and Earth again — the eternal foundation."', action: () => { switchBG(bgCosmicBalance); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.160'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They remain constant while all else changes, providing stability."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What remains constant in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.160'); } }
	],
	mandala1_hymn1_161: [
		{ who: 'Apsara', text: '"The Ṛbhus again — the divine artisans."', action: () => { switchBG(bgLibraryOfHymns); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.161'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They continue their work of crafting and perfecting the world."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you perfect in your work?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.161'); } }
	],
	mandala1_hymn1_162: [
		{ who: 'Apsara', text: '"The horse sacrifice — ancient ritual of power."', action: () => { switchBG(bgIgnite); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.162'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"This sacred rite symbolizes the release of vital energy for cosmic renewal."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you sacrifice for renewal?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.162'); } }
	],
	mandala1_hymn1_163: [
		{ who: 'Apsara', text: '"The horse — symbol of power and freedom."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.163'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"This noble creature represents the vital force that moves between worlds."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What drives your freedom?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.163'); } }
	],
	mandala1_hymn1_164: [
		{ who: 'Gandharva', text: '"The riddle hymn to Viśvedevas — philosophical verses exploring the nature of existence."', action: () => { switchBG(bgLibraryOfHymns); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.164'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"What was the tree, what the wood from which they carved heaven and earth? The wise ask, they meditate."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"Mystery invites contemplation. What riddles does your life present?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.164'); } }
	],
	mandala1_hymn1_165: [
		{ who: 'Apsara', text: '"The Maruts again — the storm gods in their power."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.165'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They demonstrate the raw energy that moves the cosmos."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What raw energy moves you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.165'); } }
	],
	mandala1_hymn1_166: [
		{ who: 'Apsara', text: '"The Maruts — riders of the storm winds."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.166'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They travel swiftly, bringing both destruction and renewal."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you ride life\'s storms?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.166'); } }
	],
	mandala1_hymn1_167: [
		{ who: 'Apsara', text: '"The Maruts — the fierce company of storm gods."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.167'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They move as one, demonstrating the power of unified action."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you act in unity?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.167'); } }
	],
	mandala1_hymn1_168: [
		{ who: 'Apsara', text: '"The Maruts — the golden-armored storm deities."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.168'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They shine with splendor as they fulfill their cosmic function."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you fulfill your purpose?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.168'); } }
	],
	mandala1_hymn1_169: [
		{ who: 'Apsara', text: '"Indra and Maruts — the leader and his storm companions."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.169'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They work together, demonstrating leadership and collective power."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you lead and follow?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.169'); } }
	],
	mandala1_hymn1_170: [
		{ who: 'Apsara', text: '"Dialogue with Indra — a conversation with the divine."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.170'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"The seer speaks directly to Indra, seeking understanding and favor."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What conversations do you have with the divine?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.170'); } }
	],
	mandala1_hymn1_171: [
		{ who: 'Apsara', text: '"The Maruts — the storm gods in their elemental power."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.171'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They embody the untamed forces of nature that sustain life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you embrace wildness?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.171'); } }
	],
	mandala1_hymn1_172: [
		{ who: 'Apsara', text: '"The Maruts — the fierce yet beneficial storm gods."', action: () => { switchBG(bgSkyOfWinds); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.172'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They demonstrate that destruction can lead to renewal."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How has destruction led to renewal in your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showMarutsChoice('1.172'); } }
	],
	mandala1_hymn1_173: [
		{ who: 'Apsara', text: '"Indra the establisher — who founds cosmic order."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.173'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He creates the structures that maintain universal harmony."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What do you establish in your world?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.173'); } }
	],
	mandala1_hymn1_174: [
		{ who: 'Apsara', text: '"Indra the king — ruler of the divine realm."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.174'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He governs with authority tempered by responsibility."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you exercise authority?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.174'); } }
	],
	mandala1_hymn1_175: [
		{ who: 'Apsara', text: '"Indra the strong — whose power is legendary."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.175'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He embodies the strength that upholds cosmic order."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What strength do you embody?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.175'); } }
	],
	mandala1_hymn1_176: [
		{ who: 'Apsara', text: '"Indra the generous — who gives without measure."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.176'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"His bounty flows like rivers to those who honor him."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you express generosity?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.176'); } }
	],
	mandala1_hymn1_177: [
		{ who: 'Apsara', text: '"Indra the falcon-borne — who rides the divine bird."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.177'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He travels swiftly between worlds on his celestial mount."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What carries you between worlds?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.177'); } }
	],
	mandala1_hymn1_178: [
		{ who: 'Apsara', text: '"Indra the benefactor — who bestows blessings."', action: () => { switchBG(bgIndraThunder1); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.178'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He provides for the needs of those who worship him."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you benefit others?"', action: () => { setSpriteEmotion(apsara, 'happy'); showIndraChoice('1.178'); } }
	],
	mandala1_hymn1_179: [
		{ who: 'Apsara', text: '"The dialogue of Agastya and Lopāmudrā — a conversation between husband and wife about spiritual life."', action: () => { switchBG(bgMeditationArea); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.179'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"She speaks of the difficulty of the path, he of the rewards. Together they find balance."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"Relationships are spiritual practice. How do you walk the path with others?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.179'); } }
	],
	mandala1_hymn1_180: [
		{ who: 'Apsara', text: '"The Aśvins — the twin healers in their compassion."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.180'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They continue their mission of restoring wholeness to the world."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What compassion do you express?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.180'); } }
	],
	mandala1_hymn1_181: [
		{ who: 'Apsara', text: '"The Aśvins — the swift responders to human need."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.181'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They arrive quickly when called, bringing their healing arts."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you respond to need?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.181'); } }
	],
	mandala1_hymn1_182: [
		{ who: 'Apsara', text: '"The Aśvins — the restorers of broken things."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.182'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They mend what was damaged, making it whole again."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What have you restored?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.182'); } }
	],
	mandala1_hymn1_183: [
		{ who: 'Apsara', text: '"The Aśvins — the healers of body and spirit."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.183'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They address both physical ailments and spiritual suffering."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What healing do you seek?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.183'); } }
	],
	mandala1_hymn1_184: [
		{ who: 'Apsara', text: '"The Aśvins — the compassionate twin deities."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.184'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They embody the divine quality of mercy and care."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you express compassion?"', action: () => { setSpriteEmotion(apsara, 'happy'); showAsvinsChoice('1.184'); } }
	],
	mandala1_hymn1_185: [
		{ who: 'Apsara', text: '"Heaven and Earth — the divine parents once more."', action: () => { switchBG(bgCosmicBalance); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.185'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They continue their eternal function of sustaining all life."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What sustains your life?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.185'); } }
	],
	mandala1_hymn1_186: [
		{ who: 'Apsara', text: '"The Viśvedevas — all gods united in purpose."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.186'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"They demonstrate the power of collective divine action."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"How do you work in unity?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.186'); } }
	],
	mandala1_hymn1_187: [
		{ who: 'Apsara', text: '"Food (Anna) — the sustainer of life."', action: () => { switchBG(bgRiverOfDeities); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.187'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"This essential element represents the nourishment that maintains existence."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What truly nourishes you?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.187'); } }
	],
	mandala1_hymn1_188: [
		{ who: 'Apsara', text: '"Agni in Aprī hymns — the fire in invocations."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.188'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He is called upon in these special rites to ensure their success."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What special rites do you practice?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.188'); } }
	],
	mandala1_hymn1_189: [
		{ who: 'Apsara', text: '"Agni the path-clearer — who removes obstacles."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.189'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"He makes the way smooth for those who follow the sacred path."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"What obstacles have you cleared?"', action: () => { setSpriteEmotion(apsara, 'happy'); showHymnChoice('1.189'); } }
	],

	// All 191 hymns of Mandala I are fully implemented (1.1-1.191)
	// The final hymns (1.190-1.191) provide closure before moving to Mandala II

	// Final hymns
	mandala1_hymn1_190: [
		{ who: 'Gandharva', text: '"The 190th hymn — a celebration of the cosmic order that sustains all existence."', action: () => { switchBG(bgCosmicBalance); setSpriteEmotion(gandharva, 'thoughtful'); state.currentHymn = '1.190'; updateHymnInfo(); } },
		{ who: 'Apsara', text: '"Ṛta manifests in the turning of seasons, the movement of stars, the rhythm of breath."', action: () => setSpriteEmotion(apsara, 'serious') },
		{ who: 'Gandharva', text: '"How do you participate in the great cosmic dance?"', action: () => { setSpriteEmotion(gandharva, 'happy'); showHymnChoice('1.190'); } }
	],

	mandala1_hymn1_191: [
		{ who: 'Apsara', text: '"The final hymn — a return to Agni who began this journey, now seen with new understanding."', action: () => { switchBG(bgAgni); setSpriteEmotion(apsara, 'thoughtful'); state.currentHymn = '1.191'; updateHymnInfo(); } },
		{ who: 'Gandharva', text: '"What began with external fire now burns within — the flame of transformed consciousness."', action: () => setSpriteEmotion(gandharva, 'serious') },
		{ who: 'Apsara', text: '"You have completed Mandala I. What wisdom will you carry forward?"', action: () => { setSpriteEmotion(apsara, 'happy'); unlockAchievement('flameSeeker'); showMandalaConclusion(); } }
	],

	// Conclusion scenes
	mandala1_conclusion: [
		{ who: 'Narrator', text: 'The flames of Mandala I subside, leaving behind embers of wisdom.', action: () => { switchBG(bgTransition); hideSprite(apsara); hideSprite(gandharva); showSprite(player); } },
		{ who: 'Apsara', text: '"You have walked the path of fire, Seeker. What burns within you now?"', action: () => { switchSprite('apsara', 'apsaraListeningSerene'); const sprite = document.querySelector('.sprite.apsara.show'); if (sprite) setSpriteEmotion(sprite, 'thoughtful'); } },
		{ who: 'Gandharva', text: '"The hymns have revealed their secrets to those who listen with both heart and mind."', action: () => { switchSprite('gandharva', 'gandharvaExplainingPose'); setSpriteEmotion(document.getElementById('gandharvaExplainingPose') || gandharva, 'serious'); } },
		{ who: 'Apsara', text: '"Remember: Agni is not just in the altar fire, but in the light of understanding."', action: () => { const sprite = document.querySelector('.sprite.apsara.show'); if (sprite) setSpriteEmotion(sprite, 'happy'); } },
		{ who: 'Gandharva', text: '"Carry this flame with you as we prepare for the next Mandala."', action: () => { const sprite = document.querySelector('.sprite.gandharva.show'); if (sprite) setSpriteEmotion(sprite, 'thoughtful'); } },
		{ who: 'Apsara', text: '"The journey continues, but for now, rest in the warmth of what you have learned."', action: () => setSpriteEmotion(apsara, 'serene') },
		{ who: 'Narrator', text: 'The first Mandala is complete. The fire within you burns brighter now.', action: () => { hideSprite(apsara); hideSprite(gandharva); showPostMandalaChoices(); } }
	],

	mandala1_reflection: [
		{ who: 'Narrator', text: 'You pause to reflect on your journey through Mandala I.', action: () => { switchBG(bgMeditationArea); hideSprite(apsara); hideSprite(gandharva); showSprite(player); } },
		{ who: 'Player', text: '"What have I truly learned from these hymns?"', action: () => setSpriteEmotion(player, 'thoughtful') },
		{ who: 'Apsara', text: '"You have learned that fire is both destroyer and creator, both physical and spiritual."', action: () => { switchSprite('apsara', 'apsaraTeachingPose'); const sprite = document.querySelector('.sprite.apsara.show'); if (sprite) setSpriteEmotion(sprite, 'thoughtful'); } },
		{ who: 'Gandharva', text: '"You have seen how the divine manifests in many forms, yet remains one."', action: () => { switchSprite('gandharva', 'gandharvaExplainingPose'); const sprite = document.querySelector('.sprite.gandharva.show'); if (sprite) setSpriteEmotion(sprite, 'serious'); } },
		{ who: 'Apsara', text: '"Most importantly, you have learned to listen — to the hymns, to the cosmos, to yourself."', action: () => { const sprite = document.querySelector('.sprite.apsara.show'); if (sprite) setSpriteEmotion(sprite, 'happy'); } },
		{ who: 'Gandharva', text: '"This listening is the beginning of true wisdom."', action: () => { const sprite = document.querySelector('.sprite.gandharva.show'); if (sprite) setSpriteEmotion(sprite, 'thoughtful'); } },
		{ who: 'Player', text: '"I am ready for what comes next."', action: () => setSpriteEmotion(player, 'determined') },
		{ who: 'Narrator', text: 'Your reflection deepens your understanding. The path ahead awaits.', action: () => { hideSprite(apsara); hideSprite(gandharva); showPostMandalaChoices(); } }
	]
};

// Expose scenes to global scope
window.scenes = scenes;
if (typeof window.applyMandala1Part1Scenes === 'function') {
	window.applyMandala1Part1Scenes();
}
console.log('Mandala1.js loaded:', Object.keys(scenes).length, 'scenes');
