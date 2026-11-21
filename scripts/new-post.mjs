// Usage: npm run new "My post title"
import { createPost } from './lib.mjs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: npm run new "My post title"');
  process.exit(1);
}

createPost({
  title,
  category: 'Notes & ideas',
  body: `Start writing here. Put images in this folder and use ![describe the image](./image.jpg).

When you're ready to publish, change \`draft: true\` to \`draft: false\`.
`,
});
console.log('  Tip: change `category:` to Investing, Stock pitches, Personal finance, or Notes & ideas.\n');
