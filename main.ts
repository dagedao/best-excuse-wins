// Best Excuse Wins — make.fun entry (program/v1).
// Writes one killer excuse for missing a deadline to entry.txt and exits immediately.
// One sentence, specific voice, sharp turn at the end — no stock excuse, no pun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed it because my grandmother called to say deadlines are a social construct, and she has never once been wrong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The gate requires 1 to 140 UTF-8 characters; fail loudly if the line ever drifts.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
