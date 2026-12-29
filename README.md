# dkmullen.com (Next.js)

The personal site of Dennis Mullen, rebuilt in Next.js (App Router, TypeScript, no Tailwind). The original static HTML version lives in `~/Code/dkm`.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

No environment variables are required. Two optional overrides exist for pointing the app at other endpoints:

| Variable | Default | Used by |
| --- | --- | --- |
| `QUOTE_API_URL` | the existing quote endpoint | random quote on the home page |
| `CONTACT_API_URL` | the existing contact endpoint | contact form |

## Layout

```
content/writing/          articles as Markdown with frontmatter (title, tagline, date)
src/app/                  routes
  page.tsx                home: quote, writing list, Misc links
  writing/                index and [...slug] article pages
  books/ favorite-things/ other-favorites/ contact/
  rss.xml/route.ts        RSS feed built from the articles
  sitemap.ts robots.ts manifest.ts
  layout.tsx              shell, metadata, no-flash theme script
  globals.css             the ported stylesheet
src/components/           nav (with theme toggle), article list, random quote
src/data/                 books, music and other favorites as typed data
src/lib/                  content loader, Markdown rendering, config
src/fonts/                Roboto Mono Light (the only face the original used)
public/                   images, icons, resume PDF
```

## Writing an article

Add a Markdown file under `content/writing/<section>/<slug>.md`:

```markdown
---
title: "The Title"
tagline: "Optional one-line summary"
date: 2026-12-28
---

Body in Markdown.
```

The file's path becomes its URL (`/writing/<section>/<slug>`), so keep slugs stable. The writing index, sitemap and RSS feed are generated from the files, so there is nothing else to update.

## How the pieces run

- **Mostly static:** articles, books, favorites and the writing index are rendered at build time.
- **Per request:** the home page's random quote is fetched on the server for each visit and streamed in after the static shell.
- **Contact form:** a server action validates the submission and forwards it to the contact endpoint. The client never talks to the API directly.
- **Theme:** dark by default; the choice is stored in a `dkm-theme` cookie and applied before first paint.
- **Redirects:** old `*.html` URLs redirect to their new paths (see `next.config.ts`).
- **RSS:** the old `.html` URLs are kept as feed item IDs, so feed readers don't show existing posts as new.
