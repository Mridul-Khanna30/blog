/**
 * Prefix a root-relative path with the site's base path.
 * The site is served from https://mridul-khanna30.github.io/blog/, so `/now` must become `/blog/now`.
 * Always write internal links as `url('/now')` instead of a bare `'/now'`.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => (path === '/' ? `${BASE}/` : `${BASE}${path}`);
