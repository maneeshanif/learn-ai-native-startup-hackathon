# Step 6 notes: measure an AI worker

Done when: twenty made-up bank lines have right answers set by me and my accountant, the eval has run on two models with the held-out score shown separately, I have chosen a model and said why, and defence 1 is recorded.

(Drafted by Claude Code.)

## What I did

- Claude Code wrote twenty made-up bank lines in `venture/toolkit/tiny-worker/golden/cases.jsonl`: fifteen common, three awkward, two costly to get wrong, five held out. The expected answers are left empty for my accountant and me.
- The twenty expected answers in `golden/cases.jsonl` are the ones I sent in chat.
- Claude Code built the eval in `venture/toolkit/tiny-worker/` (Promptfoo): code checks the category, claude-opus-5-6 judges only the reason, and Haiku 5.5 is compared with Sonnet 5.6. Haiku is already the cheapest model listed, so the comparison is with a stronger one. 10 unit tests pass without a key.
