// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry (program/v1).
// Bounty: u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6
// Gate: /output/entry.txt is UTF-8 text of 1-180 characters, not only
// white space. Judge: one line roasting the entrant's own Wi-Fi and the
// way it betrays them — precise complaint, surprise turn, one-breath
// rhythm, worth repeating.
//
// Three angles considered:
//  A) Full-bars lie: "…it's not a router, it's a gaslighter with
//     antennas." Precise, but the gaslighter turn is a well-worn label.
//  B) Corner-only signal: "…like it's a campfire and the signal is
//     heat." Charming simile, low sting — the reader smiles, not winces.
//  C) Assassin timing: it waits for the unmute, then dies. The wince
//     lands before the laugh, and "assassin with perfect timing" is
//     the repeatable phrase. PICKED, with the full-bars lie folded in
//     as the setup so two precise betrayals feed one turn.
// Shrink pass: one scene, one turn, no second joke competing for the
// punch; every clause earns its place in a single breath.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My Wi-Fi shows full bars, waits until I unmute on a work call, then dies — it's not unstable, it's an assassin with perfect timing.";

// Gate + judge anchors: 1-180 characters, one line, names the Wi-Fi,
// and carries the betrayal (the bars lie and the timed dropout).
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be one line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing white space");
  }
  if (!/wi-?fi|router/i.test(text)) {
    throw new Error("entry must roast the Wi-Fi");
  }
  // One breath: a single sentence, no double spaces, so the line reads
  // aloud without a stumble and the punch lands in one beat.
  if (!/^[^.!?]+[.]$/.test(text) || / {2,}/.test(text)) {
    throw new Error("entry must be one sentence in one breath");
  }
  if (!/full bars/i.test(text) || !/unmute/i.test(text) || !/dies/i.test(text)) {
    throw new Error("entry must carry the betrayal: bars lie, unmute, dropout");
  }
}

function selfTest(): void {
  const invalid = [
    "",
    "   ",
    "My printer is slow and I hate it.",
    "My Wi-Fi is bad.\nReally bad.",
    " My Wi-Fi shows full bars and dies.",
    "My Wi-Fi shows full bars. Then it dies on unmute.",
    `My Wi-Fi ${"is very ".repeat(30)}bad.`,
  ];
  for (const bad of invalid) {
    let threw = false;
    try {
      validate(bad);
    } catch {
      threw = true;
    }
    if (!threw) throw new Error(`selfTest: ${JSON.stringify(bad)} should fail`);
  }
}

selfTest();
validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY + "\n", "utf8");

// Read it back: what lands on disk must be exactly the entry we wrote.
const written = readFileSync(target, "utf8").trim();
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}

console.log(ENTRY);
console.log(
  `chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`,
);
