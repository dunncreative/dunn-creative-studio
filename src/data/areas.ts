// The four service areas and their area pages (Website Master Brief v06 §3, task #68). Areas are what we do;
// sprints are how people buy. Each area page: hero (that area's case study as the image, real client work, no AI
// tag) → six offer cards → "How AI helps here" line → selected work → How to buy it → Often paired with → FAQ →
// the site-wide closing CTA. Copy: v06 where it is locked; card lines carried over from the 27 Nov picks
// (brand-identity-offer-v2, web-digital-v2, marketing-creative-v2, ai-creative-v2) where v06 names the same offer.
// Lines drafted for #68 are marked "Draft (#68)" and logged on the task for Freeman's read.
//
// Retired as areas (v06 §3): Marketing Creative (→ Content & Campaigns), AI Creative (→ Content & Campaigns) and
// AI for Teams (→ /sprints/ai-workflow-sprint/). Their old routes 301 in netlify.toml.
//
// Markup in strings (src/lib/rich.ts): *accent phrase* (one per hero headline, two to four words, ~25–50% of the line). No prices anywhere: the locked price
// line only. No [[To come]] chips (v06 §6: no "Terms To come" in the How to buy it panel).
import type { Btn, BuyPanel, Cta, Feature, Hero, Offer, Step } from '../lib/a';
import { AUDIT_FREE, TALK } from '../lib/site';
import { CLOSING_CTA, PRICE_LINE, BRAND_SPRINT, startHref } from './sprints';

export interface Area {
  slug: string;
  name: string;
  href: string;
  /** One line (v06 §3), used on the Services hub, "Often paired with" and llms.txt. */
  line: string;
  /** Sub-services as capsules on the Services hub: the six offer names. */
  caps: string[];
  buyAs: { name: string; term?: string; href?: string };
  seeIn?: string;
  page?: AreaPage;
}

export interface AreaPage {
  hero: Hero;
  next: string; // slug of the "Next:" area
  offersLead: string;
  offersSide: string;
  offers: Offer[];
  /** Locked (v06 §3): one "How AI helps here" line, under 20 words, under the offer cards. */
  aiLine: string;
  feature?: Feature;
  /** Extra white section before How to buy it. */
  extra?: { eyebrow: string; title: string; side: string; steps: Step[] };
  buy: BuyPanel;
  paired: [string, string];
  /** 4–6 questions (v06 §6). */
  faq: { q: string; a: string }[];
  cta: Cta;
  description: string;
}

// Hero headlines and the hero's second button: Freeman's comments on the Claude Design site mirror, 6 Dec.
const auditBtn = (style: Btn['style']): Btn => ({ label: 'Get a free audit', href: AUDIT_FREE, style });
/** Locked (v06 §1): the site-wide closing CTA, with the two locked calls to action. */
export const closingCta: Cta = { title: CLOSING_CTA, ctas: [{ label: 'Let’s talk', href: TALK, style: 'teal' }, auditBtn('dark-o')] };
const allSprints: Btn = { label: 'See all sprints', href: '/sprints/', style: 'dark-o' };
const costFaq = (sprint: string) => ({ q: 'What does it cost?', a: `${PRICE_LINE} Buy it as the ${sprint}, with the scope set before we start.` });

