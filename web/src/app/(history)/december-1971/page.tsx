import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { num } from "@/lib/bn";
import { DECEMBER_1971, FEATURED_DAYS, LIBERATION, decDateBn, decDateEn, type Ref } from "@/lib/history-extra";
import SiteHeader from "@/components/forms/SiteHeader";
import s from "@/components/forms/forms.module.css";
import { HistoryNav, PhotoFigure, pick } from "../shared";

export const metadata: Metadata = {
  title: "বিজয়ের মাস — ডিসেম্বর ১৯৭১",
  description: "১৯৭১ সালের ডিসেম্বরের দিনপঞ্জি: যৌথ কমান্ড গঠন, স্বীকৃতি, জেলায় জেলায় হানাদারমুক্তি, বুদ্ধিজীবী হত্যা ও ১৬ ডিসেম্বরের মহান বিজয় — তথ্যসূত্রসহ।",
};

export default async function December() {
  const lang = await getLang();
  const en = lang === "en";
  const p = pick(en);
  const days = [...new Set([...DECEMBER_1971.map((x) => x.d), ...LIBERATION.map((x) => x.d)])].sort((a, b) => a - b);
  const victory = FEATURED_DAYS.find((d) => d.slug === "16-december")!;

  return (
    <div className={s.page}>
      <SiteHeader lang={lang} />
      <section className={`${s.hero} ${s.gut}`} style={{ paddingBottom: 24 }}>
        <div style={{ flex: "1 1 560px", maxWidth: 780 }}>
          <div className={s.eyebrow}>{p("বঙ্গবন্ধু ঐতিহাসিক আর্কাইভ", "Bangabandhu historical archive")}</div>
          <h1 className={s.h1}>{p("বিজয়ের মাস — ডিসেম্বর ১৯৭১", "Month of Victory — December 1971")}</h1>
          <p className={s.lead}>
            {p(
              "যৌথ কমান্ড গঠন থেকে ১৬ ডিসেম্বরের মহান বিজয় — দিন ধরে ধরে মুক্তিযুদ্ধের চূড়ান্ত মাস, জেলায় জেলায় হানাদারমুক্তির তারিখসহ। প্রতিটি তথ্যের উৎস দেওয়া হলো; যেসব জেলার তারিখ নিয়ে সূত্রে মতভেদ আছে, যাচাই শেষে সেগুলো যুক্ত হবে।",
              "From the joint command to the great victory of 16 December — the last month of the Liberation War day by day, with the dates districts were freed. Every entry is sourced; districts whose dates differ between sources will be added once verified.",
            )}
          </p>
        </div>
      </section>
      <section className={`${s.feed} ${s.gut}`}>
        <HistoryNav en={en} here="december" />
        <div style={{ maxWidth: 820, marginTop: 16 }}><PhotoFigure photo={victory.photo} en={en} /></div>
        <ol style={{ listStyle: "none", padding: 0, margin: "32px 0 0", maxWidth: 820 }}>
          {days.map((d) => {
            const ev = DECEMBER_1971.filter((x) => x.d === d);
            const freed = LIBERATION.filter((x) => x.d === d);
            const refs: Ref[] = [...ev.map((x) => x.ref), ...freed.map((x) => x.ref)].filter((r, k, a) => a.findIndex((y) => y.url === r.url) === k);
            const feat = ev.find((x) => x.day);
            return (
              <li key={d} id={`d${d}`} style={{ padding: "22px 0", borderTop: "1px solid #ddd7cb", scrollMarginTop: 96 }}>
                <h2 className={s.h2} style={{ fontSize: 26 }}>{p(decDateBn(d), decDateEn(d))}</h2>
                {ev.map((x, k) => <p key={k} style={{ marginTop: 10, fontSize: 19, lineHeight: 1.65 }}>{p(x.bn, x.en)}</p>)}
                {freed.length > 0 && (
                  <p style={{ marginTop: 10, fontSize: 19 }}>
                    <b>{p("হানাদারমুক্ত: ", "Freed: ")}</b>
                    {freed.map((x) => p(x.bn, x.en)).join(", ")}
                  </p>
                )}
                <div className={s.meta} style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: "4px 14px" }}>
                  {feat?.day && <a href={`/days/${feat.day}`} style={{ fontWeight: 600 }}>{p("বিস্তারিত →", "In detail →")}</a>}
                  {refs.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a>)}
                </div>
              </li>
            );
          })}
        </ol>
        <p className={s.meta} style={{ marginTop: 24, maxWidth: 820 }}>
          {p(`এই তালিকায় ${num(LIBERATION.length, lang)}টি জেলা শহরের হানাদারমুক্তির তারিখ যাচাই করে যুক্ত করা হয়েছে। মানচিত্রেও এগুলো দেখা যাবে।`,
            `${LIBERATION.length} district towns are listed here with verified liberation dates; they also appear on the map.`)}{" "}
          <a href="/#atlas">{p("মানচিত্রে দেখুন →", "See them on the map →")}</a>
        </p>
      </section>
    </div>
  );
}
