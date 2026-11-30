import type { PrismaClient, Prisma } from "@prisma/client";

/**
 * Exact dates for development items that showed only a year:
 *  - the full index (content block "index"): item label [bn, en, status, date]
 *  - the key-years strip (block "years"): the big year stays; the date opens the description
 *  - road / atlas milestones (Milestone.whenBn / whenEn)
 * Matched by Bangla title. Only a value still equal to `from` is changed, so admin edits are kept.
 * Items with no single verifiable day keep their year (community clinics 1998, allowances, policies, the 1998 flood).
 * Main sources: Banglapedia, Wikipedia, The Daily Star, Prothom Alo, Dhaka Tribune, TBS, UNB, ILO NATLEX, Excelerate Energy.
 */

/** index item (Bangla title) → [old date, new date] */
export const INDEX_DATES: [string, string, string][] = [
  ["গঙ্গা পানি বণ্টন চুক্তি", "১৯৯৬", "১২ ডিসেম্বর ১৯৯৬"],
  ["পার্বত্য চট্টগ্রাম শান্তিচুক্তি", "১৯৯৭", "২ ডিসেম্বর ১৯৯৭"],
  ["আশ্রয়ণ প্রকল্প", "১৯৯৭", "১৯ মে ১৯৯৭"],
  ["যমুনা বহুমুখী সেতু উদ্বোধন", "১৯৯৮", "২৩ জুন ১৯৯৮"],
  ["ইনডেমনিটি অধ্যাদেশ বাতিল", "১৯৯৬", "১২ নভেম্বর ১৯৯৬"],
  ["আন্তর্জাতিক মাতৃভাষা দিবসের UNESCO স্বীকৃতি", "১৯৯৯", "১৭ নভেম্বর ১৯৯৯"],
  ["পদ্মা বহুমুখী সেতু (সড়ক অংশ)", "২০২২", "২৫ জুন ২০২২"],
  ["ঢাকা–মাওয়া–ভাঙ্গা এক্সপ্রেসওয়ে", "২০২০", "১২ মার্চ ২০২০"],
  ["MRT লাইন-৬: উত্তরা–আগারগাঁও", "২০২২", "২৮ ডিসেম্বর ২০২২"],
  ["MRT লাইন-৬: আগারগাঁও–মতিঝিল", "২০২৩", "৪ নভেম্বর ২০২৩"],
  ["কর্ণফুলী নদীর তলদেশে টানেল", "২০২৩", "২৮ অক্টোবর ২০২৩"],
  ["ঢাকা এলিভেটেড এক্সপ্রেসওয়ে", "২০২৩", "২ সেপ্টেম্বর ২০২৩"],
  ["চট্টগ্রাম এলিভেটেড এক্সপ্রেসওয়ে", "২০২৩", "১৪ নভেম্বর ২০২৩"],
  ["পদ্মা সেতু রেল সংযোগ", "২০২৩", "১০ অক্টোবর ২০২৩"],
  ["দোহাজারী–কক্সবাজার রেললাইন ও আইকনিক স্টেশন", "২০২৩", "১১ নভেম্বর ২০২৩"],
  ["খুলনা–মোংলা রেললাইন", "২০২৪", "১ জুন ২০২৪"], // opened 1 Nov 2023; first passenger train 1 Jun 2024
  ["কালনা মধুমতী সেতু", "২০২২", "১০ অক্টোবর ২০২২"],
  ["তৃতীয় শীতলক্ষ্যা সেতু", "২০২২", "২০ মার্চ ২০২২"],
  ["পায়রা সেতু", "২০২১", "২৪ অক্টোবর ২০২১"],
  ["শাহজালাল বিমানবন্দরের তৃতীয় টার্মিনাল", "২০২৩", "৭ অক্টোবর ২০২৩"],
  ["পায়রা ১,৩২০ মেগাওয়াট তাপবিদ্যুৎকেন্দ্র", "২০২০–২২", "২১ মার্চ ২০২২"],
  ["রামপাল মৈত্রী সুপার থার্মাল বিদ্যুৎকেন্দ্র", "২০২২", "৬ সেপ্টেম্বর ২০২২"],
  ["মাতারবাড়ী ১,২০০ মেগাওয়াট বিদ্যুৎকেন্দ্র", "২০২৩", "১১ নভেম্বর ২০২৩"],
  ["ঘোড়াশাল–পলাশ ইউরিয়া সার কারখানা", "২০২৩", "১২ নভেম্বর ২০২৩"],
  ["মহেশখালী ভাসমান LNG টার্মিনাল", "২০১৮", "১৮ আগস্ট ২০১৮"],
  ["গ্রামীণ বিদ্যুতায়ন ও নতুন সংযোগ", "২০২২", "২১ মার্চ ২০২২"], // 100% electricity coverage declared
  ["বাংলাদেশ অর্থনৈতিক অঞ্চল কর্তৃপক্ষ (BEZA)", "২০১০", "১ আগস্ট ২০১০"], // Economic Zones Act, 2010
  ["ইউনিয়ন ডিজিটাল সেন্টার (৪,৫০১ ইউনিয়ন)", "২০১০", "১১ নভেম্বর ২০১০"],
  ["ই-পাসপোর্ট", "২০২০", "২২ জানুয়ারি ২০২০"],
  ["বাংলাদেশ স্যাটেলাইট-১", "২০১৮", "১২ মে ২০১৮"],
  ["দ্বিতীয় সাবমেরিন কেবল", "২০১৭", "১০ সেপ্টেম্বর ২০১৭"],
  ["4G মোবাইল ইন্টারনেট", "২০১৮", "১৯ ফেব্রুয়ারি ২০১৮"],
  ["বিনামূল্যে পাঠ্যপুস্তক বিতরণ", "২০১০", "১ জানুয়ারি ২০১০"],
  ["প্রাথমিক বিদ্যালয় জাতীয়করণ", "২০১৩", "৯ জানুয়ারি ২০১৩"],
  ["COVID-19 জাতীয় টিকাদান", "২০২১", "৭ ফেব্রুয়ারি ২০২১"],
  ["সর্বজনীন পেনশন স্কিম", "২০২৩", "১৭ আগস্ট ২০২৩"],
  ["খাদ্য নিরাপত্তা আইন ও কর্তৃপক্ষ", "২০১৩", "১০ অক্টোবর ২০১৩"],
  ["বাংলাদেশ ডেল্টা প্ল্যান ২১০০", "২০১৮", "৪ সেপ্টেম্বর ২০১৮"],
  ["ভারত-বাংলাদেশ স্থলসীমান্ত চুক্তির বাস্তবায়ন", "২০১৫", "৩১ জুলাই ২০১৫"],
  ["মিয়ানমারের সঙ্গে সমুদ্রসীমা: ট্রাইব্যুনালের রায়", "২০১২", "১৪ মার্চ ২০১২"],
  ["ভারতের সঙ্গে সমুদ্রসীমা: সালিশি রায়", "২০১৪", "৭ জুলাই ২০১৪"],
  ["রোহিঙ্গাদের আশ্রয় ও মানবিক সহায়তা", "২০১৭", "২৫ আগস্ট ২০১৭"],
  ["আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল", "২০১০", "২৫ মার্চ ২০১০"],
  ["পঞ্চদশ সংবিধান সংশোধনী", "২০১১", "৩০ জুন ২০১১"],
  ["পারিবারিক সহিংসতা (প্রতিরোধ ও সুরক্ষা) আইন", "২০১০", "৫ অক্টোবর ২০১০"],
  ["প্রতিবন্ধী ব্যক্তির অধিকার ও সুরক্ষা আইন", "২০১৩", "৯ অক্টোবর ২০১৩"],
  ["ডিজিটাল নিরাপত্তা আইন", "২০১৮", "১৯ সেপ্টেম্বর ২০১৮"], // passed by parliament
  ["সাইবার নিরাপত্তা আইন", "২০২৩", "১৩ সেপ্টেম্বর ২০২৩"], // passed by parliament
];

