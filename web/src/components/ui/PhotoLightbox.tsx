"use client";
import { useEffect, useRef, useState } from "react";

type Shot = { src: string; date?: string; cap?: string; credit?: string; source?: string; cls?: string; pdate?: string; license?: string };

/**
 * Click-to-enlarge for archival photos. Any <figure class="zoom" data-full=…> opens it; inside a photo
 * wheel only the active card (class "on") does, so a half-hidden neighbour is never opened by mistake.
 * Shows the event date, the caption, the credit and a link to the original source.
 */
export default function PhotoLightbox({ labels }: { labels: { close: string; source: string; enlarge: string; date?: string; license?: string } }) {
  const [shot, setShot] = useState<Shot | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = (f: HTMLElement) => {
      const d = f.dataset;
      if (!d.full) return;
      setShot({ src: d.full, date: d.date, cap: d.cap, credit: d.credit, source: d.source, cls: d.cls, pdate: d.pdate, license: d.license });
    };
    const onClick = (e: MouseEvent) => {
      const f = (e.target as Element).closest?.("figure.zoom") as HTMLElement | null;
      if (!f || (f.closest(".wheel") && !f.classList.contains("on"))) return;
      e.preventDefault();
      open(f);
    };
    const onKey = (e: KeyboardEvent) => {
      const f = (e.target as Element).closest?.("figure.zoom") as HTMLElement | null;
      if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(f); }
    };
    // make the photos reachable by keyboard and announce what clicking does
    document.querySelectorAll<HTMLElement>("figure.zoom").forEach((f) => {
      f.tabIndex = 0;
      f.setAttribute("role", "button");
      f.setAttribute("aria-label", `${labels.enlarge}: ${f.dataset.cap ?? f.dataset.date ?? ""}`);
    });
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, [labels.enlarge]);

  useEffect(() => {
    if (shot && !dlg.current?.open) dlg.current?.showModal();
  }, [shot]);

  return (
    <dialog
      ref={dlg}
      onClose={() => setShot(null)}
      onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
      style={{ maxWidth: "min(1100px, 94vw)", width: "auto", padding: 0, border: 0, borderRadius: 6, background: "#1c1b18", color: "#f7f4ee" }}
    >
      {shot && (
        <figure style={{ margin: 0 }}>
          <img src={shot.src} alt={shot.cap ?? ""} referrerPolicy="no-referrer"
            style={{ display: "block", maxWidth: "100%", maxHeight: "78vh", margin: "0 auto", objectFit: "contain", background: "#000" }} />
          <figcaption style={{ padding: "14px 18px 16px", fontSize: 16, lineHeight: 1.5, display: "flex", flexWrap: "wrap", gap: "4px 14px", alignItems: "baseline" }}>
            {shot.date && <b>{shot.date}</b>}
            {shot.cap && <span>{shot.cap}</span>}
            {shot.cls && <span style={{ padding: "0 8px", borderRadius: 3, background: "#f0c674", color: "#1c1b18", fontWeight: 600, fontSize: 14 }}>{shot.cls}</span>}
            {shot.pdate && <span style={{ opacity: 0.85 }}>{labels.date ? `${labels.date}: ` : ""}{shot.pdate}</span>}
            {shot.credit && <span style={{ opacity: 0.75 }}>{shot.credit}</span>}
            {shot.license && <span style={{ opacity: 0.75 }}>{labels.license ? `${labels.license}: ` : ""}{shot.license}</span>}
            {shot.source && <a href={shot.source} target="_blank" rel="noopener noreferrer" style={{ color: "#f0c674" }}>{labels.source} ↗</a>}
            <button type="button" onClick={() => dlg.current?.close()}
              style={{ marginLeft: "auto", minHeight: 40, padding: "0 16px", border: "1px solid #f7f4ee", borderRadius: 4, background: "none", color: "inherit", cursor: "pointer", font: "inherit" }}>
              {labels.close}
            </button>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}
