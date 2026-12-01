/**
 * Featured days, the December 1971 archive and district liberation dates.
 * Every entry is dated from the sources listed with it; nothing is filled in to complete a gap.
 * Editorial standard: ../../../EDITORIAL_POLICY.md. Quotations are reproduced unchanged.
 */

export type Ref = { label: string; url: string };
/** cls: ঘটনার আলোকচিত্র (EVENT) · প্রাসঙ্গিক আলোকচিত্র (RELATED) · ঐতিহাসিক দলিল (DOCUMENT); date: when it was taken / dated */
export type Photo = { file: string; alt: string; credit: string; license: string; cls?: "EVENT" | "RELATED" | "DOCUMENT"; date?: string };
export const CLS_LABEL: Record<string, [string, string]> = {
  EVENT: ["ঘটনার আলোকচিত্র", "Photograph of the event"],
  RELATED: ["প্রাসঙ্গিক আলোকচিত্র", "Related photograph"],
  DOCUMENT: ["ঐতিহাসিক দলিল", "Historical document"],
};

export const commonsImg = (file: string, w = 1280) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;
export const commonsPage = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

export type FeaturedDay = {
  slug: string;
  /** month (1-12) and day, for "ইতিহাসে আজকের দিন" */
  m: number;
  d: number;
  y: number;
  dateBn: string;
  dateEn: string;
  titleBn: string;
  titleEn: string;
  /** what the day is observed as today, if anything */
  observedBn?: string;
  observedEn?: string;
  bn: string[];
  en: string[];
  quote?: { bn: string; en: string; whoBn: string; whoEn: string };
  photo: Photo;
  refs: Ref[];
};

const PD = "Public domain";

