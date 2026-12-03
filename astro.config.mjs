// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Production URL on Vercel (used for RSS + sitemap).
  site: 'https://blog-seven-lilac-43.vercel.app',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
});
