# Seaneb.Net

Website of **Seaneb.Net**, the custom software development division of Seaneb Technologies Pvt Ltd.
Live at <https://www.seaneb.net>.

- **Stack:** [Astro](https://astro.build) static site, no client framework, about 3 KB of inline JavaScript (header menus and theme toggle).
- **Languages (10):** English (default, at `/`), Russian `/ru/`, German `/de/`, French `/fr/`, Italian `/it/`, Spanish `/es/`, Polish `/pl/`, Romanian `/ro/`, Dutch `/nl/`, Arabic `/ar/` (Modern Standard Arabic for the Gulf, right-to-left).
- **Design:** the Seaneb design system from seaneb.org (tokens, header, mega-menu, footer), with light and dark themes that follow the OS by default. The header button cycles System, Light and Dark.
- **SEO:** canonical URLs, `hreflang` alternates plus `x-default`, an i18n XML sitemap, Open Graph and Twitter cards, and JSON-LD (Organization with parent organization, WebSite, Service, FAQPage, BreadcrumbList).

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # checks translations, then builds to dist/
```

## Edit content

All copy lives in `src/i18n/<lang>.json`. `en.json` is the source of truth.
Every other locale must keep exactly the same keys and array lengths. `npm run check:i18n` enforces this and runs before every build.
To add a service, add an item to `services.items` in **every** locale file. Its page, menu entry, footer link and sitemap entry are generated from that item.

Technology names are in `src/lib/tech.ts`, icons in `src/lib/icons.ts`, and company links and contact details in `src/lib/i18n.ts`.

## Deploy

Every push to `main` builds and publishes to GitHub Pages through `.github/workflows/deploy.yml`.
The custom domain comes from `public/CNAME` (`www.seaneb.net`).

One-time setup:
1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. At your DNS provider, add `CNAME  www  →  <github-user-or-org>.github.io`. For the bare domain, add `A` records for `seaneb.net` pointing to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153.
3. Back in **Settings → Pages**, enter `www.seaneb.net` as the custom domain and tick **Enforce HTTPS** once the certificate has been issued.

Current status (all done): DNS at GoDaddy points to GitHub Pages, the certificate is issued and **Enforce HTTPS** is on.
`http://` and the bare `seaneb.net` both redirect with 301 to `https://www.seaneb.net/`. Pages also send
`upgrade-insecure-requests`, and `/.well-known/security.txt` lists the security contact (renew its `Expires` date yearly).

## Cookies and consent

The site sets no cookies. It keeps two strictly necessary entries in local storage (`seaneb-theme`, `seaneb-consent`), listed on `/cookie-policy/`.
The cookie banner is therefore off. It switches on by itself on any page that contains an optional script written as
`<script type="text/plain" data-consent="analytics" src="…"></script>` (or `data-consent="marketing"`); such scripts run only after the visitor allows that category.
To show the banner on every page anyway, set `FORCE_COOKIE_BANNER = true` in `src/lib/site-config.ts`.
The footer link "Cookie settings" always opens the settings dialog. When you add a tool, also add it to the table in the Cookie Policy (`cookies.rows` in each `src/i18n/*.json`).
