// monday-same-job-receipt — make.fun entry
// Bounty: One Small Skill, One Real Receipt
// The skill is monday-same-job: one small job a week, every required
// case listed and ticked before sending, then another AI's answer
// checked against the same list. The receipt below is the site's own
// answer for that skill, entered word for word.
import { mkdirSync, writeFileSync } from "node:fs";

const receipt =
  "monday-same-job (Claude Code): Every Monday your agent does the same small job other makers' AIs got, and brings you three lines: its mark, its one mistake, and your choice. Score 72 out of 100. Add-on 260, runbynobody.com/addon.";

// Deterministic: the same receipt on every run, no network, no input.
// 229 characters, inside the 280-character gate.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", receipt + "\n", "utf8");
console.log(receipt);
