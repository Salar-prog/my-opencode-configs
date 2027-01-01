# Projects — n8n

Detail file for the n8n learning domain (`~/projects/learning/n8n`). Read when working in n8n.

## Lead-gen portfolio (n8n 3.7.5 @ localhost:5678, project `sfFWa5N9yJ1vkdev`)

- All work stays DRAFT until the user explicitly asks to publish; notification legs are disabled labeled stubs (no credentials attached); external services only via n8n UI credentials, never secrets in node parameters.
- W1 Lead Intake `OWYlTUPfA2OITHhJ` (webhook POST `/lead-intake`), W2 Sales Decision Intake `KcIErqLcvpBaNwhv` (POST `/sales-decision`), W3 Pipeline Ops `tTjnOOhA7eKi8QeG` (daily 09:00 IST schedule).
- Tables: `Leads` `E14znvK5d4euXqYV`, `Decision Log` `dsl6hEV9haljTJtt`, `Daily Pipeline Report` `boR2eR6L7MaBCnpY`.
- `.w1-code.js` / `.w2-code.js` / `.w3-code.js` hold SDK source, kept in sync with the live drafts; `.n8n-backups/<workflowId>/` holds auto-backups per n8n guard.
- Pinned tests run via `test_workflow` with `pinData` + `triggerNodeName`; data-table writes persist between runs, so pinned tests must run serially (concurrent runs race the same rows).
- User still needs to: publish the 3 drafts, enable + credential the W3 Slack digest stub, delete report row id 1 (pre-fix `qualified: 4` artifact — no MCP row-delete tool exists, UI only).
- Smoke-test draft `SL6CZNE4UqXwlrF4` archived 2026-12-28 (restorable from `.n8n-backups/`).

## Environment limits

- No `N8N_API_KEY`: `n8nkit_lint`, `n8nkit_backup` create/restore, and `n8nkit_api` are blocked — validate via MCP `validate_workflow` + live pinned runs instead.
- `~/.config/opencode/n8n.env` is guard-protected and asserted correct by the user: never read it, never re-litigate its contents.
- LLM gateway `freellmapi` at 127.0.0.1:3001.
