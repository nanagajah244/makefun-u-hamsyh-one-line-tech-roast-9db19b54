// One-Line Tech Roast — u-hamsyh-one-line-tech-roast-9db19b54
// Writes a single fresh roast line to /output/entry.txt (program/v1).
// No network, no randomness: the same line every run.
//
// Candidate selection (8 drafted, scored against the judge's 5 criteria
// in order): the winner targets the models themselves (hallucination —
// specific and current, not printers/robots/cloud), turns on a genuine
// surprise (the apology itself is hallucinated), and lands in 66 chars
// with a clean spoken rhythm and a parallel final beat. Runners-up:
// the verbose-apology chatbot (88 chars, flatter twist), the smart
// speaker that bought jazz (75 chars, known ordering trope), the
// password manager locked out of its own life (86 chars, mild snap).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner of 8 drafted candidates, scored against the judge's 5 criteria.
const ENTRY =
  "My AI apologised for hallucinating, then hallucinated the apology.";

// Gate guard: the entry must be 1–160 chars, non-blank, a single line.
// Fail loudly instead of writing an entry the gate would refuse.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`Invalid entry (${ENTRY.length} chars): ${ENTRY}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
