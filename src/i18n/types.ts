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
  debut: { description: string };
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
    itchStudioLabel: string;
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
  pillars: { num: string; title: string; body: string }[];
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
