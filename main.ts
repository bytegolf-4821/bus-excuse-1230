// Joke mechanism: the bus confesses it saw the wave, then piles up small
// onboard chaos (fogged mirror, ringing stop bell, beeping fare box) until
// cowardice wins and it reinterprets the wave as stretching — one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Sorry, I saw you waving, but my mirror was fogged by a steamed bun, the stop bell was ringing for a lady with a leaking grocery bag, my fare box kept beeping, and I pretended you were just stretching.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
