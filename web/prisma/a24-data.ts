import type { Prisma, PrismaClient } from "@prisma/client";

/**
 * "৫ আগস্ট ২০২৪" section: independently verifiable events only (the party's political
 * interpretation is shown separately on the page, clearly labelled as such — src/i18n/home.ts a24View*).
 * Row: [date bn, date en, text bn, text en, Commons photo file, photo caption, source label, source URL]
 */
type Row = [string, string, string, string, string, string, string, string];

export const A24_ROWS: Row[] = [
  ["২০২৪ সালের ১ জুলাই", "1 July 2024",
   "সরকারি চাকরিতে কোটা সংস্কারের দাবিতে ছাত্র আন্দোলন শুরু হয়। একপর্যায়ে তা সহিংস রূপ নেয়; বহু মানুষ নিহত হন।",
   "A student movement over quotas in government jobs begins. It turns violent and many people are killed.",
   "2024_Bangladesh_Quota_Reform_Movement.jpg", "ঢাকায় কোটা সংস্কার আন্দোলনের অবরোধ, ১২ জুলাই ২০২৪ (Rownak Shahriar Ruhan, CC BY 4.0)",
   "Wikipedia: July Revolution (Bangladesh)", "https://en.wikipedia.org/wiki/July_Revolution_(Bangladesh)"],
  ["২০২৪ সালের ৫ আগস্ট", "5 August 2024",
   "শেখ হাসিনা প্রধানমন্ত্রীর পদ ছেড়ে দেশত্যাগ করে ভারতে যান। সেনাপ্রধান অন্তর্বর্তী সরকার গঠনের ঘোষণা দেন।",
   "Sheikh Hasina leaves office and the country for India. The army chief announces an interim government.",
   "Parliament_storming_on_August_5,_2024.jpg", "জাতীয় সংসদ ভবন এলাকায় জনতা, ৫ আগস্ট ২০২৪ (Shazid Ahsan, CC BY-SA 4.0)",
   "Wikipedia: Resignation of Sheikh Hasina", "https://en.wikipedia.org/wiki/Resignation_of_Sheikh_Hasina"],
  ["২০২৪ সালের ৫ আগস্ট", "5 August 2024",
   "গণভবনে জনতা ঢুকে পড়ে। জাতির পিতার স্মৃতিবিজড়িত ধানমন্ডি ৩২-এর বঙ্গবন্ধু স্মৃতি জাদুঘরে অগ্নিসংযোগ করা হয়; দেশজুড়ে বঙ্গবন্ধুর ভাস্কর্য ও মুক্তিযুদ্ধের স্মারক ভাঙচুর হয়।",
   "Crowds enter Ganabhaban. The Bangabandhu Memorial Museum on Road 32, home of the Father of the Nation, is set on fire, and statues of Bangabandhu and Liberation War memorials are vandalised across the country.",
   "Brazilian_Foreign_Minister_Mauro_Vieira_At_Bangabandhu_Memorial_Museum_Dhaka_2024-04-07_(PID-0009308).jpg", "হামলার আগে বঙ্গবন্ধু স্মৃতি জাদুঘর, ৭ এপ্রিল ২০২৪ (Press Information Department)",
   "Wikipedia: Bangabandhu Memorial Museum", "https://en.wikipedia.org/wiki/Bangabandhu_Memorial_Museum"],
  ["২০২৪ সালের ৬ আগস্ট", "6 August 2024", "রাষ্ট্রপতি জাতীয় সংসদ ভেঙে দেন।", "The President dissolves Parliament.", "", "",
   "Wikipedia: Resignation of Sheikh Hasina", "https://en.wikipedia.org/wiki/Resignation_of_Sheikh_Hasina"],
  ["২০২৪ সালের ৮ আগস্ট", "8 August 2024", "মুহাম্মদ ইউনূসের নেতৃত্বে অন্তর্বর্তী সরকার শপথ নেয়।", "An interim government led by Muhammad Yunus is sworn in.", "", "",
   "Wikipedia: Yunus ministry", "https://en.wikipedia.org/wiki/Yunus_ministry"],
  ["২০২৪ সালের ২৩ অক্টোবর", "23 October 2024", "অন্তর্বর্তী সরকার সন্ত্রাসবিরোধী আইনে বাংলাদেশ ছাত্রলীগকে নিষিদ্ধ করে।", "The interim government bans the Bangladesh Chhatra League under the Anti-Terrorism Act.", "", "",
   "Wikipedia: Bangladesh Chhatra League", "https://en.wikipedia.org/wiki/Bangladesh_Chhatra_League"],
  ["২০২৫ সালের ৫ ফেব্রুয়ারি", "5 February 2025", "ইতিহাসের সাক্ষী ধানমন্ডি ৩২ নম্বরের বাড়িটি গুঁড়িয়ে দেওয়া হয়।", "The house on Road 32, Dhanmondi, a witness to history, is demolished.",
   "Prime_minister_house_in_Dhanmondi_32.jpg", "ধানমন্ডি ৩২ নম্বরের বাড়ি, ৬ ফেব্রুয়ারি ২০২৫ (FahimHP, CC BY-SA 4.0)",
   "Wikipedia: Bangabandhu Memorial Museum", "https://en.wikipedia.org/wiki/Bangabandhu_Memorial_Museum"],
  ["২০২৫ সালের ১২ মে", "12 May 2025", "সন্ত্রাসবিরোধী আইনে আওয়ামী লীগের সব কার্যক্রম নিষিদ্ধ ঘোষণা; নির্বাচন কমিশন দলের নিবন্ধন স্থগিত করে।", "Awami League activities are banned under the Anti-Terrorism Act; the Election Commission suspends the party’s registration.", "", "",
   "The Daily Star: Govt bans Awami League activities", "https://www.thedailystar.net/news/bangladesh/news/activities-al-affiliates-banned-3892976"],
  ["২০২৫ সালের ১৭ নভেম্বর", "17 November 2025", "আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল অনুপস্থিতিতে শেখ হাসিনাকে মৃত্যুদণ্ড দেয়; শেখ হাসিনা রায়টি প্রত্যাখ্যান করে একে অনির্বাচিত সরকারের গঠিত ট্রাইব্যুনালের রায় বলে অভিহিত করেন।", "The International Crimes Tribunal sentences Sheikh Hasina to death in absentia; she rejects the verdict as that of a tribunal set up by an unelected government.", "", "",
   "Wikipedia: Trial of Sheikh Hasina", "https://en.wikipedia.org/wiki/Trial_of_Sheikh_Hasina"],
  ["২০২৬ সালের ১২ ফেব্রুয়ারি", "12 February 2026", "আওয়ামী লীগকে বাইরে রেখে জাতীয় সংসদ নির্বাচন; বিএনপি সংখ্যাগরিষ্ঠতা পায় এবং ১৭ ফেব্রুয়ারি তারেক রহমান প্রধানমন্ত্রী হিসেবে শপথ নেন।", "A general election is held without the Awami League; the BNP wins a majority and Tarique Rahman is sworn in as Prime Minister on 17 February.", "", "",
   "Wikipedia: 2026 Bangladeshi general election", "https://en.wikipedia.org/wiki/2026_Bangladeshi_general_election"],
];

/** replace the timeline only while it still holds the earlier six-entry version (an admin's own edit is kept) */
export async function applyA24(db: PrismaClient, apply: boolean) {
  const b = await db.contentBlock.findUnique({ where: { key: "a24" } });
  if (!b) return ["a24   ? block not found"];
  const rows = b.data as string[][];
  if (rows.length === A24_ROWS.length && rows[0]?.[0] === A24_ROWS[0][0]) return ["a24   = already"];
  const old = rows.length === 6 && rows[0]?.[0] === "জুলাই ২০২৪";
  if (!old) return ["a24   - kept (edited by an admin)"];
  if (apply) await db.contentBlock.update({ where: { key: "a24" }, data: { data: A24_ROWS as unknown as Prisma.InputJsonValue } });
  return [`a24   ✎ timeline → ${A24_ROWS.length} dated entries with photos and sources`];
}
