// Work index (v04 · 12): Freeman's pick A · Work v3 (work-v4.html): six projects, two per row, filter chips and
// the big closing CTA. Four case studies (pages from src/data/caseStudies.ts, kept exactly as live) plus Peace Park
// and GU Energy, which use their existing images and have no case study pages. The "More work" strip is retired.
// Card lines are the live Work page lines.
import type { Btn, Cta, Hero, HeroImage, Step, WorkItem } from '../lib/a';
import { AUDIT_FREE, FREE_AUDIT_LINE, TALK } from '../lib/site';
import { CLOSING_CTA } from './sprints';

export interface WorkEntry extends WorkItem { homeLabel?: string }

export const work: WorkEntry[] = [
  {
    slug: 'ironwood-homes', title: 'Ironwood Homes', label: 'Ironwood Homes · Brand Identity', homeLabel: 'Brand identity', href: '/work/ironwood-homes/',
    line: 'Brand identity for a custom home builder serving Star Valley, Wyoming.',
    img: { src: '/work/ironwood-homes/mockup-iron-letters-wall.webp', alt: 'Ironwood Homes stacked logo in hammered iron letters on a weathered wood wall', w: 1280, h: 960 },
    ai: 'AI-directed mockup', areas: ['brand-identity'],
  },
  {
    slug: 'mountain-mind-project', title: 'Mountain Mind Project', label: 'Mountain Mind Project · Web & Digital', homeLabel: 'Web & Digital', href: '/work/mountain-mind-project/',
    line: 'A full redesign for a mindfulness training company, with our own photography.',
    img: { src: '/work/mountain-mind-project/mountain-mind-project-web-thumb.webp', alt: 'Mountain Mind Project home page on a laptop, in front of mountains and pines', w: 1600, h: 924 },
    areas: ['web-digital'],
  },
  {
    slug: 'jeremy-jones-deeper', title: 'Jeremy Jones’ Deeper', label: 'Teton Gravity Research · Film & Motion', homeLabel: 'Film & Motion', href: '/work/jeremy-jones-deeper/',
    line: 'Packaging, poster, ads and DVD menu for TGR’s snowboard film Deeper.',
    img: { src: '/v2/assets/work/jeremy-jones-deeper-1.webp', alt: 'Deeper key art: the film title over a black-and-white mountain face', w: 1400, h: 1054, fit: 'contain', dark: true },
    areas: ['film-motion'],
  },
  {
    slug: 'asymbol', title: 'Asymbol', label: 'Asymbol · Content & Campaigns', homeLabel: 'Content & Campaigns', href: '/work/asymbol/',
    line: 'Ads, email, social and a binding launch with Union and Bryan Iguchi.',
    img: { src: '/work/asymbol/asymbol-x-union-thumb.webp', alt: 'Asymbol × Union 2014/15 limited-edition binding, designed by Bryan Iguchi', w: 1600, h: 1010 },
    areas: ['content-campaigns'],
  },
  {
    slug: 'peace-park', title: 'Peace Park', label: 'Peace Park · Web & Digital',
    img: { src: '/work/peace-park/screen-home-485.png', alt: 'Peace Park website home page on a phone', w: 485, h: 844, pos: 'top' },
    areas: ['web-digital'],
  },
  {
    slug: 'gu-energy', title: 'GU Energy', label: 'GU Energy · Content & Campaigns',
    img: { src: '/work/gu-energy/gu-international-energy-drink-mix-social-ad-600x400-bike-01.webp', alt: 'GU Energy Drink Mix social ad with a cyclist', w: 600, h: 400 },
    areas: ['content-campaigns'],
  },
];

export const workHero: Hero = {
  eyebrow: 'Work · 6 projects',
  title: 'Work that *holds up.*',
  // Freeman, 6 Dec (Decision 'Work page hero: new description copy'): exact text, no comma before 'and film'.
  line: 'Selected brand systems, websites, campaigns and film for founder-led businesses. Built to last, and to grow with them.',
  // README hero mapping (proposed by Claude, Freeman can swap): Dunn-Creative-Graphics-Armor-009-Wide.
  image: { src: '/images/heroes/work-hero-cd-armor.webp', w: 1536, h: 1024, pos: 'center 40%' },
  ctas: [{ label: 'Start a project', href: TALK, style: 'light' }, { label: 'Get a free audit', href: AUDIT_FREE, style: 'light-o' }],
  height: 560,
};

/** Filter chips: service areas (slugs from src/data/areas.ts) that have work on the page. */
export const workFilters = ['brand-identity', 'web-digital', 'content-campaigns', 'film-motion'];

export const workCta: { cta: Cta; image: HeroImage; steps: Step[] } = {
  cta: {
    eyebrow: 'Next project',
    title: CLOSING_CTA,
    lead: 'Brand, web, film and AI under one creative director. Tell us what you’re building, and we’ll come back with a plan.',
    ctas: [{ label: 'Start a project', href: TALK, style: 'teal' } as Btn, { label: 'Get a free audit', href: AUDIT_FREE, style: 'light-o' } as Btn],
  },
  // As on the artboard: Freeman's galaxy image, framed differently from the Sprints hero (center 30% vs 95%).
  image: { src: '/images/sprints-hero-galaxy.webp', w: 1152, h: 768, pos: 'center 30%' },
  steps: [
    { k: '01', t: 'Free audit', p: FREE_AUDIT_LINE },
    { k: '02', t: 'Sprint', p: 'Fixed scope, fixed date, senior work. Brand, web, film or AI workflow.' },
    { k: '03', t: 'Retainer', p: 'The same team, month to month, once the foundation is in.' },
  ],
};
