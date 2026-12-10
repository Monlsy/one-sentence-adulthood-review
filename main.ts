// The Funniest One-Line Review of Adulthood — make.fun entry.
//
// The program writes a single sentence, the funniest one-line review
// of adulthood, to $MAKEFUN_OUTPUT_DIR/entry.txt (the file the sealed
// gate reads). The review: adulthood is a subscription nobody signed
// up for, billed monthly in rent, back pain, and meetings that could
// have been an email. Three bills, one joke: the money, the body, and
// the calendar — every adult recognises all three at once, which is
// what makes the line land instead of just describing.
//
// Deterministic by design: no clock, no randomness, no network, no
// input files. Two runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Adulthood is a subscription you never signed up for, billed monthly in rent, back pain, and meetings that could have been an email.";

// The sealed gate accepts UTF-8 text of 1 to 240 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || !SENTENCE.trim()) {
  console.error(`sentence is ${SENTENCE.length} chars, outside the 1-240 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE + "\n", { encoding: "utf8" });
// The grader reads outputs as a different user than the one running
// this program, so force world-readable even under a strict umask.
chmodSync(entryPath, 0o644);

console.log(SENTENCE);