export const FEATURED_DAYS: FeaturedDay[] = [
  {
    slug: "7-march", y: 1971, m: 3, d: 7,
    dateBn: "১৯৭১ সালের ৭ মার্চ", dateEn: "7 March 1971",
    titleBn: "ঐতিহাসিক ৭ মার্চের ভাষণ", titleEn: "The historic speech of 7 March",
    observedBn: "ঐতিহাসিক ৭ মার্চ দিবস", observedEn: "Historic 7 March Day",
    bn: [
      "১৯৭১ সালের ৭ মার্চ ঢাকার রেসকোর্স ময়দানে (বর্তমান সোহরাওয়ার্দী উদ্যান) লাখো মানুষের সমাবেশে বঙ্গবন্ধু শেখ মুজিবুর রহমান তাঁর ঐতিহাসিক ভাষণ দেন। অলিখিত এই ভাষণে তিনি সামরিক আইন প্রত্যাহার, সেনাবাহিনীকে ব্যারাকে ফিরিয়ে নেওয়া, গণহত্যার তদন্ত এবং নির্বাচিত জনপ্রতিনিধিদের হাতে ক্ষমতা হস্তান্তরের দাবি তোলেন।",
      "একই সঙ্গে তিনি ঘরে ঘরে দুর্গ গড়ে তোলার ডাক দিয়ে বাঙালিকে মুক্তি ও স্বাধীনতার সংগ্রামের জন্য প্রস্তুত করেন। ২০১৭ সালের ৩০ অক্টোবর ইউনেস্কো ভাষণটিকে ‘মেমোরি অব দ্য ওয়ার্ল্ড ইন্টারন্যাশনাল রেজিস্টার’-এ অন্তর্ভুক্ত করে।",
    ],
    en: [
      "On 7 March 1971, at the Racecourse Ground in Dhaka (today’s Suhrawardy Udyan), Bangabandhu Sheikh Mujibur Rahman addressed a gathering of hundreds of thousands. In the unscripted speech he demanded the lifting of martial law, the return of troops to barracks, an inquiry into the killings and the transfer of power to the elected representatives.",
      "He called on the people to turn every house into a fortress and prepared the nation for the struggle for emancipation and independence. On 30 October 2017 UNESCO inscribed the speech in its Memory of the World International Register.",
    ],
    quote: {
      bn: "এবারের সংগ্রাম আমাদের মুক্তির সংগ্রাম, এবারের সংগ্রাম স্বাধীনতার সংগ্রাম।",
      en: "The struggle this time is the struggle for our emancipation, the struggle this time is the struggle for independence.",
      whoBn: "বঙ্গবন্ধু শেখ মুজিবুর রহমান, ৭ মার্চ ১৯৭১", whoEn: "Bangabandhu Sheikh Mujibur Rahman, 7 March 1971",
    },
    photo: { file: "Sheikh_Mujibur_Rahman_Delivering_7_March_Speech_of_Sheikh_Mujibur_Rahman_at_Ramna_Race_Course_Dhaka_1971-03-07_(PID-0033891).jpg", alt: "রেসকোর্স ময়দানে ৭ মার্চের ভাষণ দিচ্ছেন বঙ্গবন্ধু", credit: "Press Information Department", license: PD },
    refs: [
      { label: "Banglapedia: Seventh March Address", url: "https://en.banglapedia.org/index.php/Seventh_March_Address" },
      { label: "UNESCO Memory of the World: The Historic 7th March Speech", url: "https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman" },
      { label: "Wikipedia: 7 March Speech of Sheikh Mujibur Rahman", url: "https://en.wikipedia.org/wiki/7_March_Speech_of_Sheikh_Mujibur_Rahman" },
    ],
  },
  {
    slug: "26-march", y: 1971, m: 3, d: 26,
    dateBn: "১৯৭১ সালের ২৬ মার্চ", dateEn: "26 March 1971",
    titleBn: "স্বাধীনতার ঘোষণা", titleEn: "The declaration of independence",
    observedBn: "মহান স্বাধীনতা ও জাতীয় দিবস", observedEn: "Independence and National Day",
    bn: [
      "২৫ মার্চের কালরাতে পাকিস্তানি বাহিনী ‘অপারেশন সার্চলাইট’ নামে ঢাকাসহ সারা দেশে গণহত্যা শুরু করে। ২৬ মার্চের প্রথম প্রহরে, গ্রেপ্তার হওয়ার আগে বঙ্গবন্ধু বাংলাদেশের স্বাধীনতা ঘোষণা করেন; এরপর পাকিস্তানি বাহিনী তাঁকে ধানমন্ডির বাসভবন থেকে গ্রেপ্তার করে।",
      "ঘোষণাটি চট্টগ্রামে পৌঁছায়; ২৬ মার্চ চট্টগ্রাম বেতার কেন্দ্র থেকে আওয়ামী লীগ নেতা এম এ হান্নান এবং ২৭ মার্চ কালুরঘাট বেতার কেন্দ্র থেকে মেজর জিয়াউর রহমান বঙ্গবন্ধুর পক্ষে স্বাধীনতার ঘোষণা পাঠ করেন। সংবিধানের পঞ্চদশ সংশোধনীর মাধ্যমে ঘোষণাটি সংবিধানের ষষ্ঠ তফসিলে সংযোজিত হয়েছে।",
    ],
    en: [
      "On the night of 25 March, the Pakistani army launched Operation Searchlight, a campaign of mass killing in Dhaka and across the country. In the first hours of 26 March, before his arrest, Bangabandhu declared the independence of Bangladesh; Pakistani forces then arrested him at his home in Dhanmondi.",
      "The declaration reached Chattogram, where Awami League leader M. A. Hannan read it from the Chattogram radio station on 26 March, and Major Ziaur Rahman read it on Bangabandhu’s behalf from the Kalurghat station on 27 March. The Fifteenth Amendment added the declaration to the Sixth Schedule of the Constitution.",
    ],
    photo: { file: "Sheikh_Mujib_under_Pakistani_military_custody_in_1971.jpg", alt: "করাচি বিমানবন্দরে পাকিস্তানি সেনা হেফাজতে বঙ্গবন্ধু, ৪ এপ্রিল ১৯৭১", credit: "Wikimedia Commons", license: PD },
    refs: [
      { label: "Banglapedia: Declaration of Independence", url: "https://en.banglapedia.org/index.php/Declaration_of_Independence" },
      { label: "Wikipedia: Bangladeshi Declaration of Independence", url: "https://en.wikipedia.org/wiki/Bangladeshi_Declaration_of_Independence" },
      { label: "Wikipedia: Operation Searchlight", url: "https://en.wikipedia.org/wiki/Operation_Searchlight" },
    ],
  },
  {
    slug: "10-april", y: 1971, m: 4, d: 10,
    dateBn: "১৯৭১ সালের ১০ এপ্রিল", dateEn: "10 April 1971",
    titleBn: "স্বাধীনতার ঘোষণাপত্র ও প্রথম সরকার গঠন", titleEn: "The Proclamation of Independence and the first government",
    bn: [
      "১৯৭১ সালের ১০ এপ্রিল নির্বাচিত জনপ্রতিনিধিরা স্বাধীনতার ঘোষণাপত্র গ্রহণ করেন; ঘোষণাপত্রটি ২৬ মার্চ থেকে কার্যকর বলে গণ্য হয়। এর মাধ্যমে বঙ্গবন্ধুকে রাষ্ট্রপতি করে গণপ্রজাতন্ত্রী বাংলাদেশের প্রথম সরকার গঠিত হয়।",
      "বঙ্গবন্ধু তখন পাকিস্তানের কারাগারে; তাঁর অনুপস্থিতিতে সৈয়দ নজরুল ইসলাম অস্থায়ী রাষ্ট্রপতি এবং তাজউদ্দীন আহমদ প্রধানমন্ত্রীর দায়িত্ব পান। এই ঘোষণাপত্র সংবিধানের সপ্তম তফসিলে সংযোজিত হয়েছে।",
    ],
    en: [
      "On 10 April 1971 the elected representatives adopted the Proclamation of Independence, deemed to take effect from 26 March. It formed the first government of the People’s Republic of Bangladesh, with Bangabandhu as President.",
      "Bangabandhu was then imprisoned in Pakistan; in his absence Syed Nazrul Islam became Acting President and Tajuddin Ahmad Prime Minister. The Proclamation has been added to the Seventh Schedule of the Constitution.",
    ],
    photo: { file: "Flag_of_Bangladesh_(1971).svg", alt: "১৯৭১ সালের বাংলাদেশের পতাকা", credit: "Wikimedia Commons", license: "CC BY-SA 3.0" },
    refs: [
      { label: "Banglapedia: Proclamation of Independence", url: "https://en.banglapedia.org/index.php/Proclamation_of_Independence" },
      { label: "Wikipedia: Provisional Government of Bangladesh", url: "https://en.wikipedia.org/wiki/Provisional_Government_of_Bangladesh" },
    ],
  },
  {
    slug: "17-april", y: 1971, m: 4, d: 17,
    dateBn: "১৯৭১ সালের ১৭ এপ্রিল", dateEn: "17 April 1971",
    titleBn: "মুজিবনগর সরকারের শপথ", titleEn: "The Mujibnagar government takes oath",
    observedBn: "মুজিবনগর দিবস", observedEn: "Mujibnagar Day",
    bn: [
      "১৯৭১ সালের ১৭ এপ্রিল মেহেরপুরের বৈদ্যনাথতলার আমবাগানে দেশি-বিদেশি সাংবাদিকদের সামনে বাংলাদেশের প্রথম সরকার শপথ নেয়। বঙ্গবন্ধুর নামে স্থানটির নাম রাখা হয় মুজিবনগর।",
      "অনুষ্ঠানে অধ্যাপক এম ইউসুফ আলী স্বাধীনতার ঘোষণাপত্র পাঠ করেন। অস্থায়ী রাষ্ট্রপতি সৈয়দ নজরুল ইসলাম ও প্রধানমন্ত্রী তাজউদ্দীন আহমদের নেতৃত্বে এই সরকারই নয় মাসের মুক্তিযুদ্ধ পরিচালনা করে।",
    ],
    en: [
      "On 17 April 1971, in a mango grove at Baidyanathtala in Meherpur, Bangladesh’s first government took its oath before Bangladeshi and foreign journalists. The place was named Mujibnagar after Bangabandhu.",
      "Professor M. Yusuf Ali read the Proclamation of Independence. Under Acting President Syed Nazrul Islam and Prime Minister Tajuddin Ahmad, this government led the nine-month Liberation War.",
    ],
    photo: { file: "Provisional_Government_of_BD.jpg", alt: "মুজিবনগর স্মৃতিসৌধের ভাস্কর্য: ১৭ এপ্রিল ১৯৭১-এর গার্ড অব অনার", credit: "Masum-al-hasan · Wikimedia Commons", license: "CC BY-SA 4.0" },
    refs: [
      { label: "Banglapedia: Mujibnagar Government", url: "https://en.banglapedia.org/index.php/Mujibnagar_Government" },
      { label: "Wikipedia: Provisional Government of Bangladesh", url: "https://en.wikipedia.org/wiki/Provisional_Government_of_Bangladesh" },
    ],
  },
  {
    slug: "14-december", y: 1971, m: 12, d: 14,
    dateBn: "১৯৭১ সালের ১৪ ডিসেম্বর", dateEn: "14 December 1971",
    titleBn: "বুদ্ধিজীবী হত্যা", titleEn: "The killing of the intellectuals",
    observedBn: "শহীদ বুদ্ধিজীবী দিবস", observedEn: "Martyred Intellectuals Day",
    bn: [
      "পরাজয় নিশ্চিত জেনে পাকিস্তানি বাহিনী ও তাদের এদেশীয় দোসর আলবদর-আলশামস বাহিনী জাতিকে মেধাশূন্য করার লক্ষ্যে দেশের শিক্ষক, চিকিৎসক, সাংবাদিক, সাহিত্যিকসহ বহু বুদ্ধিজীবীকে ধরে নিয়ে নির্মমভাবে হত্যা করে।",
      "রায়েরবাজার ও মিরপুরের বধ্যভূমিতে তাঁদের মরদেহ ফেলে রাখা হয়। প্রতিবছর ১৪ ডিসেম্বর জাতি শহীদ বুদ্ধিজীবী দিবস হিসেবে তাঁদের স্মরণ করে।",
    ],
    en: [
      "Knowing defeat was certain, the Pakistani army and its local collaborators, the Al-Badr and Al-Shams forces, abducted and murdered teachers, doctors, journalists, writers and other intellectuals in an attempt to rob the nation of its finest minds.",
      "Their bodies were left at the killing fields of Rayerbazar and Mirpur. Every year on 14 December the nation remembers them on Martyred Intellectuals Day.",
    ],
    photo: { file: "Martyred_Intellectuals_Memorial_Rayerbazar.jpg", alt: "রায়েরবাজার শহীদ বুদ্ধিজীবী স্মৃতিসৌধ", credit: "Maruf Hossain · Wikimedia Commons", license: "CC BY-SA 4.0" },
    refs: [
      { label: "Banglapedia: Killing of Intellectuals", url: "https://en.banglapedia.org/index.php/Killing_of_Intellectuals" },
      { label: "Wikipedia: Martyred Intellectuals Day", url: "https://en.wikipedia.org/wiki/Martyred_Intellectuals_Day" },
    ],
  },
  {
    slug: "16-december", y: 1971, m: 12, d: 16,
    dateBn: "১৯৭১ সালের ১৬ ডিসেম্বর", dateEn: "16 December 1971",
    titleBn: "মহান বিজয়", titleEn: "Victory",
    observedBn: "মহান বিজয় দিবস", observedEn: "Victory Day",
    bn: [
      "১৯৭১ সালের ১৬ ডিসেম্বর ঢাকার রেসকোর্স ময়দানে পাকিস্তানি বাহিনীর পূর্বাঞ্চলীয় কমান্ডার লেফটেন্যান্ট জেনারেল এ এ কে নিয়াজি ভারত ও বাংলাদেশের যৌথ কমান্ডের প্রধান লেফটেন্যান্ট জেনারেল জগজিৎ সিং অরোরার কাছে আত্মসমর্পণের দলিলে সই করেন। বাংলাদেশের পক্ষে উপস্থিত ছিলেন উপ-সর্বাধিনায়ক গ্রুপ ক্যাপ্টেন এ কে খন্দকার।",
      "প্রায় ৯৩ হাজার পাকিস্তানি সেনা আত্মসমর্পণ করে। নয় মাসের রক্তক্ষয়ী মুক্তিযুদ্ধের অবসানে বিশ্বের মানচিত্রে জন্ম নেয় স্বাধীন সার্বভৌম বাংলাদেশ।",
    ],
    en: [
      "On 16 December 1971, at the Racecourse Ground in Dhaka, Lieutenant General A. A. K. Niazi, commander of Pakistan’s Eastern Command, signed the Instrument of Surrender before Lieutenant General Jagjit Singh Aurora, head of the joint command of India and Bangladesh. Group Captain A. K. Khandker, deputy chief of staff, was present for Bangladesh.",
      "Some 93,000 Pakistani troops surrendered. Nine months of bloody war came to an end, and independent, sovereign Bangladesh took its place on the world map.",
    ],
    photo: { file: "Pakistan_Instrument_of_Surrender_signed_by_A_A_K_Niazi_and_Jagjit_Singh_Aurora_at_Ramna_Race_Course_Maidan_1971-12-16_(PID-h0029).jpg", alt: "রেসকোর্স ময়দানে আত্মসমর্পণের দলিলে সই, ১৬ ডিসেম্বর ১৯৭১", credit: "Press Information Department", license: PD },
    refs: [
      { label: "Wikipedia: Pakistani Instrument of Surrender", url: "https://en.wikipedia.org/wiki/Pakistani_Instrument_of_Surrender" },
      { label: "Wikipedia: Victory Day (Bangladesh)", url: "https://en.wikipedia.org/wiki/Victory_Day_(Bangladesh)" },
      { label: "Wikipedia: Timeline of the Bangladesh Liberation War", url: "https://en.wikipedia.org/wiki/Timeline_of_the_Bangladesh_Liberation_War" },
    ],
  },
  {
    slug: "10-january", y: 1972, m: 1, d: 10,
    dateBn: "১৯৭২ সালের ১০ জানুয়ারি", dateEn: "10 January 1972",
    titleBn: "বঙ্গবন্ধুর স্বদেশ প্রত্যাবর্তন", titleEn: "Bangabandhu’s homecoming",
    observedBn: "বঙ্গবন্ধুর স্বদেশ প্রত্যাবর্তন দিবস", observedEn: "Bangabandhu’s Homecoming Day",
    bn: [
      "১৯৭২ সালের ৮ জানুয়ারি পাকিস্তানের কারাগার থেকে মুক্তি পেয়ে বঙ্গবন্ধু লন্ডন ও দিল্লি হয়ে ১০ জানুয়ারি স্বাধীন বাংলাদেশে ফেরেন। তেজগাঁও বিমানবন্দরে লাখো মানুষ জাতির পিতাকে স্বাগত জানায়।",
      "সেদিনই রেসকোর্স ময়দানে তিনি জাতির উদ্দেশে ভাষণ দেন। তাঁর প্রত্যাবর্তনের মধ্য দিয়ে বিজয় পূর্ণতা পায়।",
    ],
    en: [
      "Released from prison in Pakistan on 8 January 1972, Bangabandhu travelled through London and Delhi and returned to independent Bangladesh on 10 January. Hundreds of thousands welcomed the Father of the Nation at Tejgaon Airport.",
      "That same day he addressed the nation at the Racecourse Ground. With his return, the victory was complete.",
    ],
    photo: { file: "Sheikh_Mujibur_Rahman_arrival_at_Tejgaon_Airport_1972-01-10_(PID-h002).jpg", alt: "তেজগাঁও বিমানবন্দরে বঙ্গবন্ধু, ১০ জানুয়ারি ১৯৭২", credit: "Press Information Department", license: PD },
    refs: [
      { label: "Wikipedia: Sheikh Mujibur Rahman", url: "https://en.wikipedia.org/wiki/Sheikh_Mujibur_Rahman" },
      { label: "Banglapedia: Rahman, Bangabandhu Sheikh Mujibur", url: "https://en.banglapedia.org/index.php/Rahman,_Bangabandhu_Sheikh_Mujibur" },
    ],
  },
  {
    slug: "12-january", y: 1972, m: 1, d: 12,
    dateBn: "১৯৭২ সালের ১২ জানুয়ারি", dateEn: "12 January 1972",
    titleBn: "সংসদীয় সরকার ও প্রধানমন্ত্রী বঙ্গবন্ধু", titleEn: "Parliamentary government, and Bangabandhu as Prime Minister",
    bn: [
      "১৯৭২ সালের ১১ জানুয়ারি অস্থায়ী সংবিধান আদেশ জারির মাধ্যমে দেশে সংসদীয় শাসনব্যবস্থা প্রবর্তিত হয়। ১২ জানুয়ারি বিচারপতি আবু সাঈদ চৌধুরী রাষ্ট্রপতি হিসেবে শপথ নেন এবং বঙ্গবন্ধু প্রধানমন্ত্রীর দায়িত্ব গ্রহণ করেন।",
      "যুদ্ধবিধ্বস্ত দেশ পুনর্গঠনের কঠিন দায়িত্ব নিয়ে শুরু হয় স্বাধীন বাংলাদেশের প্রথম সাংবিধানিক সরকারের যাত্রা।",
    ],
    en: [
      "On 11 January 1972 the Provisional Constitution Order introduced parliamentary government. On 12 January Justice Abu Sayeed Chowdhury was sworn in as President and Bangabandhu took office as Prime Minister.",
      "So began independent Bangladesh’s first constitutional government, charged with rebuilding a war-torn country.",
    ],
    photo: { file: "Official_Portrait_of_Bangabandhu_Sheikh_Mujibur_Rahman.jpg", alt: "বঙ্গবন্ধু শেখ মুজিবুর রহমানের আনুষ্ঠানিক প্রতিকৃতি", credit: "Wikimedia Commons", license: PD },
    refs: [
      { label: "Wikipedia: Sheikh Mujibur Rahman", url: "https://en.wikipedia.org/wiki/Sheikh_Mujibur_Rahman" },
      { label: "Wikipedia: Abu Sayeed Chowdhury", url: "https://en.wikipedia.org/wiki/Abu_Sayeed_Chowdhury" },
    ],
  },
  {
    slug: "4-november", y: 1972, m: 11, d: 4,
    dateBn: "১৯৭২ সালের ৪ নভেম্বর", dateEn: "4 November 1972",
    titleBn: "সংবিধান গৃহীত", titleEn: "The Constitution is adopted",
    observedBn: "সংবিধান দিবস", observedEn: "Constitution Day",
    bn: [
      "১৯৭২ সালের ৪ নভেম্বর গণপরিষদে গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান গৃহীত হয় এবং ১৬ ডিসেম্বর থেকে তা কার্যকর হয়। ড. কামাল হোসেনের নেতৃত্বে ৩৪ সদস্যের খসড়া কমিটি সংবিধান প্রণয়ন করে।",
      "জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র ও ধর্মনিরপেক্ষতা — এই চার মূলনীতির ওপর রচিত সংবিধানের হাতে লেখা মূল কপির অঙ্গসজ্জা করেন শিল্পাচার্য জয়নুল আবেদিন, আর লিপিকার ছিলেন এ কে এম আবদুর রউফ।",
    ],
    en: [
      "On 4 November 1972 the Constituent Assembly adopted the Constitution of the People’s Republic of Bangladesh, in force from 16 December. A 34-member drafting committee led by Dr Kamal Hossain prepared it.",
      "Founded on four principles — nationalism, socialism, democracy and secularism — its handwritten original was illuminated by Shilpacharya Zainul Abedin and written out by the calligrapher A. K. M. Abdur Rouf.",
    ],
    photo: { file: "Page_4_of_the_original_handwritten_constitution_of_Bangladesh.jpg", alt: "বাংলাদেশের হাতে লেখা মূল সংবিধানের একটি পাতা", credit: "NiruNahar · Wikimedia Commons", license: "CC BY 4.0" },
    refs: [
      { label: "Banglapedia: Constitution", url: "https://en.banglapedia.org/index.php/Constitution" },
      { label: "Wikipedia: Constitution of Bangladesh", url: "https://en.wikipedia.org/wiki/Constitution_of_Bangladesh" },
    ],
  },
];

