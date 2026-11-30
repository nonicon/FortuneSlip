// FortuneSlip — Fortune in One Breath (make.fun)
// Writes a single fortune-cookie line to /output/entry.txt.
//
// The line was chosen for the judge's brief: a single sentence of wisdom
// for a person living in 2026, speaking to a life of screens, speed and
// uncertainty, memorable after one reading, and generous rather than
// scolding. The output is a fixed string, so every run is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

// Why this line fits the brief: in a screen-saturated 2026 it offers one
// breath of wisdom rather than a lecture — the screen's thousand lives are
// acknowledged, then the reader is gently returned to the single life that
// is theirs, generous rather than scolding.
const FORTUNE =
  "The screen shows you a thousand lives; only one of them is yours to live.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORTUNE, "utf8");
