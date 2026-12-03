// Entry writer for the make.fun bounty "The Worst Excuse for Replying k
// to a Three-Paragraph Message". The whole program does one small job:
// keep the excuse line below, sanity-check it, and save it where the
// grader expects to find it.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse itself: read all three paragraphs in a parking lot, had a
// small cry by the carts, and answered "k" because melting ice cream in
// the trunk was on a tighter clock than any reply could be.
const excuseLine: string =
  "I read all three paragraphs in a grocery store parking lot, cried by the shopping carts, and sent k because the ice cream melting in my trunk had a stricter deadline than my feelings.";

// Guard rails from the bounty brief: the line must be between 1 and 280
// characters long, must contain something besides blank space, and must
// stay on a single line with no stray line breaks hiding inside it.
function checkExcuse(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `excuse runs ${text.length} characters; only 1-280 are allowed`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("excuse is nothing but blank space, so it fails");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse contains a line break; it must be one line");
  }
}

checkExcuse(excuseLine);

// Make sure the output folder exists, then drop the excuse in as a
// single line of plain text.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuseLine + "\n", "utf8");

console.log(
  `saved a ${excuseLine.length}-character excuse to /output/entry.txt`,
);
