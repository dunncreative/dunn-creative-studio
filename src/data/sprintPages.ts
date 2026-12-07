// Sprint detail pages: Web Sprint, Pitch Deck Sprint, Audit, Film Campaign Sprint, Creative Retainer (Freeman, 3 Dec
// chat: a page for every sprint, consistent with the live Brand Sprint). Same template and section order.
// Locked from Website Master Brief v06: names, lengths and card lines (§4), the price line, FREE_AUDIT_LINE, the Web &
// Digital platform line (§3), Chris Dunn directs every sprint, ownership on every sprint, no booking card, type-only
// heroes (§2). '30 days of fixes': the AI Workflow Sprint (v06) and the Pitch Deck Sprint (Freeman, 3 Dec) only;
// Decision #69 = B for the rest. Retainer: no turnaround or minimum term (unconfirmed, v06 §4).
// DRAFT (3 Dec, for Freeman's review): hero headlines except the Pitch Deck's, day plans, card lists, fit lists,
// add-ons and FAQ wording, except the lines marked as Freeman's. No prices, numbers, clients or results are added.
import type { Btn, Cta, Hero, HeroImage, Step } from '../lib/a';
import type { Meta } from '../components/a/SprintExtras.astro';
import { CLOSING_CTA, PRICE_LINE, startHref } from './sprints';
import { FREE_AUDIT_LINE, AUDIT_FREE, FROM_PRICE } from '../lib/site';

type HeroIn = Omit<Hero, 'image'> & { image?: HeroImage };
const auditBtn = (style: Btn['style']): Btn => ({ label: 'Get a free audit', href: `${startHref('audit')}#form`, style });
/** Start links land on the form itself (QA #76). */
const go = (k: Parameters<typeof startHref>[0]) => `${startHref(k)}#form`;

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
  /** Trust line, who it's for, audit link and one real proof link under the hero (6 Dec list). */
  meta?: Meta;
}

const ownedLine = (what: string): Step[] => [
  { k: '', t: 'In your name', p: what },
  { k: '', t: 'Recorded walkthrough', p: 'Every handover comes with a video of how to run it.' },
];

// ---------- Web Sprint (v06 §4 row 03; §3 Web & Digital) ----------
const startWeb: Btn = { label: 'Start a Web Sprint →', href: go('web'), style: 'teal' };
export const webSprint: SprintPage = {
  title: 'Web Sprint · Sprints · Dunn Creative',
  description: 'A Web Sprint from Dunn Creative: a landing page in two weeks or up to five pages in four, live on your domain.',
  meta: { who: 'For founder-led and family-run businesses whose brand hasn’t caught up with their work.', proof: { label: 'Mountain Mind Project — full site redesign, designed and built by the same team.', href: '/work/mountain-mind-project/' } },
  hero: {
    eyebrow: 'Sprints · 03 · Web Sprint',
    title: 'Live on your domain *in four weeks.*',
    line: 'A landing page in two weeks or up to five pages in four, live on your domain.',
    ctas: [startWeb, { label: 'Not sure? Start with a free audit →', href: AUDIT_FREE, style: 'text' }],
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
    from: FROM_PRICE.web,
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit, confirm the size and agree your start week.',
    ctas: [startWeb, auditBtn('dark-o')],
  },
};

