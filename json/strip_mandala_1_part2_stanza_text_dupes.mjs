/** Remove english + translation from stanzas in mandala_1_part2.json (verse text lives in "text" only). */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const jsonPath = path.join(__dirname, "mandala_1_part2.json");

const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
let n = 0;
for (const hymn of data.hymns || []) {
	for (const s of hymn.stanzas || []) {
		if ("english" in s) {
			delete s.english;
			n++;
		}
		if ("translation" in s) {
			delete s.translation;
			n++;
		}
	}
}
fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("Removed fields:", n);
