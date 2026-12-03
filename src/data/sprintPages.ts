// Web Sprint and Pitch Deck Sprint detail pages (Freeman, 3 Dec chat: "build the Sprint pages for Web Sprint and
// Pitch Deck Sprint, consistent with the live Brand Sprint"). Same template and section order as the Brand Sprint.
// Locked from Website Master Brief v06: names, lengths and card lines (§4), the price line, the Web & Digital platform
// line (§3), Chris Dunn directs every sprint, ownership on every sprint, '30 days of fixes' on the AI Workflow Sprint
// only (Decision #69 = B), no booking card, type-only heroes (§2).
// DRAFT (3 Dec, for Freeman's review): the day plans, the card lists, the fit lists, add-ons and FAQ wording below.
// No prices, numbers, clients or results are added.
import type { Btn, Cta, Hero, HeroImage, Step } from '../lib/a';
import { CLOSING_CTA, PRICE_LINE, startHref } from './sprints';

type HeroIn = Omit<Hero, 'image'> & { image?: HeroImage };
const auditBtn = (style: Btn['style']): Btn => ({ label: 'Get a free audit', href: `${startHref('audit')}#form`, style });

export const WEB_SPRINT = '/sprints/web-sprint/';
export const DECK_SPRINT = '/sprints/pitch-deck-sprint/';

export interface SprintPage {
  title: string;
  description: string;
  hero: HeroIn;
  facts: [string, string][];
  parts: { eyebrow: string; title: string; side: string; cards: { name: string; intro: string; items: string[]; dark?: boolean }[] };
  menu?: { eyebrow: string; title: string; side: string; items: [string, string][] };
  runs: { eyebrow: string; title: string; side: string; length: number; decisionDays: number[]; cap: string; days: Step[] };
  /** Area whose 'Selected work' feature shows on the page (real client work only). */
  featureArea?: string;
  fit: { eyebrow: string; title: string; side: string; good: string[]; not: string[] };
  yours: { eyebrow: string; title: string; steps: Step[]; addonsTitle: string; addons: string[]; addonsNote: string };
  faq: { q: string; a: string }[];
  others: { eyebrow: string; title: string; side: string; slugs: string[]; lines?: Record<string, string> };
  cta: Cta;
}

const ownedLine = (what: string): Step[] => [
  { k: '', t: 'In your name', p: what },
  { k: '', t: 'Recorded walkthrough', p: 'Every handover comes with a video of how to run it.' },
];

