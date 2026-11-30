import type { PrismaClient } from "@prisma/client";
import { HISTORY_DATES, HISTORY_HIDE, HISTORY_PHOTOS, commonsPage, commonsUrl, isFile } from "./history-media";

/**
 * Apply prisma/history-media.ts to a database: exact event dates, photo → event links, hidden photos.
 * Safe to run again. Never overwrites a date an admin has already changed.
 * Returns the lines it would print; writes only when `apply` is true.
 */
export async function applyHistory(db: PrismaClient, apply: boolean) {
  const out: string[] = [];
  const chapters = await db.historyChapter.findMany({ orderBy: { order: "asc" }, include: { events: true } });
  const ev = (c: number, text: string) => chapters[c]?.events.find((e) => e.textBn.startsWith(text));

  // 1. dates
  for (const d of HISTORY_DATES) {
    const e = ev(d.c, d.text);
    if (!e) { out.push(`date  ? not found   ch${d.c} "${d.text}…"`); continue; }
    if (e.dateBn === d.bn) { out.push(`date  = already     ${d.bn}`); continue; }
    if (e.dateBn !== d.from) { out.push(`date  - kept (admin edited) "${e.dateBn}"  for "${d.text}…"`); continue; }
    out.push(`date  ✎ ${d.from} → ${d.bn}`);
    if (apply) await db.timelineEvent.update({ where: { id: e.id }, data: { dateBn: d.bn, dateEn: d.en, ...(d.order != null ? { order: d.order } : {}) } });
  }

  // 2. photos
  const assets = await db.mediaAsset.findMany({ where: { ownerType: "CHAPTER" } });
  const sortIn = new Map<number, number>();
  for (const p of HISTORY_PHOTOS) {
    const ch = chapters[p.c];
    const e = ev(p.c, p.event);
    if (!ch || !e) { out.push(`photo ? event not found ch${p.c} "${p.event}…"`); continue; }
    const sort = sortIn.get(p.c) ?? 0;
    sortIn.set(p.c, sort + 1);
    const data = { ownerId: ch.id, slot: `ev:${e.id}`, sort, alt: p.alt, caption: p.alt, hidden: false };
    const have = assets.find((a) => isFile(a.externalUrl, p.file));
    if (have) {
      const moved = have.ownerId !== ch.id ? " (moved from another chapter)" : "";
      out.push(`photo ↺ link  ${e.dateBn.padEnd(18)} ${p.file.slice(0, 60)}${moved}`);
      if (apply) await db.mediaAsset.update({ where: { id: have.id }, data });
    } else {
      out.push(`photo + add   ${e.dateBn.padEnd(18)} ${p.file.slice(0, 60)}`);
      if (apply)
        await db.mediaAsset.create({
          data: {
            ...data, state: "READY", kind: "IMAGE", ownerType: "CHAPTER", externalUrl: commonsUrl(p.file),
            credit: "Wikimedia Commons", license: p.license ?? "Public domain", sourceUrl: commonsPage(p.file),
          },
        });
    }
  }

  // 3. photos that match no event
  for (const f of HISTORY_HIDE) {
    const a = assets.find((x) => isFile(x.externalUrl, f));
    if (!a) { out.push(`hide  ? not found   ${f.slice(0, 60)}`); continue; }
    if (a.hidden) { out.push(`hide  = already     ${f.slice(0, 60)}`); continue; }
    out.push(`hide  ⊘ ${f.slice(0, 60)}`);
    if (apply) await db.mediaAsset.update({ where: { id: a.id }, data: { hidden: true, slot: null } });
  }
  return out;
}
