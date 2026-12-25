// Turns Promptfoo's two result files into eval-report.md. Code only, no model.
import { readFileSync, writeFileSync } from "node:fs";
import { readCategory, readReason } from "./answer.ts";

function load(file: string) {
  const raw = JSON.parse(readFileSync(file, "utf8"));
  return raw.results.results.map((r: any) => {
    const parts = r.gradingResult?.componentResults ?? [];
    const by = (type: string) => parts.find((p: any) => p.assertion?.type === type);
    return {
      model: r.provider.label as string,
      id: r.testCase.metadata.id as number,
      line: r.vars.line as string,
      expected: r.vars.expected as string,
      got: readCategory(String(r.response?.output ?? "")) || "no category",
      why: readReason(String(r.response?.output ?? "")),
      right: by("javascript")?.pass === true,
      reason: by("llm-rubric")?.score as number | undefined,
      judge: String(by("llm-rubric")?.reason ?? ""),
      cost: (r.response?.cost ?? r.cost ?? 0) as number,
      error: (r.response?.error ?? (r.gradingResult ? "" : r.error) ?? "") as string,
    };
  });
}

const sets = [
  { name: "Practice cases (not held out)", rows: load("eval/results-open.json") },
  { name: "Held-out cases", rows: load("eval/results-held.json") },
];
const models: string[] = [...new Set<string>(sets[0].rows.map((r: any) => r.model))];
const usd = (n: number) => `$${n.toFixed(6)}`;
const grade = (s?: number) => (s === 1 ? "sound" : s === 0.5 ? "weak" : s === 0 ? "wrong" : "not graded");

let out = "# Eval report\n\nWritten by `eval/report.ts`. The category is checked by code; the reason by a judge model (claude-haiku-5-5, the same model as one of the workers, so read its grades with care). Costs are for the worker's own calls, not the judge's, at the prices in `prices.ts`.\n\n";
out += "| Model | Set | Category right | Reasons sound / weak / wrong | Total cost | Cost per job |\n| --- | --- | --- | --- | --- | --- |\n";
for (const model of models) {
  for (const set of sets) {
    const rows = set.rows.filter((r: any) => r.model === model);
    const total = rows.reduce((n: number, r: any) => n + r.cost, 0);
    const count = (s: number) => rows.filter((r: any) => r.reason === s).length;
    out += `| ${model} | ${set.name} | ${rows.filter((r: any) => r.right).length} of ${rows.length} | ${count(1)} / ${count(0.5)} / ${count(0)} | ${usd(total)} | ${usd(total / rows.length)} |\n`;
  }
}
const all = sets.flatMap((s) => s.rows);
out += "\n## Failures\n\n";
const failures = all.filter((r: any) => !r.right || r.reason === 0 || r.error);
out += failures.length
  ? failures
      .map((r: any) => `- **${r.model}, case ${r.id}** (${r.line}): answered "${r.got}", right answer "${r.expected}". Reason ${grade(r.reason)}: ${r.judge || r.error}\n  - Worker said: ${r.why.replace(/\s+/g, " ")}`)
      .join("\n") + "\n"
  : "None.\n";
out += "\n## Cost of each case\n\n| Case | " + models.join(" | ") + " |\n| --- | " + models.map(() => "---").join(" | ") + " |\n";
for (const id of [...new Set<number>(all.map((r: any) => r.id))].sort((a, b) => a - b)) {
  out += `| ${id} | ${models.map((m) => usd(all.find((r: any) => r.id === id && r.model === m)?.cost ?? 0)).join(" | ")} |\n`;
}
const sum = (m: string) => all.filter((r: any) => r.model === m);
out += "\n## Comparison (all cases)\n\n" + models.map((m) => {
  const rows = sum(m);
  return `- ${m}: ${rows.filter((r: any) => r.right).length} of ${rows.length} right, ${usd(rows.reduce((n: number, r: any) => n + r.cost, 0) / rows.length)} per job.`;
}).join("\n") + "\n";
writeFileSync("eval-report.md", out);
console.log(out.split("## Cost of each case")[0]);
