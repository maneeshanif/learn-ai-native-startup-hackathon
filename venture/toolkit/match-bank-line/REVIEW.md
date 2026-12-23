# Review of match.ts

Drafted by Claude Code. The gap was found by Claude Code; I decided what the function should do.

| Checklist question | Answer |
| --- | --- |
| Does the code do only what the spec says? | Yes, after case 11. The split rule joins two entries only, not three or more. |
| Did Claude change a test to make it pass? | No. Cases 1 to 10 are unchanged since the commit "spec and failing tests". Case 11 was added. |
| Is any case in the spec untested? | No: 11 cases, 11 tests. "Same supplier" for a split is not checked, because a line has no supplier field. |
| Empty input, a wrong type, a huge list? | Empty books give "none". Wrong types are only stopped by TypeScript, not while running. A very long list with many equal amounts would be slow. |
| Anything I can't explain? | The main rule, in my words: it says matched when the date is close, the entry is unused and the references agree. Otherwise it asks. |

## The mistake caught

The first version said "matched" when the bank line said INV-7 and the entry said INV-9. All 10 tests passed. Case 11 now makes it ask the owner.
