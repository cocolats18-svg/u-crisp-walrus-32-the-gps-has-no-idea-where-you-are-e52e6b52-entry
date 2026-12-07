import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line = "In 300 metres, turn left at the cow, then right at the other cow. We are improvising now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
