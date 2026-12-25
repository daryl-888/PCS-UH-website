# UH Parallel Computing Society — Website

> **The future of computing is parallel.**

A production-ready Next.js site for the University of Houston Parallel Computing Society, styled as a futuristic GPU command center: ultra-dark green/black palette, glassmorphism HUD panels, a real-time Three.js GPU compute scene, terminal boot sequence, scanlines, and monospace system labels.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS** — full custom token system (see `tailwind.config.ts`)
- **Framer Motion** — scroll reveals, staggered hero, command-palette menu
- **Three.js + @react-three/fiber + drei** — the hero GPU cluster scene
- **Lucide React** — icons

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint
npm run typecheck
```

Requires Node 22 (see `.nvmrc`). The build downloads the site fonts from Google once and self-hosts them, so it needs internet access.

## Deployment

The site runs on **Azure App Service** (web app `uhpcs`, resource group `PCS`). Every push to `main` triggers `.github/workflows/main_uhpcs.yml`, which builds the app and deploys it. Pull requests run lint, typecheck and build through `.github/workflows/ci.yml`; they don't deploy.

How the deployed package is put together:

- `next.config.mjs` sets `output: "standalone"`, so `.next/standalone` contains only the files the server needs.
- `scripts/postbuild-standalone.mjs` copies `public/` and `.next/static` into it after every build.
- The workflow then replaces the generated `server.js` with the one in the repo root and restores the full `next/dist/compiled` folder, which the standalone trace leaves incomplete for that custom server.

### Environment variables

Set these in Azure Portal → `uhpcs` → **Settings → Environment variables**, and in `.env.local` for local development. Both are server-side only.

| Variable | Purpose |
| --- | --- |
| `CHAT_BACKEND_URL` | Chatbot server that `/api/chat` forwards to. Defaults to `https://chat.uh-pcs.org`. |
| `CHAT_SHARED_SECRET` | Sent to the chatbot as `X-PCS-Internal-Key`, if set. |

## What to do when you make changes

This is a living checklist, not just a one-time setup — read it before merging anything to `main`.

- **Routine content edits** (`data/*.ts`, copy, colors in `tailwind.config.ts`) — open a PR, wait for CI, then merge. Merging to `main` deploys automatically.

- **Replacing the GPU model** (`public/models/*.glb`) — the `/models/*` route is cached by browsers/CDN for a year as `immutable` (see `next.config.mjs`). If you swap the file's *contents* but keep the same filename, visitors with a cached copy won't see the update for up to a year. Always rename the file (e.g. add a version suffix) when replacing it, and update the `MODEL_URL` constant in `components/GpuModel.tsx` to match. If you add a new model, run it through `gltf-transform optimize` first (see below) — an uncompressed export can easily be 10x larger than it needs to be.

  ```bash
  npx @gltf-transform/cli optimize input.glb output.glb \
    --texture-compress webp --compress meshopt \
    --join false --flatten false --palette false --instance false --simplify false
  ```
  `--join`/`--flatten` are disabled to preserve node names that animations target (check `gltf-transform inspect` on the output — the `ANIMATIONS` table should still show the same channel count). Drop `--simplify false` if you're comfortable with the (default, near-lossless) mesh decimation.

- **Bumping the Node version** — update `.nvmrc`, `package.json#engines`, the version in `main_uhpcs.yml`, and the App Service runtime together.

- **Rolling back a bad deploy** — `git revert` the offending commit and push, or re-run an older successful deploy from the GitHub **Actions** tab.

- **Before merging anything that touches `next.config.mjs`, `server.js`, `package.json` scripts, or `scripts/postbuild-standalone.mjs`** — run `npm run build`, then `npm run start:standalone`, and check that `http://localhost:3000/` loads.

## Customize — everything lives in `data/`

| File | What to edit |
| --- | --- |
| `data/nav.ts` | Navigation, contact email, and social links. A link set to `null` stays hidden until you add a URL |
| `data/events.ts` | The semester schedule, used by both the calendar and the events list. Events move to "Past sessions" by date. Update `semester` (label and end date) along with them |
| `data/membership.ts` | Membership price and benefits |
| `data/officers.ts` | Real officer names, roles, majors, contact links |
| `data/projects.ts` | Project descriptions, repos, hover stats |
| `data/offerings.ts` | The "What We Offer" cards |
| `data/sponsors.ts` | Sponsorship benefits |
| `data/sponsorship.ts` | Sponsor stats, tiers, and giving steps |
| `data/cudaSnippets.ts` | Code lines/tokens shown in the landing page's scrolling code tickers |

Colors and fonts are defined once in `tailwind.config.ts` (`obsidian`, `gpu`, `mint`, `holo`, `uhred`, …). The UH red is intentionally used only as a ≤5% micro-accent (footer mark, error states).

### Sponsorship packet PDF

The "Request Sponsorship Packet" button at the top of `/sponsor` links to `public/sponsorship/PCS-Sponsorship_Packet.pdf`. To replace it with an updated packet, drop the new file in `public/sponsorship/` and update `SPONSORSHIP_PACKET_URL` in `data/sponsorship.ts` to match its filename (only needed if the filename itself changes — overwriting the same filename needs no code change).

## Membership sign-ups

Every "Become a Member" button opens the Google Form set as `MEMBERSHIP_FORM_URL` in `data/nav.ts`. The site itself stores no member data.

## Motion & accessibility

- `prefers-reduced-motion` is respected everywhere: the boot sequence is skipped, the 3D scene renders a static frame, CSS/Framer animations collapse to simple fades.
- The boot sequence runs on every page load/refresh and can be skipped with any key/click.
- Keyboard focus is visible site-wide; the mobile menu is a proper dialog that traps focus and closes on Escape.
- 3D particle counts and device pixel ratio scale down automatically on mobile.

## Project structure

```
app/            pages, layout, globals.css, sitemap/robots, api/chat proxy
components/     page sections plus shared primitives (PageHeader, SectionLabel,
                TerminalCard, ButtonLink, Tag, StatusBadge, Reveal)
data/           all editable content
lib/            hooks, event date logic, chat validation, cn()
scripts/        postbuild-standalone.mjs
server.js       entry point used by the Azure deploy
.github/        deploy (main) and CI (pull request) workflows
```
