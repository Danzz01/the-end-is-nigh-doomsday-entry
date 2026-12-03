// The End Is Nigh: Funniest Doomsday Prediction
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Fixed string, fully deterministic: no dates, randomness, or wall-clock values.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry line (83 chars): Pi Day, March 14 — the date IS the joke. The universe
// rounds pi down to 3 and deletes the rest: date and reason are one idea,
// and the punchline needs no setup beyond the date itself.
const ENTRY =
  "March 14, 2027: Pi Day \u2014 the universe rounds itself down to 3 and deletes the rest.";

// Gate: the entry must be 1–200 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1–200 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
