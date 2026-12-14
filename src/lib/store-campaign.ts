const sources = ['producthunt', 'tiktok', 'instagram', 'facebook', 'youtube', 'x', 'itch', 'twitter'];
const params = new URLSearchParams(location.search);
const incoming = (params.get('utm_source') || params.get('ref') || '').toLowerCase();
export const campaign = sources.includes(incoming) ? incoming : '';

if (campaign) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-cheeky-ios]')) {
    const url = new URL(link.href);
    url.search = 'pt=129695428&ct=' + campaign + '&mt=8';
    link.href = url.href;
    const qr = link.querySelector('img');
    if (qr && campaign === 'producthunt') {
      const region = url.pathname.split('/')[1];
      qr.src = '/games/cheeky-roll/qr-producthunt-' + region + '.png';
    }
  }

  // Preserve the channel when a visitor goes from the studio to the game.
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const dest = new URL(link.href);
    if (
      dest.origin !== location.origin ||
      !dest.pathname.endsWith('/cheeky-roll/') ||
      dest.pathname === location.pathname
    )
      continue;
    dest.searchParams.set('utm_source', campaign);
    dest.searchParams.set('utm_medium', campaign === 'producthunt' ? 'launch' : 'social');
    dest.searchParams.set('utm_campaign', 'cheeky_roll');
    link.href = dest.href;
  }
}
