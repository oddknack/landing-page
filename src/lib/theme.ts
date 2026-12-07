/**
 * Modern Web Guidance compliant two-state dark mode toggle:
 * - Updates <meta name="color-scheme"> (`light dark` | `light` | `dark`)
 * - Reverts to system preference by removing localStorage key when target matches OS
 * - Syncs across tabs via `storage` event without stripping stored value on matchMedia changes
 */

const STORAGE_KEY = 'color-scheme';
type ExplicitScheme = 'light' | 'dark';

function getMeta(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function getSystemScheme(): ExplicitScheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme(): ExplicitScheme | null {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function getRenderedScheme(): ExplicitScheme {
  return getStoredScheme() ?? getSystemScheme();
}

function applyScheme(scheme: ExplicitScheme | null): void {
  const meta = getMeta();
  if (meta) {
    meta.content = scheme ?? 'light dark';
  }
}

export function toggleColorScheme(): ExplicitScheme {
  const current = getRenderedScheme();
  const target: ExplicitScheme = current === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();

  if (target === system) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Still apply in-memory even if storage is blocked
    }
    applyScheme(null);
  } else {
    try {
      window.localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Still apply in-memory even if storage is blocked
    }
    applyScheme(target);
  }
  return target;
}

export function initThemeSync(): void {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
      applyScheme(next);
    }
  });
}
