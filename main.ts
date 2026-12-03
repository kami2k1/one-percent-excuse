// The One Percent Excuse — a make.fun entry.
// Writes the laptop's one-line excuse to /output/entry.txt.
//
// The joke: the laptop's last act was writing this very sentence, so the
// excuse itself is what killed it. Output is exactly the line, no trailing
// newline, so both runs write identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I had one percent left and I blew it on this sentence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
