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

**Revision of 2026-12-01 (owner's brief)**

- Development chapter: "শেখ হাসিনা ও বাংলাদেশ" / "উন্নয়ন, আধুনিকায়ন ও জাতীয় অর্জন"; full timeline at `/development`
  (`web/src/lib/dev-timeline.ts`). Term labels are calendar-year political periods; the exact oath and
  hand-over dates are shown inside each term.
- Every timeline event shows its own photograph; when no authentic photograph exists it shows
  "আলোকচিত্র সংগ্রহাধীন" — a photo is never borrowed from another event and nothing AI-generated is used.
- "৫ আগস্ট ২০২৪" (owner's revision): heading "দেশি-বিদেশি ষড়যন্ত্র ও অসাংবিধানিক ক্ষমতা দখল"; the account
  is worded as an interpretation ("…হিসেবে দেখা হয়"), followed by the documented events after it and the
  published statements behind it. The site as a whole is declared a curated Awami League archive (footer,
  `/editorial`). The dated timeline rows remain in `web/prisma/a24-data.ts` and the database but are not shown.

**Archival images (2026-12-01)**

- Every timeline image is tied to its event by the event's stable key (`TimelineEvent.key`,
  `web/prisma/event-keys.ts`), never by date strings or text. The manifest is `web/prisma/event-photos.ts`.
- Each image shows its classification — ঘটনার আলোকচিত্র (taken at the event), প্রাসঙ্গিক আলোকচিত্র (same
  person, place or process at another moment) or ঐতিহাসিক দলিল (original document) — together with the
  actual photo date, the source and the licence (`MediaAsset.classification`, `MediaAsset.photoDate`).
- Exact event photographs come first. A modern photograph is never presented as an event photograph; where
  no photograph exists, an original document is used, linked rather than copied when its reuse is not
  clearly permitted. Otherwise the event shows "আলোকচিত্র সংগ্রহাধীন".
- The eight 15 August memorial portraits stay empty until a photograph of that exact person can be verified.
