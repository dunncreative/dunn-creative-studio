// Sprints (v06 · 3, task #69): Website Master Brief v06 §4 and §6, on the Direction A template.
// /sprints/: seven cards in the §4 order, names, lengths and lines exactly as the §4 table. One locked price line
// (PRICE_LINE) on every card and in the FAQ; no numbers, no open-slots badge. The audit format is FREE_AUDIT_LINE
// from src/lib/site.ts, word for word. The retainer's turnaround and minimum term are unconfirmed, so they're left off.
// /sprints/brand-sprint/ and /sprints/ai-workflow-sprint/ are the two detail pages at launch.
// Heroes on all three pages are type-only (v06 §2: no galaxy or moon imagery on sales pages).
// Every "Start" link passes its sprint to the contact form: /contact/?sprint=<key> (the form preselects it).
// Brand Sprint rhythm settled by Freeman: check-ins on days 1, 3, 5, 8 and 10.
import type { Btn, Cta, Hero, HeroImage, Step } from '../lib/a';
import { FREE_AUDIT_LINE, TALK, AUDIT_FREE, FROM_PRICE } from '../lib/site';

/** Locked (v06 §4): on every card and in the FAQ. */
export const PRICE_LINE = 'Fixed price, quoted on one call.';
/** Locked (v06 §1): the site-wide closing CTA. */
export const CLOSING_CTA = 'Have a project in mind? Let’s make the brand match the *work.*';

export type SprintKey = 'audit' | 'brand' | 'web' | 'deck' | 'film' | 'ai' | 'retainer';
/** The contact form link for one sprint (v06 §4 Build). */
export const startHref = (k: SprintKey) => `${TALK}?sprint=${k}`;

export const BRAND_SPRINT = '/sprints/brand-sprint/';
export const AI_SPRINT = '/sprints/ai-workflow-sprint/';

export interface Sprint {
  slug: string;
  key: SprintKey;
  name: string;
  term: string;
  line: string;
  /** Price or format line under the card line. */
  price: string;
  href: string;
  cta: string;
}

type HeroIn = Omit<Hero, 'image'> & { image?: HeroImage };

export const sprints: Sprint[] = [
  { slug: 'audit', key: 'audit', name: 'Audit', term: 'Within a week', line: 'Start here if you’re not sure. A senior review of your brand, site and search, with a fix list.', price: FREE_AUDIT_LINE, href: `${startHref('audit')}#form`, cta: 'Start with Audit →' },
  { slug: 'brand-sprint', key: 'brand', name: 'Brand Sprint', term: '2 weeks', line: 'Two directions on day 3, a finished identity on day 10.', price: PRICE_LINE, href: BRAND_SPRINT, cta: 'See the Brand Sprint →' },
  { slug: 'web-sprint', key: 'web', name: 'Web Sprint', term: '2–4 weeks', line: 'A landing page in two weeks or up to five pages in four, live on your domain.', price: PRICE_LINE, href: startHref('web'), cta: 'Start with Web Sprint →' },
  { slug: 'pitch-deck-sprint', key: 'deck', name: 'Pitch Deck Sprint', term: '1 week', line: 'A clear, senior pitch deck built for the conversation you’re having next.', price: PRICE_LINE, href: startHref('deck'), cta: 'Start with Pitch Deck Sprint →' },
  { slug: 'film-campaign-sprint', key: 'film', name: 'Film Campaign Sprint', term: '3 weeks', line: 'Key art, trailer cutdowns and launch assets for a film or athlete project.', price: PRICE_LINE, href: startHref('film'), cta: 'Start with Film Campaign Sprint →' },
  { slug: 'ai-workflow-sprint', key: 'ai', name: 'AI Workflow Sprint', term: '2 weeks', line: 'We map how your team makes creative, then set up the pipeline.', price: PRICE_LINE, href: AI_SPRINT, cta: 'See the AI Workflow Sprint →' },
  { slug: 'creative-retainer', key: 'retainer', name: 'Creative Retainer', term: 'Ongoing', line: 'One request at a time, the same senior eye, month to month.', price: PRICE_LINE, href: startHref('retainer'), cta: 'Start with Creative Retainer →' },
];

