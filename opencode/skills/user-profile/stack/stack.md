# Stack

Environment, CLIs, runtimes, installed tools, harness specifics. Read for environment or tooling questions.

- Linux machine, user `a` (home `/home/a`), running under WSL2 on Windows (kernel `microsoft-standard-WSL2`).
- OpenCode V2: primary development harness; uses `opencode.jsonc` with V2 `agents` map and `plugins` (V1 `plugin` auto-normalizes).
- OpenCode Plugins: discovery root is `~/.config/opencode/plugins/` (auto-loads files/dirs); manual entries in `opencode.jsonc` must be directories (file entries warn).
- OpenCode Service: accessible via `opencode api` (auth-wrapped) or `curl` on `localhost:49374` (401 without auth).
- Shared skills root: `~/skills/`, symlinked to `~/.claude/skills`, `~/.config/opencode/skills`, and `~/.agents/skills`. Edits go to `~/skills/` directly; lockfile `~/.agents/.skill-lock.json` tracks installed skills.
- Heavy Docker user (compose), AWS CLI, MySQL, Ollama (local LLMs).
- Obscura (Rust headless browser) installed globally at `~/.cargo/bin/obscura` (+ `obscura-worker`, `obscura-webgl-helper`), render feature ON, stealth OFF. Source at `~/obscura`; rebuild with `cargo build --release -p obscura-cli --bins --features render` then rerun `~/obscura/update-global.sh`. MCP servers registered in opencode and Claude Code configs.
