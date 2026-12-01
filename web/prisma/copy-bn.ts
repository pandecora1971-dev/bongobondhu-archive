import type { Prisma, PrismaClient } from "@prisma/client";

/**
 * Editorial pass over the database copy (EDITORIAL_POLICY: a curated achievement archive in
 * dignified, accurate Bangla). Every change is `old → new`: it is applied only while the stored
 * text still equals `old`, so anything an admin has since edited is left alone.
 * Facts, dates, statistics, project statuses and quotations are kept; nothing is invented.
 * Run with `npm run history:link` (dry run) / `-- --apply`, or automatically in the seed.
 */

type T = [old: string, bn: string, en: string];

/** chapter description: [old Bangla, new Bangla, new English] */
export const CHAPTER_DESC: T[] = [
  ["রাষ্ট্রভাষা বাংলার দাবি, ছাত্র সংগঠন, কারাবরণ এবং নতুন রাজনৈতিক দলের সূচনা।",
   "রাষ্ট্রভাষা বাংলার দাবিতে তরুণ শেখ মুজিবের সংগ্রাম, বারবার কারাবরণ এবং আওয়ামী মুসলিম লীগের জন্ম।",
   "Young Sheikh Mujib’s struggle for Bangla as a state language, repeated imprisonment and the birth of the Awami Muslim League."],
  ["দলের সাধারণ সম্পাদক থেকে প্রাদেশিক মন্ত্রী, তারপর সংগঠনের জন্য মন্ত্রিত্ব ত্যাগ।",
   "সাধারণ সম্পাদক থেকে প্রাদেশিক মন্ত্রী; দলকে শক্তিশালী করতে মন্ত্রিত্ব ত্যাগের বিরল দৃষ্টান্ত।",
   "From general secretary to provincial minister, and the rare example of leaving office to strengthen the party."],
  ["আইয়ুব খানের সামরিক শাসনের বিরুদ্ধে রাজনীতি এবং আওয়ামী লীগের পুনর্গঠন।",
   "আইয়ুব খানের সামরিক শাসনের বিরুদ্ধে আপসহীন লড়াই এবং আওয়ামী লীগের পুনরুজ্জীবন।",
   "An uncompromising struggle against Ayub Khan’s military rule, and the revival of the Awami League."],
  ["ছয় দফা থেকে গণঅভ্যুত্থান — এই সময়েই তিনি ‘বঙ্গবন্ধু’।",
   "ছয় দফা থেকে গণঅভ্যুত্থান — এই সময়েই শেখ মুজিব হয়ে ওঠেন বাঙালির ‘বঙ্গবন্ধু’।",
   "From the Six Points to the mass uprising — the years in which Sheikh Mujib became the Bengalis’ “Bangabandhu”."],
  ["নির্বাচনী বিজয়, অসহযোগ আন্দোলন, ঐতিহাসিক ভাষণ এবং মুক্তিযুদ্ধ।",
   "নির্বাচনে নিরঙ্কুশ বিজয়, অসহযোগ আন্দোলন, ৭ মার্চের অমর ভাষণ এবং মহান মুক্তিযুদ্ধ।",
   "A landslide election victory, the non-cooperation movement, the immortal speech of 7 March and the great Liberation War."],
  ["যুদ্ধবিধ্বস্ত দেশের পুনর্গঠন, সংবিধান, কূটনীতি — এবং সংকট ও বিতর্কের বছরগুলো।",
   "যুদ্ধবিধ্বস্ত দেশকে নতুন করে গড়া, সংবিধান প্রণয়ন এবং বিশ্বমঞ্চে বাংলাদেশের অভিষেক।",
   "Rebuilding a war-torn country, framing the constitution and Bangladesh’s arrival on the world stage."],
];

