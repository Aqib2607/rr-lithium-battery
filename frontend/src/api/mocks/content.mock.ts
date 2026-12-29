// TEMPORARY MOCK CONTENT — Replace with Laravel 12 CMS endpoints in Stage 6 (Step A6).

export interface SolutionItem {
  id: string;
  num: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  highlightsEn: string[];
  highlightsBn: string[];
  imageUrl: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  capacityLabel: string;
  batteryLabel: string;
  districtEn: string;
  districtBn: string;
  imageUrl: string;
  isDemo: true;
}

export interface ReelItem {
  id: number;
  titleEn: string;
  titleBn: string;
  categoryEn: string;
  categoryBn: string;
  durationLabel: string;
  thumbnailUrl: string;
  facebookReelUrl: string;
  isDemo: true;
}

export interface TestimonialItem {
  id: number;
  featured: boolean;
  authorEn: string;
  authorBn: string;
  roleEn: string;
  roleBn: string;
  districtEn: string;
  districtBn: string;
  quoteEn: string;
  quoteBn: string;
  consentFlag: "pending_owner_consent";
  isDemo: true;
}

export interface FaqItem {
  id: number;
  categoryEn: string;
  categoryBn: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
}

export const MOCK_SOLUTIONS: SolutionItem[] = [
  {
    id: "on-grid",
    num: "01",
    slug: "on-grid-net-metering-2025",
    titleEn: "On-Grid + Net Metering 2025",
    titleBn: "অন-গ্রিড + নেট মিটারিং ২০২৫",
    summaryEn:
      "Grid-tied rooftop solar designed to offset daytime commercial or three-phase residential bills and export surplus units under Bangladesh Net Metering Guidelines 2025.",
    summaryBn:
      "দিনের বেলার বিদ্যুৎ বিল কমানো এবং বাংলাদেশ নেট মিটারিং গাইডলাইন ২০২৫ অনুযায়ী অতিরিক্ত বিদ্যুৎ গ্রিডে রপ্তানির উপযোগী সিস্টেম।",
    highlightsEn: [
      "Solis / Deye export-capable string inverters",
      "Bi-directional meter application checklist support",
      "Zero battery maintenance — lowest payback horizon",
    ],
    highlightsBn: [
      "Solis / Deye এক্সপোর্ট-সাপোর্টেড ইনভার্টার",
      "বাই-ডাইরেকশনাল মিটার আবেদন চেকলিস্ট সহায়তা",
      "ব্যাটারি রক্ষণাবেক্ষণ ছাড়াই দ্রুত খরচ সাশ্রয়",
    ],
    imageUrl: "/images/solar-home.webp",
  },
  {
    id: "hybrid",
    num: "02",
    slug: "hybrid-solar-lifepo4",
    titleEn: "Hybrid Solar + LiFePO4",
    titleBn: "হাইব্রিড সোলার + LiFePO4",
    summaryEn:
      "Seamless solar generation, smart grid prioritization, and fast-charging 51.2V LiFePO4 backup that switches in milliseconds during Khulna outage windows.",
    summaryBn:
      "সোলার উৎপাদন, স্মার্ট গ্রিড প্রায়োরিটি এবং লোডশেডিংয়ের মুহূর্তে মিলিসেকেন্ডে নিরবচ্ছিন্ন 51.2V LiFePO4 ব্যাকআপ।",
    highlightsEn: [
      "Closed-loop CAN/RS485 BMS protection",
      "Handles fans, fridge, router & inverter AC loads",
      "Expandable modular battery capacity",
    ],
    highlightsBn: [
      "ক্লোজড-লুপ CAN/RS485 বিএমএস সুরক্ষা",
      "ফ্যান, ফ্রিজ, রাউটার ও ইনভার্টার এসি চালানোর সক্ষমতা",
      "ভবিষ্যতে সহজেই ব্যাটারি ক্ষমতা বাড়ানোর সুযোগ",
    ],
    imageUrl: "/images/battery-storage.webp",
  },
  {
    id: "off-grid",
    num: "03",
    slug: "off-grid-solar-backup",
    titleEn: "Off-Grid & Remote Power",
    titleBn: "অফ-গ্রিড ও প্রত্যন্ত বিদ্যুৎ",
    summaryEn:
      "Independent solar + lithium storage tailored for coastal aquaculture farms, agricultural pumps, and sites outside stable feeder coverage across Satkhira and Bagerhat.",
    summaryBn:
      "উপকূলীয় মৎস্য খামার, কৃষি পাম্প ও গ্রিড-বহির্ভূত এলাকার জন্য স্বতন্ত্র সোলার ও লিথিয়াম স্টোরেজ।",
    highlightsEn: [
      "Heavy-duty surge headroom for inductive loads",
      "Weather-sealed DC combiners & lightning SPD",
      "Calculated autonomy days for cloudy monsoon",
    ],
    highlightsBn: [
      "ইনডাক্টিভ লোডের জন্য অতিরিক্ত সার্জ হেডরুম",
      "আবহাওয়া-সুরক্ষিত DC কম্বাইনার ও SPD",
      "বর্ষা মৌসুমের জন্য ব্যাকআপ হিসাব",
    ],
    imageUrl: "/images/solar-service.webp",
  },
  {
    id: "supply-support",
    num: "04",
    slug: "lifepo4-supply-and-maintenance",
    titleEn: "LiFePO4 Supply & Support",
    titleBn: "LiFePO4 সরবরাহ ও সাপোর্ট",
    summaryEn:
      "Direct battery bank upgrades for existing IPS/hybrid owners, BMS cable pinout diagnostics, and preventive rooftop health checks across 6 districts.",
    summaryBn:
      "বিদ্যমান আইপিএস/হাইব্রিড ব্যবহারকারীদের জন্য লিথিয়াম আপগ্রেড, বিএমএস কেবল ডায়াগনস্টিক ও ছাদের সিস্টেম পরিদর্শন।",
    highlightsEn: [
      "Replace short-lived lead-acid banks cleanly",
      "Verified pinout & charge-curve configuration",
      "Khulna-based WhatsApp engineering desk",
    ],
    highlightsBn: [
      "পুরোনো অ্যাসিড ব্যাটারির বদলে সহজ আপগ্রেড",
      "সঠিক বিএমএস পিনআউট ও চার্জিং কার্ভ সেটিং",
      "খুলনা-ভিত্তিক সরাসরি প্রকৌশলী সহায়তা",
    ],
    imageUrl: "/images/battery-storage.webp",
  },
];

