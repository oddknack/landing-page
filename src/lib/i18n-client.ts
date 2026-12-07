import type { ClientLocalePayload, RuntimeStrings } from '../i18n/types';

let cached: ClientLocalePayload | null = null;

export function getClientRuntime(): RuntimeStrings {
  if (!cached) {
    const el = document.getElementById('oddknack-locale-data');
    if (el?.textContent) {
      cached = JSON.parse(el.textContent) as ClientLocalePayload;
    }
  }
  if (!cached) {
    throw new Error('Missing #oddknack-locale-data payload');
  }
  return cached.runtime;
}

export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`
  );
}
