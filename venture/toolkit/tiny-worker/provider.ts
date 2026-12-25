// The worker from step 2, called by Promptfoo once per case.
import { createMessage } from "./eval/client.ts";
import { costUsd } from "./prices.ts";
import { runLoop, tools } from "./src/loop.ts";

export default class WorkerProvider {
  private model: string;
  constructor(options: { config: { model: string } }) {
    this.model = options.config.model;
  }
  id() {
    return this.model;
  }
  async callApi(line: string) {
    const task = [
      `Categorize this bank line: "${line}". DR means money went out, CR means money came in.`,
      "Answer with one category from the chart of accounts, or \"Owner's personal\", or \"Ask the owner\".",
      "Give your reason in one or two sentences. Make the last line exactly: CATEGORY: <your answer>",
    ].join("\n");
    const result = await runLoop(task, (messages) =>
      createMessage({
        model: this.model,
        max_tokens: 2048,
        // Haiku 4.5 does not accept the effort setting.
        ...(this.model === "claude-haiku-4-5" ? {} : { output_config: { effort: "low" as const } }),
        system: "You help keep the books of a made-up bakery. Look up its categories before suggesting one.",
        tools,
        messages,
      }),
    );
    const prompt = result.trace.reduce((n, t) => n + t.inputTokens, 0);
    const completion = result.trace.reduce((n, t) => n + t.outputTokens, 0);
    // runLoop's own total is at Haiku prices, so price the tokens for this model here.
    const cost = costUsd(this.model, prompt, completion);
    return {
      output: result.answer,
      cost,
      tokenUsage: { prompt, completion, total: prompt + completion },
      metadata: { stop: result.stop },
    };
  }
}
