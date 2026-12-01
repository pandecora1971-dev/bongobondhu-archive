import type { Metadata } from "next";
import { getLang } from "@/lib/i18n";
import { FEATURED_DAYS, commonsImg } from "@/lib/history-extra";
import SiteHeader from "@/components/forms/SiteHeader";
import s from "@/components/forms/forms.module.css";
import { HistoryNav, pick } from "../shared";

export const metadata: Metadata = {
  title: "স্মরণীয় দিন",
  description: "৭ মার্চ, ২৬ মার্চ, ১০ এপ্রিল, ১৭ এপ্রিল, ১৪ ডিসেম্বর, ১৬ ডিসেম্বর, ১০ জানুয়ারি, ১২ জানুয়ারি ও ৪ নভেম্বর — বাংলাদেশের ইতিহাসের স্মরণীয় দিনগুলো, আলোকচিত্র ও তথ্যসূত্রসহ।",
};

export default async function Days() {
  const lang = await getLang();
  const en = lang === "en";
  const p = pick(en);
  return (
    <div className={s.page}>
      <SiteHeader lang={lang} />
      <section className={`${s.hero} ${s.gut}`} style={{ paddingBottom: 24 }}>
        <div style={{ flex: "1 1 560px", maxWidth: 780 }}>
          <div className={s.eyebrow}>{p("বঙ্গবন্ধু ঐতিহাসিক আর্কাইভ", "Bangabandhu historical archive")}</div>
          <h1 className={s.h1}>{p("স্মরণীয় দিন", "Landmark days")}</h1>
          <p className={s.lead}>
            {p(
              "স্বাধীনতার পথরেখায় যে দিনগুলো জাতির ইতিহাস বদলে দিয়েছে — প্রতিটি দিনের প্রেক্ষাপট, আলোকচিত্র ও মূল তথ্যসূত্রসহ।",
              "The days that changed the nation’s history on the road to independence — each with its context, photographs and original sources.",
            )}
          </p>
        </div>
      </section>
      <section className={`${s.feed} ${s.gut}`}>
        <HistoryNav en={en} here="days" />
        <div className={s.grid}>
          {FEATURED_DAYS.map((d) => (
            <a key={d.slug} href={`/days/${d.slug}`} className={s.post} style={{ textDecoration: "none", color: "inherit" }}>
              <div className={s.postImg}>
                <img src={commonsImg(d.photo.file, 640)} alt={d.photo.alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
              </div>
              <div className={s.postBody}>
                {d.observedBn && <div className={s.tags}><span className={s.tagOrg}>{p(d.observedBn, d.observedEn!)}</span></div>}
                <h3>{p(d.titleBn, d.titleEn)}</h3>
                <div className={s.postMeta}><b>{p(d.dateBn, d.dateEn)}</b></div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
