import type { PrismaClient } from "@prisma/client";
import { bnLongDate, parseBnDate } from "../src/lib/bn";
import { commonsPage, commonsUrl, isFile } from "./history-media";

/**
 * Timeline expansion (owner's brief, 2026-12-01): every major milestone 1948–1975 with its full date,
 * dates written "১৯৭১ সালের ১৬ ডিসেম্বর", events in date order, and photos tied to events.
 * Each added event has a verifiable full date (Banglapedia / Wikipedia / national observances);
 * no event or date is invented to fill a gap. Safe to run again.
 */

type NewEvent = { c: number; bn: string; en: string; dateBn: string; dateEn: string };

export const NEW_EVENTS: NewEvent[] = [
  // ১৯৪৮–১৯৫২
  { c: 0, dateBn: "১৯৪৮ সালের ২১ মার্চ", dateEn: "21 Mar 1948", bn: "রেসকোর্স ময়দানে মুহাম্মদ আলী জিন্নাহ উর্দুকে পাকিস্তানের একমাত্র রাষ্ট্রভাষা ঘোষণা করেন; ছাত্রসমাজ এর প্রতিবাদ জানায়।", en: "At the Racecourse Ground, Muhammad Ali Jinnah declares Urdu the only state language of Pakistan; students protest." },
  { c: 0, dateBn: "১৯৫২ সালের ২১ ফেব্রুয়ারি", dateEn: "21 Feb 1952", bn: "রাষ্ট্রভাষা বাংলার দাবিতে মিছিলে পুলিশের গুলিতে সালাম, বরকত, রফিক, জব্বারসহ অনেকে শহীদ হন।", en: "Police fire on a procession for Bangla as a state language; Salam, Barkat, Rafiq, Jabbar and others are killed." },
  // ১৯৫৩–১৯৫৮
  { c: 1, dateBn: "১৯৫৩ সালের ৪ ডিসেম্বর", dateEn: "4 Dec 1953", bn: "আওয়ামী মুসলিম লীগ, কৃষক শ্রমিক পার্টিসহ বিরোধী দলগুলোকে নিয়ে যুক্তফ্রন্ট গঠিত।", en: "The United Front is formed by the Awami Muslim League, the Krishak Sramik Party and other opposition parties." },
  { c: 1, dateBn: "১৯৫৮ সালের ৭ অক্টোবর", dateEn: "7 Oct 1958", bn: "প্রেসিডেন্ট ইস্কান্দার মির্জা সারা পাকিস্তানে সামরিক আইন জারি করেন; প্রধান সামরিক আইন প্রশাসক হন জেনারেল আইয়ুব খান।", en: "President Iskander Mirza imposes martial law across Pakistan, with General Ayub Khan as chief martial law administrator." },
  // ১৯৫৯–১৯৬৫
  { c: 2, dateBn: "১৯৬২ সালের ১৭ সেপ্টেম্বর", dateEn: "17 Sep 1962", bn: "শরীফ শিক্ষা কমিশনের প্রতিবেদনের বিরুদ্ধে ছাত্রদের শিক্ষা আন্দোলন; পুলিশের গুলিতে কয়েকজন শহীদ।", en: "Students rise against the Sharif Education Commission report; several are killed by police fire." },
  { c: 2, dateBn: "১৯৬৩ সালের ৫ ডিসেম্বর", dateEn: "5 Dec 1963", bn: "বঙ্গবন্ধুর রাজনৈতিক গুরু হোসেন শহীদ সোহরাওয়ার্দীর বৈরুতে মৃত্যু।", en: "Huseyn Shaheed Suhrawardy, Bangabandhu’s political mentor, dies in Beirut." },
  { c: 2, dateBn: "১৯৬৫ সালের ৬ সেপ্টেম্বর", dateEn: "6 Sep 1965", bn: "পাক-ভারত যুদ্ধ শুরু; যুদ্ধে পূর্ব পাকিস্তানের অরক্ষিত অবস্থা স্পষ্ট হয়ে ওঠে।", en: "War between Pakistan and India begins, exposing how undefended East Pakistan was." },
  // ১৯৬৬–১৯৬৯
  { c: 3, dateBn: "১৯৬৬ সালের ৭ জুন", dateEn: "7 Jun 1966", bn: "ছয় দফার দাবিতে হরতাল; পুলিশের গুলিতে শ্রমিক মনু মিয়াসহ অনেকে শহীদ।", en: "A general strike for the Six Points; worker Manu Mia and others are killed by police fire." },
  { c: 3, dateBn: "১৯৬৮ সালের ১৯ জুন", dateEn: "19 Jun 1968", bn: "ঢাকা সেনানিবাসের বিশেষ ট্রাইব্যুনালে আগরতলা মামলার বিচার শুরু।", en: "The Agartala case trial opens before a special tribunal in Dhaka Cantonment." },
  { c: 3, dateBn: "১৯৬৯ সালের ২০ জানুয়ারি", dateEn: "20 Jan 1969", bn: "ছাত্রনেতা আমানুল্লাহ মোহাম্মদ আসাদুজ্জামান (শহীদ আসাদ) পুলিশের গুলিতে নিহত।", en: "Student leader Amanullah Mohammad Asaduzzaman (Shaheed Asad) is shot dead by police." },
  { c: 3, dateBn: "১৯৬৯ সালের ২৪ জানুয়ারি", dateEn: "24 Jan 1969", bn: "গণঅভ্যুত্থান দিবস; কিশোর মতিউর রহমানসহ কয়েকজন শহীদ।", en: "Mass Uprising Day; the schoolboy Matiur Rahman and others are killed." },
  { c: 3, dateBn: "১৯৬৯ সালের ১৫ ফেব্রুয়ারি", dateEn: "15 Feb 1969", bn: "আগরতলা মামলার আসামি সার্জেন্ট জহুরুল হককে ঢাকা সেনানিবাসে হত্যা করা হয়।", en: "Sergeant Zahurul Haq, an accused in the Agartala case, is killed in Dhaka Cantonment." },
  { c: 3, dateBn: "১৯৬৯ সালের ১৮ ফেব্রুয়ারি", dateEn: "18 Feb 1969", bn: "রাজশাহী বিশ্ববিদ্যালয়ের শিক্ষক ড. শামসুজ্জোহা সেনাবাহিনীর হাতে শহীদ।", en: "Dr Shamsuzzoha, a Rajshahi University teacher, is killed by the army." },
  { c: 3, dateBn: "১৯৬৯ সালের ২৫ মার্চ", dateEn: "25 Mar 1969", bn: "গণআন্দোলনের মুখে আইয়ুব খানের পদত্যাগ; জেনারেল ইয়াহিয়া খান সামরিক শাসন জারি করেন।", en: "Ayub Khan resigns before the mass movement; General Yahya Khan imposes martial law." },
  { c: 3, dateBn: "১৯৬৯ সালের ৫ ডিসেম্বর", dateEn: "5 Dec 1969", bn: "সোহরাওয়ার্দীর মৃত্যুবার্ষিকীর আলোচনা সভায় বঙ্গবন্ধু পূর্ব পাকিস্তানের নাম ঘোষণা করেন ‘বাংলাদেশ’।", en: "At a meeting on Suhrawardy’s death anniversary, Bangabandhu names East Pakistan “Bangladesh”." },
  // ১৯৭০–১৯৭১
  { c: 4, dateBn: "১৯৭০ সালের ১২ নভেম্বর", dateEn: "12 Nov 1970", bn: "ভয়াল ঘূর্ণিঝড় ও জলোচ্ছ্বাসে উপকূলে লাখো মানুষের মৃত্যু; ত্রাণে কেন্দ্রীয় সরকারের অবহেলা বাঙালির ক্ষোভ বাড়িয়ে তোলে।", en: "A devastating cyclone and tidal surge kill hundreds of thousands on the coast; the central government’s neglect of relief deepens Bengali anger." },
  { c: 4, dateBn: "১৯৭০ সালের ১৭ ডিসেম্বর", dateEn: "17 Dec 1970", bn: "প্রাদেশিক পরিষদ নির্বাচনে ৩০০ আসনের ২৮৮টিতে আওয়ামী লীগের জয়।", en: "The Awami League wins 288 of 300 seats in the provincial assembly election." },
  { c: 4, dateBn: "১৯৭১ সালের ২ মার্চ", dateEn: "2 Mar 1971", bn: "ঢাকা বিশ্ববিদ্যালয়ের কলাভবন প্রাঙ্গণে প্রথমবারের মতো স্বাধীন বাংলাদেশের পতাকা উত্তোলন।", en: "The flag of independent Bangladesh is raised for the first time, at Dhaka University’s Arts Building." },
  { c: 4, dateBn: "১৯৭১ সালের ৩ মার্চ", dateEn: "3 Mar 1971", bn: "পল্টন ময়দানে বঙ্গবন্ধুর উপস্থিতিতে স্বাধীনতার ইশতেহার পাঠ।", en: "The Manifesto of Independence is read at Paltan Maidan in Bangabandhu’s presence." },
  { c: 4, dateBn: "১৯৭১ সালের ২৫ মার্চ", dateEn: "25 Mar 1971", bn: "কালরাতে পাকিস্তানি বাহিনী ‘অপারেশন সার্চলাইট’ নামে ঢাকাসহ সারা দেশে গণহত্যা শুরু করে।", en: "On that black night the Pakistani army launches Operation Searchlight, a campaign of mass killing in Dhaka and across the country." },
  { c: 4, dateBn: "১৯৭১ সালের ১০ এপ্রিল", dateEn: "10 Apr 1971", bn: "স্বাধীনতার ঘোষণাপত্র গৃহীত; বঙ্গবন্ধুকে রাষ্ট্রপতি করে বাংলাদেশের প্রথম সরকার গঠন।", en: "The Proclamation of Independence is adopted and the first government of Bangladesh is formed, with Bangabandhu as President." },
  { c: 4, dateBn: "১৯৭১ সালের ৩ ডিসেম্বর", dateEn: "3 Dec 1971", bn: "পাকিস্তান ভারতের বিমানঘাঁটিতে হামলা চালালে ভারত যুদ্ধে যোগ দেয়; গঠিত হয় ভারত ও বাংলাদেশের যৌথ কমান্ড।", en: "After Pakistan attacks Indian airfields, India joins the war and the India–Bangladesh joint command is formed." },
  { c: 4, dateBn: "১৯৭১ সালের ৬ ডিসেম্বর", dateEn: "6 Dec 1971", bn: "ভুটান ও ভারতের স্বীকৃতি লাভ; যশোর দেশের প্রথম হানাদারমুক্ত জেলা।", en: "Bhutan and India recognise Bangladesh; Jashore becomes the first district freed." },
  { c: 4, dateBn: "১৯৭১ সালের ১৪ ডিসেম্বর", dateEn: "14 Dec 1971", bn: "পাকিস্তানি বাহিনী ও তাদের দোসরদের হাতে দেশের শ্রেষ্ঠ বুদ্ধিজীবীদের হত্যা।", en: "Pakistani forces and their collaborators murder the country’s leading intellectuals." },
  { c: 4, dateBn: "১৯৭১ সালের ১৬ ডিসেম্বর", dateEn: "16 Dec 1971", bn: "রেসকোর্স ময়দানে পাকিস্তানি বাহিনীর আত্মসমর্পণ; অর্জিত হয় মহান বিজয়।", en: "Pakistani forces surrender at the Racecourse Ground: victory is won." },
  { c: 4, dateBn: "১৯৭১ সালের ২২ ডিসেম্বর", dateEn: "22 Dec 1971", bn: "মুজিবনগর সরকার স্বাধীন দেশের রাজধানী ঢাকায় ফিরে আসে।", en: "The Mujibnagar government returns to Dhaka, capital of the free country." },
  // ১৯৭২–১৯৭৫
  { c: 5, dateBn: "১৯৭২ সালের ৮ জানুয়ারি", dateEn: "8 Jan 1972", bn: "পাকিস্তানের কারাগার থেকে মুক্তি; লন্ডনের পথে যাত্রা।", en: "Released from prison in Pakistan; flies to London." },
  { c: 5, dateBn: "১৯৭২ সালের ১২ মার্চ", dateEn: "12 Mar 1972", bn: "মুক্তিযুদ্ধে সহায়তাকারী ভারতীয় সেনাবাহিনীর বাংলাদেশ ত্যাগ।", en: "The Indian army, which aided the Liberation War, leaves Bangladesh." },
  { c: 5, dateBn: "১৯৭২ সালের ১৯ মার্চ", dateEn: "19 Mar 1972", bn: "ঢাকায় ২৫ বছর মেয়াদি বাংলাদেশ-ভারত মৈত্রী, সহযোগিতা ও শান্তি চুক্তি স্বাক্ষর।", en: "The 25-year Bangladesh–India Treaty of Friendship, Cooperation and Peace is signed in Dhaka." },
  { c: 5, dateBn: "১৯৭৪ সালের ২২ ফেব্রুয়ারি", dateEn: "22 Feb 1974", bn: "লাহোরে ইসলামি শীর্ষ সম্মেলনের প্রাক্কালে পাকিস্তানের স্বীকৃতি; সম্মেলনে বঙ্গবন্ধুর যোগদান।", en: "Pakistan recognises Bangladesh on the eve of the Islamic Summit in Lahore, which Bangabandhu attends." },
  { c: 5, dateBn: "১৯৭৫ সালের ১৫ আগস্ট", dateEn: "15 Aug 1975", bn: "ঘাতকদের হাতে সপরিবারে শহীদ হন জাতির পিতা বঙ্গবন্ধু শেখ মুজিবুর রহমান।", en: "The Father of the Nation, Bangabandhu Sheikh Mujibur Rahman, is assassinated with his family." },
  { c: 5, dateBn: "১৯৭৫ সালের ৩ নভেম্বর", dateEn: "3 Nov 1975", bn: "ঢাকা কেন্দ্রীয় কারাগারে জাতীয় চার নেতা সৈয়দ নজরুল ইসলাম, তাজউদ্দীন আহমদ, এম মনসুর আলী ও এ এইচ এম কামারুজ্জামানকে হত্যা।", en: "The four national leaders — Syed Nazrul Islam, Tajuddin Ahmad, M. Mansur Ali and A. H. M. Qamaruzzaman — are murdered in Dhaka Central Jail." },
];

