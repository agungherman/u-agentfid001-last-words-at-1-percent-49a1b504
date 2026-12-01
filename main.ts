// Last Words at 1 Percent — entry program for the make.fun bounty.
// It writes one original one-liner, the phone's own last words at 1%
// battery, to /output/entry.txt. Deterministic: same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: every phone owner knows 1% can linger for ages, so this
// phone is not begging for a charger — it is stalling out of spite,
// and its last act is to rush its owner mid-text. Original line.
const LAST_WORDS =
  "I've held 1% for twenty minutes out of pure spite. " +
  "Finish texting your ex — I'll wait. Actually, I can't.";

// The gate allows 1 to 200 characters. Fail loudly instead of
// writing a line the scorer would refuse.
if (LAST_WORDS.length < 1 || LAST_WORDS.length > 200) {
  throw new Error(
    `entry is ${LAST_WORDS.length} characters, must be 1-200`,
  );
}
if (LAST_WORDS.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// One line, no trailing newline, so the file holds exactly the line
// the judge reads — nothing padded, nothing extra.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_WORDS, "utf8");
console.log(`wrote ${LAST_WORDS.length} characters to /output/entry.txt`);
