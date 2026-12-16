# Structured User Knowledge Base — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the flat `user-profile` skill into a sectioned knowledge base (router `SKILL.md` + per-section dirs + lazy `projects/` layer) and rename/rewrite the `learner` writer skill as `update-profile`.

**Architecture:** Hybrid hot/cold KB. `user-profile/SKILL.md` becomes a thin router (load policy + section index + invariants, ~40 lines of body). Ten section dirs each hold one kebab-case markdown file with the migrated content; `projects/` is the cold tier: unbounded `global.md` index plus lazily-created category files. The writer protocol in `update-profile/SKILL.md` (8 steps, classification table, structural invariants, budgets) maintains everything in later sessions.

**Tech Stack:** Plain markdown files under `~/skills/` (not a git repo — no commits). Verification is shell commands (`find`, `grep`, `wc -l`, `diff`); there is no test framework.

**Spec:** `~/dotfiles/docs/superpowers/specs/2026-12-16-user-knowledge-base-design.md` (read it first; this plan carries all file contents verbatim so an executor can run without re-deriving anything).

## Global Constraints

- All edits go to `~/skills/` directly — `~/.claude/skills`, `~/.config/opencode/skills`, `~/.agents/skills` are symlinks to it. Never edit through a symlink path.
- **No git commits anywhere** (user decision, 2026-12-16): the spec doc is not committed; `~/skills` is not a git repo (verified 2026-12-16).
- Pre-migration rollback path: `~/skills/user-profile/SKILL.md.bak-20261216` (created in Task 1; never delete it during this migration).
- Every bullet of the current 58-line `user-profile/SKILL.md` must end up in exactly one new file (migration table below; spec §6).
- Section dir/file names: kebab-case, file named after its dir (`psychology/psychology.md`).
- No secrets, keys, or paths the user hasn't shared; no session narrative; bullets are forward-looking agent guidance.
- Budgets (spec §4.5): router body ~40 lines; each section file ~50 lines; `projects/global.md` unbounded (one line/project); `projects/<category>.md` ~60 lines.
- No `projects/<category>.md` files are created by the migration (lazy rule, spec §6/§7.1). The `learning` category has 3 index lines — the *next* `update-profile` run may create `projects/learning.md` per the lazy rule; not this migration.
- Status values in `projects/global.md` where the source gave none are inferred (marked in Task 2) and user-adjustable.

## File Map (what each file will contain after the plan)

| File | Created/Changed | Responsibility |
|---|---|---|
| `~/skills/user-profile/SKILL.md.bak-20261216` | Create | Byte-exact pre-migration backup; only rollback path |
| `~/skills/user-profile/SKILL.md` | Rewrite (58 lines → ~55) | Router: frontmatter, load policy, section index table, invariants |
| `~/skills/user-profile/{identity,psychology,tendencies,knowledge,interests,learnings,preferences,stack,safety,corrections}/<name>.md` | Create (10 files) | Migrated section content, one-line purpose header each |
| `~/skills/user-profile/projects/global.md` | Create | One index line per project (10 lines) |
| `~/skills/learner/SKILL.md` | Delete (via `mv` rename) | Replaced by `update-profile/` |
| `~/skills/update-profile/SKILL.md` | Create (renamed dir, rewritten body) | Writer protocol: 8 steps, classification table, invariants, budgets |

---

### Task 1: Back up the current profile

**Files:**
- Create: `~/skills/user-profile/SKILL.md.bak-20261216`

- [ ] **Step 1: Copy the current profile to a dated backup**

```bash
cp /home/a/skills/user-profile/SKILL.md /home/a/skills/user-profile/SKILL.md.bak-20261216
```

- [ ] **Step 2: Verify the backup is byte-exact**

Run:
```bash
diff /home/a/skills/user-profile/SKILL.md /home/a/skills/user-profile/SKILL.md.bak-20261216 && echo BACKUP-OK
```
Expected: `BACKUP-OK`, no diff output.

**Rollback (only if needed later):** `cd /home/a/skills/user-profile && mv SKILL.md.bak-20261216 SKILL.md` (and delete the new section dirs).

---

### Task 2: Create the section tree with migrated content

