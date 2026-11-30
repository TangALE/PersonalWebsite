// Edit this file to change the text on the home page.

export const site = {
  title: 'Allen',
  description: '[Site description for search results]',
  photo: '/photo.svg', // replace with /photo.jpg after adding your photo to public/
  links: [
    { label: 'Email', href: 'mailto:you@example.com' },
    { label: 'CV', href: '/cv.pdf' },
    { label: 'GitHub', href: 'https://github.com/TangALE' },
    // { label: 'Google Scholar', href: 'https://scholar.google.com/...' },
  ],
};

// Short bio. Wrap key phrases in <b> to show them in the accent color.
export const bio = [
  "[Bio paragraph 1. Wrap key phrases in <b>bold</b> to show them in the accent color.]",
  "[Bio paragraph 2.]",
];

// Newest first. Keep each to one line.
export const news = [
  { date: '2026-11', text: '[News item]' },
];

export const areas = {
  mir: { name: 'Music information retrieval', short: 'MIR', blurb: '[One sentence on this area.]' },
  dmi: { name: 'Instrument design', short: 'DMI', blurb: '[One sentence on this area.]' },
  brain: { name: 'Music and the brain', short: 'Brain', blurb: '[One sentence on this area.]' },
} as const;

export type AreaKey = keyof typeof areas;
