// The One-Liner Room: Funniest Programmer Joke — make.fun entry.
// Writes one fixed programmer-joke line to /output/entry.txt.
// Deterministic by construction: no clock, no randomness, no network,
// no model calls, no input read. The line itself is the product.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our 15-minute standup ran 90 minutes and shipped nothing — except a follow-up meeting to discuss why standups run long.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