export const brandSprintDays: Step[] = [
  { k: 'Day 1', t: 'Kickoff', p: 'Your answers become the brief.' },
  { k: 'Day 3', t: 'Two directions', p: 'Shown live. You pick one on the call.' },
  { k: 'Day 5', t: 'System review', p: 'Logo, type and color refined.' },
  { k: 'Day 8', t: 'Menu pieces', p: 'Your chosen pieces, adjusted live.' },
  { k: 'Day 10', t: 'Handover', p: 'Guidelines and every file, in your name.' },
];

// '30 days of fixes' is an AI Workflow Sprint term only (v06 §4; Freeman, Decision #69 = B, 3 Dec). Ownership holds for every sprint.
export const owned: Step[] = [
  { k: '', t: 'In your name', p: 'Domain, repo, hosting and source files are yours from day one.' },
  { k: '', t: 'Recorded walkthrough', p: 'Every handover comes with a video of how to run it.' },
];

const auditBtn = (style: Btn['style']): Btn => ({ label: 'Get a free audit', href: `${startHref('audit')}#form`, style });

export const sprintsHero: HeroIn = {
  eyebrow: 'Sprints',
  title: 'Senior work, *on a fixed date.*',
  line: 'Fixed scope, a day-by-day plan, and the creative director on every call. Start with an Audit if you’re not sure which you need.',
  ctas: [{ label: 'Start a sprint', href: TALK, style: 'teal' }, auditBtn('ink-o')],
  height: 460,
  small: true,
};

/** FAQ answers from the 24 Nov Sprints page (src/v2/sprints.html), kept as real content and updated to v06:
 *  the locked price line, "Chris Dunn", and no retainer terms. */
export const sprintsFaq = [
  { q: 'What does a sprint cost?', a: `${PRICE_LINE} Every sprint has a fixed price for the scope on the page.` },
  { q: 'What if we aren’t ready for a sprint?', a: `Start with the Audit. ${FREE_AUDIT_LINE} A sprint works best with positioning you can state in a sentence, one person who can say yes, and a launch, raise or season with a real date.` },
  { q: 'Who does the work?', a: 'Chris Dunn, owner and creative director, directs every sprint and is on every call. He brings 20+ years in creative direction, brand, web and content, including senior creative roles at Teton Gravity Research and film campaigns built around release dates. AI speeds up drafts and production; every piece is directed and finished by hand, and we tell you what was AI-assisted.' },
  { q: 'What can make a sprint run late?', a: 'Decisions. Work is shown and decided on live calls, not in email rounds, and we ask for one person who can say yes. Sign-off by committee is not a fit yet.' },
  { q: 'What happens after the sprint?', a: 'You own everything and can run it yourself. For ongoing work, the Creative Retainer takes one request at a time, month to month.' },
  { q: 'Do you work with clients outside Jackson?', a: 'Yes. The studio is in Jackson, WY, and every call is on video, so you can be anywhere.' },
];

export const sprintsCta: Cta = {
  title: CLOSING_CTA,
  ctas: [{ label: 'Start a sprint', href: TALK, style: 'teal' }, auditBtn('dark-o')],
};

// ---------- Brand Sprint ----------
const startBrand: Btn = { label: 'Start a Brand Sprint →', href: `${startHref('brand')}#form`, style: 'teal' };

