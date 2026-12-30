import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence only, in the bus's own voice: the stop cord, the fare
// box and the timetable all conspire, and the bus panics into being
// an express service it was never scheduled to be.
const excuse =
  "Sorry, I saw the wave, but the woman in seat three was working my stop cord like a rosary, my fare box had swallowed a folded bill, and I was four minutes late, so I panicked and became an express.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
