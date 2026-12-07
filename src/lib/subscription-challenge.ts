type Turnstile = {
  render(container: HTMLElement, options: {
    sitekey: string;
    action: string;
    size: 'flexible';
    theme: 'auto';
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }): string;
  reset(id: string): void;
};

function loadTurnstile(): Promise<Turnstile> {
  const turnstileWindow = window as Window & { turnstile?: Turnstile };
  if (turnstileWindow.turnstile) return Promise.resolve(turnstileWindow.turnstile);

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.addEventListener('load', () => {
      if (turnstileWindow.turnstile) resolve(turnstileWindow.turnstile);
      else reject(new Error('Turnstile unavailable'));
    }, { once: true });
    script.addEventListener('error', () => {
      script.remove();
      reject(new Error('Could not load Turnstile'));
    }, { once: true });
    document.head.append(script);
  });
}

export async function renderSubscriptionChallenge(
  container: HTMLElement,
  endpoint: string,
  onToken: (token: string) => void,
  onExpired: () => void,
  onError: () => void,
) {
  const response = await fetch(`${endpoint}/config`, { signal: AbortSignal.timeout(8_000) });
  if (!response.ok) throw new Error('Subscription settings unavailable');
  const sitekey = (await response.json()).data?.turnstileSiteKey;
  if (typeof sitekey !== 'string' || !sitekey) throw new Error('Turnstile site key unavailable');

  const turnstile = await loadTurnstile();
  const id = turnstile.render(container, {
    sitekey,
    action: 'game_email_signup',
    size: 'flexible',
    theme: 'auto',
    callback: onToken,
    'expired-callback': onExpired,
    'error-callback': onError,
  });
  return () => turnstile.reset(id);
}
