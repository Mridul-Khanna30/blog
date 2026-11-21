// Usage: npm run pitch "Costco"
// Creates a stock pitch post with the standard sections already laid out.
import { createPost } from './lib.mjs';

const company = process.argv.slice(2).join(' ').trim();
if (!company) {
  console.error('Usage: npm run pitch "Company name"');
  process.exit(1);
}

createPost({
  title: `Stock pitch: ${company}`,
  description: `Why I think ${company} is (or isn't) worth owning: the business, the valuation, and the risks.`,
  category: 'Stock pitches',
  body: `<Callout type="warning" title="Not financial advice">
  This is my personal analysis for learning purposes. Do your own research.
</Callout>

<Stats items={[
  { label: 'Ticker', value: 'XXXX' },
  { label: 'Share price', value: '$0', note: 'as of ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}' },
  { label: 'My fair value', value: '$0' },
  { label: 'Verdict', value: 'Buy / Hold / Pass' },
]} />

## TL;DR

Three sentences: what the company does, why it's interesting, and what you'd do.

## The business

What does ${company} sell, to whom, and how does it make money? Keep it simple enough
that a friend who doesn't invest would understand.

## Why it's a good business (the moat)

What protects it from competitors? Brand, network effects, switching costs, cost advantages, scale...

## The numbers

<Chart
  type="bar"
  title="Revenue by year"
  labels={['2021', '2022', '2023', '2024', '2025']}
  series={[{ name: 'Revenue', data: [0, 0, 0, 0, 0] }]}
  format="compact-currency"
  source="Company annual reports"
/>

What's the trend in revenue, margins, free cash flow and debt?

## Valuation

What's it worth, and how did you get there? (P/E vs. history and peers, a simple DCF, etc.)

| Metric | ${company} | Competitor | Market |
| --- | --- | --- | --- |
| P/E | | | |
| Revenue growth | | | |
| Operating margin | | | |

## Risks

What could make you wrong? List the 2–4 biggest ones honestly.

## Verdict

<Quote by="Warren Buffett">
  It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price.
</Quote>

Your final call and what would change your mind.
`,
});
console.log('  Fill in the sections, then set draft: false to publish.\n');
