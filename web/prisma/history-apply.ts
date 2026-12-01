import type { PrismaClient } from "@prisma/client";
import { HISTORY_DATES, HISTORY_HIDE, isFile } from "./history-media";
import { EVENT_REMOVE, EVENT_TEXT } from "./copy-bn";
import { bnLongDate } from "../src/lib/bn";

/**
 * Apply prisma/history-media.ts to a database: exact event dates, photo → event links, hidden photos.
 * Safe to run again. Never overwrites a date an admin has already changed.
 * Returns the lines it would print; writes only when `apply` is true.
 */
export async function applyHistory(db: PrismaClient, apply: boolean) {
  const out: string[] = [];
  const chapters = await db.historyChapter.findMany({ orderBy: { order: "asc" }, include: { events: true } });
  // events are keyed by the start of their original text; after the editorial pass (copy-bn.ts) they carry the new text
  const renamed = (text: string) => EVENT_TEXT.filter(([old]) => old.startsWith(text)).map(([, bn]) => bn);
  const ev = (c: number, text: string) =>
    chapters[c]?.events.find((e) => e.textBn.startsWith(text) || renamed(text).includes(e.textBn));

  // 1. dates
  for (const d of HISTORY_DATES) {
    const e = ev(d.c, d.text);
    if (!e) { if (!EVENT_REMOVE.some((t) => t.startsWith(d.text))) out.push(`date  ? not found   ch${d.c} "${d.text}…"`); continue; }
    if (e.dateBn === d.bn || e.dateBn === bnLongDate(d.bn)) { out.push(`date  = already     ${d.bn}`); continue; }
    if (e.dateBn !== d.from && e.dateBn !== bnLongDate(d.from)) { out.push(`date  - kept (admin edited) "${e.dateBn}"  for "${d.text}…"`); continue; }
    out.push(`date  ✎ ${d.from} → ${d.bn}`);
    if (apply) await db.timelineEvent.update({ where: { id: e.id }, data: { dateBn: d.bn, dateEn: d.en, ...(d.order != null ? { order: d.order } : {}) } });
  }

  // 2. photos are tied to events by key in prisma/event-photos.ts
  const assets = await db.mediaAsset.findMany({ where: { ownerType: "CHAPTER" } });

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
