"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { useCart } from "./cart/Cart";
import { useTranslation } from "@/context/LanguageContext";
import { useCountry } from "@/context/CountryContext";
import { COUNTRIES_DATA } from "@/utils/countriesData";

const LOGO = "https://cdn.mentholatumarabia.com/images/imgs/muk_logo.webp";

const SHORT = {
  saudi: "KSA", uae: "UAE", qatar: "QAT", kuwait: "KWT", oman: "OMN", bahrain: "BHR",
  jordan: "JOR", iraq: "IRQ", morocco: "MAR", egypt: "EGY", palestine: "PSE", pakistan: "PAK", libya: "LBY",
};

function LocaleMenu({ onDone, compact = false }) {
  const { t, lang, changeLang } = useTranslation();
  const { selectedCountry, changeCountry } = useCountry();
  return (
    <div className={compact ? "" : "w-72 p-4"}>
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-rd-blue">{t("rd.nav.language")}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[
          { code: "en", label: "English" },
          { code: "ar", label: "العربية" },
        ].map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => { changeLang(l.code); onDone?.(); }}
            className={`h-10 rounded-full border text-[14px] transition-colors ${
              lang === l.code ? "border-rd-blue bg-rd-blue text-white" : "border-rd-line text-rd-ink hover:border-rd-blue"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
      <p className="mt-5 text-[12px] font-medium uppercase tracking-[0.14em] text-rd-blue">{t("rd.nav.country")}</p>
      <ul className="mt-2 max-h-64 overflow-y-auto">
        {COUNTRIES_DATA.map((c) => (
          <li key={c.key}>
            <button
              type="button"
              onClick={() => { changeCountry(c); onDone?.(); }}
              className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-start text-[14px] hover:bg-rd-sky ${
                selectedCountry?.key === c.key ? "font-medium text-rd-blue" : "text-rd-ink"
              }`}
            >
              <img src={c.flag} alt="" className="size-5 rounded-full object-cover" />
              <span className="flex-1">{t(`rd.countries.${c.key}`) !== `rd.countries.${c.key}` ? t(`rd.countries.${c.key}`) : c.name}</span>
              {selectedCountry?.key === c.key && <span className="size-1.5 rounded-full bg-rd-blue" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Currency shown next to the country, as in the Figma header ("KSA(SAR)").
const CUR = { saudi: "SAR", uae: "AED", qatar: "QAR", kuwait: "KWD", oman: "OMR", bahrain: "BHD", jordan: "JOD", iraq: "IQD", morocco: "MAD", mauritius: "MUR", egypt: "EGP", palestine: "ILS", pakistan: "PKR", libya: "LYD" };

function SearchPanel({ open, onClose }) {
  const { t, lang } = useTranslation();
  const [q, setQ] = useState("");
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  const go = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    // A real link click, so the normal navigation (and the draft's page map) handles it.
    const a = document.createElement("a");
    a.href = `/${lang}/shop/?q=${encodeURIComponent(term)}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    onClose();
  };
  const quick = ["Deep Heat", "Deep Freeze", "Hada Labo", "Rohto"];
  return (
    <AnimatePresence>
      {open && (
        <>
          <m.button type="button" aria-label={t("rd.nav.close")} onClick={onClose} className="fixed inset-0 top-16 z-40 bg-rd-navy/25 lg:top-[72px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <m.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-rd-line bg-white py-5 shadow-[0_18px_40px_rgba(1,32,60,0.08)] lg:top-[72px] lg:py-8"
          >
            <form role="search" onSubmit={go} className="mx-auto max-w-[880px] px-5">
              <label className="flex h-14 items-center gap-3 rounded-full border border-[#d3dae1] px-5 focus-within:border-rd-blue">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="shrink-0 text-rd-muted"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                <span className="sr-only">{t("rd.search.label")}</span>
                <input autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("rd.search.placeholder")} className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-rd-ink outline-none placeholder:text-rd-muted" />
                <button type="submit" className="shrink-0 rounded-full bg-rd-blue px-5 py-2 text-[14px] font-medium text-white">{t("rd.search.go")}</button>
              </label>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px]">
                <span className="text-rd-muted">{t("rd.search.popular")}</span>
                {quick.map((w) => (
                  <button key={w} type="button" onClick={() => setQ(w)} className="rounded-full bg-rd-sky px-3 py-1.5 text-rd-blue hover:bg-rd-blue hover:text-white">{w}</button>
                ))}
              </div>
            </form>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function SiteHeader() {
  const { t, lang, isLangChanging } = useTranslation();
  const { selectedCountry } = useCountry();
  const pathname = usePathname() || "";
  const [localeOpen, setLocaleOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mLocale, setMLocale] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count: cartCount, openDrawer } = useCart();
  const localeRef = useRef(null);

  const links = [
    { key: "home", href: `/${lang}/`, match: (p) => p === `/${lang}` || p === `/${lang}/` || /\/(index|ar)\.html$/.test(p) },
    { key: "store", href: `/${lang}/shop/`, match: (p) => /(\/|-)(shop|brands?|product|categories|rohto-find-your-drop|blink-test)([/.-]|$)/.test(p) },
    { key: "locations", href: `/${lang}/where-to-buy/`, match: (p) => p.includes("where-to-buy") },
    { key: "about", href: `/${lang}/about/`, match: (p) => p.includes("/about") },
    { key: "blog", href: `/${lang}/blogs/`, match: (p) => p.includes("/blogs") },
    { key: "contact", href: `/${lang}/contact/`, match: (p) => p.includes("/contact") },
  ];

  useEffect(() => {
    const close = (e) => {
      if (localeRef.current && !localeRef.current.contains(e.target)) setLocaleOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const short = SHORT[selectedCountry?.key] || selectedCountry?.name || "";

  return (
    <>
      <AnimatePresence>
        {isLangChanging && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-sm"
          >
            <div className="size-10 animate-spin rounded-full border-[3px] border-rd-blue/20 border-t-rd-blue" />
          </m.div>
        )}
      </AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-rd-line bg-white lg:h-[72px]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-8 xl:px-20">
          <Link href={`/${lang}/`} prefetch={false} className="shrink-0" aria-label="Mentholatum Arabia">
            <img src={LOGO} alt="Mentholatum Arabia" className="h-9 w-auto lg:h-9 xl:h-11" width={229} height={44} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-9">
            {links.map((l) => {
              const active = l.match(pathname);
              return (
                <Link
                  key={l.key}
                  href={l.href}
                  prefetch={false}
                  className={`group relative flex flex-col items-center gap-1 whitespace-nowrap text-[14px] ${
                    active ? "font-medium text-rd-blue" : "text-rd-ink hover:text-rd-blue"
                  }`}
                >
                  {t(`rd.nav.${l.key}`)}
                  <span
                    className={`h-[1.5px] bg-rd-blue transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 lg:gap-2">
            <button type="button" onClick={() => setSearchOpen((v) => !v)} aria-label={t("rd.search.open")} aria-expanded={searchOpen} className="flex size-10 items-center justify-center text-rd-ink hover:text-rd-blue">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
            <button type="button" onClick={openDrawer} aria-label={t("rd.cart.title")} className="relative flex size-10 items-center justify-center text-rd-ink hover:text-rd-blue">
              <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.6 8H6.1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="9.5" cy="19.5" r="1.3" fill="currentColor" /><circle cx="17" cy="19.5" r="1.3" fill="currentColor" /></svg>
              {cartCount > 0 && <span className="absolute end-0.5 top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-rd-red px-1 text-[11px] font-semibold leading-[18px] text-white">{cartCount}</span>}
            </button>
            <div ref={localeRef} className="relative hidden lg:ms-2 lg:block">
              <button
                type="button"
                onClick={() => setLocaleOpen((v) => !v)}
                aria-expanded={localeOpen}
                className="flex items-center gap-1.5 border-s border-rd-line ps-[18px] text-[14px] text-rd-ink"
              >
                <img src="/redesign/icon-globe.svg" alt="" className="size-4" />
                <span dir="ltr">{short}{CUR[selectedCountry?.key] ? `(${CUR[selectedCountry.key]})` : ""}</span>
                <img src="/redesign/icon-down-1.svg" alt="" className={`size-3 transition-transform ${localeOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {localeOpen && (
                  <m.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute end-0 top-10 rounded-2xl border border-rd-line bg-white shadow-[0_12px_40px_rgba(1,32,60,0.12)]"
                  >
                    <LocaleMenu onDone={() => setLocaleOpen(false)} />
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="flex size-10 items-center justify-center lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label={t("rd.nav.menu")}
            >
              <span className="flex w-5 flex-col gap-[5px]">
                <span className="h-[1.5px] w-full bg-rd-ink" />
                <span className="h-[1.5px] w-full bg-rd-ink" />
                <span className="h-[1.5px] w-full bg-rd-ink" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {menuOpen && (
          <m.div
            className="fixed inset-0 z-[60] flex flex-col bg-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex h-16 items-center justify-between px-4">
              <img src={LOGO} alt="Mentholatum Arabia" className="h-8 w-auto" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t("rd.nav.close")}
                className="flex size-10 items-center justify-center text-rd-ink"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </button>
            </div>
            <div className="flex flex-1 flex-col overflow-y-auto px-4 pb-8 pt-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {links.map((l, i) => (
                  <m.div
                    key={l.key}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={l.href}
                      prefetch={false}
                      onClick={() => setMenuOpen(false)}
                      className={`block border-b border-rd-line py-[10px] text-[32px] leading-[1.3] ${
                        l.match(pathname) ? "text-rd-blue" : "text-rd-ink"
                      }`}
                    >
                      {t(`rd.nav.${l.key}`)}
                    </Link>
                  </m.div>
                ))}
              </nav>
              <div className="mt-auto pt-10">
                <button
                  type="button"
                  onClick={() => setMLocale((v) => !v)}
                  aria-expanded={mLocale}
                  className="flex items-center gap-1.5 text-[14px] text-[#707070]"
                >
                  {short} · {lang === "ar" ? "العربية" : "English"}
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" className={`transition-transform ${mLocale ? "rotate-180" : ""}`}><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                {mLocale && (
                  <div className="mt-4">
                    <LocaleMenu compact onDone={() => setMenuOpen(false)} />
                  </div>
                )}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
