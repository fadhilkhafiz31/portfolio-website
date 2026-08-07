# Portfolio — Muhammad Fadhil

Astro static site. Deploys to Vercel with zero config.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

You need Node 18.20+ / 20.3+ / 22+.

## Where the content lives

All text is in `src/data/` — you edit these, not the page markup:

| File | What's in it |
|---|---|
| `site.ts` | Name, contact links, intro paragraphs, `SHOW_WRITING` toggle |
| `featured.ts` | SecureBank — the hero project section |
| `credentials.ts` | Certifications, CTF results, education, skills |
| `experience.ts` | i-City internship |
| `projects.ts` | SmartStockAI, Nmap scanner |

Blog posts are markdown files in `src/content/writing/`.

## Your photo

The sidebar currently shows an "MF" placeholder. To use a real photo, drop a
square image at `public/avatar.jpg` and change `avatar` in `src/data/site.ts`
to `/avatar.jpg`. Around 400x400 is plenty.

## Layout

Fixed sidebar on screens 1000px and wider. Below that the sidebar becomes a
compact header with the avatar, name and nav in a row, and the content runs
full width underneath. Both are real layouts, so there is no need for a
"looks better on a bigger screen" notice.

Dark by default. The toggle sits at the bottom of the sidebar (top right on
mobile) and remembers the choice in localStorage. First-time visitors get
whatever their OS prefers.

## Writing

`/writing` is a breadcrumb, a row of category filter pills, and a compact
`date · title · tags` list. Post pages carry the same breadcrumb and chips.

Frontmatter (copy `_template.md`):

```yaml
title: "..."
description: "..."       # used as the meta description on the post page
date: 2026-08-01
category: "research"     # notes | research | writeups | general
tags: ["splunk", "htb"]  # free-form chips, not filterable
draft: true
```

`category` drives the filter pills; `tags` are just labels. The pill row is
derived from the posts that exist, so a category with nothing in it never
renders a pill — and the whole row is hidden until you have posts in at least
two categories. Filtering is a few lines of vanilla JS, no framework.

**Drafts render in `npm run dev`** (marked with a grey `draft` chip) so you can
preview before publishing, and are excluded from `npm run build`. If a schema
or frontmatter change doesn't show up, stop and restart the dev server — the
content layer caches parsed entries in `.astro/` and a long-running server can
serve stale data.

### Turning it on

The section is built and routable but hidden — no nav link, no homepage
section. That's deliberate: an empty blog looks abandoned.

1. Write 2–3 real posts in `src/content/writing/`.
2. Set `draft: false` on each.
3. Flip `SHOW_WRITING = true` in `src/data/site.ts`.

Post ideas already sitting in your notes: the MEMOIR #5 PowerShell UAC bypass
from MCMC 2025, and the token-replay detection from SecureBank.

## Deploying

**Vercel:** push to GitHub, import the repo at vercel.com. Framework preset
auto-detects as Astro. Nothing to configure.

**Custom domain later:** buy from Namecheap/GoDaddy, add it in Vercel's project
settings, then update `site:` in `astro.config.mjs` so canonical URLs and the
sitemap point at the real domain.

## Rules this site is held to

Carried over from `Resume Honest Framing Rules` in your vault:

- No claim goes on this site that you can't defend in an interview follow-up.
- **i-City work stays at the architecture-pattern level.** No hostnames, repo
  paths, branch names, commit hashes, or internal URLs. Confirm with your
  employer before publishing anything more specific than what's currently in
  `experience.ts`.
- The internship is framed as software engineering and QA, not security —
  because that's what it is.

## TODO

- [ ] Verification links for Introduction to OSINT and Introduction to IAM
      (`credentials.ts` — currently `url: null`, renders without a Verify link)
- [ ] Buy domain, update `astro.config.mjs`
- [ ] Write 2–3 posts, then flip `SHOW_WRITING`
- [ ] Optional: add a `public/og.png` (1200×630) for link previews
