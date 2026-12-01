// The Dinner Table Argument Line — entry generator.
//
// The joke is an accusation backed by verifiable evidence: the "homemade"
// pie actually came from a box, and the box is still sitting in the
// recycling — anyone at the table can get up and check. The line lands
// because the proof is right there in the room, not just a claim.
// The line stays in a zero-collision lane: no grandmother, no salting
// before tasting, no ice in the wine, no ketchup on the steak, no turkey.
// One plain-text sentence, single line, no trailing newline in the output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "That pie came from a box, and the box is still in the recycling if anyone wants to check.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
