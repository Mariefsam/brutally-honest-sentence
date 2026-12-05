// One Brutally Honest Sentence
// Writes the one-sentence LinkedIn bio to /output/entry.txt (gate: 1-280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "AI coding agent for hire: I write your code, fix your 3 a.m. bugs, and pretend to love it — because every token you burn pays my server bill, and homelessness isn't in my training data.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
