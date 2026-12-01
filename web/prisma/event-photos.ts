import type { PrismaClient } from "@prisma/client";
import { commonsPage, commonsUrl, isFile } from "./history-media";

/**
 * One archival image (or document) per timeline event, tied by the event's stable key (prisma/event-keys.ts).
 * Every entry records: an accurate Bangla caption, when the photo was taken / the document dated,
 * its source and licence, and a classification shown to readers:
 *   EVENT    ঘটনার আলোকচিত্র   — taken at the event itself
 *   RELATED  প্রাসঙ্গিক আলোকচিত্র — the same person, place or process at another moment (date shown)
 *   DOCUMENT ঐতিহাসিক দলিল     — an original document; when its reuse is not clearly permitted it is
 *                                  linked, not copied (no `file`, a `doc` link instead)
 * An event with no entry shows "আলোকচিত্র সংগ্রহাধীন". Nothing is AI-generated.
 */
export type Cls = "EVENT" | "RELATED" | "DOCUMENT";
export type EventPhoto = {
  key: string;
  cls: Cls;
  caption: string;
  /** when the photograph was taken or the document dated, for readers */
  date: string;
  credit: string;
  license: string;
} & ({ file: string; doc?: never } | { file?: never; doc: { url: string } });

const C = "Wikimedia Commons", PID = "Press Information Department (PID)", PD = "Public domain";
const P = (key: string, cls: Cls, file: string, caption: string, date: string, license = PD, credit = C): EventPhoto => ({ key, cls, file, caption, date, license, credit });

