// ✏️  Edit this file to make the site yours.
export const SITE = {
  name: 'Mridul Khanna',
  author: 'Mridul Khanna',
  // Big greeting on the home page
  greeting: "Hey, I'm Mridul.",
  tagline: 'Writing about businesses, money, and ideas worth thinking about.',
  intro:
    'First-year Business Management student at TMU who fell for value investing. I write about businesses, money, and ideas worth thinking about.',
  description:
    'A personal blog about value investing, stock pitches, personal finance, and ideas worth thinking about.',

  // Your photo: put a square image at public/me.jpg (or change the path).
  // If the file doesn't exist, your initials are shown instead.
  photo: '/me.jpg',
  initials: 'MK',

  // Newsletter: create a free account at https://buttondown.com and put your username here.
  // Leave it empty ('') and the signup box shows "coming soon".
  buttondownUsername: '',

  // Shown in the footer. Delete any you don't use.
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mridulkhanna30/' },
    { label: 'X / Twitter', href: 'https://x.com/MridulKhanna16' },
    { label: 'Email', href: 'mailto:mridulkhanna360@gmail.com' },
  ],
};

// The sections of the blog. Every post picks exactly one with `category:`.
export const CATEGORIES = [
  { name: 'Investing', slug: 'investing', blurb: 'How I think about investing, businesses and markets.' },
  { name: 'Stock pitches', slug: 'pitches', blurb: 'Deep dives on individual companies: business, valuation, risks, verdict.' },
  { name: 'Personal finance', slug: 'personal-finance', blurb: 'Saving, budgeting, accounts, and the money basics.' },
  { name: 'Notes & ideas', slug: 'notes', blurb: "Books, tools, ideas, and anything else I'm thinking about." },
] as const;

export type CategoryName = (typeof CATEGORIES)[number]['name'];
