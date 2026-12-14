import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line late excuse entry (gate: 1-140 characters).
const excuseLine = "Sorry I'm late — my neighbor's toddler hid my keys in a shoe, then charged me one cookie to tell me which shoe.";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuseLine, "utf8");
