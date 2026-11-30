// Lab on the Direction A template (v04 · 12): the Lab index (lab-v2) and the Lab post template (lab-post-celtic).
// The pieces themselves (slugs, titles, labels) stay in src/data/lab.ts.
//
// Celtic / triskele is the first post built on the template, with Freeman's 21 images (Triskele Worlds and
// Celtic Ink Spirals, all AI-directed, public/lab/celtic-triskele/). Its body copy is the artboard's
// marked placeholder until Freeman writes it: on Deploy Previews it shows with a "Placeholder copy" chip, on
// production it is left out and the page says "Full story coming soon." The other pieces keep their titles and
// stay marked (placeholder image, held line, held body).
const C = '/explore/design-a/assets/lab/celtic/';
export interface LabImage { src: string; alt: string }
export interface LabBlock {
  title: string;
  /** Placeholder copy (Deploy Previews only, marked). */
  draft?: string;
  /** Gallery rows: images, their aspect ratio and the minimum column width. */
  rows?: { ar: string; min: number; images: LabImage[] }[];
  well?: boolean;
  caption?: string;
}
export interface LabPost {
  /** One line for the hero and the Lab card. Placeholder until Freeman writes it. */
  line?: string;
  hero?: { src: string; pos: string; w: number; h: number; tag?: string };
  card?: LabImage;
  facts: [string, string][];
  blocks: LabBlock[];
  ai: string;
  /** Freeman has locked the title and line: production shows the line and the chapters (not "Full story coming soon."). */
  ready?: boolean;
  /** Timeline posts (The Financial Renaissance): chapters of cards in a swipeable row, with a jump strip. */
  chapters?: LabChapter[];
  /** The card the timeline closes on. */
  closing?: LabCard;
  closingTitle?: string;
}
/** One card on a timeline post: the moment's dates and name (as printed on the card), and the image. */
export interface LabCard { date: string; name: string; src?: string; alt?: string; held?: string }
export interface LabChapter { id: string; title: string; span: string; line?: string; cards: LabCard[] }
// Freeman's full Celtic / triskele set (21 images, Dropbox 00_Brand-Brain/References/Lab-Posts/Celtic-Triskele/).
const T = '/lab/celtic-triskele/';
const t = (n: number, alt: string): LabImage => ({ src: `${T}celtic-triskele-${n}.webp`, alt });


