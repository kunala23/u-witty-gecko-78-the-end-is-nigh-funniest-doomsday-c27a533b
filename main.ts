// The End Is Nigh: Funniest Doomsday Prediction
// make.fun bounty u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// The program writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the day the
// world ends plus a short funny reason. A judge model compares lines two at
// a time on: (1) a date + a funny reason in one line, (2) a joke that lands
// and surprises instead of reaching for the obvious pun, (3) the day fitting
// the reason as one idea, (4) invention, (5) tight single-line readability.
//
// The joke: 31 December is the year's last day, the natural expiry date for
// anything sold as a yearly trial — so the universe's free trial runs out on
// New Year's Eve, and the one email that could save us is sitting in spam.
// The date and the reason are the same idea: an expired subscription that
// nobody renewed, on the one day of the year when subscriptions expire.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The predicted end of the world: New Year's Eve, the last day of the year,
// when every yearly trial and subscription comes up for renewal.
const END_DATE = "31 December 2029";

// Why it ends: the universe was on a free trial, it lapsed, and the renewal
// notice went to spam — so nobody ever clicked renew.
const REASON =
  "when the universe's free trial expires and the renewal email lands in spam";

function buildPrediction(): string {
  return `The world ends on ${END_DATE}, ${REASON}.`;
}

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Mirror that gate here so a bad line
// fails loudly in our own run instead of silently at grading time.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  // Honor the output directory the grader hands us; default to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Files we create must be readable by every user (the grader reads them
  // as another user): umask 022 gives fresh files mode 0644.
  process.umask(0o022);
  mkdirSync(outputDir, { recursive: true });

  const entry = buildPrediction();
  validateEntry(entry);

  // Write only inside the output directory; never touch the directory
  // itself (no chmod, rename or remove on it), only the file within it.
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, entry, "utf8");
  chmodSync(entryPath, 0o644);

  // Read-back self-check: verify the bytes on disk are exactly the entry
  // we validated, so a partial write or encoding slip fails loudly here
  // instead of silently reaching the judge as a corrupted line.
  const written = readFileSync(entryPath, "utf8");
  if (written !== entry) {
    throw new Error(
      `entry.txt on disk (${written.length} chars) does not match the validated entry (${entry.length} chars)`,
    );
  }

  console.log(`wrote ${entryPath} (${entry.length} characters):`);
  console.log(entry);
}

main();
