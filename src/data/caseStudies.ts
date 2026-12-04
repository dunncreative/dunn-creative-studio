// The four case studies on the site (Freeman, 24 Nov: "Should only be 4 for now").
// Copy: Client Zero case study copy v03 (Dropbox 03_Work/dunncreative_clientzero_case-study-copy_v03.md),
// used as written. No quotes, results or numbers, by design.
// Images: Freeman's selects from each project's _website-case-study-selects folder (Dropbox, Brand Brain
// Portfolio-Work/_Website-Selects), converted to WebP in public/work/<slug>/, plus the earlier copies already
// there that came from the same selects. Mountain Mind: three pages of the website and marketing plan PDF,
// rendered as images. Asymbol: the Union bindings newsletter is in the selects twice; it is used once.
// Ironwood Homes: every scene mockup is AI-made (the AI-Directed Brand Imagery folder) and carries an AI
// label (ai: true). The business card is Dunn Creative's own design, not an AI mockup (Freeman, 29 Nov), so it
// sits in its own chapter with no AI label. The Logo design tiles are cut from logo-suite-light (Freeman, 29 Nov).
// 30 Nov (Freeman, case study v7): brand-book hero, six-up logo system in Ironwood's official colors, and no
// entrance-sign image anywhere; the card is the iron-letters wall mockup.
// 30 Nov (task #65): Business Cards & Letterhead sits above In use: card front and back (rendered from the
// print proof PDF, cropped to trim), then the bronze, gray and iron black letterheads. No AI label.

export interface CsImage { src: string; alt: string; w: number; h: number; caption?: string; ai?: boolean }
/** Condensed overview (Freeman, 30 Nov): an italic statement with one accent phrase, then three short columns. */
export interface CsIntro {
  statement: string; accent: string; cols: [string, string][];
  /** Accent phrase colour (DCTASK-75, Freeman 3 Dec). Default #A87A4F (Ironwood v8's bronze). */
  color?: string;
  /** No width cap on the statement, so it sits on one or two lines (Mountain Mind, Asymbol; Freeman 3 Dec). */
  wide?: boolean;
}
/** caption: one caption for the whole chapter, shown under its images (Ironwood cards and letterhead, 30 Nov). */
export interface CsChapter { id: string; title: string; text?: string; intro?: CsIntro; note?: string; images?: CsImage[][]; caption?: string; held?: string; tags?: string[] }
/** Brand-book hero (Freeman, 30 Nov, case study v7): a light panel with the title, line, the client's monogram
 *  and the facts, in place of the lead image. The rail then shows only the chapters. */
export interface BrandHero {
  accent: string; monogram: CsImage; bg?: string;
  /** Second hero button label (Deeper v3, Freeman 30 Nov). Default 'Start a project'; Ironwood sets 'Start a brand project'. */
  cta?: string;
  /** Larger image with a soft drop shadow (Deeper v3's DVD box). Off by default, so Ironwood's monogram is unchanged. */
  large?: boolean;
}
/** Case hero (Freeman's 3 Dec picks: Mountain Mind Project v2b, Asymbol v2a; DCTASK-75): eyebrow, title with one
 *  italic accent word, the title line and two buttons. No facts in the hero; they stay in the left rail, and there's
 *  no All work / Next row under it.
 *  'split': a light panel, text left and the image right in a 16px-rounded frame.
 *  'photo': a black panel, the image anchored right (cropped at the top) under a black fade from the left. */
export interface CaseHero {
  variant: 'split' | 'photo';
  accent: string; image: CsImage; bg: string;
  /** Second button, outlined. Default 'Start a project' to the contact form (TALK). */
  cta?: string; ctaHref?: string;
}
export interface CaseStudy {
  slug: string;
  title: string;
  category: string; // Work filter: Branding | Websites | Campaigns
  titleLine: string;
  summary: string;
  card: CsImage;
  hero: CsImage;
  /** Lead image framing: 'cover' fills a 16:9 frame; 'contain' shows the whole piece on a dark frame. */
  heroFit?: 'cover' | 'contain';
  facts: [string, string][];
  liveUrl?: string;
  chapters: CsChapter[];
  brandHero?: BrandHero;
  caseHero?: CaseHero;
}