/** timeline event text: [old Bangla, new Bangla, new English] */
export const EVENT_TEXT: T[] = [
  ["পূর্ব পাকিস্তান মুসলিম ছাত্রলীগ প্রতিষ্ঠায় ভূমিকা।", "পূর্ব পাকিস্তান মুসলিম ছাত্রলীগ প্রতিষ্ঠায় অগ্রণী ভূমিকা।", "A leading role in founding the East Pakistan Muslim Students’ League."],
  ["ভাষা আন্দোলনের কর্মসূচিতে গ্রেপ্তার; ১৫ মার্চ মুক্তি।", "রাষ্ট্রভাষা বাংলার দাবিতে ধর্মঘট পালনকালে গ্রেপ্তার; ১৫ মার্চ মুক্তি।", "Arrested during the strike for Bangla as a state language; released on 15 March."],
  ["ঢাকা বিশ্ববিদ্যালয়ে ভাষা আন্দোলন-সংক্রান্ত সমাবেশে সভাপতিত্ব।", "ঢাকা বিশ্ববিদ্যালয়ে ভাষা আন্দোলনের সমাবেশে সভাপতিত্ব।", "Presided over a language movement rally at Dhaka University."],
  ["ভাষার অধিকার ও বিভিন্ন রাজনৈতিক দাবিতে আন্দোলন; একাধিকবার কারাবরণ।", "ভাষার অধিকার ও জনগণের ন্যায্য দাবিতে আন্দোলনের কারণে আবারও কারাবরণ।", "Jailed again for campaigning for language rights and the people’s just demands."],
  ["ঢাকা বিশ্ববিদ্যালয়ের চতুর্থ শ্রেণির কর্মচারীদের অধিকার আন্দোলনে সমর্থন।", "ঢাকা বিশ্ববিদ্যালয়ের চতুর্থ শ্রেণির কর্মচারীদের ন্যায্য দাবির আন্দোলনে সংহতি; এ কারণে বিশ্ববিদ্যালয় থেকে বহিষ্কার।", "Stood with Dhaka University’s fourth-class employees in their just demands, and was expelled from the university for it."],
  ["আওয়ামী মুসলিম লীগের যুগ্ম সাধারণ সম্পাদক নির্বাচিত।", "নবগঠিত আওয়ামী মুসলিম লীগের যুগ্ম সাধারণ সম্পাদক নির্বাচিত; তখন তিনি কারাগারে।", "Elected joint general secretary of the newly founded Awami Muslim League while still in prison."],
  ["কারাবন্দি অবস্থায় ভাষা আন্দোলনের নেতাদের সঙ্গে যোগাযোগ ও আন্দোলনের পক্ষে ভূমিকা।", "কারাবন্দি থেকেও ভাষা আন্দোলনের নেতাদের সঙ্গে যোগাযোগ রেখে আন্দোলনকে দিকনির্দেশনা।", "Guided the language movement from prison through its leaders."],
  ["কারাগারে অনশন; রাষ্ট্রভাষা বাংলার দাবিতে রাজনৈতিক অবস্থান অব্যাহত।", "মুক্তি ও রাষ্ট্রভাষা বাংলার দাবিতে কারাগারে অনশন শুরু।", "Began a hunger strike in prison for his release and for Bangla as a state language."],

  ["যুক্তফ্রন্টের নির্বাচনী প্রচার ও সাংগঠনিক কার্যক্রমে অংশগ্রহণ।", "যুক্তফ্রন্টের নির্বাচনী প্রচারে সামনের সারিতে; নির্বাচনে মুসলিম লীগের ভরাডুবি।", "In the front line of the United Front campaign; the Muslim League is routed at the polls."],
  ["পূর্ববাংলা আইনসভার সদস্য নির্বাচিত এবং যুক্তফ্রন্ট মন্ত্রিসভায় দায়িত্ব গ্রহণ।", "পূর্ববাংলা আইনসভার সদস্য নির্বাচিত; যুক্তফ্রন্ট মন্ত্রিসভায় মন্ত্রীর দায়িত্ব গ্রহণ।", "Elected to the East Bengal legislature; sworn in as a minister in the United Front cabinet."],
  ["আওয়ামী লীগের অসাম্প্রদায়িক সাংগঠনিক রূপান্তরের সময় গুরুত্বপূর্ণ নেতৃত্ব", "দলের নাম থেকে ‘মুসলিম’ শব্দ বাদ দিয়ে আওয়ামী লীগকে অসাম্প্রদায়িক দলে রূপান্তরে অগ্রণী ভূমিকা।", "A leading role in dropping “Muslim” from the party’s name and making the Awami League a non-communal party."],
  ["পূর্ব পাকিস্তানের প্রাদেশিক মন্ত্রিসভায় দায়িত্ব পালন।", "পূর্ব পাকিস্তানের প্রাদেশিক মন্ত্রিসভায় শিল্প, বাণিজ্য ও শ্রমমন্ত্রীর দায়িত্ব গ্রহণ।", "Became Minister of Industries, Commerce and Labour in the East Pakistan provincial cabinet."],
  ["দলীয় সাংগঠনিক কাজে বেশি মনোযোগ দেওয়ার জন্য মন্ত্রিত্ব ত্যাগ।", "দলকে সুসংগঠিত করতে স্বেচ্ছায় মন্ত্রিত্ব ত্যাগ — রাজনীতিতে এক বিরল দৃষ্টান্ত।", "Resigned as minister of his own accord to build the party — a rare example in politics."],
  ["সামরিক শাসন ও রাজনৈতিক দমননীতির প্রেক্ষাপটে গ্রেপ্তার।", "আইয়ুব খানের সামরিক শাসন জারির পর গ্রেপ্তার; একাধিক মিথ্যা মামলা দায়ের।", "Arrested after Ayub Khan imposed martial law, and charged in several false cases."],

  ["সামরিক শাসনে রাজনৈতিক দমননীতি ও কারাবরণ।", "জননিরাপত্তা আইনে আবারও গ্রেপ্তার; সামরিক শাসনের দমননীতির শিকার।", "Arrested again under the Public Security Act, a target of military-rule repression."],
  ["আইয়ুব খানের সামরিক শাসনবিরোধী রাজনৈতিক কার্যক্রমে অংশগ্রহণ।", "সোহরাওয়ার্দীর নেতৃত্বে গঠিত ন্যাশনাল ডেমোক্রেটিক ফ্রন্টের (এনডিএফ) মাধ্যমে সামরিক শাসনবিরোধী আন্দোলনে সক্রিয়।", "Active in the movement against military rule through the National Democratic Front formed under Suhrawardy."],
  ["আওয়ামী লীগ পুনর্গঠনে অংশগ্রহণ এবং রাজনৈতিক প্রচার চালানো।", "নিজ বাসভবনে বৈঠকের মধ্য দিয়ে আওয়ামী লীগের পুনরুজ্জীবন; দলের সাধারণ সম্পাদক নির্বাচিত।", "Revived the Awami League at a meeting in his own home and was elected its general secretary."],

  ["ঐতিহাসিক ছয় দফা কর্মসূচি উত্থাপন।", "লাহোরে বাঙালির মুক্তির সনদ ঐতিহাসিক ছয় দফা উত্থাপন।", "Presented the historic Six Points, the Bengalis’ charter of freedom, in Lahore."],
  ["আওয়ামী লীগের সভাপতি নির্বাচিত; ছয় দফার পক্ষে দেশব্যাপী প্রচার।", "আওয়ামী লীগের সভাপতি নির্বাচিত; ছয় দফার পক্ষে দেশজুড়ে জনসংযোগ।", "Elected Awami League president; took the Six Points to the whole country."],
  ["ছয় দফা আন্দোলনের কারণে পুনরায় কারাবরণ।", "ছয় দফার প্রচারে নারায়ণগঞ্জে জনসভার পর গ্রেপ্তার; শুরু হয় দীর্ঘ কারাবাস।", "Arrested after a Six-Point rally in Narayanganj, the start of a long imprisonment."],
  ["আগরতলা ষড়যন্ত্র মামলায় অভিযুক্ত।", "আগরতলা ষড়যন্ত্র মামলায় এক নম্বর আসামি করা হয়।", "Named the first accused in the Agartala Conspiracy Case."],
  ["গণঅভ্যুত্থানের প্রেক্ষাপটে মামলা প্রত্যাহার এবং মুক্তি।", "গণঅভ্যুত্থানের মুখে সরকার মামলা প্রত্যাহারে বাধ্য হয়; নিঃশর্ত মুক্তি।", "The mass uprising forces the government to withdraw the case; released unconditionally."],
  ["জনসমাবেশে ‘বঙ্গবন্ধু’ উপাধিতে ভূষিত।", "রেসকোর্স ময়দানের গণসংবর্ধনায় ‘বঙ্গবন্ধু’ উপাধিতে ভূষিত।", "Given the title “Bangabandhu” at a mass reception at the Racecourse Ground."],
  ["পূর্ব পাকিস্তানের স্বায়ত্তশাসন ও বাঙালির রাজনৈতিক অধিকারের দাবিতে নেতৃত্ব।", "রাওয়ালপিন্ডির গোলটেবিল বৈঠকে ছয় দফা ও বাঙালির স্বায়ত্তশাসনের দাবিতে অনড় অবস্থান।", "Stood firm on the Six Points and Bengali autonomy at the Round Table Conference in Rawalpindi."],

  ["আওয়ামী লীগের নির্বাচনী কর্মসূচি ও ছয় দফার ভিত্তিতে প্রচার।", "বেতার ও টেলিভিশনে নির্বাচনী ভাষণ; ছয় দফার ভিত্তিতে আওয়ামী লীগের প্রচারণা।", "Election address on radio and television; the Awami League campaigns on the Six Points."],
  ["সাধারণ নির্বাচনে পাকিস্তানের জাতীয় পরিষদে সংখ্যাগরিষ্ঠতা অর্জনে নেতৃত্ব।", "সাধারণ নির্বাচনে আওয়ামী লীগের নিরঙ্কুশ বিজয়; জাতীয় পরিষদে পূর্ব পাকিস্তানের ১৬৯ আসনের ১৬৭টিতে জয়।", "A landslide for the Awami League: 167 of East Pakistan’s 169 National Assembly seats."],
  ["জাতীয় পরিষদের অধিবেশন স্থগিতের পর অসহযোগ আন্দোলনে নেতৃত্ব।", "জাতীয় পরিষদের অধিবেশন স্থগিত ঘোষণার প্রতিবাদে অসহযোগ আন্দোলনের ডাক।", "Called the non-cooperation movement in protest at the postponement of the Assembly."],
  ["রেসকোর্স ময়দানে ঐতিহাসিক ভাষণ প্রদান।", "রেসকোর্স ময়দানে ঐতিহাসিক ৭ মার্চের ভাষণ: “এবারের সংগ্রাম আমাদের মুক্তির সংগ্রাম, এবারের সংগ্রাম স্বাধীনতার সংগ্রাম।”", "The historic 7 March speech at the Racecourse Ground: “The struggle this time is the struggle for our emancipation, the struggle for independence.”"],
  ["পূর্ব পাকিস্তানে অসহযোগ আন্দোলন ও রাজনৈতিক নির্দেশনা।", "সর্বাত্মক অসহযোগ আন্দোলন; বঙ্গবন্ধুর নির্দেশেই চলে পূর্ব বাংলার প্রশাসন।", "Total non-cooperation: East Bengal’s administration runs on Bangabandhu’s directives."],
  ["স্বাধীনতার ঘোষণা-সংক্রান্ত ঐতিহাসিক ঘটনা; রাতে পাকিস্তানি বাহিনীর হাতে গ্রেপ্তার।", "২৬ মার্চের প্রথম প্রহরে বাংলাদেশের স্বাধীনতা ঘোষণা; এরপর পাকিস্তানি বাহিনীর হাতে গ্রেপ্তার।", "Declared the independence of Bangladesh in the first hours of 26 March, then was arrested by Pakistani forces."],
  ["পাকিস্তানে বন্দি; তাঁর অনুপস্থিতিতে মুজিবনগর সরকারের নেতৃত্বে যুদ্ধ পরিচালিত হয়।", "বঙ্গবন্ধুকে রাষ্ট্রপতি করে মুজিবনগর সরকারের শপথ; পাকিস্তানের কারাগারে বন্দি থাকা অবস্থায় তাঁর নামেই চলে মুক্তিযুদ্ধ।", "The Mujibnagar government is sworn in with Bangabandhu as President; while he is jailed in Pakistan, the Liberation War is fought in his name."],

  ["পাকিস্তানের কারাগার থেকে মুক্ত হয়ে স্বদেশ প্রত্যাবর্তন।", "পাকিস্তানের কারাগার থেকে মুক্ত হয়ে স্বাধীন স্বদেশে প্রত্যাবর্তন; বিজয় পূর্ণতা পায়।", "Freed from prison in Pakistan, he returns to an independent homeland, and victory is complete."],
  ["প্রধানমন্ত্রীর দায়িত্ব গ্রহণ।", "সংসদীয় শাসনব্যবস্থা প্রবর্তন; প্রধানমন্ত্রীর দায়িত্ব গ্রহণ।", "Introduced parliamentary government and took office as prime minister."],
  ["যুদ্ধবিধ্বস্ত দেশ পুনর্গঠন ও শরণার্থী পুনর্বাসন।", "যুদ্ধবিধ্বস্ত দেশের পুনর্গঠন এবং প্রায় এক কোটি শরণার্থীর পুনর্বাসন।", "Rebuilding the war-torn country and resettling some ten million refugees."],
  ["গণপরিষদে সংবিধান গৃহীত; ১৬ ডিসেম্বর কার্যকর।", "স্বাধীনতার এক বছরের মধ্যেই সংবিধান গণপরিষদে গৃহীত; ১৬ ডিসেম্বর থেকে কার্যকর।", "Within a year of independence the constitution is adopted; in force from 16 December."],
  ["নতুন সংবিধানের অধীনে প্রথম জাতীয় সংসদ নির্বাচন।", "নতুন সংবিধানের অধীনে প্রথম জাতীয় সংসদ নির্বাচনে আওয়ামী লীগের বিপুল বিজয়।", "A sweeping Awami League victory in the first parliamentary election under the new constitution."],
  ["বাংলাদেশ-ভারত স্থলসীমান্ত চুক্তি স্বাক্ষর।", "ইন্দিরা গান্ধীর সঙ্গে বাংলাদেশ-ভারত স্থলসীমান্ত চুক্তি স্বাক্ষর।", "Signed the Bangladesh–India Land Boundary Agreement with Indira Gandhi."],
  ["বাংলাদেশ জাতিসংঘে যোগ দেয়।", "জাতিসংঘের ১৩৬তম সদস্যরাষ্ট্র হিসেবে বাংলাদেশের অন্তর্ভুক্তি।", "Bangladesh joins the United Nations as its 136th member state."],
  ["জাতিসংঘ সাধারণ পরিষদে বাংলায় ভাষণ।", "জাতিসংঘ সাধারণ পরিষদে প্রথমবারের মতো বাংলায় ভাষণ।", "The first address in Bangla at the UN General Assembly."],
  ["চতুর্থ সংশোধনী ও বাকশাল: একদলীয় কাঠামো, সংবাদপত্রে বিধিনিষেধ।", "চতুর্থ সংশোধনী; বঙ্গবন্ধুর ‘দ্বিতীয় বিপ্লব’ কর্মসূচি ও বাকশাল গঠন।", "The Fourth Amendment; Bangabandhu’s “Second Revolution” programme and the formation of BAKSAL."],
  // owner's wording, 2026-12-01 (applied after the line above)
  ["চতুর্থ সংশোধনী; বঙ্গবন্ধুর ‘দ্বিতীয় বিপ্লব’ কর্মসূচি ও বাকশাল গঠন।", "সংবিধানের চতুর্থ সংশোধনী, বঙ্গবন্ধুর ‘দ্বিতীয় বিপ্লব’ কর্মসূচি ও জাতীয় রাজনৈতিক পুনর্গঠন।", "The Fourth Amendment to the Constitution, Bangabandhu’s “Second Revolution” programme and national political reorganisation."],
];

