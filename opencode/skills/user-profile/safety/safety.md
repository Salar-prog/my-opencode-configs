# Safety

Agent gating & safety setup facts. Read when touching agent/plugin/permission configuration.

- Four-agent config for mode switching:
  - `lite-plan` / `lite-build`: 15 superpowers skills denied (incl. `diagnosing-superpowers`); `agent-inject-gate` plugin strips superpowers bootstrap.
  - `standard-plan` / `standard-build`: `ponytail*` skills denied; `agent-inject-gate` strips "PONYTAIL MODE ACTIVE" system block.
- `agent-inject-gate`: lives in `~/.config/opencode/plugin-gate/` (outside `plugins/` to avoid discovery-double-registration); entry must be LAST in `opencode.jsonc` so its `context` hook strips injections from earlier plugins.
- Plan agents: `edit` denied globally, allowed for `~/.opencode/plan/*` (mirrors built-in `plan` agent).
