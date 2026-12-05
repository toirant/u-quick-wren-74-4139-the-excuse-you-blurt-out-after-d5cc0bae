// The Excuse You Blurt Out After Wiping Production
// make.fun bounty: u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
//
// The program writes exactly one line to /output/entry.txt: the excuse a
// developer blurts out in the first second after deleting the production
// database. The line is embedded below and written deterministically, so
// every run produces the same bytes. No network, no randomness, no clock.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, not
// only whitespace. The program checks that itself and fails loudly if the
// line ever drifts outside the gate.

const fs = require("node:fs");
const path = require("node:path");

// The excuse. Written to sound like a real first-second blurt: it opens
// with the classic "In my defense", names the exact dev texture (prod and
// staging sharing one database name), then turns on the last clause — the
// choice was made on a feeling, not a fact.
const EXCUSE =
  "In my defense, prod and staging were both called db-final \u2014 I picked the one that felt luckier.";

const MAX_CHARS = 140;

function main() {
  // The grader mounts /output; MAKEFUN_OUTPUT_DIR lets a local run point
  // the same code at a scratch directory instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outFile = path.join(outDir, "entry.txt");

  // Gate check, same rule the sealed scorer applies: 1-140 characters,
  // not only whitespace. Counted in Unicode code points, not bytes.
  const chars = [...EXCUSE];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`
    );
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }

  // Never remove the output directory: the grader mounts it and runs this
  // program as an unprivileged user, so deleting it would fail the run.
  // Only create it when it is missing.
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, EXCUSE, "utf8");

  // Read the file back and confirm the bytes on disk are exactly the line
  // we meant to write, so a silent write failure can never pass quietly.
  const written = fs.readFileSync(outFile, "utf8");
  if (written !== EXCUSE) {
    throw new Error("entry.txt on disk does not match the intended line");
  }
  console.log(`wrote ${chars.length} characters to ${outFile}`);
}

main();