/** events left out of the curated timeline (removed; restore from prisma/seed-data/data.json) */
export const EVENT_REMOVE: string[] = ["দুর্ভিক্ষ ও খাদ্যসংকট; বিশেষ ক্ষমতা আইন ও জরুরি অবস্থা নিয়ে বিতর্ক।"];

/** milestone description: [title, old Bangla, new Bangla, new English] — statuses kept */
export const MILESTONE_DESC: [string, string, string, string][] = [
  ["পদ্মা বহুমুখী সেতু", "সড়ক অংশ ২০২২ সালে চালু। রেল সংযোগের ঢাকা–ভাঙ্গা অংশ ২০২৩-এ চালু; পুরো রেল প্রকল্প তখনো সম্পন্ন নয়।",
   "নিজস্ব অর্থায়নে নির্মিত স্বপ্নের পদ্মা সেতু। সড়ক অংশ ২০২২ সালে এবং রেল সংযোগের ঢাকা–ভাঙ্গা অংশ ২০২৩ সালে চালু; পুরো রেল সংযোগের কাজ তখনো চলমান ছিল।",
   "The dream Padma Bridge, built with Bangladesh’s own funds. The road deck opened in 2022 and the Dhaka–Bhanga section of the rail link in 2023; the full rail link was still under way."],
  ["মেট্রোরেল (এমআরটি লাইন-৬)", "উত্তরা–আগারগাঁও ২০২২ ও আগারগাঁও–মতিঝিল ২০২৩ সালে চালু। মতিঝিল–কমলাপুর সম্প্রসারণ চলমান ছিল।",
   "দেশের প্রথম মেট্রোরেল। উত্তরা–আগারগাঁও অংশ ২০২২ সালে এবং আগারগাঁও–মতিঝিল অংশ ২০২৩ সালে চালু; মতিঝিল–কমলাপুর সম্প্রসারণের কাজ চলমান ছিল।",
   "Bangladesh’s first metro rail. Uttara–Agargaon opened in 2022 and Agargaon–Motijheel in 2023; the Motijheel–Kamalapur extension was still under way."],
  ["কর্ণফুলী টানেল", "কর্ণফুলী নদীর তলদেশে নির্মিত সড়ক টানেল।",
   "দক্ষিণ এশিয়ায় নদীর তলদেশে নির্মিত প্রথম সড়ক টানেল; চট্টগ্রামে ‘এক নগর, দুই শহর’ গড়ার পথে বড় পদক্ষেপ।",
   "South Asia’s first road tunnel under a river, a major step towards “one city, two towns” in Chattogram."],
  ["ঢাকা এলিভেটেড এক্সপ্রেসওয়ে", "শুধু একটি অংশ চালু; বাকি অংশ নির্মাণাধীন ছিল।",
   "দেশের প্রথম এলিভেটেড এক্সপ্রেসওয়ে; বিমানবন্দর–ফার্মগেট অংশ চালু, বাকি অংশের নির্মাণকাজ চলমান ছিল।",
   "Bangladesh’s first elevated expressway; the airport–Farmgate section was open and the rest under construction."],
  ["শাহজালাল বিমানবন্দর: তৃতীয় টার্মিনাল", "২০২৩-এ সফট ওপেনিং হলেও পূর্ণ বাণিজ্যিক কার্যক্রম শুরু হয়নি।",
   "বিশ্বমানের তৃতীয় টার্মিনাল; ২০২৩ সালে সফট ওপেনিং, তবে পূর্ণ বাণিজ্যিক কার্যক্রম তখনো শুরু হয়নি।",
   "A world-class third terminal; soft opening in 2023, though full commercial operation had not yet begun."],
  ["রূপপুর পারমাণবিক বিদ্যুৎকেন্দ্র", "আগস্ট ২০২৪ পর্যন্ত বাণিজ্যিক বিদ্যুৎ উৎপাদন শুরু হয়নি।",
   "দেশের প্রথম পারমাণবিক বিদ্যুৎকেন্দ্র; নির্মাণ ও কমিশনিং চলমান, আগস্ট ২০২৪ পর্যন্ত বাণিজ্যিক উৎপাদন শুরু হয়নি।",
   "Bangladesh’s first nuclear power plant; construction and commissioning under way, with commercial generation not yet started by August 2024."],
  ["যমুনা বহুমুখী সেতু", "১৯৯৮ সালে উদ্বোধন; নির্মাণ ও অর্থায়ন আগের সরকারগুলোর সময়েও চলেছিল। পৃথক রেলসেতু ২০২৪-এ নির্মাণাধীন।",
   "নির্মাণকাজ শুরু হয় ১৯৯৪ সালে; শেখ হাসিনার প্রথম মেয়াদে, ১৯৯৮ সালে উদ্বোধন। দেশের পূর্ব ও পশ্চিমাঞ্চলকে সরাসরি যুক্ত করে। পৃথক রেলসেতু ২০২৪ সালে নির্মাণাধীন ছিল।",
   "Construction began in 1994; opened in 1998, in Sheikh Hasina’s first term, directly linking east and west. A separate rail bridge was under construction in 2024."],
  ["বাংলাদেশ স্যাটেলাইট-১", "দেশের প্রথম যোগাযোগ উপগ্রহের উৎক্ষেপণ সম্পন্ন।",
   "মহাকাশে বাংলাদেশের প্রথম যোগাযোগ উপগ্রহ; এর মধ্য দিয়ে নিজস্ব স্যাটেলাইটের মালিক ৫৭তম দেশ হয় বাংলাদেশ।",
   "Bangladesh’s first communications satellite in space, making it the 57th country with its own satellite."],
  ["পায়রা সমুদ্রবন্দর", "প্রাথমিক অবকাঠামো ও আংশিক কার্যক্রম চালু; সম্প্রসারণ চলমান। পায়রা ১,৩২০ মেগাওয়াট বিদ্যুৎকেন্দ্র চালু।",
   "দেশের তৃতীয় সমুদ্রবন্দর; প্রাথমিক অবকাঠামো ও আংশিক কার্যক্রম চালু, সম্প্রসারণ চলমান। পাশেই ১,৩২০ মেগাওয়াট পায়রা বিদ্যুৎকেন্দ্র চালু।",
   "Bangladesh’s third seaport: initial infrastructure and partial operations, expansion ongoing. The 1,320 MW Payra power plant nearby is operating."],
  ["মাতারবাড়ী গভীর সমুদ্রবন্দর", "বন্দর নির্মাণাধীন। মাতারবাড়ী ১,২০০ মেগাওয়াট বিদ্যুৎকেন্দ্র ২০২৩-এ উৎপাদন শুরু করে।",
   "দেশের প্রথম গভীর সমুদ্রবন্দর, নির্মাণাধীন। একই এলাকায় মাতারবাড়ী ১,২০০ মেগাওয়াট বিদ্যুৎকেন্দ্র ২০২৩ সালে উৎপাদন শুরু করে।",
   "Bangladesh’s first deep-sea port, under construction. The 1,200 MW Matarbari power plant in the same area began generating in 2023."],
  ["দোহাজারী–কক্সবাজার রেললাইন", "মূল কক্সবাজার অংশ ও আইকনিক রেলস্টেশন ২০২৩-এ উদ্বোধিত।",
   "প্রথমবারের মতো পর্যটন নগরী কক্সবাজার রেলপথে যুক্ত; ঝিনুকের আদলে নির্মিত আইকনিক রেলস্টেশনসহ ২০২৩ সালে উদ্বোধন।",
   "Cox’s Bazar joins the rail network for the first time; opened in 2023 with its iconic shell-shaped station."],
  ["আশ্রয়ণ প্রকল্প", "ভূমিহীন ও গৃহহীন পরিবারের আবাসন। আশ্রয়ণ-২-এ বহু বাড়ি হস্তান্তর; প্রকল্প পর্যায়ক্রমে চলমান।",
   "‘মুজিববর্ষে একজন মানুষও গৃহহীন থাকবে না’ অঙ্গীকারে ভূমিহীন ও গৃহহীন পরিবারের জন্য জমিসহ ঘর; আশ্রয়ণ-২-এ বহু ঘর হস্তান্তর, প্রকল্প পর্যায়ক্রমে চলমান।",
   "Homes with land for landless and homeless families, under the pledge that no one would be homeless in Mujib Year; many homes handed over under Ashrayan-2, with the project continuing in phases."],
  ["কমিউনিটি ক্লিনিক", "গ্রামীণ প্রাথমিক স্বাস্থ্যসেবা। ২০১৯ সালে ১৪ হাজারের বেশি ক্লিনিক সক্রিয় ছিল (WHO)।",
   "গ্রামের মানুষের দোরগোড়ায় প্রাথমিক স্বাস্থ্যসেবা; ২০১৯ সালে ১৪ হাজারের বেশি ক্লিনিক সক্রিয় ছিল (WHO)।",
   "Primary healthcare at villagers’ doorsteps; more than 14,000 clinics were active in 2019 (WHO)."],
];

