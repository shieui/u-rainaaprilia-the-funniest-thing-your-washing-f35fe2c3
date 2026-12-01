// The Funniest Thing Your Washing Machine Would Say
// Writes one first-person line in the washing machine's voice to /output/entry.txt,
// then reads it back and verifies it against the competition gate:
// UTF-8 text, 1 to 280 characters, not only whitespace, a single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Revised line (v2): the confession now ends on a threat — the machine will do it
// again on Tuesday. The callback sharpens the surprise turn and keeps the smug
// voice running to the last word, instead of ending flat on "I regret nothing."
const LINE =
  "I ate your left sock. It was delicious. I regret nothing — and I will do it again on Tuesday.";

const MAX_CHARS = 280;
const OUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Read-back verification: the file must hold exactly the line, within the limit.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE) {
  console.error("FAIL: read-back mismatch");
  process.exit(1);
}
if (back.length < 1 || back.length > MAX_CHARS) {
  console.error(`FAIL: length ${back.length} outside 1-${MAX_CHARS}`);
  process.exit(1);
}
if (back.trim().length === 0) {
  console.error("FAIL: entry is only whitespace");
  process.exit(1);
}
if (back.includes("\n") || back.includes("\r")) {
  console.error("FAIL: entry is not a single line");
  process.exit(1);
}
console.log(`OK: entry.txt holds exactly the line (${back.length} chars, single line)`);
console.log(back);