// ---------- Pitch Deck Sprint (v06 §1 and §4 row 04, line locked) ----------
// Freeman, 3 Dec (chat): hero, the four parts, the day plan (days 1, 2, 3, 5), fit, ownership with 30 days of fixes,
// the two FAQ answers below and the "Start a Pitch Deck Sprint" buttons are his. Card details, day notes and the
// other FAQ answers are drafts that expand on them.
const startDeck: Btn = { label: 'Start a Pitch Deck Sprint →', href: go('deck'), style: 'teal' };
export const deckSprint: SprintPage = {
  title: 'Pitch Deck Sprint · Sprints · Dunn Creative',
  description: 'A Pitch Deck Sprint from Dunn Creative: a clear, senior pitch deck built for the conversation you’re having next. Finished deck and editable template in five working days.',
  meta: {},
  hero: {
    eyebrow: 'Sprints · 04 · Pitch Deck Sprint',
    title: 'A clear, senior pitch deck built for *the conversation you’re having next.*',
    line: 'Finished deck and editable template in five working days.',
    ctas: [startDeck, { label: 'Not sure? Start with a free audit →', href: AUDIT_FREE, style: 'text' }],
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
    title: 'Four parts, one *week.*',
    side: 'The same four parts every time. The story changes with the room you’re walking into.',
    cards: [
      { name: 'Story and structure locked', intro: 'Agreed before any design starts.', items: ['Audience and the ask', 'Outline, slide by slide', 'One headline per slide'] },
      { name: 'Designed deck', intro: 'Every slide designed in your brand.', items: ['Charts and diagrams redrawn', 'Images chosen or directed', 'Speaker notes', 'PDF for sending'] },
      { name: 'Editable template', intro: 'Ready for the next deck.', items: ['Master slides and layouts', 'Your type and colors set up', 'In the software you present from'] },
      { name: 'Recorded walkthrough', intro: 'How to present it and how to edit it.', items: ['Video walkthrough of the deck', 'How to build new slides from the template'], dark: true },
    ],
  },
  menu: {
    eyebrow: 'Built for one conversation',
    title: 'Name the *room.*',
    side: 'Built around the meeting it’s for, in the software you present from. Both agreed on day 1.',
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
    decisionDays: [1, 2, 3, 5],
    cap: 'Working days. Decision days in black.',
    days: [
      { k: 'Day 1', t: 'Story and audience', p: 'Who’s in the room, what you need from them, and the story that gets you there.' },
      { k: 'Day 2', t: 'Outline signed off', p: 'Every slide’s headline, in order. You approve it before design starts.' },
      { k: 'Day 3', t: 'Two design directions', p: 'Shown live on your opening slides. You pick one on the call.' },
      { k: 'Day 5', t: 'Finished deck and handover', p: 'Deck, PDF and template, walked through and in your name.' },
    ],
  },
  fit: {
    eyebrow: 'Is it right for you?',
    title: 'A real conversation, a fast *deck.*',
    side: 'A good fit if you have a real conversation coming and can decide quickly. Not a fit if the story or numbers are still undefined.',
    good: ['A raise, pitch or partner meeting is coming', 'You can decide quickly, on short live calls', 'One person can approve the deck'],
    not: ['The story is still undefined', 'The numbers are still undefined', 'Every slide needs a committee’s sign-off'],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'One fixed price. No *surprises.*',
    steps: [
      // Freeman's line, word for word: "Files and template in your name. 30 days of fixes."
      { k: '', t: 'In your name', p: 'Files and template in your name. 30 days of fixes.' },
      { k: '', t: 'Recorded walkthrough', p: 'Every handover comes with a video of how to present and edit it.' },
    ],
    addonsTitle: 'Add-ons, agreed before kickoff',
    addons: ['One-page leave-behind', 'A second version for another audience', 'Motion version for screens', 'Photography direction'],
    addonsNote: 'Add-ons are quoted on the same call as the sprint, and agreed before kickoff.',
  },
  faq: [
    { q: 'What does it cost?', a: PRICE_LINE },
    { q: 'Who does the work?', a: 'Chris Dunn directs. AI assists drafting; structure and design calls stay human.' },
    { q: 'Is one week really enough?', a: 'Yes, when the story and the numbers are settled. You decide on live calls, and nothing sits waiting for feedback.' },
    { q: 'Which software do you use?', a: 'Google Slides, Keynote or PowerPoint, whichever you present from.' },
    { q: 'Do we own everything?', a: 'Yes. Files and template in your name. 30 days of fixes.' },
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
    from: FROM_PRICE.deck,
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit, confirm the deck and agree your start week.',
    ctas: [startDeck, auditBtn('dark-o')],
  },
};

