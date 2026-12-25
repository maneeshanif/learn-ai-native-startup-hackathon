# Step 4 notes: Agent Skills

Done when: two expert skills and one founder skill are written and tested, and each expert rule is checked against its source by me or an accountant.

(Drafted by Claude Code.)

## What I did

- I chose two expert decisions, business-or-personal and expense category, and decided how a repeating shared bill is handled.
- Claude Code wrote the three skills and their tests, and ran the tests.
- One miss: the first interview input did not load `interview-debrief`. The description was rewritten and all four then behaved.
- The rules that have a source were checked by Claude Code against the text, and I accepted them on its plain-English summary. A reply in the accountant's name then marked all ten right (see Source check); that is not yet confirmed.

## Dr. Gilsdorf rounds

Grades are Claude Code's own.

Round 1: 7/10. Three skills and tests written; one input missed its skill.
Round 2: 8/10. Description fixed. Still missing: checked sources, and tests of harder real cases.
Second AI: not done.

## What I would do differently

Drafted by Claude Code, not confirmed by me: check each rule's source before writing examples.

## Source check

On 2026-12-24 and 2026-12-25 Claude Code read the paragraphs and summarized them in plain English, and I accepted the summaries. On 2026-12-25 a reply in the accountant's name answered the ten rules, and I passed the reply to Claude Code: every rule was marked right, with no changes. The reply was to the plain-English list of rules, not the skill files or their examples.

- From EU Regulation 2023/1803 on EUR-Lex: IAS 2 paragraphs 6 and 34, IAS 19 paragraph 11, IFRS 16 paragraphs 5 and 6.
- From the IFRS Conceptual Framework on ifrs.org (free account): paragraphs 3.10, 3.13, 3.14, 4.69, 4.70 and 1.17.

Partly our own judgment: keeping shop books apart from the owner's, the "to earn the income or run the shop" wording, and "money the owner takes is not salary". Rules about asking the owner have no source.

## Co-founder talk

Claude Code asked what an owner or accountant checks first to decide what a payment was for. On 2026-12-25 an answer came in the accountant's name, and I passed it to Claude Code. It is not yet confirmed. In this order:

1. The invoice, bill or receipt.
2. The bank statement narration or reference.
3. Any note or message from the owner that came with the payment.
4. If it is still unclear, ask the owner before booking anything. Never guess or force a category.

Claude Code's view: rule 3 of `business-or-personal` sounded generic, and this order of checks would make it specific. I decided to add this order to the `business-or-personal` skill.

## Practice

Practice: 11 of 11 (1 D, 2 B, 3 C, 4 A B, 5 C, 6 D, 7 A, 8 C, 9 D, 10 B, 11 D)
Missed: none

## Reflection

- What I learned: I learned how to write skills with clear descriptions.
- What was hard and how I got past it: the descriptions were hard; one skill did not load until it was rewritten.
- What I will learn next on my own: how to test skills on harder real cases.

## Correction (2026-12-25)

I first said the accountant is a real person, then that it is an AI assistant, then that it is a real human accountant. Where replies in the accountant's name appear above, it is not confirmed that the accountant wrote them, so none counts as a professional approval. No approval is recorded until the accountant confirms it directly.
