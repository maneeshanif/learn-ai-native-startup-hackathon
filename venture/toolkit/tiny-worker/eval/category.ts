import { readCategory } from "./answer.ts";

export default function category(output: string, context: { vars: { expected: string } }) {
  const got = readCategory(output);
  const pass = got.toLowerCase() === context.vars.expected.toLowerCase();
  return { pass, score: pass ? 1 : 0, reason: pass ? "exact" : `got "${got || "no category"}"` };
}
