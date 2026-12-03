/**
 * শেখ হাসিনা ও বাংলাদেশ — development timeline by term, and the major programmes with their status
 * as of 5 August 2024. Dates are from the sources listed with each entry (most also in prisma/dev-dates.ts);
 * where no single day can be verified only the year is shown. Photos are archival (Wikimedia Commons,
 * mostly the Press Information Department); entries without an authentic photo show "আলোকচিত্র সংগ্রহাধীন".
 */
import type { Photo, Ref } from "./history-extra";

export type Status = "done" | "partial" | "building" | "programme" | "accord";
export const STATUS: Record<Status, [string, string]> = {
  done: ["উদ্বোধন / চালু", "Opened"],
  partial: ["আংশিক চালু", "Partly operational"],
  building: ["নির্মাণাধীন", "Under construction"],
  programme: ["চলমান কর্মসূচি", "Ongoing programme"],
  accord: ["চুক্তি / আইন / নীতি", "Accord / law / policy"],
};

export type DevEvent = {
  /** sort key and term assignment */
  y: number; m: number; d: number;
  dateBn: string; dateEn: string;
  bn: string; en: string;
  status: Status;
  photo?: Photo;
  ref?: Ref;
};

const PID = (file: string, alt: string): Photo => ({ file, alt, credit: "Press Information Department", license: "Public domain" });
const W = (page: string, label = page.replace(/_/g, " ")): Ref => ({ label: `Wikipedia: ${label}`, url: `https://en.wikipedia.org/wiki/${page}` });