/** film card: [title, field, old Bangla, new Bangla, new English] */
export const FILM_TEXT: [string, "sub" | "desc", string, string, string][] = [
  ["পদ্মা সেতু", "desc", "দক্ষিণ-পশ্চিমাঞ্চলকে রাজধানীর সঙ্গে যুক্ত করা সড়ক ও রেল সেতু।", "দক্ষিণ-পশ্চিমাঞ্চলকে রাজধানীর সঙ্গে সরাসরি যুক্ত করা সড়ক ও রেল সেতু।", "The road and rail bridge linking the south-west directly to the capital."],
  ["মেট্রোরেল", "sub", "উত্তরা – মতিঝিল · ২০২২–২৩", "উত্তরা – মতিঝিল · ২০২২–২০২৩", "Uttara – Motijheel · 2022–2023"],
  ["মেট্রোরেল", "desc", "এমআরটি লাইন-৬, দুই ধাপে চালু।", "দেশের প্রথম মেট্রোরেল, এমআরটি লাইন-৬; দুই ধাপে চালু।", "Bangladesh’s first metro, MRT Line-6, opened in two phases."],
  ["৩০০ ফিট সড়ক", "desc", "কুড়িল থেকে পূর্বাচলমুখী প্রশস্ত সড়ক করিডোর।", "কুড়িল থেকে পূর্বাচলমুখী প্রশস্ত সড়ক করিডর।", "The wide road corridor from Kuril towards Purbachal."],
  ["বাংলাদেশ স্যাটেলাইট-১", "sub", "উৎক্ষেপণ · ২০১৮", "উৎক্ষেপণ · ১২ মে ২০১৮", "Launched · 12 May 2018"],
  ["বাংলাদেশ স্যাটেলাইট-১", "desc", "দেশের প্রথম যোগাযোগ উপগ্রহ।", "মহাকাশে বাংলাদেশের প্রথম যোগাযোগ উপগ্রহ।", "Bangladesh’s first communications satellite in space."],
  ["কর্ণফুলী টানেল", "desc", "কর্ণফুলী নদীর তলদেশে সড়ক টানেল।", "দক্ষিণ এশিয়ায় নদীর তলদেশে নির্মিত প্রথম সড়ক টানেল।", "South Asia’s first road tunnel under a river."],
  ["কক্সবাজার রেল", "sub", "চালু · ২০২৩", "উদ্বোধন · ১১ নভেম্বর ২০২৩", "Opened · 11 November 2023"],
  ["কক্সবাজার রেল", "desc", "দোহাজারী–কক্সবাজার রেললাইন ও আইকনিক স্টেশন।", "দোহাজারী–কক্সবাজার রেলপথ ও ঝিনুকের আদলে নির্মিত আইকনিক স্টেশন।", "The Dohazari–Cox’s Bazar line and its iconic shell-shaped station."],
  ["ঢাকা এলিভেটেড এক্সপ্রেসওয়ে", "sub", "প্রথম অংশ চালু · ২০২৩", "প্রথম অংশ চালু · ২ সেপ্টেম্বর ২০২৩", "First section opened · 2 September 2023"],
  ["ঢাকা এলিভেটেড এক্সপ্রেসওয়ে", "desc", "বিমানবন্দর থেকে ফার্মগেটমুখী উড়াল সড়ক।", "বিমানবন্দর থেকে ফার্মগেটমুখী, দেশের প্রথম এলিভেটেড এক্সপ্রেসওয়ে।", "Bangladesh’s first elevated expressway, from the airport towards Farmgate."],
  ["রূপপুর পারমাণবিক বিদ্যুৎকেন্দ্র", "desc", "দুই ইউনিটের পারমাণবিক বিদ্যুৎকেন্দ্র।", "দুই ইউনিটের, দেশের প্রথম পারমাণবিক বিদ্যুৎকেন্দ্র।", "Bangladesh’s first nuclear power plant, with two units."],
];

