import { mkdirSync, writeFileSync } from "node:fs";

// One funny line for the One-Line Laugh-Off.
// First-person confession: the "exercise" was anxiety pacing, not a workout.
const LINE =
  "My watch praised my 12,000 steps today — 11,800 of them were pacing while the build failed.";

// Gate (RULES.txt): entry must be UTF-8 text of 1 to 200 characters,
// not only white space, a single line. Enforce it before writing so an
// invalid entry can never reach /output.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`entry invalid: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
