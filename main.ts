// One-line alarm clock review (<=140 characters) for make.fun.
// The joke: a wind-up clock whose ticking does the waking long
// before its bell ever gets the chance.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars: my wind-up alarm ticked beside my pillow all night, so by its 6:30 bell I was dressed, caffeinated, and holding a grudge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
