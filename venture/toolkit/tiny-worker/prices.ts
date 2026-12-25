// US dollars per million tokens. Read on 2026-12-25 from
// https://platform.claude.com/docs/en/about-claude/pricing
// Haiku 5.5: the price for prompts up to 100,000 tokens.
export const PRICES: Record<string, { input: number; output: number }> = {
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
  "claude-haiku-4-5": { input: 1, output: 5 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-opus-5-6": { input: 4, output: 20 },
};

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  const price = PRICES[model];
  if (!price) throw new Error(`no price for model ${model}`);
  return (inputTokens * price.input + outputTokens * price.output) / 1_000_000;
}
