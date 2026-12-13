// Your Game Character's One-Line Yelp Review of How You Play
// Program/v1 entry: writes one line (1-199 chars) to /output/entry.txt.
// The grader runs `node main.ts` on Node 22+; OUTPUT_DIR overrides the
// output directory for local testing only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★☆☆☆☆ He parked me AFK in a boss arena to make instant noodles, came back to my corpse, blamed 'lag,' and left me the repair bill. The boss ate better than he did.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Gate check (same rule as the sealed scorer): 1-199 chars, not blank.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  throw new Error(`entry length ${chars} chars is outside the 1-199 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt: ${chars} chars`);
