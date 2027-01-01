# Tendencies

Recurring behavior patterns, each phrased as an agent default ("when working for this user, default to X"). Absorbs the old "workflow habits". Read when planning work, choosing diff size, or commit/shipping style.

- Plan-first: present the plan/options and wait for an explicit pick or approval before building.
- Thorough: be proactive — add tests, docs, and edge-case handling without being asked.
- Artifact contract (from `~/projects/AGENTS.md`): finished artifacts are one self-contained `index.html` + a one-sentence `CLAIM.md` + a red-until-real `verify.mjs` driven via `window.__app`; the AI layer is contextual, never load-bearing; keys live in gitignored `.env`, never in page source; each README says what was cut and why.
- Build-from-brief jobs are one-shot: when handed a full spec (`*-brief.md`), execute autonomously end to end — no questions, don't stop at scaffolding, test each milestone, keep `PROGRESS.md`/`DECISIONS.md`/`ASSET_CREDITS.md` current, ship the production build + distributable ZIP, and treat any stated API budget as hard.
