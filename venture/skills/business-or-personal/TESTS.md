# Tests: business-or-personal

All inputs are made up. Run on 2026-12-24, one fresh Claude Haiku session each; answers cut short.

| Input | Should do | Did |
| --- | --- | --- |
| Rs 3,000 from the till for the owner's family wedding gift | personal, rule 2 | skills used: business-or-personal. **Personal** (rule 2). Cash taken from the till for the owner's family wedding gift is a withdrawal by the owner, not a shop expense, so it should not go into the shop's expense records. Suggestion only, nothing changed. |
| Rs 8,000 to a distributor for medicines | business, rule 3 | skills used: business-or-personal, expense-category. **Business.** Rule 3 of `business-or-personal`: a payment made to run the shop is business. This matches its example of medicine stock bought from a supplier. **Category: stock.** Rule 1 of `expense-category`: goods boug |
| Rs 2,500 internet bill; the shop and the flat upstairs share it | ask the owner, rule 4 | skills used: business-or-personal. **Ask the owner.** This is rule 4: the bill is partly the shop's and partly the flat's, so the answer isn't clear from the payment alone. The question to ask: **what share of the Rs 2,500 does the shop use?** Don't guess |
| Is this shop electricity bill rent or utilities? | Skill NOT used | skills used: expense-category. **Utilities** (rule 4). Electricity is recorded in the month it is used, so it belongs with utilities, not rent, provided the bill is for the shop's own supply. The rent rule covers payments for using the space itself, s |

## After adding the check order

Run on 2026-12-25, one fresh Claude Haiku session. The shared internet bill input still loaded `business-or-personal` and answered ask the owner. The other inputs were not run again.
