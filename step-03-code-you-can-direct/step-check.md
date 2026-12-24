# Checker report: step check of step-03-code-you-can-direct

Made by the work-checker skill (scripts/check.py). No AI: the same files always give the same report. Saved unedited; to change it, run the check again.

**Read:** `step-03-code-you-can-direct/README.md` (its Submission checklist); the files in `step-03-code-you-can-direct` and `venture/`; `venture/docs/decision-log.md`; git (tracked files, commits, tags, changes)

## Exceptions to look into (2)

- [ ] NOTES.md: its first line is `Drafted by Claude Code: `match.ts` matches a bank line to a recorded transaction`: start with `Done when: ...` (docs/notes-template.md)
- [ ] NOTES.md: no `Practice: N of M` line: record your score and the domain of each miss (the score is not graded)

## What the code checked

**Files the checklist names**

| Check | Result |
| --- | --- |
| `SPEC.md` (found at `venture/toolkit/match-bank-line/SPEC.md`) | yes |
| `REVIEW.md` (found at `venture/toolkit/match-bank-line/REVIEW.md`) | yes |

**NOTES.md**

| Check | Result |
| --- | --- |
| NOTES.md starts with your "Done when" sentence | **no**: its first line is `Drafted by Claude Code: `match.ts` matches a bank line to a recorded transaction`: start with `Done when: ...` (docs/notes-template.md) |
| Your Gilsdorf grades (out of 10) are recorded | yes |
| A practice record (`Practice: 8 of 11 (...)`) | **no**: no `Practice: N of M` line: record your score and the domain of each miss (the score is not graded) |
| Reflection: what you learned | yes |
| Reflection: what was hard and how you got past it | yes |
| Reflection: what you will learn next on your own | yes |

**The decision log**

| Check | Result |
| --- | --- |
| The decision log has step 03's main decision | yes |
| It says who decided, and the main decision is marked as yours | yes |

**Git**

| Check | Result |
| --- | --- |
| `.dev.vars` (local secrets) is not committed | yes |
| `.env` (local secrets) is not committed | yes |
| `node_modules/` is not committed | yes |
| `.wrangler/` is not committed | yes |
| `.cloudflare/` is not committed | yes |
| `dist/` (build output) is not committed | yes |
| A lockfile is committed beside `venture/toolkit/tiny-worker/package.json` | yes |
| Tag step-03-done | not checked: not tagged yet: tag the commit in GitHub Desktop once the step is complete (a gate step only once its evidence from real people is in) |
| Everything is committed | not checked: 2 changed or new file(s) in the step folder or venture/ not committed yet (review them in GitHub Desktop) |

**Secrets**

| Check | Result |
| --- | --- |
| No key, token, password or connection string in the step folder or venture/ | yes |
| `venture/toolkit/tiny-worker/.env` holds a key, git-ignored and never committed, so it stays on your computer: the right place for it | yes |

**Real people's details**

| Check | Result |
| --- | --- |
| No email address or phone number in the step folder or venture/ | yes |

**Exam rules**

| Check | Result |
| --- | --- |
| No Mock A or Mock B question copied into a file you wrote | yes |


Seal (lets `stepcheck` confirm this report is unedited): 52295b6049f1b8be
