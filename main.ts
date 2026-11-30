import { mkdirSync, writeFileSync } from "node:fs";

// Cat Hotel Review: One Line, No Mercy.
// A single deterministic line: the cat rates its human as a hotel stay —
// food, bed, staff and service, with the punch landing inside the one line.
const LINE =
  "Food: five stars, plated on the floor. Bed: a warm, snoring human. " +
  "Staff: one trembling servant. Service: he opens doors I never asked for. " +
  "Would rebook.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
