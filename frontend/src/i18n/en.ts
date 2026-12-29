export interface TranslationDictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    previewBanner: string;
    skipToContent: string;
  };
  nav: {
    home: string;
    products: string;
    solutions: string;
    projects: string;
    calculator: string;
    compatibility: string;
    compare: string;
    about: string;
    faq: string;
    contact: string;
    trackOrder: string;
    account: string;
    admin: string;
    getQuote: string;
    cartLabel: string;
    langToggleLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    proofBadge: string;
    headlineStart: string;
    headlineEmphasis: string;
    headlineEnd: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    pauseVideo: string;
    playVideo: string;
    stats: {
      districtsValue: string;
      districtsLabel: string;
      chemistryValue: string;
      chemistryLabel: string;
      brandsValue: string;
      brandsLabel: string;
    };
  };
  whySection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    headingEnd: string;
    lead: string;
    featuredTitle: string;
    featuredBody: string;
    card1Title: string;
    card1Body: string;
    card2Title: string;
    card2Body: string;
  };
  solutionsSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    lead: string;
    ctaLabel: string;
  };
  processSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    lead: string;
    steps: Array<{
      num: string;
      title: string;
      body: string;
    }>;
  };
  snapshotSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    items: Array<{
      figure: string;
      title: string;
      note: string;
    }>;
  };
  projectsSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    viewAll: string;
    statCapacity: string;
    statBattery: string;
    statDistrict: string;
  };
  reelsSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    lead: string;
    watchReel: string;
    openOnFacebook: string;
  };
  testimonialsSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    pendingBadge: string;
  };
  faqSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    lead: string;
    allFaqsCta: string;
  };
  contactSection: {
    eyebrow: string;
    headingStart: string;
    headingEmphasis: string;
    lead: string;
    phoneLabel: string;
    emailLabel: string;
    areaLabel: string;
    messengerCta: string;
  };
  quoteForm: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    districtLabel: string;
    buyerTypeLabel: string;
    buyerTypes: {
      residential: string;
      commercial: string;
      installer: string;
    };
    serviceLabel: string;
    services: {
      on_grid_net_metering: string;
      hybrid_solar: string;
      off_grid: string;
      lifepo4_battery: string;
      maintenance: string;
    };
    billLabel: string;
    billPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    consentLabel: string;
    submitCta: string;
    submitting: string;
    successToast: string;
    fallbackNotice: string;
  };
  footer: {
    ctaHeadingStart: string;
    ctaHeadingEmphasis: string;
    ctaButton: string;
    quickLinksTitle: string;
    toolsLinksTitle: string;
    supportLinksTitle: string;
    privacy: string;
    terms: string;
    backToTop: string;
    copyright: string;
  };
  catalog: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterCategory: string;
    filterBrand: string;
    filterInStock: string;
    sortLabel: string;
    allCategories: string;
    allBrands: string;
    addToCart: string;
    requestQuoteOnly: string;
    requestLatestPrice: string;
    whatsappSku: string;
    compareAdd: string;
    compareAdded: string;
    compareTrayLabel: string;
    compareNow: string;
    clearFilters: string;
    emptyTitle: string;
    emptyBody: string;
    inStock: string;
    lowStock: string;
    outOfStock: string;
    updatedLabel: string;
    confirmOnEnquiry: string;
    downloadDatasheet: string;
    specsTab: string;
    compatibilityTab: string;
    reviewsTab: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    browseProducts: string;
    subtotal: string;
    checkoutCta: string;
    remove: string;
    clear: string;
    qty: string;
  };
  common: {
    loading: string;
    retry: string;
    errorTitle: string;
    demoTag: string;
    close: string;
    save: string;
    cancel: string;
    search: string;
    status: string;
  };
}

