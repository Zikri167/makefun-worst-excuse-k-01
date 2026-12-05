// Writer for the make.fun entry "The Worst Excuse for Replying k to a
// Three-Paragraph Message". One job only: take the excuse line below,
// check it against the bounty rules, and save it where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: three paragraphs landed mid-MRI, under strict orders to
// stay perfectly still — the reply obeyed, apart from one escaped letter.
const line: string =
  "Your message arrived during my MRI; the technician said 'stay perfectly still,' so my reply stayed perfectly still too — except one letter escaped: k.";

// Bounty guard rails: the excuse must run 1-280 characters, stay on a
// single line, and hold something more than blank space.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`excuse is ${text.length} characters; the limit is 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse is blank space only, which does not count");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must stay on one line; a line break slipped in");
  }
}

validate(line);

// Create the output folder if it is missing, then save the line with a
// trailing newline, the way a plain text entry is expected to end.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(`wrote ${line.length} characters to /output/entry.txt`);
