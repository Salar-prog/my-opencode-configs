// agent-inject-gate — strips plugin prompt injections for gated agents.
// Must load AFTER ponytail and superpowers (keep it last in the plugin array):
// it sees their transformed system/message state and cuts their blocks.
//
//  - standard-plan / standard-build: ponytail's system-prompt block is removed
//  - lite-plan / lite-build: superpowers' first-user-message bootstrap is removed
//
// Strips apply to the outgoing model request only; persisted history is
// untouched. Ponytail marker: "PONYTAIL MODE ACTIVE" (stable across levels).
// Superpowers marker: "EXTREMELY_IMPORTANT" (dedicated unshifted part).
import { Plugin } from "@opencode/plugin";

const NO_PONYTAIL = new Set(["standard-plan", "standard-build"]);
const NO_SUPERPOWERS = new Set(["lite-plan", "lite-build"]);

// shortcut: assumes each plugin's block is the tail of its container, so
// ponytail strip = cut at marker. If another plugin later appends system text
// after ponytail, switch to deleting the exact known block instead.

const textOf = (p: any): string => (typeof p === "string" ? p : p?.text ?? "");

async function strip(ctx: any, event: any) {
  const session = await ctx.session.get({ sessionID: event.sessionID });
  const agent: string = session?.agent ?? session?.agentID ?? "";

  if (NO_PONYTAIL.has(agent)) {
    for (const part of event.system ?? []) {
      const t = textOf(part);
      const i = t.indexOf("PONYTAIL MODE ACTIVE");
      if (i > 0 && part && typeof part === "object") {
        part.text = t.slice(0, i);
        console.log(`agent-inject-gate: stripped ponytail system block for ${agent}`);
      }
    }
  }

  if (NO_SUPERPOWERS.has(agent)) {
    const firstUser = (event.messages ?? []).find(
      (m: any) => m?.info?.role === "user" || m?.role === "user",
    );
    if (firstUser?.parts) {
      const kept = firstUser.parts.filter((p: any) => !textOf(p).includes("EXTREMELY_IMPORTANT"));
      if (kept.length !== firstUser.parts.length) {
        firstUser.parts = kept;
        console.log(`agent-inject-gate: stripped superpowers bootstrap for ${agent}`);
      }
    }
  }
}

export default Plugin.define({
  id: "agent-inject-gate",
  async setup(ctx: any) {
    // context runs before every agent model call; compaction/generate are
    // no-op-safe for this handler so gated text never leaks via those paths.
    for (const kind of ["context", "compaction", "generate"]) {
      await ctx.session.hook(kind, (event: any) => strip(ctx, event));
    }
    console.log("agent-inject-gate: loaded");
  },
});
