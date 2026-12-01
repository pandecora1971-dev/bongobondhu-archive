/**
 * Give history events their exact dates and tie each chapter photo to its event (prisma/history-media.ts),
 * and date the development index, key years and road (prisma/dev-dates.ts),
 * on an existing database WITHOUT re-seeding.
 *
 *   npm run history:link              # dry run: lists every change
 *   npm run history:link -- --apply   # writes them
 *
 * Afterwards press "ক্যাশ রিফ্রেশ করুন" in the admin (or wait up to an hour) to see it on the homepage.
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { applyHistory } from "../prisma/history-apply";
import { applyDevDates } from "../prisma/dev-dates";
import { applyCopy } from "../prisma/copy-bn";
import { applyTimeline } from "../prisma/timeline-add";
import { applyRevision2 } from "../prisma/copy-bn";
import { applyA24 } from "../prisma/a24-data";
import { HISTORY_PHOTOS, commonsUrl } from "../prisma/history-media";

const db = new PrismaClient();
const apply = process.argv.includes("--apply");

async function main() {
  const host = (process.env.DATABASE_URL ?? "").replace(/^.*@([^/:?]+).*$/, "$1");
  console.log(`database host: ${host}${apply ? "" : "  (dry run — pass --apply to write)"}`);
  if (process.argv.includes("--check-links")) {
    for (const p of HISTORY_PHOTOS) {
      const r = await fetch(commonsUrl(p.file, 320), { method: "HEAD", redirect: "follow", headers: { "User-Agent": "history-archive-check/1.0" } });
      if (!r.ok) console.log(`✗ ${r.status} ${p.file}`);
      await new Promise((ok) => setTimeout(ok, 400));
    }
    console.log("link check done");
  }
  for (const line of await applyHistory(db, apply)) console.log(line);
  for (const line of await applyDevDates(db, apply)) console.log(line);
  for (const line of await applyCopy(db, apply)) console.log(line);
  for (const line of await applyTimeline(db, apply)) console.log(line);
  for (const line of await applyRevision2(db, apply)) console.log(line);
  for (const line of await applyA24(db, apply)) console.log(line);
  if (apply) console.log("✓ written. Refresh the homepage cache from the admin dashboard to see it now.");
}

main().finally(() => db.$disconnect());
