import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "Day 1 (mid-morning): Chin tucks 5x hold 5s. Shoulder rolls 10 each way. Clasp hands behind back, hold 15s x2. 4 box breaths: in 4, hold 4, out 4, hold 4.",
  "Day 2 (after lunch): Look 20ft away 20s x3 (20-20-20). Palms over closed eyes 20s. Ear to shoulder hold 15s each side. 4 box breaths.",
  "Day 3 (afternoon slump): Wrist circles 10 each way. Prayer stretch hold 15s. Reverse prayer hold 15s. Finger spreads 10x. 4 box breaths.",
  "Day 4 (between meetings): Seated cat-cow 8x. Seated twist hold 15s each side. Shoulder-blade squeeze hold 5s x8. 4 box breaths.",
  "Day 5 (late morning, stand): March in place 30s. Heel raises 15x. Seated knee lifts 10 each side. Ankle circles 10 each way. 4 box breaths.",
  "Day 6 (3pm): Look 20ft away 20s x2. Chin tucks 5x. Chest opener hold 15s x2. Seated cat-cow 6x. 4 box breaths.",
  "Day 7 (end of day): Shoulder rolls 10 each way. Neck tilt hold 15s each side. Wrist circles 10 each way. Seated twist 15s each side. 6 breaths in 4, out 6."
].join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
