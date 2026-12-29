"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import { useCountry } from "@/context/CountryContext";
import Link from "next/link";
import { COUNTRIES_DATA } from "@/utils/countriesData";
import { RetailerPanel } from "../wtb/WhereToBuy";

// Mobile chips follow the Figma order (Gulf first).
const CHIP_ORDER = ["saudi", "uae", "qatar", "kuwait", "oman", "bahrain", "jordan", "iraq", "morocco", "mauritius"];
const W = 828;
const H = 500;
const pct = (v, total) => `${(v / total) * 100}%`;

// Positions from the Figma map frame (828 × 500).
const COUNTRIES = [
  { key: "iraq", file: "iraq", pin: [517, 180], label: [604, 90] },
  { key: "jordan", file: "jordan", pin: [500, 188], label: [604, 122] },
  { key: "kuwait", file: "kuwait", pin: [525, 193], label: [604, 154] },
  { key: "bahrain", file: "bahrain", pin: [531, 199], label: [604, 186] },
  { key: "qatar", file: "qatar", pin: [535, 204], label: [604, 218] },
  { key: "uae", file: "uae", pin: [541, 209], label: [604, 250] },
  { key: "saudi", file: "ksa", pin: [513, 212], label: [604, 282] },
  { key: "oman", file: "oman", pin: [543, 219], label: [604, 314] },
  { key: "morocco", file: "morocco", pin: [367, 177], label: [325.5, 138] },
  { key: "mauritius", file: "mauritius", pin: [545, 337], label: [439, 328] },
];

const RINGS = [
  { src: "ring-1", x: 353.1, y: 23.1, w: 315.8, h: 317.8 },
  { src: "ring-2", x: 172.1, y: 0.1, w: 632.8, h: 399.8 },
  { src: "ring-3", x: 12.1, y: 12.1, w: 815.8, h: 487.8 },
  { src: "ring-4", x: 0.1, y: 83.1, w: 9.8, h: 9.8 },
];

function StoresDialog({ country, onClose }) {
  const { t, lang } = useTranslation();
  const { changeCountry } = useCountry();
  const code = country.file;
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const data = COUNTRIES_DATA.find((c) => c.key === country.key);
    if (data) changeCountry(data, { confirm: false }); // browsing the map is not a choice
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, country.key]);
  return (
    <m.div
      className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto bg-[#1c2733]/60 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <m.div
        role="dialog"
        aria-modal="true"
        aria-label={t(`rd.countries.${country.key}`)}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-[456px] flex-col items-center gap-5"
      >
        <div className="relative w-full">
          <RetailerPanel key={code} code={code} className="h-[min(640px,78vh)]" />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("rd.nav.close")}
            autoFocus
            className="absolute -top-2 end-2 flex size-10 items-center justify-center rounded-full bg-white text-rd-navy shadow-md sm:-end-14 sm:top-0"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
        <Link
          href={`/${lang}/where-to-buy/?country=${code}`}
          prefetch={false}
          className="flex h-[49px] items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-rd-navy transition-colors hover:bg-rd-sky"
        >
          {t("rd.map.seeAll")}
          <img src="/redesign/arrow-navy.svg" alt="" className="rd-flip size-4" />
        </Link>
      </m.div>
    </m.div>
  );
}

export default function GlobalPresence() {
  const { t } = useTranslation();
  const [active, setActive] = useState(null);
  return (
    <section id="where-to-buy" className="scroll-mt-20 bg-rd-soft py-10 lg:py-[50px]">
      <div className="rd-container">
        <h2 className="sr-only">{t("rd.map.eyebrow")}</h2>
        <p className="text-center text-[12px] text-rd-muted lg:hidden">{t("rd.map.hintMobile")}</p>
        <div dir="ltr" className="relative mx-auto mt-3 w-full max-w-[828px] lg:mt-0" style={{ aspectRatio: `${W} / ${H}` }}>
          {RINGS.map((r) => (
            <img key={r.src} src={`/redesign/${r.src}.svg`} alt="" aria-hidden="true" className="absolute"
                 style={{ left: pct(r.x, W), top: pct(r.y, H), width: pct(r.w, W), height: pct(r.h, H) }} />
          ))}
          <img src="/redesign/map-lines.svg" alt="" aria-hidden="true" className="absolute inset-0 hidden size-full lg:block" />
          {COUNTRIES.map((c) => (
            <button key={`pin-${c.key}`} type="button" onClick={() => setActive(c)}
                    aria-label={t(`rd.countries.${c.key}`)}
                    className="absolute aspect-square w-[1.2%] min-w-2 transition-transform hover:scale-150"
                    style={{ left: pct(c.pin[0], W), top: pct(c.pin[1], H) }}>
              <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-rd-red/50" style={{ animationDelay: `${(c.pin[0] % 7) * 0.25}s` }} />
              <img src={`/redesign/pin-${c.file}.svg`} alt="" className="relative size-full" />
            </button>
          ))}
          {COUNTRIES.map((c) => (
            <button key={`label-${c.key}`} type="button" onClick={() => setActive(c)}
                    className="absolute hidden items-center gap-1.5 rounded-full border border-[#d3dae1] bg-white py-1 pe-2.5 ps-1 text-[12px] font-medium text-rd-ink shadow-[0_3px_10px_rgba(1,32,60,0.1)] transition-colors hover:border-rd-blue hover:text-rd-blue lg:flex"
                    style={{ left: pct(c.label[0], W), top: pct(c.label[1], H) }}>
              <img src={`/redesign/flag-${c.file}.svg`} alt="" className="size-[18px]" />
              {t(`rd.countries.${c.key}`)}
            </button>
          ))}
          <p className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-rd-navy py-2 pe-3.5 ps-2.5 text-[12px] font-medium text-white lg:flex">
            <img src="/redesign/ellipse-6.svg" alt="" className="size-2" />
            {t("rd.map.hint")}
          </p>
        </div>

        <ul className="rd-rail -mx-5 mt-4 gap-2 px-5 lg:hidden">
          {CHIP_ORDER.map((k) => COUNTRIES.find((c) => c.key === k)).filter(Boolean).map((c) => (
            <li key={`chip-${c.key}`} className="shrink-0">
              <button type="button" onClick={() => setActive(c)}
                      className="flex items-center gap-1.5 rounded-full border border-[#d3dae1] bg-white py-1 pe-2.5 ps-1 text-[12px] font-medium text-rd-ink">
                <img src={`/redesign/flag-${c.file}.svg`} alt="" className="size-[18px]" />
                {t(`rd.countries.${c.key}`)}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <AnimatePresence>{active && <StoresDialog country={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
}
