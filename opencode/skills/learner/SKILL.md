---
name: learner
description: Use when a session has revealed something durable and new about the user — preferences, conventions, tool or stack choices, workflow habits, or project facts — or when the user says "remember this", "note that I prefer X", or asks to update their profile. Distills the session into a persistent user-profile skill: creates it on the first run, merges into it on later runs.
---

# Learner — turn what you learn about the user into a user-profile skill

Purpose: maintain one curated `user-profile` skill that future sessions can load
to already know how this user works. The agent is the writer; the profile is
the artifact.

## Where the profile lives

The target skill is **`user-profile`**, created in the **same skills root that
contains this learner skill** — on this machine that is `~/skills` (both
`~/.claude/skills` and `~/.config/opencode/skills` symlink to it, so the
profile is visible to both tools). It does not exist yet; that is expected.
First run creates it, later runs update it.

## Steps

1. **Locate the root** — the parent directory of this skill (here: `~/skills/`).
2. **Check the profile** — `ls <root>/user-profile/SKILL.md`.
3. **Distill** — from the session, take only what is durable and *about the
   user*: preferences and style, naming/formatting conventions, tool and stack
   choices, project facts, workflow patterns, and every correction they gave
   ("don't do X", "I prefer Y"). One bullet per fact, phrased as forward-looking
   agent guidance ("user works in WSL2; keep git commits short and imperative").
   Exclude: ephemeral session state, facts already in the profile, and any
   secrets or credentials.
4. **Create or update**
   - **Missing:** create `<root>/user-profile/SKILL.md` from the skeleton below,
     placing the distilled bullets under the matching sections.
   - **Exists:** read it first, then merge — add new facts, sharpen stale ones,
     drop bullets that newer evidence contradicts. No duplicates, no session
     narrative; keep the whole file under ~150 lines, and if it grows past that,
     collapse the least specific bullets.
5. **Report** — summarize what was added/changed/removed, then tell the user: in
   a new chat, have the agent load the `user-profile` skill (or invoke it via
   the tool's skill command) to start personalized.

## Skeleton (use only on first creation)

```markdown
---
name: user-profile
description: >
  Persistent profile of the user — preferences, projects, conventions, and
  workflow habits distilled by the learner skill from past sessions. Load at
  the start of a new chat when a personalized response is wanted.
---

# User Profile

Maintained by the learner skill. One bullet per fact; keep under 150 lines.
When a bullet is contradicted by newer session evidence, replace it.

## Preferences
- (style, formatting, tone, verbosity)

## Tools & stack
- (editors, CLIs, languages, runtimes, OS / environment)

## Projects
- (active repos, their conventions, ongoing goals)

## Workflow habits
- (how sessions should run: review-first vs plan-first, commit style, autonomy level)

## Corrections given
- ("never do X", "always Y")
```

## Rules

- **Facts, not narrative.** Every bullet must be actionable by an agent that
  never saw the session.
- **User-owned edits win.** The user may hand-edit `user-profile` at any time;
  never rewrite or delete their manual notes — add around them.
- **No leakage.** No credentials, keys, tokens, or paths the user has not
  already shared in conversation.
- **Nothing to add?** Say so and leave the profile untouched. Never pad it.
