---
name: design-md
description: "Router + manager for 134 real-website design systems (Vercel, Stripe, Notion, Figma, Linear, Raycast, OpenAI, Claude, GitHub, Spotify, Tesla, …). Use when the user names a real site to look like ('make it look like Vercel', 'use the Stripe design system', 'apply Notion's DESIGN.md'), wants a specific company's/website's look-and-feel, or asks the design router to arbitrate between site-specific design systems and named aesthetic styles. This is the top-level design router: it picks the right target among the site DESIGN.md files, the named-style arsenal (awesome-design-skills), and the other design skills, then loads only the one DESIGN.md that governs the work."
license: See per-file attribution under references/
metadata:
  source: https://github.com/VoltAgent/awesome-design-md
  site-count: "134"
---

# Design MD — Site Design Systems + Design Router

134 site-specific `DESIGN.md` files extracted from real websites, plus a **high-level router** that decides which design skill to use for a given request. Each site folder holds one `DESIGN.md`: the site's colors, typography, spacing and component language as a contract you build against.

This skill does two jobs:
1. **Router** — given a design request, pick the one target that should govern the look.
2. **Manager** — load exactly one chosen site `DESIGN.md` and apply its tokens correctly.

## Router (top-level)

Match the request to **exactly one** target. Do not fan out across several.

| Signal in the request | Target | What to load |
|---|---|---|
| A **real site/company is named** — Vercel, Stripe, Notion, Figma, Linear, Raycast, OpenAI, Claude, GitHub, Spotify, Tesla, Airbnb, … (full list in the catalog below) | **This skill** | `references/<site>/DESIGN.md` |
| A **named aesthetic style** — brutalism, glassmorphism, bento, neumorphism, editorial, retro, neon, material, shadcn, … | `awesome-design-skills` | that style's `references/<style>/DESIGN.md` + `STYLE.md` |
| A **fresh generic UI**, no site and no style named | `frontend-design` | (its guidance) |
| **Slide / doc / landing artifact** to theme with a preset theme | `theme-factory` | (a preset theme) |
| **Static PNG/PDF art** (poster, visual, print) | `canvas-design` | (its design philosophy) |
| **Game UI / HUD** | `game-ui-ux`, `godot-ui-control`, `roblox-ui` | the engine-matched one |
| **Anthropic-branded** look specifically | `brand-guidelines` | (Anthropic brand tokens) |
| **Complex React / shadcn artifact** | `web-artifacts-builder` | (its stack guidance) |

**Tie-breaks**
- Both a **site** and a **named style** are given → the site `DESIGN.md` governs the look (colors, type, surfaces); borrow layout and craft judgement from `frontend-design`. Say so in one line.
- "Like Stripe" but the user really means "a clean fintech dashboard" with no brand → prefer the named site file; only drop to a generic style if they explicitly abandon the site reference.
- One target wins; load only it.

## Managing a site `DESIGN.md`

1. **Pick the site.** If the user named it, use that slug from the catalog. If they described it, map to the closest slug, name your choice in one line, and build.
2. **Load only the one file** `references/<site>/DESIGN.md`. Never load several site files at once.
3. **Read the shape.**
   - **124 files carry YAML frontmatter** (`version`, `name`, `description`, `colors:`, `typography:`, often `rounded:`/`spacing:`) followed by `## Overview`, `## Colors`, `## Typography`, `## Layout`. The frontmatter tokens are the contract — read those first.
   - **10 files are prose-only, no frontmatter** — `kraken, lamborghini, lovable, mastercard, runwayml, sanity, spotify, starbucks, tesla, theverge`. They open `# Design System Inspired by X` with numbered `## 1. Visual Theme & Atmosphere`, `## 2. Color Palette & Roles`, etc. Mine the hex values, font families and scale out of those sections the same way.
