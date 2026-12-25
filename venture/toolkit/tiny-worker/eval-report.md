# Eval report

Written by `eval/report.ts`. The category is checked by code; the reason by a judge model (claude-haiku-5-5, the same model as one of the workers, so read its grades with care). Costs are for the worker's own calls, not the judge's, at the prices in `prices.ts`.

| Model | Set | Category right | Reasons sound / weak / wrong | Total cost | Cost per job |
| --- | --- | --- | --- | --- | --- |
| haiku-5-5 | Practice cases (not held out) | 15 of 15 | 8 / 7 / 0 | $0.002738 | $0.000183 |
| haiku-5-5 | Held-out cases | 5 of 5 | 2 / 3 / 0 | $0.001012 | $0.000202 |
| haiku-4-5 | Practice cases (not held out) | 15 of 15 | 6 / 9 / 0 | $0.029278 | $0.001952 |
| haiku-4-5 | Held-out cases | 5 of 5 | 1 / 4 / 0 | $0.009685 | $0.001937 |

## Failures

None.

## Cost of each case

| Case | haiku-5-5 | haiku-4-5 |
| --- | --- | --- |
| 1 | $0.000167 | $0.001959 |
| 2 | $0.000168 | $0.001999 |
| 3 | $0.000189 | $0.001880 |
| 4 | $0.000186 | $0.001931 |
| 5 | $0.000160 | $0.001966 |
| 6 | $0.000155 | $0.001903 |
| 7 | $0.000154 | $0.001953 |
| 8 | $0.000165 | $0.001978 |
| 9 | $0.000196 | $0.001907 |
| 10 | $0.000161 | $0.001942 |
| 11 | $0.000154 | $0.001809 |
| 12 | $0.000161 | $0.001975 |
| 13 | $0.000158 | $0.001952 |
| 14 | $0.000172 | $0.001984 |
| 15 | $0.000196 | $0.001828 |
| 16 | $0.000267 | $0.002016 |
| 17 | $0.000211 | $0.001909 |
| 18 | $0.000224 | $0.001988 |
| 19 | $0.000247 | $0.002098 |
| 20 | $0.000262 | $0.001986 |

## Comparison (all cases)

- haiku-5-5: 20 of 20 right, $0.000188 per job.
- haiku-4-5: 20 of 20 right, $0.001948 per job.
