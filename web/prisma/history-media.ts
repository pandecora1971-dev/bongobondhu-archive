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

/**
 * Photo → event. `file` is the Wikimedia Commons file name (public domain unless noted).
 * A photo already in the chapter (matched by file name in its link) is re-tied; otherwise it is added
 * as an external link. A photo found in another chapter is moved here. `event` = start of the event's Bangla text.
 */
export const HISTORY_PHOTOS: { c: number; event: string; file: string; alt: string; license?: string }[] = [
  // ১৯৪৮–১৯৫২
  { c: 0, event: "ঢাকা বিশ্ববিদ্যালয়ের চতুর্থ", file: "Sheikh_Mujibur_Rahman1949.jpg", alt: "শেখ মুজিবুর রহমান, ১৯৪৯" },
  { c: 0, event: "আওয়ামী মুসলিম লীগের যুগ্ম", file: "Mujib_with_Suhrawardy1949.jpg", alt: "হোসেন শহীদ সোহরাওয়ার্দীর সঙ্গে শেখ মুজিব, ১৯৪৯" },
  { c: 0, event: "কারাবন্দি অবস্থায়", file: "Sheikh_Mujibur_Rahman_in_1950.jpg", alt: "শেখ মুজিবুর রহমান, ১৯৫০" },
  { c: 0, event: "কারাগারে অনশন", file: "Bengali_language_movement_in_1952.jpg", alt: "ভাষা আন্দোলন, ২১ ফেব্রুয়ারি ১৯৫২" },
  { c: 0, event: "কারাগারে অনশন", file: "1952_Bengali_Language_movement.jpg", alt: "ভাষা আন্দোলনের মিছিল, ১৯৫২" },
  // ১৯৫৩–১৯৫৮
  { c: 1, event: "আওয়ামী মুসলিম লীগের সাধারণ", file: "Sheikh_Mujibur_Rahman_in_May_1953.jpg", alt: "আরমানিটোলায় শেখ মুজিবুর রহমান, ১৯৫৩" },
  { c: 1, event: "যুক্তফ্রন্টের নির্বাচনী", file: "Rally_on_21Feb1954_Abdul_Hamid_and_Bangabandhu.jpg", alt: "মওলানা ভাসানী ও শেখ মুজিব, ২১ ফেব্রুয়ারি ১৯৫৪" },
  { c: 1, event: "যুক্তফ্রন্টের নির্বাচনী", file: "Sheikh_Mujibur_Rahman_and_Huseyn_Shaheed_Suhrawardy_visiting_Rajshahi_1954_(PID-h0010).jpg", alt: "সোহরাওয়ার্দীর সঙ্গে রাজশাহীতে শেখ মুজিব, ১৯৫৪" },
  { c: 1, event: "যুক্তফ্রন্টের নির্বাচনী", file: "Huseyn_Shaheed_Suhrawarthy_and_Sheikh_Mujibur_Rahman_in_1954.jpg", alt: "সোহরাওয়ার্দী ও শেখ মুজিব, ১৯৫৪" },
  { c: 1, event: "পূর্ববাংলা আইনসভার", file: "1954_east_bengal_cabinet.jpg", alt: "পূর্ববাংলার মন্ত্রিসভা, ১৯৫৪" },
  { c: 1, event: "পূর্ববাংলা আইনসভার", file: "Sheikh_Mujibur_Rahman_in_19954.jpg", alt: "শেখ মুজিবুর রহমান, ১৯৫৪" },
  { c: 1, event: "পূর্ব পাকিস্তানের প্রাদেশিক", file: "Sheikh_Mujib_in_China.jpg", alt: "পিকিংয়ে চৌ এন-লাইয়ের সঙ্গে শেখ মুজিব, ১৯৫৬" },
  { c: 1, event: "দলীয় সাংগঠনিক কাজে", file: "Sheikh_Mujibur_Rahman_with_Chairman_Mao_Zedong,_the_then_leader_of_New_China,_in_1957.jpg", alt: "মাও সে-তুংয়ের সঙ্গে শেখ মুজিব, ১৯৫৭" },
  // ১৯৫৯–১৯৬৫
  { c: 2, event: "আইয়ুব খানের সামরিক", file: "Suhrawardy_photographing_country_envisioning_Shaheed_Huseyn_Shaheed_Suhrawardy_and_Sheikh_Mujib_(PID-h0014).jpg", alt: "সোহরাওয়ার্দী ও শেখ মুজিব" },
  { c: 2, event: "আওয়ামী লীগ পুনর্গঠনে", file: "রেসকোর্স_ময়দানে_হোসেন_শহীদ_সোহ্‌রাওয়ার্দীর_জানাজা_(১৯৬৩).jpg", alt: "রেসকোর্স ময়দানে সোহরাওয়ার্দীর জানাজা, ৮ ডিসেম্বর ১৯৬৩" },
  // ১৯৬৬–১৯৬৯
  { c: 3, event: "ঐতিহাসিক ছয় দফা", file: "Sheikh_Mujibur_Rahman_Announcing_6_Points_At_Lahore.jpg", alt: "লাহোরে ছয় দফা উত্থাপন, ৫ ফেব্রুয়ারি ১৯৬৬" },
  { c: 3, event: "আওয়ামী লীগের সভাপতি", file: "Sheikh_Mujibur_Rahman_explaining_Six_Point_at_Eden_Hotel_Ground_on_20_March_1966.jpg", alt: "ইডেন হোটেল প্রাঙ্গণে ছয় দফা ব্যাখ্যা, ২০ মার্চ ১৯৬৬" },
  { c: 3, event: "আওয়ামী লীগের সভাপতি", file: "Mujib_in_Jessore_with_Mosharraf_and_kadir_(1966).jpg", alt: "যশোর বার লাইব্রেরিতে শেখ মুজিব, ১৭ এপ্রিল ১৯৬৬" },
  { c: 3, event: "আগরতলা ষড়যন্ত্র", file: "Mass_uprising_1969_Dhaka_University_2.jpg", alt: "আসাদ হত্যার পর ঢাকা বিশ্ববিদ্যালয়ের মিছিল, ২৫ জানুয়ারি ১৯৬৯" },
  { c: 3, event: "আগরতলা ষড়যন্ত্র", file: "Security_forces_carrying_a_protester_during_the_1969_East_Pakistan_mass_uprising.jpg", alt: "আগরতলা মামলা প্রত্যাহারের দাবিতে আন্দোলন, ১৯৬৯" },
  { c: 3, event: "আগরতলা ষড়যন্ত্র", file: "SufiaKamalLeadingAProcessionDuring1969.jpg", alt: "গণঅভ্যুত্থানে সুফিয়া কামালের নেতৃত্বে মিছিল, ১৯৬৯" },
  { c: 3, event: "গণঅভ্যুত্থানের প্রেক্ষাপটে", file: "Release_of_Sheikh_Mujib_from_Prison.jpg", alt: "কারামুক্ত শেখ মুজিব, ১৯৬৯" },
  { c: 3, event: "গণঅভ্যুত্থানের প্রেক্ষাপটে", file: "Agartala_Conspiracy_Case_Release,_Mohiuddin_Ahmad,_Maulana_Bhashani,_Sheikh_Mujib,_Maulana_Abdur_Rashid_Tarkabagish,_Central_Shaheed_Minar_(PID-h0035).jpg", alt: "মুক্তির পর কেন্দ্রীয় শহীদ মিনারে শেখ মুজিব, ১৯৬৯" },
  { c: 3, event: "জনসমাবেশে ‘বঙ্গবন্ধু’", file: "MujibRecognizedAsBangabandhuIn1969.jpg", alt: "‘বঙ্গবন্ধু’ উপাধি প্রদান, ২৩ ফেব্রুয়ারি ১৯৬৯" },
  // ১৯৭০–১৯৭১
  { c: 4, event: "আওয়ামী লীগের নির্বাচনী", file: "1970_Pakistani_General_Election_Bangabandhu_delivering_speech_on_radio_television_(PID-h0020).jpg", alt: "বেতার ও টেলিভিশনে নির্বাচনী ভাষণ, ১৯৭০" },
  { c: 4, event: "সাধারণ নির্বাচনে", file: "Sheikh_Mujibur_Rahman_casting_ballot_1970_election.jpg", alt: "ভোট দিচ্ছেন শেখ মুজিব, ৭ ডিসেম্বর ১৯৭০" },
  { c: 4, event: "সাধারণ নির্বাচনে", file: "Sheikh_Mujibur_Rahman_1970_election_result.jpg", alt: "নির্বাচনের ফল শুনছেন শেখ মুজিব ও তাজউদ্দীন আহমদ, ১৯৭০" },
  { c: 4, event: "জাতীয় পরিষদের অধিবেশন", file: "Sheikh_Mujibur_Rahman_on_3_March_1971.jpg", alt: "অসহযোগ আন্দোলনের ভাষণ, ৩ মার্চ ১৯৭১" },
  { c: 4, event: "রেসকোর্স ময়দানে", file: "Sheikh_Mujibur_Rahman_Delivering_7_March_Speech_of_Sheikh_Mujibur_Rahman_at_Ramna_Race_Course_Dhaka_1971-03-07_(PID-0033891).jpg", alt: "রেসকোর্স ময়দানে ৭ মার্চের ভাষণ, ১৯৭১" },
  { c: 4, event: "রেসকোর্স ময়দানে", file: "Mujibur_Rahman_7th_March_Speech_Race_Course_Maidan_1971-03-07_(PID-h003).jpg", alt: "৭ মার্চের ভাষণ, ১৯৭১" },
  { c: 4, event: "স্বাধীনতার ঘোষণা", file: "Sheikh_Mujib_under_Pakistani_military_custody_in_1971.jpg", alt: "করাচি বিমানবন্দরে পাকিস্তানি সেনা হেফাজতে শেখ মুজিব, ৪ এপ্রিল ১৯৭১" },
  { c: 4, event: "পাকিস্তানে বন্দি", file: "Provisional_Government_of_BD.jpg", alt: "মুজিবনগর স্মৃতিসৌধের ভাস্কর্য: ১৭ এপ্রিল ১৯৭১-এর গার্ড অব অনার", license: "CC BY-SA 4.0" },
  { c: 4, event: "পাকিস্তানে বন্দি", file: "Provisional_Government_of_BD_(2).jpg", alt: "মুজিবনগর স্মৃতিসৌধের ভাস্কর্য", license: "CC BY-SA 4.0" },
  { c: 4, event: "পাকিস্তানে বন্দি", file: "Bangladesh_Liberation_War_independence_celebration_Dohar_Dhaka_1971-12-16_(PID-h0039).jpg", alt: "বিজয় উদযাপন, দোহার, ১৬ ডিসেম্বর ১৯৭১" },
  // ১৯৭২–১৯৭৫
  { c: 5, event: "পাকিস্তানের কারাগার থেকে", file: "Sheikh_Mujibur_Rahman_returns_to_Bangladesh_1972-01-10_(PID-h0047).jpg", alt: "স্বদেশ প্রত্যাবর্তন, ১০ জানুয়ারি ১৯৭২" },
  { c: 5, event: "যুদ্ধবিধ্বস্ত দেশ", file: "Bindu_Basini_Government_Boys_High_School_Tangail_arms_surrender_ceremony_with_Mujibur_Rahman_and_others_1972-02-17_(PID-h007).jpg", alt: "টাঙ্গাইলে মুক্তিযোদ্ধাদের অস্ত্র সমর্পণ, ১৭ ফেব্রুয়ারি ১৯৭২" },
  { c: 5, event: "যুদ্ধবিধ্বস্ত দেশ", file: "Sheikh_Mujibur_Rahman,_Tajuddin_Ahmad,_and_Others_Discuss_Sylhet_Flood_Relief,_1972-08-04_(PID-h006).jpg", alt: "সিলেটের বন্যাত্রাণ নিয়ে আলোচনা, ৪ আগস্ট ১৯৭২" },
  { c: 5, event: "পরিকল্পনা কমিশন", file: "Kudrat-i-Khuda_presenting_Education_Commission_Report_to_Sheikh_Mujibur_Rahman_1972_(PID-h0025).jpg", alt: "ড. কুদরাত-এ-খুদা শিক্ষা কমিশনের প্রতিবেদন হস্তান্তর করছেন" },
  { c: 5, event: "ব্যাংক ও গুরুত্বপূর্ণ", file: "Mujibur_Rahman_and_Tajuddin_Ahmed_with_Leaders_and_Officers,_1972-03-26_(PID-h0042).jpg", alt: "শেখ মুজিব ও তাজউদ্দীন আহমদ, ২৬ মার্চ ১৯৭২" },
  { c: 5, event: "নতুন সংবিধানের অধীনে", file: "Sheikh_Mujibur_Rahman_speaking_in_Bangladesh_Parliament_(PID-h0045).jpg", alt: "জাতীয় সংসদে ভাষণ দিচ্ছেন শেখ মুজিব" },
  { c: 5, event: "জাতিসংঘ সাধারণ পরিষদে", file: "Sheikh_Mujibur_Rahman_speech_United_Nations_1974_(PID-h0033).jpg", alt: "জাতিসংঘ সাধারণ পরিষদে বাংলায় ভাষণ, ১৯৭৪" },
];

/** photos that match no event on the timeline — hidden (not deleted; an admin can show them again) */
export const HISTORY_HIDE: string[] = [
  "Central_Shaheed_Minar_-_Dhaka_Medical_College_Campus_-_Dhaka_2015-05-31_2585.JPG", // a 2015 photo of the Minar
  "Sheikh_Mujibur_Rahman_greets_Indira_Gandhi_Dhaka_Airport_1972-03-19_(PID-h0051).jpg", // friendship treaty: not an event here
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
