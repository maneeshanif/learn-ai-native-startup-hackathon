import type Anthropic from "@anthropic-ai/sdk";
import { expect, test } from "vitest";
import { MAX_TURNS, runLoop, type CallModel } from "../src/loop.ts";
import recorded from "./fixtures/recorded.json" with { type: "json" };

// Real answers saved from one run. No key, no network, no cost.
const replies = recorded as unknown as Anthropic.Message[];

test("calls the tool once, then stops on the model's answer", async () => {
  let next = 0;
  const seen: Anthropic.MessageParam[][] = [];
  const replay: CallModel = async (messages) => {
    seen.push(structuredClone(messages));
    return replies[next++]!;
  };

  const result = await runLoop("Suggest a category", replay);

  expect(result.stop).toBe("answered");
  expect(result.trace.flatMap((t) => t.toolsCalled)).toEqual(["lookupCategories"]);
  expect(replies[0]!.content.find((b) => b.type === "tool_use")?.input).toEqual({});
  // The tool's result really went back to the model.
  expect(JSON.stringify(seen[1]!.at(-1))).toContain("Cost of goods: ingredients");
  expect(result.answer).toContain("ingredients");
});

test("a model that keeps asking for the tool stops at the turn cap", async () => {
  let calls = 0;
  const result = await runLoop("loop forever", async () => {
    calls++;
    return replies[0]!;
  });

  expect(result.stop).toBe("turn_cap");
  expect(calls).toBe(MAX_TURNS);
});

test("an expensive run stops at the cost cap", async () => {
  // Same recorded reply, with a made-up huge token count.
  const pricey = { ...replies[0]!, usage: { ...replies[0]!.usage, input_tokens: 600_000 } };
  let calls = 0;
  const result = await runLoop("expensive", async () => {
    calls++;
    return pricey;
  });

  expect(result.stop).toBe("cost_cap");
  expect(calls).toBe(1);
});

test("a cut-off or refused reply is not treated as an answer", async () => {
  const cut = { ...replies[1]!, stop_reason: "max_tokens" as const };
  const result = await runLoop("cut off", async () => cut);

  expect(result.stop).toBe("unexpected_stop");
  expect(result.answer).toBe("");
});

test("a tool we don't have gets an error back, not a guess", async () => {
  const wrong = {
    ...replies[0]!,
    content: replies[0]!.content.map((b) => (b.type === "tool_use" ? { ...b, name: "deleteBooks" } : b)),
  };
  const seen: Anthropic.MessageParam[][] = [];
  await runLoop("wrong tool", async (messages) => {
    seen.push(structuredClone(messages));
    return seen.length === 1 ? wrong : replies[1]!;
  });

  expect(JSON.stringify(seen[1]!.at(-1))).toContain("Unknown tool: deleteBooks");
});
