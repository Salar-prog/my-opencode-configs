# n8n MCP tools

Names and arguments checked against n8n 2.50.20 (65 tools). n8n 3 may differ: `search()` in Code Mode shows what your server really has.

## Calling in Code Mode

```js
const found = await tools.n8n.search_workflows({ query: "invoice", limit: 5 })
return found.data.map(({ id, name, active, availableInMCP }) => ({ id, name, active, availableInMCP }))
```

Return only what you need: the returned value is what enters your context. `search` results are long, so pass a small `limit`.

## Workflows

| Tool | Key arguments / notes |
|---|---|
| `search_workflows` | `query`, `limit`, `tags`, `projectId`, `folderId`. Lists all, even ones closed to MCP |
| `get_workflow_details` | `workflowId`, `detailLevel: "full" \| "execution"` |
| `validate_workflow` / `validate_node_config` | SDK `code` / `nodes` |
| `create_workflow_from_code` | `code`, `name`, `description` (255 max), `versionName`, `versionDescription`, `projectId`, `folderId` |
| `update_workflow` | `workflowId`, `operations[]`, `versionName`, `versionDescription` |
| `publish_workflow` / `unpublish_workflow` | needs approval |
| `archive_workflow` | needs approval; there is no delete (use the UI) |
| `get_workflow_history`, `get_workflow_version`, `get_workflow_versions_diff`, `restore_workflow_version` | n8n's own version history |

`update_workflow` operation types: `updateNodeParameters` (`parameters`, `replace`), `setNodeParameter` (`path` is a JSON Pointer, `value`), `addNode` (`node: {name, type, typeVersion, parameters, position}`), `removeNode`, `renameNode` (`oldName`, `newName`), `addConnection` / `removeConnection` (`source`, `target`, `sourceIndex`, ...), `setNodeCredential`, `setNodeSettings` (onError, retryOnFail, maxTries, waitBetweenTries), `setNodeDisabled`, `setNodePosition`, `setWorkflowMetadata`, `setWorkflowSettings`, `addTags`, `removeTags`, node-group operations.

## Running and inspecting

| Tool | Key arguments / notes |
|---|---|
| `prepare_workflow_pin_data` | returns schemas of the nodes to pin |
| `test_workflow` | `workflowId`, `pinData`, `triggerNodeName` |
| `execute_workflow` | `workflowId`, `executionMode: "manual" \| "production"`, `triggerNodeName`, `inputs` (`{chatInput}`, `{formData}` or `{webhookData: {method, body, query, headers}}`) |
| `search_workflow_executions` | `workflowId`, `status[]`, `startedAfter`, `limit` |
| `get_workflow_execution` | `workflowId`, `executionId`, `includeData`, `nodeNames`, `truncateData` |

## Discovery

`get_workflow_sdk_reference` (sections: patterns, patterns_detailed, expressions, functions, rules, import, guidelines, design, groups, all), `get_workflow_best_practices` (`technique: "list"` first), `search_nodes` (`queries[]`), `get_node_types` (`nodeIds[]` are objects), `explore_node_resources` (real IDs for channel, sheet or model pickers), `list_credentials` (names and IDs, never secrets), `search_projects`, `list_workflow_tags`.

## Other areas

- Data tables: `search_data_tables`, `create_data_table`, `add_data_table_column`, `rename_data_table`, `rename_data_table_column`, `delete_data_table_column`, `add_data_table_rows`, `get_data_table_rows`.
- n8n Agents (a separate artifact from AI Agent nodes): `get_agent_builder_reference`, `search_agents`, `create_agent`, `mutate_agent`, `validate_agent`, `call_agent`, `publish_agent` and related.
- n8n skills: `search_n8n_skills`, `get_skill`, `create_skill`, `update_skill`, `delete_skill`.
- Preferences: `get_user_preferences`, `save_user_preference`, `update_user_preference`, `undo_user_preference`.
- Migration to v3: `get_migration_report`, `get_migration_findings`, `migrate_workflow`, `set_migration_finding_status`.
