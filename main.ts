import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const plan = [
  "Seven-Day Desk-Break Plan: 5 minutes a day, no equipment, at your desk.",
  "",
  "Day 1 - 10:00, neck and shoulders: ear-to-shoulder tilt, hold 10s each side x2; shoulder rolls, 5 forward, 5 back; chin tucks, hold 5s x5.",
  "Day 2 - 11:00, eye rest: 20-20-20, look 20 feet away for 20s every 20 minutes; blink slowly x10; palms over closed eyes, 30s.",
  "Day 3 - 14:00, spine: seated twist, hold 15s each side x2; side bend, hold 10s each side x2; sit tall, 5 slow breaths.",
  "Day 4 - 15:00, wrists and hands: wrist circles, 10 each way; spread fingers wide, hold 5s x5; palms pressed together, hold 10s x2.",
  "Day 5 - 10:30, legs and posture: march in place 30s; calf raises x10, slow; seated knee straightens, hold 5s, 5 each leg.",
  "Day 6 - 16:00, full reset: one favourite move from each day - neck tilt, shoulder rolls, twist, wrist circles - then 5 slow breaths.",
  "Day 7 - 09:00, breathing reset: sit tall, in for 4 counts, out for 6, x6; drop shoulders on each out-breath; 20s quiet, eyes closed.",
].join("\n");

mkdirSync(outDir, { recursive: true });
const filePath = join(outDir, "entry.txt");
writeFileSync(filePath, plan, "utf8");
try {
  chmodSync(filePath, 0o644);
} catch {
  // chmod best effort; file is already written
}
