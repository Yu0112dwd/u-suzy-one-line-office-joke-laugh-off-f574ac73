// One-Line Office Joke Laugh-Off
// make.fun bounty: u-suzy-one-line-office-joke-laugh-off-f574ac73
// Writes one original one-line joke about office life to /output/entry.txt.
// The punchline: the printer, the one machine nobody trusts, is the only
// honest witness in the performance review.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our office printer has seen things. It jammed during my performance review and I swear it was the only one in the room telling the truth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
