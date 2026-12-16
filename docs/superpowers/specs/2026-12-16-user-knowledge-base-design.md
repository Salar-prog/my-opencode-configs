# Design: Structured User Knowledge Base

**Date:** 2026-12-16
**Status:** Approved design, pending implementation plan
**Author:** agent + user (brainstormed in session)

## 1. Purpose

Replace the flat single-file `user-profile` skill with a **structured knowledge
base (KB)** that a writer skill maintains across sessions. The KB gives future
sessions durable, agent-actionable knowledge about the user: how they think,
how they work, what they know, what they're building, and what they're
studying — organized so each fact lives in exactly one place and loads
on demand.

Two skills are involved:

- **`update-profile`** (renamed from `learner`) — the *writer/maintainer*
  protocol. Distills durable facts from a session, files them into the right
  KB section, and manages growth, conflicts, and structural changes.
- **`user-profile`** — the *data*. A router `SKILL.md` plus one subdirectory
  per major section. Loaded by future sessions for personalization.

## 2. On-disk structure

Root: `~/skills/` (symlinked from `~/.claude/skills`, `~/.config/opencode/skills`,
`~/.agents/skills` — all edits go to `~/skills/` directly).

```
~/skills/update-profile/SKILL.md          ← renamed from ~/skills/learner/
~/skills/user-profile/
  SKILL.md                        ← router: frontmatter + load policy + section index (~30–40 lines)
  identity/identity.md
  psychology/psychology.md
  tendencies/tendencies.md
  knowledge/knowledge.md
  interests/interests.md
  learnings/learnings.md
  preferences/preferences.md
  stack/stack.md
  safety/safety.md
  corrections/corrections.md
  projects/global.md
  projects/<category>.md          ← created lazily (see §5.2)
```

Conventions:

- Every major section is a **subdirectory** containing one kebab-case
  markdown file named after the directory (`psychology/psychology.md`).
- Section dirs may later gain extra sub-files as they grow
  (e.g. `knowledge/rust.md`, `learnings/<topic>.md`); the `SKILL.md` index
  remains the single source of truth for the mapping.
- Directory names are short kebab-case nouns; the section title shown in the
  index may be longer.

## 3. The router: `user-profile/SKILL.md`

### 3.1 Frontmatter

- `name: user-profile`
- `description:` "Structured knowledge base of the user — psychology, working
  tendencies, technical levels, projects, interests, and informal studies,
  maintained by the update-profile skill. Load at the start of a new chat when
  a personalized response is wanted."

### 3.2 Body

Three parts, in this order:

1. **Load policy** (~5–8 lines):
   - This file is the router; read it fully on personalization.
   - **Hot sections** (read together with this file whenever personalizing):
     `identity`, `psychology`, `tendencies`, `corrections`.
   - **On-demand sections**: read the section file when the conversation touches
     that domain (per-section hint in the index table).
   - `projects/`: `global.md` is the index; open a category file only when
     working in that domain.
   - `learnings/`: open the referenced external roadmap/notes file before
     advising on that topic; the KB file is status + pointers + takeaways,
     never a copy of the source.
   - A bullet contradicted by current conversation is stale: flag it to the
     user; the `update-profile` skill fixes it.

2. **Section index** — one table: `section | file | read when`. Covers every
   section dir in §2, including `projects/` (with the global/category note).

3. **Invariants** (short block, mirrored in the writer skill, §4.4):
   - One fact per bullet, forward-looking agent guidance.
   - User hand-edits in any KB file are never rewritten or deleted — add
     around them.
   - No secrets, keys, or paths the user hasn't shared.
   - Structure is data: sections can be added/renamed/removed by
     `update-profile` under §4.4 rules.

## 4. The writer skill: `update-profile`

### 4.1 Frontmatter

- `name: update-profile`
- `description:` "Use when a session has revealed something durable and new
  about the user — preferences, conventions, tool or stack choices, workflow
  habits, project facts, study progress — or when the user says 'remember
  this', 'note that I prefer X', or asks to update their profile. Maintains
  the structured user-profile knowledge base: files each fact into its section,
  manages growth and conflicts, and reports the diff."

### 4.2 Steps

