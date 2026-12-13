// A one-line product review of being a human, written to entry.txt.
// The bladder behaves for hours, then panics at the front door; the
// second star is earned only by actually making it inside in time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "Bladder behaved through a three-hour drive, then declared an emergency when my keys touched the front door; second star's for making it — ★★☆☆☆";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

// Self-check against the gate (1-180 UTF-8 characters, non-blank) and
// the brief (single sentence, 25 words or fewer, star rating last).
const words = review.trim().split(/\s+/).length;
if (review.length < 1 || review.length > 180 || !review.trim()) {
  throw new Error(`review must be 1-180 non-blank characters, got ${review.length}`);
}
if (words > 25) {
  throw new Error(`review must be 25 words or fewer, got ${words}`);
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line");
}

const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(review);
console.log(`(${review.length} characters, ${words} words)`);
