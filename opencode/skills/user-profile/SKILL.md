---
name: user-profile
description: >
  Structured knowledge base of the user — psychology, working tendencies,
  technical levels, projects, interests, and informal studies, maintained by
  the update-profile skill. Load at the start of a new chat when a
  personalized response is wanted.
---

# User Profile — Router

Maintained by the `update-profile` skill. This file is the router: read it
fully on personalization; section files load on demand per the table.

## Load policy
- **Hot set** — read with this file whenever personalizing: `identity/`,
  `psychology/`, `tendencies/`, `corrections/`.
- **On demand** — open a section file when the conversation touches that
  domain (per the "read when" column).
- `projects/` — read `projects/global.md` as the index; open a category file
  only when working in that domain.
- `learnings/` — open the referenced external roadmap/notes before advising on
  that topic; the file is status + pointers + takeaways, never a copy.
- A bullet contradicted by the current conversation is stale: flag it to the
  user; the `update-profile` skill fixes it.

## Section index
| Section | File | Read when |
|---|---|---|
| Identity | `identity/identity.md` | hot: signing commits, environment assumptions |
| Psychology | `psychology/psychology.md` | hot: explanation depth, framing, autonomy |
| Tendencies | `tendencies/tendencies.md` | hot: planning work, diff size, commit/shipping style |
| Corrections | `corrections/corrections.md` | hot: explicit user directives |
| Knowledge | `knowledge/knowledge.md` | advising, teaching, reviewing code in a domain |
| Interests | `interests/interests.md` | suggesting directions, picking tech |
| Learnings | `learnings/learnings.md` | advising on or resuming a study |
| Preferences | `preferences/preferences.md` | output style, tone, verbosity |
| Stack | `stack/stack.md` | environment or tooling questions |
| Safety | `safety/safety.md` | agent/plugin/permission configuration |
| Projects | `projects/global.md` (+ lazy `projects/<category>.md`) | working in or on a project |

## Invariants
- One fact per bullet, forward-looking agent guidance.
- User hand-edits in any KB file are never rewritten — add around them.
- No secrets or paths the user hasn't shared.
- Structure is data: `update-profile` may add/rename/remove section dirs
  under its structural-invariants rules, updating this index in the same run.