1. **Locate root** — parent dir of this skill (`~/skills/`).
2. **Read current KB** — `user-profile/SKILL.md` (index), plus any section
   file and any `projects/` file that the new facts will touch.
3. **Distill** — from the session, take only what is durable and *about the
   user*: one bullet per fact, phrased as forward-looking agent guidance
   ("user works in WSL2; keep git commits short and imperative"). Exclude:
   ephemeral session state, facts already present, secrets/credentials,
   session narrative.
4. **Classify** — file each bullet under its section using the table in
   §4.3. A bullet that fits two sections goes under the more specific one
   (e.g. a project fact → `projects/`, not `tendencies`).
5. **Write** — create missing section files from the skeleton (§3 of that
   section's spec below) when needed; respect budgets (§4.5); apply lazy
   category rules (§5.2).
6. **Structural ops** — when a new domain warrants a new section, or the user
   asks to rename/merge/drop one: execute under §4.4, updating the index in
   the same run.
7. **Conflict handling** — newer session evidence that contradicts an
   existing bullet replaces it (with `corrections/` and user hand-edits
   exempt: those only change with user instruction).
8. **Report** — summarize added / changed / removed bullets with their
   section + file, and note any structural op. "Nothing to add" is a valid
   outcome — say so and leave the KB untouched. Never pad.

### 4.3 Classification table (fact type → section)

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
| Projects: conventions, current goal, handover pointer | `projects/<category>.md` (detail) |

### 4.4 Structural invariants (add / rename / remove section dirs)

- **Add:** create `user-profile/<section>/<section>.md` with its skeleton,
  and add the index row to `SKILL.md` in the same run.
- **Rename:** update every reference in the same run — index table, load
  policy text, cross-references in sibling section files, and the
  `update-profile` description if it names the section.
- **Remove:** never silent. Content is re-filed into another section first,
  or the user explicitly approves dropping it; only then the dir is deleted.
- **Per-dir growth:** a section dir may gain sub-files; the index maps each.
- Naming: kebab-case noun for the dir.

### 4.5 Budgets

| File | Budget |
|---|---|
| `SKILL.md` (router) | ~40 lines |
| Each section file | ~50 lines |
| `projects/global.md` | unbounded index (one line per project) |
| `projects/<category>.md` | ~60 lines |

Overflow rule: collapse the **least-specific** bullets first (most
project-specific or least reusable first). User hand-edited lines are never
collapsed. When a section file exceeds its budget, splitting into sub-files
under the section dir (§4.4) is preferred over aggressive collapse.

## 5. Section contracts

Each section file starts with a one-line "what lives here" purpose statement.

### 5.1 Core sections

- **`identity/identity.md`** — git identity, GitHub account, OS/username
  identity. *Read when: signing commits, any environment assumption.*
- **`psychology/psychology.md`** — cognitive/learning style, motivation
  drivers, decision style. No emotional-state tracking. *Read when: choosing
  explanation depth, framing suggestions, autonomy level.*
- **`tendencies/tendencies.md`** — recurring behavior patterns, each phrased
  as an agent default ("when building for this user, default to X"). Absorbs
  old "workflow habits". *Read when: planning work, choosing diff size,
  commit/shipping style.*
- **`knowledge/knowledge.md`** — two parts:
  - **Level map:** `domain → expert / working / learning / heard-of`,
    calibrated from observed performance (state the evidence briefly in-line).
  - **Blind spots:** recurring mistake patterns → "double-check X before
    finishing in Y".
  *Read when: advising, teaching, or reviewing code in a domain.*
- **`interests/interests.md`** — dev domains the user is actively gravitating
  toward or wants to explore; refresh on obvious shifts. *Read when:
  suggesting new directions, picking tech for new projects.*
- **`learnings/learnings.md`** — informal studies:
  - **Active:** one block per study: topic → status → one-line "where I am" →
    pointer to external roadmap/notes (path) → 2–5 distilled takeaways.
  - **Completed:** one-liners.
  Content is status + pointers + takeaways only — never a copy of the source
  material. *Read when: advising on or resuming a study.*
- **`preferences/preferences.md`** — output style, formatting, tone,
  verbosity; anything stylistic that isn't a behavior pattern or directive.
- **`stack/stack.md`** — environment (OS/WSL layout), CLIs, runtimes,
  installed tools, harness specifics (OpenCode/Claude config facts).
- **`safety/safety.md`** — agent gating & safety setup (agent modes,
  plugin-gate facts, key hygiene rules).
- **`corrections/corrections.md`** — explicit user directives only. Highest
  signal, shortest section. Changes only on user instruction.

### 5.2 `projects/`

- **`global.md`** — index, one line per project:
  `name · path · stack · status (active/dormant/archived) · category · → category file if present`
- **`<category>.md`** (lazy) — one `## <project>` block each: path, stack,
  status, conventions, current goal, handover pointer.
  **Creation rule:** a project fact always lands in `global.md` first; a
  category file is created when a domain accumulates **≥ 2 projects** or
  **> ~8 detail bullets**. Existing categories are never pre-created.
  Category names: kebab-case domain nouns (`company`, `gui-browser`,
  `hackathon`, `experiments`, `learning`, …).

## 6. Migration (one-time)

Performed as part of implementation, from the current 58-line
`user-profile/SKILL.md` (content snapshot at 2026-12-16):

| Current section | Destination |
|---|---|
| Identity (3 bullets) | `identity/` verbatim |
| Preferences: "learning style" bullet | `psychology/` |
| Preferences: playful artifacts, hardware constraint, verify.mjs rigor, PONYTAIL mode | `tendencies/` |
| Preferences: any remainder | `preferences/` |
| Tools & stack: languages (Go, Node, Rust, Python, C) | `knowledge/` level map, seeded and marked **"seed — calibrate on evidence"** (initial seed: Go/Node ≈ expert, Rust ≈ working, Python/C ≈ working) |
| Tools & stack: environment, CLIs, OpenCode facts, Obscura, skills root | `stack/` |
| Projects (5 bullets) | `projects/global.md` — one index line each (netscan-lite, task-dashboard → `company`; zen-rust-browser → `gui-browser`; last_uplink, notes-qa → `hackathon`; time-pass artifacts → `experiments`; learning projects → `learning`). No category files created (lazy rule). |
| Agent Gating & Safety | `safety/` verbatim |
| Workflow habits (4 bullets) | `tendencies/` |
| Corrections given (1 bullet) | `corrections/` |
| — (new, seeded from known interests) | `interests/` empty skeleton; `learnings/` seeded with Active entries from the `learning/` projects (inference-roadmap, edge-ai-potato-agents, reverse-engineer-anything) as pointer + status-only, takeaways left blank until distilled |

Post-migration invariants:

- Every bullet from the current file appears exactly once in the new tree.
- `SKILL.md` is rebuilt as the router; old inline sections are gone.
- `learner/` is renamed to `update-profile/` and its SKILL.md rewritten per §4.
- No commits anywhere: user decision (2026-12-16) is not to commit the spec,
  and `~/skills` is not a git repository (verified 2026-12-16). No
  versioning safety net exists for the migration; a dated backup of the
  current `user-profile/SKILL.md` (`user-profile/SKILL.md.bak-20261216`)
  is created before the migration as the only rollback path.

## 7. Acceptance criteria

1. Tree matches §2 exactly (dirs + files), with `projects/` containing only
   `global.md` plus any category files the migration creates (none expected).
2. `user-profile/SKILL.md` is a router only: load policy, index table covering
   every section dir, invariants; ≤ ~40 lines.
3. Every bullet of the pre-migration profile exists in exactly one new file
   (spot-check against the migration table in §6).
4. `update-profile/SKILL.md` contains the §4 protocol, including the
   classification table and structural invariants; `learner/` no longer
   exists.
5. No file contains secrets/credentials; no session narrative; bullets are
   forward-looking.
6. Load-policy hot set is exactly {identity, psychology, tendencies,
   corrections}.

## 8. Out of scope

- Automatic/cron-driven KB updates; this system is session-triggered.
- Editing or syncing the *external* study roadmaps — the KB only points at
  them.
- Per-section sub-files (e.g. `knowledge/rust.md`) — permitted by the
  structure, not created by the migration.
- Any other knowledge base besides `user-profile`.