export const MOCK_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: "demo-shonadanga-hybrid-5kw",
    titleEn: "[DEMO] Shonadanga Residential 5kW Hybrid + 5.12 kWh Bank",
    titleBn: "[DEMO] সোনাডাঙ্গা আবাসিক 5kW হাইব্রিড + ৫.১২ kWh স্টোরেজ",
    summaryEn:
      "Sample showcase layout illustrating rooftop PV + wall-mounted LiFePO4 enclosure for evening outage resilience. Confirm real completed sites with owner.",
    summaryBn:
      "বাসাবাড়ির ছাদে সোলার ও ওয়াল-মাউন্টেড LiFePO4 স্টোরেজের নমুনা প্রদর্শনী। প্রকৃত প্রজেক্টের ছবি মালিক দ্বারা যুক্ত হবে।",
    capacityLabel: "5 kW Hybrid [DEMO]",
    batteryLabel: "5.12 kWh LiFePO4 [DEMO]",
    districtEn: "Khulna",
    districtBn: "খুলনা",
    imageUrl: "/images/solar-home.webp",
    isDemo: true,
  },
  {
    id: 2,
    slug: "demo-jashore-office-10kwh",
    titleEn: "[DEMO] Commercial Backup 10.24 kWh Wall Rack",
    titleBn: "[DEMO] বাণিজ্যিক অফিস ১০.২৪ kWh ব্যাকআপ সিস্টেম",
    summaryEn:
      "Sample dual-cabinet LiFePO4 storage setup supporting workstations, network gear, and inverter cooling.",
    summaryBn: "অফিস ওয়ার্কস্টেশন, নেটওয়ার্ক ও ইনভার্টার এসির জন্য ডুয়াল-ক্যাবিনেট LiFePO4 ব্যাকআপ নমুনা।",
    capacityLabel: "8 kW Hybrid [DEMO]",
    batteryLabel: "10.24 kWh [DEMO]",
    districtEn: "Jashore",
    districtBn: "যশোর",
    imageUrl: "/images/battery-storage.webp",
    isDemo: true,
  },
  {
    id: 3,
    slug: "demo-bagerhat-ongrid-commission",
    titleEn: "[DEMO] Inverter Commissioning & DC Protection Upgrade",
    titleBn: "[DEMO] ইনভার্টার কমিশনিং ও DC সুরক্ষা আপগ্রেড",
    summaryEn:
      "Sample commissioning checklist workflow: DC surge arrestor, earthing continuity, and BMS protocol verification.",
    summaryBn: "কমিশনিং চেকলিস্ট নমুনা: DC সার্জ প্রোটেকশন, আর্থিং ও বিএমএস প্রোটোকল যাচাই।",
    capacityLabel: "10 kW On-Grid [DEMO]",
    batteryLabel: "Grid-Tied [DEMO]",
    districtEn: "Bagerhat",
    districtBn: "বাগেরহাট",
    imageUrl: "/images/solar-service.webp",
    isDemo: true,
  },
];

