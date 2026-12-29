"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import { BRANDS, STAGE_ORDER, brandHref } from "../brands";
import { RdButton } from "../ui";

// Vertical offsets of the five packs in the stage arc (Figma: 50 / 0 / -33 / 0 / 50).
const ARC = [83, 33, 0, 33, 83];

function Stage({ lang, t, open = true }) {
  return (
    <div className="relative w-full flex-1 overflow-hidden bg-gradient-to-b from-[#f1f8ff] to-[#e6eff7]">
      <img
        src="/redesign/glow.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[12%] w-[90%] max-w-[1296px] -translate-x-1/2"
      />
      <div className="relative mx-auto flex h-full max-w-[1440px] flex-col items-center px-5 pb-14 pt-12 lg:px-10 lg:pb-12 lg:pt-[64px]">
        <div className="flex flex-col items-center gap-2.5 text-center" style={{ opacity: open ? 1 : 0, transition: "opacity .8s ease 1.3s" }}>
          <p className="rd-eyebrow">{t("rd.hero.stageEyebrow")}</p>
          <p className="max-w-[620px] text-[16px] leading-[1.6] text-rd-navy lg:text-[19px]">{t("rd.hero.text")}</p>
        </div>

        <div className="relative mt-14 w-full lg:mt-[76px]">
          <p
            aria-hidden="true"
            dir="ltr"
            style={{ transform: `translateX(-50%) translateY(${open ? 0 : 40}%)`, opacity: open ? 1 : 0, transition: "transform 1.2s cubic-bezier(0.22,1,0.36,1) .35s, opacity 1s ease .35s" }}
            className="pointer-events-none absolute left-1/2 top-[18%] select-none whitespace-nowrap text-[120px] font-semibold leading-[0.85] tracking-[-0.03em] text-rd-blue/[0.08] lg:top-[8%] lg:text-[min(346px,24vw)]"
          >
            {t("rd.hero.stageWord")}
          </p>

          <ul className="relative grid grid-cols-6 gap-y-12 lg:flex lg:items-start lg:justify-center lg:gap-0">
            {STAGE_ORDER.map((key, i) => {
              const b = BRANDS[key];
              return (
                <li
                  key={key}
                  className={`col-span-2 flex flex-col items-center lg:w-[min(288px,20vw)] lg:shrink-0 lg:-mx-[min(7.5px,0.5vw)] ${
                    i === 3 ? "col-start-2" : ""
                  }`}
                  style={{
                    "--arc": `${ARC[i]}px`,
                    opacity: open ? 1 : 0,
                    transform: open ? "none" : `translateX(${(2 - i) * 100 * (lang === "ar" ? -1 : 1)}%) translateY(40px) scale(0.35)`,
                    transition: `opacity .6s ease ${0.7 + i * 0.05}s, transform 1.1s cubic-bezier(0.22,1,0.36,1) ${0.7 + i * 0.05}s`,
                  }}
                >
                  <Link
                    href={brandHref(lang, key)}
                    prefetch={false}
                    className="group flex w-full flex-col items-center lg:relative lg:top-[var(--arc)]"
                  >
                    <span style={{ zIndex: 5 - Math.abs(2 - i) }} className="relative block aspect-[288/225] w-[128%] max-w-none transition-transform duration-500 group-hover:-translate-y-2 lg:w-full lg:max-w-[288px]">
                      <img
                        src={b.pack}
                        alt={t(`rd.brands.${key}.name`)}
                        className="absolute inset-0 size-full object-contain drop-shadow-[0_22px_22px_rgba(1,32,60,0.18)]"
                        fetchPriority={i < 3 ? "high" : "auto"}
                      />
                    </span>
                    <span className="relative z-20 -mt-4 flex size-10 items-center justify-center rounded-full bg-white shadow-[0_6px_18px_rgba(1,32,60,0.08)] lg:size-11">
                      <img src={b.icon} alt="" className="size-[18px] lg:size-[22px]" />
                    </span>
                    <span className="mt-2.5 whitespace-nowrap text-[17px] font-medium text-rd-navy">{t(`rd.brands.${key}.name`)}</span>
                    <span className="text-[14px] font-medium lg:text-[13px]" style={{ color: b.color }}>
                      {t(`rd.brands.${key}.tag`)}
                    </span>
                    <span className="mt-1 hidden w-[230px] text-center text-[13px] leading-[1.5] text-rd-muted lg:block">
                      {t(`rd.brands.${key}.desc`)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-[88px] flex w-full justify-center gap-3.5 lg:mt-[140px]" style={{ opacity: open ? 1 : 0, transform: open ? "none" : "translateY(16px)", transition: "opacity .8s ease 1.5s, transform .8s ease 1.5s" }}>
          <RdButton href={`/${lang}/shop/`} className="h-[54px]! flex-1 text-[17px]! lg:h-12! lg:flex-none lg:text-[15px]!">{t("rd.common.shopNow")}</RdButton>
          <RdButton href={`/${lang}/where-to-buy/`} variant="outlineNavy" className="h-[54px]! flex-1 text-[17px]! lg:h-12! lg:flex-none lg:text-[15px]!">
            {t("rd.common.whereToBuy")}
          </RdButton>
        </div>
      </div>
    </div>
  );
}

function PhotoHero({ lang, t, copyOpacity }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a1620]">
      <img
        src="/redesign/hero-photo.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover object-[65%_center] rtl:-scale-x-100"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040c14bd] via-[#040c1475] via-40% to-transparent to-[66%] rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-[#06121c] opacity-45" />
      <div
        style={{ opacity: copyOpacity, transform: copyOpacity ? "none" : "translateY(-16px)", transition: "opacity .7s ease, transform .7s ease" }}
        className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-center px-5 py-16 lg:px-20"
      >
        <p className="text-[14px] text-white/90">{t("rd.hero.kicker")}</p>
        <h1 className="mt-4 max-w-[560px] text-[38px] leading-[1.2] tracking-[-0.01em] text-white lg:text-[56px] lg:leading-[1.25]">
          {t("rd.hero.title")}
        </h1>
        <p className="mt-[18px] max-w-[440px] text-[15px] leading-[1.6] text-white/90 lg:text-[16px]">{t("rd.hero.text")}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <RdButton href={`/${lang}/shop/`}>{t("rd.common.shopNow")}</RdButton>
          <RdButton href={`/${lang}/where-to-buy/`} variant="ghostWhite">{t("rd.common.whereToBuy")}</RdButton>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useTranslation();
  const reduce = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  // Figma: the photo hero holds for a moment, then the brand stage opens in a circle.
  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setRevealed(true), 2600);
    const early = () => window.scrollY > 40 && setRevealed(true);
    window.addEventListener("scroll", early, { passive: true });
    return () => { clearTimeout(id); window.removeEventListener("scroll", early); };
  }, [reduce]);

  const open = reduce || revealed;
  return (
    <section
      aria-label={t("rd.hero.title")}
      className="relative overflow-hidden"
      onClick={() => setRevealed(true)}
    >
      <div className="absolute inset-0">
        <PhotoHero lang={lang} t={t} copyOpacity={open ? 0 : 1} />
      </div>
      <div
        className="relative min-h-[78svh] lg:min-h-[calc(100svh-72px)]"
        style={{
          clipPath: open ? "circle(160% at 55% 100%)" : "circle(0% at 55% 100%)",
          transition: "clip-path 1.4s cubic-bezier(0.65, 0, 0.35, 1)",
        }}
      >
        <div className="flex min-h-[inherit] flex-col">
          <Stage lang={lang} t={t} open={open} />
        </div>
      </div>
    </section>
  );
}
