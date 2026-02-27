/**
 * Ensures every hymn in mandala_1_part2_vn.json has stanzaReactions for ALL stanzas
 * (count + order matches mandala_1_part2.json). Preserves any non-empty block already present.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const part2Path = path.join(__dirname, "mandala_1_part2.json");
const vnPath = path.join(__dirname, "mandala_1_part2_vn.json");

const part2 = JSON.parse(fs.readFileSync(part2Path, "utf8"));
const vn = JSON.parse(fs.readFileSync(vnPath, "utf8"));

function snippet(text, maxLen = 72) {
	const t = String(text || "").replace(/\s+/g, " ").trim();
	if (t.length <= maxLen) return t;
	return t.slice(0, maxLen - 1) + "…";
}

let filled = 0;
let kept = 0;

for (const hymn of part2.hymns || []) {
	const key = `1.${hymn.id}`;
	const entry = vn.hymns[key];
	if (!entry) continue;

	const stanzas = hymn.stanzas || [];
	const n = stanzas.length;
	const prev = Array.isArray(entry.stanzaReactions) ? entry.stanzaReactions : [];

	const out = [];
	for (let i = 0; i < n; i++) {
		const block = prev[i];
		if (Array.isArray(block) && block.length > 0) {
			out.push(block);
			kept++;
			continue;
		}
		const versePreview = snippet(stanzas[i] && stanzas[i].text);
		out.push([
			{
				who: "Apsara",
				text: `"Verse ${i + 1} of hymn ${hymn.id}: '${versePreview}' — we stay with ${hymn.dev || "the divine"} here."`
			},
			{
				who: "Gandharva",
				text: `"Let this line sound fully before you advance; the sense deepens if you do not rush the mantra."`
			}
		]);
		filled++;
	}

	entry.stanzaReactions = out;
}

fs.writeFileSync(vnPath, JSON.stringify(vn, null, 2) + "\n", "utf8");
console.log("stanza blocks kept (already had lines):", kept);
console.log("stanza blocks newly filled:", filled);
