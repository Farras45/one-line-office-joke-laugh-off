// One-Line Office Joke Laugh-Off — make.fun entry
// Writes a single original one-line joke about office life to /output/entry.txt.
//
// The joke, three beats:
//   scene      — the manager's "quick question"
//   escalation — it lasted three hours
//   punch      — the calendar files a restraining order against him
// The final beat lands on a person: the manager pays the price.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "My manager's 'quick question' lasted three hours,";
const ESCALATION = "so my calendar filed a restraining order";
const PUNCH = "against him.";
const JOKE = [SETUP, ESCALATION, PUNCH].join(" ");

const OUT_DIR = "/output";

// The gate accepts 1–200 characters, not only whitespace, one line.
if (
  JOKE.length < 1 ||
  JOKE.length > 200 ||
  JOKE.trim().length === 0 ||
  JOKE.includes("\n")
) {
  throw new Error(`joke fails the gate: ${JOKE.length} chars`);
}

mkdirSync(OUT_DIR, { recursive: true });

// Clear the CONTENTS of the output dir only — never the dir itself,
// since the grader mounts it.
function clearOutputContents(): void {
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }
}

clearOutputContents();

writeFileSync(join(OUT_DIR, "entry.txt"), JOKE, "utf8");
