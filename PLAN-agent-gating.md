# Plan: per-agent gating of superpowers / ponytail skills + their prompt injections

Status: agreed (names + global scope confirmed). Scope: this machine, global config.

## Facts (verified on 2026-12-15)

- OpenCode v2.5.1 (V2 runtime). V1 plugins still load fine; V1 plugin entries are auto-normalized.
- Live global config = `~/.config/opencode/` (a real dir on this machine, NOT the bootstrap symlink):
  - `opencode.json` — `$schema`, `model`, `provider` (leave untouched)
  - `opencode.jsonc` — `plugin: [superpowers@git+..., @dietrichgebert/ponytail]`, `mcp`, `lsp` ← **edit target**
- Injections:
  - ponytail v4.9.0 appends its ruleset to the **last system-prompt part** every turn (`experimental.chat.system.transform`), unconditional unless mode file `~/.config/opencode/.ponytail-active` says `off`. Marker text: `PONYTAIL MODE ACTIVE`.
  - superpowers v6.3.0 prepends a bootstrap part to the **first user message** (`experimental.chat.messages.transform`). Marker text: `EXTREMELY_IMPORTANT` / `You have superpowers.`
  - Neither plugin exposes per-agent options. Gating injections requires a small local plugin that strips after the fact.
- No `agents` / `permissions` keys exist anywhere yet.

## Agents (added to `agents` in `~/.config/opencode/opencode.jsonc`)

| Agent | Role | Skill gate | Injection gate |
|---|---|---|---|
| `lite-plan` | plan mode | deny all 14 superpowers skills | strip superpowers bootstrap |
| `lite-build` | build (default) | deny all 14 superpowers skills | strip superpowers bootstrap |
| `standard-plan` | plan mode | deny `ponytail*` (6 skills, one wildcard) | strip ponytail system block |
| `standard-build` | build (default) | deny `ponytail*` | strip ponytail system block |

- `mode: "primary"` for all four; built-in `build`/`plan`/`general`/`explore` untouched.
- `*-plan` agents: plan-style `system` prompt + `edit`/`write` denied, with allow exception for `.opencode/plan/**`.
- Subagents (`general`, `explore`) and built-ins are NOT gated — they inherit nothing from these rules; last matching rule wins per agent.

Superpowers skill IDs (from the installed plugin's `skills/` dir):
`brainstorming, dispatching-parallel-agents, executing-plans, finishing-a-development-branch, receiving-code-review, requesting-code-review, subagent-driven-development, systematic-debugging, test-driven-development, using-git-worktrees, using-superpowers, verification-before-completion, writing-plans, writing-skills`

Ponytail skill IDs: `ponytail, ponytail-audit, ponytail-debt, ponytail-gain, ponytail-help, ponytail-review` → matched by one rule `resource: "ponytail*"`.

## Injection gate plugin (new, ~50 lines)

Path: `~/.config/opencode/plugins/agent-inject-gate/index.ts` (V2 local plugin).
Registered LAST in the `plugin` array so it runs after ponytail/superpowers and can see their output.

Behavior: registers `ctx.session.hook("context", …)` (fires right before every model call; edits are per-request, persisted history untouched):

1. `ctx.session.get({ sessionID })` → current agent ID (field name confirmed at implementation; fallback `agentID`).
2. If agent ∈ {standard-plan, standard-build}: cut everything from `PONYTAIL MODE ACTIVE` onward in each system part containing it.
3. If agent ∈ {lite-plan, lite-build}: drop the text part containing `EXTREMELY_IMPORTANT` from the first user message in `event.messages`.
4. Log a one-line `app.log` entry on each strip so verification can grep `~/.local/share/opencode/log/opencode.log`.

Shortcut: assumes each plugin's block is the last text in its container (true today: ponytail is the only system appender, superpowers owns a dedicated part). If a future plugin also appends system text, switch the ponytail strip from "cut at marker" to "delete exact known block".

## Verification

1. `opencode api get /api/agent` (or TUI agent list) shows the 4 new agents.
2. Create sessions on each agent via API; grep server log for the gate plugin's strip lines.
3. `skill` permission: in a `lite-*` session, `using-superpowers` load must be rejected; in `standard-*`, `ponytail` load rejected; the opposite families load fine.
4. Config hot-reloads on save; no restart needed.

## Risks / open items

- V2 context-event shape confirmed empirically: `event.agent`, `event.system` (parts are `{type:'text', text}` objects), `event.messages` (`{role, content}`). Gate reads these directly; no `Session.Info` query.
- `ecc`: not found on this machine; excluded from this plan.
- Portability: done — plugin lives at `dotfiles/opencode/plugin-gate/agent-inject-gate/`, config entry `./plugin-gate/agent-inject-gate` loaded LAST. It must stay outside `~/.config/opencode/plugins/`, which is auto-discovered: a discovery load registers an early duplicate instance whose hooks run before the injecting plugins.
- `/ponytail <level>` command still persists a global mode file; `off` silences ponytail for everyone. Untouched.
