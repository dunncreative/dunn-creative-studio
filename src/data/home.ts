// Home (v04 · 12): Freeman's pick A · Home v2c (home-v2c.html): v2 hero, the service list first, Selected work
// two per row, How to work with us, Who you work with, closing CTA. Headline settled: "Big-studio craft.
// Small-studio care." Edit copy here.
import { BUYER_LINE } from '../lib/site';
import type { BuyPanel, Cta, Hero } from '../lib/a';
import { AUDIT_FREE, FREE_AUDIT_LINE, TALK } from '../lib/site';
import { CLOSING_CTA } from './sprints';

export const homeHero: Hero = {
  eyebrow: 'Brand · Web & Digital · Content & Campaigns · Film & Motion',
  title: 'Big-studio craft.\n*Small-studio care.*',
  // Locked (Website Master Brief v06 §1): the short Home hero line. The full buyer sentence moves out of the hero.
  line: 'Brand, web and film for outdoor brands, filmmakers and founder-led businesses.',
  wideLine: true,
  // README hero mapping (proposed by Claude, Freeman can swap): dunncreative-website-hero-image-1.
  image: { src: '/images/heroes/home-hero-cd-book.webp', w: 1536, h: 1024, pos: 'center 40%' },
  ctas: [{ label: 'Let’s talk', href: TALK, style: 'light' }, { label: 'Get a free audit', href: AUDIT_FREE, style: 'light-o' }],
  height: 600,
};

/** "Work for" row under the hero: the live list ("Brands we've built work for"), as on the artboard. */
export const workFor = ['Teton Gravity Research', 'Brain Farm', 'GU Energy', 'Stio', 'Peace Park', 'Asymbol', 'Ironwood Homes'];

/** Selected work, two per row: the four case studies (slugs in src/data/workIndex.ts). */
export const homeWork = ['ironwood-homes', 'mountain-mind-project', 'jeremy-jones-deeper', 'asymbol'];

export const howToWork: BuyPanel = {
  eyebrow: 'How to work with us',
  title: 'Start small. Scale when it works.',
  side: BUYER_LINE,
  steps: [
    { k: '01', t: 'Audit', p: FREE_AUDIT_LINE },
    { k: '02', t: 'Sprint', p: 'Fixed scope, fixed date: brand, web, film or AI workflow.' },
    { k: '03', t: 'Retainer', p: 'The same senior eye on the work that follows, month to month.' },
  ],
  big: true,
  ctas: [{ label: 'See the sprints', href: '/sprints/', style: 'dark-o' }],
};

export const whoYouWorkWith = {
  // The portrait live on Home (public/v2/assets/chris-portrait.webp).
  img: { src: '/v2/assets/chris-portrait.webp', alt: 'Chris Dunn', w: 900, h: 900 },
  eyebrow: 'Who you work with',
  title: 'Every project is directed by Chris Dunn. AI does the *legwork.* People do the thinking.',
  body: '20+ years in creative direction, brand, web and content, most of it in action sports, film and lifestyle, where the work has to look as good as the footage.',
};

export const homeCta: Cta = {
  title: CLOSING_CTA,
  ctas: [{ label: 'Let’s talk', href: TALK, style: 'teal' }, { label: 'Get a free audit', href: AUDIT_FREE, style: 'dark-o' }],
};