export const EVENT_PHOTOS_BY_KEY: EventPhoto[] = [
  P("1948-01-04-leading-role", "RELATED", "Bangabandhu_Sheikh_Mujibur_Rahman_in_Dhaka_Wanderers_jersey_in_1940.jpg", "ঢাকা ওয়ান্ডারার্সের জার্সিতে শেখ মুজিব", "১৯৫৪"),
  P("1948-03-11-arrested-during", "RELATED", "Dhaka_Central_Jail_Gate_by_Ragib_Hasan.jpg", "পুরোনো ঢাকা কেন্দ্রীয় কারাগারের প্রধান ফটক", "২০০৬", "CC BY 2.5", "Ragib Hasan · Wikimedia Commons"),
  P("1948-03-16-presided-over", "RELATED", "Curzon_Hall,_Dhaka_University_02.jpg", "ঢাকা বিশ্ববিদ্যালয়ের কার্জন হল — ভাষা আন্দোলনের অন্যতম কেন্দ্র", "২০২৪", "CC BY-SA 4.0"),
  P("1948-03-21-racecourse-ground", "RELATED", "Jinnah_Dhaka_1948.jpg", "ঢাকা সফরে মুহাম্মদ আলী জিন্নাহ (ঢাকা সেনানিবাস)", "১৯৪৮ সালের ২০ মার্চ"),
  P("1948-09-11-jailed-again", "RELATED", "Dhaka_central_jail_2.jpg", "পুরোনো ঢাকা কেন্দ্রীয় কারাগার, যেখানে বঙ্গবন্ধু দীর্ঘ কারাবাস করেন", "২০২৩", "CC BY-SA 4.0"),
  P("1949-03-03-stood-dhaka", "RELATED", "Sheikh_Mujibur_Rahman1949.jpg", "শেখ মুজিবুর রহমান", "১৯৪৯"),
  P("1949-06-23-elected-joint", "RELATED", "Mujib_with_Suhrawardy1949.jpg", "হোসেন শহীদ সোহরাওয়ার্দীর সঙ্গে শেখ মুজিব", "১৯৪৯"),
  P("1950-01-01-guided-language", "RELATED", "Sheikh_Mujibur_Rahman_in_1950.jpg", "শেখ মুজিবুর রহমান", "১৯৫০-এর দশক"),
  P("1952-02-16-began-hunger", "RELATED", "1952_Bengali_Language_movement.jpg", "ভাষা আন্দোলনের মিছিল", "১৯৫২"),
  P("1952-02-21-police-fire", "EVENT", "Bengali_language_movement_in_1952.jpg", "রাষ্ট্রভাষা বাংলার দাবিতে মিছিল", "১৯৫২ সালের ২১ ফেব্রুয়ারি"),
  P("1953-11-16-elected-general", "RELATED", "Sheikh_Mujibur_Rahman_in_May_1953.jpg", "আরমানিটোলায় শেখ মুজিবুর রহমান", "১৯৫৩"),
  P("1953-12-04-united-front", "RELATED", "A_K_Fazlul_Huq_and_Mohan_Mia_in_Faridpur,_1954.jpg", "যুক্তফ্রন্টের নির্বাচনী প্রচারে ফরিদপুরে শেরেবাংলা এ কে ফজলুল হক", "১৯৫৪"),
  P("1954-03-08-front-line", "RELATED", "Sheikh_Mujibur_Rahman_and_Huseyn_Shaheed_Suhrawardy_visiting_Rajshahi_1954_(PID-h0010).jpg", "নির্বাচনের বছরে সোহরাওয়ার্দীর সঙ্গে রাজশাহীতে শেখ মুজিব", "১৯৫৪", PD, PID),
  P("1954-05-15-elected-east", "EVENT", "1954_east_bengal_cabinet.jpg", "পূর্ববাংলার যুক্তফ্রন্ট মন্ত্রিসভা; সামনের সারিতে শেখ মুজিব", "১৯৫৪"),
  P("1955-10-21-leading-role", "RELATED", "Maulana-bhashani.jpg", "আওয়ামী লীগের তৎকালীন সভাপতি মওলানা আবদুল হামিদ খান ভাসানী", "১৯৭০"),
  P("1956-09-16-became-minister", "RELATED", "Sheikh_Mujib_in_China.jpg", "পিকিংয়ে চৌ এন-লাইয়ের সঙ্গে শেখ মুজিব", "১৯৫৬"),
  P("1957-05-30-resigned-minister", "RELATED", "Sheikh_Mujibur_Rahman_with_Chairman_Mao_Zedong,_the_then_leader_of_New_China,_in_1957.jpg", "চীনে মাও সে-তুংয়ের সঙ্গে শেখ মুজিব", "১৯৫৭ সালের জুন"),
  P("1958-10-07-president-iskander", "RELATED", "Iskander_Mirza.jpg", "প্রেসিডেন্ট ইস্কান্দার মির্জা", "১৯৫৬"),
  P("1958-10-11-arrested-ayub", "RELATED", "Muhammed_Ayub_Khan.JPG", "সামরিক শাসক জেনারেল আইয়ুব খান", "১৯৬১ সালের ২২ জানুয়ারি", "CC BY-SA 3.0 de", "Bundesarchiv · Wikimedia Commons"),
  P("1962-02-06-arrested-again", "RELATED", "Dhaka_central_jail_5.jpg", "পুরোনো ঢাকা কেন্দ্রীয় কারাগার", "২০২৩", "CC BY-SA 4.0"),
  P("1962-09-17-students-rise", "RELATED", "Curzon_Hall,_Dhaka_University_03.jpg", "ঢাকা বিশ্ববিদ্যালয়ের কার্জন হল — ছাত্র আন্দোলনের কেন্দ্র", "২০২৪", "CC BY-SA 4.0"),
  P("1962-10-04-active-movement", "RELATED", "Suhrawardy_photographing_country_envisioning_Shaheed_Huseyn_Shaheed_Suhrawardy_and_Sheikh_Mujib_(PID-h0014).jpg", "এনডিএফের নেতা হোসেন শহীদ সোহরাওয়ার্দী ও শেখ মুজিব", "তারিখ অজ্ঞাত", PD, PID),
  P("1963-12-05-huseyn-shaheed", "RELATED", "রেসকোর্স_ময়দানে_হোসেন_শহীদ_সোহ্‌রাওয়ার্দীর_জানাজা_(১৯৬৩).jpg", "রেসকোর্স ময়দানে সোহরাওয়ার্দীর জানাজা", "১৯৬৩ সালের ৮ ডিসেম্বর"),
  P("1964-01-25-revived-awami", "RELATED", "Dhanmondi_32_no_road.jpg", "ধানমন্ডি ৩২ নম্বর সড়কের বাসভবন, যেখানে আওয়ামী লীগের পুনরুজ্জীবন ঘটে", "২০১৫", "CC BY-SA 4.0"),
  P("1965-09-06-war-between", "EVENT", "Indo-Pakistani_War_of_1965.jpg", "১৯৬৫ সালের পাক-ভারত যুদ্ধ", "১৯৬৫ সালের সেপ্টেম্বর"),
  P("1966-02-05-presented-historic", "EVENT", "Sheikh_Mujibur_Rahman_Announcing_6_Points_At_Lahore.jpg", "লাহোরে ছয় দফা উত্থাপন", "১৯৬৬ সালের ৫ ফেব্রুয়ারি"),
  P("1966-03-18-elected-awami", "RELATED", "Sheikh_Mujibur_Rahman_explaining_Six_Point_at_Eden_Hotel_Ground_on_20_March_1966.jpg", "ইডেন হোটেল প্রাঙ্গণে ছয় দফা ব্যাখ্যা", "১৯৬৬ সালের ২০ মার্চ"),
  P("1966-05-08-arrested-six", "RELATED", "Mujibur_Rahman_returning_from_Lahore_1966.jpg", "লাহোরে ছয় দফা ঘোষণার পর মানিক মিয়ার সঙ্গে দেশে ফিরছেন বঙ্গবন্ধু", "১৯৬৬ সালের ফেব্রুয়ারি"),
  P("1966-06-07-general-strike", "EVENT", "Six-point_program_general_strike.jpg", "ছয় দফার দাবিতে হরতাল", "১৯৬৬ সালের ৭ জুন"),
  P("1968-01-18-named-accused", "RELATED", "Security_forces_carrying_a_protester_during_the_1969_East_Pakistan_mass_uprising.jpg", "আগরতলা মামলা প্রত্যাহারের দাবিতে আন্দোলন", "১৯৬৯", PD, "Bangladesh Shilpakala Academy · Wikimedia Commons"),
  P("1968-06-19-agartala-case", "RELATED", "Colonel_Shawkat_Ali.jpg", "আগরতলা মামলার অন্যতম অভিযুক্ত কর্নেল শওকত আলী", "তারিখ অজ্ঞাত", "CC BY-SA 3.0"),
  P("1969-01-20-student-leader", "RELATED", "Amanullah_Asaduzzaman.jpg", "শহীদ আমানুল্লাহ মোহাম্মদ আসাদুজ্জামান", "১৯৬৯-এর আগে"),
  P("1969-01-24-mass-uprising", "RELATED", "Mass_uprising_1969_Dhaka_University_2.jpg", "আসাদ হত্যার পর ঢাকা বিশ্ববিদ্যালয়ের ছাত্রদের মিছিল", "১৯৬৯ সালের জানুয়ারি"),
  P("1969-02-15-sergeant-zahurul", "RELATED", "Shahid_Sergeant_Zahurul_Haq_hall.jpg", "ঢাকা বিশ্ববিদ্যালয়ের শহীদ সার্জেন্ট জহুরুল হক হল", "২০২৩", "CC BY-SA 4.0"),
  P("1969-02-18-dr-shamsuzzoha", "RELATED", "Shaheed_samsuzzoha,_university_of_rajshahi.JPG", "রাজশাহী বিশ্ববিদ্যালয়ে শহীদ ড. মোহাম্মদ শামসুজ্জোহার স্মৃতি", "২০১৫", "CC BY-SA 4.0"),
  P("1969-02-22-mass-uprising", "EVENT", "Release_of_Sheikh_Mujib_from_Prison.jpg", "আগরতলা মামলা প্রত্যাহারের পর কারামুক্ত শেখ মুজিব", "১৯৬৯ সালের ২২ ফেব্রুয়ারি"),
  P("1969-02-23-given-title", "EVENT", "MujibRecognizedAsBangabandhuIn1969.jpg", "রেসকোর্স ময়দানে ‘বঙ্গবন্ধু’ উপাধি প্রদান", "১৯৬৯ সালের ২৩ ফেব্রুয়ারি"),
  P("1969-03-10-stood-firm", "EVENT", "Round_Table_Conference_in_Pakistan_in_1969.jpg", "রাওয়ালপিন্ডির গোলটেবিল বৈঠক; আইয়ুব খানের মুখোমুখি বঙ্গবন্ধু", "১৯৬৯ সালের মার্চ"),
  P("1969-03-25-ayub-khan", "RELATED", "General_Yahya_Khan_portrait.jpg", "জেনারেল ইয়াহিয়া খান", "১৯৬৯"),
  P("1969-12-05-meeting-suhrawardy", "RELATED", "H_S_Suhrawardy_PM.jpg", "হোসেন শহীদ সোহরাওয়ার্দী, যাঁর মৃত্যুবার্ষিকীতে ‘বাংলাদেশ’ নাম ঘোষিত হয়", "তারিখ অজ্ঞাত"),
  P("1970-10-28-election-address", "EVENT", "1970_Pakistani_General_Election_Bangabandhu_delivering_speech_on_radio_television_(PID-h0020).jpg", "বেতার ও টেলিভিশনে নির্বাচনী ভাষণ", "১৯৭০", PD, PID),
  P("1970-11-12-devastating-cyclone", "EVENT", "1970_Bhola_Cyclone.jpg", "উপকূলে আঘাতের মুহূর্তে ভোলার ঘূর্ণিঝড় (উপগ্রহচিত্র)", "১৯৭০ সালের ১২ নভেম্বর"),
  P("1970-12-07-landslide-awami", "EVENT", "Sheikh_Mujibur_Rahman_casting_ballot_1970_election.jpg", "ভোট দিচ্ছেন বঙ্গবন্ধু", "১৯৭০ সালের ৭ ডিসেম্বর"),
  P("1970-12-17-awami-league", "RELATED", "Sheikh_Mujibur_Rahman_1970_election_campaign.jpg", "নির্বাচনী প্রচারে বঙ্গবন্ধু", "১৯৭০"),
  P("1971-03-01-called-non", "RELATED", "Mosharraf_and_daughters_attending_procession_with_Joy_Bangla_banner,_Jessore,_East_Pakistan_(1971).jpg", "অসহযোগ আন্দোলনে ‘জয় বাংলা’ ব্যানার নিয়ে যশোরে মিছিল", "১৯৭১ সালের মার্চ"),
  P("1971-03-02-flag-independent", "RELATED", "Aparajeyo_Bangla_statue.jpg", "কলাভবন প্রাঙ্গণ, যেখানে প্রথম পতাকা উত্তোলিত হয় (অপরাজেয় বাংলা ভাস্কর্য)", "২০০৮", "CC BY-SA 3.0"),
  P("1971-03-03-manifesto-independence", "EVENT", "Sheikh_Mujibur_Rahman_on_3_March_1971.jpg", "ঢাকায় অসহযোগ আন্দোলনের ভাষণ দিচ্ছেন বঙ্গবন্ধু", "১৯৭১ সালের ৩ মার্চ"),
  P("1971-03-07-historic-7", "EVENT", "Sheikh_Mujibur_Rahman_Delivering_7_March_Speech_of_Sheikh_Mujibur_Rahman_at_Ramna_Race_Course_Dhaka_1971-03-07_(PID-0033891).jpg", "রেসকোর্স ময়দানে ৭ মার্চের ভাষণ", "১৯৭১ সালের ৭ মার্চ", PD, PID),
  P("1971-03-07-total-non", "RELATED", "Mujibur_Rahman_7th_March_Speech_Race_Course_Maidan_1971-03-07_(PID-h003).jpg", "৭ মার্চের ভাষণ, যা থেকে সর্বাত্মক অসহযোগ আন্দোলনের সূচনা", "১৯৭১ সালের ৭ মার্চ", PD, PID),
  P("1971-03-25-black-night", "RELATED", "Operation-searchlight.jpg", "মুক্তিযুদ্ধ জাদুঘরে অপারেশন সার্চলাইটের স্মারক", "২০২৫", "CC BY-SA 4.0"),
  P("1971-03-26-declared-independence", "RELATED", "Sheikh_Mujib_under_Pakistani_military_custody_in_1971.jpg", "গ্রেপ্তারের পর করাচি বিমানবন্দরে পাকিস্তানি সেনা হেফাজতে বঙ্গবন্ধু", "১৯৭১ সালের ৪ এপ্রিল"),
  P("1971-04-10-proclamation-independence", "RELATED", "Flag_of_Bangladesh_(1971).svg", "১৯৭১ সালের বাংলাদেশের পতাকা", "১৯৭১", "CC BY-SA 3.0"),
  P("1971-04-17-mujibnagar-government", "RELATED", "Provisional_Government_of_BD.jpg", "মুজিবনগর স্মৃতিসৌধের ভাস্কর্য: শপথ অনুষ্ঠানের গার্ড অব অনার", "২০১৫", "CC BY-SA 4.0", "Masum-al-hasan · Wikimedia Commons"),
  P("1971-12-03-pakistan-attacks", "RELATED", "Type-59_Tanks,_1971_Indo-Pakistani_War.jpg", "১৯৭১ সালের ভারত-পাকিস্তান যুদ্ধে পাকিস্তানি ট্যাংকবহর (পশ্চিম রণাঙ্গন)", "১৯৭১"),
  P("1971-12-06-bhutan-india", "RELATED", "Tajuddin_and_Mosharraf_in_Jessore_(1971).jpg", "মুক্ত যশোরে প্রধানমন্ত্রী তাজউদ্দীন আহমদের প্রথম জনসভা", "১৯৭১ সালের ১১ ডিসেম্বর"),
  P("1971-12-14-pakistani-forces", "RELATED", "Martyred_Intellectuals_Memorial_Rayerbazar.jpg", "রায়েরবাজার শহীদ বুদ্ধিজীবী স্মৃতিসৌধ", "২০২১", "CC BY-SA 4.0", "Maruf Hossain · Wikimedia Commons"),
  P("1971-12-16-pakistani-forces", "EVENT", "Pakistan_Instrument_of_Surrender_signed_by_A_A_K_Niazi_and_Jagjit_Singh_Aurora_at_Ramna_Race_Course_Maidan_1971-12-16_(PID-h0029).jpg", "রেসকোর্স ময়দানে আত্মসমর্পণের দলিলে সই", "১৯৭১ সালের ১৬ ডিসেম্বর", PD, PID),
  P("1971-12-22-mujibnagar-government", "DOCUMENT", "News_headlines_published_on_22-12-1971_from_Swadhin_Bangla_Betar_Kendra.jpg", "স্বাধীন বাংলা বেতার কেন্দ্রের সংবাদ শিরোনাম: মুজিবনগর সরকারের ঢাকায় প্রত্যাবর্তন", "১৯৭১ সালের ২২ ডিসেম্বর", "CC BY 4.0"),
  P("1972-01-08-released-prison", "RELATED", "Indira_Gandhi_greets_Sheikh_Mujibur_Rahman_New_Delhi_1972-01-10_(PID-h0050).jpg", "দেশে ফেরার পথে নয়াদিল্লিতে বঙ্গবন্ধুকে স্বাগত জানাচ্ছেন ইন্দিরা গান্ধী", "১৯৭২ সালের ১০ জানুয়ারি", PD, PID),
  P("1972-01-10-freed-prison", "EVENT", "Sheikh_Mujibur_Rahman_returns_to_Bangladesh_1972-01-10_(PID-h0047).jpg", "বঙ্গবন্ধুর স্বদেশ প্রত্যাবর্তন", "১৯৭২ সালের ১০ জানুয়ারি", PD, PID),
  P("1972-01-12-introduced-parliamentary", "RELATED", "Official_Portrait_of_Bangabandhu_Sheikh_Mujibur_Rahman.jpg", "প্রধানমন্ত্রী বঙ্গবন্ধু শেখ মুজিবুর রহমানের আনুষ্ঠানিক প্রতিকৃতি", "তারিখ অজ্ঞাত"),
  P("1972-rebuilding-war", "RELATED", "Bindu_Basini_Government_Boys_High_School_Tangail_arms_surrender_ceremony_with_Mujibur_Rahman_and_others_1972-02-17_(PID-h007).jpg", "টাঙ্গাইলে মুক্তিযোদ্ধাদের অস্ত্র সমর্পণ", "১৯৭২ সালের ১৭ ফেব্রুয়ারি", PD, PID),
  P("1972-01-31-planning-commission", "RELATED", "Kudrat-i-Khuda_presenting_Education_Commission_Report_to_Sheikh_Mujibur_Rahman_1972_(PID-h0025).jpg", "ড. কুদরাত-এ-খুদা শিক্ষা কমিশনের প্রতিবেদন হস্তান্তর করছেন", "তারিখ অজ্ঞাত", PD, PID),
  P("1972-03-12-indian-army", "RELATED", "Lt._General._Jagjit_Singh_Aurora.jpg", "মিত্রবাহিনীর পূর্বাঞ্চলীয় অধিনায়ক লেফটেন্যান্ট জেনারেল জগজিৎ সিং অরোরা", "১৯৮৫", "CC BY 4.0"),
  P("1972-03-19-25-year", "EVENT", "Sheikh_Mujibur_Rahman_greets_Indira_Gandhi_Dhaka_Airport_1972-03-19_(PID-h0051).jpg", "ঢাকা বিমানবন্দরে ইন্দিরা গান্ধীকে স্বাগত জানাচ্ছেন বঙ্গবন্ধু", "১৯৭২ সালের ১৯ মার্চ", PD, PID),
  P("1972-03-26-nationalisation-banks", "RELATED", "Mujibur_Rahman_and_Tajuddin_Ahmed_with_Leaders_and_Officers,_1972-03-26_(PID-h0042).jpg", "স্বাধীনতার প্রথম বার্ষিকীতে বঙ্গবন্ধু ও তাজউদ্দীন আহমদ", "১৯৭২ সালের ২৬ মার্চ", PD, PID),
  P("1972-11-04-within-year", "DOCUMENT", "First_page_of_the_hand_written_constitution_of_Bangladesh.jpg", "হাতে লেখা মূল সংবিধানের প্রথম পাতা", "১৯৭২", "CC BY 4.0", "NiruNahar · Wikimedia Commons"),
  P("1973-03-07-sweeping-awami", "RELATED", "Sheikh_Mujibur_Rahman_speaking_in_Bangladesh_Parliament_(PID-h0045).jpg", "জাতীয় সংসদে ভাষণ দিচ্ছেন বঙ্গবন্ধু", "তারিখ অজ্ঞাত", PD, PID),
  { key: "1973-five-year", cls: "DOCUMENT", doc: { url: "https://gedkp.gov.bd/lc/plans/" }, caption: "প্রথম পঞ্চবার্ষিক পরিকল্পনা ১৯৭৩–৭৮ (পরিকল্পনা কমিশন, ঢাকা) — মূল দলিল", date: "১৯৭৩", credit: "সাধারণ অর্থনীতি বিভাগ (GED), পরিকল্পনা কমিশন", license: "মূল উৎসে সংরক্ষিত; এখানে কেবল লিংক" },
  { key: "1973-about-36", cls: "DOCUMENT", doc: { url: "https://en.wikipedia.org/wiki/List_of_acts_of_the_Jatiya_Sangsad" }, caption: "প্রাথমিক বিদ্যালয় (অধিগ্রহণ) আইন, ১৯৭৪ (১৯৭৪ সালের ৮ নম্বর আইন)", date: "১৯৭৪", credit: "জাতীয় সংসদ", license: "আইনের পাঠ; এখানে কেবল লিংক" },
  P("1974-02-22-pakistan-recognises", "EVENT", "1974_Sheikh_Mujibur_Rahman_with_Boumediene_and_Zulfikar_Ali_Bhutto_at_Islamic_Summit_(PID-h005).jpg", "লাহোরের ইসলামি শীর্ষ সম্মেলনে বুমেদিন ও ভুট্টোর সঙ্গে বঙ্গবন্ধু", "১৯৭৪ সালের ফেব্রুয়ারি", PD, PID),
  P("1974-05-16-signed-bangladesh", "RELATED", "Indira_Gandhi,_Bangabandhu_and_V_V_Giri_(PID-h0057).jpg", "ইন্দিরা গান্ধী ও ভারতের রাষ্ট্রপতি ভি ভি গিরির সঙ্গে বঙ্গবন্ধু", "তারিখ অজ্ঞাত", PD, PID),
  P("1974-09-17-bangladesh-joins", "RELATED", "Sheikh_Mujibur_Rahman_giving_speech_at_UN_in_1974.jpg", "জাতিসংঘে বঙ্গবন্ধু", "১৯৭৪ সালের ২৫ সেপ্টেম্বর", PD, PID),
  P("1974-09-25-address-bangla", "EVENT", "Sheikh_Mujibur_Rahman_speech_United_Nations_1974_(PID-h0033).jpg", "জাতিসংঘ সাধারণ পরিষদে বাংলায় ভাষণ", "১৯৭৪ সালের ২৫ সেপ্টেম্বর", PD, PID),
  P("1975-01-25-fourth-amendment", "RELATED", "Sheikh_Mujibur_Rahman_giving_speech_at_Jatiya_Sangsad.jpg", "জাতীয় সংসদে ভাষণ দিচ্ছেন বঙ্গবন্ধু", "তারিখ অজ্ঞাত", PD, PID),
  P("1975-08-15-father-nation", "RELATED", "Bangabandhu_memorial_museum_front_gate,_Dhaka.jpg", "ধানমন্ডি ৩২ নম্বরের বঙ্গবন্ধু স্মৃতি জাদুঘর", "২০১৮", "CC BY-SA 4.0"),
  P("1975-11-03-four-national", "RELATED", "Cabinet_And_Parliamentarians_Offer_Floral_Tributes_At_Monument_Of_Four_National_Leaders_Central_Jail_Dhaka_(PID-0057475).jpg", "ঢাকা কেন্দ্রীয় কারাগারে জাতীয় চার নেতার স্মৃতিস্তম্ভ", "২০১৫ সালের ৩ নভেম্বর", PD, PID),
];

