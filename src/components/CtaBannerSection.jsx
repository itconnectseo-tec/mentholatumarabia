"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

export default function CtaBannerSection() {
  const { t, lang } = useTranslation();

  return (
    <section className="w-full bg-white py-25 px-2.5">
      <div className="max-w-300 mx-auto">
        {/* Rounded container with background image + gradient overlay */}
        <div className="relative rounded-[40px] overflow-hidden h-137.5">
          {/* Background image */}
          <img
            src="/images/cta-banner/bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Left-to-right dark gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent" />

          {/* Content — left column */}
          <div className="relative z-10 h-full flex items-center">
            <motion.div
              className="flex flex-col gap-8 max-w-137.5 px-14"
              variants={staggerContainer(0.12, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {/* Eyebrow */}
              <motion.div variants={staggerItem} className="flex items-center gap-2">
                <span className="h-px w-8 bg-white/40" />
                <span className="text-[12px] font-poppins font-normal text-white">
                  {t("home.ctaBanner.eyebrow")}
                </span>
              </motion.div>

              <motion.div variants={staggerItem} className="flex flex-col gap-8">
                {/* Heading: line 1 Poppins white, line 2 Fraunces italic #E6EFF7 */}
                <h2 className="text-[48px] font-normal font-poppins text-white leading-tight">
                  {t("home.ctaBanner.headingBefore")}
                  <br />
                  <span className="font-(family-name:--font-fraunces) italic text-[#E6EFF7]">
                    {t("home.ctaBanner.headingBlue")}
                  </span>
                </h2>

                {/* Subtext */}
                <p className="text-[18px] font-poppins font-normal text-white leading-relaxed max-w-99.5">
                  {t("home.ctaBanner.subtext")}
                </p>
              </motion.div>

              {/* CTA Button */}
              <motion.div variants={staggerItem}>
                <Link href={`/${lang}/shop`}>
                  <button className="inline-flex items-center px-7 py-2.5 bg-white rounded-full text-[16px] font-poppins font-normal text-[#11181F] hover:bg-white/90 transition-colors cursor-pointer">
                    {t("home.ctaBanner.shopBtn")}
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
