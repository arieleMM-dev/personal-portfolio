export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';
export const LANG_STORAGE_KEY = 'portfolio-lang';

export interface LocaleMeta {
  readonly label: string;
  readonly ogLocale: string;
  readonly alternateOgLocale: string;
  readonly homePath: string;
}

export const LOCALE_META: Readonly<Record<Locale, LocaleMeta>> = {
  es: {
    label: 'Español',
    ogLocale: 'es_EC',
    alternateOgLocale: 'en_US',
    homePath: '/',
  },
  en: {
    label: 'English',
    ogLocale: 'en_US',
    alternateOgLocale: 'es_EC',
    homePath: '/en/',
  },
};

/** Only explicitly allowlisted keys may render HTML; all others use textContent. */
export const HTML_ALLOWED_KEYS: ReadonlySet<string> = new Set([
  'experiences.chapterTitle',
]);
