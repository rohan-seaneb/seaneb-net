// Site-wide switches.

/**
 * Cloudflare Web Analytics (cookie-free, no consent needed).
 * Paste the token from Cloudflare dashboard → Analytics & Logs → Web Analytics → Add a site → "JS snippet"
 * (the value of "token" in data-cf-beacon). Leave '' when the site is proxied through Cloudflare with
 * automatic setup enabled, or to disable analytics.
 */
export const CF_BEACON_TOKEN = '';

/**
 * The cookie banner shows on any page with an optional
 * <script type="text/plain" data-consent="analytics|marketing">, or everywhere when this is true.
 * Cloudflare Web Analytics sets no cookies, so it does not need the banner.
 */
export const FORCE_COOKIE_BANNER = false;
