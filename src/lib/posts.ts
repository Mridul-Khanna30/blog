import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES } from '../site.config';
import { url } from './url';

export type Post = CollectionEntry<'blog'>;

/** URL slug for a post: "my-post/index" -> "my-post" */
export const slugOf = (post: Post) => post.id.replace(/\/index$/, '');
export const postUrl = (post: Post) => url(`/blog/${slugOf(post)}`);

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
export const categoryUrl = (name: string) => url(`/category/${categoryOf(name).slug}`);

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

/** Pastel pill colour + short label for a category (see --tag-* in global.css). */
const SHORT: Record<string, string> = { investing: 'Investing', pitches: 'Pitch', 'personal-finance': 'Money', notes: 'Notes' };
export const categoryTag = (name: string) => {
  const c = categoryOf(name);
  return { label: SHORT[c.slug] ?? c.name, color: `var(--tag-${c.slug})`, href: url(`/category/${c.slug}`) };
};

/** "24/11" style day/month, as used in post rows. */
export const dayMonth = (d: Date) =>
  `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;

/** Group posts by year, newest year first (posts are already sorted). */
export function byYear(posts: Post[]) {
  const map = new Map<number, Post[]>();
  for (const p of posts) {
    const y = p.data.date.getUTCFullYear();
    map.set(y, [...(map.get(y) ?? []), p]);
  }
  return [...map.entries()];
}
