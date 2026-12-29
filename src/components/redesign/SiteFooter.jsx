"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { useCountry } from "@/context/CountryContext";
import { COUNTRIES_DATA } from "@/utils/countriesData";

const LOGO = "https://cdn.mentholatumarabia.com/images/imgs/muk_logo.webp";

// The channels the current site links to. Facebook and Instagram (in the
// Figma footer) are added here once the brand confirms their URLs.
const SOCIALS = [
  { key: "youtube", href: "https://www.youtube.com/@MentholatumArabia", icon: "/redesign/icon-yt.svg", label: "YouTube" },
  { key: "pinterest", href: "https://www.pinterest.com/mentholatumarabia/", icon: "/redesign/icon-pin.svg", label: "Pinterest" },
];

export default function SiteFooter() {
  const { t, lang } = useTranslation();
  const { selectedCountry, changeCountry } = useCountry();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const p = (path) => `/${lang}${path}`;
  const cols = [
    {
      key: "help",
      items: [
        { k: "contact", href: p("/contact/") },
        { k: "symptom", href: p("/#help-me-choose") },
        { k: "locations", href: p("/where-to-buy/") },
        { k: "blink", href: p("/rohto-find-your-drop/") },
      ],
    },
    {
      key: "company",
      items: [
        { k: "about", href: p("/about/") },
        { k: "science", href: p("/about/#science") },
        { k: "sustain", href: p("/environment/") },
        { k: "faq", href: p("/contact/#faq") },
      ],
    },
    {
      key: "read",
      items: [
        { k: "hub", href: p("/blogs/") },
        { k: "blog", href: p("/blogs/") },
        { k: "research", href: p("/about/#science") },
        { k: "privacy", href: p("/Privacy/") },
      ],
    },
  ];

  const countryName = (c) => {
    const v = t(`rd.countries.${c.key}`);
    return v === `rd.countries.${c.key}` ? c.name : v;
  };

  return (
    <footer className="bg-rd-soft">
      <div className="rd-container pb-8 pt-14">
        <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-[430px_281px_281px_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href={p("/")} prefetch={false} aria-label="Mentholatum Arabia" className="inline-block">
              <img src={LOGO} alt="Mentholatum Arabia" className="h-9 w-auto" loading="lazy" />
            </Link>
            <div className="mt-6 flex items-center gap-3.5">
              <img src="/redesign/badge-1.webp" alt="Accreditation badge" className="h-11 w-auto" loading="lazy" />
              <img src="/redesign/badge-2.webp" alt="Accreditation badge" className="h-11 w-auto" loading="lazy" />
              <img src="/redesign/badge-3.webp" alt="Accreditation badge" className="h-11 w-auto" loading="lazy" />
            </div>
            <p className="mt-6 text-[14px] text-rd-ink">{t("rd.footer.follow")}</p>
            <div className="mt-2.5 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                   className="transition-opacity hover:opacity-70">
                  <img src={s.icon} alt="" className="size-[34px]" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.key} className="flex flex-col gap-2.5">
              <p className="mb-1 text-[12px] font-medium uppercase tracking-[0.14em] text-rd-blue">
                {t(`rd.footer.${c.key}`)}
              </p>
              {c.items.map((it) =>
                it.external ? (
                  <a key={it.k} href={it.href} target="_blank" rel="noopener noreferrer"
                     className="text-[14px] text-rd-ink hover:text-rd-blue">
                    {t(`rd.footer.${it.k}`)}
                  </a>
                ) : (
                  <Link key={it.k} href={it.href} prefetch={false} className="text-[14px] text-rd-ink hover:text-rd-blue">
                    {t(`rd.footer.${it.k}`)}
                  </Link>
                )
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col-reverse items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[12px] text-rd-muted">{t("rd.footer.rights")}</p>
          <div ref={ref} className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="flex items-center gap-2.5 rounded-full border border-rd-muted py-[7px] pe-3.5 ps-[18px] text-[14px] text-rd-muted"
            >
              {selectedCountry?.flag && <img src={selectedCountry.flag} alt="" className="size-4 rounded-full object-cover" />}
              {selectedCountry ? countryName(selectedCountry) : t("rd.nav.country")}
              <img src="/redesign/icon-down.svg" alt="" className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
              <ul className="absolute bottom-12 start-0 z-20 max-h-72 w-60 overflow-y-auto rounded-2xl border border-rd-line bg-white p-2 shadow-[0_12px_40px_rgba(1,32,60,0.12)] lg:end-0 lg:start-auto">
                {COUNTRIES_DATA.map((c) => (
                  <li key={c.key}>
                    <button
                      type="button"
                      onClick={() => { changeCountry(c); setOpen(false); }}
                      className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-start text-[14px] text-rd-ink hover:bg-rd-sky"
                    >
                      <img src={c.flag} alt="" className="size-5 rounded-full object-cover" />
                      {countryName(c)}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