/** classification and photo date for the featured days' photographs */
const FEATURED_META: Record<string, Pick<Photo, "cls" | "date">> = {
  "7-march": { cls: "EVENT", date: "১৯৭১ সালের ৭ মার্চ" },
  "26-march": { cls: "RELATED", date: "১৯৭১ সালের ৪ এপ্রিল" },
  "10-april": { cls: "RELATED", date: "১৯৭১" },
  "17-april": { cls: "RELATED", date: "২০১৫" },
  "14-december": { cls: "RELATED", date: "২০২১" },
  "16-december": { cls: "EVENT", date: "১৯৭১ সালের ১৬ ডিসেম্বর" },
  "10-january": { cls: "EVENT", date: "১৯৭২ সালের ১০ জানুয়ারি" },
  "12-january": { cls: "RELATED", date: "তারিখ অজ্ঞাত" },
  "4-november": { cls: "DOCUMENT", date: "১৯৭২" },
};
for (const d of FEATURED_DAYS) Object.assign(d.photo, FEATURED_META[d.slug] ?? {});

/** December 1971, day by day */
export type DecEntry = { d: number; bn: string; en: string; day?: string; ref: Ref };

const WIKI_TL: Ref = { label: "Wikipedia: Timeline of the Bangladesh Liberation War", url: "https://en.wikipedia.org/wiki/Timeline_of_the_Bangladesh_Liberation_War" };

