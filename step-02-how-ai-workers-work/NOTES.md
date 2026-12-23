Done when: a tiny worker for my venture calls one tool, stops on the model's answer or a cap, writes a trace with tokens and cost, passes its tests with no key, and I can explain how it works.

(Drafted by Claude Code; I will change it if it is not what I mean.)

Route: On my own

# Step 02 notes: How AI Workers Work

## What I did

Claude Code built `venture/toolkit/tiny-worker/` and ran it once with Claude Haiku 5.5. It suggests a category for a made-up bakery's bank line, using one tool, `lookupCategories`.

- Run it: `npm start` (needs the key in `.env`).
- Test it: `npm test` (no key, no network).
- The real run: 2 calls, $0.000246 in total (see `trace.json`).
- The turn cap was broken on purpose (one test failed: 8 calls instead of 5), then restored (3 tests passed). Two more tests were added in round 2 (5 pass).

## The six words

Drafted by Claude Code because I asked; not yet rewritten in my own words.

- **Model:** the AI that reads the text I send and writes a reply, such as Claude Haiku. It runs no code itself.
- **Token:** a small piece of text, often part of a word. The price is counted per token.
- **Tool:** a function in my code that the model can ask for, such as `lookupCategories`.
- **Agent loop:** call the model, run the tool it asks for, send back the result, and repeat until it answers or hits a limit.
- **MCP server:** a standard way to offer my tools to AI apps such as Claude or ChatGPT.
- **AI Worker:** a loop made dependable, with a job, tools, memory, limits, a person who checks it and a known cost per result.

## Spending limit

I confirmed that my Claude Console workspace has a spending limit. The key is only in a git-ignored `.env`.

## Co-founder talk (my answers to five questions)

1. My code runs the tool and sends the result back to Haiku.
2. A "retry limit" stops a looping model (precisely: the turn cap and cost cap in code; an instruction is only a request).
3. The worker can only suggest a category; it can't change any books.
4. With an MCP server, customers could use my tool inside Claude or ChatGPT.
5. To wait for approval, the worker needs to save its state.

## Dr. Gilsdorf rounds

Grades are Claude Code's own.

Round 1: 8/10. The loop, caps, trace and 3 tests met the step; no test for a cut-off reply or an unknown tool.
Round 2: 9/10. Added those two tests (5 pass, typecheck clean). Still missing: handling of network or API errors, and more than one real run.
Second AI: not done.

## What I would do differently

Drafted by Claude Code, not confirmed by me: add handling for network and API errors, and run it on more than one bank line.

## Practice

Practice: 10 of 11 (1 D, 2 C, 3 A, 4 B, 5 C D, 6 B, 7 A, 8 A, 9 D, 10 A, 11 B)
Missed: 8 (Domain 4, 4.2, re-read Key concepts)

Question 7 was answered "b" once before the question had appeared on screen; that reply isn't counted.

## Reflection

Drafted by Claude Code from our session because I asked to continue; these are not my own words yet.

- What I learned: the model only asks for a tool and my code runs it; limits belong in code, not in instructions.
- What was hard: working out where to look first when a run stops at the turn cap (question 8). The answer is the tool results in the trace.
- What I will learn next on my own: read my `trace.json` line by line and say what each call sent and got back.
