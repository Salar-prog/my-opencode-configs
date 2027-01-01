# Learnings

Informal studies in progress: status + pointers to external roadmaps/notes + distilled takeaways. Never a copy of the source. Read when advising on or resuming a study.

Active:

- N8N Automations — status: active (lead-gen portfolio W1–W3 built and tested as drafts); pointer: `~/projects/learning/n8n` (docker-compose for the n8n container + live n8n MCP at localhost:5678) + detail file `~/skills/user-profile/projects/n8n.md`; takeaways: a node receiving 0 input items is pruned — its whole downstream chain is skipped (report chains must converge past the branch, not hang off an item-producing node); `alwaysOutputData` must be set on the node producing the empty output, not its consumer; Merge `chooseBranch/waitForAll/empty` is the gate for parallel fetches.
- AI Inference Engineering — status: active; pointers: `~/projects/learning/devops/inference-roadmap` (9–12 month infrastructure/MLOps roadmap, 8–10 h/week) and `~/projects/learning/ai/edge-ai-potato-agents` (MISSION/NOTES/lessons, browser-based offline agents on minimal hardware); takeaways: none distilled yet.
