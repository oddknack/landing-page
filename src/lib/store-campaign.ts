const params = new URLSearchParams(location.search);
if ((params.get('utm_source') ?? params.get('ref')) === 'producthunt') {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-cheeky-ios]')) {
    const url = new URL(link.href);
    url.search = 'pt=129695428&ct=producthunt&mt=8';
    link.href = url.href;

    const qr = link.querySelector('img');
    if (qr) {
      const region = url.pathname.split('/')[1];
      qr.src = `/games/cheeky-roll/qr-producthunt-${region}.png`;
    }
  }
}
