# Editorial and content policy

Set by the site owner on 2026-12-01. Applies to the homepage, historical timelines, project
descriptions, the activity feed (দুঃসময়ের গল্প), navigation, forms and metadata. The public
version is at `/editorial`.

The website is a thematic digital archive dedicated to documenting the historical contributions,
development initiatives, achievements and positive milestones of the Bangladesh Awami League and
its leadership.

**Content requirements**

- Focus on documented achievements, historical contributions, development projects and national progress.
- Use sophisticated, grammatically accurate, natural Bengali.
- Maintain a dignified, institutional and historically informed editorial tone.
- Preserve original historical dates, statistics, project statuses and archival documents.
- Include credible references and original sources wherever available.
- Do not fabricate achievements, exaggerate statistics or falsely attribute projects.
- Clearly distinguish completed, ongoing and proposed initiatives.
- Treat the platform as a selectively curated achievement archive rather than a comprehensive or
  politically neutral historical record, and say so publicly (footer and `/editorial`).
- Do not alter original archival documents or quotations.

**Where the copy lives**

| What | File |
|---|---|
| Homepage, navigation, contribution panel | `web/src/i18n/home.ts` |
| Report form, status page, activity feed | `web/src/i18n/forms.ts` |
| Policy pages (`/editorial`, `/about`, …) | `web/src/app/(information)/[policy]/page.tsx` |
| Site title and description | `web/src/app/layout.tsx` |
| Database copy (chapters, events, milestones, films, key years, map tour, 2024 timeline, index) | `web/prisma/copy-bn.ts`, applied with `npm run history:link -- --apply` |

The 2026-12-01 pass left out of the curated archive: the index category "শাসন ও জবাবদিহি" and the
1974 famine/emergency timeline entry. Both remain in `web/prisma/seed-data/data.json` if they are
ever wanted back.
