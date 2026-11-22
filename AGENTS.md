# Project instructions

Personal blog (Astro + MDX). Posts live in `src/content/blog/<post-name>/index.mdx`.
I write about finance, markets, mock portfolios, FRC stock competitions, AI/LLMs/ML/agentic AI,
mental models, metacognition, personal experiences, and raw brain dumps.

## Tagging posts

Apply these rules whenever drafting, editing, or tagging a post in `src/content/blog/`.

Select **1 to 3 tags** from the list below based on the post's main content and format. Only use
tags that genuinely fit; never force tags just to hit a count.

Tags are separate from `category:` (Investing | Stock pitches | Personal finance | Notes & ideas),
which stays as-is and is still required.

### Allowed tags

**Format & thinking**
- `brain-dump`: Short, raw, unpolished notes from a walk, commute, late-night rabbit hole, or quick stream-of-consciousness thoughts with no formal structure.
- `post-mortem`: Recaps or reviews of something that already happened (an earnings reaction, an IPO, a mock portfolio/FRC trade or drawdown, an AI workflow test), focusing on what I expected vs. what happened and what I learned.
- `prediction`: Forward-looking opinions, forecasts, or theses about markets, AI, tech, or future trends.
- `changed-my-mind`: Posts where I revisit an earlier opinion, thesis, or prediction and explain why my view shifted or what I got wrong.
- `quick-note`: Short, low-friction posts (a single chart, quote, observation, or open question) without a deep dive.

**Finance & markets**
- `frc`: Anything related to FRC stock competitions: performance, strategy, rules, trades, or adjustments.
- `mock-portfolio`: Updates, buys/adds/trims, theses, or reflections on my mock portfolios.
- `earnings`: Earnings reports, guidance, beats/misses, or how companies talk about topics like AI on earnings calls.
- `ipos`: IPO news, debuts, valuations, or market sentiment around new listings.
- `macro`: Broader market conditions, economic news, rates, inflation, or the overall market environment.
- `investing`: General investing posts: why and how to invest, my investing journey, accounts, compounding, and long-term approach.
- `value-investing`: Value investing ideas and its thinkers (Buffett, Graham, Munger, etc.): valuing businesses, margin of safety, price vs. value.

**AI & thinking**
- `agentic-ai`: Learning about AI agents, building or testing agent workflows, where agents help, and where they loop, fail, or feel over-engineered.
- `llms`: Large language models, prompting, model behavior, capabilities, or practical experiments with LLMs.
- `ml`: Machine learning concepts, algorithms, training/data ideas, or foundational ML topics I am learning.
- `mental-models`: Frameworks, decision-making models, and how I apply them to analyze problems or markets.
- `metacognition`: Thinking about how I think: biases, framing, blind spots, self-monitoring, or research findings on cognition and learning.

**Personal & learning**
- `learning-log`: Notes on what I am actively studying or practicing, what clicked, what confused me, and how I learn.
- `setup`: Changes to my tools, note-taking systems, research workflows, or personal operating setup.
- `rabbit-hole`: Random curiosities, personal experiences, life updates, or non-core topics I got pulled into.

### Output & editing rules

1. When editing an existing `.mdx` post or drafting a new one, update the frontmatter
   `tags: [...]` field using lowercase hyphenated tags, e.g. `tags: [post-mortem, frc]`.
2. In the response, return the chosen tags clearly (e.g. `Tags: tag-one, tag-two`) and briefly
   explain (1–2 short lines max) why each tag fits.
3. If none of the existing tags fit well, suggest a new lowercase hyphenated tag instead of
   stretching an inaccurate one. Don't add it to the post until I approve it; if approved, add it
   to the list above.
