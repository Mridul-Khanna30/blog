# Mridul Khanna: personal blog

A fast, dark-themed (Graphite & Amber) blog for writing about investing, stock pitches, personal
finance and ideas, with **charts**, **images**, **quotes**, a **Now** page, a **Bookshelf** and a
newsletter signup. Built with [Astro](https://astro.build).

## Everyday commands

Run these in this folder:

| Command | What it does |
| --- | --- |
| `npm run dev` | Live preview at http://localhost:4322 (refreshes as you type) |
| `npm run new "My post title"` | Creates a new draft post |
| `npm run pitch "Company name"` | Creates a stock pitch with all the sections laid out |
| `npm run now` | Adds today's "what I'm doing right now" update |
| `npm run now "Started a new job"` | Same, with the text filled in |
| `npm run build` | Builds the final site into `dist/` |

## Where things live

| To change… | Edit… |
| --- | --- |
| Name, intro, socials, newsletter | `src/site.config.ts` |
| Your photo | Save a square photo as `public/me.jpg` |
| About page | `src/pages/about.mdx` |
| Bookshelf | `src/content/bookshelf.yaml` |
| Posts | `src/content/blog/<post-name>/index.mdx` |
| Now updates | `src/content/now/` |
| Colours & fonts | `src/styles/global.css` (top of file) |

## Writing posts

Each post is a folder; put images right next to `index.mdx`. The top of a post:

```yaml
---
title: My post
description: One-sentence summary (shows in lists and link previews)
date: 2026-11-21
category: Investing   # Investing | Stock pitches | Personal finance | Notes & ideas
cover: ./cover.jpg    # optional
coverAlt: What the image shows
draft: true           # only visible in `npm run dev` until you set false
---
```

In posts you can use `<Chart>`, `<Stats>`, `<Quote>`, `<Callout>` and `<Figure>`. Open the
**Writing cheat sheet** post in `npm run dev` for copy-paste examples (it's a draft, never published).

## Newsletter

1. Make a free account at https://buttondown.com
2. Put your username in `src/site.config.ts` → `buttondownUsername: 'yourname'`
3. The "Coming soon" box becomes a working signup form.

## Publishing (free)

The site is hosted on **GitHub Pages** at https://mridul-khanna30.github.io/blog/.

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it
in about a minute. Check progress in the repo's **Actions** tab.

Because the site lives under `/blog/`, internal links in `.astro` files must use `url('/path')`
from `src/lib/url.ts`. Plain Markdown links in posts (`[x](/now)`) are fixed automatically.
