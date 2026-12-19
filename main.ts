// make.fun entry: One Line: The Fridge at Midnight
// Writes the judged one-liner to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set).
// Plain JavaScript syntax in a .ts file, standard library only, no deps.
const fs = require("node:fs");
const path = require("node:path");

// The entry: one sentence, exactly as the judge will read it. The
// dating-app frame sets up two rejections (plain yogurt, leftovers
// with a past), and the closing "settle for the cheese" lands the
// payoff: after all that pickiness, the midnight fridge run still
// ends the way it always does.
const line =
  "At midnight I browse the fridge like a dating app, swiping past the " +
  "yogurt for being too plain and the leftovers for having too much " +
  "history, then settle for the cheese.";

// The gate accepts UTF-8 text of 1-280 characters, not only white
// space; fail loudly rather than ever writing an entry the judge
// would never see.
if (line.trim().length === 0 || line.length > 280) {
  throw new Error("entry text must be 1-280 chars, got " + line.length);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
