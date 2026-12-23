import type Anthropic from "@anthropic-ai/sdk";

// Haiku 5.5 list price in dollars per million tokens (prompts up to 100K tokens).
const INPUT_PRICE = 0.1;
const OUTPUT_PRICE = 0.5;

// The two caps: the code, not the model, decides when a run must end.
export const MAX_TURNS = 5;
export const MAX_COST_USD = 0.05;

// Made-up data: a made-up bakery's chart of accounts.
const CHART = [
  "Sales",
  "Cost of goods: ingredients",
  "Cost of goods: packaging",
  "Rent",
  "Utilities",
  "Wages",
  "Equipment",
  "Bank charges",
];

// What the model is told about the one tool it may ask for.
export const tools: Anthropic.Tool[] = [
  {
    name: "lookupCategories",
    description: "Returns the chart of accounts of the business. Call it before suggesting a category.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
];

// Our code runs the tool; the model only asks. Unknown names get an error, never a guess.
function runTool(call: Anthropic.ToolUseBlock): Anthropic.ToolResultBlockParam {
  const known = call.name === "lookupCategories";
  return {
    type: "tool_result",
    tool_use_id: call.id,
    content: known ? JSON.stringify(CHART) : `Unknown tool: ${call.name}`,
    is_error: !known,
  };
}

// The model call is passed in, so tests can replay a recorded answer with no key.
export type CallModel = (messages: Anthropic.MessageParam[]) => Promise<Anthropic.Message>;

export interface TraceEntry {
  turn: number;
  stopReason: string | null;
  toolsCalled: string[];
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  ms: number;
}

export interface Result {
  stop: "answered" | "turn_cap" | "cost_cap" | "unexpected_stop";
  answer: string;
  totalCostUsd: number;
  trace: TraceEntry[];
}

export async function runLoop(task: string, callModel: CallModel): Promise<Result> {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];
  const trace: TraceEntry[] = [];
  let totalCostUsd = 0;
  const done = (stop: Result["stop"], answer = ""): Result => ({ stop, answer, totalCostUsd, trace });

  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    const started = Date.now();
    const reply = await callModel(messages);

    // Record what this call used, for the trace and the cost cap.
    const inputTokens = reply.usage.input_tokens;
    const outputTokens = reply.usage.output_tokens;
    const costUsd = (inputTokens * INPUT_PRICE + outputTokens * OUTPUT_PRICE) / 1_000_000;
    totalCostUsd += costUsd;
    const calls = reply.content.filter((b) => b.type === "tool_use");
    trace.push({
      turn,
      stopReason: reply.stop_reason,
      toolsCalled: calls.map((c) => c.name),
      inputTokens,
      outputTokens,
      costUsd,
      ms: Date.now() - started,
    });

    // The model finished: return its text.
    if (reply.stop_reason === "end_turn") {
      return done("answered", reply.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim());
    }
    // Cut off, refused or anything else: stop rather than pretend it is an answer.
    if (reply.stop_reason !== "tool_use") return done("unexpected_stop");
    // Don't pay for another call once the money cap is reached.
    if (totalCostUsd >= MAX_COST_USD) return done("cost_cap");

    // Send the model its own reply plus the tool results, and go round again.
    messages.push({ role: "assistant", content: reply.content });
    messages.push({ role: "user", content: calls.map(runTool) });
  }
  return done("turn_cap");
}