**Files:**
- Create: `~/skills/user-profile/identity/identity.md`
- Create: `~/skills/user-profile/psychology/psychology.md`
- Create: `~/skills/user-profile/tendencies/tendencies.md`
- Create: `~/skills/user-profile/knowledge/knowledge.md`
- Create: `~/skills/user-profile/interests/interests.md`
- Create: `~/skills/user-profile/learnings/learnings.md`
- Create: `~/skills/user-profile/preferences/preferences.md`
- Create: `~/skills/user-profile/stack/stack.md`
- Create: `~/skills/user-profile/safety/safety.md`
- Create: `~/skills/user-profile/corrections/corrections.md`
- Create: `~/skills/user-profile/projects/global.md`

Migration mapping (from the current 58-line profile; every bullet lands exactly once):

| Source bullet (section) | Destination |
|---|---|
| Identity: 3 bullets | `identity/` verbatim |
| Preferences: "learning style" | `psychology/` |
| Preferences: playful artifacts, hardware constraint, verify.mjs rigor, PONYTAIL mode | `tendencies/` |
| Preferences: (no remainder — all 5 accounted for) | `preferences/` stays an empty skeleton |
| Tools & stack: "Primary languages" bullet | `knowledge/` — re-filed as the seeded level map, marked "seed — calibrate on evidence" |
| Tools & stack: environment, OpenCode x3, skills root, Docker/AWS/etc., Obscura (7 bullets) | `stack/` verbatim |
| Projects: 6 source bullets (10 individual projects) | `projects/global.md`, one index line each |
| Agent Gating & Safety: 4 bullets | `safety/` verbatim |
| Workflow habits: 4 bullets | `tendencies/` verbatim |
| Corrections given: 1 bullet | `corrections/` verbatim |
| (new) | `interests/` empty skeleton; `learnings/` seeded with 3 Active pointer-only entries from the `learning/` projects |

Do not touch the router `~/skills/user-profile/SKILL.md` yet (Task 3) and do not create any `projects/<category>.md` file (lazy rule).

- [ ] **Step 1: Create `identity/identity.md`**

```markdown
# Identity

Git / GitHub / machine identity. Read when signing commits or making environment assumptions.

- Git identity: Arbaz Altaf Salar, <salarmohammadarbaz@gmail.com>. Sign commits with it; do not invent other authors.
- GitHub account: Salar-prog (auth via `gh auth git-credential`).
- Windows username is `arbazs` (VS Code lives at `/mnt/c/Users/arbazs/...` from WSL).
```

- [ ] **Step 2: Create `psychology/psychology.md`**

```markdown
# Psychology

Cognitive/learning style, motivation drivers, decision style. No emotional-state tracking. Read when choosing explanation depth, framing suggestions, or autonomy level.

- Learns by building, not reading; preferred loop is "teach minimally → user builds → agent verifies"; do-it-over-explain-it.
```

- [ ] **Step 3: Create `tendencies/tendencies.md`**

```markdown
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
```

- [ ] **Step 4: Create `knowledge/knowledge.md`**

```markdown
# Knowledge

Per-domain skill level map (expert / working / learning / heard-of) with brief calibration evidence, plus recurring mistake patterns ("double-check X before Y"). Read when advising, teaching, or reviewing code in a domain.

Level map (seed 2026-12-16 — calibrate on evidence; evidence = languages of day-to-day projects):

- Go — expert (primary language; Go SDK at `~/go-sdk`)
- Node (v24) — expert
- Rust — working (zen-rust-browser, last_uplink)
- Python — working (netscan-lite)
- C — working (listed among primary languages; no project evidence yet)

Blind spots:

- (record recurring mistake patterns here, e.g. "double-check X before finishing in Y")
```

- [ ] **Step 5: Create `interests/interests.md`**

```markdown
# Interests

Development domains the user is actively gravitating toward or wants to explore; refresh on obvious shifts. Read when suggesting new directions or picking tech for new projects.

- (none recorded yet — seed from the user's stated interests as they appear in sessions)
```

- [ ] **Step 6: Create `learnings/learnings.md`**

