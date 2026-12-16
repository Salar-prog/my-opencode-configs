# Corrections

Explicit user directives ("never do X", "always Y"). Highest signal, shortest section; changes only on user instruction.

- OpenCode V2 plugin ordering: local directory entries in `plugin` array must be LAST if they rely on stripping output from earlier plugins; keep them outside auto-discovered paths.