4. **Apply tokens as CSS custom properties** (or the target framework's theme tokens), not scattered literals. Let the file's open-ended parts (layout density, imagery, motion) be decided by the request; the file fixes color and type.
5. **Accessibility first.** Check text/background pairings against WCAG 2.2 AA. Where a token pairing fails contrast, adjust the pairing or the text color and say so.
6. **Fonts.** They are named families, usually Google Fonts. If the target can't load them, use the nearest system stack and say so in one line.
7. **Keep attribution.** Some files carry license or "not affiliated" banners (e.g. `palantir` getdesign.md license, `openai` third-party-analysis note, several `## Known Gaps` sections). Preserve those notices when you reproduce a design system's tokens into a deliverable; don't strip them.

## Cross-references
- Named aesthetic styles → `awesome-design-skills` (companion; it points back here for site-specific looks).
- Generic craft and layout → `frontend-design`.


## Catalog (134 sites)

Slug = the folder name under `references/` and the value you route on. The 10 prose-only sites are marked `§`.

| slug | site |
|---|---|
| 1win | 1win |
| airbnb | Airbnb |
| airtable | Airtable |
| algolia | Algolia |
| aljazeera | Al Jazeera |
| anthropic | Anthropic |
| apple | Apple |
| arc | Arc |
| basecamp | Basecamp |
| binance | Binance |
| bitbucket | Bitbucket |
| bmw | BMW |
| bmw-m | BMW M |
| bugatti | Bugatti |
| cal | Cal.com |
| character | Character.AI |
| chase | Chase |
| circleci | CircleCI |
| claude | Claude |
| clay | Clay |
| clickhouse | ClickHouse |
| cohere | Cohere |
| coinbase | Coinbase |
| composio | Composio |
| cursor | Cursor |
| databricks | Databricks |
| deepseek | DeepSeek |
| dell-1996 | Dell (1996) |
| deloitte | Deloitte |
| dji | DJI |
| docker | Docker |
| dribbble | Dribbble |
| elevenlabs | ElevenLabs |
| expo | Expo |
| ferrari | Ferrari |
| figma | Figma |
| framer | Framer |
| gamma | Gamma |
| gemini | Gemini |
| ghost | Ghost |
| gitbook | GitBook |
| github | GitHub |
| gitlab | GitLab |
| hashicorp | HashiCorp |
| hp | HP |
| huggingface | Hugging Face |
| ibm | IBM |
| intercom | Intercom |
| jenkins | Jenkins |
| jobright | Jobright |
| kraken § | Kraken |
| lamborghini § | Lamborghini |
| langchain | LangChain |
| linear.app | Linear |
| loom | Loom |
| lovable § | Lovable |
| mastercard § | Mastercard |
| mckinsey | McKinsey |
| mercury | Mercury |
| meta | Meta |
| midjourney | Midjourney |
| minimax | MiniMax |
| mintlify | Mintlify |
| miro | Miro |
| mistral.ai § | Mistral AI |
| mixpanel | Mixpanel |
| monday | monday.com |
| mongodb | MongoDB |
| mydealz | mydealz |
| nerdwallet | NerdWallet |
| netlify | Netlify |
| nike | Nike |
| nintendo-2001 | Nintendo.com (2001) |
| notion | Notion |
| nuxt | Nuxt |
| nvidia | NVIDIA |
| ollama | Ollama |
| openai | OpenAI |
| opencode.ai | OpenCode |
| oracle | Oracle |
| oura | Oura |
| palantir | Palantir |
| paypal | PayPal |
| perplexity | Perplexity |
| pinterest | Pinterest |
| planetscale | PlanetScale |
| playstation | PlayStation |
| posthog | PostHog |
| prisma | Prisma |
| ramp | Ramp |
| raycast | Raycast |
| renault | Renault |
| replicate | Replicate |
| replit | Replit |
| resend | Resend |
| retool | Retool |
| revolut | Revolut |
| runwayml § | Runway |
| sanity § | Sanity |
| sap | SAP |
| sentry | Sentry |
| shopify | Shopify |
| sketch | Sketch |
| slack | Slack |
| snowflake | Snowflake |
| spacex | SpaceX |
| spotify § | Spotify |
| squareup | Square |
| starbucks § | Starbucks |
| storybook | Storybook |
| stripe | Stripe |
| suno | Suno |
| supabase | Supabase |
| superhuman | Superhuman |
| svelte | Svelte |
| tailwindcss | Tailwind CSS |
| tesla § | Tesla |
| theverge § | The Verge |
| threads | Threads |
| todoist | Todoist |
| together.ai | Together AI |
| uber | Uber |
| v0 | v0 |
| vercel | Vercel |
| vite | Vite |
| vodafone | Vodafone |
| voltagent | VoltAgent |
| warp | Warp |
| webflow | Webflow |
| wired | Wired |
| wise | Wise |
| x.ai | xAI |
| ysl | Saint Laurent |
| zapier | Zapier |