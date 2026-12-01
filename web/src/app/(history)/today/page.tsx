import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { getHome } from "@/lib/content";
import { MONTHS_BN, MONTHS_EN, bnd, num, parseBnDate } from "@/lib/bn";
import { DECEMBER_1971, FEATURED_DAYS, LIBERATION } from "@/lib/history-extra";
import SiteHeader from "@/components/forms/SiteHeader";
import s from "@/components/forms/forms.module.css";
import { HistoryNav, pick } from "../shared";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "ইতিহাসে আজকের দিন",
  description: "বঙ্গবন্ধু ও বাংলাদেশের ইতিহাসে আজকের দিনে কী ঘটেছিল — ১৯৪৮ থেকে ১৯৭৫ সালের যাচাইকৃত ঘটনা, তারিখ ও তথ্যসূত্রসহ।",
};

type Hit = { y: number; bn: string; en: string; href?: string; tagBn: string; tagEn: string };

/** today's month and day in Bangladesh */
function dhakaToday() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", month: "numeric", day: "numeric" }).formatToParts(new Date());
  return { m: Number(parts.find((x) => x.type === "month")!.value), d: Number(parts.find((x) => x.type === "day")!.value) };
}

/** days in a month (February counts 29 so 29 February can be browsed) */
const DIM = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function shift(m: number, d: number, by: number) {
  let mm = m, dd = d + by;
  if (dd < 1) { mm = mm === 1 ? 12 : mm - 1; dd = DIM[mm - 1]; }
  else if (dd > DIM[mm - 1]) { mm = mm === 12 ? 1 : mm + 1; dd = 1; }
  return { m: mm, d: dd };
}

