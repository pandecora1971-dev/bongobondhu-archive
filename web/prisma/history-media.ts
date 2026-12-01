/**
 * History chapters: exact dates for events that only had a year, and which photo belongs to which event.
 * Used by prisma/seed.ts (fresh database) and scripts/link-history.ts (existing database, no re-seed).
 *
 * Events are matched by chapter number (0-based `c`) + the start of their Bangla text, so an admin's
 * later edits to other events are never touched. Dates come from Banglapedia, Wikipedia, the
 * Bangabandhu chronologies of albd.org / Samakal, and the Commons photo records; see SOURCES below.
 * Events with no single verifiable day keep their year (e.g. 1972 reconstruction, 1973 school nationalisation).
 */

/** event (by chapter + text start) → new date; `from` = the old value, so a date an admin already changed is left alone */
export const HISTORY_DATES: { c: number; text: string; from: string; bn: string; en: string; order?: number }[] = [
  { c: 0, text: "ভাষার অধিকার ও বিভিন্ন", from: "১৯৪৮–৪৯", bn: "১১ সেপ্টেম্বর ১৯৪৮", en: "11 Sep 1948" },
  { c: 0, text: "ঢাকা বিশ্ববিদ্যালয়ের চতুর্থ", from: "১৯৪৯", bn: "৩ মার্চ ১৯৪৯", en: "3 Mar 1949" },
  { c: 0, text: "কারাবন্দি অবস্থায়", from: "১৯৫০–৫২", bn: "১ জানুয়ারি ১৯৫০ – ফেব্রুয়ারি ১৯৫২", en: "1 Jan 1950 – Feb 1952" },
  { c: 0, text: "কারাগারে অনশন", from: "১৯৫২", bn: "১৬ ফেব্রুয়ারি ১৯৫২", en: "16 Feb 1952" },

  { c: 1, text: "আওয়ামী মুসলিম লীগের সাধারণ", from: "১৯৫৩", bn: "১৬ নভেম্বর ১৯৫৩", en: "16 Nov 1953" },
  { c: 1, text: "যুক্তফ্রন্টের নির্বাচনী", from: "১৯৫৪", bn: "৮–১২ মার্চ ১৯৫৪", en: "8–12 Mar 1954" },
  { c: 1, text: "পূর্ববাংলা আইনসভার", from: "১৯৫৪", bn: "১৫ মে ১৯৫৪", en: "15 May 1954" },
  { c: 1, text: "আওয়ামী লীগের অসাম্প্রদায়িক", from: "১৯৫৫", bn: "২১–২৩ অক্টোবর ১৯৫৫", en: "21–23 Oct 1955" },
  { c: 1, text: "পূর্ব পাকিস্তানের প্রাদেশিক", from: "১৯৫৬", bn: "১৬ সেপ্টেম্বর ১৯৫৬", en: "16 Sep 1956" },
  { c: 1, text: "দলীয় সাংগঠনিক কাজে", from: "১৯৫৭", bn: "৩০ মে ১৯৫৭", en: "30 May 1957" },
  { c: 1, text: "সামরিক শাসন ও রাজনৈতিক", from: "১৯৫৮", bn: "১১ অক্টোবর ১৯৫৮", en: "11 Oct 1958" },

  { c: 2, text: "সামরিক শাসনে রাজনৈতিক", from: "১৯৫৮–৬২", bn: "৬ ফেব্রুয়ারি ১৯৬২", en: "6 Feb 1962" },
  { c: 2, text: "আইয়ুব খানের সামরিক", from: "১৯৬২", bn: "৪ অক্টোবর ১৯৬২", en: "4 Oct 1962" },
  { c: 2, text: "আওয়ামী লীগ পুনর্গঠনে", from: "১৯৬৪", bn: "২৫ জানুয়ারি ১৯৬৪", en: "25 Jan 1964" },

  { c: 3, text: "ঐতিহাসিক ছয় দফা", from: "১৯৬৬", bn: "৫ ফেব্রুয়ারি ১৯৬৬", en: "5 Feb 1966" },
  { c: 3, text: "আওয়ামী লীগের সভাপতি", from: "১৯৬৬", bn: "১৮–১৯ মার্চ ১৯৬৬", en: "18–19 Mar 1966" },
  { c: 3, text: "ছয় দফা আন্দোলনের কারণে", from: "১৯৬৬", bn: "৮ মে ১৯৬৬", en: "8 May 1966" },
  { c: 3, text: "আগরতলা ষড়যন্ত্র", from: "১৯৬৮", bn: "১৮ জানুয়ারি ১৯৬৮", en: "18 Jan 1968" },
  { c: 3, text: "পূর্ব পাকিস্তানের স্বায়ত্তশাসন", from: "১৯৬৯", bn: "১০ মার্চ ১৯৬৯", en: "10 Mar 1969" },

  { c: 4, text: "আওয়ামী লীগের নির্বাচনী", from: "১৯৭০", bn: "২৮ অক্টোবর ১৯৭০", en: "28 Oct 1970" },
  { c: 4, text: "সাধারণ নির্বাচনে", from: "১৯৭০", bn: "৭ ডিসেম্বর ১৯৭০", en: "7 Dec 1970" },
  { c: 4, text: "পাকিস্তানে বন্দি", from: "১৯৭১", bn: "১৭ এপ্রিল ১৯৭১", en: "17 Apr 1971" },

  // 1972: the commissions (Jan/Jul) now come before nationalisation (26 Mar) — order swapped to stay chronological
  { c: 5, text: "পরিকল্পনা কমিশন", from: "১৯৭২", bn: "৩১ জানুয়ারি ও ২৬ জুলাই ১৯৭২", en: "31 Jan & 26 Jul 1972", order: 3 },
  { c: 5, text: "ব্যাংক ও গুরুত্বপূর্ণ", from: "১৯৭২", bn: "২৬ মার্চ ১৯৭২", en: "26 Mar 1972", order: 4 },
  { c: 5, text: "নতুন সংবিধানের অধীনে", from: "১৯৭৩", bn: "৭ মার্চ ১৯৭৩", en: "7 Mar 1973" },
  { c: 5, text: "বাংলাদেশ-ভারত স্থলসীমান্ত", from: "১৯৭৪", bn: "১৬ মে ১৯৭৪", en: "16 May 1974" },
  { c: 5, text: "দুর্ভিক্ষ ও খাদ্যসংকট", from: "১৯৭৪", bn: "৯ ফেব্রুয়ারি – ২৮ ডিসেম্বর ১৯৭৪", en: "9 Feb – 28 Dec 1974" },
  { c: 5, text: "চতুর্থ সংশোধনী", from: "১৯৭৫", bn: "২৫ জানুয়ারি ১৯৭৫", en: "25 Jan 1975" },
];