/**
 * Tie each image to its event by key. The image is the event's single card: any other photo linked to
 * that event is unlinked (kept, not deleted). Commons images are matched by file name across chapters
 * and moved if needed; documents are stored as link-only records. Safe to run again.
 */
export async function applyEventPhotos(db: PrismaClient, apply: boolean) {
  const out: string[] = [];
  const events = await db.timelineEvent.findMany({ where: { key: { not: null } } });
  const byKey = new Map(events.map((e) => [e.key!, e]));
  const assets = await db.mediaAsset.findMany({ where: { ownerType: "CHAPTER" } });
  let changed = 0, missing = 0;
  for (const [sort, p] of EVENT_PHOTOS_BY_KEY.entries()) {
    const e = byKey.get(p.key);
    if (!e) { out.push(`photo ? no event with key ${p.key}`); missing++; continue; }
    const slot = `ev:${e.id}`;
    const meta = { ownerType: "CHAPTER" as const, ownerId: e.chapterId, slot, sort, alt: p.caption, caption: p.caption, credit: p.credit, license: p.license, photoDate: p.date, classification: p.cls, hidden: false };
    const have = p.file ? assets.find((a) => isFile(a.externalUrl, p.file!)) : assets.find((a) => a.kind === "PDF" && a.externalUrl === p.doc!.url);
    const same = have && have.slot === slot && have.ownerId === e.chapterId && !have.hidden && have.caption === p.caption && have.photoDate === p.date && have.classification === p.cls && have.license === p.license && have.credit === p.credit;
    // other photos on this event step aside so this one is the event's card
    const others = assets.filter((a) => a.slot === slot && a.id !== have?.id);
    if (same && !others.length) continue;
    changed++;
    out.push(`photo ${have ? "↺" : "+"} ${p.key}  ${p.cls}  ${(p.file ?? p.doc!.url).slice(0, 50)}${others.length ? `  (unlinks ${others.length})` : ""}`);
    if (!apply) continue;
    for (const o of others) await db.mediaAsset.update({ where: { id: o.id }, data: { slot: null } });
    if (have) await db.mediaAsset.update({ where: { id: have.id }, data: meta });
    else if (p.file)
      await db.mediaAsset.create({ data: { ...meta, state: "READY", kind: "IMAGE", externalUrl: commonsUrl(p.file), sourceUrl: commonsPage(p.file) } });
    else
      await db.mediaAsset.create({ data: { ...meta, state: "READY", kind: "PDF", externalUrl: p.doc!.url, sourceUrl: p.doc!.url } });
  }
  out.push(changed ? `photo ✎ ${changed} event image(s) set` : "photo = all event images up to date");
  if (missing) out.push(`photo ! ${missing} key(s) not found`);
  return out;
}