/** key-years card (Bangla title) → [Bangla date, English date] put in front of its description */
export const YEAR_DATES: [string, string, string][] = [
  ["গঙ্গা পানি বণ্টন চুক্তি", "১২ ডিসেম্বর ১৯৯৬", "12 December 1996"],
  ["পার্বত্য চট্টগ্রাম শান্তিচুক্তি", "২ ডিসেম্বর ১৯৯৭", "2 December 1997"],
  ["যমুনা সেতু ও কমিউনিটি ক্লিনিক", "২৩ জুন ১৯৯৮", "23 June 1998"],
  ["আন্তর্জাতিক মাতৃভাষা দিবস", "১৭ নভেম্বর ১৯৯৯", "17 November 1999"],
  ["ইউনিয়ন ডিজিটাল সেন্টার", "১১ নভেম্বর ২০১০", "11 November 2010"],
  ["মিয়ানমারের সঙ্গে সমুদ্রসীমা", "১৪ মার্চ ২০১২", "14 March 2012"],
  ["স্থলসীমান্ত চুক্তি বাস্তবায়ন", "৩১ জুলাই ২০১৫", "31 July 2015"],
  ["রোহিঙ্গাদের আশ্রয়", "২৫ আগস্ট ২০১৭", "25 August 2017"],
  ["বাংলাদেশ স্যাটেলাইট-১", "১২ মে ২০১৮", "12 May 2018"],
  ["পদ্মা সেতু ও মেট্রোরেল", "২৫ জুন ও ২৮ ডিসেম্বর ২০২২", "25 June and 28 December 2022"],
  ["টানেল ও কক্সবাজার রেল", "২৮ অক্টোবর ও ১১ নভেম্বর ২০২৩", "28 October and 11 November 2023"],
];

