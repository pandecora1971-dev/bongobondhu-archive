/**
 * Bring an existing database up to date with the history and copy files WITHOUT re-seeding:
 * dates (history-media, dev-dates, timeline-add), the editorial pass (copy-bn), the 5 August
 * section (a24-data), event keys (event-keys) and one archival image per event by key (event-photos).
 *
 *   npm run history:link                    # dry run: lists every change
 *   npm run history:link -- --apply         # writes them
 *   npm run history:link -- --check-links   # also checks that every Commons image and document link opens
 *
 * Afterwards press "ক্যাশ রিফ্রেশ করুন" in the admin (অন্যান্য কনটেন্ট) to see it on the homepage at once.
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { applyHistory } from "../prisma/history-apply";
import { applyDevDates } from "../prisma/dev-dates";
import { applyCopy, applyRevision2 } from "../prisma/copy-bn";
import { applyTimeline } from "../prisma/timeline-add";
import { applyA24 } from "../prisma/a24-data";
import { applyKeys } from "../prisma/event-keys";
import { applyEventPhotos, EVENT_PHOTOS_BY_KEY } from "../prisma/event-photos";
import { commonsUrl } from "../prisma/history-media";

const db = new PrismaClient();
const apply = process.argv.includes("--apply");

async function main() {
  const host = (process.env.DATABASE_URL ?? "").replace(/^.*@([^/:?]+).*$/, "$1");
  console.log(`database host: ${host}${apply ? "" : "  (dry run — pass --apply to write)"}`);
  if (process.argv.includes("--check-links")) {
    let bad = 0;
    for (const p of EVENT_PHOTOS_BY_KEY) {
      const url = p.file ? commonsUrl(p.file, 320) : p.doc!.url;
      let st = 0;
      for (let t = 0; t < 3 && st !== 200; t++) {
        st = (await fetch(url, { redirect: "follow", headers: { "User-Agent": "history-archive-check/1.0" } }).catch(() => ({ status: 0 }))).status;
        if (st !== 200) await new Promise((ok) => setTimeout(ok, 2500));
      }
      if (st !== 200) { bad++; console.log(`✗ ${st} ${p.key} ${p.file ?? p.doc!.url}`); }
      await new Promise((ok) => setTimeout(ok, 500));
    }
    console.log(`link check: ${EVENT_PHOTOS_BY_KEY.length} checked, ${bad} failed`);
  }
  for (const step of [applyHistory, applyDevDates, applyCopy, applyTimeline, applyRevision2, applyA24, applyKeys, applyEventPhotos])
    for (const line of await step(db, apply)) console.log(line);
  if (apply) console.log("✓ written. Refresh the homepage cache from the admin dashboard to see it now.");
}

main().finally(() => db.$disconnect());
