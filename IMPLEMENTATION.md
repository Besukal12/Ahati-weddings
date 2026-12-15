# Ahati Weddings bilingual implementation

## Routing

- English (default): `/`, `/about`, `/services`, `/journal`, etc.
- Amharic: `/am`, `/am/about`, `/am/services`, `/am/journal`, etc.
- `next-intl` is configured with `localePrefix: 'as-needed'`, default locale `en`, and the `AHATI_LOCALE` cookie.
- The navbar language button keeps the current route, query string, and hash. It displays the active language and announces the destination language to assistive technology.

## Install and run

```bash
pnpm install
pnpm dev
```

The `next-intl` dependency is already declared in `package.json` as `^4.17.3`.

Before deployment:

```bash
pnpm lint
pnpm build
```

## Main files

- `src/messages/en.json` — English source copy, including all seven journal articles and gallery/service content.
- `src/messages/am.json` — Amharic copy with the same message keys and placeholders.
- `src/i18n/routing.ts` — locale and cookie configuration.
- `src/i18n/request.ts` — server-side message loading.
- `src/i18n/navigation.ts` — locale-aware `Link`, `useRouter`, and `usePathname`.
- `src/proxy.ts` — locale routing middleware for the Next.js 16 proxy convention.
- `src/app/[locale]/layout.tsx` — localized document language, fonts, provider, and structured data.
- `src/lib/seo.ts` and `src/app/sitemap.ts` — canonical URLs, `hreflang`, Open Graph locale, and localized sitemap alternates.
- `LOCALIZATION_REVIEW.md` — terminology requiring a local church-wedding review.

## Notes

- English page URLs are preserved; Amharic pages use the `/am` prefix.
- All internal links use the locale-aware navigation helpers.
- The contact form remains the original front-end preview and does not submit data.
- Full dependency installation, linting, and production build must be run in the project environment before deployment.
