import { test, expect } from "vitest";
import { match, type Line } from "./match";

// One bank line: money out, Rs 12,000 (written in paisa), on 5 December.
const bank: Line = { id: "bank-1", amount: 1200000, currency: "PKR", direction: "out", date: "2026-12-05" };

// Claude Code wrote case 1 as the example.
test("case 1: one fitting entry is matched", () => {
  const books: Line[] = [{ ...bank, id: "A", date: "2026-12-04" }];

  const result = match(bank, books);

  expect(result).toEqual({ status: "matched", entryIds: ["A"] });
});

// Claude Code wrote cases 2 to 10 from SPEC.md.
const entry = (id: string, change: Partial<Line> = {}): Line => ({ ...bank, id, date: "2026-12-04", ...change });
const ask = (...entryIds: string[]) => ({ status: "ask", entryIds });
const none = { status: "none", entryIds: [] };

test("case 2: two fitting entries, ask and list both", () => {
  expect(match(bank, [entry("A"), entry("B", { date: "2026-12-05" })])).toEqual(ask("A", "B"));
});

test("case 3: two entries add up to the bank line, ask", () => {
  expect(match(bank, [entry("A", { amount: 700000 }), entry("B", { amount: 500000 })])).toEqual(ask("A", "B"));
});

test("case 4: money out does not match money in", () => {
  expect(match({ ...bank, direction: "in" }, [entry("A")])).toEqual(none);
});

test("case 5: a different currency does not match", () => {
  expect(match(bank, [entry("A", { currency: "USD" })])).toEqual(none);
});

test("case 6: same reference but 6 days apart, ask", () => {
  const line = { ...bank, reference: "INV-7" };
  expect(match(line, [entry("A", { reference: "INV-7", date: "2026-11-29" })])).toEqual(ask("A"));
});

test("case 7: the fitting entry is already matched, ask", () => {
  expect(match(bank, [entry("A", { matchedTo: "bank-0" })])).toEqual(ask("A"));
});

test("case 8: no entries, no match", () => {
  expect(match(bank, [])).toEqual(none);
});

test("case 9: 4 days apart with no reference, no match", () => {
  expect(match(bank, [entry("A", { date: "2026-12-01" })])).toEqual(none);
});

test("case 10: only one of two has the bank line's reference, matched", () => {
  const line = { ...bank, reference: "INV-7" };
  expect(match(line, [entry("A"), entry("B", { reference: "INV-7" })])).toEqual({ status: "matched", entryIds: ["B"] });
});

test("case 11: same amount and date but a different reference, ask", () => {
  const line = { ...bank, reference: "INV-7" };
  expect(match(line, [entry("A", { reference: "INV-9" })])).toEqual(ask("A"));
});
