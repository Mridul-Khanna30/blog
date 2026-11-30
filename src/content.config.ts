import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './site.config';

const categoryNames = CATEGORIES.map((c) => c.name) as [string, ...string[]];

// Long-form posts: src/content/blog/<slug>/index.mdx (images sit next to the post)
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.enum(categoryNames).default('Notes & ideas'),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

// Short "what I'm doing right now" updates: src/content/now/YYYY-MM-DD.md
const now = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/now' }),
  schema: z.object({
    date: z.coerce.date(),
    location: z.string().optional(),
  }),
});

// Bookshelf: one list in src/content/bookshelf.yaml
const books = defineCollection({
  loader: file('src/content/bookshelf.yaml'),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(['reading', 'finished', 'next']).default('finished'),
    takeaway: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
    link: z.string().url().optional(),
  }),
});

// Prediction tracker: one list in src/content/predictions.yaml
const predictions = defineCollection({
  loader: file('src/content/predictions.yaml'),
  schema: z.object({
    claim: z.string(),
    made: z.coerce.date(),
    resolves: z.coerce.date().optional(),
    status: z.enum(['pending', 'right', 'wrong', 'partly']).default('pending'),
    post: z.string().optional(),
    note: z.string().optional(),
  }),
});

export const collections = { blog, now, books, predictions };
