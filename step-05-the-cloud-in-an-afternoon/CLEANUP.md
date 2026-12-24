# Cleanup: step 5

Claude Code did the deletions after I said "yes delete them", not me by hand.

| Resource | Where | How to delete | Deleted |
| --- | --- | --- | --- |
| Worker `ledger-desk-toolkit` (with its `DATABASE_URL` secret and the `Counter` Durable Object and its stored counts) | Cloudflare, Workers & Pages | Open the Worker, Settings, Delete; type its name to confirm | 2026-12-25, confirmed: not in the Worker list, address returns 404 |
| Neon project `toolkit-cloud-afternoon` (table `notes`, role `worker_app`, made-up rows) | Neon console | Open the project, Settings, Delete project | 2026-12-25, confirmed: gone from the project list; Neon shows it as set to be permanently deleted after its recovery period |
| Local file `.dev.vars` | `venture/toolkit/cloud-afternoon/` | Delete the file | 2026-12-25, confirmed: file gone |

Kept on purpose: the Cloudflare billing budget alert, which protects later steps, and the `cf` sign-in, which I chose to keep.
