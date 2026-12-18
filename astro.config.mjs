// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Hosted on GitHub Pages as a project site: https://mridul-khanna30.github.io/blog/
// Internal links in components use `url()` from src/lib/url.ts; links inside MDX go through src/components/Link.astro.
const base = '/blog';

export default defineConfig({
  site: 'https://mridul-khanna30.github.io',
  base,
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
});
