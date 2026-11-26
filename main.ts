import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One star for Earth: the gravity wobbles, humans queue for coffee like it is oxygen, and the tacos were so good I have formally requested a second abduction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