// Photos are tied to events by key in prisma/event-photos.ts.

// (the 1963 janaza, 16 December and 19 March 1972 photos are tied to their events in prisma/timeline-add.ts)
/** photos that match no event on the timeline — hidden (not deleted; an admin can show them again) */
export const HISTORY_HIDE: string[] = [
  "Central_Shaheed_Minar_-_Dhaka_Medical_College_Campus_-_Dhaka_2015-05-31_2585.JPG", // a 2015 photo of the Minar
  "Mujibur_Rahman_at_Awami_League_council_session,_1974-01-20_(PID-h0055).jpg", // party council: not an event here
];

export const commonsUrl = (file: string, w = 1280) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;
export const commonsPage = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

/** does this stored link point at that Commons file? (links may be encoded, thumbnailed or have spaces) */
export function isFile(url: string | null | undefined, file: string) {
  if (!url) return false;
  let u = url;
  try { u = decodeURIComponent(url); } catch { /* keep raw */ }
  const norm = (s: string) => s.replace(/ /g, "_").normalize("NFC");
  return norm(u).includes(`/${norm(file)}`);
}

export const SOURCES = [
  "https://en.banglapedia.org/index.php/Rahman,_Bangabandhu_Sheikh_Mujibur",
  "https://en.banglapedia.org/index.php/Bangladesh_Awami_League",
  "https://en.wikipedia.org/wiki/Sheikh_Mujibur_Rahman",
  "https://en.wikipedia.org/wiki/Agartala_Conspiracy_Case",
  "https://en.wikipedia.org/wiki/Third_Huq_ministry",
  "https://en.wikipedia.org/wiki/National_Democratic_Front_(Pakistan)",
  "https://en.wikipedia.org/wiki/Special_Powers_Act,_1974",
  "https://www.tbsnews.net/bangladesh/bangabandhu-prison-experience-pakistan-217741",
  "https://gedkp.gov.bd/?p=17",
];
