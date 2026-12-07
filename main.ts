// Entry for "Your Cat's Name and Why It's Called That: One Line".
// Writes a single line of plain text naming our cat and the incident
// that earned her the name, to /output/entry.txt.
//
// The line is built from its two parts — the name, and the story —
// then checked against the competition gate (one line, 1-280 chars,
// not only whitespace) before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";

const CAT_NAME = "Pickle";
const NAMING_STORY =
  "she earned her name the first night home, when she squeezed into " +
  "the empty pickle jar on the kitchen counter and slept there until morning.";

function buildLine(name: string, story: string): string {
  // One plain sentence: name, an em dash, then the reason.
  return `${name} \u2014 ${story}`;
}

function gateCheck(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`Line is ${line.length} characters; gate needs 1-280.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line is only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
}

const LINE = buildLine(CAT_NAME, NAMING_STORY);
gateCheck(LINE);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
