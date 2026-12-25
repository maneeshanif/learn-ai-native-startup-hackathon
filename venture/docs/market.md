# Market and competitors

Researched by Claude Code on 2026-12-26, from web pages. No owner has been interviewed. Open the links yourself before relying on them. "Judgment" marks my reasoning, not a source.

## 1. Competitors in four tiers

| Tier | Who | Serves | How they charge | Why they win and we don't (judgment) |
| --- | --- | --- | --- | --- |
| Indirect | Notebook and cash box, or nothing | The owner | Free | No learning, no sharing, nothing to pay |
| Indirect | A relative, part-time helper or tax consultant (assumed, not sourced) | The owner | Unknown | Trusted and in the shop |
| Direct | [DigiKhata](https://digikhata.pk) | Small businesses; calls itself a khata app | Described as free in a [sponsored 2021 article](https://propakistani.pk/2021/09/15/whats-so-trendy-about-digikhata-a-free-pakistani-business-management-app/) | Free, on the phone, already known |
| Direct | [Rupin, formerly Udhaar Book](https://apps.apple.com/us/app/udhaarbook/id1542333203) | Ledger, sales and expenses | Free on the App Store | Free, has a cash book and reminders |
| Direct | [HysabOne](https://hysabone.com/pricing/) | Retail and [cafes and bakeries](https://hysabone.com/industries/coffee-shop/) | From PKR 3,499 a month (accounts); POS from PKR 6,563 | Billing, stock and accounts in one, bakery recipes |
| Direct | Outsourced bookkeepers, for example [Trustpoint](https://www.trustpointconsultants.com) | Businesses that hire out the books | Price set on a discovery call | A person who knows accounting and signs |
| Possible acquirers (judgment) | DigiKhata, the maker of Rupin, a bank with [business bookkeeping](https://www.mashreq.com/en/pk/neobiz/bookkeeping/) | | | They already hold merchants |
| Adjacent | POS vendors, banks, [Easy Khata by Bazaar](https://kr-asia.com/bazaar-launches-digital-ledger-app-easy-khata-100000-merchants-sign-on-in-less-than-two-months) (a 2021 report; current state not checked) | Shops | Varies | Could add reviewed books to what shops already use |

**Systems our buyers may run:** most are assumed to use a notebook, so there is nothing to connect to (untested). I found no public API for DigiKhata or Rupin (not confirmed either way). [QuickBooks](https://developer.intuit.com/app/developer/qbo/docs/develop) and [Xero](https://developer.xero.com/documentation/api/accounting/overview) publish APIs; no evidence our buyers use them.

## 2. What their customers complain about

Only one competitor has reviews I could read: the 50 most recent Pakistan App Store reviews of Rupin / Udhaar Book ([feed](https://itunes.apple.com/pk/rss/customerreviews/id=1542333203/sortby=mostrecent/json)), iPhone users only. No reviewer is named.

- **The redesign:** harder to use; old entries or data not reachable.
- **Login:** repeated or failing one-time codes, being logged out.
- **iPhone bugs:** freezes, crashes, typing and statement problems.
- **Missing export** and backup worries.

I could not read reviews for DigiKhata, HysabOne or bookkeeping firms. Gap.

## 3. Market size (beachhead: single-shop bakeries in Karachi)

| Assumption | Value | Source | A sceptic says |
| --- | --- | --- | --- |
| Bakeries in Karachi | 809 | [OpenStreetMap count](https://overpass-api.de/api/interpreter?data=%5Bout%3Ajson%5D%3B%28nwr%5B%22shop%22%3D%22bakery%22%5D%2824.74%2C66.65%2C25.65%2C67.60%29%3B%29%3Bout%20count%3B), bounding box, 2026-12-26 | Volunteer map: incomplete, includes chains. The [census tables](https://www.pbs.gov.pk/pakistan-bureau-of-statistics-economic-statistics-production/) I saw group by major industry, not bakeries |
| Single shop | 60% | Guess | No data |
| Owner keeps the books | 50% of those | Guess | No data |
| Price, upper case | PKR 3,499 a month | HysabOne's list price, a software price | A bakery using a free notebook may pay nothing |
| Price, low case | PKR 1,500 a month | Guess, not yet tested (step 13) | Too low to pay for accountant review |
| Share we can win | 10% of SAM, about 24 shops | Guess | We have zero customers and zero interviews |

- **TAM:** 809 × 3,499 × 12 = about **PKR 34.0 million a year**.
- **SAM:** 809 × 0.6 × 0.5 = 243 shops; × 3,499 × 12 = about **PKR 10.2 million a year**.
- **SOM (headline, smallest):** 24 shops × 1,500 × 12 = **PKR 432,000 a year**.

What owners spend on this today is unknown; it may be nothing.

## 4. Who decides (assumed until interviews)

- **Holds the budget:** the owner.
- **Influences:** family who help in the shop, a tax adviser.
- **Can block:** whoever does not want cash sales seen by outsiders.

## 5. Three trends

| Trend | Kind | Mark | Source and note |
| --- | --- | --- | --- |
| FBR requires POS integration for Tier-1 retailers | Regulatory | Weak tailwind | [FBR FAQ](https://download1.fbr.gov.pk/Docs/20201201313212651FAQs-POSIntegration.pdf) (2020): chain units, mall shops, large bills or 1,000 sq ft and more. Most single small bakeries may fall outside; a tax adviser must confirm the current rule |
| More than 2.6 million merchants onboarded for Raast QR payments by March 2026 | Technological | Tailwind | [Tribune, citing the State Bank](https://tribune.com.pk/story/2630109/digital-payments-target-merchant-growth): more sales may leave a record |
| Phones everywhere: 194 million mobile connections at end 2025 | The people we serve | Tailwind for reach, headwind from free apps | [DataReportal](https://datareportal.com/reports/digital-2026-pakistan): connections, not people, and says nothing about WhatsApp habits |

## Where this is optimistic

The 60%, 50%, 10% and both prices are guesses. SAM uses the higher price. 809 counts mapped points, not owners. The accountant's 10 hours a week may limit the shops we can review long before demand does (hours per shop unknown).

## 6. The road to scale

**My target:** "3 to 4 lakh per month" in the first year, "bakeries first then medical stores", at PKR 2,000 to 3,000 a shop.

I set an earnings target, not a company value, so no revenue multiple is used.

| Monthly revenue | Yearly | Shops at PKR 2,000 | Shops at PKR 3,000 |
| --- | --- | --- | --- |
| 3 lakh (300,000) | 36 lakh | 150 | 100 |
| 4 lakh (400,000) | 48 lakh | 200 | 134 |

Calculation: monthly revenue ÷ price, rounded up. Yearly is monthly × 12, at full run rate, not total first-year revenue.

**Expansion path:** bakeries, then medical stores.

| Market | Mapped shops | SAM shops (same 60% × 50% guesses) | SAM a year at PKR 2,000 to 3,000 |
| --- | --- | --- | --- |
| Bakeries | 809 | 243 | PKR 58 to 87 lakh |
| [Pharmacies](https://overpass-api.de/api/interpreter?data=%5Bout%3Ajson%5D%3B%28nwr%5B%22amenity%22%3D%22pharmacy%22%5D%2824.74%2C66.65%2C25.65%2C67.60%29%3B%29%3Bout%20count%3B) (OpenStreetMap, 2026-12-26, incomplete) | 491 | 147 | PKR 35 to 53 lakh |

The target needs 41% to 82% of the bakery SAM, or 26% to 51% of both together (390 shops).

**The sceptic's case (Claude Code):** winning two shops in five or more, within a year, with no customer yet, is not believable. Medical stores have other rules (expiry, batches, a different accountant's knowledge), so they are a second product more than a second list of names. One accountant at 10 hours a week (about 43 a month) has 13 to 26 minutes per shop at 100 to 200 shops.

**Verdict (my words):** "I choose B because I want to build a sustainable and profitable business first rather than chase a huge valuation. I have no paying customers yet, so I should focus on solving the bookkeeping problem for Karachi bakeries, getting my first customers, and proving that the business model works. Once it becomes stable, I can think about expanding into other markets."
