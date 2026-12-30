// Joke mechanism: the bus confesses in its own voice, "sailed" turns the
// missed stop into a voyage, and the pigeon collecting an unpaid fare in
// exact change makes the escape-and-apologise ending pay off the setup.
const fs = require("node:fs");
const path = require("node:path");

const sentence =
  "Sorry I sailed right past your stop, but a pigeon on my windscreen was staring me down like I owed it exact change for a fare I never paid, so I kept rolling and hoped an apology counts as payment in full.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), sentence + "\n", "utf8");