export const en: TranslationDictionary = {
  meta: {
    siteTitle: "RR Lithium Battery — LiFePO4 Storage & Solar Systems | Khulna Division",
    siteDescription:
      "LiFePO4 lithium battery packs, hybrid & on-grid solar inverters, Net Metering 2025 support, and engineering tools across 6 districts in Khulna Division.",
    previewBanner: "Preview Mode — Mock Data (Backend Wiring Pending)",
    skipToContent: "Skip to main content",
  },
  nav: {
    home: "Home",
    products: "Products",
    solutions: "Solutions",
    projects: "Projects",
    calculator: "Load Calc",
    compatibility: "BMS Matrix",
    compare: "Compare",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    trackOrder: "Track Order",
    account: "Account",
    admin: "Admin CMS",
    getQuote: "Get a quote",
    cartLabel: "Shopping cart",
    langToggleLabel: "Switch language to Bengali",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  hero: {
    proofBadge: "Khulna Division · Est. Mar 2026",
    headlineStart: "Reliable solar ",
    headlineEmphasis: "storage",
    headlineEnd: " built for Bangladesh grids.",
    subcopy:
      "LiFePO4 lithium battery packs, hybrid & on-grid solar inverters, and transparent load engineering for homes, businesses, and installers across Khulna Division.",
    primaryCta: "Shop Products",
    secondaryCta: "WhatsApp Quote",
    pauseVideo: "Pause ambient motion",
    playVideo: "Play ambient motion",
    stats: {
      districtsValue: "6 Districts",
      districtsLabel: "Khulna, Jashore, Satkhira, Bagerhat, Narail, Kushtia",
      chemistryValue: "LiFePO4",
      chemistryLabel: "Grade-A prismatic cells & smart BMS protection",
      brandsValue: "5 Core Brands",
      brandsLabel: "Solis, LVTopSun, Growatt, Deye & Jinko Solar",
    },
  },
  whySection: {
    eyebrow: "Why LiFePO4 + Solar",
    headingStart: "Engineered for ",
    headingEmphasis: "uptime",
    headingEnd: " without lead-acid headaches.",
    lead: "High summer temperatures and frequent load-shedding wear out flooded lead-acid batteries quickly. Lithium Iron Phosphate delivers deeper usable capacity and smart inverter sync.",
    featuredTitle: "Real-Time BMS Protection & Inverter Sync",
    featuredBody:
      "Closed-loop CAN & RS485 communication keeps charge voltage, cell balancing, and thermal limits coordinated with supported hybrid inverters.",
    card1Title: "85% Usable Depth of Discharge",
    card1Body:
      "Compact wall or rack footprints with faster recharge between grid outages compared to traditional lead-acid banks.",
    card2Title: "Transparent Sizing & BDT/kWh",
    card2Body:
      "Every battery lists clear energy capacity, BDT/kWh comparison, and verified BMS compatibility notes before you buy.",
  },
  solutionsSection: {
    eyebrow: "Solar & Storage Solutions",
    headingStart: "Systems tailored to ",
    headingEmphasis: "every",
    lead: "From Net Metering 2025 export rooftops to deep-backup hybrid homes and commercial cold storage across Khulna Division.",
    ctaLabel: "Explore Solutions",
  },
  processSection: {
    eyebrow: "How It Works",
    headingStart: "Four clear steps from ",
    headingEmphasis: "audit",
    lead: "No guesswork sizing. We verify your running load, BMS pairing, and roof geometry before installation.",
    steps: [
      {
        num: "01",
        title: "Site Visit & Load Calc",
        body: "Use our online Load Estimator or book a Khulna-division site check to map peak watts and backup hours.",
      },
      {
        num: "02",
        title: "System Design & BMS Pairing",
        body: "Match LiFePO4 voltage (25.6V / 51.2V), CAN/RS485 protocol, DC/AC breakers, and Tier-1 PV modules.",
      },
      {
        num: "03",
        title: "Safe Install & Sync",
        body: "Clean DC SPD, earthing, MC4 routing, inverter-BMS handshake verification, and Net Metering checklist.",
      },
      {
        num: "04",
        title: "After-Sales & Support",
        body: "Direct WhatsApp engineering assistance, manufacturer warranty guidance, and seasonal inspection options.",
      },
    ],
  },
  snapshotSection: {
    eyebrow: "Verified Coverage",
    headingStart: "Built around ",
    headingEmphasis: "clarity",
    items: [
      {
        figure: "6",
        title: "Service Districts",
        note: "Khulna, Jashore, Satkhira, Bagerhat, Narail, and Kushtia coverage.",
      },
      {
        figure: "85%",
        title: "LiFePO4 Usable DoD*",
        note: "*Design benchmark (~6,000 cycles at 0.5C / 25°C; confirm exact datasheet per SKU).",
      },
      {
        figure: "2025",
        title: "Net Metering Ready",
        note: "Guidance aligned with Bangladesh Net Metering Guidelines 2025 for eligible feeders.",
      },
      {
        figure: "1-Tap",
        title: "Direct WhatsApp Desk",
        note: "Speak directly with RR Lithium Battery on +880 1615-920367.",
      },
    ],
  },
  projectsSection: {
    eyebrow: "Showcase Gallery",
    headingStart: "Sample ",
    headingEmphasis: "installations",
    viewAll: "View all projects",
    statCapacity: "Solar / Inverter",
    statBattery: "LiFePO4 Storage",
    statDistrict: "District",
  },
  reelsSection: {
    eyebrow: "Field Clips & Reels",
    headingStart: "Latest from our ",
    headingEmphasis: "workshop",
    lead: "Lightweight previews from Facebook Reels — click any card to view details or open directly on Facebook without slowing your page.",
    watchReel: "Preview Reel",
    openOnFacebook: "Open on Facebook",
  },
  testimonialsSection: {
    eyebrow: "Customer Feedback",
    headingStart: "Early buyer ",
    headingEmphasis: "notes",
    pendingBadge: "[DEMO — Pending owner review consent]",
  },
  faqSection: {
    eyebrow: "Frequently Asked",
    headingStart: "Clear answers ",
    headingEmphasis: "before",
    lead: "Technical questions about LiFePO4 cycles, CAN/RS485 inverter pairing, Net Metering 2025, and Khulna delivery.",
    allFaqsCta: "Browse searchable FAQ",
  },
  contactSection: {
    eyebrow: "Direct Quote Desk",
    headingStart: "Start your solar ",
    headingEmphasis: "estimate",
    lead: "Send your load requirements directly to our WhatsApp desk (01615-920367) or email rrlithiumbattery@gmail.com.",
    phoneLabel: "Call / WhatsApp",
    emailLabel: "Email",
    areaLabel: "Base Location",
    messengerCta: "Open Messenger",
  },
  quoteForm: {
    title: "WhatsApp Quote Builder",
    subtitle: "Fill in your basic details — opens a formatted WhatsApp message instantly.",
    nameLabel: "Full Name",
    namePlaceholder: "e.g. Tariqul Islam",
    phoneLabel: "Mobile Number",
    phonePlaceholder: "01XXXXXXXXX",
    districtLabel: "District",
    buyerTypeLabel: "Buyer Type",
    buyerTypes: {
      residential: "Residential Homeowner",
      commercial: "Commercial / Office",
      installer: "Solar Installer / B2B",
    },
    serviceLabel: "System / Interest",
    services: {
      on_grid_net_metering: "On-Grid + Net Metering 2025",
      hybrid_solar: "Hybrid Solar + LiFePO4",
      off_grid: "Off-Grid Solar Backup",
      lifepo4_battery: "LiFePO4 Battery Supply",
      maintenance: "Inspection & Maintenance",
    },
    billLabel: "Avg. Monthly Electricity Bill (BDT, optional)",
    billPlaceholder: "e.g. 6500",
    messageLabel: "Load or Project Notes (optional)",
    messagePlaceholder: "e.g. 2 ACs, 4 fans, fridge — want 4 hours backup",
    consentLabel:
      "I agree to share these inquiry details with RR Lithium Battery for preparing a quote (PDPA notice).",
    submitCta: "Send Quote via WhatsApp",
    submitting: "Preparing WhatsApp...",
    successToast: "Quote summary ready — opening WhatsApp.",
    fallbackNotice: "Preview mock mode: formatted WhatsApp link ready.",
  },
  footer: {
    ctaHeadingStart: "Ready to size your ",
    ctaHeadingEmphasis: "lithium",
    ctaButton: "Launch Load Calculator",
    quickLinksTitle: "Storefront",
    toolsLinksTitle: "Engineering Tools",
    supportLinksTitle: "Trust & Legal",
    privacy: "Privacy Policy (PDPA)",
    terms: "Terms & Disclaimers",
    backToTop: "Back to top",
    copyright: "© 2026 RR Lithium Battery. All rights reserved.",
  },
  catalog: {
    title: "LiFePO4 Batteries, Inverters & Solar Catalog",
    subtitle:
      "Transparent BDT pricing with [DEMO] sample inventory pending final owner catalog upload.",
    searchPlaceholder: "Search SKU, battery voltage, inverter brand...",
    filterCategory: "Category",
    filterBrand: "Brand",
    filterInStock: "In Stock Only",
    sortLabel: "Sort by",
    allCategories: "All Categories",
    allBrands: "All Brands",
    addToCart: "Add to Cart",
    requestQuoteOnly: "Quote Only SKU",
    requestLatestPrice: "Request latest price",
    whatsappSku: "WhatsApp SKU",
    compareAdd: "Compare",
    compareAdded: "In Compare",
    compareTrayLabel: "Compare Tray",
    compareNow: "Compare Selected",
    clearFilters: "Clear Filters",
    emptyTitle: "No matching products found",
    emptyBody: "Try clearing filters or ask our WhatsApp desk for custom LiFePO4 packs.",
    inStock: "In Stock",
    lowStock: "Low Stock",
    outOfStock: "Out of Stock",
    updatedLabel: "Updated",
    confirmOnEnquiry: "Confirm on enquiry",
    downloadDatasheet: "Download Datasheet (Demo PDF)",
    specsTab: "Specifications",
    compatibilityTab: "BMS Compatibility",
    reviewsTab: "Moderated Reviews",
  },
  cart: {
    title: "Your Cart",
    emptyTitle: "Your cart is empty",
    emptyBody:
      "Add fixed-price batteries, inverters, or panels to proceed to COD / manual MFS checkout.",
    browseProducts: "Browse Products",
    subtotal: "Subtotal",
    checkoutCta: "Proceed to Checkout",
    remove: "Remove",
    clear: "Clear Cart",
    qty: "Qty",
  },
  common: {
    loading: "Loading...",
    retry: "Retry",
    errorTitle: "Unable to load data",
    demoTag: "[DEMO]",
    close: "Close",
    save: "Save",
    cancel: "Cancel",
    search: "Search",
    status: "Status",
  },
};
