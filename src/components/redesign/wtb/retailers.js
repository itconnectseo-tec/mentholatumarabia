// Retailers per country, built from the client's sheets by
// scripts/retailers/build_retailers.py (start: the list approved in Figma; then
// the Product Availability Tracker and the Hada Labo retailer list).
// Each retailer: `type`, `channel` ("online" | "store" | "both"), `url` (its own
// website, or null: "link coming soon"), `brands` it sells there, `soon: true`
// when it is only being listed ("Coming soon"), `soonBrands` likewise per brand.
// PRODUCT_LINKS[country][product slug] = exact product pages, Confirmed only.
import DATA from "./retailers-data.json";

export const WTB = DATA.countries;
export const PRODUCT_LINKS = DATA.links || {};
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