export const areas: Area[] = [
  {
    slug: 'brand-identity',
    name: 'Brand Identity',
    href: '/services/brand-identity/',
    line: 'Strategy, identity and the system that holds it together.',
    caps: ['Brand strategy', 'Logo and identity system', 'Brand guidelines', 'Story, messaging and copywriting', 'Branded imagery', 'Print, packaging and merch'],
    buyAs: { name: 'Brand Sprint', term: '2 weeks', href: '/sprints/brand-sprint/' },
    seeIn: 'Ironwood Homes',
    page: {
      description: 'Brand strategy, a logo and identity system and the guidelines that hold it together, from Dunn Creative in Jackson, WY.',
      hero: {
        eyebrow: 'Services · 01 · Brand Identity',
        title: 'Build a brand people *recognize and remember.*',
        // v06 §3: "Rebrand and refresh" leaves the cards and becomes the hero line.
        line: 'Strategy, a logo system and the guidelines that hold it together. For a new business, or one that’s outgrown its look.',
        // v06 §2: area heroes are that area's case study. Ironwood Homes logo system (client work, not AI).
        image: { src: '/work/ironwood-homes/logo-system-bone-on-iron.webp', alt: 'Ironwood Homes logo system: stacked logo, horizontal lockup, monogram and seal in bone on iron', w: 2400, h: 1500, pos: 'center 100%', real: true },
        ctas: [{ label: 'Start a Brand Sprint', href: BRAND_SPRINT, style: 'light' }, { label: 'View Brand Work', href: '/work/ironwood-homes/', style: 'light-o' }],
        height: 520,
      },
      next: 'web-digital',
      offersLead: 'Branding built for clarity, consistency and growth.',
      offersSide: 'Starting from scratch or refining what you have, we build the system a growing business can run on.',
      offers: [
        { name: 'Brand strategy', line: 'Who you’re for, what sets you apart, and the one idea everything else is built on.', caps: ['Positioning session', 'Audience', 'Competitive review', 'Brand architecture'] },
        { name: 'Logo and identity system', line: 'A logo system and visual language that holds up on a website, a truck door or a business card.', caps: ['Primary logo', 'Secondary marks', 'Icon mark', 'Responsive versions', 'Type and color'] },
        { name: 'Brand guidelines', line: 'Clear standards your team, partners and vendors can follow without calling us.', caps: ['Logo use', 'Type and color', 'Image direction', 'Applications'] },
        // v06 §3 renames "Story and messaging". Draft (#68): "and the words" and the Copywriting capsule.
        { name: 'Story, messaging and copywriting', line: 'How you sound: the story, the voice and the words on every page.', caps: ['Brand story', 'Tone of voice', 'Messaging pillars', 'Taglines', 'Website copy'] },
        { name: 'Branded imagery', line: 'How the brand looks in photography, motion and AI-directed images, labelled honestly.', caps: ['Art direction', 'Photo direction', 'AI-directed imagery', 'Motion logo', 'Image library'] },
        // v06 §3: print and packaging move here from Marketing Creative (card lines merged from its two cards).
        { name: 'Print, packaging and merch', line: 'The printed pieces that still matter, and packaging that carries the brand off the screen.', caps: ['Business cards', 'Brochures', 'Signage', 'Packaging', 'Labels', 'Merch'], dark: true },
      ],
      aiLine: 'AI speeds exploration and mockups. Final marks are drawn and decided by people.',
      feature: {
        eyebrow: 'Selected work',
        item: {
          href: '/work/ironwood-homes/',
          // v06 §2: sales pages show real work; the AI-directed mockups stay on the case study.
          img: { src: '/work/ironwood-homes/logo-on-backgrounds.webp', alt: 'Ironwood Homes stacked logo on six brand colors: iron, bronze, steel, timber and bone' },
          label: 'Brand identity · Star Valley, WY',
          title: 'Ironwood *Homes*',
          line: 'Identity, guidelines and AI-directed mockups for a custom home builder in Star Valley.',
          caps: ['Logo and identity system', 'Brand guidelines', 'Branded imagery'],
        },
      },
      buy: {
        eyebrow: 'How to buy it',
        title: 'The Brand Sprint. Two *weeks.*',
        side: 'Fixed scope, fixed date. Everything is yours from day one.',
        // Settled (Freeman): check-ins on days 1, 3, 5, 8 and 10.
        steps: [
          { k: 'Day 1', t: 'Kickoff', p: 'Your answers become the brief.' },
          { k: 'Day 3', t: 'Two directions', p: 'Shown live. You pick one on the call.' },
          { k: 'Day 5', t: 'System review', p: 'Logo, type and color refined.' },
          { k: 'Day 8', t: 'Menu pieces', p: 'Your chosen pieces, adjusted live.' },
          { k: 'Day 10', t: 'Handover', p: 'Guidelines and every file, in your name.' },
        ],
        note: PRICE_LINE,
        ctas: [{ label: 'Start a Brand Sprint', href: BRAND_SPRINT, style: 'teal' }, allSprints],
      },
      paired: ['web-digital', 'content-campaigns'],
      // Draft (#68): answers built only from v06 and the page's own copy.
      faq: [
        costFaq('Brand Sprint'),
        { q: 'How long does it take?', a: 'Two weeks. Two directions on day 3, a finished identity on day 10.' },
        { q: 'Do you do rebrands?', a: 'Yes. For a business that’s outgrown its look, we keep the equity that works and fix what’s holding it back.' },
        { q: 'Who owns the files?', a: 'You do. The guidelines and every file are handed over in your name.' },
        { q: 'How do you use AI?', a: 'AI speeds exploration and mockups. Final marks are drawn and decided by people, and every AI-directed image is labelled.' },
      ],
      cta: closingCta,
    },
  },
  {
    slug: 'web-digital',
    name: 'Web & Digital',
    href: '/services/web-digital/',
    line: 'Sites that look right, load fast and get found.',
    caps: ['Web design', 'Website development', 'Landing pages', 'E-commerce', 'Get found: SEO and AEO', 'Care and updates'],
    buyAs: { name: 'Web Sprint, then Care', term: '2–4 weeks', href: '/sprints/web-sprint/' },
    seeIn: 'Mountain Mind Project',
    page: {
      description: 'Websites and landing pages from Dunn Creative, designed and built to look right, load fast and get found.',
      hero: {
        eyebrow: 'Services · 02 · Web & Digital',
        title: 'Sites that look right, load fast, *and get found.*',
        line: 'For a first site, a redesign or a single landing page. Built on Webflow, Astro or Shopify, whichever your team can run.',
        // v06 §2: Mountain Mind Project screens (client work).
        image: { src: '/images/heroes/web-digital-hero-mountain-mind.webp', alt: 'Mountain Mind Project home page on a laptop, in front of mountains and pines', w: 1600, h: 923, pos: 'center 45%', real: true },
        ctas: [{ label: 'Start a Web Sprint', href: startHref('web'), style: 'light' }, { label: 'View Web Work', href: '/work/mountain-mind-project/', style: 'light-o' }],
        height: 520,
      },
      next: 'content-campaigns',
      offersLead: 'Websites built to look right, load fast and get found.',
      offersSide: 'A first site, a redesign or one landing page, designed and built by the same team.',
      offers: [
        { name: 'Web design', line: 'Sites built around your audience, your content and the one thing you want visitors to do.', caps: ['Sitemap and page goals', 'Wireframes', 'Page design', 'Responsive layouts', 'Design system'] },
        // v06 §3: "Built on Webflow, Astro or Shopify, whichever your team can run."
        { name: 'Website development', line: 'Built on Webflow, Astro or Shopify, whichever your team can run.', caps: ['Webflow', 'Astro', 'Shopify', 'Blog setup', 'Speed and accessibility'] },
        { name: 'Landing pages', line: 'One page, one goal, for a launch, a campaign or an offer.', caps: ['Launch pages', 'Campaign pages', 'Lead forms', 'Test variations'] },
        { name: 'E-commerce', line: 'An online store, so customers can buy from you direct.', caps: ['Store design', 'Product pages', 'Collections', 'Checkout flow'] },
        { name: 'Get found: SEO and AEO', line: 'So people, and the AI tools they ask, can find you.', caps: ['Technical SEO', 'Site structure', 'Schema markup', 'Search-ready copy', 'Local search'] },
        { name: 'Care and updates', line: 'New pages and changes, ordered as you need them, from the team that built the site.', caps: ['New pages', 'Content updates', 'Fixes', 'Performance checks'], dark: true },
      ],
      aiLine: 'AI drafts copy variants and runs checks. Design and build stay human.',
      feature: {
        eyebrow: 'Selected work',
        item: {
          href: '/work/mountain-mind-project/',
          img: { src: '/work/mountain-mind-project/site-devices.webp', alt: 'Mountain Mind Project pages on two tablets' },
          label: 'Web & Digital · Jackson, WY',
          title: 'Mountain Mind *Project*',
          line: 'A full redesign for a mindfulness training company, with our own photography.',
          caps: ['Web design', 'Website development', 'Photography'],
        },
      },
      buy: {
        eyebrow: 'How to buy it',
        title: 'The Web Sprint. Two or four *weeks.*',
        side: 'A landing page in two weeks, or up to five pages in four, live on your domain.',
        steps: [
          { k: 'Day 1', t: 'Kickoff', p: 'Sitemap and page goals agreed.' },
          { k: 'Day 5', t: 'Homepage design', p: 'Shown on a live call, decided on the call.' },
          { k: 'Day 10', t: 'All pages designed', p: 'Every page signed off before the build.' },
          { k: 'Day 15', t: 'Staging review', p: 'The working site on a private link.' },
          { k: 'Day 20', t: 'Live', p: 'Launched on your domain, with a recorded walkthrough.' },
        ],
        note: `A landing page runs the same steps in 10 days. ${PRICE_LINE}`,
        ctas: [{ label: 'Start a Web Sprint', href: startHref('web'), style: 'teal' }, allSprints],
      },
      paired: ['brand-identity', 'content-campaigns'],
      // Draft (#68): answers built only from v06 and the page's own copy.
      faq: [
        costFaq('Web Sprint'),
        { q: 'How long does it take?', a: 'A landing page in two weeks, or up to five pages in four, live on your domain.' },
        { q: 'Which platform do you build on?', a: 'Webflow, Astro or Shopify, whichever your team can run.' },
        { q: 'What happens after launch?', a: 'You own the site. For new pages and changes, Care and updates comes from the team that built it.' },
        { q: 'How do you use AI?', a: 'AI drafts copy variants and runs checks. Design and build stay human.' },
      ],
      cta: closingCta,
    },
  },
  {
    slug: 'content-campaigns',
    name: 'Content & Campaigns',
    href: '/services/content-campaigns/',
    line: 'The ongoing work that keeps a brand in front of people.',
    caps: ['Ad creative', 'Social content', 'Email campaigns', 'Content and copywriting', 'Pitch decks and presentations', 'AI-directed imagery and content at scale'],
    buyAs: { name: 'Creative Retainer, or the Pitch Deck Sprint', term: 'Ongoing', href: '/sprints/creative-retainer/' },
    seeIn: 'Asymbol',
    page: {
      description: 'Ads, social, email, content and pitch decks from Dunn Creative: the ongoing work that keeps a brand in front of people.',
      hero: {
        eyebrow: 'Services · 03 · Content & Campaigns',
        // Drafted 24 Nov for Marketing Creative, still waiting on Freeman's check (CLAUDE.md).
        title: 'One brand. Every channel. *Same standard.*',
        line: 'The ongoing work that keeps a brand in front of people: ads, social, email, content and decks.',
        // v06 §2: the Asymbol launch (client work).
        image: { src: '/work/asymbol/asymbol-x-union-thumb.webp', alt: 'Asymbol × Union 2014/15 limited-edition binding launch, designed by Bryan Iguchi', w: 1600, h: 1010, pos: 'center 40%', real: true },
        ctas: [{ label: 'Start a Creative Retainer', href: startHref('retainer'), style: 'light' }, { label: 'View Campaign Work', href: '/work/asymbol/', style: 'light-o' }],
        height: 520,
      },
      next: 'film-motion',
      offersLead: 'Creative for a launch, a campaign or the everyday work in between.',
      offersSide: 'Designed by the team that knows your brand, so every piece looks like it came from the same place.',
      offers: [
        { name: 'Ad creative', line: 'Static, animated and video ads for every channel, with variations to test.', caps: ['Static ads', 'Animated ads', 'Video ads', 'Size sets', 'Test variations'] },
        { name: 'Social content', line: 'Posts, stories and short motion that look like you on every platform.', caps: ['Static posts', 'Motion posts', 'Stories and reels', 'Templates', 'Launch content'] },
        { name: 'Email campaigns', line: 'Branded templates and campaigns, designed to be read.', caps: ['Email templates', 'Campaign design', 'Newsletters', 'Launch emails'] },
        // Draft (#68): new card from v06 §3.
        { name: 'Content and copywriting', line: 'Articles, product copy and campaign lines, written in your voice.', caps: ['Articles', 'Product copy', 'Campaign lines', 'Website updates'] },
        // v06 §1: the locked Pitch Deck Sprint line.
        { name: 'Pitch decks and presentations', line: 'A clear, senior pitch deck built for the conversation you’re having next.', caps: ['Pitch decks', 'Sales presentations', 'Deck templates', 'Reports'] },
        // From the retired AI Creative area (its "AI imagery" and "Content at scale" cards).
        { name: 'AI-directed imagery and content at scale', line: 'On-brand images, versions and resizes for every channel, directed by a person and labelled honestly.', caps: ['Image libraries', 'Resizes', 'Versions', 'Channel sets', 'Labelled as AI'], dark: true },
      ],
      aiLine: 'AI handles versions, resizes and drafts. A creative director picks what ships. Every AI image is labelled.',
      feature: {
        eyebrow: 'Selected work',
        item: {
          href: '/work/asymbol/',
          img: { src: '/work/asymbol/union-now-available.webp', alt: 'Asymbol × Union binding, Now available social post' },
          label: 'Content & Campaigns · Jackson, WY',
          title: '*Asymbol*',
          line: 'Ads, email, social and a binding launch with Union and Bryan Iguchi.',
          caps: ['Campaign design', 'Email marketing', 'Social media'],
        },
      },
      buy: {
        eyebrow: 'How to buy it',
        title: 'The Creative Retainer. *Ongoing.*',
        side: 'For teams that ship every week. Need one deck? The Pitch Deck Sprint takes a week.',
        steps: [
          { k: 'How it works', t: 'One request at a time', p: 'As many as fit the month.' },
          { k: 'Who does it', t: 'The same senior eye', p: 'On everything, month to month.' },
          { k: 'Or', t: 'The Pitch Deck Sprint', p: 'One week, one deck.' },
        ],
        note: PRICE_LINE,
        ctas: [{ label: 'Start a Creative Retainer', href: startHref('retainer'), style: 'teal' }, { label: 'Start a Pitch Deck Sprint', href: startHref('deck'), style: 'dark-o' }],
      },
      paired: ['brand-identity', 'film-motion'],
      // Draft (#68): answers built only from v06 and the page's own copy. No retainer terms (v06 §4: unconfirmed).
      faq: [
        { q: 'What does it cost?', a: `${PRICE_LINE} Buy it as the Creative Retainer, or the Pitch Deck Sprint for a single deck.` },
        { q: 'How does the retainer work?', a: 'One request at a time, the same senior eye, month to month.' },
        { q: 'We only need a pitch deck. Can we do just that?', a: 'Yes. The Pitch Deck Sprint takes one week: a clear, senior deck built for the conversation you’re having next.' },
        { q: 'Is AI imagery labelled?', a: 'Always. Every AI-made image carries “AI-directed image”, and AI images never stand in for client work.' },
        { q: 'How do you use AI?', a: 'AI handles versions, resizes and drafts. A creative director picks what ships.' },
      ],
      cta: closingCta,
    },
  },
  {
    slug: 'film-motion',
    name: 'Film & Motion',
    href: '/services/film-motion/',
    line: 'Film-grade campaigns, key art and motion for launches.',
    caps: ['Film campaigns', 'Key art and packaging', 'Trailers and cutdowns', 'Titles and intros', 'Motion design'],
    buyAs: { name: 'Film Campaign Sprint', term: '3 weeks', href: '/sprints/film-campaign-sprint/' },
    seeIn: 'Jeremy Jones’ Deeper',
    page: {
      description: 'Film campaigns, key art, trailers and motion from Dunn Creative, for film releases, athlete projects and launches.',
      hero: {
        eyebrow: 'Services · 04 · Film & Motion',
        // Draft (#68): the 24 Nov page's section heading, promoted to the hero.
        title: 'Film-grade campaigns, key art, *and motion.*',
        line: 'For launches: a film, an athlete project or a brand with a release date.',
        // v06 §2 and §6: Deeper key art (client work).
        image: { src: '/work/jeremy-jones-deeper/magazine-ad-landscape.webp', alt: 'Jeremy Jones’ Deeper key art: the film title over a black-and-white mountain face', w: 1200, h: 775, pos: 'center 72%', real: true },
        ctas: [{ label: 'Start a Film Campaign Sprint', href: startHref('film'), style: 'light' }, { label: 'View Film Work', href: '/work/jeremy-jones-deeper/', style: 'light-o' }],
        height: 520,
      },
      next: 'brand-identity',
      // Draft (#68).
      offersLead: 'Everything a release needs, from key art to the last cutdown.',
      offersSide: 'Film marketing from a team that has worked on the films: campaigns, packaging and motion that carry the brand.',
      // v06 §3: five cards. Launch films are added only once one can be shown.
      offers: [
        { name: 'Film campaigns', line: 'The campaign around a release: key art, trailers, ads and launch assets.', caps: ['Campaign plan', 'Key art', 'Trailers', 'Ads', 'Launch assets'] },
        { name: 'Key art and packaging', line: 'Posters, covers and packaging for films and series.', caps: ['Posters', 'Covers', 'Packaging', 'Magazine ads'] },
        { name: 'Trailers and cutdowns', line: 'Trailers, teasers and cutdowns sized for each channel.', caps: ['Trailers', 'Teasers', 'Cutdowns', 'Channel sizes'] },
        { name: 'Titles and intros', line: 'Opening titles and branded intros for film and video.', caps: ['Opening titles', 'Branded intros', 'End cards', 'Lower thirds'] },
        { name: 'Motion design', line: 'Animated graphics, logos and type for screens and social.', caps: ['Logo animation', 'Animated type', 'Social motion', 'Screen graphics'], dark: true },
      ],
      aiLine: 'AI helps with storyboards, cutdowns and resizes. Key art and edits are directed by hand.',
      feature: {
        eyebrow: 'Selected work',
        item: {
          href: '/work/jeremy-jones-deeper/',
          img: { src: '/work/jeremy-jones-deeper/jeremy-jones-deeper-box-wide.webp', alt: 'Deeper special collector’s edition two-disc DVD packaging, front and back' },
          label: 'Film & Motion · Teton Gravity Research',
          title: 'Jeremy Jones’ *Deeper*',
          line: 'Packaging, poster, ads and DVD menu for TGR’s snowboard film Deeper.',
          caps: ['Key art and packaging', 'Magazine ads', 'DVD menu'],
        },
      },
      buy: {
        eyebrow: 'How to buy it',
        title: 'The Film Campaign Sprint. Three *weeks.*',
        side: 'Key art, trailer cutdowns and launch assets for a film or athlete project.',
        // v06 §4 gives the length and the line, not a day plan, so the panel shows what's set and nothing more.
        steps: [
          { k: 'Length', t: 'Three weeks', p: 'Fixed scope, fixed date.' },
          { k: 'You get', t: 'Key art, cutdowns, launch assets', p: 'Sized for each channel.' },
          { k: 'Price', t: 'Fixed', p: PRICE_LINE },
        ],
        ctas: [{ label: 'Start a Film Campaign Sprint', href: startHref('film'), style: 'teal' }, allSprints],
      },
      paired: ['content-campaigns', 'brand-identity'],
      // Draft (#68): answers built only from v06 and the page's own copy. No launch-film claims (v06 §6).
      faq: [
        costFaq('Film Campaign Sprint'),
        { q: 'What’s in the Film Campaign Sprint?', a: 'Key art, trailer cutdowns and launch assets for a film or athlete project, in three weeks.' },
        { q: 'Who is it for?', a: 'Filmmakers, athletes and brands with a release date: a film, a series, a season or a launch.' },
        { q: 'How do you use AI?', a: 'AI helps with storyboards, cutdowns and resizes. Key art and edits are directed by hand.' },
      ],
      cta: closingCta,
    },
  },
];

export const area = (slug: string) => {
  const a = areas.find((x) => x.slug === slug);
  if (!a) throw new Error(`areas.ts: no area "${slug}"`);
  return a;
};
export const areaNumber = (slug: string) => String(areas.findIndex((x) => x.slug === slug) + 1).padStart(2, '0');
