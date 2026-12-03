// The End Is Nigh: Funniest Doomsday Prediction
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Fixed string, fully deterministic: no dates, randomness, or wall-clock values.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "March 14, 2027: Pi Day \u2014 the universe rounds itself down to 3 and deletes the rest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
