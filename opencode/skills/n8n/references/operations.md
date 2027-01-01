# Operations

## Backups

- Automatic: before `update_workflow`, `publish_workflow`, `unpublish_workflow`, `archive_workflow`, `restore_workflow_version` (needs `N8N_API_KEY`).
- Manual: `n8nkit_backup` with `create`, `list`, `diff`, `restore`. Restore writes a draft unless `publish: true`.
- These hold workflow JSON only. A full recovery also needs the database and the encryption key: back up the n8n volume (or Postgres) too.

## REST endpoints via n8nkit_api (paths relative to /api/v1)

| Need | Call |
|---|---|
| Stop / retry / delete a run | `POST /executions/{id}/stop`, `POST /executions/{id}/retry`, `DELETE /executions/{id}` |
| Tags | `/tags`, `PUT /workflows/{id}/tags` |
| Unarchive / transfer | `POST /workflows/{id}/unarchive`, `PUT /workflows/{id}/transfer` |
| Delete a workflow (backed up first) | `DELETE /workflows/{id}` |
| Folders, projects, users, variables | `/projects`, `/projects/{id}/folders`, `/users`, `/variables` (some need a paid license) |
| Data tables | `/data-tables`, `/data-tables/{id}/rows` |
| Security audit | `POST /audit` |
| Git sync | `GET /source-control/status`, `POST /source-control/pull` or `push` (licensed feature) |
| Community packages | `/community-packages` |

`GET /discover` lists what the API key may do. `PUT /workflows/{id}` re-publishes a published workflow unless `publishIfActive=false`; `n8nkit_api` adds that for you.

Credentials are created and edited in the n8n UI only, so secrets never pass through the model.

## CLI inside the container

`docker exec n8n n8n export:workflow --all --output=/home/node/.n8n/workflows.json`. Never export credentials with `--decrypted`.
