---
name: update-profile
description: >
  Use when a session has revealed something durable and new about the user —
  preferences, conventions, tool or stack choices, workflow habits, project
  facts, study progress — or when the user says "remember this", "note that I
  prefer X", or asks to update their profile. Maintains the structured
  user-profile knowledge base: files each fact into its section, manages
  growth and conflicts, and reports the diff.
---

# Update-profile — maintain the user knowledge base

The `user-profile` skill is the data: a router `SKILL.md` plus one
subdirectory per section. This skill is the writer: it distills durable facts
from the session, files each one into the right section, and manages growth,
conflicts, and structural changes. Future sessions load `user-profile`;
this skill is invoked to change it.

## Steps
1. **Locate the root** — the parent dir of this skill (`~/skills/`).
2. **Read the current KB** — `user-profile/SKILL.md` (index + load policy),
   plus any section file and any `projects/` file the new facts will touch.
3. **Distill** — take only what is durable and *about the user*: one bullet
   per fact, phrased as forward-looking agent guidance ("user works in WSL2;
   keep git commits short and imperative"). Exclude: ephemeral session state,
   facts already present, secrets/credentials, session narrative.
4. **Classify** — file each bullet under its section using the table below.
   A bullet that fits two sections goes under the more specific one (a
   project fact → `projects/`, not `tendencies/`).
5. **Write** — create missing section files when needed (kebab-case file
   named after the dir, one-line purpose header first). Respect budgets.
   Project facts always land in `projects/global.md` first; create
   `projects/<category>.md` only when a domain accumulates ≥ 2 projects or
   > ~8 detail bullets. Never pre-create categories.
6. **Structural ops** — when a new domain warrants a new section, or the user
   asks to rename/merge/drop one: execute under the invariants below,
   updating the router index in the same run.
7. **Conflict handling** — newer session evidence that contradicts an
   existing bullet replaces it. Exemptions: `corrections/` and user
   hand-edits change only on explicit user instruction.
8. **Report** — summarize added / changed / removed bullets with their
   section + file, and note any structural op. "Nothing to add" is a valid
   outcome — say so and leave the KB untouched. Never pad.

## Classification table
| Fact type | Section |
|---|---|
| Accounts, git/GitHub identity, machine identity | `identity/` |
| How the user thinks/learns, motivation, decision style | `psychology/` |
| Observed recurring behavior patterns → agent defaults | `tendencies/` |
| Domain skill levels, calibration evidence, mistake patterns | `knowledge/` |
| Domains the user is gravitating toward / wants to explore | `interests/` |
| Informal studies: progress, status, pointers, takeaways | `learnings/` |
| Output style, formatting, tone, verbosity | `preferences/` |
| Environment, CLIs, runtimes, installed tools, harness specifics | `stack/` |
| Agent/plugin/permission/safety setup facts | `safety/` |
| Explicit user directives ("never X", "always Y") | `corrections/` |
| Projects: existence, path, stack, status, category | `projects/global.md` (index line) |
| Projects: conventions, current goal, handover pointer | `projects/<category>.md` (detail, lazy) |

## Structural invariants
- **Add** a section: create `user-profile/<section>/<section>.md` and add
  the index row to the router in the same run.
- **Rename**: update every reference in the same run — index table, load
  policy text, cross-references in sibling section files, and this skill's
  description if it names the section.
- **Remove**: never silent. Re-file the content into another section first,
  or get explicit user approval to drop it; only then delete the dir.
- A section dir may gain sub-files as it grows (e.g. `knowledge/rust.md`);
  the router index maps each.
- Dir names: kebab-case nouns.

## Budgets
| File | Budget |
|---|---|
| `user-profile/SKILL.md` (router) | ~40 lines |
| each section file | ~50 lines |
| `projects/global.md` | unbounded (one index line per project) |
| `projects/<category>.md` | ~60 lines |

Overflow: collapse the **least-specific** bullets first (most
project-specific, least reusable). User hand-edited lines are never
collapsed. If a section file exceeds its budget, prefer splitting into
sub-files under the section dir over aggressive collapse.

## Rules
- **Facts, not narrative.** Every bullet must be actionable by an agent that
  never saw the session.
- **User-owned edits win.** The user may hand-edit any KB file at any time;
  never rewrite or delete their manual notes — add around them.
- **No leakage.** No credentials, keys, tokens, or paths the user has not
  already shared in conversation.
- **Nothing to add?** Say so and leave the KB untouched. Never pad.
