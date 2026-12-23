import Anthropic from "@anthropic-ai/sdk";
import { writeFileSync } from "node:fs";
import { runLoop, tools } from "./loop.ts";

// The SDK reads ANTHROPIC_API_KEY from .env (loaded by `npm start`).
const client = new Anthropic();
const model = process.env.ANTHROPIC_MODEL ?? "claude-haiku-5-5";
const task = process.argv[2] ?? "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why.";

// Keep the model's replies so the tests can replay them.
const replies: Anthropic.Message[] = [];
const result = await runLoop(task, async (messages) => {
  const reply = await client.messages.create({
    model,
    max_tokens: 1024,
    output_config: { effort: "low" },
    system: "You help keep the books of a made-up bakery. Look up its categories before suggesting one.",
    tools,
    messages,
  });
  replies.push(reply);
  return reply;
});

writeFileSync("trace.json", JSON.stringify({ model, task, ...result }, null, 2) + "\n");
writeFileSync("test/fixtures/recorded.json", JSON.stringify(replies, null, 2) + "\n");
console.log(JSON.stringify(result, null, 2));
