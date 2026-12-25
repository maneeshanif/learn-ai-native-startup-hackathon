// Turns golden/cases.jsonl into Promptfoo tests. HELD_OUT=1 gives the held-out five.
import { readFileSync } from "node:fs";

export default function tests() {
  const heldOut = process.env.HELD_OUT === "1";
  return readFileSync(new URL("./golden/cases.jsonl", import.meta.url), "utf8")
    .trim()
    .split("\n")
    .map((l) => JSON.parse(l))
    .filter((c) => c.held_out === heldOut)
    .map((c) => {
      if (!c.expected) throw new Error(`case ${c.id} has no expected answer`);
      return {
        description: `case ${c.id} (${c.kind})`,
        vars: { line: c.input, expected: c.expected },
        metadata: { id: c.id, kind: c.kind, heldOut },
      };
    });
}
