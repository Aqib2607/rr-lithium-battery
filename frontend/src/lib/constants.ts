export type Locale = "en" | "bn";

export const BRAND_INFO = {
  displayName: "RR Lithium Battery",
  displayNameBn: "আরআর লিথিয়াম ব্যাটারি",
  phoneDisplay: "01615-920367",
  whatsappDigits: "8801615920367",
  email: "rrlithiumbattery@gmail.com",
  facebookPageUrl: "https://www.facebook.com/",
  messengerUrl: "https://m.me/",
  addressScreenshot: "M.A Bari link, Moyuri Abashik Road, Shonadanga, 9000",
  addressBn: "এম.এ বারী লিংক, ময়ূরী আবাসিক রোড, সোনাডাঙ্গা, ৯০০০, খুলনা",
  foundingDate: "March 1, 2026",
  foundingDateBn: "১ মার্চ, ২০২৬",
  serviceDistricts: ["Khulna", "Jashore", "Satkhira", "Bagerhat", "Narail", "Kushtia"] as const,
  serviceDistrictsBn: ["খুলনা", "যশোর", "সাতক্ষীরা", "বাগেরহাট", "নড়াইল", "কুষ্টিয়া"] as const,
  brandsSupported: ["Solis", "LVTopSun", "Growatt", "Deye", "Jinko Solar"] as const,
  demoMfsNoticeEn:
    "[DEMO — Replace with verified bKash/Nagad merchant/personal number before launch]",
  demoMfsNoticeBn: "[ডেমো — চালুর আগে যাচাইকৃত বিকাশ/নগদ নম্বর বসান]",
} as const;