// The Financial Renaissance (v04 · 6, #50): Freeman's 27 corrected cards (29 Nov, Dropbox 00_Brand-Brain/References/
// Lab-Posts/FINANCIAL-RENAISSANCE/Select-Images-PNG-fixed/), WebP in public/lab/financial-renaissance/. Every card is an
// AI-directed illustration; each caption is the card's own date and title. Chapter names are from the Lab post plan in
// task #50. 30 Nov (Freeman's PR #31 review): ten more cards from Select-Images-PNG (Continental from -fixed), his
// captions and chapter spans, and one intro line per chapter, word for word from Juno's draft in Dropbox 03_Work/
// dunncreative_clientzero_financial-renaissance-chapter-lines_v01.md (from the In-Depth Timeline doc; Quinn checks).
const FR = '/lab/financial-renaissance/';
const fr = (file: string, date: string, name: string): LabCard => ({ date, name, src: `${FR}${file}.webp`, alt: `Illustrated timeline card: ${date}, ${name}` });
const finRen: LabPost = {
  line: '5,000 years of money, from cowrie shells to Bitcoin.',
  ready: true,
  hero: { src: FR + 'hero-cards.webp', pos: 'center 0%', w: 2416, h: 608, tag: 'AI-directed illustrations' },
  card: { src: FR + 'hero-cards.webp', alt: 'Six illustrated cards from The Financial Renaissance timeline' },
  facts: [['Type', 'Series'], ['Topic', 'The history of money'], ['Tools', '[[To come: tools]]'], ['AI use', 'AI-directed illustrations'], ['Year', '[[To come: year]]']],
  blocks: [],
  ai: 'Every card in this series is an AI-directed illustration.',
  chapters: [
    { id: 'before-coins', title: 'Before *coins*', span: '3000–1000 BCE',
      line: 'Money began as a record of trust: Mesopotamian scribes priced goods in weighed silver and barley and kept debts on clay tablets, long before the first coin.',
      cards: [
      fr('3000-1000-BCE-mesopotamia-sumer', '3000–1000 BCE', 'Mesopotamia and Sumer'),
      fr('3000-1000-BCE-proto-money', '3000–1000 BCE', 'Proto-money'),
      fr('shang-zhou-china-cowrie-shells', 'Shang–Zhou China', 'Cowrie shells'),
    ] },
    { id: 'coins-and-empires', title: 'Coins and *empires*', span: 'c. 630 BCE–907 CE',
      line: 'Lydia stamped the first coins around 630 BCE, Rome paid for its armies by shrinking the silver in its coins, and Tang merchants moved money between cities on paper drafts.',
      cards: [
      fr('c630BCE-age-of-metal-coinage', 'c. 630 BCE', 'The age of metal coinage'),
      fr('509BCE-476CE-roman-currency', '509 BCE–476 CE', 'Roman currency'),
      fr('618-907-tang-dynasty-flying-cash', '618–907', 'Tang dynasty China'),
    ] },
    { id: 'silver-and-the-first-banks', title: 'Silver and the first *banks*', span: '1497–1792',
      line: 'Spain’s piece of eight became the first global coin, the Bank of England showed how a bank could finance a state, and the American colonies fought for control of their own money.',
      cards: [
      fr('1497-spains-silver-empire', '1497', 'Spain’s silver empire'),
      fr('1694-bank-of-england', '1694', 'Britain’s sterling standard'),
      fr('1764-currency-act', '1764', 'Currency Act'),
      fr('1775-1779-continental-currency', '1775–1779', 'Continental currency'),
    ] },
    { id: 'americas-money-fights', title: 'America’s money *fights*', span: '1791–1913',
      line: 'For more than a century Americans fought over a national bank, paper money and silver against gold, through panics in 1819, 1837, 1857, 1873 and 1893.',
      cards: [
      fr('1791-first-bank-of-the-united-states', '1791', 'First Bank of the United States'),
      fr('1792-coinage-act', '1792', 'Coinage Act'),
      fr('1816-second-bank-of-the-united-states', '1816', 'Second Bank of the United States'),
      fr('1819-panic-of-1819', '1819', 'Panic of 1819'),
      fr('1837-1863-free-banking-era', '1837–1863', 'Free banking era'),
      fr('1857-panic-of-1857', '1857', 'Panic of 1857'),
      fr('1862-1865-greenback-era', '1862–1865', 'The greenback era'),
      fr('1863-1864-national-banking-acts', '1863–64', 'National Banking Acts'),
      fr('1873-coinage-act-crime-of-73', '1873', 'Coinage Act (‘Crime of ’73’)'),
      fr('1893-panic-of-1893', '1893', 'The Panic of 1893'),
      fr('1896-cross-of-gold-speech', '1896', 'Cross of Gold speech'),
      fr('1900-us-gold-standard-act', '1900', 'U.S. Gold Standard Act'),
    ] },
    { id: 'gold-to-dollar', title: 'Gold to *dollar*', span: '1907–1971',
      line: 'After the Panic of 1907 the U.S. built the Federal Reserve, called in private gold in 1933 and, at Bretton Woods in 1944, fixed the dollar to gold at $35 an ounce as the anchor for the world’s money, until Nixon cut the tie in 1971.',
      cards: [
      fr('1907-panic-spurs-a-central-bank', '1907', 'Panic spurs a central bank'),
      fr('1907-1944-rise-of-modern-central-banks', '1907–1944', 'Rise of modern central banks'),
      fr('1913-federal-reserve-act', '1913', 'Federal Reserve Act'),
      fr('1921-1923-weimar-hyperinflation', '1921–1923', 'Weimar Republic hyperinflation'),
      fr('1929-1939-the-great-depression', '1929–39', 'The Great Depression'),
      fr('1933-fdr-gold-order', '1933', 'FDR’s gold confiscation'),
      fr('1944-bretton-woods-agreement', '1944', 'Bretton Woods Agreement'),
      fr('1913-1971-central-banking-and-fiat', '1913–1971', 'Central banking and fiat consolidation'),
      fr('1971-end-of-the-gold-standard', '1971', 'End of the gold standard'),
    ] },
    { id: 'fiat-and-digital-money', title: 'The fiat era and digital *money*', span: '1971–today',
      line: 'Since 1971 no major currency has been tied to a commodity, so money’s value rests on central banks and governments; in 2009 Bitcoin became the first digital money with no central issuer.',
      cards: [
      fr('1971-2008-the-fiat-era', '1971–2008', 'The fiat era'),
      fr('1987-black-monday', '1987', 'Black Monday'),
      fr('1999-repeal-of-glass-steagall', '1999', 'Repeal of the Glass-Steagall Act'),
      fr('2008-global-financial-crisis', '2008', 'Global financial crisis'),
      fr('2009-birth-of-bitcoin', '2009', 'Birth of Bitcoin'),
      fr('2020-2023-pandemic-stimulus-and-inflation', '2020–2023', 'Pandemic stimulus and inflation'),
      fr('2025-strategic-bitcoin-reserve', '2025', 'Strategic Bitcoin Reserve'),
    ] },
  ],
  closingTitle: 'Rome vs. United *States*',
  closing: fr('rome-vs-united-states', 'Rome vs. United States', 'Imperial currencies'),
};

