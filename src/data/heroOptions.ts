// DCTASK-81 · Hero options for Freeman to pick (5 Dec 2026). Review page: /explore/hero-options/.
// Per page: the current hero (screenshot of main at a6c2071, 1440px and 390px) and options A/B/C. Images live in
// src/assets/hero-options/. Nothing here changes a live page.
//
// Labels (CLAUDE.md, asset map): real client work carries no tag; Chris's own photographs are credited; anything AI-made
// is tagged "AI-directed image" or "AI-directed mockup" and is never offered as a photo of real work.

export type Kind = 'work' | 'photo-by-chris' | 'photo-of-chris' | 'ai-image' | 'ai-mockup' | 'type-only';

export interface HeroOption {
  key: 'A' | 'B' | 'C';
  /** File name in src/assets/hero-options/ (without .webp), or null for "keep the type-only hero". */
  file: string | null;
  kind: Kind;
  /** Where the image comes from (Dropbox selects folder or repo path). */
  source: string;
  why: string;
  /** object-position at desktop and mobile. */
  pos?: string;
  mpos?: string;
}

export interface HeroPage {
  slug: string;
  route: string;
  name: string;
  eyebrow: string;
  title: string;
  problem: string;
  rec: 'A' | 'B' | 'C';
  recNote?: string;
  options: HeroOption[];
}

const SEL = 'Dropbox 00_Brand-Brain/References/Portfolio-Work/_Website-Selects';
const CD_PHOTOS = `${SEL}/Mountain Mind Project/_website-case-study-selects/Photos by Chris Dunn`;
const CD_OF = 'Dropbox 00_Brand-Brain/References/z_Old-References/Photos-of-Chris-Dunn/Chris-Dunn-Adventure-Outdoors-Wyoming-Photos';
const IH_AI = `${SEL}/Ironwood Homes/…/Brand Image Mockups (AI-directed)`;
const LOWRES = 'Only 800px wide in Dropbox, so it softens at full desktop width: ask Freeman for the original.';

export const TAGS: Record<Kind, string | null> = {
  work: null,
  'photo-by-chris': 'Photo: Chris Dunn',
  'photo-of-chris': 'Photo of Chris Dunn',
  'ai-image': 'AI-directed image',
  'ai-mockup': 'AI-directed mockup',
  'type-only': null,
};

