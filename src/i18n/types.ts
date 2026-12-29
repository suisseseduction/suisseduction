// Shape shared by every language file. Adding a field here makes TypeScript
// flag the language files that are missing it, which keeps FR and EN in sync.

export type Locale = 'fr' | 'en';

export type IconName =
  | 'BookOpen'
  | 'Sparkles'
  | 'Target'
  | 'Smartphone'
  | 'MapPin'
  | 'MessageCircle';

export interface Offer {
  title: string;
  /** Main price, e.g. "90 CHF" */
  price: string;
  /** Optional unit after the price, e.g. "/ heure" */
  unit?: string;
  description: string;
  /** Optional extra line, e.g. a full-evening rate. May contain <strong>. */
  extra?: string;
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    home: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    languageNav: string;
    processSteps: string;
  };
  nav: {
    process: string;
    services: string;
    prices: string;
    faq: string;
    contact: string;
    book: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
  };
  process: {
    heading: string;
    subheading: string;
    /** Paragraphs may contain <strong>. */
    steps: { title: string; eyebrow: string; paragraphs: string[] }[];
  };
  ctaBand: {
    title: string;
    text: string;
    button: string;
  };
  services: {
    heading: string;
    subheading: string;
    items: { icon: IconName; title: string; text: string }[];
  };
  guide: {
    label: string;
    heading: string;
    text: string;
    topicsLabel: string;
    topics: string[];
    button: string;
    note: string;
    coverAlt: string;
  };
  prices: {
    heading: string;
    subheading: string;
    intro: {
      label: string;
      title: string;
      price: string;
      text: string;
      bonus: string;
      button: string;
    };
    offers: Offer[];
    immersion: Offer & { label: string };
    book: string;
  };
  faq: {
    heading: string;
    subheading: string;
    /** Answers may contain <strong> and <a>. */
    items: { q: string; a: string }[];
  };
  contact: {
    heading: string;
    subheading: string[];
    privacyNote: string;
    fields: { name: string; email: string; phone: string; message: string };
    submit: string;
    /** Button label while the message is being sent. */
    sending: string;
    success: { title: string; text: string };
    /** Shown when sending fails. May contain <a>. */
    error: string;
  };
  footer: {
    tagline: string;
    legal: string;
    rights: string;
  };
  legalPath: string;
}