/** key-years card: [title, old Bangla description, new Bangla, new English] */
export const YEAR_TEXT: [string, string, string, string][] = [
  ["গঙ্গা পানি বণ্টন চুক্তি", "১২ ডিসেম্বর ১৯৯৬: ভারতের সঙ্গে ৩০ বছর মেয়াদি চুক্তি।", "১২ ডিসেম্বর ১৯৯৬: ভারতের সঙ্গে ৩০ বছর মেয়াদি ঐতিহাসিক গঙ্গা চুক্তি।", "12 December 1996: The historic 30-year Ganges treaty with India."],
  ["পার্বত্য চট্টগ্রাম শান্তিচুক্তি", "২ ডিসেম্বর ১৯৯৭: চুক্তি স্বাক্ষরিত; সব ধারা পূর্ণ বাস্তবায়িত হয়নি।", "২ ডিসেম্বর ১৯৯৭: দুই দশকের সংঘাতের অবসানে চুক্তি স্বাক্ষর; সব ধারা এখনো পূর্ণ বাস্তবায়িত হয়নি।", "2 December 1997: Signed to end two decades of conflict; not every clause has yet been fully implemented."],
  ["যমুনা সেতু ও কমিউনিটি ক্লিনিক", "২৩ জুন ১৯৯৮: সেতু উদ্বোধন; গ্রামীণ স্বাস্থ্যসেবা কর্মসূচির শুরু।", "২৩ জুন ১৯৯৮: যমুনা সেতুর উদ্বোধন; গ্রামীণ স্বাস্থ্যসেবায় কমিউনিটি ক্লিনিক কর্মসূচির সূচনা।", "23 June 1998: The Jamuna Bridge opens; the community clinic programme for rural healthcare begins."],
  ["আন্তর্জাতিক মাতৃভাষা দিবস", "১৭ নভেম্বর ১৯৯৯: ২১ ফেব্রুয়ারির UNESCO স্বীকৃতি।", "১৭ নভেম্বর ১৯৯৯: একুশে ফেব্রুয়ারি পায় আন্তর্জাতিক মাতৃভাষা দিবসের UNESCO স্বীকৃতি।", "17 November 1999: UNESCO recognises 21 February as International Mother Language Day."],
  ["ইউনিয়ন ডিজিটাল সেন্টার", "১১ নভেম্বর ২০১০: ৪,৫০১ ইউনিয়নে চালু।", "১১ নভেম্বর ২০১০: ৪,৫০১ ইউনিয়নে একযোগে চালু; গ্রামের মানুষের দোরগোড়ায় ডিজিটাল সেবা।", "11 November 2010: Launched at once in 4,501 unions, bringing digital services to villagers’ doorsteps."],
  ["মিয়ানমারের সঙ্গে সমুদ্রসীমা", "১৪ মার্চ ২০১২: আন্তর্জাতিক ট্রাইব্যুনালের রায়।", "১৪ মার্চ ২০১২: আন্তর্জাতিক ট্রাইব্যুনালের রায়ে বঙ্গোপসাগরে বাংলাদেশের ন্যায্য অধিকার প্রতিষ্ঠিত।", "14 March 2012: An international tribunal’s judgment secures Bangladesh’s rightful share of the Bay of Bengal."],
  ["স্থলসীমান্ত চুক্তি বাস্তবায়ন", "৩১ জুলাই ২০১৫: ভারতের সঙ্গে ছিটমহল বিনিময়।", "৩১ জুলাই ২০১৫: ভারতের সঙ্গে ছিটমহল বিনিময়; প্রায় সাত দশকের সমস্যার সমাধান।", "31 July 2015: Enclaves exchanged with India, resolving a problem nearly seven decades old."],
  ["রোহিঙ্গাদের আশ্রয়", "২৫ আগস্ট ২০১৭: বাস্তুচ্যুত মানুষের আশ্রয় ও মানবিক সহায়তা।", "২৫ আগস্ট ২০১৭: মিয়ানমার থেকে বাস্তুচ্যুত রোহিঙ্গাদের মানবিক আশ্রয় ও সহায়তা।", "25 August 2017: Humanitarian shelter and aid for Rohingya displaced from Myanmar."],
  ["বাংলাদেশ স্যাটেলাইট-১", "১২ মে ২০১৮: প্রথম যোগাযোগ উপগ্রহ উৎক্ষেপণ।", "১২ মে ২০১৮: মহাকাশে দেশের প্রথম যোগাযোগ উপগ্রহ।", "12 May 2018: Bangladesh’s first communications satellite goes into space."],
  ["পদ্মা সেতু ও মেট্রোরেল", "২৫ জুন ও ২৮ ডিসেম্বর ২০২২: সেতুর সড়ক অংশ ও মেট্রোর প্রথম ধাপ চালু।", "২৫ জুন ও ২৮ ডিসেম্বর ২০২২: নিজস্ব অর্থায়নে নির্মিত পদ্মা সেতুর সড়ক অংশ এবং দেশের প্রথম মেট্রোরেল চালু।", "25 June and 28 December 2022: The self-funded Padma Bridge road deck and Bangladesh’s first metro rail open."],
  ["টানেল ও কক্সবাজার রেল", "২৮ অক্টোবর ও ১১ নভেম্বর ২০২৩: কর্ণফুলী টানেল ও দোহাজারী–কক্সবাজার রেললাইন।", "২৮ অক্টোবর ও ১১ নভেম্বর ২০২৩: কর্ণফুলী টানেল এবং দোহাজারী–কক্সবাজার রেলপথের উদ্বোধন।", "28 October and 11 November 2023: The Karnaphuli Tunnel and the Dohazari–Cox’s Bazar railway open."],
  ["৫ আগস্ট", "জুলাই–আগস্ট আন্দোলনের পর ক্ষমতা ছাড়ার ঘটনা।", "সহিংস আন্দোলনের মধ্য দিয়ে নির্বাচিত সরকারের পতন।", "An elected government brought down amid violent unrest."],
];

