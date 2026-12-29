"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight, staggerContainer, staggerItem, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

const STEPS = [
  {
    num: "01",
    titleKey: "step1Title",
    descKey: "step1Desc",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    num: "02",
    titleKey: "step2Title",
    descKey: "step2Desc",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    num: "03",
    titleKey: "step3Title",
    descKey: "step3Desc",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
];

export default function SymptomFinderSection() {
  const { t, lang } = useTranslation();
  const isRtl = lang === "ar";
  const sf = (key) => t(`home.symptomFinder.${key}`);

  return (
    <section className="w-full bg-[#01203C] py-[100px]">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row gap-[72px] items-center">
        {/* Left: heading + CTA */}
        <motion.div
          className="flex flex-col gap-4 md:w-[448px] shrink-0"
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex items-center gap-2">
            <span className="block w-8 h-px bg-white/40" />
            <span className="text-[12px] font-normal text-white font-poppins">
              {sf("eyebrow")}
            </span>
          </div>

          <h2 className="text-[48px] font-normal text-white leading-tight">
            <span className="font-(family-name:--font-fraunces)">{sf("headingMain")}</span>
            <br />
            <span className="font-(family-name:--font-fraunces) italic text-[#5394C0]">{sf("headingBlue")}</span>
          </h2>

          <p className="text-[16px] font-normal text-white/90 leading-relaxed">
            {sf("description")}
          </p>

          <div className="pt-[32px]">
            <Link
              href={`/${lang}/symptom-checker-v2/`}
              className="inline-flex items-center gap-2 bg-[#5394C0] text-white text-[14px] font-medium px-[28px] py-[14px] rounded-full hover:bg-[#4a84ae] transition-colors"
            >
              {sf("cta")}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className={isRtl ? "rotate-180" : ""}
              >
                <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </motion.div>

        {/* Right: steps list */}
        <motion.div
          className="flex flex-col gap-[24px] flex-1 w-full"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {STEPS.map(({ num, titleKey, descKey, icon }) => (
            <motion.div
              key={num}
              variants={staggerItem}
              className="flex items-center gap-[24px] bg-white/[0.04] border border-white/20 rounded-[24px] px-[24px] py-[24px]"
            >
              <span className="text-[36px] font-(family-name:--font-fraunces) font-normal text-white leading-none shrink-0">
                {num}
              </span>
              <div className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl shrink-0">
                {icon}
              </div>
              <div className="flex flex-col gap-[2px]">
                <span className="text-[24px] font-normal text-white font-poppins leading-tight">
                  {sf(titleKey)}
                </span>
                <span className="text-[14px] font-normal text-white/80 font-poppins">
                  {sf(descKey)}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