const iw = (f: string, w: number, h: number, alt: string, caption?: string, ai = false): CsImage => ({ src: `/work/ironwood-homes/${f}`, w, h, alt, caption, ai });
const mm = (f: string, w: number, h: number, alt: string, caption?: string): CsImage => ({ src: `/work/mountain-mind-project/${f}`, w, h, alt, caption });
const dp = (f: string, w: number, h: number, alt: string, caption?: string): CsImage => ({ src: `/work/jeremy-jones-deeper/${f}`, w, h, alt, caption });
const as = (f: string, w: number, h: number, alt: string, caption?: string): CsImage => ({ src: `/work/asymbol/${f}`, w, h, alt, caption });

export const caseStudies: CaseStudy[] = [
  {
    slug: 'jeremy-jones-deeper',
    title: "Jeremy Jones' Deeper",
    category: 'Campaigns',
    titleLine: 'Packaging a film that goes past the lifts.',
    summary: "Packaging, poster, ads and DVD menu for TGR's snowboard film Deeper.",
    card: dp('jeremy-jones-deeper.webp', 1400, 1054, 'Deeper key art: the film title over a black-and-white mountain face'),
    hero: dp('jeremy-jones-deeper.webp', 1400, 1054, 'Deeper key art: the film title over a black-and-white mountain face'),
    heroFit: 'contain',
    brandHero: { accent: 'Deeper', monogram: dp('deeper-box-3d.webp', 491, 800, 'Deeper DVD box: the film title over a black-and-white mountain face'), bg: '#ECEDEE', large: true },
    facts: [['For', 'Teton Gravity Research'], ['Made', 'In-house at Teton Gravity Research'], ['Services', 'Art direction, packaging, poster, magazine ads, DVD menu, marketing collateral']],
    chapters: [
      { id: 'project', title: 'The project', text: "Deeper is Teton Gravity Research's snowboard film with Jeremy Jones, the first in the Deeper, Further, Higher trilogy, following top freeriders past the reach of helicopters, snowmobiles and lifts into untouched terrain. Chris made the work in-house as TGR's Creative Director, with Jeremy and Director of Photography and Producer Chris Edmands, building the look from the trip photographers' images and frames from the film: DVD packaging, poster, magazine ads, DVD menu and release collateral." },
      { id: 'packaging', title: 'Packaging and ads', images: [
        [dp('jeremy-jones-deeper-box-wide.webp', 1239, 800, 'Deeper DVD packaging, back and front covers', 'DVD packaging, back and front.')],
        [dp('box-inside.webp', 1239, 800, 'Inside of the Deeper DVD box: a black-and-white mountain photo covered in hand-drawn notes, with tents at the bottom', 'Inside the box, with Jeremy’s hand-drawn notes.')],
        [dp('box-art-front.webp', 589, 800, 'Deeper DVD cover art, front, labelled Special Collectors Edition 2 Disc Set', 'Cover art, front.'), dp('box-art-back.webp', 589, 800, 'Deeper DVD cover art, back, with the film description and credits', 'Cover art, back.')],
        [dp('disc-feature.webp', 500, 500, 'Deeper feature film disc with a snowboarder on a snow ridge', 'Feature film disc.'), dp('disc-bonus.webp', 500, 500, 'Deeper bonus disc with a climber in a red jacket and a close-up face', 'Bonus disc.')],
        [dp('jeremy-jones-deeper-magazine-ad.webp', 662, 880, 'Deeper magazine ad, portrait format', 'Magazine ad.'), dp('magazine-ad-landscape.webp', 1200, 775, 'Deeper magazine ad in a landscape format, the film title over a fluted mountain face', 'Magazine ad, landscape.')],
        [dp('dvd-menu-main.webp', 2400, 1350, 'Deeper DVD main menu: the film title over a snowy forest with Play, Chapters and Extras', 'DVD menu: main.'), dp('dvd-menu-chapters.webp', 2400, 1350, 'Deeper DVD chapters menu listing the movie chapters', 'DVD menu: chapters.')],
        [dp('dvd-menu-extras.webp', 2400, 1350, 'Deeper DVD extra features menu', 'DVD menu: extras.'), dp('dvd-menu-unplugged.webp', 2400, 1350, 'Deeper Unplugged DVD menu listing short segments', 'DVD menu: Deeper Unplugged.')],
      ] },
      { id: 'delivered', title: 'What Chris made', tags: ['Art direction', 'Packaging', 'Poster', 'Magazine ads', 'DVD menu', 'Marketing collateral'] },
      { id: 'delivered', title: 'What we delivered', tags: ['Art direction', 'Packaging', 'Poster', 'Magazine ads', 'DVD menu', 'Marketing collateral'] },
    ],
  },
  {
    slug: 'ironwood-homes',
    title: 'Ironwood Homes',
    category: 'Branding',
    titleLine: 'A brand as enduring as the homes.',
    summary: 'Brand identity for a custom home builder serving Star Valley, Wyoming.',
    card: iw('mockup-iron-letters-wall.webp', 1280, 960, 'Ironwood Homes stacked logo in hammered iron letters on a weathered wood wall', undefined, true),
    hero: iw('mockup-iron-letters-wall.webp', 1280, 960, 'Ironwood Homes stacked logo in hammered iron letters on a weathered wood wall', undefined, true),
    brandHero: { accent: 'Homes', monogram: iw('monogram-iron.webp', 1080, 1532, 'The IH monogram in iron black'), bg: '#EDEAE4', cta: 'Start a brand project' },
    facts: [['Client', 'Ironwood Homes'], ['Location', 'Afton, Wyoming'], ['Industry', 'Custom home building'], ['Brand words', 'Strong, Authentic, Premium, Enduring']],
    chapters: [
      { id: 'project', title: 'The project', text: "Ironwood Homes is a custom home builder in Afton, Wyoming, building new homes and remodels across Star Valley with honest materials and a real respect for each client's budget. The team came to us with an initial concept, industrial, rustic, hand-forged and Western, and we made it strong: a flexible logo system built around a primary vertical logo, a palette drawn from the materials Ironwood builds with, and a quick-reference brand guide that keeps every touchpoint consistent." },
      { id: 'logo', title: 'Logo design', images: [
        [iw('logo-stacked.webp', 2400, 1500, 'Ironwood Homes stacked logo in iron black on bone white: the IH monogram over the Ironwood Homes wordmark', 'The stacked logo, the primary mark.')],
        [iw('logo-monogram.webp', 1600, 1200, 'The IH monogram in iron black on bone white', 'The IH monogram.'), iw('logo-horizontal.webp', 1600, 1200, 'Ironwood Homes horizontal logo in iron black on bone white', 'The horizontal logo.')],
      ] },
      { id: 'identity', title: 'The logo system', note: 'Vertical (primary), horizontal, IH monogram and circular badge, in every brand color pairing.', images: [
        [iw('logo-system-iron-on-bone.webp', 2400, 1500, 'Ironwood Homes logo system, iron black on bone white: vertical logo, horizontal logo, IH monogram and circular badge', 'Iron black on bone white.'), iw('logo-system-bone-on-iron.webp', 2400, 1500, 'Ironwood Homes logo system, bone white on iron black: vertical logo, horizontal logo, IH monogram and circular badge', 'Bone white on iron black.')],
        [iw('logo-system-timber-on-bronze.webp', 2400, 1500, 'Ironwood Homes logo system, timber brown on burnished bronze: vertical logo, horizontal logo, IH monogram and circular badge', 'Timber brown on burnished bronze.'), iw('logo-system-bronze-on-timber.webp', 2400, 1500, 'Ironwood Homes logo system, burnished bronze on timber brown: vertical logo, horizontal logo, IH monogram and circular badge', 'Burnished bronze on timber brown.')],
        [iw('logo-system-steel-on-parchment.webp', 2400, 1500, 'Ironwood Homes logo system, weathered steel on parchment: vertical logo, horizontal logo, IH monogram and circular badge', 'Weathered steel on parchment.'), iw('logo-system-iron-on-steel.webp', 2400, 1500, 'Ironwood Homes logo system, iron black on weathered steel: vertical logo, horizontal logo, IH monogram and circular badge', 'Iron black on weathered steel.')],
      ] },
      { id: 'cards', title: 'Business Cards & Letterhead', caption: 'Business card, front and back, and letterhead. Designed by Dunn Creative. The card was set up with the printer, with the IH emblem embossed on the front.', images: [
        [iw('business-card-front.webp', 1750, 1000, 'Ironwood Homes business card, front: the iron IH logo and Ironwood Homes wordmark on weathered wood'), iw('business-card-back.webp', 1750, 1000, 'Ironwood Homes business card, back: Cory Bergquist, Founder & Craftsman, with phone, email, website and Afton, Wyoming')],
        [iw('letterhead-bronze.webp', 1300, 1682, 'Ironwood Homes letterhead with the stacked logo in burnished bronze'), iw('letterhead-gray.webp', 1300, 1682, 'Ironwood Homes letterhead with the stacked logo in gray'), iw('letterhead-iron-black.webp', 1300, 1682, 'Ironwood Homes letterhead with the stacked logo in iron black')],
      ] },
      { id: 'inuse', title: 'In use', note: 'Every scene in this chapter is an AI-directed mockup, made to show the identity on real touchpoints.', images: [
        [iw('mockup-iron-letters-wall-16x9.webp', 1600, 900, 'Ironwood Homes stacked logo in hammered iron letters on a weathered wood wall', 'Wall sign.', true)],
        [iw('mockup-truck-door.webp', 1248, 832, 'Ironwood Homes horizontal logo on the door of a dark pickup truck', 'Truck door.', true), iw('mockup-embossed.webp', 1312, 784, 'Ironwood Homes vertical logo embossed on a dark textured surface', 'Embossed.', true)],
        [iw('mockup-monogram-steel.webp', 1168, 880, 'Timber IH monogram mounted on scratched dark steel', 'Monogram in timber on steel.', true), iw('mockup-monogram-burned.webp', 1248, 832, 'IH monogram burned into weathered wood boards, with glowing embers at the edges', 'Monogram burned into wood.', true)],
        [iw('mockup-monogram-leather.webp', 1248, 832, 'IH monogram debossed into brown leather', 'Monogram in leather.', true), iw('mockup-cap-patch.webp', 1216, 848, 'Brown trucker cap with a leather patch carrying the vertical Ironwood Homes logo', 'Leather-patch cap.', true)],
        [iw('mockup-cap-charcoal.webp', 1184, 880, 'Charcoal cap with the vertical Ironwood Homes logo embroidered in white', 'Embroidered cap.', true), iw('mockup-tee-folded.webp', 1168, 880, 'Folded olive tee with the vertical Ironwood Homes logo, on a wooden barrel', 'Folded tee.', true)],
      ] },
      { id: 'delivered', title: 'What we delivered', tags: ['Logo system', 'Color palette', 'Typography', 'Material inspiration', 'Business cards and letterhead', 'Brand guide', 'Production files (AI, EPS, SVG, PDF, PNG, JPG)'] },
    ],
  },
  {
    slug: 'asymbol',
    title: 'Asymbol',
    category: 'Campaigns',
    titleLine: 'Art-led marketing for a gallery that lives on the mountain.',
    summary: 'Ads, email, social and a binding launch with Union and Bryan Iguchi.',
    card: as('asymbol-x-union-thumb.webp', 1600, 1010, 'Asymbol × Union 2014/15 limited-edition binding, designed by Bryan Iguchi'),
    hero: as('bi_asymbolxunion_teaser_social.webp', 1000, 1000, 'Teaser image for the Asymbol × Union limited-edition binding, designed by Bryan Iguchi'),
    heroFit: 'contain',
    // Case hero v2a (Freeman, 3 Dec). The image is cropped at the top to hide its own headline.
    caseHero: { variant: 'photo', accent: 'Asymbol', image: as('union-now-available.webp', 1000, 1000, 'Asymbol × Union limited-edition binding, designed by Bryan Iguchi: “Now available”'), bg: '#000' },
    facts: [['Client', 'Asymbol'], ['Location', 'Jackson Hole, Wyoming'], ['Services', 'Campaign design, email marketing, social media, magazine ads, marketing collateral, t-shirt graphics']],
    chapters: [
      // Draft for Freeman (DCTASK-75): the intro statement and three columns are condensed from case study copy v03
      // (the paragraph that was here). Text as in his 3 Dec scratch (asIntro). No quotes, results or numbers.
      { id: 'project', title: 'The project', intro: { statement: 'A binding launch that read as', accent: 'one story on every channel.', color: '#2E9BE0', wide: true, cols: [
        ['The client', 'An online store and art gallery in Jackson Hole, Wyoming, built around the art and artists of snowboarding.'],
        ['Our role', "Marketing design partner: magazine ads, social imagery, email newsletters and t-shirt graphics that carried the gallery's look from print to inbox."],
        ['The launch', 'The Asymbol × Union "Undefeated Spirit" binding with Bryan Iguchi: tease and launch imagery, social posts, a Facebook takeover and the email campaigns.'],
      ] } },
      { id: 'launch', title: 'The Union launch', images: [
        [as('bi_asymbolxunion_teaser_social.webp', 1000, 1000, 'Teaser image for the Asymbol × Union limited-edition binding, designed by Bryan Iguchi', 'Tease.'), as('union-teaser-2.webp', 1000, 1000, 'Second teaser: the binding highback in blue light, with Bryan Iguchi’s signature and “Launching soon”', 'Second tease.')],
        [as('bi_asymbolxunion_teaser3_social12.webp', 1000, 1000, 'Social post announcing the launch day of the Asymbol × Union binding', 'Launch day.'), as('union-now-available.webp', 1000, 1000, 'Launch image: a rider adjusting the binding in the snow above a pair of the blue bindings, “Now available”', 'Now available.')],
        [as('mobile-marketing-instagram-1.webp', 305, 600, 'The binding campaign as an Instagram post on a phone', 'On Instagram.'), as('union-email.webp', 772, 2400, 'Asymbol email newsletter announcing the Asymbol × Union binding, with product photos', 'Launch email.')],
      ] },
      { id: 'ads', title: 'Magazine ads', images: [
        [as('asymbol-snowboard-art-magazine-ad.webp', 1200, 1437, 'Asymbol magazine ad with black-and-white snowboard art'), as('jamie-lynn-art-gallery-snowboard-ad-asymbol.webp', 1200, 1437, 'Asymbol gallery magazine ad featuring an artist and a painting')],
      ] },
      { id: 'social', title: 'Social and email', images: [
        [as('social-featured-artist.webp', 800, 800, 'Instagram post featuring artist Mike Parillo, with his painting and photos of him at work'), as('social-curated-by-ian-walsh.webp', 800, 800, 'Instagram post: Curated by Ian Walsh, with a wave photo and his portrait')],
        [as('social-curated-by-pat-moore.webp', 600, 600, 'Instagram post: Curated by Pat Moore, with his portrait in front of a park sign'), as('social-art-of-flight.webp', 600, 600, 'Instagram post for The Art of Flight collection over a black-and-white mountain')],
        [as('social-apparel-restock.webp', 966, 966, 'Social post for Alpha Series apparel back in stock: tees and hoodies with artist graphics')],
        [as('email-gift-guide.webp', 734, 2088, 'Asymbol holiday gift guide email'), as('email-black-friday.webp', 734, 2030, 'Asymbol Black Friday specials email')],
      ] },
      { id: 'delivered', title: 'What we delivered', tags: ['Campaign design', 'Email marketing', 'Social media', 'Magazine ads', 'Marketing collateral', 'T-shirt graphics'] },
    ],
  },
  {
    slug: 'mountain-mind-project',
    title: 'Mountain Mind Project',
    category: 'Websites',
    titleLine: 'The ability to live fully can be trained.',
    summary: 'Website, photography and a marketing plan for a mindfulness practice.',
    card: mm('mountain-mind-project-web-thumb.webp', 1600, 924, 'Mountain Mind Project home page on a laptop, in front of mountains and pines'),
    hero: mm('site-laptop-home.webp', 2400, 1385, 'Mountain Mind Project home page on a laptop, over a mountain landscape'),
    liveUrl: 'https://mountainmindproject.com/',
    // Case hero v2b (Freeman, 3 Dec).
    caseHero: { variant: 'split', accent: 'Project', image: mm('site-devices.webp', 2400, 1319, 'Two Mountain Mind Project pages on tablets, over a misty forest'), bg: '#E6EAED', cta: 'Start a Web Sprint', ctaHref: '/contact/?sprint=web#form' },
    facts: [['Client', 'Mountain Mind Project'], ['Location', 'Jackson Hole, Wyoming'], ['Services', 'Web design, website development, photography, digital marketing consulting (website and marketing plan)']],
    chapters: [
      // Draft for Freeman (DCTASK-75): the intro statement and three columns are condensed from case study copy v03
      // (the paragraph that was here). Text as in his 3 Dec scratch (mmIntro). No quotes, results or numbers.
      { id: 'project', title: 'The project', intro: { statement: 'A website, photography and a plan,', accent: 'built to turn visitors into students.', color: '#D9542C', wide: true, cols: [
        ['The brief', "The site was the professional launch of Sasha Dingle's practice. Its job: show the depth of her programs and turn visitors into students."],
        ['The build', 'We designed and built mountainmindproject.com with a modern layout, a fresh palette, strong typography and clear paths into courses, retreats and coaching.'],
        ['Photography and plan', 'We shot most of the photography ourselves, and wrote a website and marketing plan: SEO, a monthly newsletter, social, and a launch playbook for each course.'],
      ] } },
      { id: 'site', title: 'The site', images: [
        [mm('screen-home-1440.webp', 1440, 900, 'Mountain Mind Project home page', 'Home page.')],
        [mm('screen-inner-1440.webp', 1440, 900, 'Mountain Mind Project About page', 'About page.')],
        [mm('site-laptop-about.webp', 2400, 1385, 'Mountain Mind Project About page on a laptop, over a mountain landscape', 'About, on a laptop.')],
        [mm('site-phone-home.webp', 305, 600, 'Mountain Mind Project home page on a phone', 'Home, on a phone.'), mm('site-phone-mpeak.webp', 305, 600, 'Mountain Mind Project mPEAK course page on a phone', 'mPEAK, on a phone.')],
      ] },
      { id: 'photography', title: 'Photography', note: 'Photos by Chris Dunn.', images: [
        [mm('photo-teton-peaks.webp', 800, 600, 'Snow-covered Teton peaks under a blue sky'), mm('photo-sasha-portrait.webp', 800, 532, 'Portrait of Sasha Dingle smiling in warm light')],
        [mm('photo-meditation-class.webp', 800, 532, 'A live meditation class standing in a studio'), mm('photo-group-meditation.webp', 800, 532, 'Three people meditating side by side on cushions in a sunlit room')],
        [mm('photo-seated-meditation.webp', 532, 800, 'Seated meditation on a studio floor'), mm('photo-rock-peaks.webp', 800, 532, 'Jagged rock peaks above a valley')],
        [mm('photo-snow-trail.webp', 800, 533, 'A hiker with a red pack on a snowy trail through pines'), mm('photo-teton-ridge.webp', 800, 457, 'Snow-covered mountain ridge under a clear sky')],
      ] },
      { id: 'plan', title: 'Website and marketing plan', images: [
        [mm('plan-page-1.webp', 1089, 1449, 'Plan page: Website Pages, with layout notes for the home, About, About Sasha and Courses pages'), mm('plan-page-3.webp', 1087, 1439, 'Plan page: Website Implementations and Digital Marketing, starting with SEO')],
        [mm('plan-page-6.webp', 1089, 1399, 'Plan page: Marketing Release Plan, an example for promoting a new course across the website, Facebook, Instagram, email and grassroots marketing')],
      ] },
      { id: 'delivered', title: 'What we delivered', tags: ['Web design', 'Website development', 'Photography', 'Digital marketing consulting (website and marketing plan)'] },
    ],
  },
];

export const caseHref = (slug: string) => `/work/${slug}/`;