/** small edits inside blocks: [block key, old Bangla, new Bangla, old English, new English] */
export const BLOCK_TEXT: [string, string, string, string | null, string | null][] = [
  ["slides", "১০ জানুয়ারি ১৯৭২, স্বদেশ প্রত্যাবর্তন", "১০ জানুয়ারি ১৯৭২, বঙ্গবন্ধুর স্বদেশ প্রত্যাবর্তন", "10 January 1972, the homecoming", "10 January 1972, Bangabandhu’s homecoming"],
  ["slides", "ঢাকা, আজকের রাজধানী", "ঢাকা, বদলে যাওয়া রাজধানী", "Dhaka, the capital today", "Dhaka, a transformed capital"],
  ["domains", "১৯৪৮–১৯৭৫: আন্দোলন, ভাষণ, দলিল ও রাষ্ট্রগঠন।", "১৯৪৮–১৯৭৫: বঙ্গবন্ধুর সংগ্রাম, ঐতিহাসিক ভাষণ, দলিল ও রাষ্ট্রগঠন।", "1948–1975: movements, speeches, documents and state-building.", "1948–1975: Bangabandhu’s struggle, historic speeches, documents and state-building."],
  ["domains", "উন্নয়ন ও শাসন", "উন্নয়ন ও অর্জন", "Development & Governance", "Development & Achievements"],
  ["domains", "১৯৯৬–২০০১ ও ২০০৯–২০২৪: প্রকল্প, নীতি ও বাস্তবায়নের অবস্থা।", "১৯৯৬–২০০১ ও ২০০৯–২০২৪: মেগা প্রকল্প, জনকল্যাণমূলক নীতি ও বাস্তবায়নের অবস্থা।", "1996–2001 and 2009–2024: projects, policy and implementation status.", "1996–2001 and 2009–2024: mega projects, public-welfare policy and implementation status."],
  ["domains", "নিরাপদ রিপোর্টিং, প্রমাণ সংরক্ষণ ও যাচাই করা রেকর্ড।", "নিরাপদ রিপোর্টিং, প্রমাণ সংরক্ষণ ও যাচাইকৃত রেকর্ড।", null, null],
  ["stops", "এই গ্রামেই শেখ মুজিবুর রহমানের জন্ম ও বেড়ে ওঠা; এখানেই তাঁর সমাধি।", "এই গ্রামেই জাতির পিতা বঙ্গবন্ধু শেখ মুজিবুর রহমানের জন্ম ও বেড়ে ওঠা; এখানেই তিনি চিরনিদ্রায় শায়িত।", "The village where Sheikh Mujibur Rahman was born and raised, and where he is buried.", "The village where the Father of the Nation, Bangabandhu Sheikh Mujibur Rahman, was born and raised, and where he rests."],
  ["stops", "ঢাকা বিশ্ববিদ্যালয় এলাকায় রাষ্ট্রভাষা বাংলার দাবিতে আন্দোলন; আজকের শহীদ মিনার।", "ঢাকা বিশ্ববিদ্যালয় এলাকায় রাষ্ট্রভাষা বাংলার দাবিতে আন্দোলন; আজকের কেন্দ্রীয় শহীদ মিনার।", "Protests around Dhaka University for Bangla as a state language; today’s Shaheed Minar.", "Protests around Dhaka University for Bangla as a state language; today’s Central Shaheed Minar."],
  ["stops", "স্বাধীনতার ঘোষণা এখান থেকে বেতারে প্রচারিত হয়।", "বঙ্গবন্ধুর পক্ষে স্বাধীনতার ঘোষণা এখান থেকে বেতারে প্রচারিত হয়।", "The declaration of independence was broadcast by radio from here.", "The declaration of independence was broadcast by radio from here on Bangabandhu’s behalf."],
  ["stops", "বাংলাদেশের প্রথম সরকারের শপথ; তাঁর অনুপস্থিতিতে এই সরকারই যুদ্ধ পরিচালনা করে।", "বঙ্গবন্ধুকে রাষ্ট্রপতি করে বাংলাদেশের প্রথম সরকারের শপথ; তাঁর অনুপস্থিতিতে এই সরকারই মুক্তিযুদ্ধ পরিচালনা করে।", "The first government of Bangladesh is sworn in and leads the war in his absence.", "Bangladesh’s first government is sworn in with Bangabandhu as President, and leads the Liberation War in his absence."],
  ["stops", "পাকিস্তানের কারাগার থেকে মুক্ত হয়ে স্বাধীন দেশে ফিরে আসা।", "পাকিস্তানের কারাগার থেকে মুক্ত হয়ে স্বাধীন স্বদেশের মাটিতে প্রত্যাবর্তন।", null, null],
  ["a24", "সরকারি চাকরিতে কোটা সংস্কারের দাবিতে আন্দোলন শুরু হয়। পরে তা সহিংস রূপ নেয় এবং বহু মানুষ নিহত হন।", "সরকারি চাকরিতে কোটা সংস্কারের দাবিতে ছাত্র আন্দোলন শুরু হয়। একপর্যায়ে তা সহিংস রূপ নেয়; বহু মানুষ নিহত হন।", "Protests begin over quotas in government jobs. They later turn violent and many people are killed.", "A student movement begins over quotas in government jobs. It turns violent and many people are killed."],
  ["a24", "গণভবনে জনতা ঢুকে পড়ে। ধানমন্ডি ৩২-এর বঙ্গবন্ধু স্মৃতি জাদুঘরে আগুন দেওয়া হয়, বিভিন্ন স্থানে ভাস্কর্য ভাঙচুর হয়।", "গণভবনে জনতা ঢুকে পড়ে। জাতির পিতার স্মৃতিবিজড়িত ধানমন্ডি ৩২-এর বঙ্গবন্ধু স্মৃতি জাদুঘরে অগ্নিসংযোগ করা হয়; দেশজুড়ে বঙ্গবন্ধুর ভাস্কর্য ভাঙচুর হয়।", "Crowds enter Ganabhaban. The Bangabandhu Memorial Museum on Road 32 is set on fire and statues are vandalised.", "Crowds enter Ganabhaban. The Bangabandhu Memorial Museum on Road 32, home of the Father of the Nation, is set on fire, and statues of Bangabandhu are vandalised across the country."],
  ["a24", "জাতীয় সংসদ বিলুপ্ত ঘোষণা করা হয়।", "রাষ্ট্রপতি জাতীয় সংসদ ভেঙে দেন।", "Parliament is dissolved.", "The President dissolves Parliament."],
  ["a24", "ধানমন্ডি ৩২ নম্বরের বাড়িটি ভেঙে ফেলা হয়।", "ইতিহাসের সাক্ষী ধানমন্ডি ৩২ নম্বরের বাড়িটি গুঁড়িয়ে দেওয়া হয়।", "The house on Road 32, Dhanmondi is demolished.", "The house on Road 32, Dhanmondi, a witness to history, is demolished."],
];

