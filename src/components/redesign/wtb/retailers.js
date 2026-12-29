// Retailer list per country, taken from the approved Figma design (Where to buy).
// `type` = retailer type, `channel` = "online" | "store" | "both".
// `url` is the retailer's own website (or the delivery app it sells through);
// retailers without a confirmed site show a "link coming soon" note.
// `soon: true` marks retailers shown as "Coming soon" in the design.

const r = (name, type, channel, extra = {}) => ({ name, type, channel, url: null, ...extra });

export const WTB = [
  {
    code: "ksa", name: "Saudi Arabia", nameAr: "السعودية", brands: ["heat", "freeze", "rohto", "hada"],
    retailers: [
      r("Nahdi Online Pharmacy", "Online pharmacy", "online", { logo: "nahdi", url: "https://www.nahdionline.com/" }),
      r("Al-Dawaa Pharmacy", "Online pharmacy", "online", { logo: "aldawaa", url: "https://www.al-dawaa.com/" }),
      r("Noon Minutes", "Quick delivery app", "online", { logo: "noon", url: "https://www.noon.com/saudi-en/" }),
      r("Ghaya Pharmacy", "Online pharmacy", "online"),
      r("Lemon Pharmacy", "Online pharmacy", "online", { url: "https://lemon.sa/" }),
      r("Orange Pharmacy", "Online pharmacy", "online"),
      r("United Pharmacy", "Online pharmacy", "online", { url: "https://unitedpharmacy.sa/" }),
      r("Whites Pharmacy", "Online pharmacy", "online"),
      r("Zahret Elroda Pharmacy", "Online pharmacy", "online"),
      r("Noon", "Marketplace", "online", { logo: "noon", soon: true }),
      r("Amazon", "Marketplace", "online", { soon: true }),
      r("Watsons", "Health & beauty", "online", { soon: true }),
      r("HungerStation", "Delivery app", "online", { soon: true }),
      r("Keeta", "Delivery app", "online", { soon: true }),
      r("Ninja", "Quick delivery app", "online", { soon: true }),
    ],
  },
  {
    code: "uae", name: "UAE", fullName: "United Arab Emirates", nameAr: "الإمارات", brands: ["heat", "freeze", "relief", "rohto", "hada"],
    retailers: [
      r("Nahdi", "Online pharmacy", "online", { logo: "nahdi" }),
      r("Aster Pharmacy", "Pharmacy", "both", { url: "https://www.myaster.com/" }),
      r("Life Pharmacy", "Pharmacy", "both", { url: "https://www.lifepharmacy.com/" }),
      r("Bin Sina Pharmacy", "Pharmacy", "both", { url: "https://www.binsina.ae/" }),
      r("Noon", "Marketplace", "online", { logo: "noon", url: "https://www.noon.com/uae-en/" }),
      r("Amazon", "Marketplace", "online", { url: "https://www.amazon.ae/" }),
      r("X-Beauty", "Beauty retailer", "online"),
      r("Medilife Pharmacy", "Online pharmacy", "online"),
      r("MEDX Pharmacy", "Pharmacy", "both"),
      r("800 Pharmacy", "Online pharmacy", "online", { url: "https://www.800pharmacy.ae/" }),
      r("Nextdoor Pharmacy", "Pharmacy", "both"),
      r("Saha Jamal Pharmacy", "Pharmacy", "both"),
      r("BMG Pharmacy", "Pharmacy", "both"),
      r("Makkah Pharmacy", "Pharmacy", "both"),
      r("Ahalia Pharmacy", "Pharmacy", "store"),
      r("Al Ain Pharmacy", "Pharmacy", "both"),
      r("DOCIB Pharmacy", "Pharmacy", "store"),
      r("Mumzworld", "Marketplace", "online", { url: "https://www.mumzworld.com/" }),
      r("FirstCry", "Marketplace", "online", { url: "https://www.firstcry.ae/" }),
      r("Storeus", "Marketplace", "online"),
      r("Babystore", "Marketplace", "online"),
      r("Careem", "Delivery app", "online", { url: "https://www.careem.com/" }),
      r("Qtech", "Amazon seller", "online"),
    ],
  },
  {
    code: "qatar", name: "Qatar", nameAr: "قطر", brands: ["heat", "freeze", "relief", "rohto", "hada"],
    retailers: [
      r("Al Razi Pharmacy", "Pharmacy", "both"),
      r("Al Razi on Snoonu", "Delivery app", "online", { url: "https://snoonu.com/" }),
      r("Al Razi on Talabat", "Delivery app", "online", { url: "https://www.talabat.com/qatar" }),
      r("Kulud Pharmacy", "Pharmacy", "both"),
      r("Carrefour", "Hypermarket", "both", { url: "https://www.carrefourqatar.com/" }),
      r("Noon", "Marketplace", "online", { logo: "noon" }),
      r("Gulf Technical on Talabat", "Delivery app", "online", { url: "https://www.talabat.com/qatar" }),
      r("Al Kawather Pharmacy", "Pharmacy", "store"),
      r("Care n Cure Pharmacy", "Pharmacy", "store"),
      r("Family Pharmacy", "Pharmacy", "store"),
      r("PharmaCare", "Pharmacy", "store"),
      r("Raf Pharmacy", "Pharmacy", "store"),
      r("Relief Pharmacy", "Pharmacy", "store"),
      r("Sunlife Pharmacy", "Pharmacy", "store"),
      r("Truthcare Pharmacy", "Pharmacy", "store"),
      r("Wellcare Pharmacy", "Pharmacy", "store"),
    ],
  },
  {
    code: "kuwait", name: "Kuwait", nameAr: "الكويت", brands: ["heat", "freeze", "relief", "rohto"],
    retailers: [
      r("Lulu Hypermarket", "Hypermarket", "both", { url: "https://www.luluhypermarket.com/" }),
      r("Avicen Pharmacy", "Online pharmacy", "online"),
      r("Al Hajery Pharmacy", "Pharmacy", "store"),
    ],
  },
  {
    code: "oman", name: "Oman", nameAr: "عُمان", brands: ["heat", "freeze", "relief", "rohto", "hada"],
    retailers: [
      r("Muscat Pharmacy on Talabat", "Delivery app", "online", { url: "https://www.talabat.com/oman" }),
      r("Taiba Pharmacy on Talabat", "Delivery app", "online", { url: "https://www.talabat.com/oman" }),
    ],
  },
  {
    code: "bahrain", name: "Bahrain", nameAr: "البحرين", brands: ["heat", "freeze", "rohto"],
    retailers: [
      r("Boots", "Pharmacy", "store"),
      r("Ruyan Pharmacy", "Pharmacy", "store"),
      r("Jaffar Pharmacy", "Pharmacy", "store"),
      r("Lulu Hypermarket", "Hypermarket", "store"),
      r("Hypermax", "Hypermarket", "store"),
      r("Ramez", "Hypermarket", "store"),
      r("Nesto", "Supermarket", "store"),
      r("Al Helli", "Supermarket", "store"),
      r("Ansar Gallery", "Supermarket", "store"),
      r("Talabat", "Delivery app", "online", { url: "https://www.talabat.com/bahrain" }),
      r("Ninja", "Quick delivery app", "online"),
      r("Noon Minutes", "Quick delivery app", "online", { logo: "noon" }),
    ],
  },
  {
    code: "jordan", name: "Jordan", nameAr: "الأردن", brands: ["heat", "freeze", "relief", "rohto", "hada"],
    retailers: [
      r("Global Health Pharmacy", "Pharmacy", "store"),
      r("hadalabotokyo.jo", "Official online store", "online", { url: "https://hadalabotokyo.jo/" }),
      r("Dumyah", "Marketplace", "online", { url: "https://www.dumyah.com/" }),
    ],
  },
  {
    code: "iraq", name: "Iraq", nameAr: "العراق", brands: ["hada"],
    retailers: [
      r("Al Shaheera", "Beauty retailer", "both"),
      r("Vanilla Cosmetics", "Beauty retailer", "both"),
      r("Wonder Beauties", "App & website", "online"),
      r("Feel22", "Beauty retailer", "online", { url: "https://www.feel22.com/" }),
      r("Naay Iraq", "Beauty retailer", "online"),
      r("Miraaya", "Beauty retailer", "online"),
      r("Miswag", "Marketplace", "online", { url: "https://miswag.com/" }),
    ],
  },
  {
    code: "morocco", name: "Morocco", nameAr: "المغرب", brands: ["heat", "freeze", "hada"],
    retailers: [
      r("Beauty Market", "Beauty retailer", "both"),
      r("Univers Paradiscount", "Parapharmacy", "both"),
      r("Pharmacies nationwide", "Pharmacy", "store"),
      r("Parapharmacies & beauty shops", "Beauty retailer", "store"),
    ],
  },
  {
    code: "mauritius", name: "Mauritius", nameAr: "موريشيوس", brands: ["hada"],
    retailers: [
      r("Glowtime", "Beauty retailer", "online"),
      r("Livewell", "Online shop", "online"),
      r("Retail & pharmacy network", "Pharmacy", "store"),
    ],
  },
];

