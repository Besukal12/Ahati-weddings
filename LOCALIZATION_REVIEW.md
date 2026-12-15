# Ahati Weddings — Amharic localization review

The Amharic copy is written in a respectful plural register and keeps the brand name **Ahati Weddings** in Latin letters. The English strings were retained in `src/messages/en.json`; Amharic strings are in `src/messages/am.json` with matching keys and placeholder names.

## Needs review by an Amharic editor familiar with Ethiopian Orthodox weddings

1. **ቴሎሽ (Telosh)** — confirm the preferred Amharic spelling and that the description matches how the families using Ahati understand the ceremony.
2. **መልስ (Melse)** — confirm the spelling and the exact meaning/timing in the wedding context. The source content names this tradition but does not explain its local variations.
3. **የቤተሰብ ኮሚቴ** — confirm this is the natural term Ahati's clients use for the family wedding committee.
4. **ከሠርግ በፊት ዝግጅት / ትምህርት** — confirm whether Ahati means practical preparation, premarital education, or a specific program. The translation intentionally avoids inventing a religious course.
5. **የሥርዓትና የተሳታፊዎች ቅንጅት** — check whether this accurately communicates Ahati's protocol and participant-coordination service.
6. **ቃል ኪዳን / ሥርዓተ ተክሊል** — these terms were not inserted into the current page copy because the source code does not explicitly describe those ceremonies. If Ahati specifically coordinates either ceremony, confirm the wording and where it belongs with a knowledgeable church-wedding reviewer before adding it.
7. **Church terminology** — verify the use of **የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን** in the About copy and confirm any church-specific claims with clergy or the relevant parish.

## Product / technical notes

- `next-intl` uses `localePrefix: 'as-needed'`: English keeps existing paths (`/services`), Amharic uses `/am/services`.
- The locale cookie is named `AHATI_LOCALE` and is configured for one year.
- The language toggle keeps the current pathname, query string, and hash.
- The existing Contact form is still a front-end preview; it does not submit data. This localization work does not change that behavior.
- `src/lib/gallery.ts` was retired after its display content moved into the message files. `src/lib/posts.ts` now contains shared article types only; all article copy is in the message files.

## Validation performed

- Both JSON files parse successfully.
- English and Amharic message trees have matching keys and array lengths.
- All `{placeholder}` names match between locales.
- A full Next.js install/build was not run in this environment because pnpm and the project dependencies are not installed here. Run `pnpm install`, `pnpm lint`, and `pnpm build` locally before deployment.
