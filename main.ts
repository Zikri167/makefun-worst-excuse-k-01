import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I tried to write back, but every draft sounded like a wedding vow, so I sent the one letter with commitment issues.";

function checkExcuse(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 280) {
    throw new Error(`excuse must be 1-280 characters, got ${charCount}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must fit on a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
}

checkExcuse(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote ${excuse.length} characters to /output/entry.txt`);
