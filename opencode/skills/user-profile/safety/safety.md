# Safety

Agent gating & safety setup facts. Read when touching agent/plugin/permission configuration.

- `~/.config/opencode/opencode.jsonc` defines 4 primary agents:
  - `lite-plan` / `lite-build`: superpowers skills denied (15: brainstorming, diagnosing-superpowers, dispatching-parallel-agents, executing-plans, finishing-a-development-branch, receiving-code-review, requesting-code-review, subagent-driven-development, systematic-debugging, test-driven-development, using-git-worktrees, using-superpowers, verification-before-completion, writing-plans, writing-skills).
  - `standard-plan` / `standard-build`: deny `ponytail*` skills — stale rule left after the ponytail plugin was removed (flagged, not edited).
- Plan-mode edit scope: `lite-plan` and `standard-plan` deny `edit` globally, allowing `edit` only under `~/.opencode/plan/*` (matches built-in plan mode).
- `agent-inject-gate` (`~/.config/opencode/plugin-gate/agent-inject-gate/index.ts`) strips the superpowers bootstrap (marker `EXTREMELY_IMPORTANT`) for `lite-plan`/`lite-build` only; it must be LAST in the `plugin` array and stay outside `~/.config/opencode/plugins/` (auto-discovery would register an early duplicate).
