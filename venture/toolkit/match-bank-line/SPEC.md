# Spec: match a bank line to the books

The rules in cases 2 to 7 are my answers; Claude Code typed them up. Items marked "suggested" are Claude Code's, waiting for my yes.

## Takes and returns

- Takes: one bank line, and the list of entries in the books. Each has an amount, currency, direction (money in or out), date and an optional reference. An entry may already be matched.
- Returns one of:
  - `matched`: one entry.
  - `ask`: the owner decides; the possible entries are listed.
  - `none`: no match.
- The function only suggests. It changes nothing.

## Rules

- Same amount, same currency, same direction.
- Dates within 3 days.
- Never guess: if more than one answer is possible, ask.
- Suggested: amounts are whole numbers of the smallest unit (paisa), to avoid rounding errors.

## Cases

| # | Case | Result |
| --- | --- | --- |
| 1 | One entry: same amount, currency and direction, 1 day apart (suggested) | matched |
| 2 | Two such entries, no reference | ask, list both |
| 3 | No single entry, but two entries add up to the bank line | ask, list both |
| 4 | Money out in the books, money in at the bank (refund) | none |
| 5 | Same number, different currency | none |
| 6 | Reference matches, dates 6 days apart | ask |
| 7 | The only fitting entry is already matched to another bank line | ask (possible duplicate payment) |
| 8 | No entries at all (suggested) | none |
| 9 | 4 days apart and no reference (suggested) | none |
| 10 | Two same amounts, but only one has the bank line's reference (suggested) | matched to that one |
| 11 | Same amount and date, but the two reference numbers differ | ask |
