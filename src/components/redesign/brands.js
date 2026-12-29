// Static brand configuration for the 2026 redesign.
// Brand IDs match the API / dashboard (api.mentholatumarabia.com).
const R = "/redesign";

export const BRANDS = {
  heat: {
    key: "heat",
    id: 23,
    color: "#e4242c",
    ctaColor: "#c5120a",
    cardBg: "#fff5f3",
    pack: `${R}/pack-deepheat.webp`,
    icon: `${R}/icon-heat.svg`,
    iconAlt: `${R}/icon-heat-1.svg`,
    compare: `${R}/media-6.webp`,
    photo: `${R}/photo-3.webp`,
    dot: `${R}/dot-1.svg`,
  },
  relief: {
    key: "relief",
    id: 25,
    color: "#3c2378",
    ctaColor: "#3c2378",
    cardBg: "#f5f2fb",
    pack: `${R}/pack-deeprelief.webp`,
    icon: `${R}/icon-pulse.svg`,
    iconAlt: `${R}/icon-pulse-1.svg`,
    compare: `${R}/media-8.webp`,
    photo: `${R}/photo-5.webp`,
    dot: `${R}/dot-3.svg`,
  },
  freeze: {
    key: "freeze",
    id: 24,
    color: "#035cab",
    labelColor: "#5394c0",
    ctaColor: "#035cab",
    compareCta: "#5394c0",
    cardBg: "#eff6fd",
    pack: `${R}/pack-deepfreeze.webp`,
    icon: `${R}/icon-freeze.svg`,
    iconAlt: `${R}/icon-freeze.svg`,
    compare: `${R}/media-7.webp`,
    photo: `${R}/photo-4.webp`,
    dot: `${R}/dot-2.svg`,
  },
  rohto: {
    key: "rohto",
    id: 27,
    color: "#1492cd",
    ctaColor: "#1492cd",
    cardBg: "#eef8fd",
    pack: `${R}/pack-rohto.webp`,
    icon: `${R}/icon-eye.svg`,
    iconAlt: `${R}/icon-eye-1.svg`,
    photo: `${R}/photo-6.webp`,
  },
  hada: {
    key: "hada",
    id: 26,
    color: "#ff476a",
    ctaColor: "#ff476a",
    cardBg: "#fff3f6",
    pack: `${R}/pack-hadalabo.webp`,
    icon: `${R}/icon-face.svg`,
    iconAlt: `${R}/icon-face-1.svg`,
    photo: `${R}/photo-7.webp`,
  },
};

// Order used in the hero stage (matches Figma left → right)
export const STAGE_ORDER = ["heat", "relief", "freeze", "rohto", "hada"];
// Order used in "Discover our brands"
export const DISCOVER_ORDER = ["heat", "freeze", "relief", "rohto", "hada"];

export const BRAND_BY_ID = Object.fromEntries(
  Object.values(BRANDS).map((b) => [String(b.id), b])
);

export const brandHref = (lang, key) => `/${lang}/brand/${BRANDS[key].id}/`;
