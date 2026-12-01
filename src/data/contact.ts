// Contact (v04 · 12): Freeman's 27 Nov pick, A · Contact (contact-a.html). The form's options and the "What happens
// next" steps are the live Contact page's (src/v2/contact.html).
// v06 (task #67): the form sends through Netlify Forms. Chips are locked in Brief v06 §1. The budget question stays
// out until Freeman sets the four ranges (v06 §6, §8). The booking card shows only once a real calendar link exists.
import type { Hero } from '../lib/a';
import { FREE_AUDIT_LINE } from '../lib/site';

export const contactHero: Hero = {
  eyebrow: 'Contact',
  title: 'Tell us what you’re *building.*',
  line: 'We’ll review it and follow up with the best next step.',
  // README hero mapping (proposed by Claude, Freeman can swap): dunncreative-website-hero-image-4.
  image: { src: '/images/heroes/contact-hero-cd-moon.webp', w: 1248, h: 832, pos: 'center 60%' },
  ctas: [{ label: 'Start the form ↓', href: '#form', style: 'light' }, { label: 'Get a free audit', href: '#audit', style: 'light-o' }],
  height: 560,
};

/** Locked chips (Brief v06 §1). */
export const needs = ['Brand Identity', 'Web & Digital', 'Content & Campaigns', 'Film & Motion', 'Pitch deck', 'AI for my team', 'Not sure yet'];

/** Locked response line (Brief v06 §6). */
export const REPLY_LINE = 'We reply within one business day.';

/** Sprint passed from a "Start" link as /contact/?sprint=… (Brief v06 §4). `chip` is the need it ticks, if any. */
export const sprintOptions = [
  { id: 'audit', label: 'Audit' },
  { id: 'brand', label: 'Brand Sprint', chip: 'Brand Identity' },
  { id: 'web', label: 'Web Sprint', chip: 'Web & Digital' },
  { id: 'deck', label: 'Pitch Deck Sprint', chip: 'Pitch deck' },
  { id: 'film', label: 'Film Campaign Sprint', chip: 'Film & Motion' },
  { id: 'ai', label: 'AI Workflow Sprint', chip: 'AI for my team' },
  { id: 'retainer', label: 'Creative Retainer', chip: 'Content & Campaigns' },
] as const;

/** Real calendar link for the "Book a call" card. Empty until Freeman supplies one: the card stays hidden. */
export const BOOKING_URL = '';
export const kinds = ['New brand', 'Brand refresh', 'New website', 'Website redesign', 'Pitch deck or presentation', 'Campaign or content', 'Print or packaging', 'Ongoing creative support', 'AI for my team', 'Other'];
export const timings = ['As soon as possible', 'Within 2 to 4 weeks', 'Within 1 to 2 months', '2+ months', 'Flexible or exploring'];

export const nextSteps = [
  { t: 'You tell us what you’re building', p: 'The form here, an email or a call. Whatever is easiest.' },
  { t: 'We read it', p: 'We read every inquiry.' },
  { t: 'A short call', p: 'Goals, timing and the right way in.' },
  { t: 'A clear next step', p: 'An audit or a plan, with the scope written down.' },
];

/** "Other ways to start": the free audit (v06 wording) and, once a real calendar link exists, Book a call.
 *  The paid 'Advanced audit' card is out: Freeman's Decision A (25 Nov) is one free audit everywhere (#62 QA, 29 Nov). */
export const otherWays = [
  { id: 'free', name: 'Free audit', line: FREE_AUDIT_LINE, href: '/contact/?sprint=audit#form', cta: 'Ask for an audit' },
  { id: 'call', name: 'Book a call', line: 'Talk it through with Chris before you write anything up.', href: BOOKING_URL, cta: 'Book a call' },
].filter((w) => w.href);
