"use client";
import { useEffect, useRef, useState } from "react";

export type DevItem = {
  id: string;
  date: string;
  text: string;
  status: string;
  photo?: { full: string; thumb: string; alt: string; credit: string; license: string; source: string; cls: string; date: string };
  ref?: { label: string; url: string };
};
export type DevGroup = { id: string; title: string; sub: string; dates: string; items: DevItem[] };

/** Wikimedia briefly refuses bursts of photo requests; retry a failed photo once after a short pause */
function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <img src={src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer"
      onError={(e) => {
        const im = e.currentTarget;
        if (im.dataset.retried) return;
        im.dataset.retried = "1";
        setTimeout(() => { im.src = src + (src.includes("?") ? "&" : "?") + "retry=1"; }, 1200 + Math.random() * 1200);
      }} />
  );
}

/**
 * A chronological list on the left and one photograph on the right that follows the entry being read
 * (IntersectionObserver), fading between photos. Entries without an authentic photo show
 * "আলোকচিত্র সংগ্রহাধীন". Clicking the photo opens it large (PhotoLightbox handles figure.zoom).
 */
export default function DevTimeline({ groups, pending, srcLabel, dateLabel }: { groups: DevGroup[]; pending: string; srcLabel: string; dateLabel: string }) {
  const all = groups.flatMap((g) => g.items);
  const [active, setActive] = useState(all[0]?.id ?? "");
  const refs = useRef(new Map<string, HTMLElement>());

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive((vis[0].target as HTMLElement).dataset.id!);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    refs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = all.find((x) => x.id === active) ?? all[0];
  const at = Math.max(0, all.findIndex((x) => x.id === cur?.id));

  return (
    <div className="dtl">
      <div className="dtl-list">
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="dtl-group">
            <h2>{g.title}</h2>
            <p className="dtl-sub">{g.sub}</p>
            <p className="dtl-dates">{g.dates}</p>
            <ol>
              {g.items.map((x) => (
                <li
                  key={x.id}
                  data-id={x.id}
                  ref={(el) => { if (el) refs.current.set(x.id, el); }}
                  className={x.id === cur?.id ? "on" : ""}
                  onClick={() => setActive(x.id)}
                >
                  <b>{x.date}</b>
                  <span>{x.text}</span>
                  <em>{x.status}</em>
                  {/* on small screens the photo sits under its entry */}
                  <div className="dtl-inline">
                    {x.photo ? (
                      <figure className="zoom" data-full={x.photo.full} data-date={x.date} data-cap={x.photo.alt} data-credit={x.photo.credit} data-source={x.photo.source} data-cls={x.photo.cls || undefined} data-pdate={x.photo.date || undefined} data-license={x.photo.license || undefined}>
                        <Shot src={x.photo.thumb} alt={x.photo.alt} />
                      </figure>
                    ) : (
                      <div className="dtl-none">{pending}</div>
                    )}
                  </div>
                  {x.ref && <a className="dtl-src" href={x.ref.url} target="_blank" rel="noopener noreferrer">{srcLabel}{x.ref.label}</a>}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <aside className="dtl-photo" aria-live="polite">
        {all.map((x, i) => Math.abs(i - at) > 1 ? null : (
          <div key={x.id} className={`dtl-card ${x.id === cur?.id ? "on" : ""}`} aria-hidden={x.id !== cur?.id}>
            {x.photo ? (
              <figure className="zoom" data-full={x.photo.full} data-date={x.date} data-cap={x.photo.alt} data-credit={x.photo.credit} data-source={x.photo.source} data-cls={x.photo.cls || undefined} data-pdate={x.photo.date || undefined} data-license={x.photo.license || undefined}>
                <Shot src={x.photo.thumb} alt={x.photo.alt} />
              </figure>
            ) : (
              <div className="dtl-none">{pending}</div>
            )}
            <p className="dtl-cap">
              <b>{x.date}</b> {x.photo ? `· ${x.photo.alt}` : ""}
              {x.photo && (
                <span className="dtl-meta">
                  {x.photo.cls && <em>{x.photo.cls}</em>}
                  {x.photo.date && <> {dateLabel}: {x.photo.date} ·</>} <a href={x.photo.source} target="_blank" rel="noopener noreferrer">{x.photo.credit}</a> · {x.photo.license}
                </span>
              )}
            </p>
          </div>
        ))}
      </aside>
    </div>
  );
}
