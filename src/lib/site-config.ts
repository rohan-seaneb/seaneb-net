// Site-wide switches.

/** Google Tag Manager container. Set to '' to remove GTM (and the banner) completely. */
export const GTM_ID = 'GTM-T8QCWLQF';

/**
 * Google Consent Mode v2.
 * 'basic'    – GTM is not loaded at all until the visitor allows Analytics or Marketing (strictest, recommended for EU visitors).
 * 'advanced' – GTM loads on every page with everything denied and sends cookieless pings until consent (better modelling, weaker privacy).
 */
export const CONSENT_MODE: 'basic' | 'advanced' = 'basic';

/**
 * The cookie banner shows when GTM_ID is set, on any page with an optional
 * <script type="text/plain" data-consent="analytics|marketing">, or everywhere when this is true.
 */
export const FORCE_COOKIE_BANNER = false;
