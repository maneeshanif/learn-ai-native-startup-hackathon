// Runs both sets, then writes the report. Needs ANTHROPIC_API_KEY in .env. Spends money.
import { spawnSync } from "node:child_process";

const env = { ...process.env, PROMPTFOO_DISABLE_TELEMETRY: "1", PROMPTFOO_DISABLE_UPDATE: "1", PROMPTFOO_DISABLE_SHARING: "1" };
const run = (command, extra = {}) => spawnSync(command, { shell: true, stdio: "inherit", env: { ...env, ...extra } }).status;

for (const [set, heldOut] of [["open", "0"], ["held", "1"]]) {
  // Promptfoo exits with 100 when some cases fail: that is a result, not a crash.
  const status = run(`npx promptfoo eval --env-file .env --no-cache -o eval/results-${set}.json`, { HELD_OUT: heldOut });
  if (status !== 0 && status !== 100) process.exit(status ?? 1);
}
process.exit(run("npx tsx eval/report.ts") ?? 1);
