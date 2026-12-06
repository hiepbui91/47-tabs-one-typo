// 47 Tabs, One Typo.
// Writes one funny one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, one line,
// not only white space. This text is under 200 characters, one line, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I opened 47 tabs to fix one typo, but the tabs unionized, elected the typo as shop steward, and now I need its written permission to close any of them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