export const MOCK_REELS: ReelItem[] = [
  {
    id: 1,
    titleEn: "[DEMO] Unboxing 51.2V 100Ah LiFePO4 BMS Terminal",
    titleBn: "[DEMO] 51.2V 100Ah LiFePO4 বিএমএস টার্মিনাল প্রিভিউ",
    categoryEn: "Battery Tech",
    categoryBn: "ব্যাটারি টেক",
    durationLabel: "0:48",
    thumbnailUrl: "/images/battery-storage.webp",
    facebookReelUrl: "https://www.facebook.com/",
    isDemo: true,
  },
  {
    id: 2,
    titleEn: "[DEMO] Deye + LVTopSun CAN Cable Pinout Check",
    titleBn: "[DEMO] Deye + LVTopSun CAN কেবল পিনআউট পরীক্ষা",
    categoryEn: "Commissioning",
    categoryBn: "কমিশনিং",
    durationLabel: "1:05",
    thumbnailUrl: "/images/solar-service.webp",
    facebookReelUrl: "https://www.facebook.com/",
    isDemo: true,
  },
  {
    id: 3,
    titleEn: "[DEMO] Rooftop PV Mounting & Earthing Walkthrough",
    titleBn: "[DEMO] ছাদে সোলার মাউন্টিং ও আর্থিং গাইড",
    categoryEn: "Installation",
    categoryBn: "ইনস্টলেশন",
    durationLabel: "0:55",
    thumbnailUrl: "/images/solar-home.webp",
    facebookReelUrl: "https://www.facebook.com/",
    isDemo: true,
  },
  {
    id: 4,
    titleEn: "[DEMO] Why 85% DoD Matters During Summer Load-Shedding",
    titleBn: "[DEMO] গরমের লোডশেডিংয়ে কেন ৮৫% DoD গুরুত্বপূর্ণ",
    categoryEn: "Buyer Guide",
    categoryBn: "ক্রেতা গাইড",
    durationLabel: "0:42",
    thumbnailUrl: "/images/battery-storage.webp",
    facebookReelUrl: "https://www.facebook.com/",
    isDemo: true,
  },
];

