import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export function createPost({ title, description = 'One sentence about what this post is about.', category, body }) {
  const slug = slugify(title);
  const dir = join('src', 'content', 'blog', slug);
  const file = join(dir, 'index.mdx');
  if (existsSync(dir)) {
    console.error(`A post already exists at ${dir}`);
    process.exit(1);
  }
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    file,
    `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
date: ${today()}
category: ${category}
draft: true
---

${body}`,
  );
  console.log(`\n✔ Created ${file}\n  It's a draft (only visible in npm run dev) until you set draft: false.`);
  return file;
}
