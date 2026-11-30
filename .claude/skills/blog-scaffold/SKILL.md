---
name: blog-scaffold
description: Creates, formats, and tags Astro MDX blog posts and /now updates in src/content/blog/ using Mridul's frontmatter schema, master tag list, and custom MDX components. Use whenever starting, structuring, or tagging a post.
---

# Blog Post Scaffold & Tagging Rules

When creating or updating any post in `src/content/blog/<slug>/index.mdx`, follow these exact rules:

## 1. Frontmatter Schema
Always place valid YAML frontmatter at the top of `index.mdx`:
- title: "Post Title"
- description: "One-sentence summary for post lists and link previews."
- date: YYYY-MM-DD
- category: Pick ONE strictly from AGENTS.md (`Investing` | `Stock pitches` | `Personal finance` | `Notes & ideas`)
- tags: [tag-one, tag-two] (Pick 1 to 3 lowercase hyphenated tags strictly from the Master Tag List below)
- draft: true (ALWAYS true unless explicitly told to publish)
- featured: false (True only for cornerstone/intro posts)

## 2. Official Master Tag List (Never Invent New Tags)
Pick 1 to 3 tags that genuinely fit:
- Format: `brain-dump`, `post-mortem`, `prediction`, `changed-my-mind`, `quick-note`
- Finance: `investing`, `frc`, `mock-portfolio`, `earnings`, `ipos`, `macro`
- AI & Thinking: `agentic-ai`, `llms`, `ml`, `mental-models`, `metacognition`
- Personal: `reflection`, `learning-log`, `setup`, `rabbit-hole`

## 3. Auto-Structure by Post Type (Detect From the Topic)
- Quick Note / Brain Dump (100–350 words): Jump straight into the thought—no formal intro or conclusion. If unresolved, end with `* **Open question I'm sitting with:**`.
- Market / Earnings / Macro Reaction (300–600 words): Lead with the key takeaway, include 1 `<Chart/>` or stat row if numbers are mentioned, and add a `> **✦ Takeaway:**` callout box.
- FRC / Mock Portfolio Update (400–800 words): Use three short sections: *What Changed This Week* (Bought/Added, Trimmed/Sold, Held/Watchlist), *The Thesis & Risk Check*, and `> **✦ Looking back / Rule check:**`. Never reveal confidential FRC share counts or dollar amounts before Dec 31.
- Deep Dive / Personal Story / AI Build (700–1,500 words): Use clean `##` subheadings. Keep personal reflections (e.g., Queen's → Durham → TMU, confidence, mental models) story-driven without unnecessary charts; include workflow steps or code blocks for AI/setup posts.

## 4. Astro MDX Components
- Charts: `<Chart labels="{[...]}" series="{[...]}" title="..." type="line|bar|horizontal-bar|area|stacked-bar"/>`
- Callout boxes: Blockquotes starting with `> **✦ Title:**`
- Images: Save inside the post's own folder (`src/content/blog/<slug>/`) and reference via relative path (`./image.png`).
