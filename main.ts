// One lost sock, one status update: this program writes a single fixed
// line to entry.txt. The joke itself is a constant — no clock, no random
// draw, no network — so every run produces the exact same bytes.
// Standard library only: nothing to install, nothing to fetch at runtime.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sock escaped the dryer, set up home between the couch cushions,
// and discovered that life without its pair suits it just fine.
const statusUpdate =
  "Update: I'm living in the couch now. The remote pays rent in crumbs. My pair thinks I'm dead. Honestly? I'm thriving.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${statusUpdate}\n`, "utf8");
