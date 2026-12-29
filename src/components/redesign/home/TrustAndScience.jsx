"use client";
import React from "react";
import { WordReveal } from "../motion";
import { useTranslation } from "@/context/LanguageContext";

export function TrustBar() {
  const { t } = useTranslation();
  const items = t("rd.trust");
  const list = Array.isArray(items) ? items : [];
  return (
    <div className="overflow-hidden bg-rd-blue py-3 lg:py-4" aria-label="Mentholatum highlights">
      <div className="rd-marquee flex">
        {[0, 1].map((set) => (
          <ul key={set} className="flex shrink-0 items-center gap-8 pe-8" aria-hidden={set === 1}>
            {[...list, ...list].map((txt, i) => (
              <li key={`${set}-${i}`} className="flex items-center gap-3 whitespace-nowrap text-[18px] text-white lg:text-[16px]">
                <img src="/redesign/icon-check.svg" alt="" className="size-5" />
                {txt}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

const Pill = ({ src }) => (
  <span className="inline-block h-8 w-12 overflow-hidden rounded-full align-middle lg:h-10 lg:w-[60px]">
    <img src={src} alt="" className="size-full object-cover" loading="lazy" />
  </span>
);

export function ScienceHeritage() {
  const { t } = useTranslation();
  const ticker = t("rd.science.ticker");
  const words = Array.isArray(ticker) ? ticker : [];
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="rd-container flex flex-col items-center text-center">
        <p className="rd-eyebrow">{t("rd.science.eyebrow")}</p>
        <WordReveal
          className="mt-4 max-w-[980px] text-[25px] leading-[1.6] text-rd-ink lg:text-[32px]"
          parts={[
            { text: t("rd.science.p1") },
            { node: <Pill src="/redesign/pill-1.webp" /> },
            { text: t("rd.science.brand"), accent: true },
            { text: t("rd.science.p2") },
            { node: <Pill src="/redesign/pill-2.webp" /> },
            { text: t("rd.science.p3") },
            { text: t("rd.science.since"), accent: true },
            { text: t("rd.science.p4") },
            { node: <Pill src="/redesign/pill-3.webp" /> },
            { text: t("rd.science.p5") },
          ]}
        />

        <div className="relative mt-10 w-full max-w-[460px] overflow-hidden" aria-hidden="true">
          <div className="rd-marquee flex" style={{ animationDuration: "22s" }}>
            {[0, 1].map((set) => (
              <div key={set} className="flex shrink-0 items-center gap-[22px] pe-[22px]">
                {[...words, ...words].map((w, i) => (
                  <span key={i} className="flex items-center gap-2.5 whitespace-nowrap text-[18px] text-rd-ink lg:text-[16px]">
                    <img src="/redesign/icon-ast.svg" alt="" className="size-5" />
                    {w}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[138px] bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[138px] bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