/** milestone (Bangla title) → old whenBn, new whenBn, new whenEn */
export const MILESTONE_DATES: [string, string, string, string][] = [
  ["মেট্রোরেল (এমআরটি লাইন-৬)", "২০২২–২৩ সালে পর্যায়ক্রমে চালু", "পর্যায়ক্রমে চালু: ২৮ ডিসেম্বর ২০২২ ও ৪ নভেম্বর ২০২৩", "Opened in phases: 28 December 2022 and 4 November 2023"],
  ["ঢাকা এলিভেটেড এক্সপ্রেসওয়ে", "আংশিক চালু: ২০২৩", "আংশিক চালু: ২ সেপ্টেম্বর ২০২৩", "Partly opened: 2 September 2023"],
  ["শাহজালাল বিমানবন্দর: তৃতীয় টার্মিনাল", "সফট ওপেনিং: ২০২৩", "সফট ওপেনিং: ৭ অক্টোবর ২০২৩", "Soft opening: 7 October 2023"],
  ["যমুনা বহুমুখী সেতু", "উদ্বোধন: ১৯৯৮", "উদ্বোধন: ২৩ জুন ১৯৯৮", "Opened: 23 June 1998"],
  ["বাংলাদেশ স্যাটেলাইট-১", "উৎক্ষেপণ: ২০১৮", "উৎক্ষেপণ: ১২ মে ২০১৮", "Launched: 12 May 2018"],
  ["দোহাজারী–কক্সবাজার রেললাইন", "চালু: ২০২৩", "উদ্বোধন: ১১ নভেম্বর ২০২৩", "Opened: 11 November 2023"],
  ["আশ্রয়ণ প্রকল্প", "শুরু: ১৯৯৭", "শুরু: ১৯ মে ১৯৯৭", "Began: 19 May 1997"],
];

type IndexCat = { bn: string; en: string; items: [string, string, string, string][] };
type YearRow = [string, string, string, string, string];

export async function applyDevDates(db: PrismaClient, apply: boolean) {
  const out: string[] = [];

  const idx = await db.contentBlock.findUnique({ where: { key: "index" } });
  if (idx) {
    const cats = structuredClone(idx.data) as IndexCat[];
    let n = 0;
    for (const [title, from, to] of INDEX_DATES) {
      const it = cats.flatMap((c) => c.items).find((x) => x[0] === title);
      if (!it) out.push(`index ? not found   ${title}`);
      else if (it[3] === to) out.push(`index = already     ${to}`);
      else if (it[3] !== from) out.push(`index - kept "${it[3]}"  ${title}`);
      else { out.push(`index ✎ ${from} → ${to}   ${title}`); it[3] = to; n++; }
    }
    if (apply && n) await db.contentBlock.update({ where: { key: "index" }, data: { data: cats as unknown as Prisma.InputJsonValue } });
  }

  const yrs = await db.contentBlock.findUnique({ where: { key: "years" } });
  if (yrs) {
    const rows = structuredClone(yrs.data) as YearRow[];
    let n = 0;
    for (const [title, bn, en] of YEAR_DATES) {
      const r = rows.find((x) => x[1] === title);
      if (!r) out.push(`year  ? not found   ${title}`);
      else if (r[3].startsWith(bn)) out.push(`year  = already     ${bn}`);
      else { out.push(`year  ✎ + ${bn}   ${title}`); r[3] = `${bn}: ${r[3]}`; r[4] = `${en}: ${r[4]}`; n++; }
    }
    if (apply && n) await db.contentBlock.update({ where: { key: "years" }, data: { data: rows as unknown as Prisma.InputJsonValue } });
  }

  for (const [title, from, bn, en] of MILESTONE_DATES) {
    const m = await db.milestone.findFirst({ where: { titleBn: title } });
    if (!m) out.push(`road  ? not found   ${title}`);
    else if (m.whenBn === bn) out.push(`road  = already     ${bn}`);
    else if (m.whenBn !== from) out.push(`road  - kept "${m.whenBn}"`);
    else {
      out.push(`road  ✎ ${from} → ${bn}`);
      if (apply) await db.milestone.update({ where: { id: m.id }, data: { whenBn: bn, whenEn: en } });
    }
  }
  return out;
}
