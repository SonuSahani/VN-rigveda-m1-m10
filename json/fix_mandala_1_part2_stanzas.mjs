/**
 * Repairs mandala_1_part2.json stanzas that only have id+text (broken JSON / missing english+translation).
 * Idempotent: stanzas that already have "english" are left unchanged.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const jsonPath = path.join(__dirname, "mandala_1_part2.json");

/** True if this "text": is inside a hymn stanza object (has "id":), not a cutscene line ("who":). */
function isStanzaTextField(s, t) {
  let depth = 0;
  let j = t - 1;
  while (j >= 0) {
    if (s[j] === "}") depth++;
    else if (s[j] === "{") {
      if (depth === 0) {
        const block = s.slice(j, t);
        return block.includes('"id":') && !block.includes('"who":');
      }
      depth--;
    }
    j--;
  }
  return false;
}

function readQuotedString(src, quoteStart) {
  if (src[quoteStart] !== '"') return null;
  let i = quoteStart + 1;
  while (i < src.length) {
    const c = src[i];
    if (c === "\\") {
      i += 2;
      continue;
    }
    if (c === '"') {
      const raw = src.slice(quoteStart, i + 1);
      return { raw, value: JSON.parse(raw), end: i + 1 };
    }
    i++;
  }
  return null;
}

function main() {
  let s = fs.readFileSync(jsonPath, "utf8");
  let out = "";
  let i = 0;
  while (i < s.length) {
    const t = s.indexOf('"text":', i);
    if (t === -1) {
      out += s.slice(i);
      break;
    }
    out += s.slice(i, t);
    let m = t + 7;
    while (m < s.length && /\s/.test(s[m])) m++;
    if (s[m] !== '"') {
      out += s[t];
      i = t + 1;
      continue;
    }
    const parsed = readQuotedString(s, m);
    if (!parsed) {
      out += s[t];
      i = t + 1;
      continue;
    }
    if (!isStanzaTextField(s, t)) {
      out += s.slice(t, parsed.end);
      i = parsed.end;
      continue;
    }
    const textVal = parsed.value;
    let k = parsed.end;
    while (k < s.length && /\s/.test(s[k])) k++;
    if (s[k] === ",") k++;
    while (k < s.length && /\s/.test(s[k])) k++;
    const rest = s.slice(k, k + 40).trimStart();
    if (rest.startsWith('"english"')) {
      out += s.slice(t, k);
      i = k;
      continue;
    }
    if (s[k] !== "}") {
      out += s.slice(t, k);
      i = k;
      continue;
    }
    let kAfter = k + 1;
    while (kAfter < s.length && /\s/.test(s[kAfter])) kAfter++;
    const commaAfterBrace = s[kAfter] === ",";
    const block =
      '"text": ' +
      JSON.stringify(textVal) +
      ",\n          " +
      '"english": ' +
      JSON.stringify(textVal) +
      ",\n          " +
      '"translation": ' +
      JSON.stringify(textVal) +
      "\n        }" +
      (commaAfterBrace ? "," : "");
    out += block;
    k++;
    while (k < s.length && /\s/.test(s[k])) k++;
    if (s[k] === ",") k++;
    i = k;
  }

  fs.writeFileSync(jsonPath, out, "utf8");
  JSON.parse(out);
  console.log("OK: repaired stanzas, JSON valid.");
}

main();