/** index categories left out of the curated achievement archive (restore from prisma/seed-data/data.json) */
export const INDEX_REMOVE_CATS: string[] = ["শাসন ও জবাবদিহি"];

type Json = Prisma.InputJsonValue;

/** replace exact strings anywhere inside a JSON value; returns how many were replaced */
function swap(v: unknown, from: string, to: string): [unknown, number] {
  if (typeof v === "string") return v === from ? [to, 1] : [v, 0];
  if (Array.isArray(v)) {
    let n = 0;
    const out = v.map((x) => { const [y, k] = swap(x, from, to); n += k; return y; });
    return [out, n];
  }
  if (v && typeof v === "object") {
    let n = 0;
    const out = Object.fromEntries(Object.entries(v).map(([k, x]) => { const [y, c] = swap(x, from, to); n += c; return [k, y]; }));
    return [out, n];
  }
  return [v, 0];
}

export async function applyCopy(db: PrismaClient, apply: boolean) {
  const out: string[] = [];
  const short = (s: string) => (s.length > 48 ? s.slice(0, 48) + "…" : s);

  for (const [old, bn, en] of CHAPTER_DESC) {
    const c = await db.historyChapter.findFirst({ where: { OR: [{ descBn: old }, { descBn: bn }] } });
    if (!c) out.push(`chap  - kept/not found  ${short(old)}`);
    else if (c.descBn === bn) out.push(`chap  = already`);
    else { out.push(`chap  ✎ ${short(bn)}`); if (apply) await db.historyChapter.update({ where: { id: c.id }, data: { descBn: bn, descEn: en } }); }
  }

  for (const [old, bn, en] of EVENT_TEXT) {
    const e = await db.timelineEvent.findFirst({ where: { OR: [{ textBn: old }, { textBn: bn }] } });
    if (!e) out.push(`event - kept/not found  ${short(old)}`);
    else if (e.textBn === bn) out.push(`event = already`);
    else { out.push(`event ✎ ${short(bn)}`); if (apply) await db.timelineEvent.update({ where: { id: e.id }, data: { textBn: bn, textEn: en } }); }
  }
  for (const t of EVENT_REMOVE) {
    const e = await db.timelineEvent.findFirst({ where: { textBn: t } });
    if (!e) out.push(`event = removed already`);
    else { out.push(`event ⊘ ${short(t)}`); if (apply) await db.timelineEvent.delete({ where: { id: e.id } }); }
  }

  for (const [title, old, bn, en] of MILESTONE_DESC) {
    const m = await db.milestone.findFirst({ where: { titleBn: title } });
    if (!m) out.push(`road  ? not found  ${title}`);
    else if (m.descBn === bn) out.push(`road  = already`);
    else if (m.descBn !== old) out.push(`road  - kept (edited)  ${title}`);
    else { out.push(`road  ✎ ${title}`); if (apply) await db.milestone.update({ where: { id: m.id }, data: { descBn: bn, descEn: en } }); }
  }

  for (const [title, field, old, bn, en] of FILM_TEXT) {
    const f = await db.film.findFirst({ where: { titleBn: title } });
    const cur = f ? (field === "sub" ? f.subBn : f.descBn) : null;
    if (!f) out.push(`film  ? not found  ${title}`);
    else if (cur === bn) out.push(`film  = already`);
    else if (cur !== old) out.push(`film  - kept (edited)  ${title}`);
    else {
      out.push(`film  ✎ ${title} (${field})`);
      if (apply) await db.film.update({ where: { id: f.id }, data: field === "sub" ? { subBn: bn, subEn: en } : { descBn: bn, descEn: en } });
    }
  }

  const yrs = await db.contentBlock.findUnique({ where: { key: "years" } });
  if (yrs) {
    const rows = structuredClone(yrs.data) as string[][];
    let n = 0;
    for (const [title, old, bn, en] of YEAR_TEXT) {
      const r = rows.find((x) => x[1] === title);
      if (!r) out.push(`year  ? not found  ${title}`);
      else if (r[3] === bn) out.push(`year  = already`);
      else if (r[3] !== old) out.push(`year  - kept (edited)  ${title}`);
      else { out.push(`year  ✎ ${title}`); r[3] = bn; r[4] = en; n++; }
    }
    if (apply && n) await db.contentBlock.update({ where: { key: "years" }, data: { data: rows as Json } });
  }

  const keys = [...new Set(BLOCK_TEXT.map((b) => b[0]))];
  for (const key of keys) {
    const b = await db.contentBlock.findUnique({ where: { key } });
    if (!b) continue;
    let data: unknown = b.data;
    let n = 0;
    for (const [k, oldBn, bn, oldEn, en] of BLOCK_TEXT) {
      if (k !== key) continue;
      const [d1, c1] = swap(data, oldBn, bn);
      data = d1;
      if (c1) { out.push(`${key.padEnd(5)} ✎ ${short(bn)}`); n += c1; } else out.push(`${key.padEnd(5)} = already/kept`);
      if (oldEn && en) { const [d2, c2] = swap(data, oldEn, en); data = d2; n += c2; }
    }
    if (apply && n) await db.contentBlock.update({ where: { key }, data: { data: data as Json } });
  }

  const idx = await db.contentBlock.findUnique({ where: { key: "index" } });
  if (idx) {
    const cats = idx.data as { bn: string }[];
    const keep = cats.filter((c) => !INDEX_REMOVE_CATS.includes(c.bn));
    if (keep.length === cats.length) out.push(`index = category removed already`);
    else {
      out.push(`index ⊘ category: ${INDEX_REMOVE_CATS.join(", ")}`);
      if (apply) await db.contentBlock.update({ where: { key: "index" }, data: { data: keep as unknown as Json } });
    }
  }
  return out;
}

