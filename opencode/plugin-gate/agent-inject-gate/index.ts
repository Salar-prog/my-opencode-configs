// agent-inject-gate — strips plugin prompt injections for gated agents.
//
//  - standard-plan / standard-build: ponytail's system-prompt block is removed
//  - lite-plan / lite-build: superpowers' first-user-message bootstrap is removed
//
// This instance must run AFTER ponytail/superpowers have injected: the config
// entry is "./plugins/agent-inject-gate" (directory form, kept last in the
// plugin array). A discovery-loaded early instance is harmless: its handler
// finds nothing to strip.
//
// Strips apply to the outgoing model request only; persisted history is
// untouched. Ponytail marker: "PONYTAIL MODE ACTIVE" (stable across levels).
// Superpowers marker: "EXTREMELY_IMPORTANT" (dedicated unshifted part).
//
// shortcut: assumes each plugin's block is the tail of its container, so the
// ponytail strip = cut at marker. If another plugin later appends system text
// after ponytail, switch to deleting the exact known block instead.
import { appendFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { Plugin } from "@opencode/plugin";

const NO_PONYTAIL = new Set(["standard-plan", "standard-build"]);
const NO_SUPERPOWERS = new Set(["lite-plan", "lite-build"]);
const LOG = join(homedir(), ".local/share/opencode/log/agent-gate.log");
const log = (msg: string) => {
  try {
    appendFileSync(LOG, `${new Date().toISOString()} ${msg}\n`);
  } catch {}
};

const textOf = (p: any): string => (typeof p === "string" ? p : p?.text ?? "");

function strip(event: any) {
  const agent: string = event?.agent ?? "";

  if (NO_PONYTAIL.has(agent)) {
    let n = 0;
    for (const part of event.system ?? []) {
      const t = textOf(part);
      const i = t.indexOf("PONYTAIL MODE ACTIVE");
      if (part && typeof part === "object" && i >= 0) {
        // i>0: block appended to a shared part — cut the tail.
        // i===0: block is its own part (ponytail V2 push) — empty it.
        part.text = i > 0 ? t.slice(0, i) : "";
        n++;
      }
    }
    if (n) log(`stripped ponytail system block x${n} agent=${agent}`);
  }

  // Superpowers injects the bootstrap as an unshifted user part
  // (context-event shape: { role, content }).
  const SP_MARKER = "<EXTREMELY_IMPORTANT>\nYou have superpowers.";
  if (NO_SUPERPOWERS.has(agent)) {
    const firstUser = (event.messages ?? []).find((m: any) => m?.role === "user");
    const parts: any[] = firstUser?.content ?? [];
    const kept = parts.filter((p) => !textOf(p).startsWith(SP_MARKER));
    let cut = 0;
    for (const p of kept) {
      if (typeof p === "object" && p) {
        const t = textOf(p);
        const i = t.indexOf(SP_MARKER);
        if (i > 0) {
          p.text = t.slice(0, i);
          cut++;
        }
      }
    }
    const removed = parts.length - kept.length;
    if (removed || cut) {
      firstUser.content = kept;
      log(`stripped superpowers bootstrap agent=${agent} parts=${removed} cut=${cut}`);
    }
  }
}

export default Plugin.define({
  id: "agent-inject-gate",
  async setup(ctx: any) {
    // context runs before every agent model call; compaction/generate are
    // no-op-safe for this handler so gated text never leaks via those paths.
    for (const kind of ["context", "compaction", "generate"]) {
      await ctx.session.hook(kind, (event: any) => strip(event));
    }
    log("loaded");
  },
});
