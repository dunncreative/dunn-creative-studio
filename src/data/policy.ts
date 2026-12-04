// How we use AI (/how-we-use-ai/) and Privacy (/privacy/), task v06 · 7 (DCTASK-74).
// APPROVED copy (Freeman, 3 Dec 2026), word for word from Dropbox 03_Work/dunncreative_clientzero_how-we-use-ai-privacy-copy_v01.md
// (exported from Freeman's Claude Doc "How we use AI and Privacy · drafts for approval"). Do not add, cut or rephrase
// any sentence, and add no tool names. Quotes and apostrophes are kept straight, as in the approved copy; UK
// "Labelled" is kept as written. *word* is the one Instrument Serif italic accent (src/lib/rich.ts).
import type { Btn, Cta } from '../lib/a';
import { AUDIT_FREE, PRIVACY_UPDATED, TALK } from '../lib/site';
import { AI_SPRINT } from './sprints';

export interface PolicySection {
  title: string;
  paras?: string[];
  /** List items: a bold lead, then the rest of the line. */
  list?: [string, string][];
  link?: { label: string; href: string };
}

export interface PolicyPage {
  eyebrow: string;
  title: string;
  intro: string;
  sections: PolicySection[];
}

/** The site-wide closing CTA, as written in the approved copy (straight apostrophes). Same words as CLOSING_CTA in
 *  src/data/sprints.ts and closingCta in src/data/areas.ts, which use curly ones. */
export const policyCta: Cta = {
  title: "Have a project in mind? Let’s make the brand match the *work.*",
  ctas: [
    { label: "Let’s talk", href: TALK, style: 'teal' },
    { label: 'Get a free audit', href: AUDIT_FREE, style: 'dark-o' },
  ] as Btn[],
};

export const howWeUseAi: PolicyPage = {
  eyebrow: 'How we use AI',
  title: 'AI in the production line. People in *charge*.',
  intro: "We use AI in the studio every day. This page says what it does, what people decide, and how you’ll know which is which.",
  sections: [
    {
      title: 'What AI does',
      paras: ['AI does the legwork: first drafts, versions and variations, resizes and production, and checks against the brand. It lets us show you more directions, earlier, so decisions are better informed.'],
    },
    {
      title: 'What people do',
      paras: ['People do the thinking: strategy, creative direction, taste and the final call. Chris Dunn directs every project, and nothing ships until a person has reviewed it.'],
    },
    {
      title: 'Labelled, always',
      paras: ['Every AI-made image carries a label on the image itself: "AI-directed image" or "AI-directed mockup". AI images never stand in for client work. When a case study uses them, it says so.'],
    },
    {
      title: 'Rules for AI imagery',
      paras: ["Client imagery comes from commercially safe models. AI doesn’t draw your logo or set your type. We don’t use a real person’s likeness without their permission."],
    },
    {
      title: 'Your files',
      paras: ["Where a tool allows it, we set it up so your files aren’t used to train models, and we tell you which settings we used."],
    },
    {
      title: 'Who owns the work',
      paras: ['What we make for you is yours. Source files, templates and accounts are handed over in your name.'],
    },
    {
      title: 'For your team',
      paras: ['Want the same setup inside your team? The AI Workflow Sprint maps how your team makes creative, then sets up the pipeline.'],
      link: { label: 'See the AI Workflow Sprint →', href: AI_SPRINT },
    },
  ],
};

export const privacy: PolicyPage = {
  eyebrow: 'Privacy',
  title: 'Privacy, in plain *words*.',
  // PRIVACY_UPDATED is "[launch date]" until Freeman fills it on launch day; the production build fails while it
  // still has a bracket (src/pages/privacy.astro).
  intro: `This page explains what dunncreative.com collects, why, and what you can ask us to do with it. Last updated: ${PRIVACY_UPDATED}.`,
  sections: [
    {
      title: 'Who we are',
      paras: ['Dunn Creative is a creative studio in Jackson, Wyoming, run by Chris Dunn. For anything about your data, email chris@dunncreative.com.'],
    },
    {
      title: 'What we collect',
      list: [
        ['When you use the contact form:', 'your name and email, and anything else you choose to add: company, what you need, timing, budget range and your message.'],
        ['When you email us:', 'whatever you send.'],
        ['When you browse the site:', "anonymous visit counts (pages viewed, referring site, country and device type). They don’t identify you, and we don’t use cookies to collect them."],
      ],
    },
    {
      title: 'How we use it',
      paras: ["To reply to you, prepare a quote or proposal, and run the project if we work together. That’s all. We don’t sell or rent your information, and we don’t add you to a mailing list unless you ask to join one."],
    },
    {
      title: 'Who else handles it',
      paras: ['A few services run the site and our email for us, and handle your information only to do that job:'],
      list: [
        ['Netlify:', 'hosts the site and receives contact form submissions'],
        ['Our email provider:', 'delivers and stores our email'],
        ['Our analytics provider:', 'counts visits without cookies'],
      ],
    },
    {
      title: 'How long we keep it',
      paras: ["If an inquiry doesn’t become a project, we delete it within two years. If we work together, we keep project records for as long as we need them for the work, our accounts and the law."],
    },
    {
      title: 'Cookies',
      paras: ["The site doesn’t use advertising or tracking cookies."],
    },
    {
      title: 'Your choices',
      paras: ["You can ask us to show you what we hold about you, correct it, or delete it. Email chris@dunncreative.com and we’ll reply within one business day and act on it promptly."],
    },
    {
      title: 'Changes',
      paras: ["If this policy changes, we’ll update this page and the date at the top."],
    },
  ],
};
