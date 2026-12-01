// Funniest One-Line Programmer Horoscope — make.fun entry
// The task: write one horoscope line for a programmer, at most 159
// characters, that reads like a real star-sign forecast until the
// last few words. This program writes that single line to
// /output/entry.txt and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pick (142 characters, inside the 1–159 gate): Mercury enters
// the house of code review — a stranger approves your pull request
// in seconds, and you never trust them again. Second person, a
// forecast about the week ahead, a sharp turn at the end, and a sting
// every developer recognises: the instant approval is the scary part,
// not the rejection. No stock material (no 404, no coffee, no "works
// on my machine"), no setup followed by an explainer — the line is
// the whole joke.
const ENTRY =
  "Mercury enters your house of code review this week: a stranger will approve your pull request in seconds, and you will never trust them again.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1 to 159 characters, not only
  // whitespace, in a single line — enforce all three here so a bad
  // entry fails loudly instead of silently.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 159) {
    throw new Error(`entry fails the 1-159 character gate: ${chars.length} characters`);
  }
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
    throw new Error(`entry must be one non-blank line: ${JSON.stringify(ENTRY)}`);
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Read it back and confirm the file holds exactly the one line —
  // no trailing newline, no extra words — before reporting success.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error(`entry file mismatch: ${JSON.stringify(written)}`);
  }
  console.log(`wrote ${chars.length}-character entry to ${OUT_PATH}`);
}

main();
