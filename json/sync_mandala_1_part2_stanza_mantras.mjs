/**
 * Merges stanza id + text from mandala_1_part2.json into mandala_1_part2_vn.json
 * as stanzaMantras on each hymn (for authoring visibility; engine can prefer these).
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const part2Path = join(__dirname, 'mandala_1_part2.json');
const vnPath = join(__dirname, 'mandala_1_part2_vn.json');

const part2 = JSON.parse(readFileSync(part2Path, 'utf8'));
const vn = JSON.parse(readFileSync(vnPath, 'utf8'));

const byNumericId = new Map();
for (const h of part2.hymns || []) {
	byNumericId.set(Number(h.id), h);
}

for (const key of Object.keys(vn.hymns || {})) {
	const m = /^1\.(\d+)$/.exec(key);
	if (!m) continue;
	const numId = Number(m[1]);
	const hymn = byNumericId.get(numId);
	if (!hymn || !Array.isArray(hymn.stanzas)) continue;
	vn.hymns[key].stanzaMantras = hymn.stanzas.map(s => ({
		id: s.id,
		text: String(s.text || '').trim()
	}));
}

writeFileSync(vnPath, JSON.stringify(vn, null, 2) + '\n', 'utf8');
console.log('Updated', vnPath, 'with stanzaMantras for', Object.keys(vn.hymns || {}).length, 'hymns');
