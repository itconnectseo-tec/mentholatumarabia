"use client";
/**
 * "Shop Now" flow. The site has no checkout: Shop Now asks for the shopper's
 * country (once), then lists the retailers that sell the product there.
 *
 * Retailers come from two places:
 *  1. the product's own link per country from the dashboard (product.countries[].pivot.where_to_buy_link)
 *  2. the online retailers of that country from the Where-to-buy list (wtb/retailers.js)
 */
import { createContext, useCallback, useContext, useMemo, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { useCountry, findCountry } from "@/context/CountryContext";
import { WTB, WTB_BY_CODE, BRAND_KEY_BY_ID, PRODUCT_LINKS, toCtxKey, fromCtxKey, initials } from "../wtb/retailers";
import { Modal, CloseButton, Flag, fmt } from "../shared";

const R = "/redesign";
const CONFIRM_KEY = "rd_country_confirmed";

const BuyContext = createContext(null);
export const useBuy = () => useContext(BuyContext) || { openBuy: () => {}, openCountry: () => {} };

export function countryName(t, code, full = false) {
  if (code === "uae" && full) return t("rd.countries.uaeFull");
  return t(`rd.countries.${toCtxKey(code)}`);
}

const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const LABEL = { noon: "Noon", carrefouruae: "Carrefour", carrefourqatar: "Carrefour", luluhypermarket: "Lulu Hypermarket", avicenonline: "Avicen Pharmacy", talabat: "Talabat", snoonu: "Snoonu", amazon: "Amazon", chemistwarehouse: "Chemist Warehouse", lifepharmacy: "Life Pharmacy", binsina: "Bin Sina Pharmacy", myaster: "Aster Pharmacy", nahdionline: "Nahdi" };

/** Where this product can be bought in this country, best links first:
 *  1. the product's own page at a retailer (Confirmed in the availability sheet)
 *  2. the product's links set in the dashboard (product.countries[].pivot.where_to_buy_link)
 *  3. the other online retailers of that country that sell this brand (their website)
 *  Retailers only show for the brands they sell; "coming soon" ones are left out. */
export function retailersFor(product, code) {
  const c = WTB_BY_CODE[code];
  if (!c) return [];
  const brandKey = BRAND_KEY_BY_ID[product?.brand_id ?? product?.brand?.id];
  const sells = (r) => !r.soon && (!brandKey || (r.brands || []).includes(brandKey));
  const out = new Map();
  const add = (r, url, exact = false) => {
    if (!url && out.has(r.name)) return;
    const prev = out.get(r.name);
    if (prev && (prev.exact || !exact)) return;
    out.set(r.name, { ...r, url: url || r.url, exact });
  };

  // 1) exact product pages
  for (const l of PRODUCT_LINKS[code]?.[product?.slug] || []) {
    const r = c.retailers.find((x) => x.name === l.retailer) || { name: l.retailer, type: "Online shop", channel: "online" };
    add(r, l.url, true);
  }

  // 2) dashboard links for this country
  const match = (product?.countries || []).find((pc) => {
    const n = String(pc.name_en || pc.name || "").toLowerCase();
    return n && (n === c.name.toLowerCase() || n === String(c.fullName || "").toLowerCase() || (code === "ksa" && (n.includes("saudi") || n === "ksa")));
  });
  const raw = match?.pivot?.where_to_buy_link;
  const dash = [...new Set((Array.isArray(raw) ? raw : raw ? [raw] : []).filter((u) => /^https?:\/\//.test(u)))];
  for (const u of dash) {
    const host = hostOf(u);
    const label = LABEL[host.split(".").find((p) => LABEL[p])];
    const path = u.toLowerCase();
    const sameHost = c.retailers.filter((x) => x.url && hostOf(x.url) === host);
    const r =
      sameHost.find((x) => path.includes(x.name.toLowerCase().split(" ")[0])) ||
      c.retailers.find((x) => label && x.name === label) ||
      sameHost[0] ||
      { name: label || host, type: "Online shop", channel: "online" };
    add({ ...r, soon: false }, u, true);
  }

  // 3) the other online retailers selling this brand here
  c.retailers.filter((r) => r.channel !== "store" && sells(r)).forEach((r) => add(r));
  return [...out.values()];
}

function RetailerLogo({ r, size = 52 }) {
  if (r.logo) {
    return (
      <span className="flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#c9e8fb]" style={{ width: size, height: size }}>
        <img src={`${R}/wtb/logo-${r.logo}.webp`} alt="" className="size-full object-contain" />
      </span>
    );
  }
  return (
    <span className="flex shrink-0 items-center justify-center rounded-[8px] bg-[#c9e8fb] text-[15px] font-semibold text-rd-blue" style={{ width: size, height: size }}>
      {initials(r.name)}
    </span>
  );
}

function RetailersModal({ product, code, onClose, onChangeCountry }) {
  const { t, lang } = useTranslation();
  const [soonFor, setSoonFor] = useState(null);
  const list = useMemo(() => retailersFor(product, code), [product, code]);
  const cName = countryName(t, code);
  return (
    <div className="rounded-[16px] bg-white p-5 shadow-[0_24px_60px_rgba(1,32,60,0.18)] sm:p-[18px]">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-[20px] font-semibold text-black">{t("rd.buy.title")}</h2>
        <button type="button" onClick={onClose} aria-label={t("rd.review.close")} autoFocus className="mt-0.5 shrink-0 rounded-full p-1 hover:bg-rd-soft">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9.25" fill="none" stroke="#11191f" strokeWidth="1.2" /><path d="M9 9l6 6M15 9l-6 6" stroke="#11191f" strokeWidth="1.2" strokeLinecap="round" /></svg>
        </button>
      </div>
      <p className="mt-5 text-[17px] text-black">{fmt(t("rd.buy.buyX"), { name: product.name })}</p>
      <div className="mt-2 flex items-center justify-between gap-3 text-[15px] text-rd-muted">
        <span>{list.length === 1 ? t("rd.buy.availableOne") : fmt(t("rd.buy.available"), { n: list.length })}</span>
        <button type="button" onClick={onChangeCountry} className="flex items-center gap-1.5 rounded-full bg-rd-sky px-2.5 py-1 text-[13px] font-medium text-rd-blue hover:bg-[#e2f0fd]">
          <Flag code={code} size={16} /> {cName}
        </button>
      </div>

      {list.length === 0 ? (
        <p className="mt-5 rounded-[10px] border border-[#e9f1fb] p-4 text-[15px] leading-[1.6] text-rd-muted">
          {fmt(t("rd.buy.none"), { country: cName })}
        </p>
      ) : (
        <ul className="mt-5 flex max-h-[46vh] flex-col gap-3 overflow-y-auto pe-1">
          {list.map((r, i) => (
            <li key={`${r.name}-${i}`}>
              <a
                href={r.url || "#"}
                target={r.url ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={(e) => { if (!r.url) { e.preventDefault(); setSoonFor(i); } }}
                className="group flex items-center gap-3 rounded-[10px] border border-[#e6eef8] p-3 transition-colors hover:border-rd-blue/40 hover:bg-rd-sky/50"
              >
                <RetailerLogo r={r} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[17px] text-black">{r.name}</span>
                  <span className="mt-1 block text-[15px] text-rd-muted">
                    {soonFor === i ? t("rd.buy.linkSoon") : t(`rd.wtb.type.${r.type}`)}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-[14px] text-[#4a5560] group-hover:text-rd-blue">
                  {t("rd.buy.visit")}
                  <img src={`${R}/wtb/external.svg`} alt="" className="rd-flip size-4" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-5 text-[15px] leading-[1.6] text-rd-muted">{t("rd.buy.redirect")}</p>
      <Link
        href={`/${lang}/where-to-buy/?country=${code}`}
        prefetch={false}
        onClick={onClose}
        className="mt-3 inline-flex text-[14px] font-medium text-rd-blue underline-offset-4 hover:underline"
      >
        {fmt(t("rd.buy.seeAll"), { country: cName })}
      </Link>
    </div>
  );
}

export function CountryPicker({ onPick, onClose }) {
  const { t } = useTranslation();
  const { selectedCountry } = useCountry();
  const current = fromCtxKey(selectedCountry?.key || "saudi");
  const [sel, setSel] = useState(WTB_BY_CODE[current] ? current : "ksa");
  const [q, setQ] = useState("");
  const [remember, setRemember] = useState(true);
  const list = WTB.filter((c) => {
    if (!q.trim()) return true;
    const s = q.trim().toLowerCase();
    return [c.name, c.fullName, c.nameAr, countryName(t, c.code, true)].filter(Boolean).some((n) => n.toLowerCase().includes(s));
  });
  const done = (code) => onPick(code, remember);
  return (
    <div className="rounded-[24px] bg-white p-6 shadow-[0_24px_60px_rgba(1,32,60,0.18)] sm:p-8">
      <div className="flex items-start gap-4">
        <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-rd-sky sm:flex">
          <img src={`${R}/icon-globe.svg`} alt="" className="size-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[22px] font-semibold leading-[1.3] text-rd-navy sm:text-[26px]">{t("rd.buy.pickTitle")}</h2>
          <p className="mt-2 text-[14px] leading-[1.55] text-rd-muted sm:text-[15px]">{t("rd.buy.pickText")}</p>
        </div>
        <CloseButton onClick={onClose} label={t("rd.review.close")} />
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-[16px] bg-rd-navy p-3.5 ps-3.5 text-white sm:p-4">
        <Flag code={current} size={40} variant="big" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-[12px] text-white/80">
            <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="#5aaaf0" strokeWidth="2" /><circle cx="12" cy="9.5" r="2.4" fill="#5aaaf0" /></svg>
            {t("rd.buy.basedOn")}
          </p>
          <p className="truncate text-[17px] font-semibold">{countryName(t, current, true)}</p>
        </div>
        <button type="button" onClick={() => done(current)} className="h-10 shrink-0 rounded-full bg-white px-5 text-[15px] font-semibold text-rd-navy transition-colors hover:bg-rd-sky">
          {t("rd.buy.continue")}
        </button>
      </div>

      <div className="my-5 flex items-center gap-3 text-[13px] text-rd-muted">
        <span className="h-px flex-1 bg-rd-line" />{t("rd.buy.orChoose")}<span className="h-px flex-1 bg-rd-line" />
      </div>

      <label className="flex h-12 items-center gap-3 rounded-[12px] border border-rd-line bg-[#f6f8fb] px-4 focus-within:border-rd-blue">
        <img src={`${R}/icon-search.svg`} alt="" className="size-[18px] opacity-60" onError={(e) => { e.currentTarget.style.display = "none"; }} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("rd.buy.search")} className="h-full flex-1 bg-transparent text-[15px] text-rd-ink outline-none placeholder:text-rd-muted" />
      </label>

      <ul className="mt-5 grid max-h-[42vh] grid-cols-1 gap-2.5 overflow-y-auto sm:grid-cols-2">
        {list.map((c) => {
          const active = sel === c.code;
          return (
            <li key={c.code}>
              <button
                type="button"
                onClick={() => { setSel(c.code); done(c.code); }}
                className={`flex w-full items-center gap-3 rounded-[12px] border p-3 text-start transition-colors ${
                  active ? "border-2 border-rd-blue bg-rd-sky" : "border-rd-line hover:border-rd-blue/50"
                }`}
              >
                <Flag code={c.code} size={36} variant="big" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold text-rd-navy">{countryName(t, c.code, true)}</span>
                  <span className="block text-[12px] text-rd-muted">{fmt(t("rd.buy.retailers"), { n: c.retailers.length })}</span>
                </span>
                <span className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${active ? "border-rd-blue bg-rd-blue" : "border-[#b9c0c7]"}`}>
                  {active && <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </span>
              </button>
            </li>
          );
        })}
        {list.length === 0 && <li className="col-span-full py-6 text-center text-[14px] text-rd-muted">{t("rd.buy.noMatch")}</li>}
      </ul>

      <label className="mt-5 flex cursor-pointer items-center gap-2.5 text-[13px] text-rd-ink">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 accent-rd-blue" />
        {t("rd.buy.remember")}
      </label>
    </div>
  );
}

export function BuyProvider({ children }) {
  const { changeCountry, selectedCountry } = useCountry();
  const [product, setProduct] = useState(null);
  const [step, setStep] = useState(null); // "country" | "retailers" | null
  const [after, setAfter] = useState(null);

  const confirmed = () => {
    try { return !!localStorage.getItem(CONFIRM_KEY); } catch { return false; }
  };

  // A country picked in the header/footer may not be one we sell in (e.g. a
  // distributor-only country): then ask, instead of showing another country's shops.
  const sellsHere = useRef(true);
  sellsHere.current = !!WTB_BY_CODE[fromCtxKey(selectedCountry?.key || "saudi")];
  const openBuy = useCallback((p) => {
    setProduct(p);
    setStep(confirmed() && sellsHere.current ? "retailers" : "country");
  }, []);

  const openCountry = useCallback((cb) => {
    setProduct(null);
    setAfter(() => cb || null);
    setStep("country");
  }, []);

  const close = useCallback(() => { setStep(null); }, []);

  // First visit: 10 seconds in, ask which country the visitor shops from, so
  // every "Shop Now" afterwards goes straight to that country's retailers.
  // Asked once: after a choice it never shows again (the header still changes
  // it), and closing it without choosing stops it for the rest of the visit.
  useEffect(() => {
    const ASKED = "rd_country_asked";
    try { if (confirmed() || sessionStorage.getItem(ASKED)) return; } catch { return; }
    let timer;
    const ask = () => {
      // wait if something else is open (cart, blink test, another modal)
      if (document.body.style.overflow === "hidden" || document.querySelector('[role="dialog"]')) {
        timer = setTimeout(ask, 4000);
        return;
      }
      if (confirmed()) return;
      try { sessionStorage.setItem(ASKED, "1"); } catch {}
      setProduct(null);
      setAfter(null);
      setStep((s) => s || "country");
    };
    timer = setTimeout(ask, 10000);
    return () => clearTimeout(timer);
  }, []);

  const pick = (code, remember) => {
    const ctx = findCountry(toCtxKey(code));
    if (ctx) changeCountry(ctx, { confirm: remember });
    if (after) { after(code); setAfter(null); }
    setStep(product ? "retailers" : null);
  };

  const code = fromCtxKey(selectedCountry?.key || "saudi");

  return (
    <BuyContext.Provider value={{ openBuy, openCountry }}>
      {children}
      <Modal open={step === "country"} onClose={close} label="Country" className="max-w-[640px]">
        <CountryPicker onPick={pick} onClose={close} />
      </Modal>
      <Modal open={step === "retailers" && !!product} onClose={close} label="Retailers" className="max-w-[470px]">
        {product && (
          <RetailersModal
            product={product}
            code={WTB_BY_CODE[code] ? code : "ksa"}
            onClose={close}
            onChangeCountry={() => setStep("country")}
          />
        )}
      </Modal>
    </BuyContext.Provider>
  );
}
