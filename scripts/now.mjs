// Usage:
//   npm run now                          -> creates today's file with a template to fill in
//   npm run now "Just started a new job" -> creates it with that text
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { today } from './lib.mjs';

const text = process.argv.slice(2).join(' ').trim();
const dir = join('src', 'content', 'now');
const file = join(dir, `${today()}.md`);
mkdirSync(dir, { recursive: true });

if (existsSync(file)) {
  console.error(`Today's update already exists: ${file}. Just edit it.`);
  process.exit(1);
}

const body =
  text ||
  `- 🛠️ **Building** ...
- 📚 **Reading** ...
- 🎯 **Focused on** ...`;

writeFileSync(file, `---\ndate: ${today()}\n# location: Somewhere\n---\n\n${body}\n`);
console.log(`\n✔ Created ${file}\n  It now shows on your home page and /now.\n`);
