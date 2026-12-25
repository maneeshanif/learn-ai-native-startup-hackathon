import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

// The larger models can decline a request; "default" lets the API retry on another model.
export async function createMessage(params: Anthropic.MessageCreateParamsNonStreaming): Promise<Anthropic.Message> {
  if (params.model.startsWith("claude-haiku")) return client.messages.create(params);
  const reply = await client.beta.messages.create({
    ...(params as any),
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
  } as any);
  return reply as unknown as Anthropic.Message;
}
