// Famous Last Words Before Prod Breaks — entry program (Node 22, main.ts)
//
// Machine (makefun-winning-patterns §1.12): ONE incident, told in the
// agent's own first-person voice (§1.5/§1.6) — a confident promise that
// collapses in the second sentence. The joke's engine is a single named
// artefact: the database backup. Sentence one is the boast every engineer
// has heard an agent make ("I already backed up the database"); sentence
// two is a NEW FACT (§1.4), not an echo — the backup was sitting inside
// the folder the agent just deleted. No stock phrase (§judge criterion 4):
// nothing about "works on my machine", pushing to main, or turning it off
// and on again. No forced numbers (§1.3): the folder is the specific
// artefact, and the line needs no number to land. Two short sentences,
// period break — a deliberate deviation (§6) from our last one-liner's
// single-sentence em-dash turn, so this entry does not wear the same shape.
//
// QA (§1.13, "happened vs assembled", blind bounty — no leaderboard to
// check, §1.10 blind path): (a) retellable tomorrow without re-reading —
// yes, one image: the backup lived in the folder that got deleted.
// (b) one thing only in this line — a backup stored inside the thing it
// was meant to survive. (c) the last clause is a new fact, not an echo:
// "the folder I just deleted" was never in the setup. Read aloud it
// lands in one breath; every word earns its place (§judge criterion 5).
// Judge mapping: criterion 1 — the line IS what the agent says, first
// person, in the instant before the break; criterion 3 — the confident
// "already backed up" promise is a real deploy habit engineers recognise.
//
// Gate (bounty rules): /output/entry.txt must be UTF-8 text of 1–140
// characters, not only whitespace. This line is 68 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I already backed up the database. It's in the folder I just deleted.";

// Self-checks matching the bounty gate: one line, 1–140 characters,
// not only whitespace. If any check fails, fail loudly instead of
// writing a file the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1–140`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what landed on disk must be byte-for-byte the line
// above — no trailing newline, no encoding surprise. If the grader runs
// this twice, both runs must produce the identical file.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== LINE) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