export const brandSprint = {
  hero: {
    eyebrow: 'Sprints · 02 · Brand Sprint',
    title: 'A brand in *ten working days.*',
    line: 'Logo system, color, type and three applications from the menu, plus the guidelines and files your team needs to run with it.',
    ctas: [startBrand, { label: 'Not sure? Start with a free audit →', href: AUDIT_FREE, style: 'text' }],
    height: 460,
    small: true,
  } as HeroIn,
  facts: [
    ['Timeline', '10 working days'],
    ['Live calls', 'One hour or less each'],
    ['Best for', 'Launches and relaunches'],
    ['Price', PRICE_LINE],
  ] as [string, string][],
  parts: {
    eyebrow: 'What you walk away with',
    title: 'Three parts. You *choose.*',
    side: 'The same for every Brand Sprint. Only the applications change: you pick three from the menu at kickoff.',
    cards: [
      { name: 'The identity', intro: 'The core system everything else is built from.', items: ['Logo, wordmark and mark', 'Color for screen and print', 'Type system', 'Image direction', 'One graphic element'] },
      { name: 'Your brand in use', intro: 'Real pieces, designed and exported. Not mockups for a deck.', items: ['Three applications from the menu', 'Launch-ready exports', 'Social profile kit'] },
      { name: 'Handover', intro: 'Everything your team needs to keep it consistent.', items: ['Guidelines in Figma and PDF', 'Figma library of styles and parts', 'Exported asset kit', 'Recorded handover call'], dark: true },
    ],
  },
  menu: {
    eyebrow: 'The menu',
    title: 'Choose three *pieces.*',
    side: 'The pieces you need for what you’re launching. Chosen at kickoff, finished by day 10.',
    items: [
      ['Website hero', 'Desktop and mobile'], ['Product or app screen', 'One key screen'], ['Pitch deck template', 'Ten master slides'],
      ['Social set', 'Posts and profile kit'], ['Ad set', 'Static ads in the sizes you run'], ['Signage', 'One sign or banner'],
      ['Packaging', 'One item, front and back'], ['Merch', 'Two items'], ['Email kit', 'Header and signature'],
    ] as [string, string][],
  },
  runs: {
    eyebrow: 'How it runs',
    title: 'Ten days, start to *finish.*',
    side: 'A short questionnaire before day 1. Decisions happen on live calls, and nothing sits waiting for feedback.',
    decisionDays: [1, 3, 5, 8, 10],
    days: [
      { k: 'Day 1', t: 'Kickoff', p: 'Your questionnaire answers become the brief. We lock your three applications.' },
      { k: 'Day 3', t: 'Two directions', p: 'Shown live. You pick one on the call and tell us what to push.' },
      { k: 'Day 5', t: 'System review', p: 'Logo, type and color refined.' },
      { k: 'Day 8', t: 'Your pieces, in use', p: 'The chosen pieces in the chosen direction, adjusted live.' },
      { k: 'Day 10', t: 'Handover', p: 'Guidelines, library and every file, walked through and in your name.' },
    ] as Step[],
  },
  fit: {
    eyebrow: 'Is it right for you?',
    title: 'Fast decisions, fast *brand.*',
    side: 'A sprint works when decisions can happen quickly. If that’s hard right now, a slower project may suit you better.',
    good: ['You’re launching or relaunching in the next three months', 'The people who decide can join a one-hour call', 'You want a system your team can run without us', 'Your positioning is clear, or you add a strategy day'],
    not: ['You need research across many stakeholders first', 'Every decision needs a committee’s sign-off', 'You’d like ten logo options to choose from', 'You’re rebranding a large family of products at once'],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'One fixed price. No *surprises.*',
    steps: [
      { k: '', t: 'In your name', p: 'Final files, source files and rights to the finished identity are yours at handover.' },
      { k: '', t: 'Recorded walkthrough', p: 'Every handover comes with a video of how to use it.' },
    ] as Step[],
    addonsTitle: 'Add-ons, agreed before kickoff',
    addons: ['Strategy and positioning day', 'Naming', 'Motion logo', 'Full pitch deck', 'Extra application', 'Photography direction'],
    addonsNote: 'Add-ons are quoted on the same call as the sprint, and agreed before kickoff.',
  },
  faq: [
    { q: 'What does a Brand Sprint cost?', a: `${PRICE_LINE} One price covers everything on this page. Add-ons are quoted the same way, before kickoff.` },
    { q: 'Is ten working days really enough?', a: 'Yes, for a focused brand. The questionnaire does the discovery, you decide on live calls, and nothing sits waiting for feedback.' },
    { q: 'What do you need from us?', a: 'The questionnaire, about twenty minutes, and the people who decide on short calls of an hour or less.' },
    { q: 'What if we don’t like either direction?', a: 'It’s rare, because the questionnaire sets the brief. If it happens, we take what worked from both and show a third route by day 5.' },
    { q: 'Do we own everything?', a: 'Yes. Final files, source files and rights to the finished identity are yours at handover.' },
    { q: 'Can we add a website?', a: 'Yes. A Web Sprint can follow the Brand Sprint, built on the new identity. We agree the timing on the same call.' },
  ],
  others: {
    eyebrow: 'Other sprints',
    title: 'Same model, different *job.*',
    side: 'Fixed scope, fixed dates, one price, every time.',
    slugs: ['web-sprint', 'pitch-deck-sprint', 'creative-retainer'],
    lines: { 'creative-retainer': 'After launch, keep the same team: one request at a time, the same senior eye.' } as Record<string, string>,
  },
  cta: {
    eyebrow: 'Start a Brand Sprint',
    from: FROM_PRICE.brand,
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit, confirm the sprint and agree your start week.',
    ctas: [startBrand, auditBtn('dark-o')],
  } as Cta,
};

