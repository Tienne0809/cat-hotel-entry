import { mkdirSync, writeFileSync } from "node:fs";

// Cat Hotel Review: One Line, No Mercy.
// A single deterministic line: the cat rates its human as a hotel stay —
// food, bed, staff and service — four ratings in one line, punch inside it.
const LINE =
  "Food: five stars, plated on the floor. Bed: a warm, snoring human. " +
  "Staff: one trembling servant. Service: opens doors I never asked for. " +
  "Would rebook.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
