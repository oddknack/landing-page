export const LOCALE_SLUGS = ['zh-cn', 'en', 'zh-tw', 'ja', 'ko', 'fr', 'es'] as const;
export type Locale = (typeof LOCALE_SLUGS)[number];
export const GAME_NAMES = { 'cheeky-roll': 'Cheeky Roll' } as const;
export const LEGAL_DOC_TYPES = ['privacy', 'terms'] as const;
export type GameSlug = keyof typeof GAME_NAMES;
export type LegalDocType = (typeof LEGAL_DOC_TYPES)[number];
export type SubPage = '' | GameSlug | LegalDocType | `${GameSlug}/${LegalDocType}`;

export interface LocaleMeta {
  slug: Locale;
  htmlLang: string;
  hreflang: string;
  nativeName: string;
  shortLabel: string;
  path: string;
}

export interface HeroSticker {
  id: string;
  label: string;
  sub?: string;
  bg: string;
  fg: string;
  shape: 'pill' | 'tag' | 'ticket';
  x: string;
  y: string;
  rot: number;
}

export interface ManifestoPillar {
  index: string;
  en: string;
  title: string;
  body: string;
  stamp: string;
  accent: string;
  tilt: string;
}

export interface StudioNote {
  id: string;
  date: string;
  metric: string;
  title: string;
  summary: string;
  details: string[];
}

export interface StudioMilestone {
  step: string;
  tag: string;
  title: string;
  desc: string;
  state: 'done' | 'active' | 'next';
}

export interface RuntimeStrings {
  sfxOn: string;
  sfxOff: string;
  motionPause: string;
  motionPlay: string;
  chompCount: string; // {n}
  comicWords: string[];
  emailInvalid: string;
  emailFailed: string;
  emailRateLimited: string;
  emailVerify: string;
  emailVerifyUnavailable: string;
  emailPreviewUnavailable: string;
  emailStamped: string; // {email}
  swatchCopied: string; // {hex}
  swatchFallback: string; // {hex}
  playCounterZero: string;
  playCounterSome: string; // {n}
  playCounterPro: string; // {n}
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    skipToMain: string;
  };
  nav: {
    ariaLabel: string;
    homeAria: string;
    subtitle: string;
    about: string;
    game: string;
    knack: string;
    notes: string;
    contact: string;
    sfxTitle: string;
    motionTitle: string;
    lampTitle: string;
    switchToDark: string;
    switchToLight: string;
    langButtonTitle: string;
    langPanelAria: string;
  };
  hero: {
    barLeft: string;
    barStudio: string;
    logoAria: string;
    stickerAriaPrefix: string;
    headlineBefore: string;
    headlineHighlight: string;
    headlineAfter: string;
    subLine1: string;
    subLine2Lead: string;
    subLine2Strong: string;
    ctaGame: string;
    ctaAbout: string;
    ctaResetStickers: string;
    specs: [
      { key: string; text: string },
      { key: string; text: string },
      { key: string; text: string },
      { key: string; text: string },
    ];
    stickers: HeroSticker[];
  };
  marquee: {
    ariaLabel: string;
    items: string[];
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    storyTitle: string;
    storyParagraphs: string[];
    equationOdd: string;
    equationOddDesc: string;
    equationKnack: string;
    equationKnackDesc: string;
    facts: { k: string; v: string }[];
    journeyTitle: string;
    journeyBadge: string;
    milestones: StudioMilestone[];
  };
  debut: {
    kicker: string;
    title: string;
    lead: string;
    badgeDebut: string;
    statusPill: string;
    posterTag: string;
    posterSub: string;
    posterNote: string;
    gameName: string;
    tagline: string;
    description: string;
    cheekyLabel: string;
    cheekyText: string;
    rollLabel: string;
    rollText: string;
    roadmapLabel: string;
    roadmapSteps: { label: string; state: 'done' | 'active' | 'next' }[];
    openBriefBtn: string;
    followBtn: string;
    brief: {
      kicker: string;
      title: string;
      closeAria: string;
      metaRoleLabel: string;
      metaRoleValue: string;
      metaStatusLabel: string;
      metaStatusValue: string;
      metaPlatformLabel: string;
      metaPlatformValue: string;
      highlightsTitle: string;
      highlights: string[];
      cta: string;
    };
  };
  manifesto: {
    kicker: string;
    title: string;
    lead: string;
    pillars: ManifestoPillar[];
    notesKicker: string;
    notesTitle: string;
    notesSerial: string;
    notes: StudioNote[];
  };
  footer: {
    kicker: string;
    title: string;
    leadBefore: string;
    leadStrong: string;
    leadAfter: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitBtn: string;
    channelsHead: string;
    channels: { label: string; href: string; badge: string }[];
    presskitBtn: string;
    copyright: string;
    pkTitle: string;
    pkCloseAria: string;
    pkLogoAlt: string;
    pkAvatarAlt: string;
    pkDlLogoSvg: string;
    pkDlLogoPng: string;
    pkDlAvatarSvg: string;
    pkDlAvatarPng: string;
    pkSwatchHint: string;
  };
  runtime: RuntimeStrings;
}

export interface ClientLocalePayload {
  locale: Locale;
  runtime: RuntimeStrings;
}

export interface CheekyRollPageContent {
  metaTitle: string;
  metaDescription: string;
  backToStudio: string;
  eyebrow: string;
  statusPill: string;
  subtitle: string;
  overview: string[];
  ctaFollow: string;
  ctaPress: string;
  facts: { k: string; v: string }[];
  pillarsHeading: string;
  pillars: { num: string; title: string; body: string; accent: string }[];
  galleryHeading: string;
  gallerySub: string;
  galleryVideoLabel: string;
  galleryAlt: { home: string; gameplay: string; journeyMap: string };
  faqHeading: string;
  faqs: { q: string; a: string }[];
}

export interface LegalLink {
  label: string;
  href: string;
}

export interface LegalSection {
  num: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: LegalLink[];
}

export interface LegalDocContent {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  updatedLabel: string;
  updatedDate: string;
  intro: string;
  sections: LegalSection[];
  contactNote: string;
}

export interface SubpagePack {
  navLabels: {
    backHome: string;
    cheekyRoll: string;
    privacy: string;
    terms: string;
    legalHeading: string;
    viewGamePage: string;
  };
  cheekyRoll: CheekyRollPageContent;
  siteLegal: Record<LegalDocType, LegalDocContent>;
  gameLegal: Record<GameSlug, Record<LegalDocType, LegalDocContent>>;
}