// ---------- AI Workflow Sprint ----------
// v06 §4 "AI Workflow Sprint: spec (Locked)" and the Appendix, converted from the AI for Teams area page
// (src/data/areas.ts, ai-for-teams). Everything marked v06 below is verbatim from the brief.
const startAi: Btn = { label: 'Start an AI Workflow Sprint →', href: `${startHref('ai')}#form`, style: 'teal' };

/** Locked (v06 §4). */
export const AI_DATA_LINE = 'Where a tool allows it, we set it up so your files aren’t used to train models, and we tell you which settings we used. Client imagery uses commercially safe models.';

export const aiSprint = {
  description: 'The AI Workflow Sprint from Dunn Creative: in two weeks we map how your team makes creative, set up the pipeline in your accounts, build a prompt and template library for up to three output types, and train your team.',
  hero: {
    eyebrow: 'Sprints · 06 · AI Workflow Sprint',
    title: 'Our pipeline, *your team.*',
    line: 'We map how your team makes creative, then set up the pipeline.',
    ctas: [startAi, { label: 'Not sure? Start with a free audit →', href: AUDIT_FREE, style: 'text' }],
    height: 460,
    small: true,
  } as HeroIn,
  facts: [
    ['Timeline', '2 weeks'],
    ['Library', 'Up to three output types'],
    ['Best for', 'In-house teams and small agencies'],
    ['Price', PRICE_LINE],
  ] as [string, string][],
  fit: {
    eyebrow: 'Who it’s for',
    title: 'Teams that already *ship.*',
    side: 'In-house marketing and creative teams, and small agencies, that already ship work every week.',
    goodTitle: 'Fit check before kickoff',
    good: ['One person who can say yes', 'Brand guidelines in place', 'Two or three recurring output types'],
    not: ['Teams still missing a brand or a site'],
  },
  parts: {
    eyebrow: 'What you walk away with',
    title: 'A pipeline your team can *run.*',
    side: 'Set up in your tools, tested on a real asset, and handed over with training.',
    cards: [
      {
        name: 'Included',
        intro: 'Ten working days, start to handover.',
        items: [
          'A map of how work moves today',
          'Tool setup, with every account in the client’s name',
          'A prompt and template library for up to three output types, chosen from the eight standard categories',
          'The one-page decision-rules document, plus the sprint timeline',
          'One pipeline built and tested on a real asset',
          'A QA checklist',
          'One live 90-minute training session, recorded',
          'A handover pack: workflow diagram, library, decision rules, timeline and video walkthrough',
          '30 days of fixes',
        ],
      },
      {
        name: 'Not included',
        intro: 'Not part of this sprint.',
        items: ['Brand or website work', 'Ongoing production (the Creative Retainer)', 'Custom model training or fine-tuning', 'Legal or compliance sign-off'],
        dark: true,
      },
    ],
  },
  library: {
    eyebrow: 'The library',
    title: 'Eight categories. You pick *three.*',
    side: 'Standard templates in eight categories. We customize the three you choose to your brand.',
    items: [
      ['Social content', 'Captions, LinkedIn posts, Stories, comment replies, carousel headlines'],
      ['Ad creative', 'Meta primary text, angle exploration, retargeting, Google ad pairs'],
      ['Email', 'Newsletter outlines, welcome sequences, re-engagement, subject lines'],
      ['Pitch decks and presentations', 'Structure from a brief, headline alternatives, speaker notes, summary slides'],
      ['Product and lifestyle imagery', 'Campaign stills prompts, lifestyle scenes, clean product shots, comparison sets'],
      ['Campaign concepts and copy', 'Theme exploration, supporting lines, content pillars, name options'],
      ['Resizes and adaptations', 'Format notes, safe-zone checks, cutdowns, batch prompts'],
      ['Internal and process', 'Brief sharpener, critique checklist, status updates, handover notes'],
    ] as [string, string][],
  },
  runs: {
    eyebrow: 'How it runs',
    title: 'Two weeks, start to *handover.*',
    side: 'A short questionnaire before day 1. Decisions happen on live calls.',
    markedDays: [1, 3, 5, 6, 8, 10],
    days: [
      { k: 'Before day 1', t: 'Short questionnaire' },
      { k: 'Day 1', t: 'Kickoff and current-state mapping' },
      { k: 'Day 3', t: 'Pipeline plan approved, first prompt drafts' },
      { k: 'Days 5–6', t: 'Setup complete, first real asset through the pipeline, prompts refined' },
      { k: 'Day 8', t: 'Library completed for the three types, decision rules finalized, live training' },
      { k: 'Day 10', t: 'Handover. The 30-day fix window starts' },
    ] as Step[],
  },
  yours: {
    eyebrow: 'Everything is yours',
    title: 'Your accounts. Your *files.*',
    steps: [
      { k: '', t: 'In your name', p: 'Every account, file and template is in your name.' },
      { k: '', t: 'Your data', p: AI_DATA_LINE },
      { k: '', t: 'People decide', p: 'AI drafts, versions, resizes and proposes. People decide what ships.' },
    ] as Step[],
    note: PRICE_LINE,
  },
  proof: {
    eyebrow: 'Proof',
    title: 'Client Zero.',
    side: 'The agent studio that rebuilt this site is the pipeline in action.',
  },
  faq: [
    { q: 'Who is it for?', a: 'Teams that already make creative every week and want a reliable AI pipeline.' },
    { q: 'What do we get?', a: 'A mapped workflow, a prompt and template library for up to three output types, decision rules, one working pipeline, and recorded training.' },
    { q: 'Who owns it?', a: 'You do. Every account, file and template is in your name.' },
    { q: 'What happens after?', a: 'You run it. Fixes are free for 30 days. Ongoing production is the Creative Retainer.' },
    { q: 'What does it cost?', a: PRICE_LINE },
  ],
  others: {
    eyebrow: 'Other sprints',
    title: 'Same model, different *job.*',
    side: 'Fixed scope, fixed dates, one price, every time.',
    slugs: ['brand-sprint', 'web-sprint', 'creative-retainer'],
  },
  cta: {
    eyebrow: 'Start an AI Workflow Sprint',
    title: CLOSING_CTA,
    lead: 'One call. We’ll check the fit, confirm your three output types and agree your start week.',
    ctas: [startAi, auditBtn('dark-o')],
  } as Cta,
};

// ---------- Detail pages (Freeman, 3 Dec: a page for every sprint) ----------
// Kept at the end of the file so the card rows above stay as v06 wrote them. Each card links to its detail page;
// each detail page's Start buttons pass the sprint to the contact form.
const DETAIL: Record<string, string> = {
  audit: '/sprints/audit/',
  'web-sprint': '/sprints/web-sprint/',
  'pitch-deck-sprint': '/sprints/pitch-deck-sprint/',
  'film-campaign-sprint': '/sprints/film-campaign-sprint/',
  'creative-retainer': '/sprints/creative-retainer/',
};
for (const s of sprints) {
  const d = DETAIL[s.slug];
  if (d) { s.href = d; s.cta = `See the ${s.name} →`; }
}
