import {
  GAME_NAMES,
  getLocaleMeta,
  localePath,
  type CheekyRollPageContent,
  type GameSlug,
  type LegalDocContent,
  type LegalDocType,
  type Locale,
  type SiteContent,
  type SubPage,
} from '../i18n';
import { CHEEKY_STORE_INFO } from './cheeky-store';
import { STUDIO_CHANNELS, STUDIO_EMAIL } from './contact';

export const SITE_ORIGIN = 'https://oddknack.com';
export const MEDIA_ORIGIN = 'https://media.oddknack.com/cheeky-roll';
export const CHEEKY_ROLL_APPLE_APP_ID = '6843923727';

export const OG_LOCALE_MAP: Record<Locale, string> = {
  en: 'en_US',
  'zh-cn': 'zh_CN',
  'zh-tw': 'zh_TW',
  ja: 'ja_JP',
  ko: 'ko_KR',
  fr: 'fr_FR',
  es: 'es_ES',
};

export const STUDIO_KEYWORDS: Record<Locale, string> = {
  en: 'Oddknack, Oddknack Studio, indie game studio, mobile puzzle games, cozy puzzle games, offline iOS games, Cheeky Roll, hamster puzzle game, route puzzle, casual indie games, no timer puzzle game, single player mobile game',
  'zh-cn': 'Oddknack, Oddknack 工作室, 独立游戏工作室, 休闲解谜手游, 益智单机游戏, 离线解谜游戏, 治愈系手游, 鼓腮滚滚, Cheeky Roll, 仓鼠解谜游戏, 路线解谜, 无体力手游, iOS 独立游戏',
  'zh-tw': 'Oddknack, Oddknack 工作室, 獨立遊戲工作室, 休閒解謎手遊, 益智單機遊戲, 離線解謎遊戲, 療癒系手遊, 鼓腮滾滾, Cheeky Roll, 倉鼠解謎遊戲, 路線解謎, 無體力手遊, iOS 獨立遊戲',
  ja: 'Oddknack, インディーゲームスタジオ, パズルゲーム, カジュアルゲーム, オフラインゲーム, 癒やし系ゲーム, ほっぺころころ, Cheeky Roll, ハムスターパズル, ルートパズル, iOS パズルゲーム',
  ko: 'Oddknack, 인디 게임 스튜디오, 모바일 퍼즐 게임, 캐주얼 게임, 오프라인 퍼즐 게임, 힐링 게임, 볼빵빵 굴러요, Cheeky Roll, 햄스터 퍼즐, 경로 퍼즐, iOS 퍼즐 게임',
  fr: 'Oddknack, studio jeu indé, jeux de puzzle mobile, jeu cosy, jeu hors ligne iOS, Cheeky Roll, jeu hamster puzzle, jeu de parcours, jeu de réflexion, jeu sans chrono, jeu indépendant',
  es: 'Oddknack, estudio de videojuegos indie, juegos de puzles móviles, juego acogedor, juego sin conexión iOS, Cheeky Roll, juego de hámster, puzle de rutas, juego de lógica, juego casual indie',
};

export const CHEEKY_ROLL_KEYWORDS: Record<Locale, string> = {
  en: 'Cheeky Roll, hamster puzzle game, cozy puzzle game, route puzzle game, grid puzzle, offline iOS puzzle game, no timer puzzle game, no energy mobile game, portrait puzzle game, daily puzzle challenge, indie iOS game, Oddknack',
  'zh-cn': '鼓腮滚滚, Cheeky Roll, 仓鼠解谜游戏, 路线解谜, 网格解谜, 治愈系解谜手游, 离线单机手游, 无体力解谜游戏, 无倒计时益智游戏, 竖屏休闲手游, 每日挑战, iOS 解谜游戏, Oddknack',
  'zh-tw': '鼓腮滾滾, Cheeky Roll, 倉鼠解謎遊戲, 路線解謎, 網格解謎, 療癒系解謎手遊, 離線單機手遊, 無體力解謎遊戲, 無倒數益智遊戲, 直向休閒手遊, 每日挑戰, iOS 解謎遊戲, Oddknack',
  ja: 'ほっぺころころ, Cheeky Roll, ハムスターパズル, ルートパズル, グリッドパズル, オフラインパズル, 癒やし系パズルゲーム, スタミナなしゲーム, 時間制限なしパズル, 縦画面ゲーム, デイリーチャレンジ, iOS パズル, Oddknack',
  ko: '볼빵빵 굴러요, Cheeky Roll, 햄스터 퍼즐, 경로 퍼즐, 그리드 퍼즐, 힐링 퍼즐 게임, 오프라인 퍼즐 게임, 하트 없는 게임, 시간 제한 없는 퍼즐, 세로 화면 게임, 데일리 챌린지, iOS 퍼즐, Oddknack',
  fr: 'Cheeky Roll, jeu de puzzle hamster, jeu de parcours, puzzle sur grille, jeu cosy iOS, jeu hors ligne sans wifi, jeu sans chrono, jeu sans énergie, jeu vertical mobile, défi quotidien, jeu indé iOS, Oddknack',
  es: 'Cheeky Roll, juego de puzles de hámster, puzle de rutas, puzle de cuadrícula, juego acogedor iOS, juego sin conexión, juego sin reloj, juego sin energía, juego vertical móvil, reto diario, juego indie iOS, Oddknack',
};

