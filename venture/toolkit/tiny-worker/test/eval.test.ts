import { describe, expect, it } from "vitest";
import { readCategory, readReason } from "../eval/answer.ts";
import { costUsd } from "../prices.ts";

describe("reading the worker's answer", () => {
  it("takes the last CATEGORY line and ignores markdown stars", () => {
    expect(readCategory("Flour is used to bake.\n**CATEGORY: Cost of goods: ingredients**")).toBe(
      "Cost of goods: ingredients",
    );
  });
  it("returns nothing when there is no CATEGORY line", () => {
    expect(readCategory("I think it is rent.")).toBe("");
  });
  it("gives the reason without the CATEGORY line", () => {
    expect(readReason("Money to the landlord.\nCATEGORY: Rent")).toBe("Money to the landlord.");
  });
});

describe("cost of a call", () => {
  it("prices input and output tokens per million", () => {
    expect(costUsd("claude-sonnet-5-6", 1_000_000, 1_000_000)).toBeCloseTo(12);
    expect(costUsd("claude-haiku-5-5", 1000, 100)).toBeCloseTo(0.00015);
  });
  it("refuses a model with no price", () => {
    expect(() => costUsd("unknown", 1, 1)).toThrow(/no price/);
  });
});
