# Step 3 notes: Code You Can Direct

## Done when

Drafted by Claude Code: `match.ts` matches a bank line to a recorded transaction, or says there is no match; every test written from my rules passes unchanged; and my review names one mistake or gap that was caught.

## What I did

- I decided the matching rules by answering questions; Claude Code typed them into `venture/toolkit/match-bank-line/SPEC.md`.
- Claude Code wrote all the tests and the code, because I asked it to. I did not write a test myself.
- The tests were committed before the code (commit "step-03: spec and failing tests"); 10 failed then.
- A gap (a different reference number still matched) became case 11. All 11 tests pass.
- Instruction 2 (learning TypeScript with exercises) was not done, apart from reading the example test and the main rule.

## Dr. Gilsdorf rounds

Grades are Claude Code's own.

Round 1: 8/10. Spec, 10 failing tests, then passing code; the reference conflict was not covered.
Round 2: 9/10. Case 11 added and passing. Still missing: splits of three or more, and runtime checks on wrong input.
Second AI: not done.

## What I would do differently

Drafted by Claude Code, not confirmed by me: write at least one test myself before the code.

## Practice

Not done yet: skipped on 2026-12-24 because I was unwell. To do before tagging step-03-done.

## Reflection

Drafted by Claude Code from our session; these are not my own words yet.

- What I learned: passing tests don't prove the code is right if a case is missing from them.
- What was hard: a different reference number still matched; adding case 11 fixed it.
- What I will learn next on my own: write one test myself and watch it fail before the code exists.
