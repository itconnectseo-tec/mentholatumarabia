"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X, Globe, ChevronDown, Check, Search, ShoppingBag } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import { COUNTRIES_DATA } from "../utils/countriesData";
import { useCountry } from "../context/CountryContext";

function MobileNavLink({ href, onClick, children, isActive }) {
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onClick}
      className={`flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
        isActive
          ? "text-[#0067B1] bg-blue-50"
          : "text-gray-700 hover:text-[#0067B1] hover:bg-gray-50"
      }`}
    >
      {children}
      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0067B1] shrink-0" />}
    </Link>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const { selectedCountry, changeCountry } = useCountry();
  const selectedRegion = selectedCountry;
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const { t, changeLang, lang, isLangChanging } = useTranslation();

  const storeRef = useRef(null);
  const langRef = useRef(null);
  const regionRef = useRef(null);

  const isRtl = lang === "ar";
  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (storeRef.current && !storeRef.current.contains(event.target)) setStoreOpen(false);
      if (langRef.current && !langRef.current.contains(event.target)) setLangOpen(false);
      if (regionRef.current && !regionRef.current.contains(event.target)) setRegionOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      return () => {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [mobileOpen]);

  const storeDropdownLinks = [
    { name: t("nav.shop"),   href: `/${lang}/shop` },
    { name: t("nav.brands"), href: `/${lang}/brands` },
  ];

  const navLinks = [
    { name: t("nav.home"),    href: `/${lang}` },
    { name: t("nav.store"),   href: `/${lang}/shop`, dropdown: storeDropdownLinks },
    { name: t("nav.about"),   href: `/${lang}/about` },
    { name: t("nav.blogs"),   href: `/${lang}/blogs` },
    { name: t("nav.contact"), href: `/${lang}/contact` },
    { name: t("nav.blinkTest"), href: `https://blinktest.mentholatumarabia.com/` },


  ];

  const languages = [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
  ];

  return (
    <>
      <AnimatePresence>
        {isLangChanging && (
          <m.div
            key="lang-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-sm"
          >
            <div className="w-10 h-10 rounded-full border-3 border-[#0067B1]/20 border-t-[#0067B1] animate-spin" />
          </m.div>
        )}
      </AnimatePresence>

      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "backdrop-blur-md bg-white/80 border-gray-200/50 shadow-sm py-0"
            : "bg-white border-transparent py-1"
        }`}
      >
        <div className="mx-auto flex page-width w-full items-center justify-between px-4 relative h-14">
          {/* Brand Logo — left */}
          <Link href={`/${lang}`} className="flex flex-col items-start z-10">
            <img
              loading="eager"
              src="https://cdn.mentholatumarabia.com/images/imgs/muk_logo.webp"
              width={250}
              height={48}
              sizes="(max-width: 640px) 180px, (max-width: 768px) 220px, 250px"
              className="w-28 sm:w-32 md:w-36 transition-transform duration-300 hover:scale-[1.02]"
              alt="Mentholatum Logo"
            />
            <span className="text-[10px] text-gray-400 font-medium tracking-wide mt-0.5 ps-0.5">
              a ROHTO company
            </span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors relative z-50 cursor-pointer"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={mobileOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </m.span>
            </AnimatePresence>
          </button>

          {/* Desktop Nav Links — absolutely centered */}
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center font-medium text-gray-800">
            <ul className="flex items-center gap-1 xl:gap-2 rtl:space-x-reverse">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const isStore = !!link.dropdown;

                if (isStore) {
                  return (
                    <li key={link.href} ref={storeRef} className="relative">
                      <button
                        onClick={() => setStoreOpen(!storeOpen)}
                        className={`flex items-center gap-1 px-4 py-2.5 rounded-full transition-all text-sm font-semibold select-none cursor-pointer hover:bg-gray-100/70 ${
                          storeOpen ? "text-[#0067B1] bg-gray-100/80" : "text-gray-800"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${storeOpen ? "rotate-180" : ""}`} />
                      </button>

                      <AnimatePresence>
                        {storeOpen && (
                          <m.div
                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 z-60 origin-top-left"
                          >
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                prefetch={false}
                                onClick={() => setStoreOpen(false)}
                                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#0067B1] hover:bg-gray-50 rounded-xl transition-all"
                              >
                                {item.name}
                              </Link>
                            ))}
                          </m.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <li key={link.href} className="relative">
                    <Link
                      href={link.href}
                      prefetch={false}
                      className={`relative px-4 py-2.5 rounded-full text-sm font-semibold transition-all hover:bg-gray-100/70 block ${
                        isActive ? "text-[#0067B1]" : "text-gray-800"
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#0067B1] rounded-full" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right-side utilities — right */}
          <div className="hidden lg:flex items-center gap-1 z-10">
              {/* Search */}
              {/* <button
                className="p-2.5 rounded-full hover:bg-gray-100/70 text-gray-700 cursor-pointer transition-colors"
                aria-label="Search"
              >
                <Search className="w-4.5 h-4.5" />
              </button> */}


              {/* Language Selector */}
              <div ref={langRef} className="relative">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className={`flex items-center gap-1.5 p-2.5 rounded-full transition-all cursor-pointer hover:bg-gray-100/70 ${
                    langOpen ? "text-[#0067B1] bg-gray-100/80" : "text-gray-700"
                  }`}
                  aria-label="Language Selector"
                >
                  <Globe className="w-4.5 h-4.5" />
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <m.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute top-full right-0 mt-2 w-36 bg-white border border-gray-100 rounded-2xl shadow-xl p-1.5 z-60 origin-top-right text-sm"
                    >
                      {languages.map(({ code, label }) => (
                        <button
                          key={code}
                          onClick={() => { changeLang(code); setLangOpen(false); }}
                          className={`flex items-center justify-between w-full px-4 py-2.5 rounded-xl font-medium transition-all cursor-pointer ${
                            lang === code ? "text-[#0067B1] bg-blue-50/50" : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <span>{label}</span>
                          {lang === code && <Check className="w-4 h-4 stroke-[3px]" />}
                        </button>
                      ))}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Region selector */}
              <div ref={regionRef} className="relative">
                <button
                  onClick={() => setRegionOpen(!regionOpen)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-full hover:bg-gray-100/70 text-gray-700 text-xs font-semibold cursor-pointer transition-colors ${regionOpen ? "bg-gray-100/80" : ""}`}
                  aria-label="Region selector"
                >
                  <img src={selectedRegion.flag} alt={selectedRegion.name} className="w-4 h-4 rounded-full object-cover" />
                  <span>{selectedRegion.name}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${regionOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {regionOpen && (
                    <m.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute top-full right-0 mt-2 w-52 bg-white border border-gray-100 rounded-2xl shadow-xl p-1.5 z-60 origin-top-right max-h-72 overflow-y-auto"
                    >
                      {COUNTRIES_DATA.map((country) => (
                        <button
                          key={country.key}
                          onClick={() => { changeCountry(country); setRegionOpen(false); }}
                          className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                            selectedRegion.key === country.key ? "text-[#0067B1] bg-blue-50/50" : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <img src={country.flag} alt={country.name} className="w-5 h-5 rounded-full object-cover shrink-0" />
                          <span className="flex-1 text-start">{country.name}</span>
                          {selectedRegion.key === country.key && <Check className="w-4 h-4 stroke-[3px] shrink-0" />}
                        </button>
                      ))}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Backdrop */}
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={closeMobile}
                className="fixed inset-0 bg-black z-40 lg:hidden"
              />

              {/* Drawer */}
              <m.div
                initial={{ x: isRtl ? "-100%" : "100%" }}
                animate={{ x: 0 }}
                exit={{ x: isRtl ? "-100%" : "100%" }}
                transition={{ type: "tween", duration: 0.28, ease: [0.32, 0, 0.67, 0] }}
                className={`fixed top-0 bottom-0 ${isRtl ? "left-0" : "right-0"} w-72 sm:w-80 bg-white z-50 flex flex-col lg:hidden shadow-2xl`}
              >
                {/* Drawer Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
                  <div className="flex flex-col items-start">
                    <img
                      src="https://cdn.mentholatumarabia.com/images/imgs/muk_logo.webp"
                      width={130}
                      height={25}
                      loading="eager"
                      alt="Mentholatum Logo"
                    />
                    <span className="text-[9px] text-gray-400 font-medium tracking-wide mt-0.5">
                      a ROHTO company
                    </span>
                  </div>
                  <button
                    onClick={closeMobile}
                    className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer Nav Links */}
                <div className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-1">
                  {navLinks.map((link) =>
                    link.dropdown ? (
                      <div key={link.href}>
                        <MobileNavLink
                          href={link.href}
                          onClick={closeMobile}
                          isActive={pathname === link.href}
                        >
                          {link.name}
                        </MobileNavLink>
                        <div className="ms-4 mt-0.5 flex flex-col gap-0.5">
                          {link.dropdown.map((item) => (
                            <MobileNavLink
                              key={item.href}
                              href={item.href}
                              onClick={closeMobile}
                              isActive={pathname === item.href}
                            >
                              {item.name}
                            </MobileNavLink>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <MobileNavLink
                        key={link.href}
                        href={link.href}
                        onClick={closeMobile}
                        isActive={pathname === link.href}
                      >
                        {link.name}
                      </MobileNavLink>
                    )
                  )}
                </div>

                {/* Drawer Language Switcher */}
                <div className="px-4 py-5 border-t border-gray-100 shrink-0">
                  <p className="text-[11px] uppercase font-extrabold tracking-widest text-gray-400 mb-3 px-1">
                    {t("nav.lang")}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.map(({ code, label }) => (
                      <button
                        key={code}
                        onClick={() => { changeLang(code); closeMobile(); }}
                        className={`py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer text-center ${
                          lang === code
                            ? "bg-blue-50 text-[#0067B1] border border-blue-100"
                            : "bg-gray-50 text-gray-600 border border-transparent hover:bg-gray-100"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </m.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
