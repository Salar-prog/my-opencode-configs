# Versions

## n8n 2.x and 3.x

- Since 1 December 2026 the Docker `latest` and `stable` tags are n8n 3. There is no downgrade without restoring a backup. 2.x still gets security fixes.
- n8n 3 runs only in Docker.
- Removed in 3 (`n8nkit_lint` flags them): Function, Function Item, Item Lists, Cron, Interval, HTML Extract, the old binary file nodes, the legacy OpenAI node, several old LangChain nodes and AI Agent 1.x.
- n8n 2.50 already refuses to save new nodes of some deprecated types, such as Function.
- Also removed: `$getPairedItem`, and `$evaluateExpression()` in the Code node.
- Both use save vs publish: saving creates a draft; publishing makes it live.

## Upgrading safely (only when the user asks)

1. `get_migration_report`, then `get_migration_findings`; fix findings (`migrate_workflow` where offered).
2. `n8nkit_backup create`, and back up the database or volume and the encryption key.
3. Change the pinned image tag, then pull and start. The user approves each step.
4. `n8nkit_doctor`, then test the important workflows.

Check the official 3.0 breaking changes page too; this list is not complete.

## opencode

Written for opencode 2.x (`@opencode/cli`, tested on 2.6.7). The plugin uses the v2 API and does not load in 1.x.
