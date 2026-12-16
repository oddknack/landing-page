const sources = ['producthunt', 'tiktok', 'instagram', 'facebook', 'youtube', 'x', 'itch', 'twitter'];
const params = new URLSearchParams(location.search);
const incoming = (params.get('utm_source') || params.get('ref') || '').toLowerCase();
export const campaign = sources.includes(incoming) ? (incoming === 'twitter' ? 'x' : incoming) : '';

// Use a region-neutral Apple campaign URL for scans on another device.
const channel = campaign || 'website';
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-cheeky-ios]')) {
  const url = new URL(link.href);
  url.searchParams.set('pt', '129695428');
  url.searchParams.set('ct', incoming === 'oddknack_qa' ? 'oddknack_qa' : channel);
  url.searchParams.set('mt', '8');
  link.href = url.href;
  const qr = link.querySelector('img');
  if (qr) qr.src = '/games/cheeky-roll/qr-channel-' + url.searchParams.get('ct') + '.png';
}

if (campaign || incoming === 'oddknack_qa') {
  // Preserve the channel when a visitor goes from the studio to the game.
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const dest = new URL(link.href);
    if (
      dest.origin !== location.origin ||
      !dest.pathname.endsWith('/cheeky-roll/') ||
      dest.pathname === location.pathname
    )
      continue;
    dest.searchParams.set('utm_source', campaign || 'oddknack_qa');
    dest.searchParams.set('utm_medium', campaign === 'producthunt' ? 'launch' : 'social');
    dest.searchParams.set('utm_campaign', 'cheeky_roll');
    link.href = dest.href;
  }
}
