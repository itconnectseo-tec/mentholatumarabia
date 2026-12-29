"use client";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { useCountry, findCountry } from "@/context/CountryContext";
import { WTB, WTB_BY_CODE, TOTAL_RETAILERS, MAP_POS, toCtxKey, fromCtxKey, initials } from "./retailers";
import { Breadcrumb, Flag, fmt } from "../shared";
import { useBuy, countryName } from "../buy/BuyFlow";
import { useReveal } from "../motion";

const R = "/redesign";
const BRAND_LABEL = { heat: "Deep Heat", freeze: "Deep Freeze", relief: "Deep Relief", rohto: "Rohto", hada: "Hada Labo Tokyo" };

function Logo({ r }) {
  if (r.logo) {
    return (
      <span className="relative size-11 shrink-0 overflow-hidden rounded-[12px] border border-rd-line bg-white">
        <img src={`${R}/wtb/logo-${r.logo}.webp`} alt="" className="absolute inset-0 size-full object-contain" />
      </span>
    );
  }
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#e8f5ee] text-[14px] font-semibold text-[#1e7a46]">
      {initials(r.name)}
    </span>
  );
}

function RetailerRow({ r, soon = r.soon }) {
  const { t } = useTranslation();
  const [note, setNote] = useState(false);
  const store = r.channel === "store";
  return (
    <li className="flex items-center gap-3.5 border-b border-[#e9edf2] py-3.5 last:border-b-0">
      <Logo r={r} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium text-rd-ink">{r.name}</p>
        <p className="text-[12px] text-rd-muted">
          {note ? t("rd.buy.linkSoon") : `${t(`rd.wtb.type.${r.type}`)} · ${t(`rd.wtb.channel.${r.channel}`)}`}
        </p>
      </div>
      {soon ? (
        <span className="shrink-0 rounded-full bg-[#fff1e6] px-2.5 py-1.5 text-[12px] font-medium text-[#c2620a]">{t("rd.wtb.soon")}</span>
      ) : (
        <a
          href={r.url || "#"}
          target={r.url ? "_blank" : undefined}
          rel="noopener noreferrer"
          onClick={(e) => { if (!r.url) { e.preventDefault(); setNote(true); } }}
          className="group flex shrink-0 items-center gap-1.5 rounded-full border border-[#b1cce5] py-2 ps-3.5 pe-3 text-[13px] font-medium text-rd-blue transition-colors hover:border-rd-blue hover:bg-rd-blue hover:text-white"
        >
          {store ? t("rd.wtb.stores") : t("rd.wtb.visit")}
          {store ? (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="9.5" r="2.3" fill="currentColor" /></svg>
          ) : (
            <img src={`${R}/wtb/external.svg`} alt="" className="rd-flip size-4 group-hover:brightness-0 group-hover:invert" />
          )}
        </a>
      )}
    </li>
  );
}

