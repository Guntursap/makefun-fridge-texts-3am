// The Fridge Texts at 3AM — make.fun bounty entry.
// One short line the fridge would text its owner at 3am:
// dry, slightly needy, oddly observant about the kitchen after midnight.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "you've checked on me four times since midnight. i'm flattered, i'm unchanged, and the cold pizza at 2:47 absolutely counted.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
