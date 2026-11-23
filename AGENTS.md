# Project instructions

Personal blog (Astro + MDX). Posts live in `src/content/blog/<post-name>/index.mdx`.
I write about finance, markets, mock portfolios, FRC stock competitions, AI/LLMs/ML/agentic AI,
mental models, metacognition, personal experiences, and raw brain dumps.

## Official blog tag rules

Apply these rules automatically whenever creating, drafting, editing, or tagging any post in
`src/content/blog/`.

- Pick **1 to 3 lowercase hyphenated tags** per post (`tags: [...]` in frontmatter). Only use tags
  that genuinely fit; never force tags just to hit a count.
- Use **only** tags from the list below. Never invent a new tag unless I explicitly approve it.
- Tags are separate from `category:` (Investing | Stock pitches | Personal finance | Notes & ideas),
  which stays as-is and is still required.

### Allowed tags

**Format & Thinking**
- `brain-dump`: Short, raw, unpolished notes from a walk, commute, or late-night rabbit hole with no formal structure.
- `post-mortem`: Reviews of something that already happened (earnings reaction, IPO, mock portfolio/FRC trade or drawdown, or AI workflow test)—what I expected vs. what happened.
- `prediction`: Forward-looking opinions, forecasts, or theses about markets, AI, tech, or future trends.
- `changed-my-mind`: Revisiting an earlier opinion, thesis, or prediction to explain why my view shifted or what I got wrong.
- `quick-note`: Short, low-friction posts (one chart, one quote, one observation, or an open question) without a deep dive.

**Finance & Markets**
- `investing`: General investing principles, compounding, long-term value investing, and foundational investing lessons.
- `frc`: FRC stock competitions—performance, strategy, rules, trades, or adjustments.
- `mock-portfolio`: Updates, buys/adds/trims, theses, or reflections on mock portfolios.
- `earnings`: Earnings reports, guidance, beats/misses, or how companies talk about AI on earnings calls.
- `ipos`: IPO news, debuts, valuations, or market sentiment around new listings.
- `macro`: Broader market conditions, economic news, central banks, rates, inflation, or market-wide swings.

**AI & Thinking**
- `agentic-ai`: Learning about AI agents, building/testing agent workflows, where agents help, and where they loop or feel over-engineered.
- `llms`: Large language models, prompting, model behavior, capabilities, or practical LLM experiments.
- `ml`: Machine learning concepts, algorithms, training/data ideas, or foundational ML topics.
- `mental-models`: Frameworks, decision-making models, and applying them to markets or life problems.
- `metacognition`: Thinking about how I think—biases, framing, blind spots, self-monitoring, or research on cognition and learning.

**Personal, Mindset & Learning**
- `reflection`: Personal life stories, experiences, mindset growth, confidence, and lessons learned from past transitions (e.g., Queen's → Durham College → TMU).
- `learning-log`: Notes on what I am actively studying or practicing, study habits, what clicked, and what confused me.
- `setup`: Changes to tools, note-taking systems, research workflows, or blog/agent setup.
- `rabbit-hole`: Random curiosities, obsessions, money habits, or non-core topics I got pulled into.

### Output & editing rules

1. When editing an existing `.mdx` post or drafting a new one, update the frontmatter
   `tags: [...]` field, e.g. `tags: [post-mortem, frc]`.
2. In the response, return the chosen tags clearly (e.g. `Tags: tag-one, tag-two`) and briefly
   explain (1–2 short lines max) why each tag fits.
3. If none of the allowed tags fit well, suggest a new lowercase hyphenated tag instead of
   stretching an inaccurate one. Don't add it to the post until I approve it; if approved, add it
   to the list above.
