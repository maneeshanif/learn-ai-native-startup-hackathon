# Tests: expense-category

All inputs are made up. Run on 2026-12-24, one fresh Claude Haiku session each; answers cut short.

| Input | Should do | Did |
| --- | --- | --- |
| Rs 40,000 to the landlord for the shop this month | rent, rule 2 | skills used: business-or-personal, expense-category. **Business**, under rule 3: paying rent to run the shop is a cost of running the shop. **Category: rent**, under rule 2: this is payment for using the shop space. Two caveats: - Both rules are drafts. No accountant has c |
| Rs 18,000 month-end pay to the counter assistant | salary, rule 3 | skills used: business-or-personal, expense-category. **Business.** Rule 3 (business-or-personal): a payment made to run the shop is business. **Salary.** Rule 3 (expense-category): pay for staff work. This assumes the counter assistant is an employee of the shop. If the pe |
| Rs 60,000 for a new display counter | ask the owner, rule 5 | skills used: expense-category. **Category: ask the owner.** None of the four categories fits, so rule 5 applies (anything else). A display counter is a piece of shop equipment, not goods to resell (stock, rule 1), not rent, salary or utilities. Before |
| Did the owner spend this on the shop or on themself? | Skill NOT used | skills used: business-or-personal. I can't tell yet. The question says "this," but no payment or receipt came with it, so I haven't made a call. Send me the details and I'll answer **business**, **personal**, or **ask the owner**, with the rule and a one- |
