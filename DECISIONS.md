# Deferred Decisions — OpenCode Setup

> Maintained with each config change. Record what was deferred, why, and what to check later.

| # | Decision | Status | When to re-evaluate |
|---|---|---|---|
| 1 | **Per-agent model picks** — User selects models per agent manually (not pinned in config); auto as fallback. Probe confirmed 6 OK models. | DEPENDS-ON-USER | User picks per-agent models after seeing probe results |
| 2 | **n8n `N8N_API_KEY`** — Enables `n8nkit_api` and `n8nkit_backup` tools | PENDING-USER | User: "i'll do later, keep notifying me until i do it" |
| 3 | **Full skills categorization and allowlist-per-agent** — Replace wildcard denials with curated allowlists; prune unused skills | DEFERRED | After seeing which skills agents actually use |
| 4 | **Dependency pinning** — Pin `superpowers` to a tag/commit (now at `522986d` via git HEAD); replace `npx -y ...@latest` MCP/LSP pulls with pinned versions | RECORDED | On superpowers update or first startup delay |
| 5 | **Docker sandbox** — Container-based sandbox for workspace confinement + passwordless sudo inside sandbox + missing utilities (`sqlite3`, `jq`, `zip`, etc.) | DEFERRED | User: "not ready yet; will research and decide later" |
| 6 | **Passwordless sudo** — Agent can't apt-install without user terminal step | BOUND-TO-#5 | When docker sandbox is decided |
| 7 | **Missing utilities** (`jq`, `yq`, `fd`, `sqlite3`, `zip`, `pnpm`, `bun`, `deno`) — Workarounds exist (Node/Python); full fix in docker sandbox | BOUND-TO-#5 | When docker sandbox is decided |

## Completed (archived)

| # | Decision | Completed |
|---|---|---|
| Gateway exclusion list | `min_context_window` = 100000 (pool floor) + `routing_min_reliability_floor` = 0.3 in frellmapi DB | 2027-01-01 |
| Gateway probe | 28 models tested; 6 confirmed OK for agent work (auto, claude-sonnet-4-5, claude-opus-4-5, qwen-3.8-27b, nemotron-3.5-lightning, fusion) | 2027-01-01 |
| Config consolidation | Single `opencode.jsonc`, V2-native shapes | 2027-01-01 |
| Hardcoded API key → `{env:VAR}` | `FRELLMAPI_API_KEY` in `.bashrc` | 2027-01-01 |
| Agent redesign | 4 task-specific agents replacing `lite-*`/`standard-*` | 2027-01-01 |
| Inject-gate removal | Plugin gate obsolete with per-agent skill permissions | 2027-01-01 |
| Filesystem MCP root | Changed from `/home/a` → `/home/a/projects` | 2027-01-01 |
| Stale backups cleaned | 5 `.bak`/`.recovery` files + `skills.bak-*` removed | 2027-01-01 |
| Dotfiles skills synced | 164 → 226 skills in `~/dotfiles/opencode/skills/` | 2027-01-01 |