export const CHEEKY_ROLL_OG_ALT: Record<Locale, string> = {
  en: 'Cheeky Roll — Cozy offline hamster route puzzle game for iOS by Oddknack',
  'zh-cn': '鼓腮滚滚（Cheeky Roll）— Oddknack 治愈系离线仓鼠路线解谜 iOS 手游',
  'zh-tw': '鼓腮滾滾（Cheeky Roll）— Oddknack 療癒系離線倉鼠路線解謎 iOS 手遊',
  ja: 'Cheeky Roll（ほっぺころころ）— Oddknack オフライン対応ハムスターパズル iOS ゲーム',
  ko: 'Cheeky Roll (볼빵빵 굴러요) — Oddknack 오프라인 햄스터 경로 퍼즐 iOS 게임',
  fr: 'Cheeky Roll — Jeu de puzzle hamster hors ligne sur iOS par Oddknack',
  es: 'Cheeky Roll — Juego de puzles de hámster sin conexión para iOS por Oddknack',
};

export const STUDIO_OG_ALT: Record<Locale, string> = {
  en: 'Oddknack Studio — Independent mobile puzzle game studio behind Cheeky Roll',
  'zh-cn': 'Oddknack 独立游戏工作室 — 治愈系休闲解谜手游《鼓腮滚滚》开发团队',
  'zh-tw': 'Oddknack 獨立遊戲工作室 — 療癒系休閒解謎手遊《鼓腮滾滾》開發團隊',
  ja: 'Oddknack スタジオ — インディーパズルゲーム「ほっぺころころ（Cheeky Roll）」開発スタジオ',
  ko: 'Oddknack 스튜디오 — 인디 퍼즐 게임 볼빵빵 굴러요 (Cheeky Roll) 개발 스튜디오',
  fr: 'Oddknack Studio — Studio indépendant de jeux de puzzle mobiles, créateur de Cheeky Roll',
  es: 'Oddknack Studio — Estudio independiente de juegos de puzles móviles, creador de Cheeky Roll',
};

const CHEEKY_ALT_NAMES: Record<Locale, string[]> = {
  en: ['Cheeky Roll: Hamster Puzzle', '鼓腮滚滚'],
  'zh-cn': ['鼓腮滚滚', 'Cheeky Roll'],
  'zh-tw': ['鼓腮滾滾', 'Cheeky Roll'],
  ja: ['ほっぺころころ', 'Cheeky Roll'],
  ko: ['볼빵빵 굴러요', 'Cheeky Roll'],
  fr: ['Cheeky Roll'],
  es: ['Cheeky Roll'],
};

function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'Oddknack Studio',
    alternateName: 'Oddknack',
    url: `${SITE_ORIGIN}/`,
    email: STUDIO_EMAIL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}/brand/github-avatar.png`,
      width: 500,
      height: 500,
    },
    image: `${SITE_ORIGIN}/og/studio-og.png`,
    sameAs: [
      ...STUDIO_CHANNELS.map(({ href }) => href),
      `https://apps.apple.com/us/app/id${CHEEKY_ROLL_APPLE_APP_ID}`,
    ],
    knowsAbout: [
      'Indie Games',
      'Mobile Puzzle Games',
      'Cozy Games',
      'Offline iOS Games',
      'Route Puzzle Games',
    ],
  };
}

