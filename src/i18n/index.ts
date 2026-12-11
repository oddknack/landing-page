import { GAME_NAMES, LEGAL_DOC_TYPES, type GameSlug, type Locale, type LocaleMeta, type SiteContent, type SubPage, type SubpagePack } from './types';
import { zhCn } from './locales/zh-cn';
import { en } from './locales/en';
import { zhTw } from './locales/zh-tw';
import { ja } from './locales/ja';
import { ko } from './locales/ko';
import { fr } from './locales/fr';
import { es } from './locales/es';

import { zhCnPages } from './pages/zh-cn';
import { enPages } from './pages/en';
import { zhTwPages } from './pages/zh-tw';
import { jaPages } from './pages/ja';
import { koPages } from './pages/ko';
import { frPages } from './pages/fr';
import { esPages } from './pages/es';

export const DEFAULT_LOCALE: Locale = 'zh-cn';

export const LOCALE_LIST: LocaleMeta[] = [
  { slug: 'en', htmlLang: 'en', hreflang: 'en', nativeName: 'English', shortLabel: 'EN', path: '/en/' },
  { slug: 'zh-cn', htmlLang: 'zh-CN', hreflang: 'zh-Hans', nativeName: '简体中文', shortLabel: '简中', path: '/' },
  { slug: 'zh-tw', htmlLang: 'zh-TW', hreflang: 'zh-Hant', nativeName: '繁體中文', shortLabel: '繁中', path: '/zh-tw/' },
  { slug: 'ja', htmlLang: 'ja', hreflang: 'ja', nativeName: '日本語', shortLabel: 'JP', path: '/ja/' },
  { slug: 'ko', htmlLang: 'ko', hreflang: 'ko', nativeName: '한국어', shortLabel: 'KR', path: '/ko/' },
  { slug: 'fr', htmlLang: 'fr', hreflang: 'fr', nativeName: 'Français', shortLabel: 'FR', path: '/fr/' },
  { slug: 'es', htmlLang: 'es', hreflang: 'es', nativeName: 'Español', shortLabel: 'ES', path: '/es/' },
];

const CONTENT_MAP: Record<Locale, SiteContent> = {
  'zh-cn': zhCn,
  en,
  'zh-tw': zhTw,
  ja,
  ko,
  fr,
  es,
};

const SUBPAGE_MAP: Record<Locale, SubpagePack> = {
  'zh-cn': zhCnPages,
  en: enPages,
  'zh-tw': zhTwPages,
  ja: jaPages,
  ko: koPages,
  fr: frPages,
  es: esPages,
};

export function getLocaleMeta(locale: Locale): LocaleMeta {
  return (
    LOCALE_LIST.find((l) => l.slug === locale) ??
    LOCALE_LIST.find((l) => l.slug === DEFAULT_LOCALE) ??
    LOCALE_LIST[0]
  );
}

export function getSiteContent(locale: Locale): SiteContent {
  return CONTENT_MAP[locale] ?? zhCn;
}

export function getSubpageContent(locale: Locale): SubpagePack {
  return SUBPAGE_MAP[locale] ?? zhCnPages;
}

export function localePath(locale: Locale, subpage: SubPage = ''): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  if (!subpage) return prefix ? `${prefix}/` : '/';
  return `${prefix}/${subpage}/`;
}

export function isValidLocale(value: string | undefined): value is Locale {
  return Boolean(value && value in CONTENT_MAP);
}

export function getGameLegalPaths() {
  const games = Object.keys(GAME_NAMES) as GameSlug[];
  return games.flatMap((game) => LEGAL_DOC_TYPES.map((docType) => ({ game, docType })));
}

export { GAME_NAMES };
export type {
  GameSlug,
  LegalDocType,
  Locale,
  LocaleMeta,
  SiteContent,
  RuntimeStrings,
  ClientLocalePayload,
  SubPage,
  SubpagePack,
  CheekyRollPageContent,
  LegalDocContent,
  LegalSection,
} from './types';
