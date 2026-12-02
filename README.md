# darbord.fr

My personal site: research, projects, CV and, in time, posts.
Built with [Astro](https://astro.build) and published by GitHub Pages.

## Run it

Needs Node 22.12 or later.

```sh
npm install
npm run dev      # http://localhost:4321, reloads on save
npm run check    # type-checks pages and content
npm run build    # writes the static site to dist/
```

## Change the content

| What | Where |
| --- | --- |
| What I work on now | `src/data/work.ts` |
| Publications | `src/data/publications.ts` |
| Projects | `src/data/projects.ts`; `featured: true` puts one on the home page |
| Posts on other blogs | `src/data/writing.ts` |
| CV, in English and French | `src/data/cv.ts`; the PDFs are built in [cv](https://github.com/Gabriel-Darbord/cv) |
| Name, email, profiles, menu | `src/consts.ts` |
| Colours and fonts | `src/styles/global.css`, `astro.config.mjs` |

## Write a post

Add a Markdown file to `src/content/posts/`; its name is the URL
(`hello.md` → `/posts/hello/`).

```md
---
title: Carving tests from traces
description: One sentence for the list, the feed and link previews.
date: 2027-01-15
tags: [pharo, testing]
draft: true
---

Text, with code blocks in `st` for Pharo.
```

- `draft: true` shows the post in `npm run dev` only; remove it to publish.
- Optional: `updated` (a date), `cover` (an image path relative to the post)
  with `coverAlt`.
- New posts appear on the home page, in `/posts/` and in `/rss.xml`.

## Publish

Pushing to `main` builds and deploys the site (`.github/workflows/site.yml`).
In the repository settings, Pages takes its source from GitHub Actions, and the
custom domain is `darbord.fr`, verified for the GitHub account first.
