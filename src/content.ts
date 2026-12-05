/** Portfolio content for Mohammad Hasseli / ENZO.DEV. */

export const brand = {
  name: 'ENZO.DEV',
  collection: 'Selected work',
  tagline: 'Independent web developer',
};

export const nav = ['About', 'Approach', 'Connect'];

export const hero = {
  headline: [[{t: 'Thoughtful', i: true}], [{t: 'Digital'}], [{t: 'Experiences.'}]],
  line: 'Mohammad Hasseli — independent web developer creating thoughtful digital experiences.',
};

export type Product = {
  id: string;
  index: string;
  eyebrow: string;
  name: [string, string];
  material: string;
  description: string;
  image: string;
  specs: [label: string, value: string][];
  href?: string;
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;
export const products: Product[] = [
  {
    id: 'web-development',
    index: '01',
    eyebrow: 'What I do',
    name: ['Web', 'Development'],
    material: 'Design-led websites and web experiences',
    description: 'I build considered, responsive websites that bring a clear idea to life through thoughtful design and smooth interactions.',
    image: media('earrings.webp'),
    href: 'https://mhasseli1987.github.io/enzo-dev/',
    specs: [
      ['Focus', 'Web experiences'],
      ['Approach', 'Detail-led'],
      ['Delivery', 'Responsive'],
    ],
  },
  {
    id: 'design-approach',
    index: '02',
    eyebrow: 'How I work',
    name: ['Design', 'Approach'],
    material: 'Clarity first. Craft in every detail.',
    description: 'From the first visual direction to the final interaction, I focus on coherence, usability and the small details that make a site feel complete.',
    image: media('pendant.webp'),
    href: 'https://github.com/mhasseli1987',
    specs: [
      ['Design', 'Intentional'],
      ['Experience', 'User-focused'],
      ['Motion', 'Purposeful'],
    ],
  },
  {
    id: 'portfolio-links',
    index: '03',
    eyebrow: 'Find me online',
    name: ['Let’s', 'Connect'],
    material: 'GitHub · LinkedIn · ENZO.DEV',
    description: 'Explore my work, find me on GitHub and LinkedIn, or visit my portfolio to see more of what I do.',
    image: media('ring.webp'),
    href: 'https://www.linkedin.com/in/mohammad-hasseli-59a624362/',
    specs: [
      ['Portfolio', 'ENZO.DEV'],
      ['Code', 'GitHub'],
      ['Profile', 'LinkedIn'],
    ],
  },
];

export const outro = {
  line1: 'Mohammad',
  line2: ['Hasseli', ' — ENZO.DEV'],
};

export const closing = {
  eyebrow: 'Selected work · ENZO.DEV',
  title: ['Mohammad', 'Hasseli'],
  body: 'I create thoughtful websites that pair a clear visual direction with responsive development and fluid, purposeful motion.',
  setNote: 'Explore my work',
};

export const footer = {
  columns: [
    ['Portfolio', ['ENZO.DEV']],
    ['Profiles', ['GitHub', 'LinkedIn']],
  ] as [string, string[]][],
  concept: 'Independent web development by Mohammad Hasseli.',
};

/** Maker credit — the person behind this build (ENZO.DEV). */
export const maker = {
  name: 'Mohammad Hasseli',
  brand: 'ENZO.DEV',
  site: 'https://mhasseli1987.github.io/enzo-dev/',
  github: 'https://github.com/mhasseli1987',
  linkedin: 'https://www.linkedin.com/in/mohammad-hasseli-59a624362/',
  email: 'mailto:mhasseli1987@gmail.com',
};

export const contactLinks: Record<string, string> = {
  GitHub: 'https://github.com/mhasseli1987',
  LinkedIn: 'https://www.linkedin.com/in/mohammad-hasseli-59a624362/',
  'ENZO.DEV': 'https://mhasseli1987.github.io/enzo-dev/',
  Email: maker.email,
};
