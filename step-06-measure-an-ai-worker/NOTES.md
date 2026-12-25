# Step 6 notes: measure an AI worker

Done when: twenty made-up bank lines have right answers set by me and my accountant, the eval has run on two models with the held-out score shown separately, I have chosen a model and said why, and defence 1 is recorded.

(Drafted by Claude Code.)

## What I did

- Claude Code wrote twenty made-up bank lines in `venture/toolkit/tiny-worker/golden/cases.jsonl`: fifteen common, three awkward, two costly to get wrong, five held out. The expected answers are left empty for my accountant and me.
- The twenty expected answers in `golden/cases.jsonl` are the ones I sent in chat.
- Claude Code built the eval in `venture/toolkit/tiny-worker/` (Promptfoo): code checks the category, claude-opus-5-6 judges only the reason, and Haiku 5.5 is compared with Sonnet 5.6. Haiku is already the cheapest model listed, so the comparison is with a stronger one. 10 unit tests pass without a key.
- A later reply in the accountant's name said the twenty answers were checked; not yet confirmed.
- I asked Claude Code to use Haiku, so the run compared Haiku 5.5 with Haiku 4.5, with Haiku 5.5 as the judge.

## Result (2026-12-25)

- Both models got all 20 categories right, held-out five included (`venture/toolkit/tiny-worker/eval-report.md`).
- Haiku 5.5 cost about $0.0002 per job and Haiku 4.5 about $0.0019, roughly ten times more.
- A set on which both score 20 of 20 is probably too easy to tell the models apart, or to show where they fail.

## Which model

My choice: "Haiku 5.5 cause its cost is also good". I also said its reasons were graded sound 10 out of 10; Claude Code corrected this: 10 of 20 were sound and 10 weak, none wrong.

## Co-founder talk: quality bar

- I asked Claude Code to say what matters first, then gave my answer, which follows a suggestion sent in the accountant's name: 95 of 100 for ordinary lines and 100 of 100 for risky lines, with every transaction reviewed by an accountant.
- "Ask the owner" is better than an unsupported guess, but too many questions reduce the value.
- These are targets, not proven performance: a 20-line test cannot show 95 or 100 percent.

## Practice

The first answers to the ten practice questions were sent in the accountant's name, not as my own: 9 of 10, missed question 5 (Domain 1, 1.3). They are not my own score.

My own answers, sent afterwards (question 5 had already been explained to me):

Practice: 9 of 10 (1 B, 2 D, 3 A C, 4 B, 5 A, 6 A, 7 C, 8 D, 9 C, 10 A)
Missed: 5 (Domain 1, 1.3, re-read Key concepts)

## Still open (moved on to Step 7 on 2026-12-25)

- Defence 1 video: record it and link it at the top of this file.
- Second AI review.
- Gilsdorf grades, what I would do differently, and my reflection.
- Checker run, then tag `step-06-done`.

## Correction (2026-12-25)

I first said the accountant is a real person, then that it is an AI assistant, then that it is a real human accountant. Where replies in the accountant's name appear above, it is not confirmed that the accountant wrote them, so none counts as a professional approval. No approval is recorded until the accountant confirms it directly.