```markdown
# Learnings

Informal studies in progress: status + pointers to external roadmaps/notes + distilled takeaways. Never a copy of the source. Read when advising on or resuming a study.

Active:

- MLOps / inference roadmap — status: active; where I am: not yet recorded; pointer: `learning/devops/inference-roadmap`; takeaways: (none distilled yet)
- Edge AI potato agents — status: active; where I am: not yet recorded; pointer: `learning/ai/edge-ai-potato-agents`; takeaways: (none distilled yet)
- Reverse-engineer anything — status: active; where I am: not yet recorded; pointer: `learning/software-development/reverse-engineer-anything`; takeaways: (none distilled yet)

Completed:

- (none yet)
```

- [ ] **Step 7: Create `preferences/preferences.md`**

```markdown
# Preferences

Output style, formatting, tone, verbosity — the stylistic items that are not behavior patterns or directives. Read when shaping reply style.

- (none recorded yet — all migrated style bullets landed in tendencies/ and psychology/)
```

- [ ] **Step 8: Create `stack/stack.md`**

```markdown
# Stack

Environment, CLIs, runtimes, installed tools, harness specifics. Read for environment or tooling questions.

- Linux machine, user `a` (home `/home/a`), running under WSL2 on Windows (kernel `microsoft-standard-WSL2`).
- OpenCode V2: primary development harness; uses `opencode.jsonc` with V2 `agents` map and `plugins` (V1 `plugin` auto-normalizes).
- OpenCode Plugins: discovery root is `~/.config/opencode/plugins/` (auto-loads files/dirs); manual entries in `opencode.jsonc` must be directories (file entries warn).
- OpenCode Service: accessible via `opencode api` (auth-wrapped) or `curl` on `localhost:49374` (401 without auth).
- Shared skills root: `~/skills/`, symlinked to `~/.claude/skills`, `~/.config/opencode/skills`, and `~/.agents/skills`. Edits go to `~/skills/` directly; lockfile `~/.agents/.skill-lock.json` tracks installed skills.
- Heavy Docker user (compose), AWS CLI, MySQL, Ollama (local LLMs).
- Obscura (Rust headless browser) installed globally at `~/.cargo/bin/obscura` (+ `obscura-worker`, `obscura-webgl-helper`), render feature ON, stealth OFF. Source at `~/obscura`; rebuild with `cargo build --release -p obscura-cli --bins --features render` then rerun `~/obscura/update-global.sh`. MCP servers registered in opencode and Claude Code configs.
```

- [ ] **Step 9: Create `safety/safety.md`**