export const DEV_EVENTS: DevEvent[] = [
  // প্রথম মেয়াদ
  { y: 1996, m: 11, d: 12, dateBn: "১৯৯৬ সালের ১২ নভেম্বর", dateEn: "12 November 1996", status: "accord",
    bn: "জাতীয় সংসদে ইনডেমনিটি অধ্যাদেশ বাতিল; বঙ্গবন্ধু হত্যার বিচারের পথ উন্মুক্ত।", en: "Parliament repeals the Indemnity Ordinance, opening the way to trying Bangabandhu’s killers.", ref: { label: "bdlaws: The Indemnity (Repeal) Act, 1996", url: "https://bdlaws.minlaw.gov.bd/act-811.html" },
    photo: { file: "Indemnity_Act_(Bangladesh).jpg", alt: "যে ইনডেমনিটি অধ্যাদেশ বাতিল করা হয়: ১৯৭৫ সালের গেজেট", credit: "বাংলাদেশ সরকার · Wikimedia Commons", license: "Public domain (সরকারি আইন)" } },
  { y: 1996, m: 12, d: 12, dateBn: "১৯৯৬ সালের ১২ ডিসেম্বর", dateEn: "12 December 1996", status: "accord",
    bn: "ভারতের সঙ্গে ৩০ বছর মেয়াদি ঐতিহাসিক গঙ্গার পানি বণ্টন চুক্তি স্বাক্ষর।", en: "The historic 30-year Ganges Water Sharing Treaty is signed with India.", photo: { file: "Highway_on_Farakka_Barrage,_a_barrage_in_Farakka,_West_Bengal_02.jpg", alt: "গঙ্গার ওপর ফারাক্কা বাঁধ, পশ্চিমবঙ্গ (২০২০)", credit: "Wikimedia Commons", license: "CC BY-SA 4.0" }, ref: W("Ganges_Water_Treaty", "Ganges Water Treaty") },
  { y: 1997, m: 5, d: 19, dateBn: "১৯৯৭ সালের ১৯ মে", dateEn: "19 May 1997", status: "programme",
    bn: "ঘূর্ণিঝড়ে ক্ষতিগ্রস্ত গৃহহীন মানুষের পুনর্বাসনে আশ্রয়ণ প্রকল্পের সূচনা।", en: "The Ashrayan project begins, rehousing people left homeless by the cyclone.",
    photo: PID("Sheikh_Hasina_Ashrayan-2_Project_House_Deeds_and_Keys_Handover_Ceremony_2022-04-26_(PID-0023442).jpg", "আশ্রয়ণ-২ প্রকল্পের ঘরের দলিল ও চাবি হস্তান্তর, ২৬ এপ্রিল ২০২২") },
  { y: 1997, m: 12, d: 2, dateBn: "১৯৯৭ সালের ২ ডিসেম্বর", dateEn: "2 December 1997", status: "accord",
    bn: "পার্বত্য চট্টগ্রাম শান্তিচুক্তি স্বাক্ষর; দুই দশকের সংঘাতের অবসান।", en: "The Chittagong Hill Tracts Peace Accord is signed, ending two decades of conflict.",
    photo: { file: "Chittagong_Hill_Tracts_Peace_Accord_Signing_Ceremony.jpg", alt: "পার্বত্য চট্টগ্রাম শান্তিচুক্তি স্বাক্ষর অনুষ্ঠান, ১৯৯৭", credit: "Wikimedia Commons", license: "Public domain (Bangladesh government)" },
    ref: W("Chittagong_Hill_Tracts_Peace_Accord", "Chittagong Hill Tracts Peace Accord") },
  { y: 1998, m: 6, d: 23, dateBn: "১৯৯৮ সালের ২৩ জুন", dateEn: "23 June 1998", status: "done",
    bn: "বঙ্গবন্ধু বহুমুখী সেতুর (যমুনা সেতু) উদ্বোধন; দেশের পূর্ব ও পশ্চিমাঞ্চল সরাসরি যুক্ত।", en: "The Bangabandhu Multipurpose Bridge (Jamuna Bridge) opens, directly linking east and west.",
    photo: { file: "Bangabandhu_Bridge_(Jamuna_Multi-purpose_Bridge).jpg", alt: "বঙ্গবন্ধু বহুমুখী সেতু (যমুনা সেতু)", credit: "Wikimedia Commons", license: "CC BY-SA 2.0" },
    ref: W("Jamuna_Bridge", "Jamuna Bridge") },
  { y: 1999, m: 11, d: 17, dateBn: "১৯৯৯ সালের ১৭ নভেম্বর", dateEn: "17 November 1999", status: "accord",
    bn: "ইউনেস্কো একুশে ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস ঘোষণা করে।", en: "UNESCO proclaims 21 February International Mother Language Day.", photo: { file: "Central_Shaheed_Minar_-_Dhaka_Medical_College_Campus_-_Dhaka_2015-05-31_2585.JPG", alt: "কেন্দ্রীয় শহীদ মিনার, ঢাকা (২০১৫)", credit: "Wikimedia Commons", license: "CC BY 3.0" }, ref: W("International_Mother_Language_Day", "International Mother Language Day") },
  // দ্বিতীয় মেয়াদ
  { y: 2010, m: 1, d: 1, dateBn: "২০১০ সালের ১ জানুয়ারি", dateEn: "1 January 2010", status: "programme",
    bn: "বছরের প্রথম দিনে শিক্ষার্থীদের হাতে বিনামূল্যে পাঠ্যপুস্তক বিতরণের সূচনা।", en: "Free textbooks are handed to pupils on the first day of the school year.",
    photo: { file: "Education_Minister_Nurul_Islam_Nahid_Inaugurates_Textbook_Festival_2016_2016-01-01_(PID-0056628).jpg", alt: "পাঠ্যপুস্তক উৎসব, ঢাকা, ১ জানুয়ারি ২০১৬", credit: "Press Information Department", license: "Public domain" } },
  { y: 2010, m: 3, d: 25, dateBn: "২০১০ সালের ২৫ মার্চ", dateEn: "25 March 2010", status: "accord",
    bn: "মুক্তিযুদ্ধকালীন অপরাধের বিচারে আন্তর্জাতিক অপরাধ ট্রাইব্যুনাল গঠন।", en: "The International Crimes Tribunal is set up to try crimes of the Liberation War.", photo: { file: "Old_High_Court_Building_Dhaka_Bangladesh.jpg", alt: "পুরোনো হাইকোর্ট ভবন, ট্রাইব্যুনালের কার্যালয় (২০১০)", credit: "Wikimedia Commons", license: "GFDL" }, ref: W("International_Crimes_Tribunal_(Bangladesh)", "International Crimes Tribunal (Bangladesh)") },
  { y: 2010, m: 11, d: 11, dateBn: "২০১০ সালের ১১ নভেম্বর", dateEn: "11 November 2010", status: "programme",
    bn: "৪,৫০১ ইউনিয়নে একযোগে ইউনিয়ন ডিজিটাল সেন্টার চালু; গ্রামের মানুষের দোরগোড়ায় ডিজিটাল সেবা।", en: "Union Digital Centres open at once in 4,501 unions, bringing digital services to villages.",
    photo: { file: "Queen_Maxima_Of_Netherlands_At_Union_Digital_Centre_Gazipur_(PID-0057266).jpg", alt: "গাজীপুরের একটি ইউনিয়ন ডিজিটাল সেন্টার, ২০১৫", credit: "Press Information Department", license: "Public domain" } },
  { y: 2012, m: 3, d: 14, dateBn: "২০১২ সালের ১৪ মার্চ", dateEn: "14 March 2012", status: "accord",
    bn: "আন্তর্জাতিক সমুদ্র আইন ট্রাইব্যুনালের রায়ে মিয়ানমারের সঙ্গে সমুদ্রসীমা নিষ্পত্তি।", en: "The International Tribunal for the Law of the Sea settles the maritime boundary with Myanmar.",
    photo: { file: "Bay_of_bengal.jpg", alt: "বঙ্গোপসাগর", credit: "Wikimedia Commons", license: "CC BY 3.0" } },
  { y: 2013, m: 1, d: 9, dateBn: "২০১৩ সালের ৯ জানুয়ারি", dateEn: "9 January 2013", status: "programme",
    bn: "২৬ হাজারের বেশি বেসরকারি প্রাথমিক বিদ্যালয় জাতীয়করণের ঘোষণা।", en: "More than 26,000 non-government primary schools are nationalised." },
  // তৃতীয় মেয়াদ
  { y: 2014, m: 7, d: 7, dateBn: "২০১৪ সালের ৭ জুলাই", dateEn: "7 July 2014", status: "accord",
    bn: "আন্তর্জাতিক সালিশি আদালতের রায়ে ভারতের সঙ্গে সমুদ্রসীমা নিষ্পত্তি।", en: "An international arbitral award settles the maritime boundary with India.",
    photo: { file: "Bay_of_Bengal_2.jpg", alt: "সন্দ্বীপ উপকূলে বঙ্গোপসাগর (২০১৬)", credit: "Wikimedia Commons", license: "CC BY-SA 3.0" } },
  { y: 2015, m: 7, d: 31, dateBn: "২০১৫ সালের ৩১ জুলাই", dateEn: "31 July 2015", status: "accord",
    bn: "বাংলাদেশ ও ভারতের মধ্যে স্থলসীমান্ত চুক্তির বাস্তবায়ন; মধ্যরাতে ছিটমহল বিনিময়।", en: "The Bangladesh–India Land Boundary Agreement is implemented: the enclaves are exchanged at midnight.", ref: W("Bangladesh–India_enclaves", "Bangladesh–India enclaves"),
    photo: PID("Land_Boundary_Agreement_Ratification_Exchange_Bangladesh_India_2015-06-06_(PID-0059271).jpg", "শেখ হাসিনা ও নরেন্দ্র মোদির উপস্থিতিতে স্থলসীমান্ত চুক্তির অনুসমর্থনের দলিল বিনিময়, ঢাকা") },
  { y: 2016, m: 8, d: 13, dateBn: "২০১৬ সালের ১৩ আগস্ট", dateEn: "13 August 2016", status: "partial",
    bn: "দেশের তৃতীয় সমুদ্রবন্দর পায়রার কার্যক্রমের উদ্বোধন।", en: "Operations begin at Payra, Bangladesh’s third seaport.",
    photo: { file: "Sheikh_Hasina_participates_in_Payra_Port_activities_prayer,_Dhaka,_2016-08-12.jpg", alt: "গণভবন থেকে ভিডিও কনফারেন্সে পায়রা বন্দরের কার্যক্রম উদ্বোধনের পর মোনাজাতে শেখ হাসিনা, ১৩ আগস্ট ২০১৬", credit: "Press Information Department", license: "Public domain" } },
  { y: 2017, m: 8, d: 25, dateBn: "২০১৭ সালের ২৫ আগস্ট", dateEn: "25 August 2017", status: "programme",
    bn: "মিয়ানমার থেকে বাস্তুচ্যুত রোহিঙ্গাদের মানবিক আশ্রয় ও সহায়তা।", en: "Humanitarian shelter and aid for Rohingya displaced from Myanmar.",
    photo: { file: "Kutupalong_Refugee_Camp_(John_Owens-VOA).jpg", alt: "কক্সবাজারের কুতুপালং রোহিঙ্গা শিবির (২০১৭)", credit: "VOA · Wikimedia Commons", license: "Public domain" } },
  { y: 2017, m: 11, d: 30, dateBn: "২০১৭ সালের ৩০ নভেম্বর", dateEn: "30 November 2017", status: "building",
    bn: "রূপপুর পারমাণবিক বিদ্যুৎকেন্দ্রের প্রথম ইউনিটের মূল নির্মাণকাজ (প্রথম কংক্রিট ঢালাই) শুরু।", en: "Main construction (first concrete) begins on Rooppur Nuclear Power Plant’s first unit.", photo: { file: "Rooppur_Nuclear_Power_Plant_2023.jpg", alt: "নির্মাণাধীন রূপপুর পারমাণবিক বিদ্যুৎকেন্দ্র (২০২৩)", credit: "Wikimedia Commons", license: "CC BY 2.0" }, ref: W("Rooppur_Nuclear_Power_Plant", "Rooppur Nuclear Power Plant") },
  { y: 2018, m: 2, d: 19, dateBn: "২০১৮ সালের ১৯ ফেব্রুয়ারি", dateEn: "19 February 2018", status: "done",
    bn: "দেশে ফোর-জি মোবাইল ইন্টারনেট সেবা চালু।", en: "4G mobile internet is launched.",
    ref: { label: "The Daily Star: 4G now goes live", url: "https://www.thedailystar.net/node/1537027" } },
  { y: 2018, m: 5, d: 12, dateBn: "২০১৮ সালের ১২ মে", dateEn: "12 May 2018", status: "done",
    bn: "বঙ্গবন্ধু স্যাটেলাইট–১ উৎক্ষেপণ; নিজস্ব স্যাটেলাইটের মালিক ৫৭তম দেশ বাংলাদেশ।", en: "Bangabandhu Satellite-1 is launched; Bangladesh becomes the 57th country with its own satellite.",
    photo: { file: "Bangabandhu_Satellite-1_Mission_(42025499722).jpg", alt: "বঙ্গবন্ধু স্যাটেলাইট–১ উৎক্ষেপণ (বাংলাদেশ সময় ১২ মে ২০১৮)", credit: "SpaceX · Wikimedia Commons", license: "CC0" },
    ref: W("Bangabandhu-1", "Bangabandhu-1") },
  { y: 2018, m: 9, d: 4, dateBn: "২০১৮ সালের ৪ সেপ্টেম্বর", dateEn: "4 September 2018", status: "accord",
    bn: "শতবর্ষী পরিকল্পনা ‘বাংলাদেশ ব-দ্বীপ পরিকল্পনা ২১০০’ অনুমোদন।", en: "The century-long Bangladesh Delta Plan 2100 is approved.",
    photo: { file: "Ganges_Delta_ESA22274217.jpeg", alt: "উপগ্রহ থেকে গঙ্গা ব-দ্বীপ (ইএসএ, ২০২০)", credit: "ESA · Wikimedia Commons", license: "CC BY-SA 3.0 IGO" } },
  // চতুর্থ মেয়াদ
  { y: 2020, m: 1, d: 22, dateBn: "২০২০ সালের ২২ জানুয়ারি", dateEn: "22 January 2020", status: "done",
    bn: "ই-পাসপোর্ট সেবা চালু।", en: "The e-passport service is launched.",
    photo: PID("Sheikh_Hasina_Speech_Bangladesh_e_Passport_Inauguration_Dhaka_2020-01-22_(PID-0034659).jpg", "ই-পাসপোর্ট সেবার উদ্বোধনী অনুষ্ঠানে বক্তব্য দিচ্ছেন শেখ হাসিনা, ২২ জানুয়ারি ২০২০") },
  { y: 2020, m: 3, d: 12, dateBn: "২০২০ সালের ১২ মার্চ", dateEn: "12 March 2020", status: "done",
    bn: "দেশের প্রথম এক্সপ্রেসওয়ে ঢাকা–মাওয়া–ভাঙ্গা মহাসড়কের উদ্বোধন।", en: "The Dhaka–Mawa–Bhanga Expressway, the country’s first expressway, opens.",
    photo: PID("Inauguration_of_25_Bridges_and_6_Lane_Approach_Road_of_Third_Karnaphuli_Bridge_Project_via_Video_Conference_2020-03-12_(PID-0033815).jpg", "ভিডিও কনফারেন্সে ঢাকা–মাওয়া–ভাঙ্গা এক্সপ্রেসওয়েসহ সড়ক অবকাঠামোর উদ্বোধন অনুষ্ঠানে শেখ হাসিনা, ১২ মার্চ ২০২০") },
  { y: 2021, m: 2, d: 7, dateBn: "২০২১ সালের ৭ ফেব্রুয়ারি", dateEn: "7 February 2021", status: "programme",
    bn: "দেশজুড়ে কোভিড-১৯ টিকাদান কর্মসূচি শুরু।", en: "The nationwide COVID-19 vaccination drive begins.",
    photo: PID("COVID-19_vaccination_at_National_Institute_of_Kidney_Diseases_and_Urology_Hospital,_Sher-e-Bangla_Nagar,_Dhaka,_Bangladesh,_2021-02-07_(PID-0031153).jpg", "ঢাকায় কোভিড-১৯ টিকাদান, ৭ ফেব্রুয়ারি ২০২১") },
  { y: 2022, m: 3, d: 21, dateBn: "২০২২ সালের ২১ মার্চ", dateEn: "21 March 2022", status: "done",
    bn: "দেশে শতভাগ বিদ্যুতায়নের ঘোষণা এবং পায়রা ১,৩২০ মেগাওয়াট তাপবিদ্যুৎকেন্দ্রের উদ্বোধন।", en: "Universal electricity coverage is declared and the 1,320 MW Payra power plant is inaugurated.",
    photo: { file: "Payra_Thermal_Power_Plant_Inauguration,_Patuakhali,_2022-03-21_(PID-0024106).jpg", alt: "পায়রা তাপবিদ্যুৎকেন্দ্রের উদ্বোধন, পটুয়াখালী, ২১ মার্চ ২০২২", credit: "Press Information Department", license: "Public domain" } },
  { y: 2022, m: 6, d: 25, dateBn: "২০২২ সালের ২৫ জুন", dateEn: "25 June 2022", status: "done",
    bn: "নিজস্ব অর্থায়নে নির্মিত পদ্মা বহুমুখী সেতুর উদ্বোধন।", en: "The self-funded Padma Multipurpose Bridge is inaugurated.",
    photo: PID("Sheikh_Hasina_speaking_at_Padma_Bridge_inauguration_Mawa_Munshiganj_2022-06-25_(PID-0022494).jpg", "মাওয়ায় পদ্মা সেতুর উদ্বোধনী অনুষ্ঠানে বক্তব্য দিচ্ছেন শেখ হাসিনা, ২৫ জুন ২০২২"), ref: W("Padma_Bridge", "Padma Bridge") },
  { y: 2022, m: 12, d: 28, dateBn: "২০২২ সালের ২৮ ডিসেম্বর", dateEn: "28 December 2022", status: "done",
    bn: "উত্তরা–আগারগাঁও অংশ দিয়ে বাংলাদেশের প্রথম মেট্রোরেলের উদ্বোধন।", en: "Bangladesh’s first metro rail opens on its Uttara–Agargaon section.",
    photo: PID("2022-12-28_Sheikh_Hasina_inaugurates_Metro_Rail_Line-6_Dhaka_(PID-0019071).jpg", "দেশের প্রথম মেট্রোরেলের উদ্বোধনী অনুষ্ঠানে বক্তব্য দিচ্ছেন শেখ হাসিনা, উত্তরা, ২৮ ডিসেম্বর ২০২২"), ref: W("MRT_Line_6_(Dhaka_Metro_Rail)", "MRT Line 6 (Dhaka Metro Rail)") },
  { y: 2023, m: 8, d: 17, dateBn: "২০২৩ সালের ১৭ আগস্ট", dateEn: "17 August 2023", status: "programme",
    bn: "সর্বজনীন পেনশন স্কিম চালু।", en: "The Universal Pension Scheme is launched.",
    photo: PID("Sheikh_Hasina_inaugurating_Universal_Pension_Scheme_via_video_conference_2023-08-17_(PID-0014157).jpg", "সর্বজনীন পেনশন স্কিমের উদ্বোধন, ১৭ আগস্ট ২০২৩") },
  { y: 2023, m: 9, d: 2, dateBn: "২০২৩ সালের ২ সেপ্টেম্বর", dateEn: "2 September 2023", status: "partial",
    bn: "ঢাকা এলিভেটেড এক্সপ্রেসওয়ের বিমানবন্দর–ফার্মগেট অংশের উদ্বোধন।", en: "The airport–Farmgate section of the Dhaka Elevated Expressway opens.",
    photo: PID("Dhaka_Elevated_Expressway_inauguration_by_Sheikh_Hasina_Farmgate_section_2023-09-02_(PID-0013904).jpg", "ঢাকা এলিভেটেড এক্সপ্রেসওয়ের উদ্বোধন উপলক্ষে সমাবেশে বক্তব্য দিচ্ছেন শেখ হাসিনা, ২ সেপ্টেম্বর ২০২৩"), ref: W("Dhaka_Elevated_Expressway", "Dhaka Elevated Expressway") },
  { y: 2023, m: 10, d: 7, dateBn: "২০২৩ সালের ৭ অক্টোবর", dateEn: "7 October 2023", status: "partial",
    bn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দরের তৃতীয় টার্মিনালের প্রাথমিক (আংশিক) উদ্বোধন।", en: "The third terminal of Hazrat Shahjalal International Airport is partly opened.",
    photo: PID("Hazrat_Shahjalal_International_Airport_Third_Terminal_Partial_Inauguration_2023-10-07_(PID-0013267).jpg", "শাহজালাল বিমানবন্দরের তৃতীয় টার্মিনালের আংশিক উদ্বোধন, ৭ অক্টোবর ২০২৩") },
  { y: 2023, m: 10, d: 10, dateBn: "২০২৩ সালের ১০ অক্টোবর", dateEn: "10 October 2023", status: "partial",
    bn: "পদ্মা সেতু রেল সংযোগ প্রকল্পের ঢাকা–ভাঙ্গা অংশের উদ্বোধন।", en: "The Dhaka–Bhanga section of the Padma Bridge Rail Link opens.",
    photo: PID("2023-10-10_Prime_Minister_Sheikh_Hasina_speech_Padma_Bridge_Rail_Link_Project_inauguration_Mawa_Railway_Station_Munshiganj_(PID-0013194).jpg", "মাওয়া রেলস্টেশনে পদ্মা সেতু রেল সংযোগের উদ্বোধনী অনুষ্ঠানে বক্তব্য দিচ্ছেন শেখ হাসিনা, ১০ অক্টোবর ২০২৩"), ref: W("Padma_Bridge", "Padma Bridge") },
  { y: 2023, m: 10, d: 28, dateBn: "২০২৩ সালের ২৮ অক্টোবর", dateEn: "28 October 2023", status: "done",
    bn: "কর্ণফুলী নদীর তলদেশে নির্মিত দক্ষিণ এশিয়ার প্রথম সড়ক টানেলের উদ্বোধন।", en: "South Asia’s first road tunnel under a river, beneath the Karnaphuli, opens.",
    photo: PID("Sheikh_Hasina_at_Patenga_end_of_Karnaphuli_River_Tunnel_inauguration_Chattogram_2023-10-28_(PID-0012786).jpg", "পতেঙ্গা প্রান্তে কর্ণফুলী টানেলের উদ্বোধনী ফলকের সামনে শেখ হাসিনা, ২৮ অক্টোবর ২০২৩"), ref: W("Bangabandhu_Sheikh_Mujibur_Rahman_Tunnel", "Bangabandhu Sheikh Mujibur Rahman Tunnel") },
  { y: 2023, m: 11, d: 4, dateBn: "২০২৩ সালের ৪ নভেম্বর", dateEn: "4 November 2023", status: "done",
    bn: "মেট্রোরেলের আগারগাঁও–মতিঝিল অংশের উদ্বোধন।", en: "The metro’s Agargaon–Motijheel section opens.",
    photo: PID("Sheikh_Hasina_on_Dhaka_Metro_Rail_after_Motijheel_section_inauguration_2023-11-04_(PID-0012633).jpg", "আগারগাঁও–মতিঝিল অংশের উদ্বোধনের পর মেট্রোরেলে শেখ হাসিনা, ৪ নভেম্বর ২০২৩") },
  { y: 2023, m: 11, d: 11, dateBn: "২০২৩ সালের ১১ নভেম্বর", dateEn: "11 November 2023", status: "done",
    bn: "দোহাজারী–কক্সবাজার রেলপথ ও ঝিনুকের আদলে নির্মিত আইকনিক রেলস্টেশনের উদ্বোধন।", en: "The Dohazari–Cox’s Bazar railway and its iconic shell-shaped station open.",
    photo: PID("Cox's_Bazar_Railway_Station_Inauguration,_Sheikh_Hasina_Train_Ride,_2023-11-11_(PID-0012496).jpg", "দোহাজারী–কক্সবাজার রেলপথের উদ্বোধনের দিন ট্রেনে শেখ হাসিনা, ১১ নভেম্বর ২০২৩") },
  { y: 2023, m: 11, d: 12, dateBn: "২০২৩ সালের ১২ নভেম্বর", dateEn: "12 November 2023", status: "done",
    bn: "দক্ষিণ-পূর্ব এশিয়ার বৃহত্তম ঘোড়াশাল–পলাশ ইউরিয়া সার কারখানার উদ্বোধন।", en: "The Ghorashal–Palash urea fertiliser factory, the largest in South-East Asia, opens.",
    photo: PID("Sheikh_Hasina_speaking_at_Ghorashal_Palash_Urea_Fertilizer_Factory_inauguration_Narsingdi_2023-11-12_(PID-0012465).jpg", "ঘোড়াশাল–পলাশ ইউরিয়া সার কারখানার উদ্বোধনী অনুষ্ঠানে বক্তব্য দিচ্ছেন শেখ হাসিনা, নরসিংদী, ১২ নভেম্বর ২০২৩") },
  // পঞ্চম মেয়াদ
  { y: 2024, m: 6, d: 1, dateBn: "২০২৪ সালের ১ জুন", dateEn: "1 June 2024", status: "done",
    bn: "খুলনা–মোংলা রেলপথে যাত্রীবাহী ট্রেন চলাচল শুরু।", en: "Passenger trains begin running on the Khulna–Mongla railway.",
    photo: { file: "Mongla_Port.jpg", alt: "মোংলা বন্দর, যার সঙ্গে রেলপথটি খুলনাকে যুক্ত করে (২০০৯)", credit: "Wikimedia Commons", license: "CC BY-SA 2.0" } },
];

