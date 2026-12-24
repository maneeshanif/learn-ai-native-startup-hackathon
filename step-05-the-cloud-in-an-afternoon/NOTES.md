# Step 5 notes: the cloud in an afternoon

Done when: a billing notification is set before any deploy, a Worker with a Durable Object counter is deployed, tests prove one made-up shop cannot read another's rows, and every resource is then deleted and listed in `CLEANUP.md`.

(Drafted by Claude Code.)

## Before any deploy (2026-12-25)

- Cloudflare: Workers Free plan, no payment card on file. A "Billing budget alert" of USD 1 by email was saved and shows Enabled. It warns only; it does not stop spending. Claude Code made it in the dashboard with my approval.
- Neon: Free plan. Per project: 1 GB storage, 100 compute hours, 10 branches, autoscaling to 2 CU.

## What I did so far

- Claude Code built the Worker in `venture/toolkit/cloud-afternoon/` (tests first: 4 failed, then 4 passed locally).
- npm refused the `cf init` template's versions, so the project uses `legacy-peer-deps` (in `.npmrc`).
- Claude Code created the Neon project `toolkit-cloud-afternoon` and ran `migrations/001-notes.sql` there (without its comment lines).
- The `cf` sign-in was granted 480 permissions, including creating API tokens. I chose to stay signed in for later steps and projects.

## Proving the wall (2026-12-25)

- With forced row-level security: 8 of 8 tests pass.
- With `FORCE` removed: still 8 of 8. The README expects a failure here, but `FORCE` only affects the table's owner, and the Worker's role `worker_app` is not the owner.
- With row-level security disabled: the 4 database tests fail. So they do catch a broken wall.
- Restored to enabled and forced: 8 of 8 pass again.

## Deploy (2026-12-25)

- Claude Code deployed `ledger-desk-toolkit` with my approval. `/hello`, `/count/<shop>` and `/rows` answered (`cloud.png`).
- For about a minute after the first deploy, `/hello` and `/rows` returned error 1042, then worked.
- While row-level security was off, the write test added one made-up row, "should fail", for shop B. It goes when the Neon project is deleted.

## Co-founder talk

- How the database keeps shops apart, in my words: "the database checks which shop is asking and shows only its rows". Claude Code's correction: the database does not check who is asking; it trusts the shop name the Worker sets for that request.
- Where the shop name must come from: "from the signed in user".
- My decision: "shared tables, because it is cheap and easy to update" (in the decision log).
- Cost: nothing for this step. At 10 small shops the free plans would probably do; at 1,000 expect paid plans. Claude Code's estimate, not load-tested.

## Practice

Practice: 10 of 10 (1 A, 2 C, 3 B, 4 C D, 5 A, 6 B, 7 D, 8 B, 9 C, 10 A)
Missed: none

## Dr. Gilsdorf rounds

Grades are Claude Code's own.

Round 1: 7/10. Worker and tests written, 8 of 8 pass. Weak: the proof the README asks for (removing `FORCE`) failed no test.
Round 2: 8/10. The tests failed with row-level security off; deployed, checked and deleted. Still weak: `/rows` trusted a header anyone could send, and I did not read the code myself.
Second AI: not done.

## What I would do differently

Drafted by Claude Code, not confirmed by me: decide which role owns the table before writing the wall tests, so it is clear what each test proves.

## Reflection

- What I learned: row-level security lets the database show each shop only its own rows, but it trusts the shop name the Worker sets, so that name must come from the signed-in user.
- What was hard and how I got past it: removing `FORCE` broke no test; turning row-level security off showed the tests work, because `FORCE` only affects the table's owner.
- What I will learn next on my own: how a real sign-in sets the shop name safely.