```markdown
# Safety

Agent gating & safety setup facts. Read when touching agent/plugin/permission configuration.

- Four-agent config for mode switching:
  - `lite-plan` / `lite-build`: 15 superpowers skills denied (incl. `diagnosing-superpowers`); `agent-inject-gate` plugin strips superpowers bootstrap.
  - `standard-plan` / `standard-build`: `ponytail*` skills denied; `agent-inject-gate` strips "PONYTAIL MODE ACTIVE" system block.
- `agent-inject-gate`: lives in `~/.config/opencode/plugin-gate/` (outside `plugins/` to avoid discovery-double-registration); entry must be LAST in `opencode.jsonc` so its `context` hook strips injections from earlier plugins.
- Plan agents: `edit` denied globally, allowed for `~/.opencode/plan/*` (mirrors built-in `plan` agent).
```

- [ ] **Step 10: Create `corrections/corrections.md`**

```markdown
# Corrections

Explicit user directives ("never do X", "always Y"). Highest signal, shortest section; changes only on user instruction.

- OpenCode V2 plugin ordering: local directory entries in `plugin` array must be LAST if they rely on stripping output from earlier plugins; keep them outside auto-discovered paths.
```

- [ ] **Step 11: Create `projects/global.md`**

```markdown
# Projects — Global Index

One line per project: name · path · stack · status · category · → category file (if present).
Category files in this directory are created lazily: ≥ 2 projects in a domain or > ~8 detail bullets.

- `~/dotfiles` (Salar-prog/my-opencode-configs) · MIT-licensed `opencode.jsonc` + plugin-gate sources · active · category: n/a (personal config; no category file)
- netscan-lite · `development/company/` · Python/React · active · category: company
- task-dashboard · `development/company/` · Go/IMAP · active · category: company
- zen-rust-browser (rusten) · `development/gui/browser` · Rust + iced, background tab suspension · active · category: gui-browser · read HANDOVER.md first
- time-pass · `experiment/time-pass/` · small artifacts (failover, backtrack, pass), `verify.mjs` house rules · active · category: experiments
- last_uplink · `hackathon/unorouter/` · Rust/WASM · dormant (post-hackathon, inferred) · category: hackathon
- notes-qa · `hackathon/unorouter/` · "Ask Your Notes" · dormant (post-hackathon, inferred) · category: hackathon
- inference-roadmap · `learning/devops/inference-roadmap` · MLOps curriculum · active · category: learning
- edge-ai-potato-agents · `learning/ai/edge-ai-potato-agents` · active · category: learning
- reverse-engineer-anything · `learning/software-development/reverse-engineer-anything` · active · category: learning
```

Status note: the source file recorded no statuses; `active`/`dormant` above are inferences (flagged inline where inferred) — the user may correct them.

- [ ] **Step 12: Verify the tree and bullet-once invariant**

Run:
```bash
cd /home/a/skills/user-profile
find . -type f -name "*.md" | sort
```
Expected (12 files, router SKILL.md still the old 58-line version):
```
./SKILL.md
./corrections/corrections.md
./identity/identity.md
./interests/interests.md
./knowledge/knowledge.md
./learnings/learnings.md
./preferences/preferences.md
./projects/global.md
./psychology/psychology.md
./safety/safety.md
./stack/stack.md
./tendencies/tendencies.md
```

Then spot-check that each migrated bullet's distinctive phrase lands in the expected number of new files (the router `SKILL.md` and the `.bak` are excluded, so only the new section files count). Project names in `knowledge/` (as level-map evidence) and `learnings/` (as pointers) intentionally appear twice — index + reference:

```bash
cd /home/a/skills/user-profile
check() { n=$(grep -rl --include="*.md" "$1" . | grep -v "SKILL" | wc -l); echo "$n  $2"; }
check "salarmohammadarbaz"        "expect 1 (identity)"
check "Learns by building"        "expect 1 (psychology)"
check "do-it-over-explain-it"     "expect 1 (psychology)"
check "Magic 8-Ball"             "expect 1 (tendencies)"
check "weakest hardware"          "expect 1 (tendencies)"
check "red-until-real"            "expect 1 (tendencies)"
check "expects minimal, lazy"     "expect 1 (tendencies)"
check "HANDOVER.md"              "expect 2 (tendencies + global)"
check "opencode run --agent"     "expect 1 (tendencies)"
check "commit-first, push-later" "expect 1 (tendencies)"
check "gitignored"               "expect 1 (tendencies, key hygiene)"
check "go-sdk"                   "expect 1 (knowledge)"
check "localhost:49374"          "expect 1 (stack)"
check "obscura-webgl-helper"     "expect 1 (stack)"
check "agent-inject-gate"        "expect 1 (safety)"
check "plugin-gate/"             "expect 1 (safety)"
check "/.opencode/plan"          "expect 1 (safety)"
check "array must be LAST" "expect 1 (corrections)"
check "netscan-lite"             "expect 2 (global + knowledge evidence)"
check "task-dashboard"           "expect 1 (global)"
check "zen-rust-browser"         "expect 2 (global + knowledge evidence)"
check "time-pass"                "expect 1 (global)"
check "last_uplink"              "expect 2 (global + knowledge evidence)"
check "notes-qa"                 "expect 1 (global)"
check "inference-roadmap"        "expect 2 (global + learnings)"
check "edge-ai-potato-agents"    "expect 2 (global + learnings)"
check "reverse-engineer-anything" "expect 2 (global + learnings)"
```
Expected: every count matches its "expect" note. Any other count means a bullet was lost (`0`) or duplicated beyond the intentional index+reference pairs (`>expected`).

Note: `grep -v "SKILL"` also excludes the router and the `.bak` backup; `check "/.opencode/plan"` greps for the literal `/.opencode/plan` (the leading `~` in the source bullet is dropped to keep the pattern literal-safe).

No commit (see Global Constraints).

---

### Task 3: Rewrite `user-profile/SKILL.md` as the router

**Files:**
- Rewrite: `~/skills/user-profile/SKILL.md` (replace the 58-line profile with the router; the old content already lives in the section files from Task 2 and in the backup)

**Interfaces:**
- Consumes: Task 2's section tree (the index table below must list exactly the dirs that exist).
- Produces: the router that future sessions load for personalization; hot set = {identity, psychology, tendencies, corrections}.

- [ ] **Step 1: Overwrite `~/skills/user-profile/SKILL.md` with exactly this content**

```markdown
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
```

- [ ] **Step 2: Verify router shape**

Run:
```bash
cd /home/a/skills/user-profile
wc -l SKILL.md
grep -c "^|" SKILL.md
grep -n "^## Identity\|^## Preferences\|^## Tools\|^## Projects\|^## Workflow\|^## Corrections" SKILL.md; echo "old-sections-exit:$?"
```
Expected: `wc -l` ≤ 55 (body ~40 + frontmatter); `grep -c "^|"` = 13 (table header row + separator row + 11 section rows); the old inline section headers are gone, so the last grep prints `old-sections-exit:1` with no matches.

- [ ] **Step 3: Verify every section dir is indexed**

Run:
```bash
cd /home/a/skills/user-profile
for d in identity psychology tendencies knowledge interests learnings preferences stack safety corrections projects; do
  grep -q "\`$d/" SKILL.md && echo "indexed: $d" || echo "MISSING FROM INDEX: $d"
done
```
Expected: 11 `indexed:` lines, no `MISSING` lines.

No commit (see Global Constraints).

---

### Task 4: Rename `learner/` → `update-profile/` and write the new writer protocol

**Files:**
- Rename dir: `~/skills/learner/` → `~/skills/update-profile/` (contains only `SKILL.md`)
- Rewrite: `~/skills/update-profile/SKILL.md`

**Interfaces:**
- Consumes: the router (its frontmatter/invariants name `update-profile` — this task makes that name real).
- Produces: the maintenance protocol every future profile update runs. No other file references the `learner` skill name (verified 2026-12-16: `teach/SKILL.md` mentions "learners" as a word, not the skill; `~/.agents/.skill-lock.json` and `~/.config/opencode/opencode.jsonc` have no `learner` entries) — but re-verify in Step 3.

- [ ] **Step 1: Rename the directory**

```bash
mv /home/a/skills/learner /home/a/skills/update-profile
ls /home/a/skills | grep -n "learner\|update-profile"
```
Expected: `learner` gone, `update-profile` listed.

- [ ] **Step 2: Overwrite `~/skills/update-profile/SKILL.md` with exactly this content**

```markdown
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
```

- [ ] **Step 3: Sweep for stale references to the old skill name**

Run:
```bash
grep -rln "\blearner\b" /home/a/skills/*/SKILL.md /home/a/.config/opencode/opencode.jsonc /home/a/.agents/.skill-lock.json 2>/dev/null
```
Expected: no output (word-boundary match, so the word "learners" in `teach/SKILL.md` does not trigger). If `update-profile/SKILL.md` itself is the only hit, re-read that line and fix it.

- [ ] **Step 4: Verify the new protocol's required elements are present**

Run:
```bash
cd /home/a/skills/update-profile
for s in "## Steps" "## Classification table" "## Structural invariants" "## Budgets" "## Rules" "name: update-profile"; do grep -q -- "$s" SKILL.md && echo "ok: $s" || echo "MISSING: $s"; done
grep -c "^1\. \|^2\. \|^3\. \|^4\. \|^5\. \|^6\. \|^7\. \|^8\. " SKILL.md
```
Expected: six `ok:` lines, and the numbered-step count = 8.

No commit (see Global Constraints).

---

### Task 5: Acceptance audit (spec §7) + end-to-end smoke test

**Files:** none modified — verification only.

- [ ] **Step 1: Criterion 1 — tree matches spec §2**

```bash
cd /home/a/skills/user-profile
find . -type f | sort
```
Expected: `SKILL.md`, the 12 section files from Task 2 Step 12, plus `SKILL.md.bak-20261216`; and `projects/` contains only `global.md` (no category files).

- [ ] **Step 2: Criterion 2 — router shape**

Already verified in Task 3 Steps 2–3; re-confirm budgets:
```bash
cd /home/a/skills/user-profile
wc -l SKILL.md identity/identity.md psychology/psychology.md tendencies/tendencies.md knowledge/knowledge.md interests/interests.md learnings/learnings.md preferences/preferences.md stack/stack.md safety/safety.md corrections/corrections.md projects/global.md
```
Expected: router ≤ 55; every other file ≤ 60 (section budget ~50; `global.md` is the unbounded index — currently ~15 lines).

- [ ] **Step 3: Criterion 3 — every pre-migration bullet exists exactly once**

Re-run the `check` table from Task 2 Step 12. All counts must match their expect notes.

- [ ] **Step 4: Criterion 4 — writer skill complete, `learner/` gone**

```bash
ls -d /home/a/skills/learner 2>&1
test -f /home/a/skills/update-profile/SKILL.md && echo "update-profile present"
```
Expected: `No such file or directory` for `learner/`; `update-profile present`.

- [ ] **Step 5: Criterion 5 — no secrets, no session narrative**

```bash
cd /home/a/skills/user-profile
grep -rni "api[_-]key\|password\|token=\|sk-[A-Za-z0-9]" . --include="*.md" | grep -v ".bak"
```
Expected: no output. (The git email in `identity/` is expected shared context, not a secret.)

- [ ] **Step 6: Criterion 6 — hot set is exactly {identity, psychology, tendencies, corrections}**

```bash
grep -A3 "Hot set" /home/a/skills/user-profile/SKILL.md
```
Expected: the hot-set bullet names exactly those four dirs.

- [ ] **Step 7: Smoke test the load policy as a new session would**

1. Read only `SKILL.md` (router) and the four hot files — confirm a fresh agent can already act: it knows the git identity, PONYTAIL mode, do-it-over-explain-it loop, and the one standing correction.
2. Simulate an on-demand load: "user asks for a Rust project" → open `knowledge/knowledge.md` (Rust ≈ working) and `projects/global.md` (zen-rust-browser, last_uplink); confirm the chain works without reading the other sections.
3. Simulate a study load: "user wants to continue MLOps" → `learnings/learnings.md` → pointer `learning/devops/inference-roadmap`; confirm the entry is status/pointer-only with takeaways blank.
Report any step where a pointer is dangling or a section is unreadable; fix in place (router typos are in scope here).

- [ ] **Step 8: Final state report to the user**

Summarize: files created/renamed/deleted, the one inferred-status caveat in `projects/global.md`, and the backup location (`user-profile/SKILL.md.bak-20261216`, kept as the rollback path). Mention that the spec doc `docs/superpowers/specs/2026-12-16-user-knowledge-base-design.md` was intentionally not committed (user decision).

---

## Self-Review Notes (plan author, 2026-12-16)

- **Spec coverage:** §2 tree → Tasks 2/3; §3 router → Task 3; §4 protocol → Task 4 (8 steps, classification table, invariants, budgets all carried verbatim); §5 section contracts → Task 2 file contents; §6 migration → Task 2 mapping table + Steps 1–11; §7 criteria → Task 5 Steps 1–6; backup → Task 1. No gaps.
- **Judgment calls made inside the plan (flagged, not hidden):** `~/dotfiles` project line gets `category: n/a (personal config)` (spec §6's mapping named categories for all project bullets except this one); hackathon entries marked `dormant (post-hackathon, inferred)`; `knowledge/` cites project names as evidence so those names appear in two files by design (expect-2 rows in the check table); `learning/` stays category-file-free at migration time even though its ≥2-projects threshold is met — spec §7.1 says "none expected", and the lazy rule binds future `update-profile` runs.
- **Placeholder scan:** none — every file's full content and every verification command with expected output is inline.
- **Consistency:** dir/file names, section titles, and the hot set are identical in Task 2 files, Task 3 index table, Task 4 classification table, and Task 5 checks.
