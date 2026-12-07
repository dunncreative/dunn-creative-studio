// Site-wide settings: navigation, where the CTAs go, and the six structural defaults from
// wireframes v02.1 (index, "Open structural questions"). Freeman hasn't confirmed the six yet,
// so each one is a switch here and on /held, not something baked into a page.

export const EMAIL = 'chris@dunncreative.com';
export const PLACE = 'Jackson, WY';

/** Main CTA, "Let's talk". */
export const TALK = '/contact/';
/** Audit and lead path (decided 18 Nov). The free-audit links go to the form with the Audit preselected
 *  (?sprint=audit, #67 QA, 2 Dec); the other two keep `way`. No prices. */
export const AUDIT = '/contact/#audit';
export const AUDIT_FREE = '/contact/?sprint=audit#form';
export const AUDIT_CALL = '/contact/?way=call#audit';
export const AUDIT_ADV = '/contact/?way=advanced#audit';

/** The audit wording (Website Master Brief v06 §4, Proposed: Freeman confirms or edits before launch). Single source:
 *  Home, Sprints and Contact use it word for word. */
export const FREE_AUDIT_LINE = 'Free. A written fix list and a short recorded walkthrough of your brand, site and search, within a week.';
export const WAYS_IN = [
  { id: 'free', name: 'Free audit', line: FREE_AUDIT_LINE, href: AUDIT_FREE, credit: false },
  { id: 'call', name: 'Book a call', line: 'A short call to talk through what you need and where to start.', href: AUDIT_CALL, credit: false },
  { id: 'advanced', name: 'Advanced audit', line: 'A deeper, paid review of your brand, site and creative workflow, including AI workflow recommendations, with a prioritized plan.', href: AUDIT_ADV, credit: true },
] as const;

// Main nav (Website Master Brief v06 §5): Work · Services · Sprints · About, plus "Let's talk". Lab moves to the
// footer at launch and returns to the nav once three Lab pieces are finished.
export const NAV = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'Sprints', href: '/sprints/' },
  { label: 'About', href: '/about/' },
];
/** Footer "Studio" column (v06 §5): Work, Sprints, Lab, About. */
export const FOOTER_STUDIO = [
  { label: 'Work', href: '/work/' },
  { label: 'Sprints', href: '/sprints/' },
  { label: 'Lab', href: '/lab/' },
  { label: 'About', href: '/about/' },
];

export const FOOTER_NAV = [...NAV, { label: 'Contact', href: '/contact/' }];

// The six open structural questions, with the wireframes' recommendations applied as defaults.
export const defaults = [
  {
    q: 'Six service cards, not the Content Plan’s five',
    applied: 'Settled 24 Nov (page picks): six areas everywhere: Brand Identity, Web & Digital (renamed from Websites, 24 Nov evening), Marketing Creative, Film & Motion, AI Creative, AI for Teams. AI Creative and AI for Teams link to /ai.',
    where: 'src/lib/site.ts (SERVICE_AREAS) and the v2 page markup',
  },
  {
    q: 'Work page CTA label',
    applied: '“Let’s talk” on /work. “Start a project” stays on case studies only.',
    where: 'src/pages/work/index.astro',
  },
  {
    q: 'One Audit or two',
    applied: 'Settled 18 Nov: three ways in (free audit, book a call, paid advanced audit), on one path (/contact/#audit). No prices shown.',
    where: 'src/lib/site.ts (WAYS_IN)',
  },
  {
    q: 'Lab series page',
    applied: 'A teaser band on /lab, plus a /lab/[slug] story page for each wireframed piece (lorem until written).',
    where: 'src/pages/lab/index.astro',
  },
  {
    q: 'Case study closing',
    applied: 'Ends on Next project (wireframe row 15). The floating “Start a project” button stays.',
    where: 'src/pages/work/[slug].astro',
  },
  {
    q: 'Production group',
    applied: 'Photo direction listed under Production with no detail page. No Video or Motion detail pages yet.',
    where: 'src/data/services.ts (groups)',
  },
];

/** Nav look for every page: 'light' for now (Freeman, 18 Nov). A page can pass nav="dark" to Work. */
export const NAV_THEME: 'light' | 'dark' = 'light';

/** The four service areas (Website Master Brief v06 §3, task #68), in the footer and the old v2 footer. AI Creative
 *  and AI for Teams retired as areas; Marketing Creative became Content & Campaigns. */
export const SERVICE_AREAS = [
  { label: 'Brand Identity', href: '/services/brand-identity/' },
  { label: 'Web & Digital', href: '/services/web-digital/' },
  { label: 'Content & Campaigns', href: '/services/content-campaigns/' },
  { label: 'Film & Motion', href: '/services/film-motion/' },
];

/** Locked buyer sentence (Website Master Brief v06 §1), word for word. */
export const BUYER_LINE = 'Dunn Creative works with founder-led and family-run businesses whose brand hasn’t caught up with their work: outdoor and lifestyle brands, filmmakers and athletes, wellness studios and retreats, and established local companies ready to modernize.';
/** Trust line (Freeman, 6 Dec). */
export const TRUST_LINE = 'Fixed price. Creative director on every call. Files are yours from day one.';

// Public "From" prices on sprint pages (Freeman, 7 Dec). Taken from the Starter-tier floors of his old offerings page
// (Dropbox 00_Brand-Brain/Pricing-References) so the start is lower while the pipeline is light. Change them here only.
// AI Workflow Sprint and Film Campaign Sprint are held: no price shown until Freeman sets one.
export const FROM_PRICE = { brand: '$2,500', web: '$3,500', deck: '$2,000', retainer: '$2,500/month' } as const;
export const PRICE_NOTE = 'Fixed price, quoted on one call.';