// ---------- Audit (v06 §4 row 01; the audit format is FREE_AUDIT_LINE, word for word) ----------
const startAudit: Btn = { label: 'Get a free audit →', href: `${startHref('audit')}#form`, style: 'teal' };
export const auditPage: SprintPage = {
  title: 'Audit · Sprints · Dunn Creative',
  description: 'A free audit from Dunn Creative: a written fix list and a short recorded walkthrough of your brand, site and search, within a week.',
  meta: { trust: 'Reviewed by Chris Dunn. The fix list is yours to keep, whatever you do next.', audit: false },
  hero: {
    eyebrow: 'Sprints · 01 · Audit',
    title: 'Start here *if you’re not sure.*',
    line: FREE_AUDIT_LINE,
    ctas: [startAudit, { label: 'See what’s included', href: '#included', style: 'ink-o' }],
    height: 460,
    small: true,
  },
  facts: [
    ['Timeline', 'Within a week'],
    ['You get', 'Fix list and recorded walkthrough'],
    ['Best for', 'Deciding what to fix first'],
    ['Price', 'Free'],
  ],
  parts: {
    eyebrow: 'What you get',
    title: 'Three areas, one *list.*',
    side: FREE_AUDIT_LINE,
    cards: [
      { name: 'Brand', intro: 'How the brand reads today.', items: ['Logo, type and color in use', 'Consistency across channels', 'What to keep, what to fix'] },
      { name: 'Site', intro: 'How the site looks and works.', items: ['First impression on desktop and phone', 'Speed and basic accessibility', 'Paths to contact or buy'] },
      { name: 'Search', intro: 'How people, and AI tools, find you.', items: ['Titles, descriptions and structure', 'Local search basics', 'Search-ready copy'] },
      { name: 'The fix list', intro: 'Yours to keep, whatever you do next.', items: ['Written fix list, most important first', 'Short recorded walkthrough', 'Which sprint fits, if any'], dark: true },
    ],
  },
  runs: {
    eyebrow: 'How it runs',
    title: 'Within a *week.*',
    side: 'You send the form and your links. We review, write and record.',
    length: 5,
    decisionDays: [1, 5],
    cap: 'Working days.',
    days: [
      { k: 'Day 1', t: 'Request', p: 'You send the form with your site and the links that matter.' },
      { k: 'Days 2–4', t: 'Review', p: 'Brand, site and search, reviewed by Chris Dunn.' },
      { k: 'Day 5', t: 'Fix list and walkthrough', p: 'A written fix list and a short recorded walkthrough, in your inbox.' },
    ],
  },
  fit: {
    eyebrow: 'Is it right for you?',
    title: 'Not sure? *Start here.*',
    side: 'The Audit is for anyone weighing a sprint. It tells you what to fix first, whether or not you work with us.',
    good: ['Your brand or site feels behind your work', 'You’re not sure which sprint you need', 'You want a senior second opinion first'],
    not: ['You need the work done this week', 'You already know exactly what you need: start a sprint'],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'Free, and *yours.*',
    steps: [
      { k: '', t: 'The fix list', p: 'Yours to keep and use, with us or without us.' },
      { k: '', t: 'Recorded walkthrough', p: 'A short video that walks through each fix.' },
    ],
    addonsTitle: '', addons: [], addonsNote: '',
  },
  faq: [
    { q: 'Is it really free?', a: FREE_AUDIT_LINE },
    { q: 'Who does the review?', a: 'Chris Dunn, owner and creative director.' },
    { q: 'What do you need from us?', a: 'The form: your site and the links that matter.' },
    { q: 'What happens after?', a: 'You can fix things yourself with the list, or start the sprint it points to. Either is fine.' },
  ],
  others: {
    eyebrow: 'After the audit',
    title: 'Where it usually *leads.*',
    side: 'Fixed scope, fixed dates, one price, every time.',
    slugs: ['brand-sprint', 'web-sprint', 'creative-retainer'],
  },
  cta: {
    eyebrow: 'Get a free audit',
    title: CLOSING_CTA,
    lead: 'Send the form. Your fix list and walkthrough arrive within a week.',
    ctas: [startAudit, { label: 'Let’s talk', href: '/contact/', style: 'dark-o' }],
  },
};