/** major programmes with their status on 5 August 2024 */
export type Programme = { id: string; bn: string; en: string; status: Status; sinceBn: string; sinceEn: string; textBn: string; textEn: string; photo?: Photo; ref?: Ref };

export const PROGRAMMES: Programme[] = [
  { id: "rooppur", bn: "রূপপুর পারমাণবিক বিদ্যুৎকেন্দ্র", en: "Rooppur Nuclear Power Plant", status: "building", sinceBn: "মূল নির্মাণ শুরু: ২০১৭ সালের ৩০ নভেম্বর", sinceEn: "Main construction began: 30 November 2017",
    textBn: "দুই ইউনিটের, দেশের প্রথম পারমাণবিক বিদ্যুৎকেন্দ্র। ২০২৪ সালের আগস্ট পর্যন্ত নির্মাণ ও কমিশনিং চলমান; বাণিজ্যিক উৎপাদন শুরু হয়নি।", textEn: "Bangladesh’s first nuclear power plant, with two units. Construction and commissioning were under way as of August 2024; commercial generation had not begun.",
    photo: { file: "Rooppur_Nuclear_Power_Plant_2023.jpg", alt: "নির্মাণাধীন রূপপুর পারমাণবিক বিদ্যুৎকেন্দ্র, ২০২৩", credit: "Wikimedia Commons", license: "CC BY 2.0" }, ref: W("Rooppur_Nuclear_Power_Plant", "Rooppur Nuclear Power Plant") },
  { id: "matarbari", bn: "মাতারবাড়ী গভীর সমুদ্রবন্দর", en: "Matarbari Deep Sea Port", status: "building", sinceBn: "চ্যানেল উদ্বোধন ও প্রথম টার্মিনালের ভিত্তিপ্রস্তর স্থাপন: ২০২৩ সালের ১১ নভেম্বর", sinceEn: "Channel opened and first terminal’s foundation laid: 11 November 2023",
    textBn: "দেশের প্রথম গভীর সমুদ্রবন্দর। একই এলাকায় মাতারবাড়ী ১,২০০ মেগাওয়াট কয়লাভিত্তিক বিদ্যুৎকেন্দ্র ২০২৩ সালে উৎপাদন শুরু করে।", textEn: "Bangladesh’s first deep-sea port. The 1,200 MW Matarbari power plant in the same area began generating in 2023.",
    photo: { file: "2023-11-11_Sheikh_Hasina_speech_Cox's_Bazar_Matarbari_deep_sea_port_inauguration_terminal_foundation_stone_(PID-0012485).jpg", alt: "মাতারবাড়ী গভীর সমুদ্রবন্দরের চ্যানেল উদ্বোধন অনুষ্ঠানে বক্তব্য দিচ্ছেন শেখ হাসিনা, ১১ নভেম্বর ২০২৩", credit: "Press Information Department", license: "Public domain" }, ref: W("Matarbari_Port", "Matarbari Port") },
  { id: "payra", bn: "পায়রা সমুদ্রবন্দর", en: "Payra Sea Port", status: "partial", sinceBn: "কার্যক্রম শুরু: ২০১৬ সালের ১৩ আগস্ট", sinceEn: "Operations began: 13 August 2016",
    textBn: "দেশের তৃতীয় সমুদ্রবন্দর। প্রাথমিক অবকাঠামো ও আংশিক কার্যক্রম চালু; চ্যানেল খনন ও সম্প্রসারণ চলমান।", textEn: "Bangladesh’s third seaport: initial infrastructure and partial operations, with channel dredging and expansion under way.",
    photo: { file: "Sheikh_Hasina_participates_in_Payra_Port_activities_prayer,_Dhaka,_2016-08-12.jpg", alt: "গণভবন থেকে ভিডিও কনফারেন্সে পায়রা বন্দরের কার্যক্রম উদ্বোধনের পর মোনাজাতে শেখ হাসিনা, ১৩ আগস্ট ২০১৬", credit: "Press Information Department", license: "Public domain" }, ref: W("Port_of_Payra", "Port of Payra") },
  { id: "ashrayan", bn: "আশ্রয়ণ প্রকল্প", en: "Ashrayan project", status: "programme", sinceBn: "সূচনা: ১৯৯৭ সালের ১৯ মে", sinceEn: "Began: 19 May 1997",
    textBn: "‘মুজিববর্ষে একজন মানুষও গৃহহীন থাকবে না’ অঙ্গীকারে ভূমিহীন ও গৃহহীন পরিবারের জন্য জমিসহ ঘর; আশ্রয়ণ-২ প্রকল্পে পর্যায়ক্রমে ঘর হস্তান্তর।", textEn: "Homes with land for landless and homeless families, under the pledge that no one would be homeless in Mujib Year; handed over in phases under Ashrayan-2.",
    photo: PID("Sheikh_Hasina_Ashrayan-2_Project_House_Deeds_and_Keys_Handover_Ceremony_2022-04-26_(PID-0023442).jpg", "আশ্রয়ণ-২ প্রকল্পের ঘরের দলিল ও চাবি হস্তান্তর, ২৬ এপ্রিল ২০২২") },
  { id: "clinic", bn: "কমিউনিটি ক্লিনিক", en: "Community clinics", status: "programme", sinceBn: "সূচনা: ১৯৯৮ · পুনরায় চালু: ২০০৯", sinceEn: "Began 1998 · revived 2009",
    textBn: "গ্রামের মানুষের দোরগোড়ায় প্রাথমিক স্বাস্থ্যসেবা। ২০১৯ সালে ১৪ হাজারের বেশি ক্লিনিক সক্রিয় ছিল (বিশ্ব স্বাস্থ্য সংস্থা)।", textEn: "Primary healthcare at villagers’ doorsteps; more than 14,000 clinics were active in 2019 (WHO).",
    photo: { file: "Local_Community_clinic.jpg", alt: "চাঁদপুরের একটি কমিউনিটি ক্লিনিক (২০১১)", credit: "Wikimedia Commons", license: "CC BY-SA 4.0" } },
  { id: "digital", bn: "ডিজিটাল বাংলাদেশ কর্মসূচি", en: "Digital Bangladesh", status: "programme", sinceBn: "ঘোষণা: ২০০৮ সালের ১২ ডিসেম্বর (নির্বাচনী ইশতেহার)", sinceEn: "Announced: 12 December 2008 (election manifesto)",
    textBn: "ইউনিয়ন ডিজিটাল সেন্টার, ই-নথি, ই-পাসপোর্ট, ফোর-জি, বঙ্গবন্ধু স্যাটেলাইট–১ ও জরুরি সেবা ৯৯৯ — প্রযুক্তিনির্ভর সেবার দেশব্যাপী বিস্তার।", textEn: "Union Digital Centres, e-Nothi, e-passports, 4G, Bangabandhu Satellite-1 and the 999 emergency line — technology-based services across the country.",
    photo: { file: "Queen_Maxima_Of_Netherlands_At_Union_Digital_Centre_Gazipur_(PID-0057266).jpg", alt: "গাজীপুরের একটি ইউনিয়ন ডিজিটাল সেন্টার, ২০১৫", credit: "Press Information Department", license: "Public domain" } },
  { id: "power", bn: "শতভাগ বিদ্যুতায়ন উদ্যোগ", en: "Electricity for all", status: "done", sinceBn: "ঘোষণা: ২০২২ সালের ২১ মার্চ", sinceEn: "Declared: 21 March 2022",
    textBn: "দেশের প্রতিটি ঘরে বিদ্যুৎ পৌঁছে দেওয়ার উদ্যোগ; পায়রা তাপবিদ্যুৎকেন্দ্রের উদ্বোধনের দিন শতভাগ বিদ্যুতায়নের ঘোষণা।", textEn: "Bringing electricity to every home; universal coverage was declared on the day the Payra power plant was inaugurated.",
    photo: { file: "Payra_Thermal_Power_Plant_Inauguration,_Patuakhali,_2022-03-21_(PID-0024106).jpg", alt: "পায়রা তাপবিদ্যুৎকেন্দ্রের উদ্বোধন, ২১ মার্চ ২০২২", credit: "Press Information Department", license: "Public domain" } },
  { id: "social", bn: "শিক্ষা ও সামাজিক নিরাপত্তা কর্মসূচি", en: "Education and social protection", status: "programme", sinceBn: "বিনামূল্যে পাঠ্যপুস্তক: ২০১০ সালের ১ জানুয়ারি থেকে", sinceEn: "Free textbooks since 1 January 2010",
    textBn: "বিনামূল্যে পাঠ্যপুস্তক, উপবৃত্তি, প্রাথমিক বিদ্যালয় জাতীয়করণ, বয়স্ক-বিধবা-প্রতিবন্ধী ভাতা, মাতৃত্বকালীন ভাতা ও সর্বজনীন পেনশন।", textEn: "Free textbooks, stipends, nationalised primary schools, old-age, widow and disability allowances, maternity allowance and the universal pension.",
    photo: { file: "Education_Minister_Nurul_Islam_Nahid_Inaugurates_Textbook_Festival_2016_2016-01-01_(PID-0056628).jpg", alt: "পাঠ্যপুস্তক উৎসব, ঢাকা, ১ জানুয়ারি ২০১৬", credit: "Press Information Department", license: "Public domain" } },
  { id: "airport", bn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দরের আধুনিকায়ন", en: "Modernising Hazrat Shahjalal International Airport", status: "partial", sinceBn: "তৃতীয় টার্মিনালের আংশিক উদ্বোধন: ২০২৩ সালের ৭ অক্টোবর", sinceEn: "Third terminal partly opened: 7 October 2023",
    textBn: "বিশ্বমানের তৃতীয় টার্মিনাল নির্মাণ; ২০২৩ সালে আংশিক উদ্বোধন হলেও ২০২৪ সালের আগস্ট পর্যন্ত পূর্ণ বাণিজ্যিক কার্যক্রম শুরু হয়নি।", textEn: "A world-class third terminal; partly opened in 2023, though full commercial operation had not begun by August 2024.",
    photo: PID("Hazrat_Shahjalal_International_Airport_Third_Terminal_Partial_Inauguration_2023-10-07_(PID-0013267).jpg", "শাহজালাল বিমানবন্দরের তৃতীয় টার্মিনালের আংশিক উদ্বোধন, ৭ অক্টোবর ২০২৩") },
];

