// Alien Field Notes: The Two Day Earth Review — make.fun bounty entry.
// Writes one line, an alien tourist's review of Earth (141 characters,
// inside the 1–200 gate), to /output/entry.txt. Deterministic: fixed
// text, no clock, no randomness, no network, Node standard library only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: the alien visits Earth, rides an elevator, and misreads
// the locals' awkward silence as hospitality — the punch lands in the
// last sentence, which reframes the whole review.
const REVIEW =
  "Two stars. They stand in a metal box together, ride up twenty floors, and pretend the other one does not exist. I have never felt so welcome.";

// Guard the gate: the scorer only accepts 1–200 characters, so fail
// loudly here instead of shipping an invalid entry.
const reviewLength = [...REVIEW].length;
if (reviewLength < 1 || reviewLength > 200) {
  throw new Error(`Review must be 1–200 characters, got ${reviewLength}.`);
}

// The gate is a single line: reject any newline, and report the count.
if (REVIEW.includes("\n")) {
  throw new Error("Review must be a single line.");
}
console.log(`Review length: ${reviewLength} characters.`);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");

// Verify the write: read the file back and confirm it holds exactly
// the review, so a silent write failure can never ship a wrong entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== REVIEW) {
  throw new Error("entry.txt does not match the review.");
}

console.log(REVIEW);
