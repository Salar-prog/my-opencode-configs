# Docker networking and the LLM gateway

## Which URL goes where

| Caller | Reaches n8n at | Reaches the gateway at |
|---|---|---|
| opencode (on the host) | `http://localhost:5678` | `http://localhost:<published port>/v1` |
| n8n (in Docker) | | `http://<gateway container>:<container port>/v1` |

Both containers must share a user-defined network (names don't resolve on the default bridge):

```bash
docker network create llm
docker network connect llm n8n
docker network connect llm <gateway-container>
```

`docker network connect` is lost when a container is recreated, so put it in compose (see `examples/docker-compose.override.yml`). To reach a service running on the host instead, use `host.docker.internal`; on Linux add `extra_hosts: ["host.docker.internal:host-gateway"]`.

## In n8n

1. Credentials > OpenAI: API key = the gateway's key, Base URL = `http://<gateway>:<port>/v1`.
2. OpenAI Chat Model node: turn **Use Responses API** off (`responsesApiEnabled: false`) unless the gateway serves `/responses`.
3. Enter the model by ID.

With SSRF protection on (`N8N_SSRF_PROTECTION_ENABLED=true`), allow the gateway with `N8N_SSRF_ALLOWED_HOSTNAMES`.

## In opencode

Add the gateway as a provider (`examples/opencode.gateway.jsonc`). Its ID must match `GATEWAY_PROVIDER_ID` (default `gateway`) for the plugin's rate-limit backoff to apply.

## Choosing models

Run `n8nkit_gateway_probe`. Use a model for agents only if tool calls work plain, streamed, and after a tool result. A router that switches upstream models under one alias can pass once and fail later: probe the concrete model IDs, and pin one when debugging.

Don't send private data through free tiers without checking their data-use terms.