// ---------- Film Campaign Sprint (v06 §4 row 05; §3 Film & Motion; no launch-film claims) ----------
const startFilm: Btn = { label: 'Start a Film Campaign Sprint →', href: go('film'), style: 'teal' };
export const filmSprint: SprintPage = {
  title: 'Film Campaign Sprint · Sprints · Dunn Creative',
  description: 'A Film Campaign Sprint from Dunn Creative: key art, trailer cutdowns and launch assets for a film or athlete project, in three weeks.',
  meta: { who: 'For filmmakers, athletes and brands with a release date.', proof: { label: 'Jeremy Jones’ Deeper — key art, packaging, and campaign assets for TGR.', href: '/work/jeremy-jones-deeper/' } },
  hero: {
    eyebrow: 'Sprints · 05 · Film Campaign Sprint',
    title: 'A film campaign *in three weeks.*',
    line: 'Key art, trailer cutdowns and launch assets for a film or athlete project.',
    ctas: [startFilm, { label: 'Not sure? Start with a free audit →', href: AUDIT_FREE, style: 'text' }],
    height: 460,
    small: true,
  },
  facts: [
    ['Timeline', '15 working days'],
    ['Live calls', 'One hour or less each'],
    ['Best for', 'Films, series and athlete projects'],
    ['Price', PRICE_LINE],
  ],
  parts: {
    eyebrow: 'What you walk away with',
    title: 'Everything the release *needs.*',
    side: 'Built from your film: the footage, the stills and the release date.',
    cards: [
      { name: 'Key art', intro: 'The image the release is known by.', items: ['Key art and poster', 'Title treatment', 'Cover or packaging, if needed'] },
      { name: 'Trailer cutdowns', intro: 'Cut from your trailer and footage.', items: ['Cutdowns for each channel', 'Sizes for social and ads', 'End cards and titles'] },
      { name: 'Launch assets', intro: 'Ready for release week.', items: ['Social set', 'Ad set in the sizes you run', 'Press and partner kit'] },
      { name: 'Handover', intro: 'Every file, in your name.', items: ['Source files', 'Exports for every channel', 'Recorded walkthrough'], dark: true },
    ],
  },
  menu: {
    eyebrow: 'Where it runs',
    title: 'Sized for every *channel.*',
    side: 'Agreed at kickoff, so every asset fits the place it runs.',
    items: [
      ['Premieres and festivals', 'Posters and screens'], ['Streaming and stores', 'Covers and thumbnails'], ['Social', 'Posts, stories and cutdowns'],
      ['Paid ads', 'The sizes you run'], ['Press and partners', 'Kit and stills'], ['Print', 'Posters and packaging'],
    ],
  },
  runs: {
    eyebrow: 'How it runs',
    title: 'Three weeks to *release.*',
    side: 'Your film, footage and release date before day 1. Decisions happen on live calls.',
    length: 15,
    decisionDays: [1, 4, 9, 15],
    cap: 'Working days. Decision days in black.',
    days: [
      { k: 'Day 1', t: 'Kickoff', p: 'Film, footage, audience and release date. We agree the channels.' },
      { k: 'Day 4', t: 'Key art directions', p: 'Shown live. You pick one on the call.' },
      { k: 'Day 9', t: 'Key art and first cutdowns', p: 'Final key art and the first cutdowns, adjusted live.' },
      { k: 'Day 15', t: 'Launch kit handover', p: 'Every asset, sized and exported, in your name.' },
    ],
  },
  featureArea: 'film-motion',
  fit: {
    eyebrow: 'Is it right for you?',
    title: 'A locked edit, a fast *campaign.*',
    side: 'The sprint markets a film that exists. If it isn’t shot or cut yet, talk to us first.',
    good: ['Your film or project has a release date', 'The edit and trailer are locked or close', 'One person can approve the key art'],
    not: ['The film isn’t shot or edited yet', 'You need the trailer cut from scratch', 'Every asset needs a committee’s sign-off'],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'One fixed price. No *surprises.*',
    steps: ownedLine('Key art, source files and every export are yours at handover.'),
    addonsTitle: 'Add-ons, agreed before kickoff',
    addons: ['Full trailer edit', 'Titles and intro', 'Motion key art', 'Packaging', 'Extra channel set'],
    addonsNote: 'Add-ons are quoted on the same call as the sprint, and agreed before kickoff.',
  },
  faq: [
    { q: 'What does a Film Campaign Sprint cost?', a: `${PRICE_LINE} One price covers everything on this page. Add-ons are quoted the same way, before kickoff.` },
    { q: 'Who is it for?', a: 'Filmmakers, athletes and brands with a release date: a film, a series, a season or a launch.' },
    { q: 'Who does the work?', a: 'Chris Dunn directs, with film-marketing experience from senior creative roles at Teton Gravity Research.' },
    { q: 'How do you use AI?', a: 'AI helps with storyboards, cutdowns and resizes. Key art and edits are directed by hand.' },
    { q: 'Do we own everything?', a: 'Yes. Key art, source files and every export are yours at handover.' },
  ],
  others: {
    eyebrow: 'Other sprints',
    title: 'Same model, different *job.*',
    side: 'Fixed scope, fixed dates, one price, every time.',
    slugs: ['brand-sprint', 'web-sprint', 'creative-retainer'],
    lines: { 'creative-retainer': 'After release, keep the same team: one request at a time, the same senior eye.' },
  },
  cta: {
    eyebrow: 'Start a Film Campaign Sprint',
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit, confirm the channels and agree your start week.',
    ctas: [startFilm, auditBtn('dark-o')],
  },
};