// Strictly 3 review slots per verified_business_constants.review_slots = 3, tagged [DEMO] pending consent
export const MOCK_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    featured: true,
    authorEn: "[DEMO Slot #1] Khulna Homeowner",
    authorBn: "[ডেমো স্লট #১] খুলনা আবাসিক ক্রেতা",
    roleEn: "5kW Hybrid System Buyer",
    roleBn: "৫kW হাইব্রিড সিস্টেম ক্রেতা",
    districtEn: "Khulna",
    districtBn: "খুলনা",
    quoteEn:
      "[DEMO PLACEHOLDER — Replace with verified Facebook review #1 after owner consent] Clear load sizing breakdown before purchase and neat wall-mounted lithium installation.",
    quoteBn:
      "[ডেমো নমুনা — মালিকের সম্মতিসহ যাচাইকৃত রিভিউ #১ বসবে] কেনার আগে পরিষ্কার লোড হিসাব ও পরিপাটি ওয়াল-মাউন্টেড লিথিয়াম সেটআপ।",
    consentFlag: "pending_owner_consent",
    isDemo: true,
  },
  {
    id: 2,
    featured: false,
    authorEn: "[DEMO Slot #2] Jashore Commercial Buyer",
    authorBn: "[ডেমো স্লট #২] যশোর বাণিজ্যিক ক্রেতা",
    roleEn: "LiFePO4 Backup Upgrade",
    roleBn: "LiFePO4 ব্যাকআপ আপগ্রেড",
    districtEn: "Jashore",
    districtBn: "যশোর",
    quoteEn:
      "[DEMO PLACEHOLDER — Replace with verified Facebook review #2] Fast response on WhatsApp for inverter-BMS pairing confirmation.",
    quoteBn:
      "[ডেমো নমুনা — যাচাইকৃত রিভিউ #২ বসবে] ইনভার্টার-বিএমএস ম্যাচিং নিয়ে হোয়াটসঅ্যাপে দ্রুত সহায়তা।",
    consentFlag: "pending_owner_consent",
    isDemo: true,
  },
  {
    id: 3,
    featured: false,
    authorEn: "[DEMO Slot #3] Solar Installer Partner",
    authorBn: "[ডেমো স্লট #৩] সোলার ইনস্টলার পার্টনার",
    roleEn: "B2B Supply Inquiry",
    roleBn: "বিটুবি সরবরাহ অনুসন্ধান",
    districtEn: "Satkhira",
    districtBn: "সাতক্ষীরা",
    quoteEn:
      "[DEMO PLACEHOLDER — Replace with verified Facebook review #3] Transparent BDT/kWh comparison helps clients understand lithium value.",
    quoteBn:
      "[ডেমো নমুনা — যাচাইকৃত রিভিউ #৩ বসবে] স্বচ্ছ ৳/kWh তুলনা গ্রাহকদের লিথিয়াম ব্যাটারি বুঝতে সাহায্য করে।",
    consentFlag: "pending_owner_consent",
    isDemo: true,
  },
];

