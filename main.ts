// A text from dad: car maintenance sliding into a grades talk.
// One message to /output/entry.txt; gate allows at most 160 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Oil, tires, grades: two fine, one conversation. Revised after GPT
// review: its brake and running-on-fumes variants only muddied a
// punchline that is cleanest left unspecified, so the draft stays.
const line =
  "Son, I checked the oil, the tires, and your grades. Two of them are fine, and we need to talk about the third one.";

const limit = 160;
if (line.length < 1 || line.length > limit) {
  throw new Error(`dad text is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("dad sends it as one text, no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not dad's text");
}
console.log(`text from dad verified: ${line.length}/${limit} chars`);
