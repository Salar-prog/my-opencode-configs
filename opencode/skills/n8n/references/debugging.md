# Debugging

## Order of work

1. `n8nkit_doctor` for connection problems.
2. `search_workflow_executions({ workflowId, status: ["error"], limit: 3 })`.
3. `get_workflow_execution({ workflowId, executionId, includeData: true, nodeNames: ["Failing node"], truncateData: 3 })`.
4. Compare the failing node's input with what its expressions expect.
5. `n8nkit_logs({ grep: "error" })` if the execution shows nothing useful.

## Common failures

| Symptom | Likely cause and fix |
|---|---|
| `ECONNREFUSED` / `ENOTFOUND` calling a local service | `localhost` inside n8n is n8n itself. Use the container name on a shared network |
| 404 from the LLM node, gateway logs show `/responses` | set `responsesApiEnabled: false` |
| 401 from the LLM node | wrong key in the credential |
| 429 | rate limit: `retryOnFail`, batch plus Wait, another model |
| Agent never calls tools, or writes JSON as text | the model or gateway lacks tool calling: `n8nkit_gateway_probe` |
| Blocked URL / SSRF error | SSRF protection is on: add the host to `N8N_SSRF_ALLOWED_HOSTNAMES` |
| "not available in MCP" | `n8nkit_mcp_access` |
| MCP 401 | token regenerated: update `N8N_MCP_TOKEN`, then `/reload` |
| MCP 403/404 | enable Settings > Instance-level MCP |
| Public API 401 | create a new key in Settings > n8n API |
| Webhook 404 | workflow not published, or test URL used while not listening |
| Tool works in n8n UI but not via MCP | the node needs a credential; assign one with `setNodeCredential` |
