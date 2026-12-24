# Step 4 notes: Agent Skills

Done when: two expert skills and one founder skill are written and tested, and each expert rule is checked against its source by me or an accountant.

(Drafted by Claude Code.)

## What I did

- I chose two expert decisions, business-or-personal and expense category, and decided how a repeating shared bill is handled.
- Claude Code wrote the three skills and their tests, and ran the tests.
- One miss: the first interview input did not load `interview-debrief`. The description was rewritten and all four then behaved.
- No accountant yet. The rules that have a source were checked by Claude Code against the text, and I accepted them on its plain-English summary (see Source check).

## Dr. Gilsdorf rounds

Grades are Claude Code's own.

Round 1: 7/10. Three skills and tests written; one input missed its skill.
Round 2: 8/10. Description fixed. Still missing: checked sources, and tests of harder real cases.
Second AI: not done.

## What I would do differently

Drafted by Claude Code, not confirmed by me: check each rule's source before writing examples.

## Source check

On 2026-12-24 and 2026-12-25 Claude Code read the paragraphs and summarized them in plain English, and I accepted the summaries. No accountant has checked them.

- From EU Regulation 2023/1803 on EUR-Lex: IAS 2 paragraphs 6 and 34, IAS 19 paragraph 11, IFRS 16 paragraphs 5 and 6.
- From the IFRS Conceptual Framework on ifrs.org (free account): paragraphs 3.10, 3.13, 3.14, 4.69, 4.70 and 1.17.

Partly our own judgment: keeping shop books apart from the owner's, the "to earn the income or run the shop" wording, and "money the owner takes is not salary". Rules about asking the owner have no source.