export default async function Today({ searchParams }: { searchParams: Promise<{ m?: string; d?: string }> }) {
  const lang = await getLang();
  const en = lang === "en";
  const p = pick(en);
  const sp = await searchParams;
  const today = dhakaToday();
  const m0 = Number(sp.m), d0 = Number(sp.d);
  const valid = Number.isInteger(m0) && m0 >= 1 && m0 <= 12 && Number.isInteger(d0) && d0 >= 1 && d0 <= DIM[m0 - 1];
  const { m, d } = valid ? { m: m0, d: d0 } : today;
  const isToday = m === today.m && d === today.d;

  const H = await getHome();
  const hits: Hit[] = [];
  for (const c of H.chapters)
    for (const e of c.events) {
      const x = parseBnDate(e.dateBn);
      // a featured day has its own, fuller entry below
      const featured = FEATURED_DAYS.some((f) => x && f.y === x.y && f.m === x.m && f.d === x.d);
      if (x && x.m === m && x.d === d && !featured) hits.push({ y: x.y, bn: `${e.dateBn}: ${e.textBn}`, en: `${e.dateEn}: ${e.textEn}`, href: "/#history", tagBn: c.titleBn, tagEn: c.titleEn });
    }
  for (const f of FEATURED_DAYS)
    if (f.m === m && f.d === d) hits.push({ y: f.y, bn: `${f.dateBn}: ${f.titleBn}`, en: `${f.dateEn}: ${f.titleEn}`, href: `/days/${f.slug}`, tagBn: f.observedBn ?? "স্মরণীয় দিন", tagEn: f.observedEn ?? "Landmark day" });
  if (m === 12) {
    const freed = LIBERATION.filter((x) => x.d === d);
    if (freed.length)
      hits.push({ y: 1971, bn: `১৯৭১ সালের ${bnd(d)} ডিসেম্বর: হানাদারমুক্ত ${freed.map((x) => x.bn).join(", ")}।`, en: `${d} December 1971: ${freed.map((x) => x.en).join(", ")} freed.`, href: `/december-1971#d${d}`, tagBn: "বিজয়ের মাস", tagEn: "Month of Victory" });
    if (!hits.length && DECEMBER_1971.some((x) => x.d === d)) hits.push({ y: 1971, bn: "১৯৭১ সালের ডিসেম্বর", en: "December 1971", href: `/december-1971#d${d}`, tagBn: "বিজয়ের মাস", tagEn: "Month of Victory" });
  }
  // one line per event: featured pages win over the same timeline entry
  const seen = new Set<string>();
  const list = hits
    .sort((a, b) => a.y - b.y || (a.href?.startsWith("/days") ? -1 : 1))
    .filter((h) => { const k = `${h.y}:${h.href?.startsWith("/days") ? "feat" : h.bn}`; if (seen.has(k)) return false; seen.add(k); return true; });

  const label = en ? `${d} ${MONTHS_EN[m - 1]}` : `${bnd(d)} ${MONTHS_BN[m - 1]}`;
  const prev = shift(m, d, -1), next = shift(m, d, 1);
  const link = (x: { m: number; d: number }) => `/today?m=${x.m}&d=${x.d}`;

  return (
    <div className={s.page}>
      <SiteHeader lang={lang} />
      <section className={`${s.hero} ${s.gut}`} style={{ paddingBottom: 24 }}>
        <div style={{ flex: "1 1 560px", maxWidth: 780 }}>
          <div className={s.eyebrow}>{p("ইতিহাসে আজকের দিন", "On this day in history")}</div>
          <h1 className={s.h1}>{isToday ? <>{p("আজ, ", "Today, ")}<em>{label}</em></> : <em>{label}</em>}</h1>
          <p className={s.lead}>{p("১৯৪৮ থেকে ১৯৭৫ — এই দিনে বঙ্গবন্ধু ও বাংলাদেশের ইতিহাসে যা ঘটেছিল, আর্কাইভের যাচাইকৃত তথ্য থেকে।", "1948 to 1975 — what happened on this day in the history of Bangabandhu and Bangladesh, from the archive’s verified records.")}</p>
        </div>
      </section>
      <section className={`${s.feed} ${s.gut}`}>
        <HistoryNav en={en} here="today" />
        <form method="get" action="/today" className={s.filters} style={{ position: "static", borderTop: 0, paddingTop: 0 }}>
          <a href={link(prev)} className={`${s.chip} ${s.pill}`} style={{ textDecoration: "none" }} aria-label={p("আগের দিন", "Previous day")}>←</a>
          <label className={s.meta}>
            {p("মাস", "Month")}{" "}
            <select name="m" defaultValue={m} className={s.select}>
              {MONTHS_BN.map((x, i) => <option key={i} value={i + 1}>{en ? MONTHS_EN[i] : x}</option>)}
            </select>
          </label>
          <label className={s.meta}>
            {p("দিন", "Day")}{" "}
            <select name="d" defaultValue={d} className={s.select}>
              {Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{num(i + 1, lang)}</option>)}
            </select>
          </label>
          <button type="submit" className={s.btnDark} style={{ minHeight: 42 }}>{p("দেখুন", "Show")}</button>
          <a href={link(next)} className={`${s.chip} ${s.pill}`} style={{ textDecoration: "none" }} aria-label={p("পরের দিন", "Next day")}>→</a>
          {!isToday && <a href="/today" className={`${s.chip} ${s.pill}`} style={{ textDecoration: "none" }}>{p("আজ", "Today")}</a>}
        </form>
        {list.length ? (
          <ol style={{ listStyle: "none", padding: 0, margin: "8px 0 0", maxWidth: 820 }}>
            {list.map((h, k) => (
              <li key={k} style={{ padding: "18px 0", borderTop: "1px solid #ddd7cb" }}>
                <div className={s.tags}><span className={s.tagOrg}>{p(h.tagBn, h.tagEn)}</span></div>
                <p style={{ marginTop: 8, fontSize: 19, lineHeight: 1.6 }}>{h.href ? <a href={h.href}>{p(h.bn, h.en)}</a> : p(h.bn, h.en)}</p>
              </li>
            ))}
          </ol>
        ) : (
          <div className={s.empty}>
            <b>{p("এই দিনের কোনো যাচাইকৃত ঘটনা এখনো আর্কাইভে নেই", "No verified event for this day in the archive yet")}</b>
            <p>{p("যাচাই ছাড়া কোনো ঘটনা বা তারিখ যুক্ত করা হয় না। আপনার কাছে উৎসসহ তথ্য থাকলে পাঠাতে পারেন।", "No event or date is added without verification. If you have sourced information, please send it.")}</p>
            <a href="/#contribute" className={s.btnDark}>{p("তথ্য দিন →", "Contribute →")}</a>
          </div>
        )}
      </section>
    </div>
  );
}
