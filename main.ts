// The End Is Nigh: Funniest Doomsday Prediction — one line naming the day
// the world ends, with a short funny reason, written to /output/entry.txt.
//
// The line: 29 February 2027 — a date that cannot occur, because 2027 is
// not a leap year. The joke and the day are the same idea: the calendar
// spots its own impossible date, panics, and deletes the year to hide the
// error, which is what ends the world. It was picked pairwise against
// seven other candidates (New Year's resolutions cancelling out, Death
// flattered by Halloween skeletons, the Mayans' sticky note, and others)
// on the judge's criteria order: date plus reason first, then the joke
// landing without the obvious pun, the day fitting the reason, invention,
// and tightness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "29 February 2027: the calendar spots a date that doesn't exist, panics, and deletes the year to hide the error.";

// The gate takes UTF-8 text of 1 to 200 characters, not only white space.
// Fail loudly instead of emitting an entry the gate would refuse.
const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0) {
  throw new Error(`entry.txt would fail the gate: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
