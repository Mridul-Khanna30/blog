import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES } from '../site.config';

export type Post = CollectionEntry<'blog'>;

/** URL slug for a post: "my-post/index" -> "my-post" */
export const slugOf = (post: Post) => post.id.replace(/\/index$/, '');
export const postUrl = (post: Post) => `/blog/${slugOf(post)}`;

/** Published posts, newest first. Drafts are visible only in `npm run dev`. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getNowUpdates() {
  const items = await getCollection('now');
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const categoryOf = (name: string) => CATEGORIES.find((c) => c.name === name) ?? CATEGORIES[3];
export const categoryUrl = (name: string) => `/category/${categoryOf(name).slug}`;

export function readingTime(body = '') {
  const words = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export const formatDate = (d: Date, style: 'long' | 'short' = 'long') =>
  d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