/** the five terms: labels as requested, exact oath and hand-over dates in the details */
export type Term = { n: number; labelBn: string; labelEn: string; nameBn: string; nameEn: string; from: [number, number, number]; to: [number, number, number]; startBn: string; startEn: string; endBn: string; endEn: string };

export const TERMS: Term[] = [
  { n: 1, labelBn: "১৯৯৬–২০০১", labelEn: "1996–2001", nameBn: "প্রথম মেয়াদ", nameEn: "First term", from: [1996, 6, 23], to: [2001, 7, 15],
    startBn: "শপথ: ১৯৯৬ সালের ২৩ জুন", startEn: "Sworn in: 23 June 1996", endBn: "তত্ত্বাবধায়ক সরকারের কাছে দায়িত্ব হস্তান্তর: ২০০১ সালের ১৫ জুলাই", endEn: "Handed over to the caretaker government: 15 July 2001" },
  { n: 2, labelBn: "২০০৯–২০১৩", labelEn: "2009–2013", nameBn: "দ্বিতীয় মেয়াদ", nameEn: "Second term", from: [2009, 1, 6], to: [2014, 1, 11],
    startBn: "শপথ: ২০০৯ সালের ৬ জানুয়ারি", startEn: "Sworn in: 6 January 2009", endBn: "মেয়াদ শেষ: ২০১৪ সালের ১২ জানুয়ারি নতুন মন্ত্রিসভার শপথের মধ্য দিয়ে", endEn: "Ended with the new cabinet’s oath on 12 January 2014" },
  { n: 3, labelBn: "২০১৪–২০১৮", labelEn: "2014–2018", nameBn: "তৃতীয় মেয়াদ", nameEn: "Third term", from: [2014, 1, 12], to: [2019, 1, 6],
    startBn: "শপথ: ২০১৪ সালের ১২ জানুয়ারি", startEn: "Sworn in: 12 January 2014", endBn: "মেয়াদ শেষ: ২০১৯ সালের ৭ জানুয়ারি নতুন মন্ত্রিসভার শপথের মধ্য দিয়ে", endEn: "Ended with the new cabinet’s oath on 7 January 2019" },
  { n: 4, labelBn: "২০১৯–২০২৩", labelEn: "2019–2023", nameBn: "চতুর্থ মেয়াদ", nameEn: "Fourth term", from: [2019, 1, 7], to: [2024, 1, 10],
    startBn: "শপথ: ২০১৯ সালের ৭ জানুয়ারি", startEn: "Sworn in: 7 January 2019", endBn: "মেয়াদ শেষ: ২০২৪ সালের ১১ জানুয়ারি নতুন মন্ত্রিসভার শপথের মধ্য দিয়ে", endEn: "Ended with the new cabinet’s oath on 11 January 2024" },
  { n: 5, labelBn: "২০২৪", labelEn: "2024", nameBn: "পঞ্চম মেয়াদ", nameEn: "Fifth term", from: [2024, 1, 11], to: [2024, 8, 5],
    startBn: "শপথ: ২০২৪ সালের ১১ জানুয়ারি", startEn: "Sworn in: 11 January 2024", endBn: "পদত্যাগ ও দেশত্যাগ: ২০২৪ সালের ৫ আগস্ট", endEn: "Resigned and left the country: 5 August 2024" },
];