/** chapter title + description replacements (owner's revision 2026-12-01): [old title, new title Bn, new title En, new desc Bn, new desc En] */
export const CHAPTER_RENAME: [string, string, string, string, string][] = [
  ["সংবিধান ও রাষ্ট্রগঠন", "স্বাধীন বাংলাদেশের পুনর্গঠন ও রাষ্ট্র নির্মাণ", "Rebuilding independent Bangladesh and building the state",
   "যুদ্ধবিধ্বস্ত বাংলাদেশের পুনর্গঠন, সংবিধান প্রণয়ন, রাষ্ট্রীয় প্রতিষ্ঠান গঠন এবং আন্তর্জাতিক পরিমণ্ডলে স্বাধীন বাংলাদেশের অবস্থান প্রতিষ্ঠা।",
   "Rebuilding war-torn Bangladesh, framing the constitution, founding the institutions of state and establishing independent Bangladesh’s place in the world."],
];

/** term labels (owner's revision): calendar-year labels; exact oath dates are in src/lib/dev-timeline.ts */
export const TERM_LABELS: [string, string, string, string][] = [
  ["১৯৯৬ – ২০০১", "১৯৯৬–২০০১", "1996 – 2001", "1996–2001"],
  ["২০০৯ – ২০১৪", "২০০৯–২০১৩", "2009 – 2014", "2009–2013"],
  ["২০১৪ – ২০১৯", "২০১৪–২০১৮", "2014 – 2019", "2014–2018"],
  ["২০১৯ – ২০২৪", "২০১৯–২০২৩", "2019 – 2024", "2019–2023"],
  ["পঞ্চম মেয়াদ: জানুয়ারি – ৫ আগস্ট ২০২৪", "পঞ্চম মেয়াদ", "Fifth term: January – 5 August 2024", "Fifth term"],
];

export async function applyRevision2(db: PrismaClient, apply: boolean) {
  const out: string[] = [];
  for (const [old, tBn, tEn, dBn, dEn] of CHAPTER_RENAME) {
    const c = await db.historyChapter.findFirst({ where: { OR: [{ titleBn: old }, { titleBn: tBn }] } });
    if (!c) out.push(`chap  ? not found ${old}`);
    else if (c.titleBn === tBn && c.descBn === dBn) out.push("chap  = already");
    else { out.push(`chap  ✎ ${old} → ${tBn}`); if (apply) await db.historyChapter.update({ where: { id: c.id }, data: { titleBn: tBn, titleEn: tEn, descBn: dBn, descEn: dEn } }); }
  }
  const b = await db.contentBlock.findUnique({ where: { key: "terms" } });
  if (b) {
    let data: unknown = b.data, n = 0;
    for (const [oBn, nBn, oEn, nEn] of TERM_LABELS) {
      for (const [o, nw] of [[oBn, nBn], [oEn, nEn]]) { const [d, c] = swap(data, o, nw); data = d; n += c; }
    }
    out.push(n ? `terms ✎ ${n} label(s)` : "terms = already");
    if (apply && n) await db.contentBlock.update({ where: { key: "terms" }, data: { data: data as Json } });
  }
  return out;
}
