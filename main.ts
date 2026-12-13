import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line: a game character's Yelp-style review of its player.
const line =
  "★★☆☆☆ Would not be played again: he skipped my tragic backstory, got lost for an hour, then blamed the map — sir, YOU hold the controller.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
