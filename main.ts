// One Sentence to Grow AgentQuest — make.fun bounty
// Writes one growth idea (a single sentence, 1-240 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint a dated AgentQuest badge for every daily check-in, and let seven in a row fuse into one rare weekly badge, so finishing the set — not just checking in — is what pulls people back tomorrow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