export const DECEMBER_1971: DecEntry[] = [
  { d: 3, bn: "পাকিস্তান ভারতের বিমানঘাঁটিতে আক্রমণ চালালে ভারত যুদ্ধে যোগ দেয়; গঠিত হয় ভারত ও বাংলাদেশের যৌথ কমান্ড (মিত্রবাহিনী)। একই দিনে বাংলাদেশ বিমানবাহিনী পাকিস্তানি জ্বালানি ডিপোতে প্রথম অভিযান চালায়।", en: "After Pakistan’s air strikes on Indian airfields, India joins the war and the joint command of India and Bangladesh (the Allied Forces) is formed. The Bangladesh Air Force flies its first mission, against Pakistani fuel depots.", ref: WIKI_TL },
  { d: 6, bn: "ভুটান ও ভারত স্বাধীন বাংলাদেশকে স্বীকৃতি দেয়। যশোর দেশের প্রথম হানাদারমুক্ত জেলা। স্বাধীন বাংলা বেতার কেন্দ্রের নাম হয় বাংলাদেশ বেতার।", en: "Bhutan and India recognise independent Bangladesh. Jashore becomes the first district freed from Pakistani control. Swadhin Bangla Betar Kendra becomes Bangladesh Betar.", ref: WIKI_TL },
  { d: 14, day: "14-december", bn: "পাকিস্তানি বাহিনী ও তাদের দোসরদের হাতে দেশের শ্রেষ্ঠ বুদ্ধিজীবীদের হত্যা।", en: "Pakistani forces and their collaborators murder the country’s leading intellectuals.", ref: { label: "Wikipedia: Martyred Intellectuals Day", url: "https://en.wikipedia.org/wiki/Martyred_Intellectuals_Day" } },
  { d: 16, day: "16-december", bn: "রেসকোর্স ময়দানে পাকিস্তানি বাহিনীর আত্মসমর্পণ; প্রায় ৯৩ হাজার সেনা আত্মসমর্পণ করে। মহান বিজয়।", en: "Pakistani forces surrender at the Racecourse Ground; some 93,000 troops lay down their arms. Victory.", ref: { label: "Wikipedia: Pakistani Instrument of Surrender", url: "https://en.wikipedia.org/wiki/Pakistani_Instrument_of_Surrender" } },
  { d: 22, bn: "মুজিবনগর সরকার কলকাতা থেকে স্বাধীন দেশের রাজধানী ঢাকায় ফিরে আসে।", en: "The Mujibnagar government returns from Kolkata to Dhaka, capital of the free country.", ref: WIKI_TL },
];

