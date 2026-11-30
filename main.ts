// Defend Your Weirdest Food Combo in One Line — make.fun program/v1 entry.
// Writes one defended food-combo line to /output/entry.txt (gate: 1-199 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Cottage cheese with hot sauce and honey on toast defends itself: the cool curds take the heat, the honey pays the heat off, and the toast is just there to keep the peace.";

// The defense, in one sentence: the combo is named (cottage cheese +
// hot sauce + honey on toast), the reason is concrete (cool curds take
// the heat, honey pays it off), and the last clause turns the toast from
// a base into the peacemaker. Fail loudly if the line ever leaves the
// sealed 1-199 char gate, instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`line fails the 1-199 char gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
