import s from "@/components/forms/forms.module.css";
import { CLS_LABEL, commonsImg, commonsPage, type Photo, type Ref } from "@/lib/history-extra";

export const pick = (en: boolean) => (bn: string, eng: string) => (en ? eng : bn);

/** links between the history pages, shown under each page title */
export function HistoryNav({ en, here }: { en: boolean; here: "days" | "december" | "today" | "development" }) {
  const p = pick(en);
  const items = [
    ["today", "/today", p("ইতিহাসে আজকের দিন", "On this day")],
    ["days", "/days", p("স্মরণীয় দিন", "Landmark days")],
    ["december", "/december-1971", p("বিজয়ের মাস — ডিসেম্বর ১৯৭১", "Month of Victory — December 1971")],
    ["development", "/development", p("উন্নয়নের সময়রেখা", "Development timeline")],
  ] as const;
  return (
    <div className={s.filters} style={{ position: "static" }}>
      <a href="/#history" className={`${s.chip} ${s.pill}`} style={{ textDecoration: "none" }}>{p("← ইতিহাসের সময়রেখা", "← Historical timeline")}</a>
      {items.map(([k, href, label]) => (
        <a key={k} href={href} aria-current={k === here ? "page" : undefined} className={`${s.chip} ${s.pill} ${k === here ? s.on : ""}`} style={{ textDecoration: "none" }}>
          {label}
        </a>
      ))}
    </div>
  );
}

export function PhotoFigure({ photo, w = 1280, en = false }: { photo: Photo; w?: number; en?: boolean }) {
  return (
    <figure style={{ margin: 0 }}>
      <img src={commonsImg(photo.file, w)} alt={photo.alt} loading="lazy" decoding="async" referrerPolicy="no-referrer"
        style={{ width: "100%", height: "auto", borderRadius: 6, display: "block", background: "#e8e3d8" }} />
      <figcaption className={s.meta} style={{ marginTop: 8 }}>
        {photo.cls && <b style={{ marginRight: 6 }}>{CLS_LABEL[photo.cls][en ? 1 : 0]}</b>}
        {photo.alt}{photo.date ? ` (${photo.date})` : ""} ·{" "}
        <a href={commonsPage(photo.file)} target="_blank" rel="noopener noreferrer">{photo.credit}</a> · {photo.license}
      </figcaption>
    </figure>
  );
}

export function Refs({ refs, en }: { refs: Ref[]; en: boolean }) {
  if (!refs.length) return null;
  return (
    <section style={{ marginTop: 36, paddingTop: 24, borderTop: "1px solid #ddd7cb" }}>
      <h2 className={s.h2} style={{ fontSize: 24 }}>{en ? "Sources and references" : "তথ্যসূত্র"}</h2>
      <ul style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 6 }}>
        {refs.map((r) => (
          <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a></li>
        ))}
      </ul>
    </section>
  );
}