/** district towns freed in December 1971, each with a dated source; districts where sources disagree are left out */
export type Liberation = { d: number; bn: string; en: string; lat: number; lng: number; ref: Ref };

const DS_JASHORE: Ref = { label: "The Daily Star: Jashore, first district to be freed on December 6, 1971", url: "https://www.thedailystar.net/news/bangladesh/news/jashore-first-district-be-freed-december-6-1971-4052301" };
const DT_DEC11: Ref = { label: "Dhaka Tribune: Tangail, Jamalpur, Kushtia, Hili freed on December 11", url: "https://archive.dhakatribune.com/bangladesh/nation/2019/12/11/liberation-war-71-tangail-jamalpur-kushtia-hili-freed-on-wednesday" };

export const LIBERATION: Liberation[] = [
  { d: 3, bn: "ঠাকুরগাঁও", en: "Thakurgaon", lat: 26.03, lng: 88.46, ref: { label: "দ্য ডেইলি স্টার বাংলা: ঠাকুরগাঁওয়ে হানাদার মুক্ত দিবস", url: "https://bangla.thedailystar.net/news/bangladesh/news-424411" } },
  { d: 6, bn: "যশোর", en: "Jashore", lat: 23.17, lng: 89.21, ref: DS_JASHORE },
  { d: 6, bn: "ফেনী", en: "Feni", lat: 23.01, lng: 91.4, ref: DS_JASHORE },
  { d: 6, bn: "মেহেরপুর", en: "Meherpur", lat: 23.76, lng: 88.63, ref: DS_JASHORE },
  { d: 6, bn: "ঝিনাইদহ", en: "Jhenaidah", lat: 23.54, lng: 89.17, ref: DS_JASHORE },
  { d: 6, bn: "কুড়িগ্রাম", en: "Kurigram", lat: 25.81, lng: 89.64, ref: DS_JASHORE },
  { d: 6, bn: "লালমনিরহাট", en: "Lalmonirhat", lat: 25.92, lng: 89.45, ref: DS_JASHORE },
  { d: 6, bn: "হবিগঞ্জ", en: "Habiganj", lat: 24.37, lng: 91.42, ref: { label: "সিলেট টুডে: হবিগঞ্জ, চুনারুঘাট ও নবীগঞ্জ মুক্ত দিবস", url: "https://www.sylhettoday24.news/news/details/Liberation/69203" } },
  { d: 7, bn: "গোপালগঞ্জ", en: "Gopalganj", lat: 23.01, lng: 89.83, ref: { label: "Bangladesh Post: On this day in 1971", url: "https://bangladeshpost.net/posts/on-this-day-in-1971-74699" } },
  { d: 10, bn: "ময়মনসিংহ", en: "Mymensingh", lat: 24.75, lng: 90.41, ref: { label: "BSS: Mymensingh observes historic Liberation Day", url: "https://www.bssnews.net/district/340618" } },
  { d: 11, bn: "টাঙ্গাইল", en: "Tangail", lat: 24.25, lng: 89.92, ref: DT_DEC11 },
  { d: 11, bn: "জামালপুর", en: "Jamalpur", lat: 24.92, lng: 89.95, ref: DT_DEC11 },
  { d: 11, bn: "কুষ্টিয়া", en: "Kushtia", lat: 23.9, lng: 89.12, ref: DT_DEC11 },
  { d: 13, bn: "মানিকগঞ্জ", en: "Manikganj", lat: 23.86, lng: 90.0, ref: { label: "The Daily Star: Bogra, Manikganj were freed on this day in ’71", url: "https://www.thedailystar.net/bogra-manikganj-were-freed-on-this-day-in-71-2305" } },
  { d: 16, bn: "ঢাকা", en: "Dhaka", lat: 23.73, lng: 90.4, ref: { label: "Wikipedia: Pakistani Instrument of Surrender", url: "https://en.wikipedia.org/wiki/Pakistani_Instrument_of_Surrender" } },
];

/** "১৯৭১ সালের ৬ ডিসেম্বর" */
export const decDateBn = (d: number) => `১৯৭১ সালের ${String(d).replace(/\d/g, (x) => "০১২৩৪৫৬৭৮৯"[+x])} ডিসেম্বর`;
export const decDateEn = (d: number) => `${d} December 1971`;