const key = (y: number, m: number, d: number) => y * 10000 + m * 100 + d;
export const eventsOfTerm = (t: Term) =>
  DEV_EVENTS.filter((e) => key(e.y, e.m, e.d) >= key(...t.from) && key(e.y, e.m, e.d) <= key(...t.to)).sort((a, b) => key(a.y, a.m, a.d) - key(b.y, b.m, b.d));

/** classification and actual date of every development photograph (by Commons file) */
const PHOTO_META: Record<string, Pick<Photo, "cls" | "date">> = {
  "Indemnity_Act_(Bangladesh).jpg": { cls: "DOCUMENT", date: "১৯৭৫ সালের ২৬ সেপ্টেম্বর" },
  "Highway_on_Farakka_Barrage,_a_barrage_in_Farakka,_West_Bengal_02.jpg": { cls: "RELATED", date: "২০২০" },
  "Sheikh_Hasina_Ashrayan-2_Project_House_Deeds_and_Keys_Handover_Ceremony_2022-04-26_(PID-0023442).jpg": { cls: "RELATED", date: "২০২২ সালের ২৬ এপ্রিল" },
  "Chittagong_Hill_Tracts_Peace_Accord_Signing_Ceremony.jpg": { cls: "EVENT", date: "১৯৯৭ সালের ২ ডিসেম্বর" },
  "Bangabandhu_Bridge_(Jamuna_Multi-purpose_Bridge).jpg": { cls: "RELATED", date: "তারিখ অজ্ঞাত" },
  "Central_Shaheed_Minar_-_Dhaka_Medical_College_Campus_-_Dhaka_2015-05-31_2585.JPG": { cls: "RELATED", date: "২০১৫" },
  "Education_Minister_Nurul_Islam_Nahid_Inaugurates_Textbook_Festival_2016_2016-01-01_(PID-0056628).jpg": { cls: "RELATED", date: "২০১৬ সালের ১ জানুয়ারি" },
  "Old_High_Court_Building_Dhaka_Bangladesh.jpg": { cls: "RELATED", date: "২০১০" },
  "Queen_Maxima_Of_Netherlands_At_Union_Digital_Centre_Gazipur_(PID-0057266).jpg": { cls: "RELATED", date: "২০১৫ সালের ১৭ নভেম্বর" },
  "Bay_of_bengal.jpg": { cls: "RELATED", date: "তারিখ অজ্ঞাত" },
  "Bay_of_Bengal_2.jpg": { cls: "RELATED", date: "২০১৬" },
  "Land_Boundary_Agreement_Ratification_Exchange_Bangladesh_India_2015-06-06_(PID-0059271).jpg": { cls: "RELATED", date: "২০১৫ সালের ৬ জুন" },
  "Sheikh_Hasina_participates_in_Payra_Port_activities_prayer,_Dhaka,_2016-08-12.jpg": { cls: "EVENT", date: "২০১৬ সালের ১৩ আগস্ট" },
  "Kutupalong_Refugee_Camp_(John_Owens-VOA).jpg": { cls: "RELATED", date: "২০১৭ সালের মার্চ" },
  "Rooppur_Nuclear_Power_Plant_2023.jpg": { cls: "RELATED", date: "২০২৩" },
  "Bangabandhu_Satellite-1_Mission_(42025499722).jpg": { cls: "EVENT", date: "২০১৮ সালের ১২ মে (বাংলাদেশ সময়)" },
  "Ganges_Delta_ESA22274217.jpeg": { cls: "RELATED", date: "২০২০" },
  "Sheikh_Hasina_Speech_Bangladesh_e_Passport_Inauguration_Dhaka_2020-01-22_(PID-0034659).jpg": { cls: "EVENT", date: "২০২০ সালের ২২ জানুয়ারি" },
  "Inauguration_of_25_Bridges_and_6_Lane_Approach_Road_of_Third_Karnaphuli_Bridge_Project_via_Video_Conference_2020-03-12_(PID-0033815).jpg": { cls: "EVENT", date: "২০২০ সালের ১২ মার্চ" },
  "COVID-19_vaccination_at_National_Institute_of_Kidney_Diseases_and_Urology_Hospital,_Sher-e-Bangla_Nagar,_Dhaka,_Bangladesh,_2021-02-07_(PID-0031153).jpg": { cls: "EVENT", date: "২০২১ সালের ৭ ফেব্রুয়ারি" },
  "Payra_Thermal_Power_Plant_Inauguration,_Patuakhali,_2022-03-21_(PID-0024106).jpg": { cls: "EVENT", date: "২০২২ সালের ২১ মার্চ" },
  "Sheikh_Hasina_speaking_at_Padma_Bridge_inauguration_Mawa_Munshiganj_2022-06-25_(PID-0022494).jpg": { cls: "EVENT", date: "২০২২ সালের ২৫ জুন" },
  "2022-12-28_Sheikh_Hasina_inaugurates_Metro_Rail_Line-6_Dhaka_(PID-0019071).jpg": { cls: "EVENT", date: "২০২২ সালের ২৮ ডিসেম্বর" },
  "Sheikh_Hasina_inaugurating_Universal_Pension_Scheme_via_video_conference_2023-08-17_(PID-0014157).jpg": { cls: "EVENT", date: "২০২৩ সালের ১৭ আগস্ট" },
  "Dhaka_Elevated_Expressway_inauguration_by_Sheikh_Hasina_Farmgate_section_2023-09-02_(PID-0013904).jpg": { cls: "EVENT", date: "২০২৩ সালের ২ সেপ্টেম্বর" },
  "Hazrat_Shahjalal_International_Airport_Third_Terminal_Partial_Inauguration_2023-10-07_(PID-0013267).jpg": { cls: "EVENT", date: "২০২৩ সালের ৭ অক্টোবর" },
  "2023-10-10_Prime_Minister_Sheikh_Hasina_speech_Padma_Bridge_Rail_Link_Project_inauguration_Mawa_Railway_Station_Munshiganj_(PID-0013194).jpg": { cls: "EVENT", date: "২০২৩ সালের ১০ অক্টোবর" },
  "Sheikh_Hasina_at_Patenga_end_of_Karnaphuli_River_Tunnel_inauguration_Chattogram_2023-10-28_(PID-0012786).jpg": { cls: "EVENT", date: "২০২৩ সালের ২৮ অক্টোবর" },
  "Sheikh_Hasina_on_Dhaka_Metro_Rail_after_Motijheel_section_inauguration_2023-11-04_(PID-0012633).jpg": { cls: "EVENT", date: "২০২৩ সালের ৪ নভেম্বর" },
  "Cox's_Bazar_Railway_Station_Inauguration,_Sheikh_Hasina_Train_Ride,_2023-11-11_(PID-0012496).jpg": { cls: "EVENT", date: "২০২৩ সালের ১১ নভেম্বর" },
  "Sheikh_Hasina_speaking_at_Ghorashal_Palash_Urea_Fertilizer_Factory_inauguration_Narsingdi_2023-11-12_(PID-0012465).jpg": { cls: "EVENT", date: "২০২৩ সালের ১২ নভেম্বর" },
  "Mongla_Port.jpg": { cls: "RELATED", date: "২০০৯" },
  "2023-11-11_Sheikh_Hasina_speech_Cox's_Bazar_Matarbari_deep_sea_port_inauguration_terminal_foundation_stone_(PID-0012485).jpg": { cls: "EVENT", date: "২০২৩ সালের ১১ নভেম্বর" },
  "Local_Community_clinic.jpg": { cls: "RELATED", date: "২০১১" },
};
for (const x of [...DEV_EVENTS, ...PROGRAMMES]) if (x.photo) Object.assign(x.photo, PHOTO_META[x.photo.file] ?? {});