export function buildStudioJsonLd(locale: Locale, content: SiteContent) {
  const meta = getLocaleMeta(locale);
  const pageUrl = `${SITE_ORIGIN}${localePath(locale, '')}`;
  const gameUrl = `${SITE_ORIGIN}${localePath(locale, 'cheeky-roll')}`;
  const store = CHEEKY_STORE_INFO[locale];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        name: 'Oddknack Studio',
        alternateName: 'Oddknack',
        url: `${SITE_ORIGIN}/`,
        inLanguage: meta.htmlLang,
        description: content.meta.description,
        keywords: STUDIO_KEYWORDS[locale],
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: content.meta.title,
        description: content.meta.description,
        inLanguage: meta.htmlLang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/#organization` },
        mainEntity: { '@id': `${SITE_ORIGIN}/#cheeky-roll` },
        primaryImageOfPage: `${SITE_ORIGIN}/og/studio-og.png`,
      },
      {
        '@type': ['VideoGame', 'MobileApplication'],
        '@id': `${SITE_ORIGIN}/#cheeky-roll`,
        name: 'Cheeky Roll',
        alternateName: CHEEKY_ALT_NAMES[locale],
        url: gameUrl,
        description: content.debut.description,
        keywords: CHEEKY_ROLL_KEYWORDS[locale],
        genre: ['Puzzle', 'Casual', 'Indie'],
        gamePlatform: ['iOS', 'iPhone', 'iPad'],
        operatingSystem: 'iOS 15.0 or later',
        applicationCategory: 'GameApplication',
        applicationSubCategory: 'Puzzle',
        playMode: 'SinglePlayer',
        inLanguage: ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko'],
        image: `${SITE_ORIGIN}/og/cheeky-roll-og.png`,
        author: { '@id': `${SITE_ORIGIN}/#organization` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        installUrl: store.iosUrl,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: store.iosUrl,
        },
      },
    ],
  };
}

export function buildCheekyRollJsonLd(
  locale: Locale,
  game: CheekyRollPageContent,
  homeLabel: string,
) {
  const meta = getLocaleMeta(locale);
  const homeUrl = `${SITE_ORIGIN}${localePath(locale, '')}`;
  const pageUrl = `${SITE_ORIGIN}${localePath(locale, 'cheeky-roll')}`;
  const store = CHEEKY_STORE_INFO[locale];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: homeLabel,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Cheeky Roll',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': ['VideoGame', 'MobileApplication'],
        '@id': `${SITE_ORIGIN}/#cheeky-roll`,
        name: 'Cheeky Roll',
        alternateName: CHEEKY_ALT_NAMES[locale],
        url: pageUrl,
        description: game.metaDescription,
        keywords: CHEEKY_ROLL_KEYWORDS[locale],
        genre: ['Puzzle', 'Casual', 'Indie'],
        gamePlatform: ['iOS', 'iPhone', 'iPad'],
        operatingSystem: 'iOS 15.0 or later',
        applicationCategory: 'GameApplication',
        applicationSubCategory: 'Puzzle',
        playMode: 'SinglePlayer',
        numberOfPlayers: {
          '@type': 'QuantitativeValue',
          minValue: 1,
          maxValue: 1,
        },
        inLanguage: ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko'],
        author: { '@id': `${SITE_ORIGIN}/#organization` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        image: [
          `${SITE_ORIGIN}/og/cheeky-roll-og.png`,
          `${SITE_ORIGIN}/games/cheeky-roll/app-icon.webp`,
        ],
        screenshot: [
          `${MEDIA_ORIGIN}/home-en.webp`,
          `${MEDIA_ORIGIN}/gameplay-en.webp`,
          `${MEDIA_ORIGIN}/journey-map-en.webp`,
        ],
        trailer: {
          '@type': 'VideoObject',
          name: `Cheeky Roll — ${game.galleryVideoLabel}`,
          description: game.gallerySub,
          thumbnailUrl: `${MEDIA_ORIGIN}/gameplay-demo-en.webp`,
          contentUrl: `${MEDIA_ORIGIN}/gameplay-demo-en.mp4`,
          uploadDate: '2026-12-07',
          inLanguage: meta.htmlLang,
        },
        installUrl: store.iosUrl,
        downloadUrl: store.iosUrl,
        sameAs: [
          store.iosUrl,
          'https://oddknack.itch.io',
        ],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: store.iosUrl,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: meta.htmlLang,
        mainEntity: game.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildLegalJsonLd(
  locale: Locale,
  doc: LegalDocContent,
  pagePath: SubPage,
  docType: LegalDocType,
  homeLabel: string,
  game?: GameSlug,
) {
  const meta = getLocaleMeta(locale);
  const homeUrl = `${SITE_ORIGIN}${localePath(locale, '')}`;
  const pageUrl = `${SITE_ORIGIN}${localePath(locale, pagePath)}`;

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: homeLabel,
      item: homeUrl,
    },
  ];

  if (game) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: GAME_NAMES[game],
      item: `${SITE_ORIGIN}${localePath(locale, game)}`,
    });
  }

  breadcrumbItems.push({
    '@type': 'ListItem',
    position: breadcrumbItems.length + 1,
    name: doc.title,
    item: pageUrl,
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: doc.metaTitle,
        description: doc.metaDescription,
        inLanguage: meta.htmlLang,
        dateModified: doc.updatedDate,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        keywords: game
          ? `${GAME_NAMES[game]}, ${docType}, ${STUDIO_KEYWORDS[locale]}`
          : `${docType}, ${STUDIO_KEYWORDS[locale]}`,
      },
    ],
  };
}
