import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's already Saturday in Sydney, so this isn't a Friday deploy — " +
  "I'm just shipping dangerously early for Monday.";

// The gate is 1-140 characters of non-whitespace text; fail loudly here
// rather than write an entry the judge would never see.
if (LINE.trim().length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
