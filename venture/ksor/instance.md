---
format: 2
name: ledger-desk
title: Ledger Desk accounting rules
description: Bookkeeping rules Ledger Desk applies for small shops, starting with bakeries.
toolchain:
  requires: ">=0.0.85"
  scaffolded: "0.0.85"
# `database.dsn_env` names the environment variable holding your Postgres DSN —
# never the DSN itself, which belongs in .env. It is filled in because naming a
# variable costs nothing and needs no database: `npm run dev` and `npm run build` do
# not read it, and the value only has to exist when you climb to the served
# rung. To climb: copy .env.example to .env and set KSOR_DB_URL, then
# `npm run provision` once (schema + grant), then `npm run refresh` to PUBLISH the
# record, then `npm run serve`. Serving does not publish — that is deliberate, and
# skipping refresh serves nothing.
# Nothing else here is required:
# `embedding:` already defaults to Gemini at 1536 dimensions, and leaving
# `retrieval:` out starts you with the abstention gate off and honest about it
# (turn it on afterwards with `ksor calibrate`, once the record is serving).
database:
  dsn_env: KSOR_DB_URL
# Where agents reach this record's MCP surface, and the semver it publishes as.
# Both go into /.well-known/mcp/server.json, the document an agent reads to
# DISCOVER this record instead of being told the URL. Leave mcp_url out until
# the server is actually published: an invented URL is worse than none.
# mcp_url: https://records.example.com/mcp
# version: 0.1.0
# The website's own public address, once it has one. Without it the site still
# works, but /sitemap.xml is published empty, so search engines are not told
# which pages there are.
# site:
#   url: https://records.example.com
---

This record covers the bookkeeping rules Ledger Desk applies when it records and categorizes a small
shop's transactions, starting with bakeries. It does not give tax or legal advice, and it does not
state the law of any country. A rule reaches a worker only after a person approves it, and a
qualified accountant must sign off books before a customer relies on them.
