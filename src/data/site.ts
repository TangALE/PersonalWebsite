// Edit this file to change the text on the home page.

export const site = {
  title: 'Allen',
  description: 'Music information retrieval, instrument design, and music and the brain.',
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
  "I'm interested in how people make and hear music, and how computers can help with both. My work so far is in <b>music information retrieval</b> and <b>digital musical instrument design</b>. Next, I want to study <b>music and the brain</b>.",
  "I'm applying to graduate programs. Outside research I play jazz and compete in Overwatch.",
];

// Newest first. Keep each to one line.
export const news = [
  { date: '2026-11', text: 'Started this site and a reading log on music cognition.' },
];

export const areas = {
  mir: { name: 'Music information retrieval', short: 'MIR', blurb: 'Analyzing audio for harmony, rhythm and structure, especially in improvised music.' },
  dmi: { name: 'Instrument design', short: 'DMI', blurb: 'Building controllers that feel expressive to play, and studying how players learn them.' },
  brain: { name: 'Music and the brain', short: 'Brain', blurb: 'How listening and improvising show up in EEG and other neural signals.' },
} as const;

export type AreaKey = keyof typeof areas;
