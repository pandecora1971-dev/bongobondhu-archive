// Bangla numerals & dates — safe on both server and client.
const BD = "০১২৩৪৫৬৭৮৯";

export const bnd = (s: string | number) => String(s).replace(/\d/g, (d) => BD[+d]);
export const end = (s: string | number) => String(s).replace(/[০-৯]/g, (d) => String(BD.indexOf(d)));
export const num = (n: string | number, lang: "bn" | "en") => (lang === "en" ? end(n) : bnd(n));
export const pad2 = (n: number) => String(n).padStart(2, "0");

export const MONTHS_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
export const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * "১৬ ডিসেম্বর ১৯৭১" → "১৯৭১ সালের ১৬ ডিসেম্বর" (the archive's standard form). Works per part of a range:
 * "১ জানুয়ারি ১৯৫০ – ফেব্রুয়ারি ১৯৫২" → "১৯৫০ সালের ১ জানুয়ারি – ১৯৫২ সালের ফেব্রুয়ারি",
 * "৭–২৫ মার্চ ১৯৭১" → "১৯৭১ সালের ৭–২৫ মার্চ". Already-converted text and bare years are left alone.
 */
export function bnLongDate(s: string): string {
  if (s.includes("সালের")) return s;
  return s
    .split(" – ")
    .map((part) => {
      const m = part.trim().match(/^(.*\S)\s+([০-৯]{4})$/);
      return m && /[অ-হ]/.test(m[1]) ? `${m[2]} সালের ${m[1]}` : part;
    })
    .join(" – ");
}

/** first full day in a Bangla date label ("১৯৭১ সালের ১৬ ডিসেম্বর", "১৬ ডিসেম্বর ১৯৭১", ranges) → {y, m (1-12), d}; null when no full day */
export function parseBnDate(s: string): { y: number; m: number; d: number } | null {
  const n = (x: string) => Number(end(x));
  const y = s.match(/[০-৯]{4}/);
  if (!y) return null;
  let best: { at: number; m: number; d: number } | null = null;
  MONTHS_BN.forEach((name, i) => {
    const r = new RegExp(`(?:^|[^০-৯])([০-৯]{1,2})(?:–[০-৯]{1,2})?\\s+${name}`).exec(s);
    if (r && (!best || r.index < best.at)) best = { at: r.index, m: i + 1, d: n(r[1]) };
  });
  const b = best as { at: number; m: number; d: number } | null;
  return b && b.d >= 1 && b.d <= 31 ? { y: n(y[0]), m: b.m, d: b.d } : null;
}

/** a Bangla date label in English: "২৩ জুন ১৯৯৮" → "23 June 1998" (digits and month names; other words kept) */
export const enDate = (s: string) => MONTHS_BN.reduce((t, m, i) => t.replaceAll(m, MONTHS_EN[i]), end(s)).replace(/ ও /g, " and ");

/** 2026-03-07 →৭ মার্চ ২০২৬ / 7 March 2026 */
export function fmtDate(d: Date | string | null | undefined, lang: "bn" | "en" = "bn"): string {
  if (!d) return "";
  const x = typeof d === "string" ? new Date(d) : d;
  if (Number.isNaN(x.getTime())) return "";
  const day = x.getUTCDate(), m = x.getUTCMonth(), y = x.getUTCFullYear();
  return lang === "en" ? `${day} ${MONTHS_EN[m]} ${y}` : `${bnd(day)} ${MONTHS_BN[m]} ${bnd(y)}`;
}
