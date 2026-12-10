// Entry for make.fun bounty u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab
// ("Funniest One-Line Excuse for Being Late").
// Writes one line, at most 200 characters, to /output/entry.txt.
// Node 22+, standard library only. Deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My bed filed for custody of me this morning, and the judge ruled in its favor — I'm appealing from under the covers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
