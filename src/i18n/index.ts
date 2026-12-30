import es from './locales/es.json' with { type: 'json' };
import en from './locales/en.json' with { type: 'json' };
import {
  DEFAULT_LOCALE,
  HTML_ALLOWED_KEYS,
  LANG_STORAGE_KEY,
  LOCALE_META,
  LOCALES,
  type Locale,
} from './config.ts';

export { DEFAULT_LOCALE, HTML_ALLOWED_KEYS, LANG_STORAGE_KEY, LOCALE_META, LOCALES };
export type { Locale };

export type TranslationKey = keyof typeof es;
export type TranslationDictionary = Readonly<Record<TranslationKey, string>>;

export const translations: Readonly<Record<Locale, TranslationDictionary>> = {
  es,
  en,
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function getAlternateLocale(lang: Locale): Locale {
  return lang === 'es' ? 'en' : 'es';
}

export function homePath(lang: Locale = DEFAULT_LOCALE): string {
  return LOCALE_META[lang].homePath;
}

/** Builds the localized home URL preserving the current base path and hash. */
export function localizedHomeUrl(lang: Locale, currentHref: string, baseUrl = '/'): string {
  const current = new URL(currentHref);
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const relative = homePath(lang).replace(/^\//, '');
  const next = new URL(`${normalizedBase}${relative}`, current.origin);
  next.hash = current.hash;
  return next.href;
}

export function getTranslations(lang: Locale = DEFAULT_LOCALE): TranslationDictionary {
  return translations[lang];
}

export function t(lang: Locale, key: TranslationKey): string {
  return translations[lang][key];
}

/** Applies a translation safely: uses innerHTML only for allowlisted keys. */
export function applyTranslation(element: HTMLElement, key: string, value: string): void {
  if (HTML_ALLOWED_KEYS.has(key)) element.innerHTML = value;
  else element.textContent = value;
}
