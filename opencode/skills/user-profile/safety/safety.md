# Safety

Agent gating & safety setup facts. Read when touching agent/plugin/permission configuration.

- Single config file `~/.config/opencode/opencode.jsonc` (V2-native); `opencode.json` deleted 2027-01-01.
- 4 task-specific primary agents (replacing old `lite-*`/`standard-*` removed 2027-01-01):
  - `build` (default) — general coding, all tools, skills gated with wildcard denies (godot*, unity*, n8n, etc.)
  - `plan` — read-only investigation, writes only under `~/.opencode/plan/`, narrow skill allowlist
  - `n8n-builder` — n8n workflow development, denies gamedev/video skills
  - `game-builder` — gamedev engines, denies marketing/n8n skills
- Skill gating via V2 `permissions.skill` with wildcard rules (e.g. `{action: "skill", resource: "godot*", effect: "deny"}`). Superpowers bootstrap lives in all agents; irrelevant skills are denied at the `skill` tool level, not stripped from context.
- `agent-inject-gate` plugin removed 2027-01-01 — obsolete with per-agent skill permissions.
- Filesystem MCP rooted at `/home/a/projects` (was `/home/a` prior to 2027-01-01). No passwordless sudo.
- `cli.json` uses `permissions: "prompt"` — agent must ask for each tool approval.
- `~/dotfiles` (Salar-prog/my-opencode-configs) mirrors the config; secrets use `{env:VAR}` references, never committed.