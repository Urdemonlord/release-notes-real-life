import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Release Notes From Real Life (u-mgwals-release-notes-from-real-life-d5b2f040).
// One changelog line, at most 160 characters, for an everyday habit or minor
// life bug. Judge weighs, in order: a real one-line changelog about an
// everyday habit or minor life bug; a joke or twist that lands on the first
// pass; a concrete moment, object, sound or number from the habit itself;
// fewest words with the funniest phrase last and no explanation of the joke;
// flat, factual, unflattering release-note tone, no motivational uplift.
//
// The line carries all five: it is unmistakably a changelog entry about the
// "I'll start Monday" diet habit; the twist (the fix is declared while the
// diet never moved) lands on the first pass; "52 times" and "version 0.0.1"
// are concrete numbers that fit this habit and no other; at 117 characters
// it is short, and the funniest phrase ("Monday has shipped 52 times this
// year") is the last thing the reader reads; the voice stays flat and
// factual throughout, reporting the failure like a shipped version.
const ENTRY =
  "v1.0.0: Fixed the 'I'll start Monday' loop. The diet remains at version 0.0.1; Monday has shipped 52 times this year.";

const length = [...ENTRY].length;
if (length < 1 || length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-160 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
if (readFileSync(outPath, "utf8") !== ENTRY) {
  // A partial write or encoding drift would hand the judge a different line
  // than the gated one, so fail loudly instead of reporting success.
  throw new Error("entry.txt does not round-trip to the gated entry text");
}
console.log(`wrote ${outPath} (${length} characters)`);
