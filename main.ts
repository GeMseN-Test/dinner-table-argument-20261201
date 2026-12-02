// The Dinner Table Argument Line — make.fun entry.
// One sharp, funny sentence: an unpopular food opinion that could
// start an argument at any dinner table. The program writes exactly
// that line to /output/entry.txt, byte-identical on every run.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: first person, one concrete detail (buttercream, whipped
// Crisco), judgement at the end. 124 characters, 21 words — inside the
// gate (1-180 characters, at most 25 words, a single sentence).
const LINE =
  "I scrape the buttercream off my cake, and honestly, liking whipped Crisco just tells everyone your palate peaked at age six.";

// Self-check against the bounty gate before writing: one line, one
// sentence, 1-180 characters, at most 25 words. Fail loudly instead of
// submitting an invalid entry.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line fails the 1-180 character gate (${LINE.length})`);
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("line is over the 25-word limit");
}

// The grader runs with working directory / and hands the output folder
// through MAKEFUN_OUTPUT_DIR, so never resolve it relatively.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);
