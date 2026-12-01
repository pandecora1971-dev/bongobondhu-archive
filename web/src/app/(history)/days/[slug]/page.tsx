import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLang } from "@/lib/i18n";
import { getHome } from "@/lib/content";
import { parseBnDate } from "@/lib/bn";
import { FEATURED_DAYS } from "@/lib/history-extra";
import SiteHeader from "@/components/forms/SiteHeader";
import s from "@/components/forms/forms.module.css";
import { HistoryNav, PhotoFigure, Refs, pick } from "../../shared";


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = FEATURED_DAYS.find((x) => x.slug === slug);
  return d ? { title: `${d.titleBn} · ${d.dateBn}`, description: d.bn[0] } : {};
}

export default async function Day({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = FEATURED_DAYS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const d = FEATURED_DAYS[i];
  const lang = await getLang();
  const en = lang === "en";
  const p = pick(en);
  const H = await getHome();
  // timeline events on the same day
  const same = H.chapters.flatMap((c) => c.events).filter((e) => {
    const x = parseBnDate(e.dateBn);
    return x && x.y === d.y && x.m === d.m && x.d === d.d;
  });
  const prev = FEATURED_DAYS[i - 1], next = FEATURED_DAYS[i + 1];

  return (
    <div className={s.page}>
      <SiteHeader lang={lang} />
      <main id="main-content" className={s.gut} style={{ paddingTop: 48, paddingBottom: 80 }}>
        <HistoryNav en={en} here="days" />
        <article style={{ maxWidth: 820, margin: "24px auto 0" }}>
          <p className={s.eyebrow}>{d.observedBn ? p(d.observedBn, d.observedEn!) : p("স্মরণীয় দিন", "Landmark day")}</p>
          <h1 className={s.h1}>{p(d.titleBn, d.titleEn)}</h1>
          <p className={s.lead} style={{ fontWeight: 600 }}>{p(d.dateBn, d.dateEn)}</p>
          <div style={{ marginTop: 28 }}><PhotoFigure photo={d.photo} en={en} /></div>
          {(en ? d.en : d.bn).map((t, k) => (
            <p key={k} style={{ marginTop: 18, fontSize: 19, lineHeight: 1.7 }}>{t}</p>
          ))}
          {d.quote && (
            <blockquote style={{ margin: "28px 0 0", padding: "18px 22px", borderLeft: "4px solid oklch(0.52 0.16 28)", background: "#fff" }}>
              <p style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.5 }}>“{p(d.quote.bn, d.quote.en)}”</p>
              <footer className={s.meta} style={{ marginTop: 8 }}>— {p(d.quote.whoBn, d.quote.whoEn)}</footer>
            </blockquote>
          )}
          {same.length > 0 && (
            <section style={{ marginTop: 36, paddingTop: 24, borderTop: "1px solid #ddd7cb" }}>
              <h2 className={s.h2} style={{ fontSize: 24 }}>{p("সময়রেখায় এই দিন", "This day on the timeline")}</h2>
              <ul style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 8 }}>
                {same.map((e) => <li key={e.id}><b>{p(e.dateBn, e.dateEn)}</b> — {p(e.textBn, e.textEn)}</li>)}
              </ul>
            </section>
          )}
          <Refs refs={d.refs} en={en} />
          <nav style={{ display: "flex", justifyContent: "space-between", gap: 16, marginTop: 40, paddingTop: 20, borderTop: "1px solid #ddd7cb" }}>
            {prev ? <a href={`/days/${prev.slug}`}>← {p(prev.titleBn, prev.titleEn)}</a> : <span />}
            {next ? <a href={`/days/${next.slug}`}>{p(next.titleBn, next.titleEn)} →</a> : <span />}
          </nav>
        </article>
      </main>
    </div>
  );
}