// ---------- Web Sprint (v06 §4 row 03; §3 Web & Digital) ----------
const startWeb: Btn = { label: 'Start a sprint', href: startHref('web'), style: 'teal' };
export const webSprint: SprintPage = {
  title: 'Web Sprint · Sprints · Dunn Creative',
  description: 'A Web Sprint from Dunn Creative: a landing page in two weeks or up to five pages in four, live on your domain.',
  hero: {
    eyebrow: 'Sprints · 03 · Web Sprint',
    title: 'Live on your domain in four *weeks.*',
    line: 'A landing page in two weeks or up to five pages in four, live on your domain.',
    ctas: [startWeb, { label: 'See what’s included', href: '#included', style: 'ink-o' }],
    height: 460,
    small: true,
  },
  facts: [
    ['Timeline', '2 or 4 weeks'],
    ['Live calls', 'One hour or less each'],
    ['Best for', 'Launches, relaunches and campaigns'],
    ['Price', PRICE_LINE],
  ],
  parts: {
    eyebrow: 'What you walk away with',
    title: 'Two sizes. One *method.*',
    side: 'Pick the size at kickoff. Both are designed, built and launched by the same team.',
    cards: [
      { name: 'Landing page', intro: 'Two weeks. One page with one job.', items: ['One page, desktop and mobile', 'Copy edited for the page’s goal', 'Form or signup, tested', 'Titles, descriptions and sitemap', 'Live on your domain'] },
      { name: 'Up to five pages', intro: 'Four weeks. A small site, built to grow.', items: ['Up to five pages, desktop and mobile', 'Navigation and page templates', 'Forms, tested end to end', 'SEO and AEO basics', 'Live on your domain'] },
      { name: 'Handover', intro: 'Everything your team needs to run it.', items: ['Site, domain and hosting in your name', 'Design file and source', 'How to edit, on video', 'Launch checklist'], dark: true },
    ],
  },
  menu: {
    eyebrow: 'Built on',
    title: 'Whatever your team can *run.*',
    side: 'Built on Webflow, Astro or Shopify, whichever your team can run. We recommend one on the first call.',
    items: [
      ['Webflow', 'Edit pages yourself, visually'],
      ['Astro', 'Fast, static and cheap to host'],
      ['Shopify', 'When you sell online'],
    ],
  },
  runs: {
    eyebrow: 'How it runs',
    title: 'Four weeks, start to *launch.*',
    side: 'The five-page plan. A landing page runs the same steps in ten days. Decisions happen on live calls.',
    length: 20,
    decisionDays: [1, 5, 10, 15, 20],
    cap: 'Working days, five-page site. Decision days in black.',
    days: [
      { k: 'Day 1', t: 'Kickoff', p: 'Your questionnaire answers become the brief. We agree the pages and the platform.' },
      { k: 'Day 5', t: 'Structure and look', p: 'Sitemap and the home page design, shown live.' },
      { k: 'Day 10', t: 'Every page designed', p: 'Desktop and mobile, adjusted live on the call.' },
      { k: 'Day 15', t: 'Build review', p: 'The working site on a preview link. Content goes in.' },
      { k: 'Day 20', t: 'Launch', p: 'Live on your domain, walked through and in your name.' },
    ],
  },
  featureArea: 'web-digital',
  fit: {
    eyebrow: 'Is it right for you?',
    title: 'A clear goal, a fast *site.*',
    side: 'A sprint works when the content and the decisions are ready. If they aren’t, start with an Audit.',
    good: ['You have a launch, campaign or relaunch with a date', 'Your brand is set, or a Brand Sprint comes first', 'The people who decide can join a one-hour call', 'You want a site your team can update'],
    not: ['You need a large site or a custom web app', 'Nobody owns the content yet', 'Every page needs a committee’s sign-off', 'You need complex integrations on day one'],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'One fixed price. No *surprises.*',
    steps: ownedLine('Domain, hosting, code and design files are yours from day one.'),
    addonsTitle: 'Add-ons, agreed before kickoff',
    addons: ['Copywriting for every page', 'Photography direction', 'E-commerce setup', 'Extra pages', 'Care and updates after launch'],
    addonsNote: 'Add-ons are quoted on the same call as the sprint, and agreed before kickoff.',
  },
  faq: [
    { q: 'What does a Web Sprint cost?', a: `${PRICE_LINE} One price covers the size you choose. Add-ons are quoted the same way, before kickoff.` },
    { q: 'Which size do we need?', a: 'One page with one job: the landing page. A small site: up to five pages. Bigger than that, start with the Audit and we’ll quote a larger build.' },
    { q: 'Which platform will you use?', a: 'Webflow, Astro or Shopify, whichever your team can run. We recommend one on the first call.' },
    { q: 'Do you write the copy?', a: 'We edit your copy to fit each page. Full copywriting is an add-on, agreed before kickoff.' },
    { q: 'Do we own everything?', a: 'Yes. Domain, hosting, code and design files are in your name from day one.' },
    { q: 'What happens after launch?', a: 'You can run the site yourself. Care and updates can follow, ordered as you need them.' },
  ],
  others: {
    eyebrow: 'Other sprints',
    title: 'Same model, different *job.*',
    side: 'Fixed scope, fixed dates, one price, every time.',
    slugs: ['brand-sprint', 'pitch-deck-sprint', 'creative-retainer'],
    lines: { 'creative-retainer': 'After launch, keep the same team: one request at a time, the same senior eye.' },
  },
  cta: {
    eyebrow: 'Start a Web Sprint',
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit, confirm the size and agree your start week.',
    ctas: [startWeb, auditBtn('dark-o')],
  },
};

