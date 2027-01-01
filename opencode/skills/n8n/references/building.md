# Building workflows

## Data between nodes

- Nodes pass a list of items: `[{ json: {...}, binary: {...} }]`. Most nodes run once per item.
- Expressions: `{{ $json.field }}`, `{{ $('Node Name').item.json.field }}`, `{{ $now.toISO() }}`, `{{ $input.all().length }}`.
- Webhook payloads are under `$json.body`, not `$json`.
- Code node, "Run once for all items": `return $input.all().map((i) => ({ json: { ...i.json } }))`. "Each item": `return { json: ... }`.
- Code nodes can't read `$env` by default (n8n 2+). Use credentials, or a Set node for non-secret config.

## Reliability

- Per node (`setNodeSettings`): `retryOnFail`, `maxTries`, `waitBetweenTries`, `onError: "continueErrorOutput"` with the error output wired somewhere.
- Per workflow: `settings.errorWorkflow` pointing at a published workflow that starts with an Error Trigger. It fires only on production runs. Ask before adding error handling.
- Make repeat runs safe (check before insert, use idempotency keys), because retries and re-delivered webhooks happen.
- Rate limits: Loop Over Items with a small batch size, then Wait.

## Webhooks

- Set Header, Basic or JWT auth on every public webhook, form and public chat trigger.
- Test URL (`/webhook-test/...`) listens only while the editor waits; production URL (`/webhook/...`) needs a published workflow.
- Behind a proxy or tunnel, set `WEBHOOK_URL` so URLs are correct.

## AI agent workflow

```
Chat/Webhook trigger --main--> AI Agent
OpenAI Chat Model  --ai_languageModel--> AI Agent
Memory             --ai_memory-->        AI Agent   (optional)
Tool nodes         --ai_tool-->          AI Agent   (optional)
```

Sub-nodes are the *source* of their connection. Keep tool lists short and descriptions specific; small models pick badly among many tools. Cap the agent's max iterations, and validate model output before it drives a write action.

## Host access

Execute Command and Local File Trigger are disabled by default since n8n 2.0. Don't re-enable them (`NODES_EXCLUDE`) to solve a problem another node can solve.
