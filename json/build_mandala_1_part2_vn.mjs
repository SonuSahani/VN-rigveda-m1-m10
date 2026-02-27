/**
 * Builds json/mandala_1_part2_vn.json from mandala_1_part2.json (hymn meta + branchChoices).
 * Run: node json/build_mandala_1_part2_vn.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const part2Path = path.join(__dirname, "mandala_1_part2.json");
const outPath = path.join(__dirname, "mandala_1_part2_vn.json");

const data = JSON.parse(fs.readFileSync(part2Path, "utf8"));
const pres = data.partPresentation || {};
const completion = pres.completion || { bgId: "bgUniversalBalanceRoom", atmosphere: "ether", lines: [] };

let existingVn = null;
try {
	if (fs.existsSync(outPath)) {
		existingVn = JSON.parse(fs.readFileSync(outPath, "utf8"));
	}
} catch {
	existingVn = null;
}

function closingFor(h) {
	const b = h.branchChoices || [];
	const [x, y, z] = [b[0] || "the first path", b[1] || "the second", b[2] || "the third"];
	return {
		who: "Apsara",
		text: `"The hymn turns toward ${h.dev}. Will you lean into ${x}, ${y}, or ${z} when you answer?"`
	};
}

function preludeFor(h) {
	const dev = h.dev || "the gods";
	const b = h.branchChoices || [];
	const opt = b.length ? `"Some hear this as ${b[0]}; others as ${b[1] || "another call"} or ${b[2] || "stillness"}."` : `"Listen for what shifts in you line by line."`;

	return [
		{
			who: "Apsara",
			text: `"Hymn ${h.id} — the singers lift ${dev} into the open air."`
		},
		{
			who: "Gandharva",
			text: `"Structure and sound carry the prayer; you need not rush the words."`
		},
		{
			who: "You",
			text: `"What should I hold in mind as the verses unfold?"`
		},
		{
			who: "Gandharva",
			text: opt
		}
	];
}

const hymns = {};
for (const h of data.hymns || []) {
	const key = `1.${h.id}`;
	const prev = existingVn && existingVn.hymns && existingVn.hymns[key];
	hymns[key] = {
		hymnId: key,
		bgId: h.bgId || "",
		atmosphere: h.atmosphere || "ether",
		apsaraSprite: h.apsaraSprite || "",
		gandharvaSprite: h.gandharvaSprite || "",
		prelude: preludeFor(h),
		closing: closingFor(h),
		choiceMode: h.choiceMode || "hymn"
	};
	if (prev && Array.isArray(prev.stanzaReactions) && prev.stanzaReactions.length) {
		hymns[key].stanzaReactions = prev.stanzaReactions;
	}
}

const out = {
	part: {
		id: "1.part2",
		label: pres.label || "Mandala 1 Chapter 1 Part 2",
		startHymn: 40,
		endHymn: 77,
		completion: {
			bgId: completion.bgId || "bgUniversalBalanceRoom",
			atmosphere: completion.atmosphere || "ether",
			lines: (completion.lines || []).map((line) => ({
				who: line.who || "Narrator",
				text: String(line.text || "")
			}))
		}
	},
	hymns
};

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
console.log("Wrote", outPath, "hymns:", Object.keys(hymns).length);