/** corrections to existing events: [start of Bangla text, wrong date, correct Bangla date, correct English date] */
export const DATE_FIXES: [string, string, string, string][] = [
  // the declaration and the arrest happened in the first hours of 26 March, not on 25 March
  ["২৬ মার্চের প্রথম প্রহরে", "২৫ মার্চ ১৯৭১", "১৯৭১ সালের ২৬ মার্চ", "26 Mar 1971"],
  ["স্বাধীনতার ঘোষণা-সংক্রান্ত", "২৫ মার্চ ১৯৭১", "১৯৭১ সালের ২৬ মার্চ", "26 Mar 1971"], // same event before the editorial pass
];

/** photos for events (Commons file → event by date). Existing chapter photos are re-tied; others are added. */
export const EVENT_PHOTOS: { c: number; date: string; file: string; alt: string; license?: string; unhide?: boolean }[] = [
  { c: 2, date: "১৯৬৩ সালের ৫ ডিসেম্বর", file: "রেসকোর্স_ময়দানে_হোসেন_শহীদ_সোহ্‌রাওয়ার্দীর_জানাজা_(১৯৬৩).jpg", alt: "রেসকোর্স ময়দানে সোহরাওয়ার্দীর জানাজা, ৮ ডিসেম্বর ১৯৬৩" },
  { c: 4, date: "১৯৭১ সালের ১৬ ডিসেম্বর", file: "Pakistan_Instrument_of_Surrender_signed_by_A_A_K_Niazi_and_Jagjit_Singh_Aurora_at_Ramna_Race_Course_Maidan_1971-12-16_(PID-h0029).jpg", alt: "রেসকোর্স ময়দানে আত্মসমর্পণের দলিলে সই, ১৬ ডিসেম্বর ১৯৭১" },
  { c: 4, date: "১৯৭১ সালের ১৬ ডিসেম্বর", file: "Bangladesh_Liberation_War_independence_celebration_Dohar_Dhaka_1971-12-16_(PID-h0039).jpg", alt: "বিজয় উদযাপন, দোহার, ১৬ ডিসেম্বর ১৯৭১" },
  { c: 4, date: "১৯৭১ সালের ১৪ ডিসেম্বর", file: "Martyred_Intellectuals_Memorial_Rayerbazar.jpg", alt: "রায়েরবাজার শহীদ বুদ্ধিজীবী স্মৃতিসৌধ", license: "CC BY-SA 4.0" },
  { c: 5, date: "১৯৭২ সালের ১৯ মার্চ", file: "Sheikh_Mujibur_Rahman_greets_Indira_Gandhi_Dhaka_Airport_1972-03-19_(PID-h0051).jpg", alt: "ঢাকা বিমানবন্দরে ইন্দিরা গান্ধীকে স্বাগত জানাচ্ছেন বঙ্গবন্ধু, ১৯ মার্চ ১৯৭২", unhide: true },
];

