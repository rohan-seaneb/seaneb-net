import en from '../i18n/en.json';

export type Dict = typeof en;

export const SITE = 'https://www.seaneb.net';
export const EMAIL = 'hello@seaneb.net';
export const PARENT_URL = 'https://www.seaneb.org/';
export const DPIIT_URL = 'https://www.startupindia.gov.in/content/sih/en/block-chain-recognised-certificate.html?DIPP=DIPP30161';
export const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Madhav+Arcade+Jol+Anand+Gujarat+India';

export const SOCIALS = [
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/showcase/seaneb-net' },
  { key: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Seaneb.Net/' },
  { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/seaneb_net/' },
  { key: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@SeanebNet' },
] as const;

/** Locale registry. `hreflang` is what search engines see; `og` is the Open Graph locale. */
export const LOCALES = {
  en: { name: 'English', hreflang: 'en', og: 'en_US', dir: 'ltr' },
  ru: { name: 'Русский', hreflang: 'ru', og: 'ru_RU', dir: 'ltr' },
  de: { name: 'Deutsch', hreflang: 'de', og: 'de_DE', dir: 'ltr' },
  fr: { name: 'Français', hreflang: 'fr', og: 'fr_FR', dir: 'ltr' },
  it: { name: 'Italiano', hreflang: 'it', og: 'it_IT', dir: 'ltr' },
  es: { name: 'Español', hreflang: 'es', og: 'es_ES', dir: 'ltr' },
  pl: { name: 'Polski', hreflang: 'pl', og: 'pl_PL', dir: 'ltr' },
  ro: { name: 'Română', hreflang: 'ro', og: 'ro_RO', dir: 'ltr' },
  nl: { name: 'Nederlands', hreflang: 'nl', og: 'nl_NL', dir: 'ltr' },
  ar: { name: 'العربية', hreflang: 'ar', og: 'ar_AE', dir: 'rtl' },
} as const;

export type Lang = keyof typeof LOCALES;
export const LANGS = Object.keys(LOCALES) as Lang[];
export const DEFAULT_LANG: Lang = 'en';

const dicts = import.meta.glob<{ default: Dict }>('../i18n/*.json', { eager: true });

export function t(lang: Lang): Dict {
  const mod = dicts[`../i18n/${lang}.json`];
  return (mod?.default ?? en) as Dict;
}

/** Languages that actually have a translation file (English always does). */
export const AVAILABLE_LANGS = LANGS.filter((l) => l === 'en' || dicts[`../i18n/${l}.json`]);

/** Site-relative URL for a route ('' = home, 'services/' etc.) in a locale. */
export function url(lang: Lang, route = ''): string {
  const r = route.replace(/^\/+/, '');
  return lang === DEFAULT_LANG ? `/${r}` : `/${lang}/${r}`;
}

export const abs = (path: string) => new URL(path, SITE).href;

export const ROUTES = {
  home: '',
  services: 'services/',
  ai: 'ai-solutions/',
  industries: 'industries/',
  technologies: 'technologies/',
  hire: 'hire-developers/',
  about: 'about/',
  contact: 'contact/',
  privacy: 'privacy-policy/',
  terms: 'terms/',
  cookies: 'cookie-policy/',
} as const;

export const serviceRoute = (slug: string) => `services/${slug}/`;
