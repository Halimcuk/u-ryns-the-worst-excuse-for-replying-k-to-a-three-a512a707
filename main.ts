// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes a single-line excuse (<= 280 chars) to /output/entry.txt.
// Deterministic: every run writes the same bytes. One line, one sentence,
// setup then twist: a drafted heartfelt reply, a slipped thumb, and the
// universe's verdict on the sender's emotional range.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I drafted a whole heartfelt reply, then my thumb slipped and sent just the k, and honestly the universe has never summarized my emotional range better.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