export const WTB_BY_CODE = Object.fromEntries(WTB.map((c) => [c.code, c]));
export const TOTAL_RETAILERS = WTB.reduce((n, c) => n + c.retailers.length, 0);
export const initials = (name) =>
  name.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

// CountryContext (utils/countriesData.js) uses "saudi" for Saudi Arabia.
export const toCtxKey = (code) => (code === "ksa" ? "saudi" : code);
export const fromCtxKey = (key) => (key === "saudi" ? "ksa" : key);
export const BRAND_KEY_BY_ID = { 23: "heat", 24: "freeze", 25: "relief", 26: "hada", 27: "rohto" };

// Map pins and label positions on the 760×640 desktop map (from Figma).
export const MAP_POS = {
  ksa: { pin: [418, 196], label: [572, 347] },
  uae: { pin: [474, 190], label: [572, 302] },
  qatar: { pin: [462, 180], label: [572, 258] },
  kuwait: { pin: [442, 158], label: [572, 170] },
  oman: { pin: [478, 210], label: [572, 390] },
  bahrain: { pin: [454, 170], label: [572, 214] },
  jordan: { pin: [392, 148], label: [572, 126] },
  iraq: { pin: [426, 132], label: [572, 82] },
  morocco: { pin: [126, 126], label: [90.5, 82] },
  mauritius: { pin: [482, 446], label: [520, 446] },
};
