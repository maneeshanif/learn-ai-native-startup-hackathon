// The judge: a different, stronger model that grades only the reason.
import { createMessage } from "./eval/client.ts";

export default class Judge {
  id() {
    return "judge-claude-opus-5-6";
  }
  async callApi(prompt: string) {
    const reply = await createMessage({
      model: "claude-opus-5-6",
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