export const heroPages: HeroPage[] = [
  {
    slug: 'services', route: '/services/', name: 'Services hub', eyebrow: 'Services', title: 'Everything a brand needs. One studio.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'case-studies-four-strips', kind: 'work', source: 'Composed from repo public/work/ (Ironwood, Deeper, Asymbol, Mountain Mind)', why: 'All four case studies in one frame: the range of the studio, all real client work.' },
      { key: 'B', file: 'chris-backcountry-snowboard-teton', kind: 'photo-of-chris', source: CD_OF, why: 'Founder-led and rooted in Jackson, WY; a real, high-resolution photo.', pos: 'center 35%', mpos: '72% center' },
      { key: 'C', file: 'ai-directed-services-moons', kind: 'ai-image', source: 'Repo public/images/services-hero-moons.webp (Freeman’s 27 Nov pick)', why: 'Freeman’s own picked image; v06 §2 took moon imagery off sales pages, so this only returns if he overrules that.' },
    ],
  },
  {
    slug: 'services--brand-identity', route: '/services/brand-identity/', name: 'Brand Identity', eyebrow: 'Services · 01 · Brand Identity', title: 'A brand that lasts.',
    problem: 'Ironwood logo-system sheet: the logos and wordmarks fight the headline.',
    rec: 'A', recNote: 'A for the look; B if Freeman wants strictly real, printed work.',
    options: [
      { key: 'A', file: 'ironwood-mockup-monogram-iron-on-wood', kind: 'ai-mockup', source: IH_AI + ' · IH-Logo-1-Brand-Mockup-2-12', why: 'One Ironwood mark in iron on dark wood: the identity reads at a glance and leaves dark space for the type.', pos: 'center 40%' },
      { key: 'B', file: 'ironwood-business-cards', kind: 'work', source: 'Repo public/work/ironwood-homes/business-cards.webp (from the print proof)', why: 'The real Ironwood business cards: finished identity work, no AI.', pos: 'center 45%' },
      { key: 'C', file: 'ironwood-mockup-monogram-leather', kind: 'ai-mockup', source: IH_AI + ' · IH-Logo-1-Brand-Mockup-10', why: 'Monogram pressed into leather: warm and tactile, one mark only.', pos: 'center 45%' },
    ],
  },
  {
    slug: 'services--web-digital', route: '/services/web-digital/', name: 'Web & Digital', eyebrow: 'Services · 02 · Web & Digital', title: 'A website that works.',
    problem: 'Laptop mockup: the site’s own nav and headline sit right behind ours and read as noise.',
    rec: 'A',
    options: [
      { key: 'A', file: 'mmp-site-devices', kind: 'work', source: 'Repo public/work/mountain-mind-project/site-devices.webp', why: 'The live Mountain Mind site on phone and tablet in the pines: real web work, screens small enough not to compete.', pos: 'center 40%' },
      { key: 'B', file: 'cd-photo-teton-snow', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-21.jpg', why: 'Chris’s Teton photograph that the Mountain Mind site is built around. ' + LOWRES, pos: 'center 40%' },
      { key: 'C', file: 'mmp-site-tablets', kind: 'work', source: 'Repo public/work/mountain-mind-project/site-tablets.webp', why: 'Two tablet pages from the Mountain Mind build; cleaner, but on white.', pos: 'center 25%' },
    ],
  },
  {
    slug: 'services--content-campaigns', route: '/services/content-campaigns/', name: 'Content & Campaigns', eyebrow: 'Services · 03 · Content & Campaigns', title: 'One brand, every channel.',
    problem: 'Asymbol × Union thumbnail: its own headline sits above ours.',
    rec: 'A',
    options: [
      { key: 'A', file: 'asymbol-campaign-board', kind: 'work', source: 'Composed from repo public/work/asymbol/ (social, launch, featured artist)', why: 'Three Asymbol pieces side by side: literally one brand across channels.', pos: 'center', mpos: 'center' },
      { key: 'B', file: 'asymbol-union-binding-crop', kind: 'work', source: `${SEL}/Asymbol/_website-case-study-selects/Social Media Promo Images/asymbol-union-iguchi-bindings.jpg (cropped)`, why: 'The Union binding launch art without its headline: product, rider, mountains.', pos: 'center 30%' },
      { key: 'C', file: 'gu-print-ad-rider-crop', kind: 'work', source: 'Repo public/work/gu-energy/ (print ad, photo area only)', why: 'GU Energy, already on the Work page: an outdoor brand in motion. Photo is GU’s, the ad is ours.', pos: 'center 30%' },
    ],
  },
  {
    slug: 'services--film-motion', route: '/services/film-motion/', name: 'Film & Motion', eyebrow: 'Services · 04 · Film & Motion', title: 'Film and motion, directed.',
    problem: 'Deeper key art: the blue title and credits sit under our headline (the README already says it distorts as a hero).',
    rec: 'A',
    options: [
      { key: 'A', file: 'deeper-box-inside-notes', kind: 'work', source: 'Repo public/work/jeremy-jones-deeper/box-inside.webp', why: 'Inside of the Deeper box with Jeremy’s handwritten route notes: real packaging, no title in the way.', pos: 'center 70%', mpos: '55% 70%' },
      { key: 'B', file: 'deeper-poster-spines-crop', kind: 'work', source: `${SEL}/Jeremy Jones Deeper/other-assets/Marketing Collateral/TGR-Deeper-Poster-V2-01.jpg (detail)`, why: 'Detail of the Deeper poster below the title: the spines and camp, no type.', pos: 'center 40%' },
      { key: 'C', file: 'deeper-dvd-menu-chapters', kind: 'work', source: 'Repo public/work/jeremy-jones-deeper/dvd-menu-chapters.webp', why: 'The DVD menu we designed; the menu text still shows, so weakest of the three.', pos: 'center 80%' },
    ],
  },
  {
    slug: 'sprints', route: '/sprints/', name: 'Sprints', eyebrow: 'Sprints', title: 'Senior work, on a fixed date.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'cd-photo-snow-ridge-track', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-18.jpg', why: 'A set track up a snow ridge: a clear route to a fixed top. ' + LOWRES, pos: 'center 55%' },
      { key: 'B', file: 'ai-directed-sprints-galaxy', kind: 'ai-image', source: 'Repo public/images/sprints-hero-galaxy.webp (Freeman’s 25 Nov pick)', why: 'Freeman’s own Sprints image from design round A, if he wants it back.' },
      { key: 'C', file: 'cd-photo-trail-skier', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-19.jpg', why: 'Skier on a trail under the peaks: someone already on the way. ' + LOWRES, pos: 'center 60%' },
    ],
  },
  {
    slug: 'sprints--audit', route: '/sprints/audit/', name: 'Audit', eyebrow: 'Sprints · 01 · Audit', title: 'Start here if you’re not sure.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'cd-photo-pinnacle-bird', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-20.jpg', why: 'A bird over a rock pinnacle: the view from above, which is what an audit gives. ' + LOWRES, pos: 'center 45%' },
      { key: 'B', file: 'cd-photo-granite-peaks', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-16.jpg', why: 'Granite ridges seen from high up: calm, wide, one look at the whole range. ' + LOWRES, pos: 'center 50%' },
      { key: 'C', file: null, kind: 'type-only', source: 'Current hero', why: 'Keep type-only, per v06 §2, if Freeman prefers the free Audit to stay plain.' },
    ],
  },
  {
    slug: 'sprints--brand-sprint', route: '/sprints/brand-sprint/', name: 'Brand Sprint', eyebrow: 'Sprints · 02 · Brand Sprint', title: 'A brand in ten working days.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'ironwood-mockup-entrance-sign', kind: 'ai-mockup', source: IH_AI + ' · IH-Logo-1-Brand-Mockup-3-3', why: 'The Ironwood identity on an entrance sign: what a finished brand looks like in use. Tagged as a mockup.', pos: 'center 55%', mpos: '30% center' },
      { key: 'B', file: 'ironwood-mockup-monogram-leather', kind: 'ai-mockup', source: IH_AI + ' · IH-Logo-1-Brand-Mockup-10', why: 'Monogram in leather; use only if Brand Identity takes option A or B.', pos: 'center 45%' },
      { key: 'C', file: 'ai-directed-sprints-galaxy-2', kind: 'ai-image', source: 'Repo public/images/sprints-hero-galaxy-2.webp (Freeman’s Brand Sprint pick, 25 Nov)', why: 'Freeman’s own diagonal galaxy from the picked Brand Sprint artboard.', pos: 'center 15%' },
    ],
  },
  {
    slug: 'sprints--web-sprint', route: '/sprints/web-sprint/', name: 'Web Sprint', eyebrow: 'Sprints · 03 · Web Sprint', title: 'Live on your domain in four weeks.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'mmp-site-tablets', kind: 'work', source: 'Repo public/work/mountain-mind-project/site-tablets.webp', why: 'Mountain Mind pages on tablets: a site that shipped. Pairs with option A on Web & Digital without repeating it.', pos: 'center 25%' },
      { key: 'B', file: 'cd-photo-valley-cliff', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-17.jpg', why: 'Cliff edge over the valley: the launch moment. ' + LOWRES, pos: 'center 50%', mpos: '20% center' },
      { key: 'C', file: 'mmp-site-devices', kind: 'work', source: 'Repo public/work/mountain-mind-project/site-devices.webp', why: 'Same devices shot as Web & Digital A; use only if that page takes B or C.', pos: 'center 40%' },
    ],
  },
  {
    slug: 'sprints--pitch-deck-sprint', route: '/sprints/pitch-deck-sprint/', name: 'Pitch Deck Sprint', eyebrow: 'Sprints · 04 · Pitch Deck Sprint', title: 'A clear, senior pitch deck built for the conversation you’re having next.',
    problem: 'Grey type-only placeholder box. No deck work in the four case studies: no good real-work option.',
    rec: 'C', recNote: 'No good option: keep type-only until Freeman supplies deck work he can show.',
    options: [
      { key: 'A', file: 'cd-photo-teton-panorama', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-22.jpg', why: 'The Teton range, clear sky: stands in for “clarity”, not deck work. ' + LOWRES, pos: 'center 40%' },
      { key: 'B', file: 'cd-photo-granite-peaks', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-16.jpg', why: 'Use only if Audit takes A. ' + LOWRES, pos: 'center 50%' },
      { key: 'C', file: null, kind: 'type-only', source: 'Current hero', why: 'Honest until there is real deck work to show; the long headline also needs the room.' },
    ],
  },
  {
    slug: 'sprints--film-campaign-sprint', route: '/sprints/film-campaign-sprint/', name: 'Film Campaign Sprint', eyebrow: 'Sprints · 05 · Film Campaign Sprint', title: 'A film campaign in three weeks.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'deeper-poster-spines-crop', kind: 'work', source: `${SEL}/Jeremy Jones Deeper/other-assets/Marketing Collateral/TGR-Deeper-Poster-V2-01.jpg (detail)`, why: 'Detail of the Deeper poster: release key art, without its title. Differs from Film & Motion A.', pos: 'center 40%' },
      { key: 'B', file: 'deeper-dvd-menu-chapters', kind: 'work', source: 'Repo public/work/jeremy-jones-deeper/dvd-menu-chapters.webp', why: 'The release’s DVD menu; menu text still shows.', pos: 'center 80%' },
      { key: 'C', file: 'deeper-box-inside-notes', kind: 'work', source: 'Repo public/work/jeremy-jones-deeper/box-inside.webp', why: 'Use only if Film & Motion takes B or C.', pos: 'center 70%' },
    ],
  },
  {
    slug: 'sprints--ai-workflow-sprint', route: '/sprints/ai-workflow-sprint/', name: 'AI Workflow Sprint', eyebrow: 'Sprints · 06 · AI Workflow Sprint', title: 'Our pipeline, your team.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'ai-directed-ai-for-teams', kind: 'ai-image', source: 'Repo public/images/heroes/ai-for-teams-hero.webp (Freeman’s, 27 Nov)', why: 'Freeman’s AI for Teams image: an AI sprint is the one place an AI-directed hero is the honest choice.' },
      { key: 'B', file: 'ai-directed-ai-creative', kind: 'ai-image', source: 'Repo public/images/heroes/ai-creative-hero.webp (Freeman’s, 27 Nov)', why: 'Freeman’s AI Creative image; use only if the AI page doesn’t take it.' },
      { key: 'C', file: null, kind: 'type-only', source: 'Current hero', why: 'Keep type-only per v06 §2.' },
    ],
  },
  {
    slug: 'sprints--creative-retainer', route: '/sprints/creative-retainer/', name: 'Creative Retainer', eyebrow: 'Sprints · 07 · Creative Retainer', title: 'The same senior eye, month to month.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'asymbol-union-binding-crop', kind: 'work', source: `${SEL}/Asymbol/_website-case-study-selects/Social Media Promo Images/asymbol-union-iguchi-bindings.jpg (cropped)`, why: 'Asymbol was ongoing work (ads, email, social, launches): the retainer story in one launch.', pos: 'center 30%' },
      { key: 'B', file: 'asymbol-campaign-board', kind: 'work', source: 'Composed from repo public/work/asymbol/', why: 'Use only if Content & Campaigns takes B or C.' },
      { key: 'C', file: 'gu-print-ad-rider-crop', kind: 'work', source: 'Repo public/work/gu-energy/ (print ad, photo area only)', why: 'GU Energy, already on the Work page.', pos: 'center 30%' },
    ],
  },
  {
    slug: 'contact', route: '/contact/', name: 'Contact', eyebrow: 'Contact', title: 'Tell us what you’re building.',
    problem: 'Grey type-only placeholder box.',
    rec: 'A',
    options: [
      { key: 'A', file: 'chris-fly-fishing-green-river', kind: 'photo-of-chris', source: CD_OF, why: 'Chris on the Green River, Wyoming: the person you will be talking to, a real photo.', pos: 'center 35%', mpos: '40% center' },
      { key: 'B', file: 'chris-backcountry-snowboard-teton', kind: 'photo-of-chris', source: CD_OF, why: 'Chris in Grand Teton National Park; use only if the Services hub takes A or C.', pos: 'center 35%', mpos: '72% center' },
      { key: 'C', file: 'ai-directed-contact-moon', kind: 'ai-image', source: 'Repo public/images/heroes/contact-hero-cd-moon.webp (proposed 27 Nov)', why: 'The image proposed for Contact in design round A.' },
    ],
  },
  {
    slug: 'ai', route: '/ai/', name: 'AI', eyebrow: 'AI Creative', title: 'Senior creative direction. AI in the production line.',
    problem: 'Still the 24 Nov V2 layout with the placeholder mountain; not on the A template yet.',
    rec: 'A',
    options: [
      { key: 'A', file: 'ai-directed-ai-creative', kind: 'ai-image', source: 'Repo public/images/heroes/ai-creative-hero.webp (Freeman’s, 27 Nov)', why: 'Freeman’s AI Creative image, labelled: the right page for it.' },
      { key: 'B', file: 'ai-directed-ai-for-teams', kind: 'ai-image', source: 'Repo public/images/heroes/ai-for-teams-hero.webp (Freeman’s, 27 Nov)', why: 'Use only if the AI Workflow Sprint doesn’t take it.' },
      { key: 'C', file: 'cd-photo-granite-peaks', kind: 'photo-by-chris', source: CD_PHOTOS + ' · mmp-16.jpg', why: 'A real photograph for contrast with the AI copy. ' + LOWRES, pos: 'center 50%' },
    ],
  },
];

/** Pages checked and left alone: their heroes already work. */
export const okPages = [
  'Home (/) · Freeman’s book image, AI-directed, tagged',
  'About (/about/) · galaxy B&W, AI-directed, tagged (About v3 pick)',
  'Work (/work/) · armor image, AI-directed, tagged',
  'Lab (/lab/) and Celtic / triskele post · Freeman’s Triskele Worlds art, tagged',
  'Case studies (/work/<slug>/) · kept as live by Freeman’s 27 Nov call',
  'AI statement and Privacy · text pages with no image hero',
];
