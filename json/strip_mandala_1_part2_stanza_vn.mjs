/**
 * Removes per-stanza VN boilerplate from mandala_1_part2.json.
 * Stanzas should only carry verse fields (id, text, english, translation) plus optional sparse overrides.
 * Hymn-level + partPresentation defaults are applied at runtime in stanza_system.js.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const jsonPath = path.join(__dirname, "mandala_1_part2.json");

const STRIP = new Set([
	"bgId",
	"atmosphere",
	"apsaraSprite",
	"gandharvaSprite",
	"miniGame",
	"branchChoices",
	"cutsceneTag"
]);

const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
let removed = 0;

for (const hymn of data.hymns || []) {
	for (const s of hymn.stanzas || []) {
		for (const k of STRIP) {
			if (k in s) {
				delete s[k];
				removed++;
			}
		}
	}
}

fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("Removed stanza field entries:", removed);