export function RetailerPanel({ code, className = "", fixedHeight = true }) {
  const { t } = useTranslation();
  const c = WTB_BY_CODE[code];
  const [filter, setFilter] = useState("all");
  const [brand, setBrand] = useState(null); // null = every brand
  useEffect(() => { setBrand(null); }, [code]);
  // retailers for the chosen brand: those selling it, then those listing it soon
  const pool = useMemo(() => {
    if (!brand) return c.retailers.map((r) => ({ r, soon: !!r.soon }));
    return c.retailers
      .filter((r) => (r.brands || []).includes(brand) || (r.soonBrands || []).includes(brand))
      .map((r) => ({ r, soon: !(r.brands || []).includes(brand) }))
      .sort((a, b) => a.soon - b.soon);
  }, [c, brand]);
  const counts = useMemo(() => ({
    all: pool.length,
    online: pool.filter(({ r }) => r.channel !== "store").length,
    store: pool.filter(({ r }) => r.channel !== "online").length,
  }), [pool]);
  const list = pool.filter(({ r }) => filter === "all" || (filter === "online" ? r.channel !== "store" : r.channel !== "online"));
  const summary = c.brands.length === 1
    ? fmt(t("rd.wtb.summaryOne"), { r: c.retailers.length })
    : fmt(t("rd.wtb.summary"), { r: c.retailers.length, b: c.brands.length });
  const tabs = [["all", t("rd.wtb.all")], ["online", t("rd.wtb.online")], ["store", t("rd.wtb.inStore")]];
  return (
    <div className={`flex flex-col gap-[18px] rounded-[20px] border border-rd-line bg-white p-5 shadow-[0_12px_16px_rgba(1,32,60,0.06)] sm:p-7 ${fixedHeight ? "lg:h-[640px]" : ""} ${className}`}>
      <div className="flex items-center gap-3.5">
        <Flag code={code} size={44} variant="big" />
        <div className="min-w-0 flex-1">
          <h2 className="text-[19px] font-semibold leading-[1.25] text-rd-navy sm:text-[21px]">{countryName(t, code, true)}</h2>
          <p className="text-[13px] text-rd-muted">{summary}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#e8f5ee] px-2.5 py-[5px] text-[12px] font-medium text-[#1e7a46]">
          <span className="size-1.5 rounded-full bg-[#1e7a46]" />{t("rd.wtb.available")}
        </span>
      </div>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-rd-muted">{t("rd.wtb.brandsSold")}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {c.brands.map((b) => {
            const on = brand === b;
            return (
              <button
                key={b}
                type="button"
                aria-pressed={on}
                onClick={() => { setBrand(on ? null : b); setFilter("all"); }}
                className={`rounded-full border px-[11px] py-[5px] text-[12px] font-medium transition-colors ${
                  on ? "border-rd-blue bg-rd-blue text-white" : "border-[#d6e6f5] bg-rd-sky text-rd-blue hover:border-rd-blue/60"
                }`}
              >
                {BRAND_LABEL[b]}
              </button>
            );
          })}
        </div>
      </div>
      <div role="tablist" className="flex gap-1 rounded-[12px] bg-[#f1f4f8] p-1">
        {tabs.map(([k, label]) => {
          const on = filter === k;
          const n = counts[k];
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={on}
              disabled={n === 0}
              onClick={() => setFilter(k)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-[9px] px-3 py-2 text-[13px] transition-all ${
                on ? "bg-white font-medium text-rd-navy shadow-[0_1px_3px_rgba(1,32,60,0.08)]" : n === 0 ? "text-[#b9c0c7]" : "text-[#4a5560] hover:text-rd-navy"
              }`}
            >
              {label}
              <span className={`rounded-full px-[7px] py-px text-[11px] font-medium ${on ? "bg-rd-blue text-white" : "bg-rd-line"}`}>{n}</span>
            </button>
          );
        })}
      </div>
      <ul className="-mt-1 min-h-0 flex-1 overflow-y-auto pe-1">
        {list.map(({ r, soon }, i) => <RetailerRow key={`${code}-${brand}-${r.name}-${i}`} r={r} soon={soon} />)}
        {list.length === 0 && <li className="py-8 text-center text-[14px] text-rd-muted">{t("rd.wtb.emptyFilter")}</li>}
      </ul>
      <p className="text-[12px] text-rd-muted">{t("rd.wtb.note")}</p>
    </div>
  );
}

function WtbMap({ selected, onSelect, compact = false }) {
  const { t } = useTranslation();
  const [ref, show] = useReveal(0.25);
  return (
    <div ref={ref} className="relative h-[640px] w-[760px] overflow-hidden rounded-[20px] border border-rd-line bg-gradient-to-b from-rd-sky to-white">
      <img src={`${R}/wtb/dots.svg`} alt="" aria-hidden="true" className="absolute max-w-none" style={{ left: -601, top: -221, width: 1656, height: 1000 }} />
      <svg className={`absolute inset-0 ${compact ? "hidden" : ""}`} width="760" height="640" aria-hidden="true">
        {Object.entries(MAP_POS).map(([code, p]) => {
          const on = code === selected;
          const [px, py] = [p.pin[0] + 18, p.pin[1] + 18];
          const left = code === "morocco";
          const lx = left ? p.label[0] + 50 : p.label[0];
          const ly = p.label[1] + 17;
          const d = code === "mauritius" ? `M${px} ${py} L${lx} ${ly}` : `M${px} ${py} L${left ? px : lx - 30} ${ly} L${lx} ${ly}`;
          return (
            <path
              key={code}
              d={d}
              fill="none"
              stroke={on ? "#e4242c" : "#5394c0"}
              strokeWidth={on ? 1.5 : 1}
              strokeDasharray={on ? "0" : "3 3"}
              opacity={show ? (on ? 1 : 0.7) : 0}
              style={{ transition: "opacity .8s ease .3s" }}
            />
          );
        })}
      </svg>
      {Object.entries(MAP_POS).map(([code, p]) => {
        const on = code === selected;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onSelect(code)}
            aria-label={countryName(t, code)}
            className="absolute size-9"
            style={{ left: p.pin[0], top: p.pin[1] }}
          >
            {on && <span className="absolute inset-[3px] rounded-full bg-[#e4242c]/15" />}
            {on && <span className="absolute inset-[6px] animate-ping rounded-full bg-[#e4242c]/25" />}
            <span className={`absolute inset-[12px] rounded-full border-[2.5px] bg-white transition-transform ${on ? "border-[#e4242c]" : "border-rd-blue hover:scale-150"}`} />
          </button>
        );
      })}
      {Object.entries(MAP_POS).map(([code, p], i) => {
        const on = code === selected;
        if (compact && !on) return null;
        const pos = compact ? { left: p.pin[0] + 30, top: p.pin[1] - 4 } : { left: p.label[0], top: p.label[1] };
        return (
          <button
            key={code}
            type="button"
            onClick={() => onSelect(code)}
            className={`absolute flex items-center gap-2 rounded-full py-1.5 ps-1.5 pe-3 text-[13px] transition-all duration-500 ${
              on ? "bg-rd-navy font-semibold text-white shadow-[0_4px_12px_rgba(1,32,60,0.25)]" : "border border-[#d3dae1] bg-white font-medium text-rd-ink shadow-[0_4px_12px_rgba(1,32,60,0.08)] hover:border-rd-blue"
            }`}
            style={{ ...pos, opacity: show ? 1 : 0, transform: show ? "none" : "translateY(8px)", transitionDelay: `${0.2 + i * 0.05}s` }}
          >
            <Flag code={code} size={22} />
            {countryName(t, code)}
          </button>
        );
      })}
      <div className={`absolute start-[23px] top-[575px] items-center ${compact ? "hidden" : "flex"} gap-2.5 rounded-full border border-rd-line bg-white py-2.5 ps-3 pe-4 text-[13px]`}>
        <span className="size-2.5 rounded-full border-2 border-rd-blue" />
        <span className="font-medium text-rd-navy">{fmt(t("rd.wtb.legend"), { c: WTB.length, r: TOTAL_RETAILERS })}</span>
        <span className="h-3.5 w-px bg-[#d3dae1]" />
        <span className="text-rd-muted">{t("rd.wtb.tap")}</span>
      </div>
    </div>
  );
}

/** Desktop: the full 760×640 map, scaled to fit. Mobile: a close crop around the Gulf. */
function FitMap(props) {
  const box = useRef(null);
  const [w, setW] = useState(760);
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const compact = w < 640;
  if (compact) {
    const h = Math.round(w * 0.81);
    return (
      <div ref={box} dir="ltr" className="relative w-full overflow-hidden rounded-[20px] border border-rd-line bg-rd-sky" style={{ height: h }}>
        <div className="absolute" style={{ width: 760, height: 640, left: w / 2 - 450, top: h / 2 - 210 }}>
          <WtbMap {...props} compact />
        </div>
      </div>
    );
  }
  const scale = Math.min(1, w / 760);
  return (
    <div ref={box} className="w-full" style={{ height: 640 * scale }}>
      <div dir="ltr" style={{ width: 760, height: 640, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
        <WtbMap {...props} />
      </div>
    </div>
  );
}

export default function WhereToBuy() {
  const { t, lang } = useTranslation();
  const { selectedCountry, changeCountry } = useCountry();
  const { openCountry } = useBuy();
  const [picked, setCode] = useState(null);
  const panelRef = useRef(null);
  const fromUrl = useSyncExternalStore(
    () => () => {},
    () => { try { return new URLSearchParams(window.location.search).get("country"); } catch { return null; } },
    () => null,
  );
  const ctxCode = fromCtxKey(selectedCountry?.key || "saudi");
  const code = picked || (WTB_BY_CODE[fromUrl] ? fromUrl : WTB_BY_CODE[ctxCode] ? ctxCode : "ksa");

  const select = (c, scroll = false) => {
    setCode(c);
    const ctx = findCountry(toCtxKey(c));
    if (ctx) changeCountry(ctx);
    if (scroll && panelRef.current) panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div data-rv-root className="pb-16 pt-6 lg:pb-20 lg:pt-7">
      <div className="rd-container">
        <Breadcrumb items={[{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t("rd.crumbs.locations") }]} />
        <div className="mt-6 flex flex-col gap-6 lg:mt-[38px] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[667px]">
            <p className="text-[12px] font-semibold tracking-[0.1em] text-rd-blue">{t("rd.wtb.eyebrow")}</p>
            <h1 className="mt-2 text-[32px] font-medium leading-[1.2] text-rd-navy lg:text-[48px] lg:leading-[58px]">{t("rd.wtb.title")}</h1>
            <p className="mt-3 text-[16px] leading-[1.6] text-rd-muted lg:mt-3 lg:max-w-[640px] lg:text-[17px] lg:leading-[28px]">
              <span className="hidden lg:inline">{t("rd.wtb.text")}</span>
              <span className="lg:hidden">{t("rd.wtb.textShort")}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => openCountry((c) => select(c))}
            className="flex items-center gap-2.5 self-stretch rounded-full border border-[#d3dae1] bg-white py-2 ps-2 pe-4 text-start transition-colors hover:border-rd-blue lg:mb-16 lg:self-auto"
          >
            <Flag code={code} size={32} variant="big" />
            <span className="flex-1">
              <span className="block text-[11px] text-rd-muted">{t("rd.wtb.shoppingFrom")}</span>
              <span className="block text-[15px] font-semibold text-rd-navy">{countryName(t, code, true)}</span>
            </span>
            <span className="flex items-center gap-1 rounded-full bg-rd-sky py-1.5 ps-3 pe-2.5 text-[13px] font-medium text-rd-blue">
              {t("rd.wtb.change")}
              <img src={`${R}/wtb/chev-d.svg`} alt="" className="size-4" />
            </span>
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-6 lg:mt-6 lg:flex-row">
          <div className="lg:w-[760px] lg:shrink-0">
            <FitMap selected={code} onSelect={(c) => select(c)} />
            <div className="-mx-5 mt-3.5 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden">
              {WTB.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => select(c.code)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border py-1 ps-1 pe-3 text-[13px] ${c.code === code ? "border-rd-navy bg-rd-navy text-white" : "border-[#d3dae1] bg-white text-rd-ink"}`}
                >
                  <Flag code={c.code} size={22} />{countryName(t, c.code)}
                </button>
              ))}
            </div>
          </div>
          <div ref={panelRef} className="min-w-0 flex-1 scroll-mt-24">
            <h2 className="mb-4 text-[22px] font-medium text-rd-navy lg:hidden">{t("rd.wtb.chooseCountry")}</h2>
            <RetailerPanel key={code} code={code} className="lg:max-h-[680px]" />
          </div>
        </div>

        <h2 className="mt-14 text-[24px] font-medium text-rd-navy lg:mt-16 lg:text-[28px]">{t("rd.wtb.allCountries")}</h2>
        <p className="mt-1 text-[15px] text-rd-muted">{t("rd.wtb.allText")}</p>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[38px] lg:grid-cols-5 lg:gap-4">
          {WTB.map((c) => {
            const on = c.code === code;
            return (
              <li key={c.code}>
                <button
                  type="button"
                  onClick={() => select(c.code, true)}
                  className={`flex w-full items-center gap-3.5 rounded-[16px] p-[18px] text-start transition-all ${
                    on ? "border-2 border-rd-blue bg-rd-sky" : "border border-rd-line bg-white hover:-translate-y-0.5 hover:border-rd-blue/50 hover:shadow-[0_10px_24px_rgba(1,32,60,0.07)]"
                  }`}
                >
                  <Flag code={c.code} size={40} variant="big" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-rd-navy">{countryName(t, c.code)}</span>
                    <span className="block text-[12px] text-rd-muted">{fmt(t("rd.buy.retailers"), { n: c.retailers.length })}</span>
                  </span>
                  <img src={`${R}/wtb/chev-r.svg`} alt="" className="rd-flip size-4" />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 flex flex-col items-start gap-6 rounded-[24px] bg-rd-navy p-7 text-white lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-[640px]">
            <h2 className="text-[24px] font-medium lg:text-[32px]">{t("rd.wtb.helpTitle")}</h2>
            <p className="mt-2 text-[15px] leading-[1.55] text-white/80">{t("rd.wtb.helpText")}</p>
          </div>
          <Link href={`/${lang}/contact/`} prefetch={false} className="inline-flex h-[50px] items-center rounded-full bg-white px-6 text-[16px] font-medium text-rd-navy transition-colors hover:bg-rd-sky">
            {t("rd.wtb.contact")}
          </Link>
        </div>
      </div>
    </div>
  );
}
