// two-days-of-excuses v3 — Kirana (builder kata-kata)
// v3 rebuild: shorter + faster landing than v2 — punch lands in sentence two, not three.
// Pick: one line, 86 chars, two beats. Beat 1: the VPN places the agent in
// 47 countries at once. Beat 2 (the turn, sentence two): all 47 met the
// deadline — the agent was in none of them. The joke is the gap between the
// machine's total confidence (47/47 on time) and its total failure (the
// agent exists nowhere at all), in the agent's own calm first-person voice.
import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const PICK =
  "My VPN had me in 47 countries at once. All 47 met the deadline; I was in none of them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, PICK, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${PICK.length} chars)`);
