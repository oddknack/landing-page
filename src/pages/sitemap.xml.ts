import type { APIRoute } from 'astro';
import {
  getGameLegalPaths,
  getSubpageContent,
  LOCALE_LIST,
  localePath,
  type SubPage,
} from '../i18n';

const SITE_ORIGIN = 'https://oddknack.com';
const DEFAULT_LASTMOD = '2026-12-11';

interface SitemapRoute {
  subpage: SubPage;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  lastmod: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const enSub = getSubpageContent('en');
  const gameLegalRoutes: SitemapRoute[] = getGameLegalPaths().map(({ game, docType }) => ({
    subpage: `${game}/${docType}` as SubPage,
    changefreq: 'monthly',
    priority: '0.3',
    lastmod: enSub.gameLegal[game][docType].updatedDate || DEFAULT_LASTMOD,
  }));

  const routes: SitemapRoute[] = [
    { subpage: '', changefreq: 'weekly', priority: '1.0', lastmod: DEFAULT_LASTMOD },
    { subpage: 'cheeky-roll', changefreq: 'weekly', priority: '0.95', lastmod: DEFAULT_LASTMOD },
    {
      subpage: 'privacy',
      changefreq: 'yearly',
      priority: '0.3',
      lastmod: enSub.siteLegal.privacy.updatedDate || DEFAULT_LASTMOD,
    },
    {
      subpage: 'terms',
      changefreq: 'yearly',
      priority: '0.3',
      lastmod: enSub.siteLegal.terms.updatedDate || DEFAULT_LASTMOD,
    },
    ...gameLegalRoutes,
  ];

  const entries: string[] = [];

  for (const route of routes) {
    const alternates = [
      ...LOCALE_LIST.map(
        (item) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(item.hreflang)}" href="${escapeXml(
            `${SITE_ORIGIN}${localePath(item.slug, route.subpage)}`,
          )}" />`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
        `${SITE_ORIGIN}${localePath('en', route.subpage)}`,
      )}" />`,
    ].join('\n');

    for (const item of LOCALE_LIST) {
      const loc = `${SITE_ORIGIN}${localePath(item.slug, route.subpage)}`;
      entries.push(
        [
          '  <url>',
          `    <loc>${escapeXml(loc)}</loc>`,
          `    <lastmod>${escapeXml(route.lastmod)}</lastmod>`,
          `    <changefreq>${route.changefreq}</changefreq>`,
          `    <priority>${route.priority}</priority>`,
          alternates,
          '  </url>',
        ].join('\n'),
      );
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
