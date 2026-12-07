// Your Houseplant's One-Line Review of You — make.fun entry.
//
// The program writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt): the review this houseplant would give its
// caretaker, in the plant's own voice — honest about the light, the
// watering, and the neglect.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: a two-step causal chain in the plant's voice.
// Setup — rehoused to the sunny windowsill for a "fresh start" (the light
// he promised). Escalation — he then forgot the window existed, so the
// plant now runs on spite and a single surviving leaf (the neglect).
// One concrete object (the windowsill) plus one specific neglect detail
// (the forgotten window) carry the whole joke; nothing else is needed.
const LINE =
  "He moved me to the sunny windowsill for 'a fresh start,' then forgot the window existed, so now I photosynthesize out of spite and one remaining leaf.";

// Self-check: the gate requires UTF-8 text of 1-199 characters, not only
// whitespace, and the task requires exactly one sentence.
const sentenceEndings = LINE.match(/[.!?](?:\s|$)/g) ?? [];
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} characters, must be 1-199`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (sentenceEndings.length !== 1) {
  throw new Error(
    `line has ${sentenceEndings.length} sentence endings, must be exactly 1`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
