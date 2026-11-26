// One-Line Office Jokes
// make.fun bounty: u-markk-st-one-line-office-jokes-a51f2bcc
// Writes one single-line joke about office life to /output/entry.txt.
// Node 22+, standard library only, no network, fully deterministic:
// the same joke, byte for byte, on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. It turns on a real office detail everyone recognises —
// emailing IT about a broken printer — and the laugh detonates on the
// last two words: the automated reply claims the request was printed
// successfully, the very thing that failed.
const JOKE =
  "I emailed IT to say the printer was broken, and it replied that my request had been printed successfully.";

// The gate allows 1 to 199 characters on a single line. Refuse to emit
// anything that would fail it instead of writing a bad entry. The line
// is also checked for stray whitespace at either end, so the file holds
// exactly the joke and nothing else — no trailing newline, no padding.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`joke is ${JOKE.length} characters, outside the 1-199 gate`);
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}
if (JOKE !== JOKE.trim()) {
  throw new Error("joke must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
