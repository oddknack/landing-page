import { campaign } from './store-campaign';
import { CHEEKY_ITCH_DEMO_URL } from './cheeky-store';

const id = 'G-HS4PJQ51RV';
const key = 'oddknack:analytics:v1';
type Params = Record<string, string | number>;
type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
  'ga-disable-G-HS4PJQ51RV'?: boolean;
};

export function setupAnalytics() {
  const panel = document.getElementById('analytics-choice');
  const settings = document.getElementById('analytics-settings');
  if (!panel || !settings || document.documentElement.dataset.from === 'app') return;
  const live = ['oddknack.com', 'www.oddknack.com'].includes(location.hostname);
  if (!live && !import.meta.env.DEV) return;
  const ga = window as AnalyticsWindow;
  // QA can inspect the local dataLayer without sending events to production.
  const qa = new URLSearchParams(location.search).get('utm_source') === 'oddknack_qa';
  const game = panel.dataset.page === 'cheeky-roll';
  const context = { game_id: 'cheeky-roll', page_type: game ? 'detail' : 'studio', locale: panel.dataset.locale! };
  let active = false;
  let initialized = false;
  let status = '';
  try {
    status = localStorage.getItem(key) || '';
  } catch {
    /* Session only. */
  }

  function track(event: string, params: Params = {}) {
    if (active) ga.gtag?.('event', event, { ...context, ...params });
  }

  function enable() {
    if (active) return;
    active = true;
    ga['ga-disable-G-HS4PJQ51RV'] = false;
    if (!initialized) {
      initialized = true;
      ga.dataLayer ??= [];
      ga.gtag = function () {
        ga.dataLayer!.push(arguments);
      };
      ga.gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      ga.gtag('js', new Date());
      const url = new URL(location.pathname, location.origin);
      if (qa) {
        url.searchParams.set('utm_source', 'oddknack_qa');
        url.searchParams.set('utm_medium', 'test');
      } else if (campaign) {
        url.searchParams.set('utm_source', campaign);
        url.searchParams.set('utm_medium', campaign === 'producthunt' ? 'launch' : 'social');
        url.searchParams.set('utm_campaign', 'cheeky_roll');
      }
      ga.gtag('config', id, {
        page_location: url.href,
        page_referrer: document.referrer ? new URL(document.referrer).origin : '',
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      if (live && !qa) {
        const tag = document.createElement('script');
        tag.async = true;
        tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
        document.head.append(tag);
      }
      if (qa) track('site_analytics_test');
      if (game) track('view_game');
    } else {
      ga.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    }
  }

  function disable() {
    if (!active) return;
    active = false;
    ga['ga-disable-G-HS4PJQ51RV'] = true;
    ga.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    if (!live) return;
    for (const cookie of ['_ga', '_ga_' + id.slice(2)]) {
      for (const domain of ['', '; Domain=oddknack.com']) {
        document.cookie = cookie + '=; Max-Age=0; Path=/' + domain;
      }
    }
  }

  // Keep the initial prompt below the primary actions on small screens.
  const host = document.querySelector('.hero-copy, .hero .copy');
  const compact = matchMedia('(max-width: 840px)');
  function positionPrompt() {
    if (!panel || panel.hasAttribute('data-edit')) return;
    if (compact.matches && host) host.append(panel);
    else document.body.append(panel);
  }
  positionPrompt();
  compact.addEventListener('change', positionPrompt);
  settings.hidden = false;
  panel.hidden = status === 'granted' || status === 'denied';
  if (status === 'granted') enable();
  settings.addEventListener('click', () => {
    panel.dataset.edit = '';
    document.body.append(panel);
    panel.hidden = false;
    panel.querySelector('button')?.focus({ preventScroll: true });
  });
  for (const button of panel.querySelectorAll<HTMLButtonElement>('button[data-choice]')) {
    button.addEventListener('click', () => {
      status = button.dataset.choice!;
      try {
        localStorage.setItem(key, status);
      } catch {
        /* This page only. */
      }
      panel.hidden = true;
      if (status === 'granted') enable();
      else disable();
    });
  }
  addEventListener('storage', (e) => {
    if (e.key !== key && e.key !== null) return;
    if (e.newValue !== 'granted') disable();
    panel.hidden = e.newValue !== null;
  });
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    try {
      if (localStorage.getItem(key) !== 'granted') disable();
    } catch {
      disable();
    }
  });

  document.addEventListener(
    'click',
    (e) => {
      const link = e.target instanceof Element && e.target.closest('a');
      if (!link) return;
      const placement = link.closest('.store-dock')
        ? 'dock'
        : link.closest('.game-hero, .hero')
          ? 'hero'
          : 'other';
      if (link.hasAttribute('data-cheeky-ios')) {
        track('click_app_store', { placement: link.matches('.qr-plate') ? 'qr_link' : placement });
      } else if (link.href === CHEEKY_ITCH_DEMO_URL) track('click_play_demo', { placement });
      else if (link.matches('.channel-link')) track('click_social', { channel: link.hostname });
      else if (link.hostname === 'www.producthunt.com') track('click_product_hunt');
    },
    true,
  );

  document.addEventListener('oddknack:subscribed', () => track('subscribe'));
  document.addEventListener('oddknack:sound', () => track('enable_sound'));
  document.addEventListener('oddknack:demo-start', () => track('start_interactive_demo', { level: 2 }));
  document.addEventListener('oddknack:demo-complete', () => track('complete_interactive_demo', { level: 2 }));

  const player = document.querySelector<HTMLVideoElement>('#trailer video');
  if (player) {
    let started = false;
    const videoName = () => new URL(player.currentSrc || player.src).pathname.split('/').pop()!;
    player.addEventListener('playing', () => {
      if (!started && active) {
        started = true;
        track('play_trailer', { video_name: videoName() });
      }
    });
    player.addEventListener('ended', () => {
      if (started) track('complete_trailer', { video_name: videoName() });
      started = false;
    });
    player.addEventListener('emptied', () => {
      started = false;
    });
  }

  const stage = document.querySelector('#story .stage');
  let viewed = false;
  const remaining = new Set([25, 50, 75, 100]);
  let pending = false;
  addEventListener(
    'scroll',
    () => {
      if (!active || pending || (!remaining.size && (!stage || viewed))) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        if (!active) return;
        if (stage && !viewed) {
          const box = stage.getBoundingClientRect();
          if (box.top <= innerHeight * 0.25 && box.bottom >= innerHeight * 0.75) {
            viewed = true;
            track('view_gameplay_story');
          }
        }
        const depth = ((scrollY + innerHeight + 1) * 100) / document.documentElement.scrollHeight;
        for (const percent of remaining) {
          if (depth >= percent) {
            remaining.delete(percent);
            track('scroll_depth', { percent_scrolled: percent });
          }
        }
      });
    },
    { passive: true },
  );
}