export const MOCK_FAQS: FaqItem[] = [
  {
    id: 1,
    categoryEn: "Battery Tech",
    categoryBn: "ব্যাটারি টেক",
    questionEn: "Why choose LiFePO4 over tubular lead-acid batteries in Bangladesh?",
    questionBn: "বাংলাদেশে টিউবুলার লেড-অ্যাসিডের চেয়ে LiFePO4 ব্যাটারি কেন ভালো?",
    answerEn:
      "LiFePO4 cells tolerate higher ambient heat better, allow up to ~85% usable depth of discharge without rapid sulfation, recharge significantly faster between outage windows, and require zero distilled-water topping.",
    answerBn:
      "LiFePO4 সেল উচ্চ তাপমাত্রায় ভালো কাজ করে, দ্রুত ক্ষতি ছাড়াই প্রায় ৮৫% পর্যন্ত ব্যবহারযোগ্য ক্ষমতা দেয়, লোডশেডিংয়ের মাঝে দ্রুত চার্জ হয় এবং পানি দেওয়ার ঝামেলা নেই।",
  },
  {
    id: 2,
    categoryEn: "Net Metering",
    categoryBn: "নেট মিটারিং",
    questionEn: "What is Net Metering Guidelines 2025 and who can apply?",
    questionBn: "নেট মিটারিং গাইডলাইন ২০২৫ কী এবং কারা আবেদন করতে পারেন?",
    answerEn:
      "Bangladesh Net Metering Guidelines 2025 allow eligible utility consumers (such as WZPDCL / BREB / BPDB three-phase or qualifying feeders) to export surplus rooftop solar electricity to the grid. Eligibility and feeder approval are confirmed by your local utility office.",
    answerBn:
      "বাংলাদেশ নেট মিটারিং গাইডলাইন ২০২৫ অনুযায়ী যোগ্য বিদ্যুৎ গ্রাহকরা (WZPDCL / BREB ইত্যাদি) ছাদের অতিরিক্ত সোলার বিদ্যুৎ গ্রিডে রপ্তানি করতে পারেন। চূড়ান্ত অনুমোদন সংশ্লিষ্ট বিদ্যুৎ অফিস প্রদান করে।",
  },
  {
    id: 3,
    categoryEn: "Compatibility",
    categoryBn: "সামঞ্জস্যতা",
    questionEn: "Why does CAN / RS485 BMS communication matter?",
    questionBn: "ইনভার্টারের সাথে CAN / RS485 বিএমএস কমিউনিকেশন কেন জরুরি?",
    answerEn:
      "Closed-loop CAN or RS485 communication lets the battery BMS report exact State of Charge (SoC), temperature, and max charge current to the hybrid inverter — preventing overcharging and improving accuracy. Check our Compatibility Matrix before pairing.",
    answerBn:
      "CAN বা RS485 কমিউনিকেশনের মাধ্যমে ব্যাটারির বিএমএস ইনভার্টারকে সঠিক চার্জ %, তাপমাত্রা ও কারেন্ট সীমা জানায়, যা ব্যাটারিকে সুরক্ষিত রাখে। কেনার আগে আমাদের বিএমএস ম্যাচিং টুল দেখুন।",
  },
  {
    id: 4,
    categoryEn: "Delivery & Payment",
    categoryBn: "ডেলিভারি ও পেমেন্ট",
    questionEn: "Which districts do you cover and how do payments work?",
    questionBn: "কোন কোন জেলায় ডেলিভারি দেওয়া হয় এবং পেমেন্ট কীভাবে হয়?",
    answerEn:
      "We serve Khulna, Jashore, Satkhira, Bagerhat, Narail, and Kushtia with district-wise delivery options, plus freight quotes nationwide. Fixed-price items support Cash on Delivery (COD) or manual bKash/Nagad Send Money with TrxID verification.",
    answerBn:
      "আমরা খুলনা, যশোর, সাতক্ষীরা, বাগেরহাট, নড়াইল ও কুষ্টিয়ায় সরাসরি সরবরাহ করি এবং সারাদেশে কোটেশন ভিত্তিক ফ্রেইট সুবিধা দিই। নির্দিষ্ট মূল্যের পণ্যে COD বা ম্যানুয়াল বিকাশ/নগদ TrxID যাচাই সাপোর্ট আছে।",
  },
  {
    id: 5,
    categoryEn: "Sizing",
    categoryBn: "সাইজিং",
    questionEn: "Can I run a 1.5 Ton Inverter AC on a 5kW Hybrid + 5.12 kWh battery?",
    questionBn: "5kW হাইব্রিড ইনভার্টার ও ৫.১২ kWh ব্যাটারিতে কি ১.৫ টন ইনভার্টার এসি চলবে?",
    answerEn:
      "During sunny daytime hours with sufficient PV panels, yes for steady running load — however, backup runtime on a single 5.12 kWh pack (~4.35 kWh usable) for a 1.4 kW AC is roughly 2–2.5 hours depending on compressor duty. Use our Load Calculator to model your exact backup target.",
    answerBn:
      "দিনের বেলায় পর্যাপ্ত সোলার থাকলে চলতে পারে, তবে শুধু একটি ৫.১২ kWh ব্যাটারিতে (প্রায় ৪.৩৫ kWh ব্যবহারযোগ্য) ১.৫ টন ইনভার্টার এসি ২–২.৫ ঘণ্টার মতো ব্যাকআপ দিতে পারে। সঠিক হিসাবের জন্য লোড ক্যালকুলেটর ব্যবহার করুন।",
  },
  {
    id: 6,
    categoryEn: "Pricing",
    categoryBn: "মূল্য",
    questionEn: "Why do some products show 'Request latest price' instead of Add to Cart?",
    questionBn: "কিছু পণ্যে কার্টে যোগ না হয়ে 'সর্বশেষ দাম জানতে যোগাযোগ করুন' দেখায় কেন?",
    answerEn:
      "Solar panel and lithium import duties (such as Bangladesh SRO updates) and batch freight rates fluctuate. Quote-only SKUs ensure you get the current batch rate on WhatsApp instead of stale pricing.",
    answerBn:
      "সোলার ও লিথিয়াম আমদানি শুল্ক এবং ব্যাচ অনুযায়ী দাম পরিবর্তিত হতে পারে। কোটেশন-ভিত্তিক SKU-তে হোয়াটসঅ্যাপে সর্বশেষ ব্যাচ রেট নিশ্চিত করা হয়।",
  },
];
