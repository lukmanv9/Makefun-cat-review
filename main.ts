// Cat's honest review one-liner: writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, 112 chars, within the 1-120 cap).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Two stars. The can opener works, but the human keeps sitting on MY laptop and calls the 3am zoomies 'a problem.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