// ---------- Pitch Deck Sprint (v06 §1 and §4 row 04, line locked) ----------
const startDeck: Btn = { label: 'Start a sprint', href: startHref('deck'), style: 'teal' };
export const deckSprint: SprintPage = {
  title: 'Pitch Deck Sprint · Sprints · Dunn Creative',
  description: 'A Pitch Deck Sprint from Dunn Creative: a clear, senior pitch deck built for the conversation you’re having next, in one week.',
  hero: {
    eyebrow: 'Sprints · 04 · Pitch Deck Sprint',
    title: 'A pitch deck in one *week.*',
    line: 'A clear, senior pitch deck built for the conversation you’re having next.',
    ctas: [startDeck, { label: 'See what’s included', href: '#included', style: 'ink-o' }],
    height: 460,
    small: true,
  },
  facts: [
    ['Timeline', '5 working days'],
    ['Live calls', 'One hour or less each'],
    ['Best for', 'Raises, sales and partner pitches'],
    ['Price', PRICE_LINE],
  ],
  parts: {
    eyebrow: 'What you walk away with',
    title: 'Story first, then *slides.*',
    side: 'The same three parts every time. The story changes with the room you’re walking into.',
    cards: [
      { name: 'The story', intro: 'What the deck has to say, in order.', items: ['Outline from your brief and current deck', 'One headline per slide', 'Copy edited to fit each slide'] },
      { name: 'The deck', intro: 'Designed in your brand, built to be presented.', items: ['Every slide designed', 'Charts and diagrams redrawn', 'Images chosen or directed', 'Speaker notes'] },
      { name: 'Handover', intro: 'Ready to send, present and reuse.', items: ['Editable file in the software you present from', 'PDF for sending', 'Master slides for the next deck', 'Recorded walkthrough'], dark: true },
    ],
  },
  menu: {
    eyebrow: 'Built for one conversation',
    title: 'Name the *room.*',
    side: 'Built around the meeting it’s for, in the software you present from. Both agreed at kickoff.',
    items: [
      ['Investor pitch', 'For a raise'],
      ['Sales deck', 'For the client you want'],
      ['Partner or sponsor', 'For the deal on the table'],
      ['Google Slides', 'Edit and share in the browser'],
      ['Keynote', 'For presenting on a Mac'],
      ['PowerPoint', 'For teams on Microsoft'],
    ],
  },
  runs: {
    eyebrow: 'How it runs',
    title: 'Five days, start to *finish.*',
    side: 'A short questionnaire and your current deck before day 1. Decisions happen on live calls.',
    length: 5,
    decisionDays: [1, 3, 5],
    cap: 'Working days. Decision days in black.',
    days: [
      { k: 'Day 1', t: 'Kickoff', p: 'Your brief and current deck become the outline. We agree the story.' },
      { k: 'Day 3', t: 'Full draft', p: 'Every slide in design, walked through live.' },
      { k: 'Day 5', t: 'Handover', p: 'Final deck, PDF and masters, in your name.' },
    ],
  },
  fit: {
    eyebrow: 'Is it right for you?',
    title: 'A settled story, a sharp *deck.*',
    side: 'One week works when the story and the numbers are settled. If they aren’t, we’ll say so on the first call.',
    good: ['You have a raise, pitch or meeting with a date', 'Your numbers and facts are settled', 'One person can approve the deck', 'You want masters you can reuse'],
    not: ['You need the business plan or model written', 'The story is still changing week to week', 'Every slide needs a committee’s sign-off', 'You need a brand first: start with a Brand Sprint'],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'One fixed price. No *surprises.*',
    steps: ownedLine('Editable files, masters and images are yours at handover.'),
    addonsTitle: 'Add-ons, agreed before kickoff',
    addons: ['One-page leave-behind', 'A second version for another audience', 'Motion version for screens', 'Photography direction'],
    addonsNote: 'Add-ons are quoted on the same call as the sprint, and agreed before kickoff.',
  },
  faq: [
    { q: 'What does a Pitch Deck Sprint cost?', a: `${PRICE_LINE} One price covers everything on this page. Add-ons are quoted the same way, before kickoff.` },
    { q: 'Is one week really enough?', a: 'Yes, when the story and the numbers are settled. You decide on live calls, and nothing sits waiting for feedback.' },
    { q: 'Do you write the story?', a: 'We shape the outline and the headline on every slide with you. The numbers and facts come from you.' },
    { q: 'Which software do you use?', a: 'Google Slides, Keynote or PowerPoint, whichever you present from.' },
    { q: 'Do we own everything?', a: 'Yes. Editable files, masters and images are yours at handover.' },
    { q: 'What if we don’t have a brand yet?', a: 'Start with a Brand Sprint. The deck can follow on the new identity, and we agree the timing on the same call.' },
  ],
  others: {
    eyebrow: 'Other sprints',
    title: 'Same model, different *job.*',
    side: 'Fixed scope, fixed dates, one price, every time.',
    slugs: ['brand-sprint', 'web-sprint', 'creative-retainer'],
    lines: { 'creative-retainer': 'After the pitch, keep the same team: one request at a time, the same senior eye.' },
  },
  cta: {
    eyebrow: 'Start a Pitch Deck Sprint',
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit, confirm the deck and agree your start week.',
    ctas: [startDeck, auditBtn('dark-o')],
  },
};
