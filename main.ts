// The Dinner Table Argument Line: the homemade-pie lie, caught red-handed.
// The joke is accusation + verifiable evidence: the "homemade" pie came from
// a box, and the box is still sitting in the recycling — the guest does not
// need to argue, they just need to point at the bin. Specific true detail
// (the box in the recycling), guest blurting it out mid-meal, zero collision
// with the field's grandmother / salting-before-tasting / ice-in-wine /
// ketchup-on-steak / turkey lanes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "That pie came from a box, and the box is still in the recycling if anyone wants to check.";

const chars = [...LINE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry length ${chars} chars outside the 1-180 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