// ---------- Creative Retainer (v06 §4 row 07, "Ongoing") ----------
// The 48-hour turnaround and 3-month minimum are unconfirmed (v06 §4), so neither appears here.
const startRetainer: Btn = { label: 'Start the Creative Retainer →', href: go('retainer'), style: 'teal' };
export const retainerPage: SprintPage = {
  title: 'Creative Retainer · Sprints · Dunn Creative',
  description: 'The Creative Retainer from Dunn Creative: one request at a time, the same senior eye, month to month.',
  meta: { trust: 'Chris Dunn directs every request. Files are yours from day one.', proof: { label: 'Asymbol — ads, email, social and a binding launch with Union.', href: '/work/asymbol/' } },
  hero: {
    eyebrow: 'Sprints · 07 · Creative Retainer',
    title: 'The same senior eye, *month to month.*',
    line: 'Best for brands that ship every week. One request at a time, the same senior eye.',
    ctas: [startRetainer, { label: 'Not sure? Start with a free audit →', href: AUDIT_FREE, style: 'text' }],
    height: 460,
    small: true,
  },
  facts: [
    ['Term', 'Ongoing'],
    ['Requests', 'One at a time'],
    ['Best for', 'Brands that ship every week'],
    ['Price', PRICE_LINE],
  ],
  parts: {
    eyebrow: 'What you can ask for',
    title: 'The ongoing *work.*',
    side: 'The work that keeps a brand in front of people, from the team that knows it.',
    cards: [
      { name: 'Campaigns and ads', intro: 'For launches, seasons and offers.', items: ['Ad creative', 'Campaign concepts', 'Resizes and versions'] },
      { name: 'Social and email', intro: 'The weekly work.', items: ['Social content', 'Email campaigns', 'Content and copywriting'] },
      { name: 'Decks and more', intro: 'Whatever comes up next.', items: ['Pitch decks and presentations', 'AI-directed imagery, labelled', 'Small site updates'] },
      { name: 'How it works', intro: 'One request at a time.', items: ['One queue, one priority', 'Chris Dunn directs every piece', 'Files in your name'], dark: true },
    ],
  },
  runs: {
    eyebrow: 'How it runs',
    title: 'One request at a *time.*',
    side: 'Send a request, see it, decide, ship. Then the next one.',
    length: 0,
    decisionDays: [],
    cap: '',
    days: [
      { k: '01', t: 'Send a request', p: 'One line or a full brief.' },
      { k: '02', t: 'Scope and date', p: 'We confirm what it is and when it lands.' },
      { k: '03', t: 'Shown, decided', p: 'Work shown for one decision, not rounds of email.' },
      { k: '04', t: 'Delivered', p: 'Final files in your name. The next request starts.' },
    ],
  },
  featureArea: 'content-campaigns',
  fit: {
    eyebrow: 'Is it right for you?',
    title: 'Steady work, one *team.*',
    side: 'For brands with a steady stream of creative and one person who sets the priority.',
    good: ['You ship creative every week or month', 'One person sets the priority', 'You want the same team that knows your brand'],
    not: ['You need a whole brand or site: start with a sprint', 'You need many requests running at once', 'Every piece needs a committee’s sign-off'],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'Every file is *yours.*',
    steps: ownedLine('Every file from every request is yours.'),
    addonsTitle: '', addons: [], addonsNote: '',
  },
  faq: [
    { q: 'What does the retainer cost?', a: `${PRICE_LINE} The price and the terms are agreed on that call.` },
    { q: 'What can we ask for?', a: 'The ongoing work: ads, social, email, decks, copy, AI-directed imagery and small site updates.' },
    { q: 'Who does the work?', a: 'Chris Dunn directs every request. Specialists join by the job. AI speeds up drafts and versions; people decide what ships.' },
    { q: 'What about bigger projects?', a: 'A new brand, site or campaign runs as a sprint, quoted the same way.' },
  ],
  others: {
    eyebrow: 'Sprints',
    title: 'For the bigger *jobs.*',
    side: 'Fixed scope, fixed dates, one price, every time.',
    slugs: ['brand-sprint', 'web-sprint', 'pitch-deck-sprint'],
  },
  cta: {
    eyebrow: 'Start the Creative Retainer',
    from: FROM_PRICE.retainer,
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit and agree how the retainer runs.',
    ctas: [startRetainer, auditBtn('dark-o')],
  },
};
