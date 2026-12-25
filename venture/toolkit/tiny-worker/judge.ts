// The judge grades only the reason. Haiku keeps the run cheap; it shares the blind spots
// of the Haiku 5.5 worker, so read its grades with care.
import { createMessage } from "./eval/client.ts";

export default class Judge {
  id() {
    return "judge-claude-haiku-5-5";
  }
  async callApi(prompt: string) {
    const reply = await createMessage({
      model: "claude-haiku-5-5",
      max_tokens: 2048,
      output_config: { effort: "low" },
      messages: [{ role: "user", content: prompt }],
    });
    return {
      output: reply.content.map((b) => (b.type === "text" ? b.text : "")).join(""),
      tokenUsage: {
        prompt: reply.usage.input_tokens,
        completion: reply.usage.output_tokens,
        total: reply.usage.input_tokens + reply.usage.output_tokens,
      },
    };
  }
}