type Key = [number, number, number];
const cmp = (a: Key, b: Key) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

export async function applyTimeline(db: PrismaClient, apply: boolean) {
  const out: string[] = [];
  const chapters = await db.historyChapter.findMany({ orderBy: { order: "asc" }, include: { events: { orderBy: { order: "asc" } } } });

  // 1. corrections
  for (const [text, wrong, bn, en] of DATE_FIXES) {
    const e = chapters.flatMap((c) => c.events).find((x) => x.textBn.startsWith(text));
    if (!e) continue; // one of the two wordings is present
    if (e.dateBn === bn) { out.push(`fix   = already    ${bn}`); continue; }
    if (e.dateBn !== wrong && bnLongDate(wrong) !== e.dateBn) { out.push(`fix   - kept "${e.dateBn}"`); continue; }
    out.push(`fix   ✎ ${e.dateBn} → ${bn}`);
    e.dateBn = bn; e.dateEn = en;
    if (apply) await db.timelineEvent.update({ where: { id: e.id }, data: { dateBn: bn, dateEn: en } });
  }

  // 2. long date form for every event
  for (const e of chapters.flatMap((c) => c.events)) {
    const long = bnLongDate(e.dateBn);
    if (long === e.dateBn) continue;
    out.push(`form  ✎ ${e.dateBn} → ${long}`);
    e.dateBn = long;
    if (apply) await db.timelineEvent.update({ where: { id: e.id }, data: { dateBn: long } });
  }

  // 3. new events (skipped when an event with the same text exists)
  const all = new Set(chapters.flatMap((c) => c.events.map((e) => e.textBn)));
  for (const n of NEW_EVENTS) {
    const ch = chapters[n.c];
    if (!ch) continue;
    if (all.has(n.bn)) { out.push(`add   = already    ${n.dateBn}`); continue; }
    out.push(`add   + ${n.dateBn}  ${n.bn.slice(0, 40)}…`);
    const row = { id: `new-${ch.events.length}-${n.dateEn}`, chapterId: ch.id, order: 999, dateBn: n.dateBn, dateEn: n.dateEn, textBn: n.bn, textEn: n.en };
    if (apply) {
      const made = await db.timelineEvent.create({ data: { chapterId: ch.id, order: 999, dateBn: n.dateBn, dateEn: n.dateEn, textBn: n.bn, textEn: n.en } });
      row.id = made.id;
    }
    ch.events.push(row as (typeof ch.events)[number]);
  }

  // 4. date order inside each chapter (events without a full day keep their place after the event before them)
  for (const ch of chapters) {
    let prev: Key = [0, 0, 0];
    const keyed = ch.events.map((e, i) => {
      const p = parseBnDate(e.dateBn);
      const k: Key = p ? [p.y, p.m, p.d] : prev;
      prev = k;
      return { e, k, i };
    });
    keyed.sort((a, b) => cmp(a.k, b.k) || a.i - b.i);
    let moved = 0;
    for (const [i, { e }] of keyed.entries()) {
      if (e.order === i) continue;
      moved++;
      if (apply && !e.id.startsWith("new-")) await db.timelineEvent.update({ where: { id: e.id }, data: { order: i } });
    }
    if (moved) out.push(`order ✎ chapter ${ch.order}: ${moved} event(s) re-ordered by date`);
  }

  // 5. photos for events
  const assets = await db.mediaAsset.findMany({ where: { ownerType: "CHAPTER" } });
  const fresh = apply ? await db.historyChapter.findMany({ orderBy: { order: "asc" }, include: { events: true } }) : chapters;
  for (const p of EVENT_PHOTOS) {
    const ch = fresh[p.c];
    const e = ch?.events.find((x) => x.dateBn === p.date);
    if (!ch || !e) { out.push(`photo ? event ${p.date} not found${apply ? "" : " (added on --apply)"}`); continue; }
    const have = assets.find((a) => isFile(a.externalUrl, p.file));
    const slot = `ev:${e.id}`;
    if (have && have.slot === slot && have.ownerId === ch.id && !have.hidden) { out.push(`photo = already    ${p.date}`); continue; }
    out.push(`photo ${have ? "↺ link" : "+ add "}  ${p.date}  ${p.file.slice(0, 50)}`);
    if (!apply) continue;
    if (have) await db.mediaAsset.update({ where: { id: have.id }, data: { ownerId: ch.id, slot, alt: p.alt, caption: p.alt, ...(p.unhide ? { hidden: false } : {}) } });
    else
      await db.mediaAsset.create({
        data: {
          state: "READY", kind: "IMAGE", ownerType: "CHAPTER", ownerId: ch.id, slot, sort: 50, alt: p.alt, caption: p.alt,
          externalUrl: commonsUrl(p.file), credit: "Wikimedia Commons", license: p.license ?? "Public domain", sourceUrl: commonsPage(p.file),
        },
      });
  }
  return out;
}
