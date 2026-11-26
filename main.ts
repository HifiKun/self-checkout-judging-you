// The Self-Checkout Is Judging You — make.fun entry.
//
// Writes one funny line in the voice of a smug self-checkout machine to
// /output/entry.txt. The line is fixed: the judge compares the text itself,
// so the program is deterministic — every run writes the same remark.
//
// The remark: a petty machine's-eye view of a basket of twelve yoghurts
// and nothing else. Smug, tight, one read, one sting.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, exactly as the till would say it (104 characters).
const LINE =
  "Twelve yoghurts. No spoon, no plan, no adult supervision. Please place your dignity in the bagging area.";

// The gate only accepts 1–200 characters of non-blank text. Fail loudly
// here instead of shipping an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

// The grader runs this in a sandbox where /output is the artifact dir.
// MAKEFUN_OUTPUT_DIR exists only so the entry can be run locally.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
