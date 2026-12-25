# Checker report: step check of step-11-plan-customer-discovery

Made by the work-checker skill (scripts/check.py). No AI: the same files always give the same report. Saved unedited; to change it, run the check again.

**Read:** `step-11-plan-customer-discovery/README.md` (its Submission checklist); the files in `step-11-plan-customer-discovery` and `venture/`; `venture/docs/decision-log.md`; git (tracked files, commits, tags, changes)

## Exceptions to look into (2)

- [ ] Git: no lockfile committed: pin versions
- [ ] Real people's details: has an email address: if it belongs to a real person, replace it with their role (docs/privacy-and-evidence.md)

## What the code checked

**Files the checklist names**

| Check | Result |
| --- | --- |
| `target-profile.md` (found at `venture/docs/discovery/target-profile.md`) | yes |
| `interview-guide.md` (found at `venture/docs/discovery/interview-guide.md`) | yes |
| `outreach.md` (found at `venture/docs/discovery/outreach.md`) | yes |
| `consent.md` (found at `venture/docs/discovery/consent.md`) | yes |
| `venture/docs/discovery/` | yes |
| `discovery-tracker.csv` (found at `venture/evidence/discovery-tracker.csv`) | yes |

**NOTES.md**

| Check | Result |
| --- | --- |
| NOTES.md starts with your "Done when" sentence | yes |
| Your Gilsdorf grades (out of 10) are recorded | yes |
| A practice record (`Practice: 8 of 11 (...)`) | yes |
| Reflection: what you learned | yes |
| Reflection: what was hard and how you got past it | yes |
| Reflection: what you will learn next on your own | yes |

**The decision log**

| Check | Result |
| --- | --- |
| The decision log has step 11's main decision | yes |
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
| A lockfile is committed beside `venture/ksor/package.json` | yes |
| A lockfile is committed beside `venture/ksor/system/site/package.json` | **no**: no lockfile committed: pin versions |
| A lockfile is committed beside `venture/toolkit/cloud-afternoon/package.json` | yes |
| A lockfile is committed beside `venture/toolkit/tiny-worker/package.json` | yes |
| Tag step-11-done | not checked: not tagged yet: tag the commit in GitHub Desktop once the step is complete (a gate step only once its evidence from real people is in) |
| Everything is committed | not checked: 1 changed or new file(s) in the step folder or venture/ not committed yet (review them in GitHub Desktop) |

**Secrets**

| Check | Result |
| --- | --- |
| No key, token, password or connection string in the step folder or venture/ | yes |
| `venture/toolkit/tiny-worker/.env` holds a key, git-ignored and never committed, so it stays on your computer: the right place for it | yes |

**Real people's details**

| Check | Result |
| --- | --- |
| `step-11-plan-customer-discovery/README.md` line 143 | **no**: has an email address: if it belongs to a real person, replace it with their role (docs/privacy-and-evidence.md) |

**Exam rules**

| Check | Result |
| --- | --- |
| No Mock A or Mock B question copied into a file you wrote | yes |


Seal (lets `stepcheck` confirm this report is unedited): 0805874c26c0bf36
