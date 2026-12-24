# Cleanup: step 5

| Resource | Where | How to delete | Deleted |
| --- | --- | --- | --- |
| Worker `ledger-desk-toolkit` (with its `DATABASE_URL` secret and the `Counter` Durable Object and its stored counts) | Cloudflare, Workers & Pages | Open the Worker, Settings, Delete; type its name to confirm | not yet |
| Neon project `toolkit-cloud-afternoon` (table `notes`, role `worker_app`, made-up rows) | Neon console | Open the project, Settings, Delete project | not yet |
| Local file `.dev.vars` | `venture/toolkit/cloud-afternoon/` | Delete the file | not yet |

Kept on purpose: the Cloudflare billing budget alert, which protects later steps, and the `cf` sign-in, which I chose to keep.
