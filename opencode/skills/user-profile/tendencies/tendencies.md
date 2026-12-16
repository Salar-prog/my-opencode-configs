# Tendencies

Recurring behavior patterns, each phrased as an agent default ("when working for this user, default to X"). Absorbs the old "workflow habits". Read when planning work, choosing diff size, or commit/shipping style.

- Playful artifacts: games, Magic 8-Ball, emoji projects — fun first.
- Hard constraint for toy/learning projects: must run on the weakest hardware possible; single HTML files, CDN imports, no build step.
- Signature rigor: every finished artifact ships a red-until-real `verify.mjs` proving its CLAIM.md sentence; AI layers are contextual, never load-bearing; each README says what was cut and why.
- PONYTAIL mode: expects minimal, lazy code (smallest working diff, no unrequested features, short skip/risk note at reply end). Default for all work unless "normal mode" is requested.
- Handoff discipline: ships project README/HANDOVER/ROADMAP/DIAG/TESTING docs; read HANDOVER.md when resuming.
- Probing service behavior: uses `opencode run --agent <id>` or `opencode api post "/api/session/<id>/prompt"` to test plugin/agent effects end-to-end.
- Git style: commit-first, push-later; prefix commits with subject (e.g., "agent gating: ...").
- Key hygiene: API keys stay in gitignored `.env` or server-side.