export const labPosts: Record<string, LabPost> = {
  'financial-renaissance': finRen,
  'celtic-triskele': {
    line: 'Three spirals, one centre. An AI-directed series on the oldest Celtic mark and the worlds it holds.',
    hero: { src: T + 'celtic-triskele-8.webp', pos: 'center 40%', w: 1200, h: 800 },
    card: t(9, 'Triskele Worlds: stag, angel and sea figure in three spirals around the knot'),
    facts: [['Type', 'Series'], ['Topic', 'Celtic symbols'], ['Tools', '[[To come: tools]]'], ['AI use', 'AI-directed imagery'], ['Year', '[[To come: year]]']],
    blocks: [
      { title: 'The idea', draft: 'The triskele is three spirals turning out from one centre. This series asks what each arm could hold: the forest, the sky and the sea. Then it lets the symbol grow into whole worlds around it.' },
      {
        title: 'Triskele *Worlds*',
        draft: 'The stag, the angel and the sea creature, each in one arm of the spiral, bound at the centre by the knot.',
        rows: [
          { ar: '3/2', min: 600, images: [t(9, 'Triskele Worlds: stag, angel and sea figure in three spirals around the knot')] },
          { ar: '3/2', min: 320, images: [t(10, 'Triskele Worlds: tree, angel and sea serpent in a spiral of roots'), t(8, 'Triskele Worlds: the triskele in a field of stars')] },
          { ar: '2/3', min: 220, images: [t(2, 'Triskele Worlds: eagle, wolf and sea spiral'), t(3, 'Triskele Worlds: three lit doorways with the knot at the centre'), t(4, 'Triskele Worlds: carved doors with the stag and the sea figure'), t(5, 'Triskele Worlds: the angel above a glowing knot')] },
          { ar: '2/3', min: 220, images: [t(6, 'Triskele Worlds: angel, stag and sea figure along a tree trunk'), t(7, 'Triskele Worlds: angel, stag and sea spiral in starlight'), t(11, 'Triskele Worlds: the three spirals rising through cloud')] },
        ],
        caption: 'Triskele Worlds · all images AI-directed by Chris Dunn.',
      },
      {
        title: 'Celtic Ink *Spirals*',
        draft: 'The same three-armed spiral, stripped back to ink: tattoo flash, carved stone, watercolour and moonlit roots.',
        well: true,
        rows: [
          { ar: '2/3', min: 220, images: [t(1, 'Celtic Ink Spirals: eagle, wolf and sea serpent triskele in black ink'), t(15, 'Celtic Ink Spirals: triskele in grey ink and stars'), t(13, 'Celtic Ink Spirals: watercolour triskele with tree, child and skull')] },
          { ar: '2/3', min: 220, images: [t(17, 'Celtic Ink Spirals: eagle, wolf and mermaid triskele, tattoo flash'), t(18, 'Celtic Ink Spirals: eagle, wolf and mermaid triskele, second version'), t(19, 'Celtic Ink Spirals: eagle, wolf and salmon triskele, tattoo flash')] },
          { ar: '2/3', min: 220, images: [t(14, 'Celtic Ink Spirals: carved triskele in coloured light'), t(20, 'Celtic Ink Spirals: raven on an ink triskele of roots'), t(21, 'Celtic Ink Spirals: raven on a triskele of roots under a full moon')] },
          { ar: '3/2', min: 320, images: [t(12, 'Celtic Ink Spirals: raven on a spiral of roots in a dark forest'), t(16, 'Celtic Ink Spirals: two lions around a knotwork compass')] },
        ],
        caption: 'Celtic Ink Spirals · all images AI-directed by Chris Dunn.',
      },
      { title: 'How it was made' },
    ],
    ai: 'Every image in this series is AI-directed.',
  },
};

/** Lab index hero (lab-v2): Freeman's Triskele Worlds art. */
export const labHero = {
  eyebrow: 'Lab',
  title: 'The *Lab*',
  line: 'Experiments. Series. Notes. Every piece says what was AI-assisted.',
  image: { src: C + 'worlds-06.webp', w: 1536, h: 1024, pos: 'center 40%', tag: 'AI-directed image · Celtic / triskele' },
  height: 560,
};

/** "What's in the Lab" (live copy). */
export const labKinds = [
  { k: '01', t: 'Series', p: 'Personal series. Each one gets its own story page.' },
  { k: '02', t: 'R&D notes', p: 'How the studio works now, including the agent studio and what we learn from it.' },
  { k: '03', t: 'Field guides', p: '[[To come: what a field guide covers]]' },
];
